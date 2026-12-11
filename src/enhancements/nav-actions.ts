import { getLocale, onLocaleChange, setLocale, t } from "./i18n";

interface SolitudeTheme {
  switchDarkMode?: () => void;
}

export interface NavActionHandlers {
  toggleMinimal(): void;
}

const RSS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="6.2" cy="17.8" r="2.2"/><path d="M4 10.5a9.5 9.5 0 0 1 9.5 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 4.5a15.5 15.5 0 0 1 15.5 15.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const SUN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const MOON_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const FOCUS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5zm16 0A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2V5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';

/**
 * Topbar quick actions (language toggle, RSS feed, minimal reading mode,
 * and theme switcher) injected into Solitude's #nav-right so high-frequency
 * controls are immediately discoverable without hunting inside floating panels.
 */
export class NavActions {
  private readonly root = document.createElement("div");
  private readonly themeObserver: MutationObserver;
  private readonly unsubscribeLocale: () => void;
  private minimal = false;

  constructor(
    private readonly homePath: string,
    private readonly handlers: NavActionHandlers,
  ) {
    this.root.className = "ff-nav-actions";
    const rssHref = `${this.homePath.replace(/\/+$/, "")}/feed.xml`;
    this.root.innerHTML = `
      <button type="button" class="ff-nav-btn ff-nav-lang" data-nav-action="lang"></button>
      <a class="ff-nav-btn ff-nav-rss" data-nav-action="rss" href="${rssHref}" target="_blank" rel="noopener noreferrer">${RSS_ICON}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${FOCUS_ICON}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false"></button>`;

    this.root.addEventListener("click", this.onClick);
    this.themeObserver = new MutationObserver(() => this.syncTheme());
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    this.unsubscribeLocale = onLocaleChange(() => this.render());

    this.mount();
    this.render();
  }

  refresh(): void {
    this.mount();
    this.render();
  }

  syncMinimal(minimal: boolean): void {
    this.minimal = minimal;
    const button = this.root.querySelector<HTMLButtonElement>('[data-nav-action="minimal"]');
    if (!button) return;
    button.setAttribute("aria-pressed", String(minimal));
    button.classList.toggle("is-active", minimal);
    const label = t(minimal ? "nav.minimalOff" : "nav.minimalOn");
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  destroy(): void {
    this.root.removeEventListener("click", this.onClick);
    this.themeObserver.disconnect();
    this.unsubscribeLocale();
    this.root.remove();
  }

  private mount(): void {
    const navRight = document.querySelector<HTMLElement>("#nav #nav-right");
    if (!navRight) return;
    if (navRight.contains(this.root)) return;
    const anchor = navRight.querySelector("#randomPost_button") ?? navRight.firstElementChild;
    if (anchor) navRight.insertBefore(this.root, anchor);
    else navRight.prepend(this.root);
  }

  private render(): void {
    const langBtn = this.root.querySelector<HTMLButtonElement>('[data-nav-action="lang"]');
    if (langBtn) {
      langBtn.textContent = t("nav.langToggle");
      const label = t("nav.switchLang");
      langBtn.setAttribute("aria-label", label);
      langBtn.title = label;
    }

    const rssLink = this.root.querySelector<HTMLAnchorElement>('[data-nav-action="rss"]');
    if (rssLink) {
      const label = t("nav.rss");
      rssLink.setAttribute("aria-label", label);
      rssLink.title = label;
    }

    this.syncMinimal(this.minimal);
    this.syncTheme();
  }

  private syncTheme(): void {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const themeBtn = this.root.querySelector<HTMLButtonElement>('[data-nav-action="theme"]');
    if (!themeBtn) return;
    themeBtn.innerHTML = dark ? SUN_ICON : MOON_ICON;
    themeBtn.setAttribute("aria-pressed", String(dark));
    const label = t(dark ? "dock.theme.toLight" : "dock.theme.toDark");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  }

  private readonly onClick = (event: MouseEvent): void => {
    const target = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-nav-action]");
    if (!target) return;
    const action = target.dataset.navAction;
    if (action === "lang") {
      const next = getLocale().toLowerCase().startsWith("zh") ? "en" : "zh-CN";
      void setLocale(next);
      return;
    }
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
}
