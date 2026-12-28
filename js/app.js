// js/app.js
// 应用入口：主题切换、移动端菜单、滚动监听、滚动定位高亮、管理入口

import EventBus, { EVENTS } from './core/EventBus.js';
import ApiClient from './core/ApiClient.js';
import DataService from './services/DataService.js';
import Renderer from './ui/Renderer.js';        // 导入即初始化并完成首次渲染
import ModalManager from './ui/ModalManager.js'; // 导入即绑定弹窗事件
import Search from './ui/Search.js';             // 导入即绑定全站搜索
import Toast from './ui/Toast.js';
import { STORAGE_KEYS } from './config/constants.js';

// Toast 事件桥接
EventBus.on(EVENTS.UI_SHOW_TOAST, ({ message, type }) => {
    Toast.show(message, type);
});

/**
 * 应用主题（html.dark-mode 类由 <head> 内联脚本在首帧前恢复，此处只做同步）
 */
function applyTheme(dark) {
    document.documentElement.classList.toggle('dark-mode', dark);
    localStorage.setItem(STORAGE_KEYS.THEME, dark ? 'dark' : 'light');

    // 同步浏览器地址栏颜色
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', dark ? '#17202a' : '#2c3e50');

    // 同步切换图标
    const icon = document.querySelector('#theme-toggle i');
    if (icon) icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
}

function initTheme() {
    applyTheme(document.documentElement.classList.contains('dark-mode'));
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        applyTheme(!document.documentElement.classList.contains('dark-mode'));
    });
}

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (!hamburger || !navMenu) return;

    const close = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    hamburger.addEventListener('click', () => {
        const open = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
    });

    // 点击任意导航链接后自动收起菜单
    navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

    // 窗口放大回桌面布局时复位
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) close();
    });
}

/**
 * 滚动定位高亮：当前所在区块对应的导航项高亮
 */
function initScrollSpy() {
    const links = [...document.querySelectorAll('.nav-link')]
        .filter((l) => {
            const href = l.getAttribute('href') || '';
            return href.startsWith('#') && href.length > 1;
        });
    const sections = links
        .map((l) => document.querySelector(l.getAttribute('href')))
        .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((l) => {
                l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach((s) => observer.observe(s));
}

function initBackToTop() {
    const btn = document.getElementById('backToTop');
    const statusPill = document.getElementById('permission-status');
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        btn?.classList.toggle('show', window.scrollY > 300);
        // 状态条滚动后自动淡出，避免遮挡正文；回到顶部时恢复
        statusPill?.classList.toggle('hidden-on-scroll', window.scrollY > 400);
        // 阅读进度条
        if (progressBar) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0';
        }
    }, { passive: true });
    btn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/**
 * 滚动渐入动画：观察带 data-reveal 的元素进入视口后添加 revealed 类；
 * 每次数据重渲染（ui:rendered）后重新挂载观察器
 */
function initReveal() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const attach = () => {
        const els = document.querySelectorAll('[data-reveal]:not(.revealed)');
        if (reduced || !('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('revealed'));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        els.forEach((el) => observer.observe(el));
    };

    attach();
    // 数据重渲染后立即重新挂载（不用 rAF：后台标签页会暂停 rAF 导致漏挂）
    EventBus.on('ui:rendered', () => attach());
}

// 管理面板入口：已登录则退出，未登录弹出 Token 输入框
function initAdminPanel() {
    document.getElementById('admin-toggle')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (ApiClient.hasValidToken()) {
            ApiClient.clearToken();
            EventBus.emit(EVENTS.AUTH_CHANGED);
            Toast.info('已退出管理员模式');
        } else {
            EventBus.emit('ui:request-token', {
                callback: () => {
                    EventBus.emit(EVENTS.AUTH_CHANGED);
                    DataService.syncFromGitHub();
                }
            });
        }
    });
}

function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
}

// 启动应用
async function init() {
    // 标记新版脚本已就绪：渐入动画样式仅在存在观察器时才隐藏内容（防旧缓存混搭）
    document.documentElement.classList.add('reveal-enabled');
    initTheme();
    initMobileMenu();
    initScrollSpy();
    initBackToTop();
    initReveal();
    initAdminPanel();
    initFooterYear();

    // 离线缓存（仅 https 环境注册）
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
        navigator.serviceWorker.register('sw.js').catch((err) => {
            console.warn('Service Worker 注册失败', err);
        });
    }

    // 从 GitHub 同步最新数据（失败时静默降级为缓存/默认数据）
    try {
        await DataService.syncFromGitHub();
    } catch (error) {
        console.warn('初始同步失败，使用本地数据', error);
    }

    console.log('✅ 应用初始化完成');
}

init();
