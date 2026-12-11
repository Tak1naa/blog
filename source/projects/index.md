---
title: Projects
date: 2026-12-11 19:00:00
type: page
comments: false
comment: false
description: Takina 在 GitHub 维护的开源项目与自建服务清单。
---

<div data-post-lang="zh-CN">

# 作品与项目

平时写的一些后端、AI 评测工具、Linux 桌面/终端小工具和自建服务，代码都在 [GitHub](https://github.com/Tak1naa?tab=repositories)。

<div class="ff-project-grid">
  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="/posts/bjtuselfservice-lite-v1/">BJTUselfService-Lite</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>原版交大自由行没有 Linux 客户端，干脆用 Rust 重写的轻量 CLI + TUI 终端版。支持课表、邮箱、作业提交下载、GPA、空教室、课件和大物实验，单文件 3.5–9 MiB，零外部运行库。</p>
    <ul class="ff-project-tags">
      <li>Rust</li>
      <li>CLI / TUI</li>
      <li>Linux / Win / macOS</li>
    </ul>
    <div class="ff-project-links">
      <a href="/posts/bjtuselfservice-lite-v1/">发布说明 →</a> · <a href="https://github.com/Tak1naa/BJTUselfService-Lite" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/Agent-Harness" target="_blank" rel="noopener noreferrer">Agent-Harness</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>大创研究原型：在固定模型与调用预算下，对照评测 Bandit 静态告警与 AST 函数上下文对大模型生成 Python 安全测试的有效性，带 rootless Podman 沙箱隔离与真实副作用探针。</p>
    <ul class="ff-project-tags">
      <li>Python</li>
      <li>Bandit / AST</li>
      <li>Podman</li>
      <li>MCP</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/Agent-Harness" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/TiCenter" target="_blank" rel="noopener noreferrer">TiCenter（题枢）</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>文件优先的 AI 题库工作台：围绕题目文件阅读、多文件工作区和引用回跳设计，采用 Spring Boot + React + Qdrant 实现 BM25 与向量 RRF 混合检索及 SSE 流式回答（阶段快照）。</p>
    <ul class="ff-project-tags">
      <li>Java / Spring Boot</li>
      <li>React / TypeScript</li>
      <li>Qdrant RAG</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/TiCenter" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/PackPort" target="_blank" rel="noopener noreferrer">PackPort</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Fedora 桌面本地包拖放安装器：统一处理 RPM、DEB、AppImage 和 Flatpak；前端以普通用户运行，系统级安装通过受限 Polkit helper 权限分离执行并记录事务日志。</p>
    <ul class="ff-project-tags">
      <li>Python</li>
      <li>GTK4 / Libadwaita</li>
      <li>Polkit / DNF</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/PackPort" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="/posts/speedtest-architecture/">SpeedTest 自建测速节点</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>基于 LibreSpeed/bg6cq 搭建的校园网双栈测速站，浏览器端 Web Worker 并发采样、HAProxy 终结 TLS、Redis 限流与 7 天非持久化榜单，零用户负载留存。</p>
    <ul class="ff-project-tags">
      <li>WebWorker</li>
      <li>HAProxy TLS</li>
      <li>Redis</li>
      <li>IPv4 / IPv6</li>
    </ul>
    <div class="ff-project-links">
      <a href="/posts/speedtest-architecture/">架构记录 →</a> · <a href="https://github.com/Tak1naa/SpeedTest" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/Tokenmon" target="_blank" rel="noopener noreferrer">TokenMon</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>基于 Rust 与 Tauri 做的轻量桌面监控工具，用来查看模型网关余额、Token 消耗与状态诊断。</p>
    <ul class="ff-project-tags">
      <li>Rust</li>
      <li>Tauri</li>
      <li>TypeScript</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/Tokenmon" target="_blank" rel="noopener noreferrer">GitHub 源码 →</a>
    </div>
  </article>
</div>

</div>

<div data-post-lang="en" hidden>

# Projects

Selected backend services, AI evaluation tooling, Linux desktop/CLI utilities, and self-hosted infrastructure — all open on [GitHub](https://github.com/Tak1naa?tab=repositories).

<div class="ff-project-grid">
  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="/posts/bjtuselfservice-lite-v1/">BJTUselfService-Lite</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Cross-platform Rust CLI + TUI rewrite for BJTU campus services (schedule, mailbox, homework, GPA, rooms, courseware, PhyVlab). Zero external runtime, 3.5–9 MiB standalone builds for Linux, Windows, and macOS.</p>
    <ul class="ff-project-tags">
      <li>Rust</li>
      <li>CLI / TUI</li>
      <li>Linux / Win / macOS</li>
    </ul>
    <div class="ff-project-links">
      <a href="/posts/bjtuselfservice-lite-v1/">Release Post →</a> · <a href="https://github.com/Tak1naa/BJTUselfService-Lite" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/Agent-Harness" target="_blank" rel="noopener noreferrer">Agent-Harness</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Undergraduate research prototype measuring static-guided (Bandit + AST) LLM security test synthesis inside rootless Podman sandboxes with real side-effect probes and paired evaluation runs.</p>
    <ul class="ff-project-tags">
      <li>Python</li>
      <li>Bandit / AST</li>
      <li>Podman</li>
      <li>MCP</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/Agent-Harness" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/TiCenter" target="_blank" rel="noopener noreferrer">TiCenter</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>File-first AI question workspace built with Spring Boot, React/TypeScript, and Qdrant hybrid retrieval (BM25 + vector RRF) with SSE citation jump-back (paused snapshot).</p>
    <ul class="ff-project-tags">
      <li>Java / Spring Boot</li>
      <li>React / TypeScript</li>
      <li>Qdrant RAG</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/TiCenter" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/PackPort" target="_blank" rel="noopener noreferrer">PackPort</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Privilege-separated GTK4/Libadwaita drag-and-drop package installer for Fedora supporting RPM, DEB, AppImage, and Flatpak via a restricted Polkit helper.</p>
    <ul class="ff-project-tags">
      <li>Python</li>
      <li>GTK4 / Libadwaita</li>
      <li>Polkit / DNF</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/PackPort" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="/posts/speedtest-architecture/">Self-Hosted SpeedTest</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Dual-stack campus network measurement node on LibreSpeed/bg6cq using parallel Web Workers, HAProxy TLS termination, Redis rate limiting, and zero payload retention.</p>
    <ul class="ff-project-tags">
      <li>WebWorker</li>
      <li>HAProxy TLS</li>
      <li>Redis</li>
      <li>IPv4 / IPv6</li>
    </ul>
    <div class="ff-project-links">
      <a href="/posts/speedtest-architecture/">Architecture →</a> · <a href="https://github.com/Tak1naa/SpeedTest" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>

  <article class="ff-project-card">
    <div class="ff-project-head">
      <h2><a href="https://github.com/Tak1naa/Tokenmon" target="_blank" rel="noopener noreferrer">TokenMon</a></h2>
      <span class="ff-project-year">2026</span>
    </div>
    <p>Lightweight native desktop monitor written in Rust and Tauri for checking LLM gateway balances and token usage.</p>
    <ul class="ff-project-tags">
      <li>Rust</li>
      <li>Tauri</li>
      <li>TypeScript</li>
    </ul>
    <div class="ff-project-links">
      <a href="https://github.com/Tak1naa/Tokenmon" target="_blank" rel="noopener noreferrer">GitHub →</a>
    </div>
  </article>
</div>

</div>
