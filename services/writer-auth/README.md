# 博客写作授权

创建一个私有 GitHub App，仅安装到 Tak1naa/blog，仓库 Contents 设为读写，关闭 Webhook，回调地址设为 `https://tak1na.top/blog/api/writer/callback`。保留用户访问令牌过期设置。

在服务端用受保护的环境变量提供 WRITER_CLIENT_ID 和 WRITER_CLIENT_SECRET。使用 Node 22 运行 `node services/writer-auth/start.mjs`，只监听回环 8792。通过 HTTPS 反向代理保留 /blog/api/writer/ 前缀、Origin 和 Cookie，关闭该路径的访问日志与缓存，限制请求频率。单进程内存会话有效三分钟。禁止把密钥放入静态站点或 VITE 变量。

服务就绪后将 Actions 仓库变量 VITE_WRITER_AUTH_URL 设为 `https://tak1na.top/blog/api/writer/` 并重新构建。未配置时仅可用备用令牌。退出编辑器会清空页面会话，撤销应用授权请到 GitHub 设置。
