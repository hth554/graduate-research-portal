// js/core/ApiClient.js
// GitHub API 底层封装：Token 管理、请求超时、UTF-8 编解码、冲突重试

import { GITHUB_CONFIG, STORAGE_KEYS } from '../config/constants.js';

const REQUEST_TIMEOUT = 15000;

/**
 * 带超时的 fetch，避免网络挂起导致界面卡死
 */
async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timer);
    }
}

/**
 * UTF-8 字符串 → Base64（替代已废弃的 btoa(unescape(encodeURIComponent(...)))）
 */
function encodeUtf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
        binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
    }
    return btoa(binary);
}

/**
 * Base64 → UTF-8 字符串（替代已废弃的 decodeURIComponent(escape(...))）
 */
function decodeBase64ToUtf8(base64) {
    const binary = atob(base64.replace(/\s/g, ''));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
}

class ApiClient {
    constructor() {
        this.owner = GITHUB_CONFIG.owner;
        this.repo = GITHUB_CONFIG.repo;
        this.branch = GITHUB_CONFIG.branch;
        this.dataPath = GITHUB_CONFIG.dataPath;
        this.apiBase = 'https://api.github.com';
        this.token = null;
        this.loadTokenFromStorage();
    }

    /**
     * 校验 Token 格式（Classic: ghp_ / Fine-grained: github_pat_）
     */
    isValidTokenFormat(token) {
        return typeof token === 'string' &&
            (token.startsWith('ghp_') || token.startsWith('github_pat_')) &&
            token.length >= 30;
    }

    loadTokenFromStorage() {
        const stored = localStorage.getItem(STORAGE_KEYS.TOKEN) || localStorage.getItem('github_admin_token');
        if (stored && this.isValidTokenFormat(stored)) {
            this.token = stored;
        }
    }

    setToken(token) {
        if (!this.isValidTokenFormat(token)) return false;
        this.token = token;
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        return true;
    }

    hasValidToken() {
        return this.isValidTokenFormat(this.token);
    }

    clearToken() {
        this.token = null;
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem('github_admin_token');
    }

    authHeaders() {
        return {
            'Authorization': `Bearer ${this.token}`,
            'Accept': 'application/vnd.github.v3+json'
        };
    }

    /**
     * 验证候选 Token 是否能读取仓库 Contents（与编辑数据所需权限一致）
     * @param {string} candidateToken 待验证的 Token
     * @returns {Promise<{valid: boolean, message?: string}>}
     */
    async verifyTokenValue(candidateToken) {
        const url = `${this.apiBase}/repos/${this.owner}/${this.repo}/contents/?ref=${this.branch}`;
        try {
            const response = await fetchWithTimeout(url, {
                headers: {
                    'Authorization': `Bearer ${candidateToken}`,
                    'Accept': 'application/vnd.github.v3+json'
                }
            });
            if (response.ok) return { valid: true };
            if (response.status === 401) return { valid: false, message: 'Token 无效或已过期 (401)' };
            if (response.status === 403) return { valid: false, message: '缺少此仓库 Contents 读取权限 (403)' };
            if (response.status === 404) return { valid: false, message: '仓库不存在或 Token 无权访问 (404)' };
            return { valid: false, message: `验证失败 (${response.status})` };
        } catch (error) {
            return { valid: false, message: '网络错误，无法连接 GitHub' };
        }
    }

    async verifyToken() {
        if (!this.hasValidToken()) return { valid: false, message: '未设置 Token' };
        return this.verifyTokenValue(this.token);
    }

