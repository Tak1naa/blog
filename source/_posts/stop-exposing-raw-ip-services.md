---
title: 别他妈拿裸 IP 在公网上挂服务了
abbrlink: stop-exposing-raw-ip-services
date: 2026-12-11 17:40:00
updated: 2026-12-11 17:40:00
categories:
  - Security
tags:
  - Networking
  - TLS
  - Cloudflare
  - Security
cover: /media/takina/night-action.jpg
comments: true
description: 为什么不要把公网裸 IP 和未防护的后端端口直接暴露在互联网上：全网 IPv4 扫描、自动化漏洞探测、Let's Encrypt 裸 IP 短命证书与 CT 日志、以及域名 + 反向代理 + Cloudflare Tunnel 的基本部署底线。
---

> 原文同步自 [思源论坛讨论 #1736](https://www.bjtu.top/d/1736)。

在公元 2026 年，由于[狗屁通 6.2](https://openai.com/zh-Hans-CN/index/gpt-6-astra/)、[无损音频 5.5](https://www.anthropic.com/claude-opus-5-5) 之类的高端[溜溜梅](https://baike.baidu.com/item/%E6%BA%9C%E6%BA%9C%E6%A2%85)释放，社区里突然爆发了一场烈度堪比[大炼钢](https://zh.wikipedia.org/wiki/%E5%A4%A7%E7%82%BC%E9%92%A2%E9%93%81)的别样的校园墙重写大战。随便拉个初中生嘉豪过来都能拿[光标](https://cursor.com/agents)十分钟搓个快的啊破爱后端或者本地大模型套壳页面，然后直接把云服务器的公网 IP 往群里一甩 `http://114.51.4.191:9810`，开始在社交媒体上吹牛逼“uu 们来用我的新项目”。哥们连一年三十块钱的域名都舍不得买，跟个[牛头人](https://zh.wikipedia.org/wiki/%E5%BC%A5%E8%AF%BA%E9%99%B6%E6%B4%9B%E6%96%AF)爱好者一样把自己服务器挂公网上当 rbq。

<!-- more -->

## 谁他妈在扫你的 8000 端口

说起为什么不买域名，很多刚入门写了两行 [Python](https://zh.wikipedia.org/wiki/%E8%9F%92%E8%9B%87) 的傻小子大概会说啊，我这破 IP 又没往外发过，谁他妈知道我上面跑了服务。

公网 IPv4 地址拢共就那么四十多亿个，全世界无数个 Shodan、FOFA 测绘节点和自动化[肉鸡](https://zh.wikipedia.org/wiki/%E8%82%89%E9%B8%A1)脚本 24 小时就在那按顺序挨个[端口](https://zh.wikipedia.org/wiki/%E6%B8%AF%E5%8F%A3)敲门。你的 Uvicorn 刚在 8000 端口拉起来，服务器 IP 和端口指纹就已经被全网扫描器登记在案了。要是你挂的还是个没加鉴权的[草泥马](https://zh.wikipedia.org/wiki/%E7%BE%8A%E9%A9%BC)或者套壳鹿鹿没接口，几分钟内不知道哪来的脚本就会顺着网线摸过来，**用你充的五十块钱 API 额度去疯狂星期四。**

你哪怕肯花三十块钱买个域名，甚至都不用自己动手在 Nginx 里写死凡是拿纯数字 IP 直连直接掐断丢个 [444](https://zh.wikipedia.org/wiki/%E5%9B%9B%E7%9A%84%E7%A6%81%E5%BF%8C)。那些 script kids 的扫描器只认 IP 拿不到域名，连一次完整的 HTTP [握手](https://zh.wikipedia.org/wiki/%E6%8F%A1%E6%89%8B) 都建不起来。

## 计算机从业者一定要他妈的有计算机基础知识

很多新手许愿完一股梅味的代码既不删测试文件也不关调试模式，直接就把裸 IP 往外扔，反正大肥鱼写的，自己也看不懂。**代码审查？审个屁！**让 agent 审查 vibe 代码，啊这个这个这个有这么方便的方式你怎么不早点告诉我。

现在网上一抓一大把的开源漏洞扫描器，像 Nikto、OWASP ZAP 这种玩意根本不需要什么高深黑客技术，下载下来点两下鼠标，几分钟内就能对着你的地址操几千个探测请求，扔在根目录没删的 `.env` 文件，直接暴露在公网的 `.git` 目录，还有 Python FastAPI 默认开着你可能都不知道是啥的 `/docs` 和 `/openapi.json` 接口文档。

你拿裸 IP 挂服务，等于在你的后端进程前**按 E 打开外套**，扫描器发出来的这几千个探测包 100% 全砸到你的进程上。知道的知道你在公网部署 Web 服务，不知道的还以为你在给自己那台小机器办粉丝感谢祭。只要目录权限稍微有一点疏漏，几秒钟内敏感配置就被拖得一干二净直接**露出失败返回自宅**。更别提 OWASP ZAP 跑起主动扫描，随便触发个慢查询死循环，或者有人顺着真实 IP 打一波流量攻击，你那台 1 核 2G 的小水管当场就能原地宕机失神，按量计费的流量包直接给你刷到欠费停机。

要躲开这些破事，你得套上域名把流量接进 Cloudflare 这类边缘防护网络。外面解析出来的全是 CDN 节点 IP，源站真实 IP 严严实实藏在后面，安全组设成仅放行回源 IP 段，外人连你源站门牌号都摸不到。Nikto 或者 ZAP 刚发几十个高频 404 探测，边缘层的 WAF 和速率限制就能认出来把对面 IP 封死，脏流量连你服务器的边都摸不到。

## 你在传三小明文

Let's Encrypt 这种主流免费 CA 机构压根不支持给裸 IP 签发常规[证书](https://zh.wikipedia.org/wiki/%E7%BB%93%E5%A9%9A%E8%AF%81)，有域名的话配个 ACME 协议三分钟就能白嫖全自动续期的正规 TLS 1.3 证书，没域名你是沾不上这个边了。

于是公网上就冒出来一群人，裸 IP 跑着 `http://` [明文](https://zh.wikipedia.org/wiki/%E6%98%8E%E6%9C%9D)连接，还在那美滋滋地传登录密码和 `Authorization: Bearer sk-xxx` 密钥。流量在公网路由节点上就是纯明文[裸奔](https://zh.wikipedia.org/wiki/%E8%A3%B8%E5%A5%94)，随便在哪个公共 Wi-Fi 或者中间网关[抓个包](https://zh.wikipedia.org/wiki/%E6%8A%93%E5%91%A8)，你的账号密码和 API Key 看得一清二楚。最他妈好笑的是还有头铁的，非要自己搓个自签证书，然后在客户端代码里写死 `verify=False` 跳过校验。你是不是跟证书校验有什么深仇大恨？写完这行代码之后跟没加密没有任何区别，中间人想劫持随便劫持。

### 别抬杠说能签裸 IP 证书了

大肥鱼说都公元 2026 年了，Let's Encrypt 年初已经放开了裸 IP 证书，大不了去薅个裸 IP 的 HTTPS，或者直接花钱买商业 IP 证书？

确实啊，Let's Encrypt 确实支持签裸 IP 了，但强制爱 `shortlived` 短命配置，有效期拢共就 160 个小时，而且只认 `http-01` 和 `tls-alpn-01` 验证，压根没有 `dns-01`。为了每两三天自动续一次命，你服务器的 80 或者 443 端口必须常年给公网上贡，连关端口上隧道的资格都没有。然后大模型会推荐你花钱买商业 IP 证书或者去折腾免费额度卡死的 ZeroSSL，你有那个冤枉钱和折腾续期的功夫，够买多少年正经域名了？

就算你真给裸 IP 裹上这层 TLS [保鲜膜](https://zh.wikipedia.org/wiki/%E4%BF%9D%E9%B2%9C%E8%86%9C)，除了不让 f12 嘉豪明文抓包，前面那一堆烂事照样一件没少。正经 CA 签出来的证书全都要写进公开的 Certificate Transparency（CT）日志，你的 IP 刚签完证书，全球虎视眈眈 CT 日志的扫描器立马就能收到[广播](https://zh.wikipedia.org/wiki/%E5%B9%BF%E6%92%AD%E7%94%B5%E5%8F%B0)，**来全体目光向我看齐，看我看我，**我这台机器刚开了 443。Cloudflare 免费套 CDN 藏源站、边缘 WAF 这些东西全得绑域名，换台云服务器换个 IP 客户端里写死的地址还直接全废。Nikto 和 OWASP ZAP 照样拿着 `https://114.51.4.191:9810` 给你后端灌成奶油泡芙，带个套就算加密把你那台 1 核 2G 干到宕机失神。

## 顺便把你那些破端口全关了

剩下的我有点懒得喷了，再提一嘴端口。很多人为了让外网连上自己写的小玩具，被忽悠进云厂商安全组把 8000、3000 端口直接对着 `0.0.0.0/0` 全放开。你向人工智障许愿随便冒烟出来的原生 HTTP Server 根本不是用来抗公网恶意流窜 AI 的，直接上公网过两天上面就会多个得了赛博精神病的摇滚豆包。

上了域名之后直接挂 Cloudflare Tunnel 这类零信任[隧道](https://zh.wikipedia.org/wiki/%E5%9C%B0%E9%81%93%E6%88%98)，把服务器安全组的入站规则全部拒绝，公网端口一个都不开，让本地守护进程主动往外连边缘网关。全世界扫描器再去扫你服务器 IP，只会看到所有端口全关。

注册个普通域名一年，少吃一两顿拼好饭，把反代自动证书配好，全靠大模型你还他妈不如扔 `http://localhost:4000`。

> 参考文献：[别他妈使用 Rust 重写 Minecraft 的东西了](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) — 过于生草看到第三行就绷不住了。
