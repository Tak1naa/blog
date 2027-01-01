# Takina Portfolio & Blog

A high-performance personal engineering blog and interactive showcase built with **Hexo 7** and **Solitude 4**.

Features an aesthetic layout with a top hero title space, sticky sidebar, alternating horizontal post cards, and an isolated TypeScript enhancement layer for dynamic media and interactive visual components.

## Highlights & Features

- **Full-Screen Ambient Carousel & Video Background**: Smooth crossfading wallpapers with fallback handling and dark-mode overlay calibration.
- **Persistent Howler.js Audio Player**: Docked floating player supporting local audio tracks, synchronized LRC lyrics, Media Session API, and playlist controls.
- **Takina Companion v1**: Live2D idle poses plus three on-demand transparent video actions, jelly clicks, inertial dragging, gentle edge/Dock rebounds, and a keyboard-accessible action menu. Off by default.
- **Typography & Motion Atmosphere**: Typewriter subtitle cycling, ambient canvas cherry-blossom particles, and smooth layout transitions without breaking PJAX cycles.
- **Accessible & Scalable**: Fully responsive, dark mode aware, respects `prefers-reduced-motion`, and self-hosts core static vendor assets.

## 站内写作

### 在线发布

打开 [博客](https://tak1naa.github.io/blog/) 的「写文章」或文章页的「编辑本文」，手机上点顶栏铅笔。仅限 Tak1naa。配置 [GitHub App 授权服务](services/writer-auth/README.md) 后可点击「使用 GitHub 登录」。备用方式为创建短期细粒度令牌，仓库仅选 Tak1naa/blog，Contents 选 Read and write。在可信的博客页面输入，令牌仅保留在页面内存中。点 × 只是收起，点「退出」或关闭标签页结束会话。

新建时填写链接名，在「文章信息」中修改标题，点「返回正文」。支持 Markdown、HTML、内联 CSS 和媒体。在线预览使用 Marked，Hexo 特有语法以构建结果为准。点「发布」或 Ctrl+S 确认后，文章和引用的媒体会一起提交到公开仓库 main。冲突时先复制未保存的内容，再重新载入。不要上传隐私信息或未经检查的 HTML。

「构建」链接指向 GitHub Actions。发布工作流自动更新 Pages，同时生成独立的 server-site 构建包，服务器仍需另行部署。评论区登录与写作授权相互独立。

### 本机保存

在 Linux 桌面运行 `./写博客.sh`，默认浏览器会打开本机博客。首页顶栏点「写文章」新建，在文章页点「编辑本文」直接修改当前文章。博客顶栏的明暗切换会同步到编辑器和预览。点 × 收起编辑器，按 Ctrl+C 停止本机服务。关闭标签页后需要重新启动配对。

默认复用上次构建的页面，首次缺少页面时自动构建。要在博客列表和文章页看到保存后的内容，重新运行 `./写博客.sh --build`。含编辑入口的站点部署后，可用 `./写博客.sh --online` 从线上博客进入，浏览器可能要求允许访问本机。这两种脚本启动方式都使用本机写作服务。

- 顶栏选择现有文章，或点「新建」，填写链接名和文章信息。链接名决定 `source/_posts/<链接名>.md` 和文章 URL。日期使用博客配置的 UTC。
- 正文支持 Markdown、HTML 和内联 CSS。预览使用 Hexo 的 Markdown 渲染器，允许本地媒体，不执行脚本。点击「分栏」切换横向布局。双语文章可切换预览语言。主题样式、Hexo 标签插件及外部资源以最终构建为准。
- 拖入、粘贴或选择图片、音频、视频。单个文件上限 64 MiB，每次启动最多暂存 256 MiB。点「保存」或 Ctrl+S 时，文中引用的暂存文件会写到 `source/media/uploads/`。保存过的媒体不会随正文删除自动清理。
- 写作台只监听本机回环地址，启动链接两分钟内可配对一次，编辑会话只用于当前浏览器标签页。不要分享启动链接。仅在可信的个人账户中运行，保管好浏览器会话和源码目录。
- 保存会修改本机源码，不执行 Git 或发布操作。下次构建会包含已保存的文章和媒体。仅插入可信 HTML，编辑器的预览沙箱不适用于已发布网页。
- 可用 `node tools/editor/test.mjs` 对临时文章目录做浏览器验证，必要时用 `BROWSER_EXECUTABLE` 指定 Chromium。

## Local Development

Prerequisites: Node.js 22 and pnpm 11.

```bash
pnpm install
pnpm dev
```

Production build and checks:

```bash
pnpm check
pnpm build
```

## 看板娘第一版 / Takina companion v1

2026-11-17：Live2D 外观已按标准图 `base-transparent.png` 重制，恢复长刘海、硬高光与原始服装配色，重新导出模型并保留现有动作。可编辑素材、补绘提示词、复现与备份位置见 [制作记录](artwork/live2d/takina-chibi/STATUS.md)。The model now follows the supplied standard artwork; existing video actions and interactions are preserved.

在底部 Dock 点击角色头像召唤泷奈。右键点击角色，或聚焦角色后按 `Shift+F10`，即可打开动作菜单；方向键选择，`Enter` 点播，`Esc` 关闭。点击有果冻回弹；直接拖动后松手会惯性滑动，并轻碰屏幕/Dock 边缘。默认自动回到 Dock，关闭菜单中的“松手后自动归位”后会记住自由放置的位置。短距离漫游默认关闭。

- **视频动作**：伸懒腰、认真思考、左右张望。采用用户提供视频的静音 VP9 Alpha 派生文件，总计约 2.53 MiB；按需加载一个播放器，播放结束恢复同一个 Live2D 模型。张望片段裁到 5.33 秒，避开原片后段出现的额外物体。素材处理记录位于 `artwork/pet-video-study/`，发布文件位于 `source/media/companion/`。
- **Live2D 动作**：眨眼、打瞌睡、开心晃动、招手、惊讶、不满、口型问候、休息与点击唤醒。随机动作间隔 16–26 秒；拖拽、菜单或工具面板操作期间暂缓随机点播。切换动作、拖拽、隐藏页面、关闭看板娘都会清理视频和相关交互。
- **天气与本地待办**：菜单打开工具面板。输入城市并提交后，才会请求 Open-Meteo；手选城市查询实况，不自动定位。待办仅保存在当前浏览器，可增删改、完成及设置到期时间；网页打开且角色清醒时提供气泡提醒。无聊天模型、服务端任务或系统通知。
- **兼容与隐私**：移动端和减少动态效果偏好下保持关闭。浏览器不支持透明视频或视频失败时使用 Live2D 表情回退。Chromium 已验证透明播放；Safari/WebKit 尚未实机验收。清除站点存储会删除本地待办与偏好；天气使用第三方服务，网络失败会显示重试提示。

配置入口为 `source/_data/experience.yml` 的 `live2d.videos`，交互实现为 `src/enhancements/companion*.ts`。设计参考 [dsh-pet](https://github.com/PC2005-cloud/dsh-pet) 的动作库交互方向，未引入其角色素材或运行服务。保留本项目已有 Live2D、Dock、音乐和评论架构。

For desktop visitors, summon Takina from the Dock and right-click (or press `Shift+F10` while focused) to choose actions. Three transparent clips complement the existing Live2D rig; gestures, random poses, sleep/wake and optional short roaming remain client-side. Weather is requested only after a city search; tasks and preferences stay in this browser. Video failure falls back to Live2D. Safari/WebKit remains unverified.

Build before previewing; the static server does not watch TypeScript changes:

```bash
pnpm build
python3 -m http.server 4014 --bind 127.0.0.1 --directory public
```

Companion-specific browser checks use their own loopback port and one worker:

```bash
pnpm exec playwright test tests/e2e/companion.spec.ts --config playwright.companion.config.ts --trace off
```

The browser fixture disables background particles, typewriter effects and carousel autoplay to isolate companion behavior under software WebGL. Production settings remain unchanged; this suite does not constitute full-site visual or performance acceptance.

If Playwright's bundled Chromium is unavailable, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an installed Chromium executable. Run `pnpm exec vitest run --maxWorkers=2` on resource-constrained machines.

## 页脚访问统计

网站最底部显示“今日访问次数”和“累计访问次数”，随语言切换为中文或英文。数据来自[不蒜子](https://www.busuanzi.cc/doc.php)，按全站页面访问次数（PV）统计，包含刷新与 PJAX 页面切换；同一页面的重复生命周期事件不会重复上报。今日数据由统计服务每日归零，累计数据以该服务为该域名保存的记录为准，不能补回未接入期间的历史访问。

通过 `source/_data/visit_stats.yml` 的 `enabled` 开关控制。客户端按不蒜子 3.6.9 官方脚本的 POST 契约读取计数，不加载远程统计脚本；只发送当前域名和页面路径、来源站点域名，不发送 URL 查询参数或片段，也不使用 Cookie 或本地计数。第三方服务仍会接收到正常网络请求信息（包括 IP）。

`localhost`、IP 地址及无域名的本地预览不请求统计接口，数字显示“—”，悬停可查看说明。网络错误、超时或无效数据同样显示“—”，不伪造为 0；发布到受支持的正式域名后才能验收真实累计数据。服务当前还限制域名长度，接入要求以其文档和站点公告为准。

本地验证使用模拟统计响应，避免污染正式数据：`pnpm exec playwright test tests/e2e/visit-stats.spec.ts --config playwright.companion.config.ts --trace off`。覆盖桌面/移动端、浅深色、语言切换、PJAX 去重、接口失败和本地预览不计数。

## GitHub Pages

地址为 <https://tak1naa.github.io/blog/>，沿用仓库现有的 `blog-pages` 分支根目录发布。运行 `pnpm build:pages` 生成 `artifacts/pages/site/blog/`，将此目录的内容发布到该分支，包含 `.nojekyll`；源码继续保存在 `main`。构建会验证 `/blog/` 路径下的页面、资源和配置，`release.json` 记录对应源码提交。

Pages 配置位于 `deploy/_config.github-pages.yml`，与服务器部署配置独立。该版本保留本地音乐、Live2D、透明视频和访问统计；不请求 Pages 上不存在的音乐/评论 API。文章页提供返回服务器版参与评论的链接。访问统计仍依赖第三方服务，失败时显示“—”。

构建后的本地验收：`pnpm exec playwright test --config playwright.pages.config.ts`。线上验收可设置 `PAGES_BASE_URL=https://tak1naa.github.io/blog/` 使用相同测试。GitHub Pages 发布源码和流程说明见[官方文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
