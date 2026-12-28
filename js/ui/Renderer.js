// js/ui/Renderer.js
// UI 渲染器：筛选器动态生成、五个区块渲染、详情/编辑/删除事件委托、权限 UI

import EventBus, { EVENTS } from '../core/EventBus.js';
import DataService from '../services/DataService.js';
import ApiClient from '../core/ApiClient.js';
import { CATEGORY_MAP, STATUS_COLORS, STATUS_TEXT, TYPE_COLORS, DEFAULT_IMAGES, PLACEHOLDER_IMAGES } from '../config/constants.js';
import { escapeHtml, safeUrl, truncate, formatDate } from '../utils/helpers.js';

class Renderer {
    constructor() {
        this.currentFilter = 'all';
        this.expandedYears = null; // 学术成果展开的年份集合（默认仅最近一年）
        this.DOM = {
            projectsGrid: document.getElementById('projects-grid'),
            advisorsGrid: document.getElementById('advisors-grid'),
            studentsGrid: document.getElementById('students-grid'),
            publicationsGrid: document.getElementById('publications-grid'),
            updatesGrid: document.getElementById('updates-grid'),
            filtersContainer: document.querySelector('.filters')
        };

        this.init();
    }

    init() {
        // 监听数据变化事件
        EventBus.on(EVENTS.DATA_CHANGED, () => this.renderAll());

        // 监听认证状态变化
        EventBus.on(EVENTS.AUTH_CHANGED, () => {
            this.updatePermissionUI();
            this.renderAll();
        });

        // 编辑/详情请求由 ModalManager 监听处理
        EventBus.on('ui:open-editor', ({ type, id }) => {
            EventBus.emit(`ui:edit-${type}`, { id });
        });

        // 全局点击委托（详情、编辑、删除）
        this.setupGlobalDelegation();
        this.bindAddButtons();

        // 初始渲染
        this.renderAll();
        this.updatePermissionUI();
    }

    /**
     * 为各区块的"新增/编辑"入口按钮绑定事件
     */
    bindAddButtons() {
        const buttons = [
            { id: 'edit-projects-btn', type: 'project' },
            { id: 'edit-advisors-btn', type: 'advisor' },
            { id: 'edit-students-btn', type: 'student' },
            { id: 'edit-publications-btn', type: 'publication' },
            { id: 'edit-updates-btn', type: 'update' }
        ];

        buttons.forEach(({ id, type }) => {
            const btn = document.getElementById(id);
            btn?.addEventListener('click', () => this.requestEdit(type));
        });
    }

    /**
     * 统一的编辑入口：未登录时先请求 Token
     */
    requestEdit(type, id = null) {
        if (!ApiClient.hasValidToken()) {
            EventBus.emit(EVENTS.UI_SHOW_TOAST, {
                message: '🔐 请先输入 GitHub Token 以编辑数据',
                type: 'warning'
            });
            EventBus.emit('ui:request-token', {
                callback: () => EventBus.emit(`ui:edit-${type}`, { id })
            });
            return;
        }
        EventBus.emit(`ui:edit-${type}`, { id });
    }

    /**
     * 全局事件委托（处理详情、编辑、删除按钮点击）
     */
    setupGlobalDelegation() {
        document.addEventListener('click', async (e) => {
            // 项目详情
            const detailsBtn = e.target.closest('.project-details-btn');
            if (detailsBtn) {
                e.preventDefault();
                this.showProjectDetails(detailsBtn.dataset.id);
                return;
            }

            // 编辑（带 data-edit-type 属性）
            const editBtn = e.target.closest('[data-edit-type]');
            if (editBtn) {
                e.preventDefault();
                this.requestEdit(editBtn.dataset.editType, editBtn.dataset.id);
                return;
            }

            // 删除（带 data-delete-type 属性）
            const deleteBtn = e.target.closest('[data-delete-type]');
            if (deleteBtn) {
                e.preventDefault();
                const { deleteType: type, deleteId: id } = deleteBtn.dataset;
                const name = deleteBtn.dataset.deleteName || '该项';

                if (!confirm(`确定要删除「${name}」吗？此操作会同步到 GitHub，不可撤销。`)) return;

                try {
                    await DataService.deleteItem(type, id);
                    EventBus.emit(EVENTS.UI_SHOW_TOAST, { message: '✅ 删除成功', type: 'success' });
                } catch (err) {
                    EventBus.emit(EVENTS.UI_SHOW_TOAST, { message: `❌ 删除失败: ${err.message}`, type: 'error' });
                }
            }
        });
    }

