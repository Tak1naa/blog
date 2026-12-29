import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import type { ExperienceConfig, UserSettings, BackgroundMode, WallpaperItem } from "./types";

export type StageTheme = "light" | "dark";

function readDocumentTheme(): StageTheme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export class MediaBackgroundManager {
  private readonly root = document.createElement("div");
  private readonly viewport = document.createElement("div");
  private readonly container = document.createElement("div");
  private readonly overlay = document.createElement("div");
  private embla?: EmblaCarouselType;
  private autoplay?: ReturnType<typeof Autoplay>;
  private video?: HTMLVideoElement;
  private hls?: { destroy(): void };
  private loadTimer?: number;
  private mode: BackgroundMode;
  private theme: StageTheme;
  private settings: UserSettings;
  private readonly isMobile: boolean;
  private readonly reducedMotion: boolean;
  private readonly onVisibility = () => this.handleVisibility();
  private readonly onScroll = () => this.scheduleRecede();
  private readonly themeObserver: MutationObserver;
  private recedeFrame?: number;
  private recede = -1;

  constructor(
    private readonly config: ExperienceConfig,
    settings: UserSettings,
    private readonly onFallback: () => void,
  ) {
    this.settings = settings;
    this.mode = settings.backgroundMode;
    this.theme = readDocumentTheme();
    this.isMobile = matchMedia(`(max-width: ${config.mobile.breakpoint - 1}px)`).matches;
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.root.id = "ff-media-background";
    this.root.dataset.theme = this.theme;
    this.root.setAttribute("aria-hidden", "true");
    this.viewport.className = "ff-wallpaper-viewport";
    this.container.className = "ff-wallpaper-container";
    this.overlay.className = "ff-background-overlay";
    this.overlay.style.setProperty("--ff-overlay", String(settings.overlayOpacity));
    this.viewport.append(this.container);
    this.root.append(this.viewport, this.overlay);
    document.body.prepend(this.root);
    this.createSlides();
    this.themeObserver = new MutationObserver(() => this.handleThemeChange());
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", this.onVisibility);
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onScroll, { passive: true });
    this.applyMode(this.allowedMode(this.mode));
    this.updateRecede();
  }

  updateSettings(settings: UserSettings): void {
    const carouselChanged = settings.carousel !== this.settings.carousel;
    this.settings = settings;
    this.overlay.style.setProperty("--ff-overlay", String(settings.overlayOpacity));
    if (carouselChanged) this.rebuildSlides();
    this.applyMode(this.allowedMode(settings.backgroundMode));
  }

  getMode(): BackgroundMode {
    return this.mode;
  }

  destroy(): void {
    this.themeObserver.disconnect();
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onScroll);
    if (this.recedeFrame !== undefined) cancelAnimationFrame(this.recedeFrame);
    this.destroyVideo();
    this.embla?.destroy();
    this.root.remove();
  }

  private handleThemeChange(): void {
    const next = readDocumentTheme();
    if (next === this.theme) return;
    this.theme = next;
    this.root.dataset.theme = next;
    if (this.config.background.lightWallpapers?.length) this.rebuildSlides();
  }

  private rebuildSlides(): void {
    this.embla?.destroy();
    this.embla = undefined;
    this.autoplay = undefined;
    this.container.replaceChildren();
    this.createSlides();
  }

  private allowedMode(requested: BackgroundMode): BackgroundMode {
    return resolveBackgroundMode(requested, {
      enabled: this.config.background.video.enabled,
      userEnabled: this.settings.video,
      mobileBlocked: this.isMobile && !this.config.mobile.video,
      reducedMotion: this.reducedMotion,
    });
  }

  private createSlides(): void {
    const staticOnly = this.reducedMotion || (this.isMobile && !this.config.mobile.carousel);
    const activeSet = selectWallpapers(this.config.background, this.theme);
    const wallpapers = staticOnly ? activeSet.slice(0, 1) : activeSet;
    const images: HTMLImageElement[] = [];
    for (const [index, wallpaper] of wallpapers.entries()) {
      const slide = document.createElement("div");
      slide.className = "ff-wallpaper-slide";
      const image = document.createElement("img");
      images.push(image);
      if (index === 0) image.src = wallpaper.src;
      image.alt = wallpaper.alt;
      image.decoding = "async";
      if (index > 0) image.fetchPriority = "low";
      image.addEventListener("error", () => slide.classList.add("is-failed"), { once: true });
      slide.append(image);
      this.container.append(slide);
    }
    const allowAutoplay =
      wallpapers.length > 1 &&
      this.settings.carousel &&
      !this.reducedMotion &&
      (!this.isMobile || this.config.mobile.carousel);
    const plugins = [Fade()];
    if (allowAutoplay) {
      this.autoplay = Autoplay({ delay: this.config.background.intervalMs, stopOnInteraction: false });
      plugins.push(this.autoplay);
    } else {
      this.autoplay = undefined;
    }
    const carousel = EmblaCarousel(this.viewport, { loop: true }, plugins);
    this.embla = carousel;
    // Faded slides overlap in the viewport, so native lazy loading fetches them all.
    let preload: number | undefined;
    const load = (index: number) => {
      const image = images[index];
      const wallpaper = wallpapers[index];
      if (image && wallpaper && !image.hasAttribute("src")) image.src = wallpaper.src;
    };
    const schedule = () => {
      window.clearTimeout(preload);
      const current = carousel.selectedScrollSnap();
      load(current);
      if (allowAutoplay) {
        preload = window.setTimeout(() => load((current + 1) % images.length),
          this.config.background.intervalMs * 0.6);
      }
    };
    carousel.on("select", schedule).on("destroy", () => window.clearTimeout(preload));
    schedule();
  }

  private applyMode(mode: BackgroundMode): void {
    this.mode = mode;
    this.root.dataset.mode = mode;
    if (mode === "video") this.createVideo();
    else this.destroyVideo();
  }

  private createVideo(): void {
    if (this.video) return;
    const video = document.createElement("video");
    video.className = "ff-background-video";
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = this.config.background.video.poster;
    const hlsSource = this.config.background.video.sources.find((source) =>
      source.src.toLowerCase().includes(".m3u8"),
    );
    if (hlsSource) void this.attachHls(video, hlsSource.src);
    else {
      for (const sourceConfig of this.config.background.video.sources) {
        const source = document.createElement("source");
        source.src = sourceConfig.src;
        source.type = sourceConfig.type;
        video.append(source);
      }
    }
    video.addEventListener("playing", () => this.clearTimer(), { once: true });
    video.addEventListener("error", () => this.fallbackToWallpaper(), { once: true });
    this.loadTimer = window.setTimeout(
      () => this.fallbackToWallpaper(),
      this.config.background.video.timeoutMs,
    );
    this.root.insertBefore(video, this.overlay);
    this.video = video;
    void video.play().catch(() => this.fallbackToWallpaper());
  }

  private async attachHls(video: HTMLVideoElement, source: string): Promise<void> {
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
      return;
    }
    const { default: Hls } = await import("hls.js");
    if (!Hls.isSupported() || this.video !== video) return this.fallbackToWallpaper();
    const hls = new Hls({ enableWorker: true });
    hls.loadSource(source);
    hls.attachMedia(video);
    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (data.fatal) this.fallbackToWallpaper();
    });
    this.hls = hls;
  }

  private fallbackToWallpaper(): void {
    this.applyMode("wallpaper");
    this.onFallback();
  }

  private destroyVideo(): void {
    this.clearTimer();
    this.hls?.destroy();
    this.hls = undefined;
    if (this.video) {
      this.video.pause();
      this.video.removeAttribute("src");
      this.video.querySelectorAll("source").forEach((source) => source.remove());
      this.video.load();
      this.video.remove();
      this.video = undefined;
    }
  }

  private clearTimer(): void {
    if (this.loadTimer !== undefined) window.clearTimeout(this.loadTimer);
    this.loadTimer = undefined;
  }

  private scheduleRecede(): void {
    if (this.recedeFrame !== undefined) return;
    this.recedeFrame = requestAnimationFrame(() => {
      this.recedeFrame = undefined;
      this.updateRecede();
    });
  }

  // Set on the stage root rather than :root so a scroll frame only restyles the stage.
  private updateRecede(): void {
    const hero = document.querySelector<HTMLElement>("#page-header, #home_top");
    const value = recedeProgress(window.scrollY, hero?.offsetHeight || window.innerHeight);
    if (value === this.recede) return;
    this.recede = value;
    this.root.style.setProperty("--recede", String(value));
  }

  private handleVisibility(): void {
    if (document.hidden) this.autoplay?.stop();
    else this.autoplay?.play();
    if (!this.video) return;
    if (document.hidden) this.video.pause();
    else if (this.mode === "video") void this.video.play().catch(() => this.fallbackToWallpaper());
  }
}

export function resolveBackgroundMode(
  requested: BackgroundMode,
  options: { enabled: boolean; userEnabled: boolean; mobileBlocked: boolean; reducedMotion: boolean },
): BackgroundMode {
  return requested === "video" &&
    (!options.enabled || !options.userEnabled || options.mobileBlocked || options.reducedMotion)
    ? "wallpaper"
    : requested;
}

export function selectWallpapers(
  background: Pick<ExperienceConfig["background"], "wallpapers" | "lightWallpapers">,
  theme: StageTheme,
): WallpaperItem[] {
  if (theme === "light" && background.lightWallpapers?.length) return background.lightWallpapers;
  return background.wallpapers;
}

// 0 over the hero, 1 once the article body is reached. Tracks scroll directly;
// stage.css adds the eased transition only when motion is allowed.
export function recedeProgress(scrollY: number, heroHeight: number): number {
  const progress = Math.min(Math.max(scrollY / Math.max(heroHeight, 1), 0), 1);
  return Math.round(progress * 100) / 100;
}