    /**
     * 读取 JSON 文件：优先公开 raw 地址（访客可读），失败后降级为 API 读取（需 Token）
     * @param {string} filename 文件名（如 research-projects.json）
     */
    async readJsonFile(filename) {
        // 加时间戳参数穿透 raw.githubusercontent 的 CDN 缓存（约 5 分钟），
        // 确保管理端修改后访客立即可见
        const rawUrl = `https://raw.githubusercontent.com/${this.owner}/${this.repo}/${this.branch}/${this.dataPath}/${filename}?_=${Date.now()}`;

        try {
            const response = await fetchWithTimeout(rawUrl, { cache: 'no-cache' });
            if (response.ok) {
                return await response.json();
            }
            console.warn(`公开读取 ${filename} 返回 ${response.status}，尝试 API 读取`);
        } catch (e) {
            console.warn(`公开读取 ${filename} 失败，尝试 API 读取`, e);
        }

        if (!this.hasValidToken()) {
            throw new Error('无有效 Token，无法读取数据');
        }

        const apiUrl = `${this.apiBase}/repos/${this.owner}/${this.repo}/contents/${this.dataPath}/${filename}?ref=${this.branch}`;
        const response = await fetchWithTimeout(apiUrl, { headers: this.authHeaders() });

        if (!response.ok) {
            throw new Error(`读取失败: ${response.status}`);
        }

        const data = await response.json();
        return JSON.parse(decodeBase64ToUtf8(data.content));
    }

    /**
     * 写入 JSON 文件（自动获取 SHA、409 冲突重试）
     * @param {string} filename 文件名
     * @param {object} data 要写入的数据
     * @param {number} maxRetries 最大重试次数
     */
    async writeJsonFile(filename, data, maxRetries = 3) {
        if (!this.hasValidToken()) {
            throw new Error('需要有效的 GitHub Token 才能保存数据');
        }

        const path = `${this.dataPath}/${filename}`;
        const url = `${this.apiBase}/repos/${this.owner}/${this.repo}/contents/${path}`;

        const getLatestSha = async () => {
            const response = await fetchWithTimeout(url, { headers: this.authHeaders() });
            if (response.ok) {
                const respData = await response.json();
                return respData.sha;
            }
            if (response.status === 404) return null; // 文件不存在，将创建新文件
            throw new Error(`获取 SHA 失败: ${response.status}`);
        };

        let lastError = null;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const sha = await getLatestSha();
                const content = encodeUtf8ToBase64(JSON.stringify(data, null, 2));
                const commitMessage = `portal: 更新 ${filename} (${new Date().toLocaleString('zh-CN')})`;

                const response = await fetchWithTimeout(url, {
                    method: 'PUT',
                    headers: { ...this.authHeaders(), 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        message: commitMessage,
                        content: content,
                        sha: sha,
                        branch: this.branch
                    })
                });

                if (response.ok) {
                    console.log(`✅ 写入成功: ${filename}`);
                    return await response.json();
                }
                if (response.status === 409) {
                    // SHA 冲突：文件被其他设备修改，退避后重试
                    if (attempt < maxRetries) {
                        console.log(`⚠️ SHA 冲突，等待重试 (${attempt}/${maxRetries})...`);
                        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
                        continue;
                    }
                    throw new Error('保存失败：数据已被其他设备修改，请刷新页面后重试。');
                }
                if (response.status === 403) {
                    throw new Error('权限不足，请检查 Token 是否有 Contents 读写权限。');
                }
                const errorText = await response.text();
                throw new Error(`GitHub API 错误 (${response.status}): ${errorText}`);
            } catch (error) {
                lastError = error;
                if (error.name === 'AbortError') {
                    lastError = new Error('请求超时，请检查网络后重试');
                }
                if (attempt >= maxRetries) throw lastError;
                await new Promise((resolve) => setTimeout(resolve, 1000));
            }
        }

        throw lastError || new Error(`写入 ${filename} 失败`);
    }

    /**
     * 检查当前 Token 的连接状态
     */
    async checkConnection() {
        if (!this.hasValidToken()) {
            return { connected: false, message: '未设置 Token' };
        }

        try {
            const response = await fetchWithTimeout(`${this.apiBase}/user`, {
                headers: this.authHeaders()
            });
            if (response.ok) {
                const user = await response.json();
                return {
                    connected: true,
                    user: user.login,
                    rateRemaining: response.headers.get('X-RateLimit-Remaining')
                };
            }
            return { connected: false, message: `认证失败: ${response.status}` };
        } catch (error) {
            return { connected: false, message: error.name === 'AbortError' ? '请求超时' : error.message };
        }
    }
}

// 导出单例
export default new ApiClient();
