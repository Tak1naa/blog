import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

describe("SEO, RSS/Atom feeds, sitemap, and reading metadata generation", () => {
  it("generates feed.xml, atom.xml, feed.xsl, sitemap.xml, robots.txt and cleans feed HTML", () => {
    const generators = new Map<string, (locals: any) => any>();
    let filter: (html: string, data?: any) => string = (html) => html;
    runInNewContext(readFileSync("scripts/seo-and-feeds.js", "utf8"), {
      require,
      hexo: {
        config: {
          title: "Takina",
          subtitle: "Java Backend · Linux · AI Infra",
          description: "Takina 的技术博客",
          author: "Takina",
          url: "https://tak1naa.github.io/blog",
          root: "/blog/",
        },
        locals: { get: () => ({ projects: { profile: { github: "https://github.com/Tak1naa" } } }) },
        extend: {
          generator: { register: (name: string, fn: (locals: any) => any) => generators.set(name, fn) },
          filter: { register: (_name: string, fn: typeof filter) => { filter = fn; } },
        },
      },
    });

    const post = {
      title: "Speedtest Architecture",
      path: "posts/speedtest-architecture/",
      date: new Date("2026-11-09T16:00:00Z"),
      updated: new Date("2026-11-09T16:00:00Z"),
      description: "Lightweight speedtest design",
      content: '<div class="post-lang-switch"><a href="#zh-CN">中文</a></div>' +
        '<div data-post-lang="en"><p>Hello <a href="/projects/">Projects</a></p><span id="more"></span></div>' +
        '<div data-post-lang="zh-CN" hidden><p>你好 <img src="/media/takina/avatar.png"></p></div>',
      categories: [{ name: "Infrastructure", path: "categories/Infrastructure/" }],
      tags: [{ name: "Networking", path: "tags/Networking/" }],
    };
    const locals = {
      posts: { sort: () => ({ toArray: () => [post] }) },
      pages: [
        { path: "projects/index.html", date: new Date("2026-12-11T00:00:00Z") },
        { path: "vendor/cubism/LICENSE.html", date: new Date("2026-11-17T00:00:00Z") },
      ],
      categories: post.categories,
      tags: post.tags,
    };

    const [rss, atom, xsl] = generators.get("feeds")!(locals);
    expect(rss.path).toBe("feed.xml");
    expect(rss.data).toContain('<?xml-stylesheet type="text/xsl" href="/feed-style.xml"?>');
    expect(rss.data).toContain('<rss version="2.0"');
    expect(rss.data).toContain("https://tak1naa.github.io/blog/posts/speedtest-architecture/");
    expect(rss.data).toContain('href="https://tak1naa.github.io/blog/projects/"');
    expect(rss.data).toContain('src="https://tak1naa.github.io/blog/media/takina/avatar.png"');
    expect(rss.data).not.toContain("post-lang-switch");
    expect(rss.data).not.toContain('id="more"');
    expect(rss.data).toContain("<h3>简体中文</h3>");

    expect(atom.path).toBe("atom.xml");
    expect(atom.data).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');
    expect(atom.data).toContain('rel="alternate" type="text/html"');
    expect(xsl.path).toBe("feed-style.xml");
    expect(xsl.data).toContain("<xsl:stylesheet");

    const [sitemap, robots] = generators.get("sitemap-and-robots")!(locals);
    expect(sitemap.path).toBe("sitemap.xml");
    expect(sitemap.data).toContain("https://tak1naa.github.io/blog/projects/");
    expect(sitemap.data).not.toContain("vendor/cubism");
    expect(robots.path).toBe("robots.txt");
    expect(robots.data).toContain("Sitemap: https://tak1naa.github.io/blog/sitemap.xml");

    const postHtml = `<!doctype html><html><head><title>Speedtest | Takina</title><meta name="description" content="Lightweight speedtest design"><link rel="canonical" href="https://tak1naa.github.io/blog/posts/speedtest-architecture/"></head><body><div id="post"><div id="post-meta"><div class="meta-secondline"></div></div><article id="article-container"><div data-post-lang="en"><p>One two three four five</p></div><div data-post-lang="zh-CN" hidden><p>一二三四五六七八九十</p></div></article></div></body></html>`;
    const rendered = filter(postHtml, { page: post });
    expect(rendered).toContain('type="application/rss+xml"');
    expect(rendered).toContain('type="application/atom+xml"');
    expect(rendered).toContain('property="og:type" content="article"');
    expect(rendered).toContain('name="twitter:card" content="summary_large_image"');
    expect(rendered).toContain('"@type":"BlogPosting"');
    expect(rendered).toContain('data-i18n="post.words"');
    expect(rendered).toContain("&quot;count&quot;:5");
    expect(rendered).toContain(">5 words<");
    expect(filter(rendered, { page: post })).toBe(rendered);
  });
});
