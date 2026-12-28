// js/ui/Search.js
// 全站搜索：本地索引实时检索课题 / 学术成果 / 导师 / 学生 / 研究近况，
// 点击结果跳转到对应区块并高亮目标卡片

import EventBus, { EVENTS } from '../core/EventBus.js';
import DataService from '../services/DataService.js';
import { escapeHtml, truncate } from '../utils/helpers.js';

// 类型元信息：名称、结果标签样式、区块锚点
const TYPE_DEFS = {
    project:     { label: '课题', cls: 't-project',     anchor: '#projects' },
    publication: { label: '成果', cls: 't-publication', anchor: '#publications' },
    advisor:     { label: '导师', cls: 't-advisor',     anchor: '#advisors' },
    student:     { label: '学生', cls: 't-student',     anchor: '#students' },
    update:      { label: '动态', cls: 't-update',      anchor: '#updates' }
};

const MAX_RESULTS = 24;

class Search {
    constructor() {
        this.overlay = null;
        this.input = null;
        this.resultsBox = null;
        this.index = [];
        this.activeIndex = -1; // 键盘上下键选中的结果序号
        this.init();
    }

    init() {
        document.getElementById('search-toggle')?.addEventListener('click', () => this.open());

        // 快捷键：/ 打开搜索（输入框聚焦时除外），ESC 关闭
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && !this.isOpen() &&
                !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) {
                e.preventDefault();
                this.open();
            }
            if (e.key === 'Escape' && this.isOpen()) this.close();
        });

        // 数据变化后重建索引
        EventBus.on(EVENTS.DATA_CHANGED, () => { this.index = this.buildIndex(); });
        this.index = this.buildIndex();
    }

    /**
     * 从数据服务构建扁平搜索索引
     */
    buildIndex() {
        const d = DataService;
        const items = [];
        d.getData('projects').forEach((p) => items.push({
            type: 'project', id: p.id, title: p.title,
            sub: `${p.advisor || '未指定'} · ${p.status || ''}`,
            haystack: `${p.title} ${p.advisor} ${p.description} ${p.category}`
        }));
        d.getData('publications').forEach((p) => items.push({
            type: 'publication', id: p.id, title: p.title,
            sub: `${p.authors} · ${p.venue}`,
            haystack: `${p.title} ${p.authors} ${p.venue} ${p.type} ${p.doi || ''}`
        }));
        d.getData('advisors').forEach((a) => items.push({
            type: 'advisor', id: a.id, title: a.name,
            sub: `${a.title || ''} · ${a.field || ''}`,
            haystack: `${a.name} ${a.title} ${a.field} ${a.bio}`
        }));
        d.getData('students').forEach((s) => items.push({
            type: 'student', id: s.id, title: s.name,
            sub: `${s.degree || ''} · ${s.field || ''}`,
            haystack: `${s.name} ${s.degree} ${s.field} ${s.supervisor} ${s.research}`
        }));
        d.getData('updates').forEach((u) => items.push({
            type: 'update', id: u.id, title: u.title,
            sub: `${u.date || ''} · ${u.type || ''}`,
            haystack: `${u.title} ${u.content} ${u.type}`
        }));
        return items;
    }

    isOpen() {
        return !!this.overlay && this.overlay.classList.contains('show');
    }

    open() {
        if (!this.overlay) this.build();
        this.overlay.classList.add('show');
        requestAnimationFrame(() => this.overlay.classList.add('visible'));
        document.body.style.overflow = 'hidden';
        this.input.value = '';
        this.renderResults('');
        setTimeout(() => this.input.focus(), 60);
    }

    close() {
        if (!this.overlay) return;
        this.overlay.classList.remove('visible');
        document.body.style.overflow = '';
        setTimeout(() => this.overlay.classList.remove('show'), 220);
    }

    /**
     * 构建搜索面板 DOM（首次打开时懒创建）
     */
    build() {
        const overlay = document.createElement('div');
        overlay.className = 'search-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', '全站搜索');
        overlay.innerHTML = `
            <div class="search-panel">
                <div class="search-input-row">
                    <i class="fas fa-search" aria-hidden="true"></i>
                    <input type="text" placeholder="搜索课题、论文、导师、学生、动态…（按 Esc 关闭）" aria-label="搜索关键词">
                    <button type="button" class="search-close" aria-label="关闭搜索">&times;</button>
                </div>
                <div class="search-results"></div>
            </div>`;
        document.body.appendChild(overlay);

        this.overlay = overlay;
        this.input = overlay.querySelector('input');
        this.resultsBox = overlay.querySelector('.search-results');

        // 点击遮罩关闭；点击面板内部不关闭
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) this.close();
        });
        overlay.querySelector('.search-close').addEventListener('click', () => this.close());

        // 输入即搜（清空时显示提示）
        this.input.addEventListener('input', () => this.renderResults(this.input.value.trim()));

        // 键盘导航：上下选择 + 回车跳转
        this.input.addEventListener('keydown', (e) => {
            const items = this.resultsBox.querySelectorAll('.search-item');
            if (!items.length) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.activeIndex = Math.min(this.activeIndex + 1, items.length - 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.activeIndex = Math.max(this.activeIndex - 1, 0);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const idx = this.activeIndex >= 0 ? this.activeIndex : 0;
                items[idx]?.click();
                return;
            } else {
                return;
            }
            items.forEach((el, i) => el.classList.toggle('active', i === this.activeIndex));
            items[this.activeIndex]?.scrollIntoView({ block: 'nearest' });
        });
    }

    /**
     * 渲染搜索结果
     * @param {string} query 关键词
     */
    renderResults(query) {
        this.activeIndex = -1;
        if (!query) {
            this.resultsBox.innerHTML = `<div class="search-hint">输入关键词，检索 ${this.index.length} 条课题 / 成果 / 人员 / 动态</div>`;
            return;
        }

        const q = query.toLowerCase();
        const hits = this.index
            .filter((it) => it.haystack.toLowerCase().includes(q))
            .slice(0, MAX_RESULTS);

        if (hits.length === 0) {
            this.resultsBox.innerHTML = `<div class="search-empty">未找到与「${escapeHtml(query)}」相关的内容</div>`;
            return;
        }

        this.resultsBox.innerHTML = hits.map((it) => {
            const def = TYPE_DEFS[it.type];
            return `
            <button type="button" class="search-item"
                    data-anchor="${def.anchor}"
                    data-type="${it.type}" data-id="${it.id}">
                <span class="search-tag ${def.cls}">${def.label}</span>
                <span class="search-item-body">
                    <span class="search-item-title">${highlight(escapeHtml(it.title), query)}</span>
                    <span class="search-item-sub">${escapeHtml(truncate(it.sub, 64))}</span>
                </span>
            </button>`;
        }).join('');

        this.resultsBox.querySelectorAll('.search-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                this.jumpTo(btn.dataset.anchor, btn.dataset.type, btn.dataset.id);
            });
        });
    }

    /**
     * 关闭面板 → 滚动到区块 → 高亮目标卡片
     */
    jumpTo(anchor, type, id) {
        this.close();
        const section = document.querySelector(anchor);
        if (!section) return;
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // 目标卡片高亮（若当前被筛选隐藏则仅滚动到区块）
        setTimeout(() => {
            const target = section.querySelector(`[data-id="${CSS.escape(String(id))}"]`);
            if (target) {
                target.classList.add('flash-highlight');
                setTimeout(() => target.classList.remove('flash-highlight'), 3400);
            }
        }, 650);
    }
}

/**
 * 高亮命中的关键词片段
 */
function highlight(escapedText, query) {
    if (!query) return escapedText;
    const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escapedText.replace(new RegExp(`(${escapeHtml(safe)})`, 'gi'), '<mark>$1</mark>');
}

// 导出单例
export default new Search();
