import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(process.argv[2]);
const staticSite = process.argv.includes("--static");
let pages = 0;
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) walk(filename);
    else if (entry.name.endsWith(".html")) {
      pages++;
      const text = readFileSync(filename, "utf8");
      assert(!text.includes("/blog/blog/"), "No doubled base prefix");
      for (const [, url] of text.matchAll(/(?:src|href|data-solitude-fallback)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
        if (url.startsWith("//") || url.startsWith("/blog/api/")) continue;
        assert(url.startsWith("/blog/"), `Escaped blog subpath: ${url}`);
        const target = resolve(root, "." + decodeURIComponent(url));
        assert(existsSync(target) || existsSync(join(target, "index.html")), `Missing asset: ${url}`);
      }
    }
  }
}
walk(join(root, "blog"));
const config = JSON.parse(readFileSync(join(root, "blog/custom/config.json"), "utf8"));
assert.equal(config.site.homePath, "/blog/");
assert.equal(config.music.apiBase, staticSite ? "" : "/blog/api/music");
if (staticSite) assert(existsSync(join(root, "blog/.nojekyll")), "Pages must skip Jekyll");
for (const meta of ["blog/feed.xml", "blog/atom.xml", "blog/feed-style.xml", "blog/sitemap.xml", "blog/robots.txt", "blog/projects/index.html"]) {
  assert(existsSync(join(root, meta)), `Missing generated artifact: ${meta}`);
}
const allWallpapers = [...config.background.wallpapers, ...(config.background.lightWallpapers ?? [])];
const companionVideos = Object.values(config.live2d.videos ?? {}).filter(Boolean);
for (const url of [config.live2d.modelPaths[0], ...companionVideos, config.music.localTracks[0].url, ...allWallpapers.map(w => w.src)]) {
  assert(url.startsWith("/blog/"));
  const cleanPath = decodeURIComponent(url.split(/[?#]/)[0]);
  assert(existsSync(resolve(root, "." + cleanPath)), `Missing configured media: ${url}`);
}
console.log(`Verified ${pages} HTML pages and subpath asset/config contracts.`);
