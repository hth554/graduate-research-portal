// js/utils/helpers.js
// 通用工具函数：HTML 转义、URL 安全化、文本截断、日期格式化

/**
 * HTML 转义（含引号，返回值可安全用于属性值）
 * @param {*} text 任意输入
 * @returns {string}
 */
export function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * 仅放行 http(s)、mailto 与站内相对地址，防止 javascript: 等协议注入
 * @param {string} url
 * @param {boolean} allowMailto 是否允许 mailto: 链接
 * @returns {string} 安全 URL；不合法时返回 '#'
 */
export function safeUrl(url, allowMailto = false) {
    const str = String(url || '').trim();
    if (!str) return '';
    if (/^https?:\/\//i.test(str)) return str;
    if (allowMailto && /^mailto:/i.test(str)) return str;
    // 带协议但非白名单（javascript:、data: 等）→ 拒绝
    if (/^[a-z][a-z0-9+.-]*:/i.test(str)) return '#';
    // 协议相对地址（//example.com）→ 拒绝
    if (str.startsWith('//')) return '#';
    // 其余视为站内相对路径（assets/...、/path、../path）
    return str;
}

/**
 * 截断文本，超出长度追加省略号
 */
export function truncate(text, maxLength) {
    if (!text) return '';
    const str = String(text);
    return str.length > maxLength ? str.substring(0, maxLength) + '…' : str;
}

/**
 * 日期格式化（zh-CN），无效日期原样返回
 */
export function formatDate(dateStr) {
    if (!dateStr) return '未知';
    try {
        const d = new Date(dateStr);
        if (Number.isNaN(d.getTime())) return String(dateStr);
        return d.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    } catch {
        return String(dateStr);
    }
}
