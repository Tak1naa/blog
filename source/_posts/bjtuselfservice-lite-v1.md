---
title: BJTUselfService-Lite v1.1.0：交大自由行 TUI 版
abbrlink: bjtuselfservice-lite-v1
cover: /media/takina/daylight-pastel.jpg
date: 2026-11-21 12:00:00
updated: 2026-12-23 19:33:51
categories:
  - Tools
tags:
  - Rust
  - CLI
  - TUI
  - Linux
comments: true
forum_url: https://www.bjtu.top/d/1631
description: "\"A year spent in artificial intelligence is enough to make one believe in God. A year spent in GUI design is enough to make one believe in Satan.\""
---



<p><a data-fancybox="single" href="https://www.bjtu.top/assets/files/2026-11-21/1795287666-643814-exp.jpg"><img src="https://www.bjtu.top/assets/files/2026-11-21/1795287666-643814-exp.jpg" alt="" loading="lazy"></a></p>

<blockquote class="uncited"><div><p>"A year spent in artificial intelligence is enough to make one believe in God. A year spent in GUI design is enough to make one believe in Satan."</p></div></blockquote>

<p>原版 KMP 没有 Linux 版本。用 Rust 从底层重构了交大自由行，顺手编译了 Windows 和 macOS 版（仅过 CI ）<span class="spoiler" onclick="removeAttribute('class')"><del>没米</del></span>。终端 CLI +  TUI，零外部运行库，三端安装包 3.5 ~ 6.6 MiB，Linux 静态单文件约 9 MiB。现已发布 <code>v1.0.0</code>。</p>

<p>开源地址：<a class="Github-embed github-repo-link" href="https://github.com/Tak1naa/BJTUselfService-Lite" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTUselfService-Lite</span></a><br>
下载直链：<a class="Github-embed github-release-link" href="https://github.com/Tak1naa/BJTUselfService-Lite/releases/tag/cli-v1.0.0" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTUselfService-Lite</span><i class="fas fa-tag" aria-hidden="true"></i><span class="github-release-link--tag">cli-v1.0.0</span></a></p>

<p><a class="Github-embed github-release-link" href="https://github.com/Tak1naa/BJTUselfService-Lite/releases/tag/cli-v1.0.1" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTUselfService-Lite</span><i class="fas fa-tag" aria-hidden="true"></i><span class="github-release-link--tag">cli-v1.0.1</span></a></p>

<h3>v1.0.1 稳定性与兼容补丁：</h3>
<h4>增强网络容错重试，完善同步状态展示与 Windows 桌面快捷方式兼容。将上游依赖 url 升级至 2.5.9（修复新发布的 RUSTSEC-2026-0592 嵌套 blob: URL 栈溢出漏洞）。</h4>

<p>现有 v1.0.0 用户升级方式：</p>

<p><del>便携安装 / TUI 用户：在工作台按 U 或运行<code>campus update --yes</code> 即可自动校验 SHA256SUMS.txt 并完成升级。</del><br>
.deb / .rpm 用户：运行<code>campus update</code>按提示下载新安装包并执行<code>sudo apt install / sudo dnf install</code>。</p>


<p><a class="Github-embed github-release-link" href="https://github.com/Tak1naa/BJTUselfService-Lite/releases/tag/cli-v1.0.2" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTUselfService-Lite</span><i class="fas fa-tag" aria-hidden="true"></i><span class="github-release-link--tag">cli-v1.0.2</span></a></p>
<h3>v1.0.2 稳定性与兼容补丁：</h3>
<h4>修复 Windows 自更新必现报错：1.0.2 已改用纯 Rust 内存 ZIP 解压与 CRC-32 校验，不再依赖外部 PowerShell。</h4>
<p>修正更新安装包报错文案：更新包解压或完整性校验异常时提示「更新安装包解压或完整性校验失败，请重新运行 campus update 重试。」，不再误导提示会话失效或页面改版。<br>
安全依赖升级：将 cookie 升级至 0.18.3，修复 RUSTSEC-2026-0594。</p>

<p><a class="Github-embed github-release-link" href="https://github.com/Tak1naa/BJTUselfService-Lite/releases/tag/cli-v1.1.0" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTUselfService-Lite</span><i class="fas fa-tag" aria-hidden="true"></i><span class="github-release-link--tag">cli-v1.1.0</span></a></p>

<h3>v1.1.0 功能更新：</h3>
<h4>新增学活空闲琴房查询。适配了学校对于内网访问的限制，现在使用 VPN 时校内请求默认直连绕过系统代理（对 TUN 模式无效）。</h4>
<p>适配最新教务与智慧教学接口，修复了选课期间选课课表与本学期课表重叠的 bug ，更新了上游依赖。<br>
<del>修复了一些已知问题。</del></p>
