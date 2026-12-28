// js/config/constants.js
// 全局常量配置（GitHub 仓库、存储键、分类与状态映射的唯一来源）

// 分类名称映射表
export const CATEGORY_MAP = {
    'ai_model': '🤖 人工智能与大模型',
    'eco_remote_sensing': '🛰️ 生态遥感',
    'urban_ecology': '🌆 城市生态',
    'betel_nut_yellowing': '🌴 槟榔黄化病',
    'eco_process': '🌿 生态过程',
    'engineering': '⚙️ 工程技术',
    'science': '🔬 基础科学',
    'medical': '💊 医学健康',
    'humanities': '📚 人文社科'
};

// 状态颜色映射
export const STATUS_COLORS = {
    'preparation': '#f39c12',
    'in-progress': '#3498db',
    'completed': '#2ecc71',
    'pending': '#ff6b6b'
};

// 状态文本映射
export const STATUS_TEXT = {
    'preparation': '筹备中',
    'in-progress': '进行中',
    'completed': '已完成',
    'pending': '待审核'
};

// 类型颜色（成果 / 近况共用）
export const TYPE_COLORS = {
    '期刊论文': '#2ecc71',
    '会议论文': '#9b59b6',
    '专利': '#e74c3c',
    '专著': '#f39c12',
    '技术报告': '#3498db',
    '在审论文': '#f39c12',
    '初稿修改': '#9b59b6',
    '项目进展': '#2ecc71',
    '学术活动': '#9b59b6',
    '科研资助': '#e74c3c',
    '团建活动': '#f39c12',
    '荣誉': '#1abc9c',
    '产学研合作': '#34495e'
};

// GitHub 仓库配置（ApiClient / 数据服务统一引用）
export const GITHUB_CONFIG = {
    owner: 'HTH554',
    repo: 'graduate-research-portal',
    branch: 'main',
    dataPath: 'data'
};

// 本地存储键名
export const STORAGE_KEYS = {
    TOKEN: 'github_pat_token',
    THEME: 'lab_theme_preference',
    DATA_CACHE: 'research_portal_data',
    FILTER_STATE: 'project_filter_state'
};

// 站点信息
export const SITE_CONFIG = {
    name: '学术研究门户',
    baseUrl: 'https://hth554.github.io/graduate-research-portal/'
};

// 默认配图（新增记录时的初始图片）
export const DEFAULT_IMAGES = {
    project: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500',
    advisor: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200',
    student: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
};

// 图片加载失败时的本地占位图（内联 SVG，不依赖外网）
const svgPlaceholder = (label, width = 600, height = 400) =>
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
        `<rect width="${width}" height="${height}" fill="#e9ecef"/>` +
        `<text x="${width / 2}" y="${height / 2}" font-family="sans-serif" font-size="26" fill="#6c757d" text-anchor="middle" dominant-baseline="middle">${label}</text>` +
        `</svg>`
    );

export const PLACEHOLDER_IMAGES = {
    project: svgPlaceholder('暂无图片'),
    avatar: svgPlaceholder('暂无头像', 200, 200)
};
