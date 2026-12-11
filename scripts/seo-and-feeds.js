"use strict";

const { URL } = require("node:url");

function stripControlChars(value) {
  let out = "";
  for (const ch of String(value ?? "")) {
    const code = ch.charCodeAt(0);
    if (code === 0x09 || code === 0x0A || code === 0x0D || code >= 0x20) out += ch;
  }
  return out;
}

function escapeXml(value) {
  return stripControlChars(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  })[ch]);
}

function escapeAttr(value) {
  return stripControlChars(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[ch]);
}

function stripTags(html) {
  return stripControlChars(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function siteBaseUrl() {
  const raw = String(hexo.config.url || "https://tak1naa.github.io/blog").replace(/\/+$/, "");
  const root = String(hexo.config.root || "/");
  if (root === "/" || raw.endsWith(root.replace(/\/+$/, ""))) {
    return `${raw}/`;
  }
  return `${raw}${root.startsWith("/") ? root : `/${root}`}`.replace(/\/?$/, "/");
}

function toAbsoluteUrl(pathOrUrl) {
  const value = String(pathOrUrl ?? "").trim();
  if (!value) return siteBaseUrl();
  if (/^https?:\/\//i.test(value)) return value;
  const base = siteBaseUrl();
  const root = String(hexo.config.root || "/");
  let rel = value;
  if (root !== "/" && rel.startsWith(root)) rel = rel.slice(root.length);
  else if (rel.startsWith("/")) rel = rel.slice(1);
  return new URL(rel, base).href;
}

function toIsoDate(value) {
  if (!value) return new Date().toISOString();
  if (typeof value.toISOString === "function") return value.toISOString();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function toRfc822Date(value) {
  const date = new Date(toIsoDate(value));
  return date.toUTCString();
}

function toDateOnly(value) {
  return toIsoDate(value).slice(0, 10);
}

/**
 * Sanitize post HTML for RSS/Atom clients:
 * - strip interactive language switchers and Hexo <!-- more --> markers
 * - separate bilingual [data-post-lang] blocks clearly instead of relying on `hidden`
 * - rewrite root-relative href/src links to absolute URLs so readers load images/links
 */
function cleanFeedHtml(rawHtml) {
  let html = stripControlChars(rawHtml)
    .replace(/<div\b[^>]*class="[^"]*\bpost-lang-switch\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi, "")
    .replace(/<span\b[^>]*id="more"[^>]*><\/span>/gi, "")
    .replace(/<!--\s*more\s*-->/gi, "");

  const hasZh = /data-post-lang="zh-CN"/i.test(html);
  const hasEn = /data-post-lang="en"/i.test(html);
  if (hasZh && hasEn) {
    html = html
      .replace(/<div\b[^>]*data-post-lang="zh-CN"[^>]*>/gi, '<section lang="zh-CN"><h3>简体中文</h3>')
      .replace(/<div\b[^>]*data-post-lang="en"[^>]*>/gi, '<section lang="en"><h3>English</h3>')
      .replace(/<\/div>(\s*(?:<section\b|$))/gi, "</section>$1");
  } else {
    html = html.replace(/\s+hidden(?=[\s>])/gi, "");
  }

  html = html.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/gi, (_m, attr, path) =>
    `${attr}="${escapeAttr(toAbsoluteUrl(path))}"`,
  );

  return html.trim();
}

/** Count words/characters without double-counting bilingual [data-post-lang] blocks. */
function measurePostReading(html) {
  const articleMatch = html.match(/<article\b[^>]*id="article-container"[^>]*>([\s\S]*?)<\/article>/i);
  const raw = articleMatch ? articleMatch[1] : "";
  if (!raw) return null;

  const langBlock = raw.match(/<div\b[^>]*data-post-lang="([^"]+)"(?![^>]*\bhidden\b)[^>]*>([\s\S]*?)<\/div>/i);
  const sample = stripTags(langBlock ? langBlock[2] : raw);
  if (!sample) return null;

  const cjk = (sample.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const latin = (sample.replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, " ").match(/[A-Za-z0-9_'-]+/g) || []).length;
  const count = cjk + latin;
  if (count === 0) return null;
  const minutes = Math.max(1, Math.round(cjk / 300 + latin / 220));
  return { count, minutes };
}

function buildFeedXsl() {
  return `<?xml version="1.0" encoding="UTF-8"?>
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
`;
}

hexo.extend.generator.register("feeds", function generateFeeds(locals) {
  const base = siteBaseUrl();
  const posts = locals.posts.sort("-date").toArray();
  const updatedIso = posts.length ? toIsoDate(posts[0].updated || posts[0].date) : new Date().toISOString();
  const updatedRfc = toRfc822Date(updatedIso);
  const atomUrl = new URL("atom.xml", base).href;
  const rssUrl = new URL("feed.xml", base).href;
  const title = hexo.config.title || "Takina";
  const subtitle = hexo.config.description || hexo.config.subtitle || "";
  const author = hexo.config.author || title;

  const collectTerms = (post) => {
    const terms = [];
    if (post.categories && typeof post.categories.forEach === "function") {
      post.categories.forEach((cat) => terms.push(cat.name));
    }
    if (post.tags && typeof post.tags.forEach === "function") {
      post.tags.forEach((tag) => terms.push(tag.name));
    }
    return [...new Set(terms)];
  };

  const atomEntries = posts.map((post) => {
    const link = toAbsoluteUrl(post.path);
    const published = toIsoDate(post.date);
    const mod = toIsoDate(post.updated || post.date);
    const cleaned = cleanFeedHtml(post.content || "");
    const summary = post.description || stripTags(cleaned).slice(0, 220);
    const catTags = collectTerms(post)
      .map((name) => `    <category term="${escapeXml(name)}"/>`)
      .join("\n");
    return [
      "  <entry>",
      `    <title>${escapeXml(post.title)}</title>`,
      `    <link href="${escapeXml(link)}" rel="alternate" type="text/html"/>`,
      `    <id>${escapeXml(link)}</id>`,
      `    <published>${escapeXml(published)}</published>`,
      `    <updated>${escapeXml(mod)}</updated>`,
      `    <summary>${escapeXml(summary)}</summary>`,
      `    <content type="html"><![CDATA[${cleaned.replaceAll("]]>", "]]]]><![CDATA[>")}]]></content>`,
      catTags,
      "  </entry>",
    ].filter(Boolean).join("\n");
  }).join("\n");

  const atomXml = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/feed-style.xml"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <title>${escapeXml(title)}</title>`,
    subtitle ? `  <subtitle>${escapeXml(subtitle)}</subtitle>` : "",
    `  <link href="${escapeXml(atomUrl)}" rel="self" type="application/atom+xml"/>`,
    `  <link href="${escapeXml(base)}" rel="alternate" type="text/html"/>`,
    `  <id>${escapeXml(base)}</id>`,
    `  <updated>${escapeXml(updatedIso)}</updated>`,
    `  <author><name>${escapeXml(author)}</name></author>`,
    atomEntries,
    "</feed>",
    "",
  ].filter(Boolean).join("\n");

  const rssItems = posts.map((post) => {
    const link = toAbsoluteUrl(post.path);
    const pubDate = toRfc822Date(post.date);
    const cleaned = cleanFeedHtml(post.content || "");
    const summary = post.description || stripTags(cleaned).slice(0, 220);
    const catTags = collectTerms(post)
      .map((name) => `      <category>${escapeXml(name)}</category>`)
      .join("\n");
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
      `      <dc:creator>${escapeXml(author)}</dc:creator>`,
      `      <description>${escapeXml(summary)}</description>`,
      `      <content:encoded><![CDATA[${cleaned.replaceAll("]]>", "]]]]><![CDATA[>")}]]></content:encoded>`,
      catTags,
      "    </item>",
    ].filter(Boolean).join("\n");
  }).join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/feed-style.xml"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(base)}</link>`,
    `    <description>${escapeXml(subtitle)}</description>`,
    "    <language>zh-CN</language>",
    `    <atom:link href="${escapeXml(rssUrl)}" rel="self" type="application/rss+xml"/>`,
    `    <lastBuildDate>${escapeXml(updatedRfc)}</lastBuildDate>`,
    rssItems,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return [
    { path: "feed.xml", data: rssXml },
    { path: "atom.xml", data: atomXml },
    { path: "feed-style.xml", data: buildFeedXsl() },
  ];
});

hexo.extend.generator.register("sitemap-and-robots", function generateSitemapAndRobots(locals) {
  const base = siteBaseUrl();
  const urls = new Map();
  const addUrl = (pathOrUrl, lastmod) => {
    const loc = toAbsoluteUrl(pathOrUrl);
    if (!urls.has(loc) || (lastmod && !urls.get(loc))) {
      urls.set(loc, lastmod || "");
    }
  };

  const posts = locals.posts.sort("-date").toArray();
  const latest = posts.length ? toDateOnly(posts[0].updated || posts[0].date) : "";
  addUrl("", latest);
  addUrl("archives/", latest);
  addUrl("categories/", latest);
  addUrl("tags/", latest);

  for (const post of posts) {
    addUrl(post.path, toDateOnly(post.updated || post.date));
  }
  locals.pages.forEach((page) => {
    const rawPath = String(page.path || "");
    if (!rawPath || rawPath.includes("404")) return;
    if (/^(?:vendor|custom|media|img|css|js)\//i.test(rawPath)) return;
    if (rawPath.startsWith("posts/tak1na-speedtest/")) return;
    if (!rawPath.endsWith(".html") && !rawPath.endsWith("/")) return;
    addUrl(rawPath.replace(/index\.html$/, ""), toDateOnly(page.updated || page.date));
  });
  locals.categories.forEach((category) => addUrl(category.path, latest));
  locals.tags.forEach((tag) => addUrl(tag.path, latest));

  const body = [...urls.entries()].map(([loc, lastmod]) =>
    lastmod
      ? `  <url><loc>${escapeXml(loc)}</loc><lastmod>${escapeXml(lastmod)}</lastmod></url>`
      : `  <url><loc>${escapeXml(loc)}</loc></url>`,
  ).join("\n");

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    body,
    "</urlset>",
    "",
  ].join("\n");

  const sitemapUrl = new URL("sitemap.xml", base).href;
  const robots = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${sitemapUrl}`,
    "",
  ].join("\n");

  return [
    { path: "sitemap.xml", data: sitemap },
    { path: "robots.txt", data: robots },
  ];
});

hexo.extend.filter.register("after_render:html", function injectSeoAndReadingMeta(html, data) {
  if (!html.includes("</head>")) return html;

  const siteTitle = hexo.config.title || "Takina";
  const siteDesc = hexo.config.description || "";
  const author = hexo.config.author || siteTitle;
  const page = data?.page || {};
  const isPost = html.includes('id="post"');
  const isHome = html.includes('id="home_top"');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const pageTitle = page.title || (titleMatch ? stripTags(titleMatch[1]) : siteTitle);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const description = page.description || (descMatch ? descMatch[1] : siteDesc) || siteDesc;
  const canonicalMatch = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
  const pageUrl = canonicalMatch ? canonicalMatch[1] : toAbsoluteUrl(page.path || "");
  const cover = page.cover || "/media/takina/aquarium.jpg";
  const imageUrl = toAbsoluteUrl(cover);
  const github = hexo.locals?.get?.("data")?.projects?.profile?.github || "https://github.com/Tak1naa";

  const headInjections = [];

  if (!html.includes('type="application/rss+xml"')) {
    headInjections.push(
      `<link rel="alternate" type="application/rss+xml" title="${escapeAttr(siteTitle)} (RSS)" href="/feed.xml">`,
    );
  }

  if (!html.includes('type="application/atom+xml"')) {
    headInjections.push(
      `<link rel="alternate" type="application/atom+xml" title="${escapeAttr(siteTitle)} (Atom)" href="/atom.xml">`,
    );
  }

  if (!html.includes('property="og:title"')) {
    headInjections.push(
      `<meta property="og:site_name" content="${escapeAttr(siteTitle)}">`,
      `<meta property="og:type" content="${isPost ? "article" : "website"}">`,
      `<meta property="og:title" content="${escapeAttr(pageTitle)}">`,
      `<meta property="og:description" content="${escapeAttr(description)}">`,
      `<meta property="og:url" content="${escapeAttr(pageUrl)}">`,
      `<meta property="og:image" content="${escapeAttr(imageUrl)}">`,
      `<meta name="twitter:card" content="${isPost ? "summary_large_image" : "summary"}">`,
      `<meta name="twitter:title" content="${escapeAttr(pageTitle)}">`,
      `<meta name="twitter:description" content="${escapeAttr(description)}">`,
      `<meta name="twitter:image" content="${escapeAttr(imageUrl)}">`,
    );
    if (isPost && page.date) {
      headInjections.push(`<meta property="article:published_time" content="${escapeAttr(toIsoDate(page.date))}">`);
    }
    if (isPost && (page.updated || page.date)) {
      headInjections.push(`<meta property="article:modified_time" content="${escapeAttr(toIsoDate(page.updated || page.date))}">`);
    }
  }

  if (!html.includes('type="application/ld+json"')) {
    let schema;
    if (isPost) {
      const keywords = [];
      if (page.tags && typeof page.tags.forEach === "function") {
        page.tags.forEach((tag) => keywords.push(tag.name));
      }
      schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: pageTitle,
        description,
        datePublished: page.date ? toIsoDate(page.date) : undefined,
        dateModified: (page.updated || page.date) ? toIsoDate(page.updated || page.date) : undefined,
        author: { "@type": "Person", name: author, url: github },
        image: imageUrl,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        keywords: keywords.length ? keywords.join(", ") : undefined,
      };
    } else if (isHome) {
      schema = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            name: siteTitle,
            description: siteDesc,
            url: siteBaseUrl(),
          },
          {
            "@type": "Person",
            name: author,
            url: siteBaseUrl(),
            sameAs: [github],
          },
        ],
      };
    } else {
      schema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pageTitle,
        description,
        url: pageUrl,
      };
    }
    const json = JSON.stringify(schema).replace(/</g, "\\u003c");
    headInjections.push(`<script type="application/ld+json">${json}</script>`);
  }

  if (headInjections.length) {
    html = html.replace("</head>", `${headInjections.join("")}</head>`);
  }

  // Inject compact reading-time and word-count metadata on article pages.
  if (isPost && !html.includes("ff-post-reading-meta")) {
    const metrics = measurePostReading(html);
    if (metrics && html.includes('<div class="meta-secondline">')) {
      const paramsWords = escapeAttr(JSON.stringify({ count: metrics.count }));
      const paramsTime = escapeAttr(JSON.stringify({ minutes: metrics.minutes }));
      const snippet =
        `<span class="post-meta-wordcount ff-post-reading-meta">` +
        `<span data-i18n="post.words" data-i18n-params='${paramsWords}'>${metrics.count} words</span>` +
        `<span class="ff-meta-sep" aria-hidden="true">·</span>` +
        `<span data-i18n="post.readingTime" data-i18n-params='${paramsTime}'>${metrics.minutes} min read</span>` +
        `</span>`;
      html = html.replace('<div class="meta-secondline">', `<div class="meta-secondline">${snippet}`);
    }
  }

  return html;
});
