import { Writer } from "./writer";
import { getLocale, onLocaleChange, setLocale, t } from "./i18n";
import { ICONS } from "./icons";

interface SolitudeTheme {
  switchDarkMode?: () => void;
}

export interface NavActionHandlers {
  toggleMinimal(): void;
}

const MOBILE_QUERY = "(max-width: 768px)";

function normalizePath(path: string): string {
  const cleaned = path.replace(/\/index\.html$/i, "/");
  return cleaned.endsWith("/") ? cleaned : `${cleaned}/`;
}

/**
 * Unified Lucide topbar actions for desktop and mobile.
 * - Desktop: [Languages] [RSS] [Minimal Mode] [Theme] | [Compass] [Search] [Back to top]
 * - Mobile (<=768px): Left=[Languages], Center=[Takina], Right=[Theme] [Dropdown Menu],
 *   with secondary navigation & tools neatly tucked inside #ff-mobile-dropdown.
 */
export class NavActions {
  private readonly root = document.createElement("div");
  private readonly langBtn = document.createElement("button");
  private readonly menuBtn = document.createElement("button");
  private readonly dropdown = document.createElement("div");
  private readonly mobileQuery = window.matchMedia(MOBILE_QUERY);
  private readonly unsubscribeLocale: () => void;
  private readonly themeObserver: MutationObserver;
  private minimal = false;
  private menuOpen = false;
  private readonly basePrefix: string;
  private readonly writer: Writer;

  constructor(
    homePath: string,
    private readonly handlers: NavActionHandlers,
  ) {
    this.basePrefix = homePath.replace(/\/$/, "");
    const rssHref = `${this.basePrefix}/feed.xml`;

    this.langBtn.type = "button";
    this.langBtn.className = "ff-nav-btn ff-nav-lang";
    this.langBtn.dataset.navAction = "lang";
    this.langBtn.innerHTML = ICONS.languages;
    this.langBtn.addEventListener("click", this.onLangClick);

    this.root.className = "ff-nav-actions";
    this.root.innerHTML = `
      <a class="ff-nav-btn ff-nav-rss" href="${rssHref}">${ICONS.rss}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${ICONS.bookOpen}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false">${ICONS.moonStar}</button>
      <span class="ff-nav-divider" aria-hidden="true"></span>
    `;
    this.root.addEventListener("click", this.onRootClick);
    this.writer = new Writer(this.root);

    this.menuBtn.type = "button";
    this.menuBtn.className = "ff-nav-btn ff-nav-mobile-menu";
    this.menuBtn.dataset.navAction = "mobile-menu";
    this.menuBtn.setAttribute("aria-expanded", "false");
    this.menuBtn.setAttribute("aria-controls", "ff-mobile-dropdown");
    this.menuBtn.innerHTML = ICONS.menu;
    this.menuBtn.addEventListener("click", this.onMenuToggle);

    this.dropdown.id = "ff-mobile-dropdown";
    this.dropdown.className = "ff-mobile-dropdown";
    this.dropdown.hidden = true;
    this.dropdown.innerHTML = `
      <nav class="ff-mobile-dd-nav">
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/" data-dd-nav="home"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/archives/" data-dd-nav="articles"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/projects/" data-dd-nav="projects"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/links/" data-dd-nav="community"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/about/" data-dd-nav="profile"></a>
      </nav>
      <div class="ff-mobile-dd-tools">
        <button type="button" class="ff-mobile-dd-item" data-dd-action="minimal" aria-pressed="false">${ICONS.bookOpen}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="search">${ICONS.search}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="random">${ICONS.compass}<span class="ff-mobile-dd-label"></span></button>
        <a class="ff-mobile-dd-item" href="${rssHref}" data-dd-action="rss">${ICONS.rss}<span class="ff-mobile-dd-label"></span></a>
        <button type="button" class="ff-mobile-dd-item ff-mobile-dd-wide" data-dd-action="top">${ICONS.arrowUp}<span class="ff-mobile-dd-label"></span></button>
      </div>
    `;
    this.dropdown.addEventListener("click", this.onDropdownClick);

    this.unsubscribeLocale = onLocaleChange(() => this.syncLabels());
    this.themeObserver = new MutationObserver(() => this.syncTheme());
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    this.mobileQuery.addEventListener("change", this.onViewportChange);
    document.addEventListener("click", this.onDocumentClick);
    document.addEventListener("keydown", this.onKeyDown);

    this.refresh();
  }