    /**
     * 根据认证状态更新 UI（状态条、编辑按钮显隐）
     */
    updatePermissionUI() {
        const hasToken = ApiClient.hasValidToken();
        const statusDiv = document.getElementById('permission-status');
        const statusMsg = document.getElementById('status-message');
        const enterAdminBtn = document.getElementById('enter-admin-btn');
        const logoutBtn = document.getElementById('logout-btn');

        if (statusDiv && statusMsg) {
            if (hasToken) {
                statusMsg.textContent = '🔓 管理员模式 | 数据实时同步';
                statusDiv.className = 'permission-status status-authenticated';
                if (enterAdminBtn) enterAdminBtn.style.display = 'none';
                if (logoutBtn) {
                    logoutBtn.style.display = 'inline-flex';
                    logoutBtn.onclick = () => {
                        ApiClient.clearToken();
                        EventBus.emit(EVENTS.AUTH_CHANGED);
                        EventBus.emit(EVENTS.UI_SHOW_TOAST, { message: '已退出管理员模式', type: 'info' });
                    };
                }
            } else {
                statusMsg.textContent = '👁️ 游客模式 | 只能查看数据';
                statusDiv.className = 'permission-status status-guest';
                if (logoutBtn) logoutBtn.style.display = 'none';
                if (enterAdminBtn) {
                    enterAdminBtn.style.display = 'inline-flex';
                    enterAdminBtn.onclick = () => {
                        EventBus.emit('ui:request-token', {
                            callback: () => {
                                EventBus.emit(EVENTS.AUTH_CHANGED);
                                DataService.syncFromGitHub();
                            }
                        });
                    };
                }
            }
            statusDiv.style.display = 'flex';
        }

        // 显示/隐藏各区块编辑入口按钮
        ['edit-projects-btn', 'edit-advisors-btn', 'edit-students-btn', 'edit-publications-btn', 'edit-updates-btn']
            .forEach((id) => {
                const btn = document.getElementById(id);
                if (btn) btn.style.display = hasToken ? 'inline-flex' : 'none';
            });
    }

    /**
     * 渲染所有区块
     */
    renderAll() {
        this.renderFilterButtons();
        this.renderProjects();
        this.renderAdvisors();
        this.renderStudents();
        this.renderPublications();
        this.renderUpdates();
        this.renderStats();
        // 通知外部（app.js）重新挂载滚动渐入观察器
        EventBus.emit('ui:rendered');
    }

    /**
     * 首页统计带：在研课题 / 学术成果 / 团队成员
     */
    renderStats() {
        const projects = DataService.getData('projects').length;
        const pubs = DataService.getData('publications').length;
        const members = DataService.getData('advisors').length + DataService.getData('students').length;
        countUpTo(document.getElementById('stat-projects'), projects);
        countUpTo(document.getElementById('stat-pubs'), pubs);
        countUpTo(document.getElementById('stat-members'), members);
    }

