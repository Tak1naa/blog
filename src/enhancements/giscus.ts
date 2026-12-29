import { getLocale, onLocaleChange } from "./i18n";
import type { GiscusConfig } from "./types";

/**
 * Optional static comments via GitHub Discussions (Giscus).
 * Only mounts when `config.enabled` is true and both `repoId` and `categoryId`
 * are populated, avoiding broken widgets on repositories without Discussions.
 */
export class GiscusManager {
  private readonly themeObserver: MutationObserver;
  private readonly unsubscribeLocale: () => void;

  constructor(private readonly config?: GiscusConfig) {
    this.themeObserver = new MutationObserver(() => this.syncIframe());
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    this.unsubscribeLocale = onLocaleChange(() => this.syncIframe());
    this.refresh();
  }

  refresh(): void {
    const config = this.config;
    if (!config?.enabled || !config.repo || !config.repoId || !config.categoryId) return;
    const mount = document.getElementById("ff-giscus-mount");
    if (!mount || mount.querySelector("script, iframe.giscus-frame")) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.repo = config.repo;
    script.dataset.repoId = config.repoId;
    script.dataset.category = config.category;
    script.dataset.categoryId = config.categoryId;
    script.dataset.mapping = config.mapping;
    script.dataset.strict = config.strict;
    script.dataset.reactionsEnabled = config.reactionsEnabled;
    script.dataset.emitMetadata = config.emitMetadata;
    script.dataset.inputPosition = config.inputPosition;
    script.dataset.theme = this.currentTheme();
    script.dataset.lang = this.currentLang();
    script.dataset.loading = "lazy";
    mount.append(script);
  }

  destroy(): void {
    this.themeObserver.disconnect();
    this.unsubscribeLocale();
  }

  private currentTheme(): string {
    const theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark_dimmed" : "light";
    // The cross-origin widget loads its own stylesheet over HTTPS.
    return `https://tak1naa.github.io/blog/media/giscus/${theme}.css`;
  }

  private currentLang(): string {
    return getLocale().toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }

  private syncIframe(): void {
    const iframe = document.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: this.currentTheme(), lang: this.currentLang() } } },
      "https://giscus.app",
    );
  }
}
