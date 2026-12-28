// sw.js
// Service Worker：离线缓存支持
// 策略：全部 GET 请求走「网络优先，失败回退缓存」——保证内容更新即时可见，
// 同时在离线/弱网时仍能展示站点骨架与最近一次拉取的数据

// 每次部署更新脚本/样式后应递增版本号：激活时自动清空旧缓存，
// 避免网络抖动时「离线回退」端出陈旧的 JS/CSS 造成新旧混搭
const CACHE_NAME = 'portal-cache-v2';

// 核心资源预缓存（相对路径，兼容 /graduate-research-portal/ 子路径部署）
const CORE_ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/app.js',
    './js/config/constants.js',
    './js/config/default-data.js',
    './js/core/ApiClient.js',
    './js/core/EventBus.js',
    './js/services/DataService.js',
    './js/ui/ModalManager.js',
    './js/ui/Renderer.js',
    './js/ui/Search.js',
    './js/ui/Toast.js',
    './js/utils/helpers.js',
    './assets/favicon.svg',
    './assets/projects/eucalypt-lifecycle.svg',
    './assets/projects/urban-microbe-sem.svg',
    './assets/projects/wue-gradient.svg',
    './assets/projects/campus-rs.svg'
];

// 安装：预缓存核心资源（绕过 HTTP 缓存取最新）
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
            .then(() => self.skipWaiting())
    );
});

// 激活：清理旧版本缓存
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

// 请求拦截：网络优先，失败回退缓存
self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    // 非http(s)请求（扩展等）直接跳过
    if (!/^https?:$/.test(req.url.split(':')[0])) return;

    event.respondWith(
        fetch(req)
            .then((response) => {
                // 仅缓存成功响应
                if (response && (response.ok || response.type === 'opaque')) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
                }
                return response;
            })
            .catch(async () => {
                // 离线回退：缓存 → 页面导航回退到 index.html
                const cached = await caches.match(req);
                if (cached) return cached;
                if (req.mode === 'navigate') {
                    return (await caches.match('./index.html')) || Response.error();
                }
                return Response.error();
            })
    );
});