    /**
     * 动态生成筛选按钮（基于实际数据中的分类）
     */
    renderFilterButtons() {
        if (!this.DOM.filtersContainer) return;

        const projects = DataService.getData('projects');

        if (projects.length === 0) {
            this.DOM.filtersContainer.innerHTML = `<p class="filters-hint">暂无课题数据，请先添加课题</p>`;
            return;
        }

        const categories = [...new Set(projects.map((p) => p.category))];
        let html = `<button type="button" class="filter-btn ${this.currentFilter === 'all' ? 'active' : ''}" data-filter="all">全部课题</button>`;

        categories.forEach((cat) => {
            const displayName = CATEGORY_MAP[cat] || cat;
            const activeClass = this.currentFilter === cat ? 'active' : '';
            html += `<button type="button" class="filter-btn ${activeClass}" data-filter="${escapeHtml(cat)}">${displayName}</button>`;
        });

        this.DOM.filtersContainer.innerHTML = html;

        this.DOM.filtersContainer.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                this.DOM.filtersContainer.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderProjects();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    /**
     * 渲染课题卡片
     */
    renderProjects() {
        if (!this.DOM.projectsGrid) return;

        const projects = DataService.getData('projects');
        const filtered = this.currentFilter === 'all'
            ? projects
            : projects.filter((p) => p.category === this.currentFilter);

        if (filtered.length === 0) {
            this.DOM.projectsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-flask" style="font-size: 3rem; opacity: 0.3;" aria-hidden="true"></i>
                    <p>暂无相关课题</p>
                    <p style="font-size: 0.9rem;">尝试切换筛选条件或添加新课题</p>
                </div>`;
            return;
        }

        const hasToken = ApiClient.hasValidToken();

        this.DOM.projectsGrid.innerHTML = filtered.map((project) => {
            const statusColor = STATUS_COLORS[project.statusType] || '#1abc9c';
            const statusText = STATUS_TEXT[project.statusType] || project.status || '未知';
            const image = safeUrl(project.image) || DEFAULT_IMAGES.project;

            return `
            <article class="project-card" data-id="${project.id}" data-category="${escapeHtml(project.category)}" data-reveal>
                <div class="project-image">
                    <img src="${image}"
                         alt="${escapeHtml(project.title)}"
                         loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGES.project}'">
                    <span class="project-status-tag" style="background-color: ${statusColor}33; color: ${statusColor};">${escapeHtml(statusText)}</span>
                </div>
                <div class="project-content">
                    <span class="project-category">${CATEGORY_MAP[project.category] || escapeHtml(project.category)}</span>
                    <h3 class="project-title">${escapeHtml(project.title)}</h3>
                    <p class="project-description">${escapeHtml(truncate(project.description, 120))}</p>
                    <div class="project-meta">
                        <div class="project-advisor">
                            <i class="fas fa-user-graduate" aria-hidden="true"></i>
                            <span>${escapeHtml(project.advisor || '未指定')}</span>
                        </div>
                        <div class="project-status-info">
                            <i class="fas fa-circle" style="color: ${statusColor}" aria-hidden="true"></i>
                            <span>${escapeHtml(statusText)}</span>
                        </div>
                    </div>
                    <div class="project-actions">
                        <button type="button" class="btn btn-outline project-details-btn" data-id="${project.id}">
                            <i class="fas fa-info-circle" aria-hidden="true"></i> 详情
                        </button>
                        ${hasToken ? `
                        <button type="button" class="btn btn-outline" data-edit-type="project" data-id="${project.id}" title="编辑课题" aria-label="编辑课题">
                            <i class="fas fa-edit" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="btn btn-outline btn-icon danger" data-delete-type="projects" data-delete-id="${project.id}"
                                data-delete-name="${escapeHtml(project.title)}" title="删除课题" aria-label="删除课题">
                            <i class="fas fa-trash" aria-hidden="true"></i>
                        </button>` : ''}
                    </div>
                    <div class="project-meta-footer">📅 更新于 ${formatDate(project.updatedAt)}</div>
                </div>
            </article>`;
        }).join('');
    }

    /**
     * 请求显示课题详情（由 ModalManager 处理）
     */
    showProjectDetails(projectId) {
        const project = DataService.getData('projects').find((p) => p.id == projectId);
        if (!project) return;
        EventBus.emit('ui:show-details', { type: 'project', data: project });
    }

    /**
     * 渲染导师卡片
     */
    renderAdvisors() {
        if (!this.DOM.advisorsGrid) return;
        const advisors = DataService.getData('advisors');
        const hasToken = ApiClient.hasValidToken();

        if (advisors.length === 0) {
            this.DOM.advisorsGrid.innerHTML = `<div class="empty-state"><p>暂无导师信息</p></div>`;
            return;
        }

        this.DOM.advisorsGrid.innerHTML = advisors.map((advisor) => `
            <article class="advisor-card" data-id="${advisor.id}" data-reveal>
                <div class="advisor-avatar">
                    <img src="${safeUrl(advisor.avatar) || PLACEHOLDER_IMAGES.avatar}"
                         alt="${escapeHtml(advisor.name)}"
                         loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGES.avatar}'">
                </div>
                <h3 class="advisor-name">${escapeHtml(advisor.name)}</h3>
                <p class="advisor-title">${escapeHtml(advisor.title)}</p>
                <p class="advisor-field">${escapeHtml(advisor.field)}</p>
                <p class="advisor-bio">${escapeHtml(truncate(advisor.bio, 150))}</p>
                <div class="advisor-contact">
                    ${advisor.email ? `<a href="${safeUrl(advisor.email.startsWith('mailto:') ? advisor.email : 'mailto:' + advisor.email, true)}" title="发送邮件" aria-label="发送邮件给${escapeHtml(advisor.name)}"><i class="fas fa-envelope"></i></a>` : ''}
                    ${advisor.website ? `<a href="${safeUrl(advisor.website)}" target="_blank" rel="noopener" title="个人主页" aria-label="打开${escapeHtml(advisor.name)}的个人主页"><i class="fas fa-globe"></i></a>` : ''}
                    ${hasToken ? `
                    <button type="button" class="btn-icon" data-edit-type="advisor" data-id="${advisor.id}" title="编辑导师" aria-label="编辑导师${escapeHtml(advisor.name)}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button type="button" class="btn-icon danger" data-delete-type="advisors" data-delete-id="${advisor.id}"
                            data-delete-name="${escapeHtml(advisor.name)}" title="删除导师" aria-label="删除导师${escapeHtml(advisor.name)}">
                        <i class="fas fa-trash"></i>
                    </button>` : ''}
                </div>
                <div class="advisor-meta-footer">📅 更新于 ${formatDate(advisor.updatedAt)}</div>
            </article>`).join('');
    }

    /**
     * 渲染学生卡片
     */
    renderStudents() {
        if (!this.DOM.studentsGrid) return;
        const students = DataService.getData('students');
        const hasToken = ApiClient.hasValidToken();

        if (students.length === 0) {
            this.DOM.studentsGrid.innerHTML = `<div class="empty-state"><p>暂无学生信息</p></div>`;
            return;
        }

        this.DOM.studentsGrid.innerHTML = students.map((student) => `
            <article class="student-card" data-id="${student.id}" data-reveal>
                <div class="student-avatar">
                    <img src="${safeUrl(student.avatar) || PLACEHOLDER_IMAGES.avatar}"
                         alt="${escapeHtml(student.name)}"
                         loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGES.avatar}'">
                </div>
                <h3 class="student-name">${escapeHtml(student.name)}</h3>
                <p class="student-degree">${escapeHtml(student.degree)}</p>
                <p class="student-field">${escapeHtml(student.field)}</p>
                <p class="student-supervisor"><i class="fas fa-user-tie" aria-hidden="true"></i> ${escapeHtml(student.supervisor)}</p>
                <p class="student-research">${escapeHtml(truncate(student.research, 100))}</p>
                <div class="student-contact">
                    ${student.email ? `<a href="${safeUrl(student.email.startsWith('mailto:') ? student.email : 'mailto:' + student.email, true)}" title="发送邮件" aria-label="发送邮件给${escapeHtml(student.name)}"><i class="fas fa-envelope"></i></a>` : ''}
                    ${hasToken ? `
                    <button type="button" class="btn-icon" data-edit-type="student" data-id="${student.id}" title="编辑学生" aria-label="编辑学生${escapeHtml(student.name)}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button type="button" class="btn-icon danger" data-delete-type="students" data-delete-id="${student.id}"
                            data-delete-name="${escapeHtml(student.name)}" title="删除学生" aria-label="删除学生${escapeHtml(student.name)}">
                        <i class="fas fa-trash"></i>
                    </button>` : ''}
                </div>
                <div class="student-meta-footer">📅 更新于 ${formatDate(student.updatedAt)}</div>
            </article>`).join('');
    }

    /**
     * 渲染学术成果（按年份分组折叠列表）
     */
    renderPublications() {
        if (!this.DOM.publicationsGrid) return;
        const pubs = DataService.getData('publications');
        const hasToken = ApiClient.hasValidToken();

        if (pubs.length === 0) {
            this.DOM.publicationsGrid.innerHTML = `<div class="empty-state"><p>暂无学术成果</p></div>`;
            return;
        }

        // 按年份分组，年份倒序
        const groups = new Map();
        pubs.forEach((pub) => {
            const year = getPubYear(pub);
            if (!groups.has(year)) groups.set(year, []);
            groups.get(year).push(pub);
        });
        const years = [...groups.keys()].sort((a, b) => b - a);

        // 默认仅展开最近一年；展开状态在多次渲染间保持
        if (!this.expandedYears) this.expandedYears = new Set([years[0]]);

        this.DOM.publicationsGrid.innerHTML = `<div class="pub-groups">${years.map((year) => {
            const list = groups.get(year);
            const collapsed = this.expandedYears.has(year) ? '' : 'collapsed';
            const rows = list.map((pub) => {
                const typeColor = TYPE_COLORS[pub.type] || '#3498db';
                const doiUrl = pub.doi ? safeUrl(pub.doi.startsWith('http') ? pub.doi : 'https://doi.org/' + pub.doi) : '';
                const linkBtn = pub.link && safeUrl(pub.link) !== '#'
                    ? `<a href="${safeUrl(pub.link)}" target="_blank" rel="noopener" class="pub-link-btn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> 全文</a>`
                    : '';

                return `
                <article class="pub-row" data-id="${pub.id}" data-reveal>
                    <span class="pub-type-chip" style="background: ${typeColor}22; color: ${typeColor};">${escapeHtml(pub.type)}</span>
                    <div class="pub-main">
                        <h4 class="pub-title">${escapeHtml(pub.title)}</h4>
                        <p class="pub-meta">
                            <span class="pub-authors">${escapeHtml(pub.authors)}</span>
                            <span class="pub-venue"> · ${escapeHtml(pub.venue)}</span>
                            ${doiUrl ? ` · <a href="${doiUrl}" target="_blank" rel="noopener">DOI: ${escapeHtml(pub.doi)}</a>` : ''}
                        </p>
                    </div>
                    <div class="pub-actions-row">
                        ${linkBtn}
                        ${hasToken ? `
                        <button type="button" class="btn-icon" data-edit-type="publication" data-id="${pub.id}" title="编辑成果" aria-label="编辑成果">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="btn-icon danger" data-delete-type="publications" data-delete-id="${pub.id}"
                                data-delete-name="${escapeHtml(pub.title)}" title="删除成果" aria-label="删除成果">
                            <i class="fas fa-trash"></i>
                        </button>` : ''}
                    </div>
                </article>`;
            }).join('');

            return `
            <section class="pub-group ${collapsed}" data-year="${year}" data-reveal>
                <button type="button" class="pub-year-toggle" aria-expanded="${!collapsed}">
                    <span class="pub-year-label">${year}<span class="pub-count">${list.length} 篇</span></span>
                    <i class="fas fa-chevron-down pub-chevron" aria-hidden="true"></i>
                </button>
                <div class="pub-list">${rows}</div>
            </section>`;
        }).join('')}</div>`;

        // 年份折叠切换
        this.DOM.publicationsGrid.querySelectorAll('.pub-year-toggle').forEach((btn) => {
            btn.addEventListener('click', () => {
                const group = btn.closest('.pub-group');
                const year = group.dataset.year;
                group.classList.toggle('collapsed');
                const isCollapsed = group.classList.contains('collapsed');
                if (isCollapsed) this.expandedYears.delete(year);
                else this.expandedYears.add(year);
                btn.setAttribute('aria-expanded', String(!isCollapsed));
            });
        });
    }

    /**
     * 渲染研究近况（垂直时间线，按日期倒序）
     */
    renderUpdates() {
        if (!this.DOM.updatesGrid) return;
        const updates = DataService.getData('updates');
        const hasToken = ApiClient.hasValidToken();

        if (updates.length === 0) {
            this.DOM.updatesGrid.innerHTML = `<div class="empty-state"><p>暂无研究动态</p></div>`;
            return;
        }

        const sorted = [...updates].sort((a, b) => new Date(b.date) - new Date(a.date));

        this.DOM.updatesGrid.innerHTML = `
        <div class="timeline">${sorted.map((update) => {
            const typeColor = TYPE_COLORS[update.type] || '#3498db';

            return `
            <article class="timeline-item" data-id="${update.id}" data-reveal>
                <span class="timeline-marker" aria-hidden="true"></span>
                <div class="timeline-card">
                    <div class="timeline-head">
                        <span class="timeline-date" style="background: ${typeColor}22; color: ${typeColor};">${formatDate(update.date)}</span>
                        <span class="timeline-type" style="color: ${typeColor};">${escapeHtml(update.type)}</span>
                    </div>
                    <h3>${escapeHtml(update.title)}</h3>
                    <p class="timeline-content">${escapeHtml(truncate(update.content, 260))}</p>
                    <div class="timeline-project">
                        <i class="fas fa-project-diagram" aria-hidden="true"></i>
                        <span>${escapeHtml(update.project || '未关联')}</span>
                    </div>
                    ${hasToken ? `
                    <div class="timeline-actions">
                        <button type="button" class="btn-icon" data-edit-type="update" data-id="${update.id}" title="编辑近况" aria-label="编辑近况">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="btn-icon danger" data-delete-type="updates" data-delete-id="${update.id}"
                                data-delete-name="${escapeHtml(update.title)}" title="删除近况" aria-label="删除近况">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>` : ''}
                </div>
            </article>`;
        }).join('')}</div>`;
    }
}

// 导出单例（导入即完成初始化与首次渲染）
export default new Renderer();

/**
 * 数字滚动动画：从 0 计数到目标值
 * @param {HTMLElement|null} el 目标元素
 * @param {number} target 目标数值
 */
function countUpTo(el, target) {
    if (!el) return;
    // 后台标签页 / 减少动效偏好：直接显示最终值（rAF 在后台会暂停）
    if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = String(target);
        return;
    }
    const duration = 1000;
    const start = performance.now();
    const step = (now) => {
        const k = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - k, 3); // easeOutCubic
        el.textContent = String(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
    };
    requestAnimationFrame(step);
}

/**
 * 解析成果年份：优先 venue 中的年份，其次 updatedAt / createdAt
 * @param {object} pub 成果记录
 * @returns {number} 年份数字
 */
function getPubYear(pub) {
    const match = String(pub.venue || '').match(/(19|20)\d{2}/);
    if (match) return Number(match[0]);
    const src = pub.updatedAt || pub.createdAt || '';
    const y = Number(String(src).slice(0, 4));
    return Number.isFinite(y) && y > 1900 ? y : 0;
}
