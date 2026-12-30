import { printSurface } from "./print-surface";
import styles from "./profile.css?inline";
import { getLocale, t } from "./i18n";
import type { MusicPlayer } from "./music";

export function openProfile(
  homePath: string,
  music?: MusicPlayer,
): HTMLDialogElement {
  const base = homePath.replace(/\/+$/, "");
  const label = (zh: string, en: string) =>
    getLocale().startsWith("zh") ? zh : en;
  const dialog = document.createElement("dialog");
  dialog.className = "ff-profile-dialog";
  dialog.setAttribute("aria-label", t("bento.bio.eyebrow"));
  const host = document.createElement("div");
  host.classList.toggle("dark", document.documentElement.dataset.theme === "dark");
  dialog.append(host);
  // Keep the theme's post, navigation and image rules out of the gallery.
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${styles}</style>
<main><button class="close" aria-label="${label("关闭", "Close")}" autofocus>×</button><header><img src="${base}/media/profile/avatar.webp" alt="井之上泷奈"><div><h2>About Me</h2><h1>Takina <small>立立子 / Li³⁺</small></h1>@Tak1naa<em> · ${label("北京交通大学 · 计算机科学与技术", "Beijing Jiaotong University · Computer Science")}</em>
<div><span>${label("公路车", "Cycling")}</span><span>${label("电吉他", "Guitar")}</span><span>${label("看 Live", "Live shows")}</span><span>${label("动画", "Anime")}</span><span>Linux</span><span>${label("Java 后端", "Java backend")}</span></div>
</div></header>
<section><button data-paper="mini white" style="grid-area:1/1/3/3;--phone:1/1/3/3"><strong class="title">My Perspective</strong><img src="${base}/media/profile/gate.webp" alt="树影下的交大校门" style="object-position:50% 18%"></button>
<button data-paper="mini mermaid-tail" style="grid-area:1/3/5/5;--phone:1/3/5/5"><img src="${base}/media/profile/bridge.webp" alt="桥上的骑行者" style="object-position:50% 68%"></button>
<button data-paper="mini landscape macaron" style="grid-area:1/5/3/7;--phone:5/1/7/3"><img src="${base}/media/profile/port.webp" alt="香港海港" style="object-position:center"></button>
<button data-paper="mini pink-lemonade" style="grid-area:3/1/5/2;--phone:3/1/5/2"><img src="${base}/media/profile/bloom.webp" alt="春天的花枝" style="object-position:center"></button>
<button data-paper="mini macaron" style="grid-area:3/2/5/3;--phone:3/2/5/3"><img src="${base}/media/profile/ride.webp" alt="林荫路上的车队" style="object-position:75% 50%"></button>
<button data-paper="wide black" style="grid-area:3/5/5/7;--phone:5/3/7/5"><img src="${base}/media/profile/shore.webp" alt="岩洞外的海岸" style="object-position:center"></button>
<button data-paper="square sunset" style="grid-area:5/1/7/3;--phone:7/1/9/3"><img src="${base}/media/profile/dusk.webp" alt="交大的晚霞" style="object-position:center"></button>
<button data-paper="mini landscape macaron" style="grid-area:5/3/7/5;--phone:7/3/9/5"><strong class="title">On Wheels</strong><img src="${base}/media/profile/bikes.webp" alt="${label("操场旁的公路车", "Road bikes by the track")}" style="object-position:center"></button>
<button data-paper="mini mermaid-tail" style="grid-area:5/5/7/6;--phone:9/1/11/2"><img src="${base}/media/profile/hills.webp" alt="山谷" style="object-position:center"></button>
<button data-paper="wide black" style="grid-area:5/6/7/7;--phone:9/2/11/3"><img src="${base}/media/profile/wave.webp" alt="海浪" style="object-position:center"></button>
<div class="bottom">
<div class="stack">
<strong class="title">Myself</strong>
<button data-paper="mini landscape soft-lavender"><img src="${base}/media/profile/reflection.webp" alt="屏幕里的倒影"></button>
<button data-paper="i-type red"><img src="${base}/media/profile/bow.webp" alt="红色领结"></button>
</div>
<button data-paper="mini black" class="instrument"><img src="${base}/media/profile/guitar.webp" alt="${label("灯下的电吉他", "Electric guitar")}"></button>
<div class="records">
<button data-paper="wide black" class="concert"><img src="${base}/media/profile/live.webp" alt="TOGENASHI TOGEARI 香港现场"></button>
<button data-paper="i-type blue" class="cover"><img src="${base}/media/profile/bass.jpg" alt="GIRLS BAND CRY 蓝色贝斯封面"></button>
<button data-paper="i-type black" class="cover"><img src="${base}/media/profile/band.jpg" alt="全部をさらして生きてやる 专辑封面"></button>
</div></div>
</section>
<div class="bar"><h2>My Music</h2><span id="track"></span><button id="play"></button><a href="${base}/music/">${label("音乐页", "Music")} ↗</a></div>
<div class="lower duo">
<div><h2>My Aesthetic</h2>
<div class="pictures">
<button data-paper="mini landscape rainbow"><img class="widescreen" src="${base}/media/profile/lyco-red.jpg" alt="泷奈 · 红色背景与水手服"></button>
<button data-paper="wide white"><img class="widescreen" src="${base}/media/profile/lyco-guitar.jpg" alt="泷奈 · 白色连帽衫与吉他"></button>
<button data-paper="mini landscape mermaid-tail"><img class="widescreen" src="${base}/media/profile/lyco-blue.jpg" alt="泷奈 · 蓝色背景与红丝带"></button>
</div></div>
<div><h2>My Playground</h2>
<div class="desk"><div class="shell">
<b>● &nbsp; Linux / ${label("终端示意", "Terminal")}</b><br>
<button data-info="Fedora / Debian|${label("平时用 Linux，终端里也能查课表。", "Linux daily driver. I check my timetable in the terminal.")}">desktop</button>
<button data-info="${label("笔记本 / 软路由", "Laptop / Router")}|${label("折腾虚拟化、网络和自托管服务。", "Virtualization, networking and self-hosting.")}">devices</button>
<button data-info="SpeedTest / HAProxy / Redis|${label("校园网双栈测速与限流。", "Dual-stack campus speed tests and rate limiting.")}">services</button>
<output aria-live="polite"></output>
<a href="${base}/posts/pve-openwrt-campus-router/">${label("阅读软路由笔记", "Router notes")} ↗</a>
</div></div></div></div>
<div class="lower"><h2>My Works</h2>
<div class="works">
<a href="${base}/projects/"><img src="${base}/media/profile/lite.png" alt="终端课表与作业预览">${label("交大自由行 Lite", "BJTUselfService Lite")} · Rust ↗</a>
<a href="${base}/projects/"><img src="${base}/media/profile/speed.png" alt="测速站界面">SpeedTest · ${label("校园网测速", "Campus speed test")} ↗</a>
</div></div>
<footer><h2>Find Me</h2><a href="https://github.com/Tak1naa">GitHub ↗</a><a href="https://www.bjtu.top/u/Takina/discussions">${label("思源论坛", "BJTU forum")} ↗</a><a href="${base}/feed.xml">RSS ↗</a><a href="${base}/about/">${label("详细介绍", "Full bio")} ↗</a></footer></main>
<dialog aria-label="${label("照片预览", "Photo preview")}"></dialog>
`;
  const viewer = root.querySelector("dialog")!;
  let showPrint: ReturnType<typeof printSurface> | undefined;
  for (const tile of root.querySelectorAll<HTMLButtonElement>(
    "button:has(img)",
  )) {
    tile.onclick = () => {
      viewer.className = tile.dataset.paper ?? "wide white";
      showPrint ??= printSurface(viewer);
      const photo = tile.querySelector("img")!.cloneNode() as HTMLImageElement;
      photo.draggable = false;
      showPrint(photo);
    };
  }
  const tabs = root.querySelectorAll<HTMLButtonElement>("[data-info]");
  for (const tab of tabs) {
    tab.onclick = () => {
      root.querySelector("output")!.innerText = tab.dataset.info!.replace(
        "|",
        "\n",
      );
      tabs.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === tab)),
      );
    };
  }
  tabs[0]!.click();
  const play = root.querySelector<HTMLButtonElement>("#play")!;
  play.hidden = !music;
  play.onclick = () => music?.toggle();
  const unsubscribe = music?.subscribe(({ playing, title, artists }) => {
    play.textContent = t(playing ? "media.pause" : "media.play");
    root.querySelector("#track")!.textContent = [title, artists]
      .filter(Boolean)
      .join(" · ");
  });
  root.querySelector<HTMLButtonElement>(".close")!.onclick = () =>
    dialog.close();
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    unsubscribe?.();
    dialog.remove();
  };
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
