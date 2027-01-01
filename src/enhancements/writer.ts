export class Writer {
  private button = document.createElement("button");
  private frame = document.createElement("iframe");
  private observer = new MutationObserver(() => this.sync());
  private origin = "";
  private online = false;
  private ready = false;

  constructor(private toolbar: HTMLElement) {
    const launch = /^#write=(\d{4,5})\.([\da-f-]{36})$/.exec(location.hash);
    const port = location.hostname === "127.0.0.1" || location.hostname === "localhost"
      ? launch?.[1] ?? sessionStorage.getItem("ff-writer-port") : null;
    this.online = !port || !/^\d{4,5}$/.test(port) || +port < 1024 || +port > 65535;
    if (launch)
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    this.origin = this.online ? location.origin : "http://127.0.0.1:" + port;
    this.frame.title = "文章编辑器";
    this.frame.className = "ff-writer";
    this.frame.hidden = true;
    this.frame.referrerPolicy = "no-referrer";
    if (!this.online) this.frame.src = this.origin + "/" + (launch ? "#" + launch[2] : "");
    this.button.className = "ff-nav-btn ff-write-button";
    this.button.type = "button";
    this.button.onclick = () => this.toggle(this.frame.hidden);
    window.addEventListener("message", this.receive);
    document.body.append(this.frame);
    if (this.online) {
      this.ready = true;
      this.toolbar.prepend(this.button);
      this.refresh();
    }
    this.observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }

  private readonly receive = (e: MessageEvent) => {
    if (e.origin !== this.origin || e.source !== this.frame.contentWindow)
      return;
    if (e.data === "writer-ready") {
      if (this.online) {
        this.sync();
        if (!this.frame.hidden) this.toggle(true);
        return;
      }
      this.ready = true;
      sessionStorage.setItem("ff-writer-port", new URL(this.origin).port);
      this.toolbar.prepend(this.button);
      this.sync();
      this.refresh();
    } else if (e.data === "writer-close") this.toggle(false);
    else if (e.data === "writer-locked")
      sessionStorage.removeItem("ff-writer-port");
  };

  private get slug() {
    return (
      location.pathname.match(
        /\/posts\/([a-z0-9_-]+)\/?(?:index\.html)?$/,
      )?.[1] ?? ""
    );
  }

  refresh() {
    if (!this.ready) return;
    this.button.textContent = this.slug ? "编辑本文" : "写文章";
    this.button.title = this.button.textContent;
    this.button.setAttribute("aria-label", this.button.title);
    this.toggle(false);
  }

  private sync() {
    if (!this.ready) return;
    const theme =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    this.frame.contentWindow?.postMessage(
      { type: "writer-theme", theme },
      this.origin,
    );
  }

  private toggle(open: boolean) {
    this.frame.hidden = !open;
    document.documentElement.classList.toggle("ff-writing", open);
    this.button.setAttribute("aria-expanded", String(open));
    if (open) {
      if (this.online && !this.frame.hasAttribute("src"))
        this.frame.src = (location.pathname.startsWith("/blog/") ? "/blog/" : "/") + "custom/writer.html";
      this.frame.contentWindow?.postMessage(
        { type: "writer-open", slug: this.slug },
        this.origin,
      );
      this.frame.focus();
    }
  }

  destroy() {
    if (!this.origin) return;
    this.toggle(false);
    this.observer.disconnect();
    window.removeEventListener("message", this.receive);
    this.button.remove();
    this.frame.remove();
  }
}
