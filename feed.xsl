<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='6' fill='%232557d6'/%3E%3C/svg%3E"/>
        <title>
          <xsl:choose>
            <xsl:when test="/rss/channel/title"><xsl:value-of select="/rss/channel/title"/> · RSS</xsl:when>
            <xsl:otherwise><xsl:value-of select="/atom:feed/atom:title"/> · Atom</xsl:otherwise>
          </xsl:choose>
        </title>
        <style>
          :root { color-scheme: light dark; --bg: #faf9fd; --card: #fff; --ink: #1a1b1f; --muted: #5a5e6b; --border: rgba(26,27,31,.12); --accent: #2557d6; }
          @media (prefers-color-scheme: dark) {
            :root { --bg: #121316; --card: #181a1f; --ink: #e3e2e6; --muted: #9da2b0; --border: rgba(255,255,255,.12); --accent: #8ab4f8; }
          }
          body { margin: 0; font: 15px/1.7 -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; background: var(--bg); color: var(--ink); }
          main { max-width: 740px; margin: 0 auto; padding: 36px 20px 64px; }
          .notice { padding: 14px 18px; border: 1px solid var(--border); border-radius: 10px; background: var(--card); margin-bottom: 28px; color: var(--muted); font-size: 14px; }
          .notice strong { color: var(--ink); }
          h1 { margin: 0 0 6px; font-size: 26px; }
          .desc { margin: 0 0 14px; color: var(--muted); }
          .links { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 28px; font-size: 14px; }
          a { color: var(--accent); text-decoration: none; }
          a:hover { text-decoration: underline; }
          ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
          li { padding: 16px 18px; border: 1px solid var(--border); border-radius: 10px; background: var(--card); }
          .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
          .title { font-size: 16px; font-weight: 600; color: var(--ink); }
          .date { font-size: 13px; color: var(--muted); white-space: nowrap; }
          .summary { margin: 8px 0 0; font-size: 14px; color: var(--muted); }
        </style>
      </head>
      <body>
        <main>
          <div class="notice">
            <strong>这是一个 RSS / Atom 订阅源。</strong>请复制当前浏览器地址栏链接，粘贴到 Follow、NetNewsWire、Inoreader、Feedly 等阅读器中即可自动跟踪更新。
          </div>
          <xsl:choose>
            <xsl:when test="/rss/channel">
              <h1><xsl:value-of select="/rss/channel/title"/></h1>
              <p class="desc"><xsl:value-of select="/rss/channel/description"/></p>
              <div class="links">
                <a href="{/rss/channel/link}">← 返回博客首页</a>
              </div>
              <ul>
                <xsl:for-each select="/rss/channel/item">
                  <li>
                    <div class="row">
                      <a class="title" href="{link}"><xsl:value-of select="title"/></a>
                      <span class="date"><xsl:value-of select="substring(pubDate, 1, 16)"/></span>
                    </div>
                    <p class="summary"><xsl:value-of select="description"/></p>
                  </li>
                </xsl:for-each>
              </ul>
            </xsl:when>
            <xsl:otherwise>
              <h1><xsl:value-of select="/atom:feed/atom:title"/></h1>
              <p class="desc"><xsl:value-of select="/atom:feed/atom:subtitle"/></p>
              <div class="links">
                <a href="{/atom:feed/atom:link[@rel='alternate']/@href}">← 返回博客首页</a>
              </div>
              <ul>
                <xsl:for-each select="/atom:feed/atom:entry">
                  <li>
                    <div class="row">
                      <a class="title" href="{atom:link/@href}"><xsl:value-of select="atom:title"/></a>
                      <span class="date"><xsl:value-of select="substring(atom:published, 1, 10)"/></span>
                    </div>
                    <p class="summary"><xsl:value-of select="atom:summary"/></p>
                  </li>
                </xsl:for-each>
              </ul>
            </xsl:otherwise>
          </xsl:choose>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
