---
title: About
date: 2026-09-21 09:00:00
updated: 2026-12-11 19:50:00
type: page
comments: true
description: 关于 Takina（立立子 / Li³⁺）——北京交通大学计科在读，平时写 Java 后端、折腾 Linux 工具和自托管服务，也搭 LLM 评测沙箱。
---

<div data-post-lang="zh-CN">

# Takina

Takina（立立子 / Li³⁺），北京交通大学计算机科学与技术（铁路信息技术方向）2024 级本科生。

平时主要写 Java / Spring Boot 后端，折腾 Linux 工具、软路由和自托管服务，也在做一些 AI 应用与代码安全评测相关的项目。这个博客用来放自己平时折腾出来的东西、踩坑记录和写着玩的技术文章，偶尔也会吐槽两句。

## 信息

- **常驻**：北京
- **学校 / 专业**：北京交通大学 · 计算机科学与技术（2024 级）
- **主力语言与技术栈**：Java（Spring Boot）、Python、TypeScript / React、Rust（CLI / TUI / Tauri）、Linux（Fedora / Debian）、Docker / Podman、MySQL、Redis、RabbitMQ、HAProxy / Nginx
- **其他接触过的东西**：C/C++、RISC-V / Verilator / NEMU 课程实验；另外独立做过一段城市空间数据 / GIS 处理（实习）
- **GitHub**：[https://github.com/Tak1naa](https://github.com/Tak1naa)
- **思源论坛主页**：[https://www.bjtu.top/u/Takina/discussions](https://www.bjtu.top/u/Takina/discussions)
- **自建测速站**：[https://tak1na.top/speedtest/](https://tak1na.top/speedtest/)
- **订阅**：[RSS 2.0](/feed.xml) · [Atom](/atom.xml)

## 在折腾的项目

- **[BJTUselfService-Lite](https://github.com/Tak1naa/BJTUselfService-Lite)**：因为原版没有 Linux 客户端，用 Rust 写的交大自由行 CLI + TUI，支持课表、邮箱、作业、GPA、空教室、课件和大物实验，单文件 3.5–9 MiB。[发布说明](/posts/bjtuselfservice-lite-v1/)
- **[Agent-Harness](https://github.com/Tak1naa/Agent-Harness)**：大创项目，研究静态分析（Bandit + AST）对大模型生成 Python 安全测试的影响，带 rootless Podman 隔离沙箱和真实副作用探针。
- **[TiCenter（题枢）](https://github.com/Tak1naa/TiCenter)**：Spring Boot + React + Qdrant 的文件优先 AI 题库工作台，实现了 BM25 + 向量 RRF 融合检索和 SSE 引用回跳（目前暂停在阶段快照）。
- **[PackPort](https://github.com/Tak1naa/PackPort)**：Fedora 下基于 Python + GTK4 / Libadwaita 的拖放安装包工具，支持 RPM、DEB、AppImage 和 Flatpak，用 Polkit 做权限分离。
- **[SpeedTest](https://github.com/Tak1naa/SpeedTest)**：自建校园网双栈测速节点，Web Worker + HAProxy + Redis 限流，不存用户负载。[架构记录](/posts/speedtest-architecture/)
- **[TokenMon](https://github.com/Tak1naa/Tokenmon)**：Rust + Tauri 写的轻量桌面小工具，用来看模型网关余额和 Token 消耗。
- **[Cafeteria-Management](https://github.com/Tak1naa/Cafeteria-Management)** & **[QAsystem](https://github.com/Tak1naa/QAsystem)**：课程实训做的 Spring Boot 多服务联动系统与动车检修领域问答原型。

更多详情可以看 [作品页](/projects/)。

## 网站说明

- **协议**：除非另有说明，本站原创文章默认按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授权，转载注明出处即可。
- **评论**：GitHub Pages 端评论基于 [giscus](https://giscus.app/) 存在本仓库的 GitHub Discussions 里，登录 GitHub 就能直接开喷或指出技术错误，我不会删反驳意见。
- **阅读模式**：顶栏右侧可以一键切中英文、浅深色，或者点书本图标切到**极简阅读模式**（关掉壁纸和动效，只看字）。
- **隐私**：不塞追踪 Cookie；语言、主题和极简模式偏好都只存在你自己的浏览器本地存储里。

</div>

<div data-post-lang="en" hidden>

# Takina

Takina (Li³⁺), a Computer Science undergraduate at Beijing Jiaotong University (Class of 2028, Railway Information Technology track).

I spend most of my time writing Java / Spring Boot backends, tinkering with Linux tooling, home routers, and self-hosted services, and building LLM security evaluation harnesses. This blog is where I keep build notes, debugging write-ups, project releases, and occasional rants.

## Info

- **Location**: Beijing, China
- **Education**: B.Eng. in Computer Science, Beijing Jiaotong University (2024–2028)
- **Main Stack**: Java (Spring Boot), Python, TypeScript / React, Rust (CLI / TUI / Tauri), Linux (Fedora / Debian), Docker / Podman, MySQL, Redis, RabbitMQ, HAProxy / Nginx
- **Other Areas**: C/C++, RISC-V / Verilator / NEMU labs, plus a separate internship track in urban spatial data / GIS
- **GitHub**: [https://github.com/Tak1naa](https://github.com/Tak1naa)
- **Forum Posts**: [https://www.bjtu.top/u/Takina/discussions](https://www.bjtu.top/u/Takina/discussions)
- **Speedtest Node**: [https://tak1na.top/speedtest/](https://tak1na.top/speedtest/)
- **Feeds**: [RSS 2.0](/feed.xml) · [Atom](/atom.xml)

## Projects

- **[BJTUselfService-Lite](https://github.com/Tak1naa/BJTUselfService-Lite)**: Cross-platform Rust CLI + TUI for BJTU campus services (schedule, mailbox, homework, GPA, rooms, courseware, PhyVlab) in a single 3.5–9 MiB binary. [Release Post](/posts/bjtuselfservice-lite-v1/)
- **[Agent-Harness](https://github.com/Tak1naa/Agent-Harness)**: Undergraduate research prototype testing Bandit + AST guided security test synthesis in rootless Podman sandboxes with real side-effect probes.
- **[TiCenter](https://github.com/Tak1naa/TiCenter)**: File-first AI question bank workbench built with Spring Boot, React, Qdrant hybrid RAG (BM25 + vector RRF), and SSE citations (paused snapshot).
- **[PackPort](https://github.com/Tak1naa/PackPort)**: Fedora GTK4/Libadwaita drag-and-drop installer for RPM, DEB, AppImage, and Flatpak with Polkit privilege separation.
- **[SpeedTest](https://github.com/Tak1naa/SpeedTest)**: Self-hosted dual-stack speed test node using Web Workers, HAProxy TLS, and Redis rate limiting. [Architecture Post](/posts/speedtest-architecture/)
- **[TokenMon](https://github.com/Tak1naa/Tokenmon)**: Lightweight Rust + Tauri desktop monitor for LLM gateway balance and token usage.
- **[Cafeteria-Management](https://github.com/Tak1naa/Cafeteria-Management)** & **[QAsystem](https://github.com/Tak1naa/QAsystem)**: Multi-service Spring Boot integration project and rail maintenance domain QA prototype.

See [Projects](/projects/) for the full list.

## Site Notes

- **License**: Original posts are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) unless noted otherwise.
- **Comments**: Powered by [giscus](https://giscus.app/) (GitHub Discussions). Corrections and disagreements are welcome.
- **Minimal Mode**: Toggle language, dark mode, or the distraction-free Minimal Reading Mode anytime from the top bar.
- **Privacy**: No tracking cookies; preferences stay in local browser storage.

</div>
