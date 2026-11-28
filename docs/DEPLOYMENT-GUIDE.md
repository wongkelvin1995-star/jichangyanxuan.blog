# DEPLOYMENT-GUIDE（部署与 Bing 站长上线指南）

## 一、本地构建与校验

```bash
npm install
npm run import:brands
npm run build
npm run validate:all
```

静态构建产物位于 `dist/` 目录，可直接部署至 Cloudflare Pages、Vercel、Netlify 或任意 Nginx/Caddy 静态托管环境。

## 二、HTTPS、Canonical 与 404 配置要求

1. 强制开启 HTTPS，并将 `www.jichangyanxuan.blog`（或非首选域名）301 重定向至 `https://jichangyanxuan.blog/`。
2. 保持尾斜线策略一致（Astro 已配置 `trailingSlash: 'always'`）。
3. 确保托管平台将 `dist/404.html` 映射为真实 HTTP `404` 状态码，而非软 404 返回 200。

## 三、Bing Webmaster Tools 与 IndexNow 配置

1. **Bing 站点验证**：在 Bing Webmaster Tools 添加 `https://jichangyanxuan.blog/` 后，将官方提供的 `BingSiteAuth.xml` 放入 `public/` 目录并重新构建部署（本项目未预置虚假验证文件）。
2. **Sitemap 提交**：在 Bing Webmaster Tools 提交 `https://jichangyanxuan.blog/sitemap-index.xml`。
3. **IndexNow 配置**：
   - 生成随机 32 位十六进制 Key，并将 `<KEY>.txt` 放入 `public/` 目录部署上线。
   - 部署成功后执行增量提交（仅提交新增、实质修改或删除的 URL）：

```bash
INDEXNOW_KEY=<你的Key> node scripts/submit-indexnow.mjs --live
```
