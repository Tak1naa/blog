"use strict";

const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const yaml = require("yaml");

function loadCoverPool() {
  const fromLocals = hexo.locals?.get?.("data")?.experience?.background;
  let bg = fromLocals;
  if (!bg && hexo.source_dir) {
    try {
      const raw = readFileSync(join(hexo.source_dir, "_data/experience.yml"), "utf8");
      bg = yaml.parse(raw)?.background;
    } catch {
      bg = null;
    }
  }
  const items = [
    ...(Array.isArray(bg?.lightWallpapers) ? bg.lightWallpapers : []),
    ...(Array.isArray(bg?.wallpapers) ? bg.wallpapers : []),
  ];
  const urls = [...new Set(items.map((item) => item && item.src).filter((src) => typeof src === "string" && src.startsWith("/")))];
  return urls.length > 0 ? urls : ["/media/takina/daylight-sky.jpg", "/media/takina/aquarium.jpg"];
}

function hashSeed(input) {
  let hash = 2166136261;
  const text = String(input || "post");
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createCoverAssigner(pool) {
  // Reserve explicit covers and unchanged posts restored from Hexo's cache.
  const posts = hexo.locals?.get?.("posts")?.toArray?.() ?? [];
  const used = new Set(posts.map(post => post.cover).filter(src => pool.includes(src)));
  const stride = pool.length > 5 && pool.length % 5 !== 0 ? 5 : 1;
  return function assignCover(key) {
    if (used.size >= pool.length) used.clear();
    let index = hashSeed(key) % pool.length;
    for (let step = 0; step < pool.length; step++) {
      const candidate = pool[(index + step * stride) % pool.length];
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
    return pool[index];
  };
}

let assigner = null;

// Reset per-build non-repeating cover pool before processing posts.
hexo.extend.filter.register("before_generate", function resetCoverPool() {
  assigner = createCoverAssigner(loadCoverPool());
});

// Run before Solitude's default cover filter (priority 10) so posts without an
// explicit cover receive non-repeating covers drawn from the 12-still backdrop pool.
hexo.extend.filter.register("before_post_render", function assignRandomPostCover(data) {
  if (!data || data.layout !== "post") return data;
  const current = typeof data.cover === "string" ? data.cover.trim() : "";
  if (current && current !== "auto") return data;
  if (!assigner) assigner = createCoverAssigner(loadCoverPool());
  const key = data.abbrlink || data.slug || data.source || data.title || "post";
  data.cover = assigner(key);
  data.not_cover = false;
  return data;
}, 5);
