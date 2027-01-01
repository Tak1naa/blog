const $ = (selector) => document.querySelector(selector);
const fields = ["#text", "#meta", "#slug"].map($);
const [text, meta, slug] = fields;
const select = $("#posts"),
  pane = $("main"),
  frame = $("iframe");
const online = window.onlineWriter;
const blog = online ? location.origin : "__BLOG_ORIGIN__";
let ticket = online ? "" : location.hash.slice(1);
if (!online) history.replaceState(null, "", "/");
let language = "zh-CN";
let session = online || sessionStorage.getItem("editor"),
  revision = null,
  dirty = false,
  timer,
  sequence = 0,
  busy = false;
function status(message, error = false) {
  $("#status").textContent = message;
  $("#status").classList.toggle("error", error);
}
async function api(path, data = {}, auth = session) {
  if (online) return online(path, data);
  const r = await fetch("/" + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + auth },
    body: data instanceof File ? data : JSON.stringify(data),
  });
  const result = await r.json();
  if (!r.ok) throw Error(result.error);
  return result;
}
function preview() {
  const id = ++sequence;
  clearTimeout(timer);
  $("#count").textContent = text.value.length + " 字符";
  timer = setTimeout(async () => {
    try {
      const { html, title } = await api("preview", {
        text: text.value,
        meta: meta.value,
      });
      if (id !== sequence) return;
      const safe = document.createElement("span");
      safe.textContent = title || "未命名文章";
      const scroll = frame.contentDocument?.scrollingElement?.scrollTop || 0;
      frame.onload = () => {
        const doc = frame.contentDocument;
        if (!doc) return;
        doc
          .querySelectorAll("a")
          .forEach((a) =>
            a.addEventListener("click", (e) => e.preventDefault()),
          );
        const blocks = doc.querySelectorAll("[data-post-lang]");
        $("#lang").hidden = blocks.length < 2;
        if (blocks.length > 1)
          blocks.forEach(
            (el) => (el.hidden = el.dataset.postLang !== language),
          );
        doc.documentElement.dataset.theme =
          document.documentElement.dataset.theme;
        if (doc.scrollingElement) doc.scrollingElement.scrollTop = scroll;
      };
      frame.srcdoc = `<!doctype html><html lang="zh-CN" data-theme="${document.documentElement.dataset.theme}"><meta charset="utf-8">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src blob: ${location.origin} data: https://www.bjtu.top; media-src blob: ${location.origin}; base-uri 'none'; form-action 'none'">
 <style>html{--ink:#1e293b;--title:#17213a;--accent:#4351c6;--muted:#56647d;--code:#e9edf8;background:#f8faff;color-scheme:light}html[data-theme=dark]{--ink:#f1f5ff;--title:#fafaff;--accent:#a1a6ff;--muted:#a9b3ca;--code:#20263a;background:#161926;color-scheme:dark}body{margin:24px auto 50px;max-width:980px;padding:0 5vw;color:var(--ink);font:17px/1.9 system-ui;overflow-wrap:anywhere}h1,h2,h3{line-height:1.35;color:var(--title)}h1{font-size:1.8em}a{color:var(--accent)}img,video,audio{max-width:100%}code,pre{background:var(--code);border-radius:5px;padding:3px 6px}pre{overflow:auto;padding:16px}blockquote{margin:0;border-left:3px solid var(--accent);padding-left:16px;color:var(--muted)}td,th{border:1px solid #405463;padding:6px}table{border-collapse:collapse}small{color:var(--accent)}</style>
 <small>Takina　 /　即时预览</small><h1>${safe.innerHTML}</h1>${html}</html>`;
    } catch (e) {
      if (id === sequence) status(e.message, true);
    }
  }, 160);
}
$("#lang").onclick = () => {
  language = language === "zh-CN" ? "en" : "zh-CN";
  $("#lang").textContent = language === "en" ? "中文" : "EN";
  preview();
};
function changed() {
  dirty = true;
  status("尚未保存");
  preview();
}
fields.forEach((field) => (field.oninput = changed));
function info(show) {
  meta.hidden = !show;
  text.hidden = show;
  $("#metadata").textContent = show ? "返回正文" : "文章信息";
  (show ? meta : text).focus({ preventScroll: true });
}
function layout(mode) {
  pane.className = pane.className === mode ? "" : mode;
  $("#layout").textContent = pane.className === "split" ? "上下" : "分栏";
  $("#min").textContent = pane.className === "collapsed" ? "＋" : "−";
}
$("#min").onclick = () => layout("collapsed");
$("#max").onclick = () => layout("expanded");
$("#layout").onclick = () => layout("split");
$("#metadata").onclick = () => {
  if (pane.className === "collapsed") layout("");
  info(meta.hidden);
};
function insert(start, end = "", example = "") {
  info(false);
  const a = text.selectionStart,
    b = text.selectionEnd;
  const content = text.value.slice(a, b) || example;
  text.setRangeText(start + content + end, a, b, "end");
  if (end)
    text.setSelectionRange(a + start.length, a + start.length + content.length);
  changed();
}
for (const [icon, title, start, end, example] of [
  ["H", "二级标题", "\n## ", "", "标题"],
  ["B", "加粗", "**", "**", "粗体"],
  ["I", "斜体", "*", "*", "斜体"],
  ["S̶", "删除线", "~~", "~~", "删除线"],
  ["❝", "引用", "\n> "],
  ["<>", "代码块", "\n```\n", "\n```\n"],
  ["↗", "链接", "[", "](https://)", "链接文字"],
  ["•", "列表", "\n- "],
  ["1.", "编号", "\n1. "],
  [
    "CSS",
    "样式",
    "\n<style>\n",
    "\n</style>\n\n",
    ".note { color: var(--accent); }",
  ],
  ["HTML", "HTML", '\n<div class="note">', "</div>\n", "内容"],
  ["…", "摘要分隔", "\n\n<!-- more -->\n\n"],
]) {
  const button = document.createElement("button");
  button.textContent = icon;
  button.title = title;
  button.setAttribute("aria-label", title);
  button.onclick = () => insert(start, end, example);
  $("#format").append(button);
}
async function list() {
  const posts = await api("list");
  select.replaceChildren(
    new Option("新文章", ""),
    ...posts.map((p) => new Option(p.title, p.slug)),
  );
}
async function openPost(name) {
  if (busy || (dirty && !confirm("放弃未保存的修改？"))) {
    select.value = revision ? slug.value : "";
    return;
  }
  busy = true;
  try {
    const post = name
      ? await api("read", { slug: name })
      : {
          text: "",
          revision: null,
          meta:
            "title: 未命名文章\nabbrlink: \ndate: " +
            new Date().toISOString().slice(0, 19).replace("T", " ") +
            '\ncategories: []\ntags: []\ncomments: true\ndescription: ""',
        };
    select.value = name;
    slug.value = name;
    slug.disabled = !!name;
    text.value = post.text;
    meta.value = post.meta;
    revision = post.revision;
    dirty = false;
    if (pane.className === "collapsed") layout("");
    info(!name);
    for (const field of [text, meta]) {
      field.setSelectionRange(0, 0);
      field.scrollTop = 0;
    }
    if (frame.contentDocument?.scrollingElement)
      frame.contentDocument.scrollingElement.scrollTop = 0;
    preview();
    status(name ? "已载入文章源码" : "填写英文链接名和标题，再切换到正文");
  } finally {
    busy = false;
  }
}
slug.oninput = () => {
  meta.value = meta.value.replace(
    /^abbrlink:.*$/m,
    () => "abbrlink: " + slug.value,
  );
  changed();
};
select.onchange = () =>
  openPost(select.value).catch((e) => status(e.message, true));
