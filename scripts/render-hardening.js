"use strict";

const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const iconNames = ["dice-d6", "magnifying-glass", "bars", "arrow-up"];
const icons = new Map(iconNames.map(name => [name, readFileSync(join(hexo.source_dir,
  `vendor/fontawesome-7.3.0/svgs/solid/${name}.svg`), "utf8")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace("<svg ", '<svg aria-hidden="true" focusable="false" ')]));

const MINIMAL_BOOT_SCRIPT =
  '<script>(function(){try{var raw=localStorage.getItem("blog-experience:v1");' +
  'if(!raw)return;var s=JSON.parse(raw);if(s&&s.minimal===true){' +
  'document.documentElement.setAttribute("data-minimal","true");}}catch(e){}})();</script>';

function commentsDisabled() {
  const use = hexo.theme?.config?.comment?.use ?? hexo.config?.theme_config?.comment?.use;
  if (use === false || use === null || use === undefined) return false;
  return Array.isArray(use) ? use.length === 0 : String(use).trim() === "";
}

function giscusActive() {
  const giscus = hexo.locals?.get?.("data")?.giscus;
  return Boolean(giscus && giscus.enabled && giscus.repo && giscus.repoId && giscus.categoryId);
}

hexo.extend.filter.register("after_render:html", html => {
  // Critical navigation glyphs use the same official Font Awesome artwork,
  // inline: they remain visible even when a stylesheet or font cannot load.
  html = html.replace(/<i\b([^>]*\bclass="[^"]*\bfa-(dice-d6|magnifying-glass|bars|arrow-up)\b[^"]*"[^>]*)><\/i>/g,
    (_match, attrs, name) => `<i${attrs.replace('class="', 'class="ff-svg-icon ')}>${icons.get(name)}</i>`);

  // Native image sources must work without executing theme JavaScript.
  html = html.replace(/<img\b[^>]*>/g, tag => {
    const avatar = /\/media\/takina\/avatar\.png/.test(tag);
    const landscape = /\/media\/takina\/(?:aquarium|night-[a-z-]+|daylight-[a-z-]+)\.jpg/.test(tag);
    if (!/\bdecoding=/.test(tag)) tag = tag.replace("<img", '<img decoding="async"');
    if ((avatar || landscape) && !/\bwidth=/.test(tag)) {
      tag = tag.replace("<img", avatar ? '<img width="400" height="400"' : '<img width="1200" height="675"');
    }
    if (!/\bloading=/.test(tag) && !/\bnolazyload\b/.test(tag)) tag = tag.replace("<img", '<img loading="lazy"');
    if (!/\balt=/.test(tag)) {
      const fallbackAlt = avatar ? "Takina" : "";
      tag = tag.replace("<img", `<img alt="${fallbackAlt}"`);
    }
    return tag;
  });

  // Replace invalid CSS-variable meta tags emitted by Solitude with valid values.
  html = html.replace(
    /<meta\s+name="theme-color"\s+content="var\([^)]+\)"\s*\/?>/gi,
    '<meta name="theme-color" content="#f7f9fe" media="(prefers-color-scheme: light)">' +
    '<meta name="theme-color" content="#0b0d14" media="(prefers-color-scheme: dark)">',
  );
  html = html.replace(
    /<meta\s+name="apple-mobile-web-app-status-bar-style"\s+content="var\([^)]+\)"\s*\/?>/gi,
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  );
  html = html.replace(
    /<meta\s+name="apple-mobile-web-app-capable"\s+content="(?!yes"|no")[^"]*"\s*\/?>/gi,
    '<meta name="apple-mobile-web-app-capable" content="yes">',
  );

  // Apply persisted Minimal Mode before first paint to prevent atmospheric flash.
  if (html.includes("</head>") && !html.includes('data-minimal","true"')) {
    html = html.replace("</head>", `${MINIMAL_BOOT_SCRIPT}</head>`);
  }

  // Ensure archive pages expose a semantic H1 without disrupting flex list gaps.
  if (html.includes('id="archives-page"') && !/<h1\b/i.test(html)) {
    html = html.replace(
      /(<div\b[^>]*\bid="archives-page"[^>]*>)/,
      '$1<h1 class="page-title ff-archive-heading" data-i18n="nav.archives">Archives</h1>',
    );
  }

  // Strip empty "Comment ()" shell when comments are disabled on static targets,
  // or replace it with an opt-in Giscus mount root when configured.
  if (commentsDisabled() && html.includes('id="post-comment"')) {
    const replacement = giscusActive()
      ? '<section id="ff-giscus-mount" class="ff-giscus-section" aria-label="Comments"></section>'
      : "";
    html = html.replace(
      /<div\s+id="post-comment"><div\s+class="comment-head">[\s\S]*?<\/div><div\s+class="comment-wrap"><\/div><\/div>/,
      replacement,
    );
  }

  return html.replace(/<div\b([^>]*\bid="footer_mini_logo"[^>]*)>(<img\b[^>]*>)<\/div>/g,
    '<button type="button"$1>$2</button>');
});
