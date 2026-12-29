import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

describe("production content and redirect contracts", () => {
  it("publishes the expected technical posts and keeps canonical abbrlinks intact", () => {
    const posts = readdirSync("source/_posts").filter(name => name.endsWith(".md")).sort();
    expect(posts).toEqual(expect.arrayContaining([
      "bjtu-mcp.md",
      "bjtuselfservice-lite-v1.md",
      "pve-openwrt-campus-router.md",
      "speedtest-architecture.md",
      "stop-exposing-raw-ip-services.md",
    ]));
    const post = readFileSync("source/_posts/speedtest-architecture.md", "utf8");
    const metadata = parse(post.split("---")[1]!);
    expect(metadata.title).toBe("真是意气风发啊校园网之测测bps");
    expect(metadata.abbrlink).toBe("speedtest-architecture");
    expect(post).toContain("<h2>实现与隐私</h2>");
    expect(post).toContain("<h2>使用边界</h2>");
    const theme = parse(readFileSync("_config.solitude.yml", "utf8"));
    expect(metadata.cover).toBe(theme.hometop.recommendList[0].img);
    const covers = posts.map(name => parse(readFileSync("source/_posts/" + name, "utf8").split("---")[1]!).cover).filter(Boolean);
    expect(new Set(covers).size).toBe(covers.length);
    expect(theme.hometop.recommendList[0].url).toBe(`/posts/${metadata.abbrlink}/`);
  });

  it("keeps redirects relative behind the TLS terminator without removing admin protection", () => {
    const config = readFileSync("deploy/server.nginx.conf", "utf8");
    expect(config).toMatch(/^\s*absolute_redirect off;/m);
    expect(config).toContain("location = /blog { return 308 /blog/; }");
    expect(config).toContain("(?:ui|user|token|oauth)");
    expect(config).toContain("{ return 403; }");
  });
});
