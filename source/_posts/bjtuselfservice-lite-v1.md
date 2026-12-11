---
title: BJTUselfService-Lite v1.0.0：交大自由行轻量终端版
abbrlink: bjtuselfservice-lite-v1
date: 2026-11-21 12:00:00
updated: 2026-11-21 12:00:00
categories:
  - Tools
tags:
  - Rust
  - CLI
  - TUI
  - Linux
cover: /media/takina/aquarium.jpg
comments: true
description: 用 Rust 从底层重构的交大自由行轻量终端版（CLI + TUI）：零外部运行库，三端安装包 3.5–6.6 MiB、Linux 静态单文件约 9 MiB，支持课表、邮箱、作业提交下载、GPA、空教室、课件与大物实验。
---

> 原文同步自 [思源论坛讨论 #1631](https://www.bjtu.top/d/1631)。

> "A year spent in artificial intelligence is enough to make one believe in God. A year spent in GUI design is enough to make one believe in Satan."

原版 KMP 没有 Linux 版本。用 Rust 从底层重构了交大自由行，顺手编译了 Windows 和 macOS 版（仅过 CI）~~没米~~。终端 CLI + TUI，零外部运行库，三端安装包 3.5 ~ 6.6 MiB，Linux 静态单文件约 9 MiB。现已发布 `v1.0.0`。

<!-- more -->

## 核心能力与特性

- **纯 Rust 终端实现（CLI + TUI）**：无 JVM / Electron / 外部动态库依赖，启动快、体积小。
- **跨平台分发**：提供 Linux 静态单文件（约 9 MiB）以及 Windows / macOS CI 预编译构建（3.5 ~ 6.6 MiB）。
- **校园教务与日常功能**：覆盖课表查询、校园邮箱、作业提交与下载、GPA 成绩查询、空教室查询、课程课件获取以及大物实验（PhyVlab）入口。

## 源码与下载

- **开源仓库**：[Tak1naa/BJTUselfService-Lite](https://github.com/Tak1naa/BJTUselfService-Lite)
- **Release 下载直链**：[cli-v1.0.0](https://github.com/Tak1naa/BJTUselfService-Lite/releases/tag/cli-v1.0.0)
