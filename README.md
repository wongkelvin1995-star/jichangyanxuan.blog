# 2026 机场严选（jichangyanxuan.blog）

> Select Network · 基于 **12 · Swiss Grid** 瑞士网格简白框架构建的静态研究型博客

## 技术栈

- **框架**：Astro 5 (SSG 静态生成) + TypeScript + Markdown Content Collections
- **设计系统**：12 · Swiss Grid（`#F7F7F7` / `#FFFFFF` / `#252B32` / `#B42C29`）
- **搜索**：构建时生成 `public/search-index.json`，支持中文、英文与 18 家品牌别名检索
- **SEO**：独立 Canonical、Open Graph、`WebSite`/`BlogPosting`/`BreadcrumbList` JSON-LD、`robots.txt`、`sitemap-index.xml` 与增量 `IndexNow` 脚本

## 常用命令

```bash
npm run dev            # 启动本地开发服务器
npm run import:brands  # 从 content-source/airport-brand-md/ 重新解析 18 家品牌档案
npm run build          # 生成搜索索引并构建静态站点到 dist/
npm run validate:all   # 运行内容、135关键词映射、SEO 与全站内链校验
```
