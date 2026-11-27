# 角色展览（单页静态站点）

一个用于角色展览的静态网页：索引页搜索角色 → 点击进入详情页。
磨砂玻璃卡片、可切换背景、可自由调整的遮罩拉杆，并附带防下载 / 防截图的“威慑”措施。

## 文件结构

```
character-exhibition/
├── index.html          # 索引页（搜索 + 角色卡片网格）
├── character.html      # 角色详情页
├── css/
│   └── style.css       # 全部样式（独立文件）
├── js/
│   ├── data.js         # ★ 角色数据，你主要编辑这里
│   ├── index.js        # 索引页渲染与搜索
│   ├── character.js    # 详情页渲染 / 背景切换 / 遮罩拉杆
│   └── protect.js      # 防下载 / 防截图措施
└── images/             # ★ 放你的图片（建议按角色分子目录）
```

## 怎么填充内容

1. 把图片放进 `images/` 目录，例如 `images/ailin/cover.jpg`。
2. 打开 `js/data.js`，每个角色是一个 `{ ... }` 对象：

   - `id`：唯一英文标识，详情页跳转用（不要重复）。
   - `name` / `subtitle`：角色名 / 一句话简介。
   - `cover` / `avatar`：索引卡片封面 / 详情页头像。
   - `keywords`：搜索关键词数组。
   - `backgrounds`：可选背景图列表，`{ src, label }`，label 是切换按钮上的字。
   - `sections`：详情页内容框架，支持三种类型：
     - `list`：键值对资料 → `items: [{ label, value }]`
     - `text`：大段文字 → `content: "..."`（支持 `\n` 分段）
     - `gallery`：图集 → `items: [{ src, caption }]`

3. 想加角色：复制一个 `{ ... }` 块，改掉 `id`/`name` 即可。
4. 演示用的 `_demoBg()` 生成的是渐变占位图，正式使用时把路径换成真实图片。

## 部署到 GitHub Pages

1. 新建一个仓库，把整个 `character-exhibition/` 文件夹里的内容推到仓库根目录
   （`index.html` 必须在根目录）。
2. 仓库 **Settings → Pages**，Source 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`。
3. 保存后稍等片刻，会得到 `https://你的用户名.github.io/仓库名/` 的访问地址。

## 关于“防截图 / 防下载”的说明（请务必阅读）

**纯静态网页在技术上无法做到真正的防截图、防下载。** 原因：

- 系统级截图（PrintScreen、系统截图工具）由操作系统完成，网页无法拦截或阻止。
- 图片最终都会传输到浏览器，懂技术的人用 DevTools 或直接访问图片 URL 仍可拿到原图。
- 真正能防截图的只有带 DRM 的视频（如 Netflix），需要付费的 DRM 服务，静态托管做不到。

本项目实现的是**提高门槛的威慑措施**：

- 禁用右键菜单、图片拖拽、Ctrl+S 保存、Ctrl+P 打印、F12 / 开发者工具快捷键。
- 图片用 CSS 背景渲染（而非 `<img>`），减少“图片另存为”入口。
- 全站铺一层半透明动态水印。
- **切后台 / 失去焦点时自动用遮挡层盖住内容**，这样后台截图只能截到遮挡层而不是角色内容。

如需关闭“切后台隐藏”，打开 `js/protect.js`，把 `CONFIG.hideOnBlur` 改为 `false`。
