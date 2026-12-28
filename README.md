# 学术研究门户（graduate-research-portal）

课题组研究生课题展示与管理平台，纯静态单页应用，部署于 GitHub Pages：
<https://hth554.github.io/graduate-research-portal/>

## 功能

- **课题展示**：分类筛选、状态标签、详情弹窗
- **导师 / 学生介绍**：头像卡片、联系方式
- **学术成果**：论文、专利等，支持 DOI 跳转
- **研究近况**：动态时间线，按日期倒序
- **管理后台**：管理员输入 GitHub Fine-grained Token 后可直接在网页上增删改数据，改动实时提交到本仓库 `data/*.json`
- **深色模式**：跟随本地存储记忆，首帧前恢复不闪烁
- **响应式 + 无障碍**：移动端抽屉菜单、键盘焦点样式、`prefers-reduced-motion` 支持

## 目录结构

```
├── index.html              # 单页入口
├── css/style.css           # 全站样式（含深色模式与响应式）
├── js/
│   ├── app.js              # 应用入口（主题/菜单/滚动/管理入口）
│   ├── config/
│   │   ├── constants.js    # 仓库配置、分类/状态映射、存储键
│   │   └── default-data.js # 离线兜底数据（与 data/*.json 同步）
│   ├── core/
│   │   ├── ApiClient.js    # GitHub API 封装（Token/超时/冲突重试）
│   │   └── EventBus.js     # 模块间事件总线
│   ├── services/
│   │   └── DataService.js  # 数据层（缓存 + GitHub 持久化 + 回滚）
│   ├── ui/
│   │   ├── Renderer.js     # 五个区块渲染与事件委托
│   │   ├── ModalManager.js # 编辑/详情/Token 弹窗
│   │   └── Toast.js        # 轻提示
│   └── utils/helpers.js    # 转义/URL 安全化/日期工具
├── data/*.json             # 网站内容数据（管理后台写入的就是这些文件）
└── assets/favicon.svg      # 站点图标
```

## 数据管理（管理员）

1. 在 GitHub 生成 **Fine-grained Token**（仅本仓库、`Contents: Read and write`）
2. 点击导航栏「管理」→ 粘贴 Token → 验证通过后即进入管理员模式
3. 各区块出现「编辑」按钮，增删改会自动 commit 到 `data/` 下的对应 JSON 文件

> Token 只保存在浏览器 localStorage 中，不会上传到任何第三方服务器。
> 访客模式仅能浏览（数据文件公开可读）。

## 本地预览

任意静态服务器指向仓库根目录即可，例如：

```bash
python -m http.server 8080
# 或
npx serve .
```

打开 <http://localhost:8080>。

## 部署

GitHub Pages 从 `main` 分支发布。`.nojekyll` 已禁用 Jekyll 处理，推送后约 1 分钟自动生效。
