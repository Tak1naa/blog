---
title: 真是意气风发啊校园网之测测bps
abbrlink: speedtest-architecture
cover: /media/takina/aquarium.jpg
date: 2026-11-09 16:00:00
updated: 2026-12-28 15:03:00
categories:
  - Infrastructure
tags:
  - Networking
  - WebWorker
  - Architecture
comments: true
forum_url: https://www.bjtu.top/d/1593
description: "鉴于南航搭建了自己的测速节点，北交怎么能又输一次😡"
---

<h1>Tak1na 自建测速</h1>



<p><a data-fancybox="single" href="https://www.bjtu.top/assets/files/2026-11-09/1794214062-433666-IMG_20261109_164448.png"><img src="https://www.bjtu.top/assets/files/2026-11-09/1794214062-433666-IMG_20261109_164448.png" alt="" loading="lazy"></a></p>



<p>鉴于南航搭建了自己的测速节点，北交怎么能又输一次😡<br>
<span class="spoiler" onclick="removeAttribute('class')"><del>可以量化校园网有多烂了</del></span></p>


<p>这是一个参考了 <a href="https://test.ustc.edu.cn/" rel="ugc nofollow">中科大测速网</a> ,基于 LibreSpeed/bg6cq 的网页测速站，测量上下行、Ping 和 Jitter，支持校内 IPv4 ，校内外 IPv6 与移动端。</p>


<p>由于校园网存在的带宽限制，理论测速上下行速率限制在 1000Mbps ，实际上限约 950Mbps 。</p>


<p><a href="https://bjtu.tak1na.top/speedtest/" rel="ugc nofollow">开始测速</a></p>



<h2>实现与隐私</h2>

<p>浏览器通过 Web Worker 发起并行 HTTP 请求，PHP 处理测速数据，HAProxy 提供 HTTPS 入口，Redis 管理会话与限流。沿用上游测速算法，补充传输错误检查与失败提示。</p>

<p>关闭上游遥测和结果数据库，上传内容有界读取后丢弃。服务器不保留数据。</p>

<p>用户可主动提交公开脱敏 IP参与一周内测速排行，支持原浏览器撤回；使用非持久化 Redis 。</p>


<h2>使用边界</h2>

<ul><li><strong>全站同时一个测速</strong>；每来源 IP 五分钟两次、十二小时五次，取消或失败也计次。</li>
<li>结果受设备、Wi-Fi、代理和路由影响；<strong>同校园网测速不等于互联网出口带宽，IPv6 也不自动意味着经过外网</strong>。</li>
<li>建议有线连接、暂停其他传输；测速消耗较多流量，可能影响共享网络。</li>
<li>连接异常请反馈时间、网络与浏览器；分享 HAR 前删除 Cookie、令牌和个人地址。</li></ul>



<p>本人对于 JS PHP 一无所知，适配主要由 GPT Sol 完成。有问题或者建议可以提 issue 或者留言，<del>大概可能应该有空</del>  我会看的。</p>

<p><a href="https://github.com/Tak1naa/SpeedTest" rel="ugc nofollow">项目地址</a></p>

<p><span class="spoiler" onclick="removeAttribute('class')">给我其他项目点点 star 喵 谢谢喵 爱你喵😘</span></p>
