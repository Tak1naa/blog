import { openProfile } from "./profile";
import { getLocale, onLocaleChange, t, translateDom } from "./i18n";
import { ICONS } from "./icons";
import type { MusicPlayer, MusicSnapshot } from "./music";
import type { LocalizedText, ProjectItem, ProjectsCatalog } from "./types";

const MAX_POSTS = 3;

interface RecentPost {
  title: string;
  href: string;
  date?: string;
  datetime?: string;
  tags: string[];
}

function pickLocalized(text: LocalizedText): string {
  return getLocale().toLowerCase().startsWith("zh") ? text["zh-CN"] : text.en;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[ch]!);
}

/**
 * Editorial Bento Grid for the home top: featured project, bio with real profile
 * links, audio hub and recent writing. Mounted inside #home_top and refreshed on
 * every PJAX swap.
 */
export class BentoGrid {
  private profile?: HTMLDialogElement;
  private root?: HTMLElement;
  private unsubscribeMusic?: () => void;
  private unsubscribeLocale?: () => void;
  private snapshot?: MusicSnapshot;

  constructor(
    private readonly homePath: string,
    private readonly music?: MusicPlayer,
    private readonly projects?: ProjectsCatalog,
  ) {}

  /** Mount on home, unmount elsewhere. Safe to call repeatedly. */
  refresh(): void {
    if (!this.isHome()) {
      this.unmount();
      return;
    }
    const homeTop = document.querySelector<HTMLElement>("#home_top");
    if (!homeTop) return;
    if (this.root?.isConnected && homeTop.contains(this.root)) return;
    this.unmount();
    this.mount(homeTop);
  }

  unmount(): void {
    this.profile?.close();
    this.profile = undefined;
    this.unsubscribeMusic?.();
    this.unsubscribeMusic = undefined;
    this.unsubscribeLocale?.();
    this.unsubscribeLocale = undefined;
    this.snapshot = undefined;
    this.root?.removeEventListener("click", this.onClick);
    this.root?.remove();
    this.root = undefined;
  }

  destroy(): void {
    this.unmount();
  }

  /** Re-read post metadata from #recent-posts after ThemeTranslator updates relative dates. */
  refreshPosts(): void {
    const list = this.root?.querySelector<HTMLOListElement>(".ff-bento-posts");
    if (!list) return;
    list.replaceChildren();
    this.renderPosts(list);
    translateDom(list);
  }

  private isHome(): boolean {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    return path === (this.homePath.replace(/\/+$/, "") || "/");
  }

