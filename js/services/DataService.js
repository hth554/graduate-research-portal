// js/services/DataService.js
// 数据服务层：内存数据 + localStorage 缓存 + GitHub 持久化，通过事件通知界面更新

import ApiClient from '../core/ApiClient.js';
import EventBus, { EVENTS } from '../core/EventBus.js';
import { STORAGE_KEYS } from '../config/constants.js';
import {
    DEFAULT_PROJECTS,
    DEFAULT_ADVISORS,
    DEFAULT_STUDENTS,
    DEFAULT_PUBLICATIONS,
    DEFAULT_UPDATES
} from '../config/default-data.js';

class DataService {
    constructor() {
        // 内存中的数据
        this.data = {
            projects: [...DEFAULT_PROJECTS],
            advisors: [...DEFAULT_ADVISORS],
            students: [...DEFAULT_STUDENTS],
            publications: [...DEFAULT_PUBLICATIONS],
            updates: [...DEFAULT_UPDATES]
        };

        // 数据类型 → JSON 文件名映射
        this.fileMap = {
            projects: 'research-projects.json',
            advisors: 'research-advisors.json',
            students: 'research-students.json',
            publications: 'research-publications.json',
            updates: 'research-updates.json'
        };

        this.loadFromLocalCache();
    }

    /**
     * 从 localStorage 加载缓存数据（逐字段校验，避免整包覆盖）
     */
    loadFromLocalCache() {
        try {
            const cached = localStorage.getItem(STORAGE_KEYS.DATA_CACHE);
            if (!cached) return;
            const parsed = JSON.parse(cached);
            for (const type of Object.keys(this.fileMap)) {
                if (Array.isArray(parsed[type])) {
                    this.data[type] = parsed[type];
                }
            }
        } catch (e) {
            console.warn('读取本地缓存失败', e);
        }
    }

    /**
     * 保存数据到本地缓存
     */
    saveToLocalCache() {
        try {
            localStorage.setItem(STORAGE_KEYS.DATA_CACHE, JSON.stringify(this.data));
        } catch (e) {
            console.warn('保存本地缓存失败', e);
        }
    }

    /**
     * 并行从 GitHub 同步全部数据（互不阻塞，单项失败不影响其他）
     * @returns {Promise<boolean>} 是否有数据更新
     */
    async syncFromGitHub() {
        const types = Object.keys(this.fileMap);
        const results = await Promise.allSettled(
            types.map(async (type) => {
                const remoteData = await ApiClient.readJsonFile(this.fileMap[type]);
                if (Array.isArray(remoteData)) {
                    this.data[type] = remoteData;
                    return true;
                }
                return false;
            })
        );

        const hasChanges = results.some(
            (r) => r.status === 'fulfilled' && r.value === true
        );
        const failures = results.filter((r) => r.status === 'rejected');
        if (failures.length > 0) {
            console.warn(`${failures.length} 项数据同步失败，使用现有数据`);
        }

        if (hasChanges) {
            this.saveToLocalCache();
            EventBus.emit(EVENTS.DATA_CHANGED, { source: 'github' });
        }
        return hasChanges;
    }

    /**
     * 将单个数据类型写入 GitHub 并更新本地缓存
     * @param {string} type 数据类型
     */
    async saveTypeToGitHub(type) {
        const filename = this.fileMap[type];
        if (!filename) throw new Error(`未知的数据类型: ${type}`);
        await ApiClient.writeJsonFile(filename, this.data[type]);
        this.saveToLocalCache();
    }

    /**
     * 今日日期（YYYY-MM-DD）
     */
    today() {
        return new Date().toISOString().split('T')[0];
    }

    /**
     * 添加数据项（成功后提交到 GitHub；失败自动回滚内存数据）
     * @param {string} type 数据类型
     * @param {object} item 新项内容
     * @returns {Promise<object>} 新增的完整记录
     */
    async addItem(type, item) {
        const items = this.data[type];
        if (!items) throw new Error(`未知的数据类型: ${type}`);

        const maxId = items.reduce((max, i) => Math.max(max, Number(i.id) || 0), 0);
        const newItem = {
            ...item,
            id: maxId + 1,
            createdAt: this.today(),
            updatedAt: this.today()
        };

        items.push(newItem);
        try {
            await this.saveTypeToGitHub(type);
        } catch (error) {
            items.splice(items.indexOf(newItem), 1); // 回滚，保持界面与远端一致
            throw error;
        }

        EventBus.emit(EVENTS.DATA_CHANGED, { type, action: 'add', id: newItem.id });
        return newItem;
    }

    /**
     * 更新数据项（成功后提交到 GitHub；失败自动回滚）
     * @param {string} type 数据类型
     * @param {number|string} id 记录 ID
     * @param {object} updates 要合并的更新字段
     */
    async updateItem(type, id, updates) {
        const items = this.data[type];
        const index = items.findIndex((item) => item.id == id);
        if (index === -1) throw new Error('数据项不存在或已被删除');

        const previous = items[index];
        items[index] = { ...previous, ...updates, updatedAt: this.today() };

        try {
            await this.saveTypeToGitHub(type);
        } catch (error) {
            items[index] = previous; // 回滚
            throw error;
        }

        EventBus.emit(EVENTS.DATA_CHANGED, { type, action: 'update', id });
        return items[index];
    }

    /**
     * 删除数据项（成功后提交到 GitHub；失败自动回滚）
     * @param {string} type 数据类型
     * @param {number|string} id 记录 ID
     */
    async deleteItem(type, id) {
        const items = this.data[type];
        const index = items.findIndex((item) => item.id == id);
        if (index === -1) throw new Error('数据项不存在或已被删除');

        const [removed] = items.splice(index, 1);
        try {
            await this.saveTypeToGitHub(type);
        } catch (error) {
            items.splice(index, 0, removed); // 回滚
            throw error;
        }

        EventBus.emit(EVENTS.DATA_CHANGED, { type, action: 'delete', id });
        return true;
    }

    /**
     * 获取数据副本
     */
    getData(type) {
        return Array.isArray(this.data[type]) ? [...this.data[type]] : [];
    }

    /**
     * 获取全部数据副本
     */
    getAllData() {
        const copy = {};
        for (const type of Object.keys(this.fileMap)) {
            copy[type] = [...this.data[type]];
        }
        return copy;
    }

    /**
     * 重置为内置默认数据（仅影响本地显示，不提交 GitHub）
     */
    resetToDefault() {
        this.data = {
            projects: [...DEFAULT_PROJECTS],
            advisors: [...DEFAULT_ADVISORS],
            students: [...DEFAULT_STUDENTS],
            publications: [...DEFAULT_PUBLICATIONS],
            updates: [...DEFAULT_UPDATES]
        };
        this.saveToLocalCache();
        EventBus.emit(EVENTS.DATA_CHANGED, { source: 'reset' });
    }

    /**
     * 导出数据为 JSON 字符串（含导出时间）
     */
    exportData() {
        return JSON.stringify(
            { ...this.getAllData(), exportTime: new Date().toISOString() },
            null,
            2
        );
    }
}

// 导出单例
export default new DataService();
