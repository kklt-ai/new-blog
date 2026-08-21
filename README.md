# 卡卡罗特AI · 个人技术博客

> 持续分享通俗易懂的硬核AI教程～

基于 **Astro 5.0.0** 构建的个人技术博客，使用 **Markdown** 管理文章，部署于 **GitHub Pages**。

## ✨ 特性

- 🚀 Astro 5.0.0 + 内容集合（Content Collections）
- 📝 文章使用 Markdown 管理，自动生成列表 / 详情 / RSS / Sitemap
- 🎨 米白 × 红 极简风格，细腻动画（打字机、滚动显现、悬浮卡片）
- 🌙 深色模式（跟随系统 + 手动切换，本地记忆）
- 📱 手机端完全适配（响应式布局 + 移动端菜单）
- ⚡ View Transitions 页面切换动画
- 🔍 标签筛选 + 分页

## 🚀 本地开发

```bash
npm install
npm run dev       # http://localhost:4321
```

## 📦 构建

```bash
npm run build     # 输出到 dist/
npm run preview   # 本地预览构建产物
```

## 📝 写文章

在 `src/content/blog/` 下新建 `.md` 文件即可，frontmatter 格式：

```markdown
---
title: '文章标题'
description: '文章摘要'
pubDate: 2026-08-20
tags: ['AI 入门', '大模型']
---

正文内容（支持 Markdown / 代码高亮）……
```

## 🚢 部署到 GitHub Pages

```bash
# 1. 构建
npm run build

# 2. 推送 dist 到 GitHub Pages（gh-pages 分支）
# 详见 scripts/deploy.sh
```

## 📄 页面

| 路由 | 说明 |
| --- | --- |
| `/` | 首页（Hero + 最新文章 + 标签） |
| `/blog/` | 文章列表（标签筛选 + 分页） |
| `/blog/:slug/` | 文章详情 |
| `/about/` | 个人介绍 |
| `/rss.xml` | RSS 订阅 |

---

© 2026 卡卡罗特AI · [GitHub](https://github.com/kklt-ai)