  private resolveUrl(target: string): string {
    if (/^https?:\/\//i.test(target)) return target;
    const base = this.homePath.replace(/\/+$/, "");
    if (!base) return target.startsWith("/") ? target : `/${target}`;
    if (target.startsWith(`${base}/`) || target === base) return target;
    return `${base}${target.startsWith("/") ? target : `/${target}`}`;
  }

  private featuredProject(): ProjectItem | undefined {
    const items = this.projects?.items ?? [];
    return items.find((item) => item.featured) ?? items[0];
  }

  private mount(homeTop: HTMLElement): void {
    const root = document.createElement("section");
    root.className = "ff-bento";
    root.dataset.i18nAttr = "aria-label:bento.label";

    const featured = this.featuredProject();
    const featuredHref = this.resolveUrl(featured?.url ?? "/posts/speedtest-architecture/");
    const featuredExternal = /^https?:\/\//i.test(featuredHref) ? ' target="_blank" rel="noopener noreferrer"' : "";
    const tags = featured?.tags?.length ? featured.tags : ["WebWorker", "HAProxy TLS", "Redis"];
    const badgesHtml = tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");

    const avatarSrc = this.resolveUrl("/media/profile/avatar.webp");
    const archivesHref = this.resolveUrl("/archives/");
    const projectsHref = this.resolveUrl("/projects/");
    const aboutHref = this.resolveUrl("/about/");
    const githubHref = this.projects?.profile?.github ?? "https://github.com/Tak1naa";

    root.innerHTML = `
      <article class="ff-bento-card ff-bento-featured">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.featured.eyebrow"></span><span class="ff-bento-dot" aria-hidden="true"></span></header>
        <h2 class="ff-bento-title">
          <a href="${escapeHtml(featuredHref)}"${featuredExternal} data-bento-featured="title" data-i18n="bento.featured.title"></a>
        </h2>
        <p class="ff-bento-text" data-bento-featured="summary" data-i18n="bento.featured.description"></p>
        <ul class="ff-bento-badges" data-i18n-attr="aria-label:bento.featured.technologies">${badgesHtml}</ul>
        <dl class="ff-bento-specs" data-bento-featured="metrics"></dl>
        <a class="ff-bento-link" href="${escapeHtml(featuredHref)}"${featuredExternal}><span data-bento-featured="cta" data-i18n="bento.featured.cta"></span> <span aria-hidden="true">→</span></a>
      </article>

      <article class="ff-bento-card ff-bento-bio">
        <button class="ff-profile-trigger" type="button" aria-haspopup="dialog">
          <span class="ff-bento-eyebrow"><span data-i18n="bento.bio.eyebrow"></span><span aria-hidden="true">↗</span></span>
          <span class="ff-bento-profile">
            <img src="${escapeHtml(avatarSrc)}" alt="" loading="lazy">
            <span><strong class="ff-bento-title">Takina</strong><br>立立子 / Li³⁺</span>
          </span>
          <span class="ff-profile-strip" aria-hidden="true">
            ${["dusk.webp","bikes.webp","wave.webp"].map(file => `<img src="${escapeHtml(this.resolveUrl("/media/profile/" + file))}" alt="" loading="lazy">`).join("")}
          </span>
        </button>
        <nav class="ff-bento-profile-links" data-i18n-attr="aria-label:bento.bio.linksLabel">
          <a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer" data-i18n="bento.bio.github"></a>
          <a href="${escapeHtml(projectsHref)}" data-i18n="bento.bio.projects"></a>
          <a href="${escapeHtml(aboutHref)}" data-i18n="bento.bio.about"></a>
        </nav>
      </article>

      <article class="ff-bento-card ff-bento-audio" data-state="idle">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.audio.eyebrow"></span>
          <span class="ff-bento-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </header>
        <div class="ff-bento-track">
          <strong data-bento="title"></strong>
          <span class="ff-bento-muted" data-bento="artists"></span>
        </div>
        <div class="ff-bento-audio-controls">
          <button type="button" data-bento="play">${ICONS.play}</button>
          <button type="button" data-bento="open" aria-controls="ff-music-player" aria-expanded="false" data-i18n="bento.audio.player"></button>
        </div>
      </article>

      <article class="ff-bento-card ff-bento-writing">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.writing.eyebrow"></span><a href="${escapeHtml(archivesHref)}" data-i18n="bento.writing.archive"></a></header>
        <blockquote class="ff-bento-epigraph"><span data-i18n="bento.writing.epigraph"></span><cite data-i18n="bento.writing.epigraphAuthor"></cite></blockquote>
        <ol class="ff-bento-posts"></ol>
      </article>`;

    root.querySelector<HTMLButtonElement>(".ff-profile-trigger")!.onclick = () => {
      this.profile = openProfile(this.homePath, this.music);
    };
    this.renderPosts(root.querySelector<HTMLOListElement>(".ff-bento-posts")!);
    root.addEventListener("click", this.onClick);

    const audio = root.querySelector<HTMLElement>(".ff-bento-audio")!;
    const render = () => {
      translateDom(root);
      this.renderFeatured(root, featured);
      this.renderMusic(audio);
    };
    render();
    this.unsubscribeLocale = onLocaleChange(render);
    if (this.music) {
      this.unsubscribeMusic = this.music.subscribe((snapshot) => {
        this.snapshot = snapshot;
        this.renderMusic(audio);
      });
    } else {
      audio.querySelectorAll("button").forEach((button) => { button.disabled = true; });
    }

    const hero = homeTop.querySelector(":scope > .ff-hero-copy");
    if (hero) hero.after(root);
    else homeTop.prepend(root);
    this.root = root;
  }

  private renderFeatured(root: HTMLElement, featured?: ProjectItem): void {
    const metricsEl = root.querySelector<HTMLDListElement>('[data-bento-featured="metrics"]');
    if (!featured) {
      if (metricsEl) metricsEl.hidden = true;
      return;
    }
    const titleEl = root.querySelector<HTMLElement>('[data-bento-featured="title"]');
    const summaryEl = root.querySelector<HTMLElement>('[data-bento-featured="summary"]');
    const ctaEl = root.querySelector<HTMLElement>('[data-bento-featured="cta"]');
    if (titleEl) titleEl.textContent = pickLocalized(featured.title);
    if (summaryEl) summaryEl.textContent = pickLocalized(featured.summary);
    if (ctaEl) ctaEl.textContent = pickLocalized(featured.cta);
    if (metricsEl) {
      if (!featured.metrics?.length) {
        metricsEl.hidden = true;
        metricsEl.replaceChildren();
      } else {
        metricsEl.hidden = false;
        metricsEl.replaceChildren(...featured.metrics.map((metric) => {
          const wrap = document.createElement("div");
          const dt = document.createElement("dt");
          dt.textContent = pickLocalized(metric.label);
          const dd = document.createElement("dd");
          dd.textContent = metric.value;
          wrap.append(dd, dt);
          return wrap;
        }));
      }
    }
  }

  /** Recent posts come from the rendered home list, so the grid never drifts from the content. */
  private renderPosts(list: HTMLOListElement): void {
    const posts = this.collectPosts();
    if (!posts.length) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = this.resolveUrl("/archives/");
      link.dataset.i18n = "bento.writing.browseAll";
      item.append(link);
      list.append(item);
      return;
    }
    for (const post of posts) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = post.href;
      link.textContent = post.title;
      const meta = document.createElement("span");
      meta.className = "ff-bento-meta";
      if (post.date) {
        const time = document.createElement("time");
        time.textContent = post.date;
        if (post.datetime) time.dateTime = post.datetime;
        meta.append(time);
      }
      for (const tag of post.tags.slice(0, 2)) {
        const chip = document.createElement("span");
        chip.textContent = `#${tag}`;
        meta.append(chip);
      }
      item.append(link, meta);
      list.append(item);
    }
  }

  private collectPosts(): RecentPost[] {
    const items = document.querySelectorAll<HTMLElement>("#recent-posts .recent-post-item");
    const posts: RecentPost[] = [];
    for (const item of items) {
      const title = item.querySelector<HTMLAnchorElement>("a.article-title");
      if (!title?.href) continue;
      const time = item.querySelector<HTMLTimeElement>(".post-meta-date time");
      posts.push({
        title: title.title || title.textContent?.trim() || t("bento.writing.untitled"),
        href: title.getAttribute("href") ?? title.href,
        date: time?.textContent?.trim() || undefined,
        datetime: time?.getAttribute("datetime") ?? undefined,
        tags: [...item.querySelectorAll(".article-meta__tags")]
          .map((tag) => tag.textContent?.replace(/^#/, "").trim() ?? "")
          .filter(Boolean),
      });
      if (posts.length === MAX_POSTS) break;
    }
    return posts;
  }

  /** Before the player reports (or without one), the card shows its idle copy. */
  private renderMusic(audio: HTMLElement): void {
    const snapshot = this.snapshot;
    const title = audio.querySelector<HTMLElement>("[data-bento=title]")!;
    const artists = audio.querySelector<HTMLElement>("[data-bento=artists]")!;
    const play = audio.querySelector<HTMLButtonElement>("[data-bento=play]")!;
    const open = audio.querySelector<HTMLButtonElement>("[data-bento=open]")!;
    if (!snapshot) {
      audio.dataset.state = this.music ? "idle" : "offline";
      title.textContent = t("bento.audio.idleTitle");
      artists.textContent = t(this.music ? "bento.audio.paused" : "bento.audio.unavailable");
      play.setAttribute("aria-label", t("media.play"));
      open.setAttribute("aria-label", t("media.openPlayer"));
      return;
    }
    audio.dataset.state = snapshot.playing ? "playing" : "idle";
    title.textContent = snapshot.title;
    artists.textContent = snapshot.artists || t(snapshot.playing ? "bento.audio.playing" : "bento.audio.paused");
    play.innerHTML = snapshot.playing ? ICONS.pause : ICONS.play;
    play.setAttribute("aria-label", t(snapshot.playing ? "media.pause" : "media.play"));
    open.setAttribute("aria-expanded", String(snapshot.open));
    open.setAttribute("aria-label", t(snapshot.open ? "media.closePlayer" : "media.openPlayer"));
  }

  private readonly onClick = (event: MouseEvent): void => {
    const target = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-bento]");
    if (!target || target.disabled || !this.music) return;
    if (target.dataset.bento === "play") this.music.toggle();
    if (target.dataset.bento === "open") this.music.setOpen(!this.music.isOpen());
  };
}
