# QA-REPORT（构建、链接、搜索与移动端响应式测试报告）

> 测试时间：2026-11-27 · 测试环境：本地静态构建 `dist/` + Chromium Headless (Playwright)

## 一、自动化校验结果（`npm run validate:all`）

| 检查项目 | 执行脚本 | 实测结果 |
|---|---|---|
| 内容与品牌真实性校验 | `scripts/validate-content.mjs` | 通过（30 篇原创文章、18 家品牌档案，0 个 2027 年份误用） |
| 135 关键词映射校验 | `scripts/validate-keyword-map.mjs` | 通过（135 个原始关键词完整映射，0 重复编号） |
| 全站技术 SEO 校验 | `scripts/validate-seo.mjs` | 通过（167 个 HTML 页面均通过 Title/Description/H1/Canonical/Sitemap 检查） |
| 全站内部链接校验 | `scripts/check-links.mjs` | 通过（共核验 5,932 个内部链接，0 个断链） |

## 二、Playwright 浏览器实测结果（`scripts/qa-playwright.mjs`）

### 1. 多断点响应式与横向溢出检查

| 测试断点 | 视口宽度 | `scrollWidth` | 是否存在横向溢出 |
|---|---:|---:|---|
| `mobile-360` | 360px | 360px | 否 (`false`) |
| `mobile-390` | 390px | 390px | 否 (`false`) |
| `tablet-768` | 768px | 768px | 否 (`false`) |
| `desktop-1024` | 1024px | 1024px | 否 (`false`) |
| `desktop-1200` | 1200px | 1200px | 否 (`false`) |
| `desktop-1440` | 1440px | 1440px | 否 (`false`) |

### 2. 中文与品牌别名站内搜索实测（`/search/`）

- 搜索 `灵动云`：返回 1 条结果（品牌档案）。
- 搜索 `IEPL`：返回 6 条结果（相关文章与专题）。
- 搜索 `FlyV`：返回 1 条结果（品牌档案 `飞V（FlyV）`）。
- 搜索 `不存在的关键词XYZ123`：返回 0 条结果并正确显示空状态提示。

### 3. 购买前交互式检查清单实测（`/topics/purchase-risk/`）

- 勾选前 3 项后，进度实时更新为 `已完成 3 / 10 项`。

### 4. 已保存截图

- `docs/screenshots/home-desktop-1200.png`
- `docs/screenshots/home-mobile-390.png`
- `docs/screenshots/article-desktop-1200.png`
- `docs/screenshots/brand-desktop-1200.png`