  refresh(): void {
    this.writer.refresh();
    const nav = document.getElementById("nav");
    const navRight = document.getElementById("nav-right");
    if (!nav || !navRight) return;

    if (this.root.parentElement !== navRight) navRight.prepend(this.root);
    if (this.menuBtn.parentElement !== navRight) navRight.append(this.menuBtn);
    if (this.dropdown.parentElement !== nav) nav.append(this.dropdown);

    this.placeLangButton();
    this.closeDropdown();
    this.syncActiveRoute();
    this.syncLabels();
  }

  syncMinimal(active: boolean): void {
    this.minimal = active;
    const label = t(active ? "nav.minimalOff" : "nav.minimalOn");
    const desktopBtn = this.root.querySelector<HTMLButtonElement>('[data-nav-action="minimal"]');
    if (desktopBtn) {
      desktopBtn.setAttribute("aria-pressed", String(active));
      desktopBtn.classList.toggle("is-active", active);
      desktopBtn.setAttribute("aria-label", label);
      desktopBtn.title = label;
    }
    const ddBtn = this.dropdown.querySelector<HTMLButtonElement>('[data-dd-action="minimal"]');
    if (ddBtn) {
      ddBtn.setAttribute("aria-pressed", String(active));
      ddBtn.classList.toggle("is-active", active);
      ddBtn.setAttribute("aria-label", label);
    }
  }

  destroy(): void {
    this.writer.destroy();
    this.unsubscribeLocale();
    this.themeObserver.disconnect();
    this.mobileQuery.removeEventListener("change", this.onViewportChange);
    document.removeEventListener("click", this.onDocumentClick);
    document.removeEventListener("keydown", this.onKeyDown);
    this.langBtn.remove();
    this.menuBtn.remove();
    this.dropdown.remove();
    this.root.remove();
  }

  private placeLangButton(): void {
    const navLeft = document.getElementById("nav-left");
    if (this.mobileQuery.matches && navLeft) {
      if (this.langBtn.parentElement !== navLeft) navLeft.prepend(this.langBtn);
    } else if (this.langBtn.parentElement !== this.root) {
      this.root.prepend(this.langBtn);
    }
  }

