---
title: BJTU_MCP
abbrlink: bjtu-mcp
cover: /media/takina/night-action.jpg
date: 2026-12-28 01:51:17
updated: 2026-12-28 07:56:47
categories:
  - Tools
tags:
  - Rust
  - MCP
  - BJTU
comments: true
forum_url: https://www.bjtu.top/d/1774
description: "能动嘴的问题为什么要自己动手，Let GPT cook."
---

<p><a class="Github-embed github-repo-link" href="https://github.com/Tak1naa/BJTU_MCP" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTU_MCP</span></a></p>

<p>能动嘴的问题为什么要自己动手，Let GPT cook.</p>

<p>基于 TUI 版交大自由行进行的二开。<del>具体看 readme 吧，详情有空补，我要睡大觉。</del></p>

<h1>更新</h1>

<p>睡醒了。</p>

<p><a class="Github-embed github-release-link" href="https://github.com/Tak1naa/BJTU_MCP/releases/tag/cli-v1.1.2" target="_blank" rel="ugc noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i><span class="github-repo-name">Tak1naa/BJTU_MCP</span><i class="fas fa-tag" aria-hidden="true"></i><span class="github-release-link--tag">cli-v1.1.2</span></a></p>

<p>总的来说就是把之前交大自由行 TUI 版本面向用户的内容同步给了你的 agent，从面向用户的校园服务集成终端，升级为面向 AI Agent 的校园数据关联与个人事务统一调度平台。</p>

<p>基本实现贾维斯的功能。<del>收到，已为您均匀涂抹全身。</del></p>

<h2>构建了时间空间日程联动。</h2>
<p>按学期、教学周、星期、楼号与连续节次筛选空教室，结合已同步的课程、考试和本地计划核对空闲时段。<br>
通过 agent 实现先前作业通知机的功能，查询作业截止时间、提交状态及校内邮件标题摘要。</p>

<h2>学业进度与培养方案解析</h2>

<p><strong>相较于 TUI 版本最大的改动。支持通过教务系统 url 导入本人培养方案与学业进度。</strong>实现按本人入学年级、专业方向及指定方案版本核对课程号与学分，计算均分绩点，agent 依照学业进度给出选课建议。</p>

<h2>引入未来日程预测</h2>

<p>参考 <a href="https://bjtu.top/d/1723-%E7%9C%89%E7%9B%AE%E7%9A%84%E5%AD%A6%E6%A0%A1" rel="ugc nofollow">历史邮件安排</a> 建立向量库，对 <a href="https://memu.bjtu.top/" rel="ugc nofollow">https://memu.bjtu.top/</a> 进行了本地向量化，为模型提供语料参考。</p>

<p><a data-fancybox="single" href="https://www.bjtu.top/assets/files/2026-12-28/1798444561-132731-b72cdf911134547ed42d965a2b004bae.jpg"><img src="https://www.bjtu.top/assets/files/2026-12-28/1798444561-132731-b72cdf911134547ed42d965a2b004bae.jpg" alt="" loading="lazy"></a></p>
<blockquote class="uncited"><div><p>实际使用示例，此处使用缪斯，当然狗屁通也可以。</p></div></blockquote>
