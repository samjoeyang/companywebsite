# 不丁科技公司官网

上海不丁网络科技有限公司官网源码。Vite + 原生 JavaScript，无 Bootstrap / jQuery。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

产物输出到 `dist/`，仅含静态文件，可直接上传阿里云 OSS。

```bash
npm run preview   # 本地预览 dist
```

## 目录

- `index.html` — Vite 入口
- `src/` — 页面脚本与设计 Token 样式
- `public/` — 原样复制到 `dist/` 的静态文件（favicon、Logo、robots.txt、sitemap.xml、llms.txt）
- `dist/` — 构建产物（不提交）

## 域名与统计

- 官网域名：`www.zhenzhidaole.com`、`www.unordinary.cn`
- 统计脚本仅在这两个域名下按 hostname 注入；其他域名不注入
- `base: './'` 保证 `dist` 在 OSS 自定义域名或子路径下可用

## 部署要点（阿里云 OSS）

1. 上传 `dist/` 内全部文件到 Bucket 根目录，保持相对路径。
2. 静态网站托管：首页文档 `index.html`，错误文档 `index.html`（可选，SPA 不需要）。
3. 绑定自定义域名并配置 CNAME；如需 HTTPS，先申请证书。
4. 更新 CDN 缓存（如启用 CDN）。
