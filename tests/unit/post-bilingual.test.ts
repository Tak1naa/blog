// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("bilingual content and TOC synchronization", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    window.history.replaceState(null, "", "/posts/speedtest-architecture/");
    document.body.innerHTML = `
      <div id="card-toc">
        <div class="toc-content" id="toc-content">
          <ol class="toc">
            <li class="toc-item toc-level-2"><a class="toc-link" href="#Overview"><span class="toc-text">Overview</span></a></li>
            <li class="toc-item toc-level-2"><a class="toc-link" href="#%E6%A6%82%E8%A7%88"><span class="toc-text">概览</span></a></li>
          </ol>
        </div>
      </div>
      <article id="article-container">
        <div class="post-lang-switch">
          <a href="#zh-CN" data-switch-lang="zh-CN">简体中文</a>
          <a href="#en" data-switch-lang="en">English</a>
        </div>
        <div data-post-lang="en"><h2 id="Overview">Overview</h2><p>English body</p></div>
        <div data-post-lang="zh-CN" hidden><h2 id="概览">概览</h2><p>中文正文</p></div>
      </article>
    `;
  });

  afterEach(() => {
    document.body.replaceChildren();
  });

  it("hides inactive-language TOC entries when switching between English and Chinese", async () => {
    const i18n = await import("../../src/enhancements/i18n");
    const { PostBilingualManager } = await import("../../src/enhancements/post-bilingual");
    i18n.registerLocale("zh-CN", "简体中文", {});
    const manager = new PostBilingualManager();

    const [enToc, zhToc] = [...document.querySelectorAll<HTMLLIElement>("#card-toc .toc-item")];
    expect(enToc!.hidden).toBe(false);
    expect(zhToc!.hidden).toBe(true);

    await i18n.setLocale("zh-CN");
    expect(document.querySelector<HTMLElement>('[data-post-lang="zh-CN"]')!.hidden).toBe(false);
    expect(document.querySelector<HTMLElement>('[data-post-lang="en"]')!.hidden).toBe(true);
    expect(enToc!.hidden).toBe(true);
    expect(zhToc!.hidden).toBe(false);

    manager.destroy();
  });
});
