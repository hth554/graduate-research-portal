// js/ui/Toast.js
// 轻提示组件：样式由 css/style.css 的 .toast 系列定义

import { escapeHtml } from '../utils/helpers.js';

const TYPE_ICONS = {
    success: 'fa-circle-check',
    error: 'fa-circle-exclamation',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info'
};

class Toast {
    constructor() {
        this.container = null;
        this.maxVisible = 5; // 同时最多显示 5 条，避免刷屏
    }

    /**
     * 获取（或懒创建）Toast 容器
     */
    getContainer() {
        if (!this.container || !this.container.isConnected) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
        return this.container;
    }

    /**
     * 显示提示
     * @param {string} message 消息内容
     * @param {string} type 类型：success, error, warning, info
     * @param {number} duration 持续时间（毫秒），0 表示不自动关闭
     * @returns {HTMLElement} toast 元素
     */
    show(message, type = 'info', duration = 3000) {
        const container = this.getContainer();

        // 超出上限时移除最旧的提示
        while (container.children.length >= this.maxVisible) {
            container.firstElementChild.remove();
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.setAttribute('role', 'status');
        toast.innerHTML = `
            <i class="fas ${TYPE_ICONS[type] || TYPE_ICONS.info}" aria-hidden="true"></i>
            <span class="toast-message">${escapeHtml(message)}</span>
            <button type="button" class="toast-close" aria-label="关闭提示">&times;</button>`;

        container.appendChild(toast);

        const close = () => this.close(toast);
        toast.querySelector('.toast-close').addEventListener('click', close);

        // 动画入场
        requestAnimationFrame(() => toast.classList.add('show'));

        // 自动关闭
        if (duration > 0) {
            setTimeout(close, duration);
        }

        return toast;
    }

    /**
     * 关闭提示（带退出动画）
     */
    close(toast) {
        if (!toast.isConnected) return;
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }

    success(message, duration) { return this.show(message, 'success', duration); }
    error(message, duration) { return this.show(message, 'error', duration); }
    warning(message, duration) { return this.show(message, 'warning', duration); }
    info(message, duration) { return this.show(message, 'info', duration); }
}

// 导出单例
export default new Toast();
