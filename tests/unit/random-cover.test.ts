import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

describe("random non-repeating post cover assignment", () => {
  it("assigns distinct covers from experience.yml 12-still pool and preserves explicit covers", () => {
    const filters = new Map<string, (data?: any) => any>();
    runInNewContext(readFileSync("scripts/random-cover.js", "utf8"), {
      require,
      hexo: {
        source_dir: "source",
        locals: { get: () => ({}) },
        extend: {
          filter: {
            register: (name: string, fn: (data?: any) => any) => filters.set(name, fn),
          },
        },
      },
    });

    const reset = filters.get("before_generate")!;
    const assign = filters.get("before_post_render")!;
    reset();

    const posts = [
      { layout: "post", abbrlink: "stop-exposing-raw-ip-services", title: "Raw IP" },
      { layout: "post", abbrlink: "bjtuselfservice-lite-v1", title: "BJTU Lite" },
      { layout: "post", abbrlink: "speedtest-architecture", title: "Speedtest" },
      { layout: "post", abbrlink: "pve-openwrt-campus-router", title: "PVE Router" },
    ];

    const assigned = posts.map((post) => assign(post).cover);
    expect(new Set(assigned).size).toBe(4);
    for (const cover of assigned) {
      expect(cover).toMatch(/^\/media\/takina\/(?:aquarium|night-[a-z-]+|daylight-[a-z-]+)\.jpg$/);
    }

    const custom = assign({ layout: "post", abbrlink: "custom", cover: "/media/takina/uniform.png" });
    expect(custom.cover).toBe("/media/takina/uniform.png");

    const page = assign({ layout: "page", title: "About" });
    expect(page.cover).toBeUndefined();
  });
});
