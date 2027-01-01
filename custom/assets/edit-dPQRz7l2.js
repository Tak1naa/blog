const n = (e) => document.querySelector(e), M = ["#text", "#meta", "#slug"].map(n), [o, c, r] = M, f = n("#posts"), v = n("main"), p = n("iframe"), m = window.onlineWriter, x = m ? location.origin : "__BLOG_ORIGIN__";
let C = m ? "" : location.hash.slice(1);
m || history.replaceState(null, "", "/");
let E = "zh-CN", b = m || sessionStorage.getItem("editor"), y = null, g = !1, z, D = 0, u = !1;
function s(e, t = !1) {
  n("#status").textContent = e, n("#status").classList.toggle("error", t);
}
async function h(e, t = {}, a = b) {
  if (m) return m(e, t);
  const l = await fetch("/" + e, {
    method: "POST",
    headers: { Authorization: "Bearer " + a },
    body: t instanceof File ? t : JSON.stringify(t)
  }), d = await l.json();
  if (!l.ok) throw Error(d.error);
  return d;
}
function T() {
  const e = ++D;
  clearTimeout(z), n("#count").textContent = o.value.length + " 字符", z = setTimeout(async () => {
    try {
      const { html: t, title: a } = await h("preview", {
        text: o.value,
        meta: c.value
      });
      if (e !== D) return;
      const l = document.createElement("span");
      l.textContent = a || "未命名文章";
      const d = p.contentDocument?.scrollingElement?.scrollTop || 0;
      p.onload = () => {
        const i = p.contentDocument;
        if (!i) return;
        i.querySelectorAll("a").forEach(
          (k) => k.addEventListener("click", (H) => H.preventDefault())
        );
        const S = i.querySelectorAll("[data-post-lang]");
        n("#lang").hidden = S.length < 2, S.length > 1 && S.forEach(
          (k) => k.hidden = k.dataset.postLang !== E
        ), i.documentElement.dataset.theme = document.documentElement.dataset.theme, i.scrollingElement && (i.scrollingElement.scrollTop = d);
      }, p.srcdoc = `<!doctype html><html lang="zh-CN" data-theme="${document.documentElement.dataset.theme}"><meta charset="utf-8">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src blob: ${location.origin} data: https://www.bjtu.top; media-src blob: ${location.origin}; base-uri 'none'; form-action 'none'">
 <style>html{--ink:#1e293b;--title:#17213a;--accent:#4351c6;--muted:#56647d;--code:#e9edf8;background:#f8faff;color-scheme:light}html[data-theme=dark]{--ink:#f1f5ff;--title:#fafaff;--accent:#a1a6ff;--muted:#a9b3ca;--code:#20263a;background:#161926;color-scheme:dark}body{margin:24px auto 50px;max-width:980px;padding:0 5vw;color:var(--ink);font:17px/1.9 system-ui;overflow-wrap:anywhere}h1,h2,h3{line-height:1.35;color:var(--title)}h1{font-size:1.8em}a{color:var(--accent)}img,video,audio{max-width:100%}code,pre{background:var(--code);border-radius:5px;padding:3px 6px}pre{overflow:auto;padding:16px}blockquote{margin:0;border-left:3px solid var(--accent);padding-left:16px;color:var(--muted)}td,th{border:1px solid #405463;padding:6px}table{border-collapse:collapse}small{color:var(--accent)}</style>
 <small>Takina　 /　即时预览</small><h1>${l.innerHTML}</h1>${t}</html>`;
    } catch (t) {
      e === D && s(t.message, !0);
    }
  }, 160);
}
n("#lang").onclick = () => {
  E = E === "zh-CN" ? "en" : "zh-CN", n("#lang").textContent = E === "en" ? "中文" : "EN", T();
};
function N() {
  g = !0, s("尚未保存"), T();
}
M.forEach((e) => e.oninput = N);
function L(e) {
  c.hidden = !e, o.hidden = e, n("#metadata").textContent = e ? "返回正文" : "文章信息", (e ? c : o).focus({ preventScroll: !0 });
}
function w(e) {
  v.className = v.className === e ? "" : e, n("#layout").textContent = v.className === "split" ? "上下" : "分栏", n("#min").textContent = v.className === "collapsed" ? "＋" : "−";
}
n("#min").onclick = () => w("collapsed");
n("#max").onclick = () => w("expanded");
n("#layout").onclick = () => w("split");
n("#metadata").onclick = () => {
  v.className === "collapsed" && w(""), L(c.hidden);
};
function $(e, t = "", a = "") {
  L(!1);
  const l = o.selectionStart, d = o.selectionEnd, i = o.value.slice(l, d) || a;
  o.setRangeText(e + i + t, l, d, "end"), t && o.setSelectionRange(l + e.length, l + e.length + i.length), N();
}
for (const [e, t, a, l, d] of [
  ["H", "二级标题", `
## `, "", "标题"],
  ["B", "加粗", "**", "**", "粗体"],
  ["I", "斜体", "*", "*", "斜体"],
  ["S̶", "删除线", "~~", "~~", "删除线"],
  ["❝", "引用", `
> `],
  ["<>", "代码块", "\n```\n", "\n```\n"],
  ["↗", "链接", "[", "](https://)", "链接文字"],
  ["•", "列表", `
- `],
  ["1.", "编号", `
1. `],
  [
    "CSS",
    "样式",
    `
<style>
`,
    `
</style>

`,
    ".note { color: var(--accent); }"
  ],
  ["HTML", "HTML", `
<div class="note">`, `</div>
`, "内容"],
  ["…", "摘要分隔", `

<!-- more -->

`]
]) {
  const i = document.createElement("button");
  i.textContent = e, i.title = t, i.setAttribute("aria-label", t), i.onclick = () => $(a, l, d), n("#format").append(i);
}
async function I() {
  const e = await h("list");
  f.replaceChildren(
    new Option("新文章", ""),
    ...e.map((t) => new Option(t.title, t.slug))
  );
}
async function O(e) {
  if (u || g && !confirm("放弃未保存的修改？")) {
    f.value = y ? r.value : "";
    return;
  }
  u = !0;
  try {
    const t = e ? await h("read", { slug: e }) : {
      text: "",
      revision: null,
      meta: `title: 未命名文章
abbrlink: 
date: ` + (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace("T", " ") + `
categories: []
tags: []
comments: true
description: ""`
    };
    f.value = e, r.value = e, r.disabled = !!e, o.value = t.text, c.value = t.meta, y = t.revision, g = !1, v.className === "collapsed" && w(""), L(!e);
    for (const a of [o, c])
      a.setSelectionRange(0, 0), a.scrollTop = 0;
    p.contentDocument?.scrollingElement && (p.contentDocument.scrollingElement.scrollTop = 0), T(), s(e ? "已载入文章源码" : "填写英文链接名和标题，再切换到正文");
  } finally {
    u = !1;
  }
}
r.oninput = () => {
  c.value = c.value.replace(
    /^abbrlink:.*$/m,
    () => "abbrlink: " + r.value
  ), N();
};
f.onchange = () => O(f.value).catch((e) => s(e.message, !0));
n("#new").onclick = () => O("");
async function A() {
  if (!b || u || n("#save").disabled) return;
  if (u = !0, m && !confirm("公开发布文章及引用的媒体到 Tak1naa/blog？")) {
    u = !1;
    return;
  }
  s(m ? "正在提交到 GitHub…" : "正在保存…"), n("#save").disabled = !0, r.disabled = !0;
  const e = {
    slug: r.value,
    meta: c.value,
    text: o.value,
    revision: y
  };
  try {
    const t = await h("save", e);
    if (y = t.revision, r.disabled = !0, e.meta === c.value && (c.value = t.meta), g = e.text !== o.value || c.value !== t.meta, m) {
      Array.from(f.options).some((a) => a.value === e.slug) || f.add(new Option(e.slug, e.slug)), f.value = e.slug, s(g ? "已提交，另有新修改" : "已提交，等待 Pages 构建");
      return;
    }
    await I(), f.value = e.slug, s(g ? "已保存，另有新修改" : "已保存到本地源码，尚未发布");
  } catch (t) {
    s(t.message, !0);
  } finally {
    u = !1, n("#save").disabled = !1, r.disabled = !!y;
  }
}
n("#save").onclick = A;
document.onkeydown = (e) => {
  (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && (e.preventDefault(), A());
};
async function q(e) {
  if (!(!b || u)) {
    u = !0;
    try {
      for (const t of e) {
        if (t.size > 64 * 1024 * 1024) throw Error("单个文件不能超过 64 MiB");
        s("正在导入媒体…");
        const { url: a, type: l } = await h("upload", t);
        o.setSelectionRange(o.selectionStart, o.selectionStart), $(
          l === "image" ? `
![](` + a + `)
` : `
<` + l + ' controls src="' + a + '"></' + l + `>
`
        ), s("媒体已暂存，保存文章后写入博客");
      }
    } catch (t) {
      s(t.message, !0);
    } finally {
      u = !1, n("#file").value = "";
    }
  }
}
n("#upload").onclick = () => n("#file").click();
n("#file").onchange = (e) => q([...e.target.files]);
o.ondragover = (e) => e.preventDefault();
o.ondrop = (e) => {
  e.preventDefault(), q([...e.dataTransfer.files]);
};
o.onpaste = (e) => {
  e.clipboardData.files.length && (e.preventDefault(), q([...e.clipboardData.files]));
};
window.onbeforeunload = (e) => {
  g && (e.preventDefault(), e.returnValue = "");
};
(async () => {
  C && (b = (await h("pair", {}, C)).session, C = "", sessionStorage.setItem("editor", b)), await I(), n("#avatar").src = (await h("avatar")).url;
  let e;
  n("#close").onclick = () => parent.postMessage("writer-close", x), document.addEventListener("keydown", (t) => {
    t.key === "Escape" && n("#close").click();
  }), window.addEventListener("message", async (t) => {
    if (!(t.source !== parent || t.origin !== x)) {
      if (t.data?.type === "writer-theme") {
        const a = t.data.theme === "dark" ? "dark" : "light";
        document.documentElement.dataset.theme = a, p.contentDocument && (p.contentDocument.documentElement.dataset.theme = a);
      }
      if (t.data?.type === "writer-open") {
        const a = t.data.slug;
        if (a === e && (g || a === r.value)) return;
        e = a;
        try {
          await O(a);
        } catch (l) {
          s(l.message, !0);
        }
      }
    }
  }), parent.postMessage("writer-ready", x), n("#save").disabled = !1;
})().catch(() => {
  parent.postMessage("writer-locked", x), s("请通过本机写作启动器进入", !0);
});