  private syncActiveRoute(): void {
    const current = normalizePath(window.location.pathname);
    this.dropdown.querySelectorAll<HTMLAnchorElement>(".ff-mobile-dd-link").forEach((link) => {
      const target = normalizePath(new URL(link.href, window.location.origin).pathname);
      const isHome = link.dataset.ddNav === "home";
      const active = isHome ? current === target : current.startsWith(target);
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  private syncLabels(): void {
    const switchLabel = t("nav.switchLang");
    this.langBtn.setAttribute("aria-label", switchLabel);
    this.langBtn.title = switchLabel;

    this.dropdown.querySelector<HTMLElement>(".ff-mobile-dd-nav")?.setAttribute("aria-label", t("footer.navigation"));

    const rssLink = this.root.querySelector<HTMLAnchorElement>(".ff-nav-rss");
    if (rssLink) {
      const label = t("nav.rss");
      rssLink.setAttribute("aria-label", label);
      rssLink.title = label;
    }

    const navMap: Array<[string, "nav.home" | "nav.articles" | "nav.projects" | "nav.community" | "nav.profile"]> = [
      ["home", "nav.home"],
      ["articles", "nav.articles"],
      ["projects", "nav.projects"],
      ["community", "nav.community"],
      ["profile", "nav.profile"],
    ];
    for (const [key, i18nKey] of navMap) {
      const link = this.dropdown.querySelector<HTMLAnchorElement>(`[data-dd-nav="${key}"]`);
      if (link) link.textContent = t(i18nKey);
    }

    const toolMap: Array<[string, "nav.minimalShort" | "nav.searchShort" | "nav.randomShort" | "nav.rssShort" | "nav.backToTop"]> = [
      ["minimal", "nav.minimalShort"],
      ["search", "nav.searchShort"],
      ["random", "nav.randomShort"],
      ["rss", "nav.rssShort"],
      ["top", "nav.backToTop"],
    ];
    for (const [key, i18nKey] of toolMap) {
      const labelEl = this.dropdown.querySelector<HTMLElement>(`[data-dd-action="${key}"] .ff-mobile-dd-label`);
      if (labelEl) labelEl.textContent = t(i18nKey);
    }

    this.syncMenuState();
    this.syncMinimal(this.minimal);
    this.syncTheme();
  }

  private syncTheme(): void {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const themeBtn = this.root.querySelector<HTMLButtonElement>('[data-nav-action="theme"]');
    if (!themeBtn) return;
    themeBtn.innerHTML = dark ? ICONS.sunMedium : ICONS.moonStar;
    themeBtn.setAttribute("aria-pressed", String(dark));
    const label = t(dark ? "dock.theme.toLight" : "dock.theme.toDark");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  }

  private syncMenuState(): void {
    this.menuBtn.innerHTML = this.menuOpen ? ICONS.close : ICONS.menu;
    this.menuBtn.classList.toggle("is-active", this.menuOpen);
    this.menuBtn.setAttribute("aria-expanded", String(this.menuOpen));
    const label = t(this.menuOpen ? "nav.menuClose" : "nav.menuOpen");
    this.menuBtn.setAttribute("aria-label", label);
    this.menuBtn.title = label;
    this.dropdown.hidden = !this.menuOpen;
  }

  private closeDropdown(): void {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    this.syncMenuState();
  }

  private readonly onViewportChange = (): void => {
    this.placeLangButton();
    if (!this.mobileQuery.matches) this.closeDropdown();
  };

  private readonly onLangClick = (): void => {
    const next = getLocale().toLowerCase().startsWith("zh") ? "en" : "zh-CN";
    void setLocale(next);
  };

  private readonly onMenuToggle = (event: MouseEvent): void => {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
    if (this.menuOpen) this.syncActiveRoute();
    this.syncMenuState();
  };

  private readonly onRootClick = (event: MouseEvent): void => {
    const target = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-nav-action]");
    if (!target) return;
    const action = target.dataset.navAction;
    if (action === "minimal") {
      this.handlers.toggleMinimal();
      return;
    }
    if (action === "theme") {
      const solitude = (window as Window & { Solitude?: SolitudeTheme }).Solitude;
      if (solitude?.switchDarkMode) solitude.switchDarkMode();
      else {
        const html = document.documentElement;
        html.setAttribute("data-theme", html.getAttribute("data-theme") === "dark" ? "light" : "dark");
      }
    }
  };

  private readonly onDropdownClick = (event: MouseEvent): void => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a");
    if (link) {
      this.closeDropdown();
      return;
    }
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-dd-action]");
    if (!button) return;
    const action = button.dataset.ddAction;
    if (action === "minimal") {
      this.handlers.toggleMinimal();
      this.closeDropdown();
      return;
    }
    if (action === "search") {
      this.closeDropdown();
      document.querySelector<HTMLElement>("#search-button a.search")?.click();
      return;
    }
    if (action === "random") {
      this.closeDropdown();
      document.querySelector<HTMLElement>("#randomPost_button a")?.click();
      return;
    }
    if (action === "top") {
      this.closeDropdown();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  private readonly onDocumentClick = (event: MouseEvent): void => {
    if (!this.menuOpen) return;
    const target = event.target as Node | null;
    if (!target) return;
    if (this.dropdown.contains(target) || this.menuBtn.contains(target)) return;
    this.closeDropdown();
  };

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.menuOpen) {
      this.closeDropdown();
      this.menuBtn.focus();
    }
  };
}