$("#new").onclick = () => openPost("");
async function save() {
  if (!session || busy || $("#save").disabled) return;
  busy = true;
  if (online && !confirm("公开发布文章及引用的媒体到 Tak1naa/blog？")) {
    busy = false;
    return;
  }
  status(online ? "正在提交到 GitHub…" : "正在保存…");
  $("#save").disabled = true;
  slug.disabled = true;
  const input = {
    slug: slug.value,
    meta: meta.value,
    text: text.value,
    revision,
  };
  try {
    const result = await api("save", input);
    revision = result.revision;
    slug.disabled = true;
    if (input.meta === meta.value) meta.value = result.meta;
    dirty = input.text !== text.value || meta.value !== result.meta;
    if (online) {
      if (!Array.from(select.options).some(o => o.value === input.slug))
        select.add(new Option(input.slug, input.slug));
      select.value = input.slug;
      status(dirty ? "已提交，另有新修改" : "已提交，等待 Pages 构建");
      return;
    }
    await list();
    select.value = input.slug;
    status(dirty ? "已保存，另有新修改" : "已保存到本地源码，尚未发布");
  } catch (e) {
    status(e.message, true);
  } finally {
    busy = false;
    $("#save").disabled = false;
    slug.disabled = !!revision;
  }
}
$("#save").onclick = save;
document.onkeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    save();
  }
};
async function upload(files) {
  if (!session || busy) return;
  busy = true;
  try {
    for (const file of files) {
      if (file.size > 64 * 1024 * 1024) throw Error("单个文件不能超过 64 MiB");
      status("正在导入媒体…");
      const { url, type } = await api("upload", file);
      text.setSelectionRange(text.selectionStart, text.selectionStart);
      insert(
        type === "image"
          ? "\n![](" + url + ")\n"
          : "\n<" + type + ' controls src="' + url + '"></' + type + ">\n",
      );
      status("媒体已暂存，保存文章后写入博客");
    }
  } catch (e) {
    status(e.message, true);
  } finally {
    busy = false;
    $("#file").value = "";
  }
}
$("#upload").onclick = () => $("#file").click();
$("#file").onchange = (e) => upload([...e.target.files]);
text.ondragover = (e) => e.preventDefault();
text.ondrop = (e) => {
  e.preventDefault();
  upload([...e.dataTransfer.files]);
};
text.onpaste = (e) => {
  if (e.clipboardData.files.length) {
    e.preventDefault();
    upload([...e.clipboardData.files]);
  }
};
window.onbeforeunload = (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
};
(async () => {
  if (ticket) {
    session = (await api("pair", {}, ticket)).session;
    ticket = "";
    sessionStorage.setItem("editor", session);
  }
  await list();
  $("#avatar").src = (await api("avatar")).url;
  let active;
  $("#close").onclick = () => parent.postMessage("writer-close", blog);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#close").click();
  });
  window.addEventListener("message", async (e) => {
    if (e.source !== parent || e.origin !== blog) return;
    if (e.data?.type === "writer-theme") {
      const theme = e.data.theme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      if (frame.contentDocument)
        frame.contentDocument.documentElement.dataset.theme = theme;
    }
    if (e.data?.type === "writer-open") {
      const requested = e.data.slug;
      if (requested === active && (dirty || requested === slug.value)) return;
      active = requested;
      try {
        await openPost(requested);
      } catch (err) {
        status(err.message, true);
      }
    }
  });
  parent.postMessage("writer-ready", blog);
  $("#save").disabled = false;
})().catch(() => {
  parent.postMessage("writer-locked", blog);
  status("请通过本机写作启动器进入", true);
});
