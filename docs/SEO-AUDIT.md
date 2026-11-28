# SEO-AUDIT（Bing 技术 SEO 与结构化数据验收报告）

> 核验时间：2026-11-27 · 构建产物：`dist/`（共 167 个静态 HTML 页面）

## 一、技术 SEO 实测结果（`scripts/validate-seo.mjs`）

- **静态 HTML 输出**：Astro SSG 全站输出纯静态 HTML，正文、导航、面包屑与相关链接均在无 JavaScript 时可直接抓取阅读。
- **语言与编码**：167 个 HTML 页面均包含 `<html lang="zh-CN">` 与 `UTF-8`、`viewport` 元标签。
- **唯一 Title 与 Description**：所有可索引页面均具备唯一 `<title>` 与独立 `<meta name="description">`，无重复 Title。
- **主 H1 规范**：全站 167 个 HTML 页面均严格存在 1 个 `<h1>`。
- **Canonical 规范**：全站均配置完整 HTTPS 绝对 URL Canonical（`https://jichangyanxuan.blog/...`）。
- **Robots 与 Sitemap**：
  - `public/robots.txt` 允许抓取全站并指向 `sitemap-index.xml` / `sitemap.xml`。
  - `dist/sitemap-0.xml` 已自动生成，且已验证**不包含** `/search/`、`/404.html` 及 `noindex` 页面。
  - `/search/`、`/categories/[slug]/`、`/tags/`、`/tags/[tag]/`、`/404.html` 均已设置 `<meta name="robots" content="noindex,follow">`。
- **结构化数据**：`WebSite`、`BreadcrumbList`、`BlogPosting` JSON-LD 与页面可见内容保持一致，未生成虚假 `AggregateRating`、`Review` 或不适用的 `Product` Schema。
- **外链规范**：所有 18 家品牌专属推广链接均原样保留参数并添加 `rel="sponsored nofollow noopener noreferrer"`。

## 二、待上线后人工配置项（未在本地伪造）

1. **Bing Webmaster Tools 站点验证**：需在 Bing 站长后台获取真实 `BingSiteAuth.xml` 后放入 `public/` 并部署。
2. **IndexNow 实时通知**：已实现 `scripts/submit-indexnow.mjs`（支持内容哈希增量比对与退避重试）；待域名上线并托管 `<INDEXNOW_KEY>.txt` 后执行 `--live` 提交。
3. **Bing 收录与自然排名**：需上线后在 Bing Webmaster Tools 持续观测，当前本地构建阶段不宣称已收录或已获排名。
