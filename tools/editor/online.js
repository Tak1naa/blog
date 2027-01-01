import { marked } from "marked";
import { parseDocument } from "yaml";

if (!["https://tak1naa.github.io", "https://tak1na.top"].includes(location.origin) && !["localhost", "127.0.0.1"].includes(location.hostname)) throw Error("非博客站点");
if (window === parent || top !== parent || parent.location.origin !== location.origin)
  throw Error("请从博客导航进入");
const $ = (id) => document.getElementById(id);
const root = new URL("../", location.href).pathname;
const repo = "/repos/Tak1naa/blog";
const pending = new Map();
let token = "", posts;
async function github(path, body, method = "POST") {
  const response = await fetch("https://api.github.com" + path, {
    headers: {Authorization: "Bearer " + token, Accept: "application/vnd.github+json"},
    redirect: "error", cache: "no-store",
    ...(body && {method, body: JSON.stringify(body)}),
  });
  if (!response.ok) {
    if ([409,422].includes(response.status)) throw Error("提交冲突，请先备份正文并重新载入");
    throw Error("GitHub " + response.status + "，请检查令牌、仓库权限和网络");
  }
  return response.json();
}
const files = ref => github(repo + "/contents/source/_posts?ref=" + ref);
function encode(bytes) {
  let binary = "";
  for (let i=0;i<bytes.length;i+=16384)
    binary += String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(binary);
}
function metadata(source) {
  const doc = parseDocument(source);
  if (doc.errors.length) throw Error(doc.errors[0].message);
  return doc.toJS({maxAliasCount: 20});
}
async function publish({slug,meta,text,revision}) {
  const data = metadata(meta);
  if (!/^[a-z0-9][a-z0-9_-]{0,119}$/.test(slug) || String(data?.abbrlink)!==slug)
    throw Error("请填写英文链接名，并保持 abbrlink 与其一致");
  if (typeof data.title!=="string" || !data.title.trim() || !Number.isFinite(Date.parse(data.date)) || !text.trim())
    throw Error("请检查标题、日期和正文");
  const head = await github(repo + "/commits/main");
  const current = await files(head.sha);
  if ((current.find(f=>f.name===slug+".md")?.sha ?? null)!==revision)
    throw Error("文章已更新或链接名重复，请备份修改并重新载入");
  const git = repo + "/git/";
  const blob = async bytes => (await github(git+"blobs",{content:encode(bytes),encoding:"base64"})).sha;
  const sha = await blob(new TextEncoder().encode("---\n"+meta.trimEnd()+"\n---\n"+text));
  const entry = (path,sha)=>({path:"source/"+path,mode:"100644",type:"blob",sha});
  const tree = [entry("_posts/"+slug+".md",sha)];
  const used = [];
  for (const [url,{file}] of pending) {
    if (!text.includes(url) && !meta.includes(url)) continue;
    tree.push(entry(url.slice(1),await blob(new Uint8Array(await file.arrayBuffer()))));
    used.push(url);
  }
  const next = await github(git+"trees",{base_tree:head.commit.tree.sha,tree});
  const commit = await github(git+"commits",{message:"Publish "+slug,tree:next.sha,parents:[head.sha]});
  await github(git+"refs/heads/main",{sha:commit.sha,force:false},"PATCH");
  for(const url of used) pending.delete(url);
  $("progress").textContent = "构建进度 ↗";
  $("progress").href = "https://github.com/Tak1naa/blog/actions/workflows/publish.yml?query=branch%3Amain";
  return {revision:sha,meta};
}
async function api(action,input) {
  switch(action) {
    case "avatar": return {url:root+"media/profile/avatar.webp"};
    case "list": return posts.filter(f=>f.name.endsWith(".md")).map(f=>{
      const slug=f.name.slice(0,-3);
      return {slug,title:slug};
    });
    case "read": {
      if (!/^[a-z0-9_-]+$/.test(input.slug)) throw Error("链接名无效");
      const file = await github(repo+"/contents/source/_posts/"+input.slug+".md?ref=main");
      const raw = new TextDecoder().decode(Uint8Array.from(atob(file.content), c=>c.charCodeAt(0)));
      const parts = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(raw);
      if (!parts) throw Error("无法识别文章头部");
      return {revision:file.sha,meta:parts[1],text:parts[2]};
    }
    case "upload": {
      const ext=input.name.split(".").pop().toLowerCase();
      const type={png:"image",jpg:"image",jpeg:"image",gif:"image",webp:"image",mp4:"video",webm:"video",wav:"audio",mp3:"audio",ogg:"audio"}[ext];
      if (!type || !input.type.startsWith(type+"/")) throw Error("不支持该媒体格式");
      const url=["","media","uploads",crypto.randomUUID()+"."+ext].join("/");
      pending.set(url,{file:input,preview:URL.createObjectURL(input)});
      return {type,url};
    }
    case "preview": {
      let html=marked.parse(input.text,{breaks:true,gfm:true});
      for(const [url,item] of pending) html=html.replaceAll(url,item.preview);
      html=html.replace(/(["'])\/media\//g,"$1"+root+"media/");
      return {html,title:metadata(input.meta)?.title};
    }
    case "save": return publish(input);
    default: throw Error("未知操作");
  }
}

const gate=document.createElement("dialog");
gate.innerHTML=`<form autocomplete="off">
<h2>Takina · 在线写作</h2>
<p>仅限 Tak1naa。请使用仅授权 <b>Tak1naa/blog</b> 的 GitHub 细粒度令牌，Contents 选择 Read and write。</p>
<a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">在 GitHub 创建令牌 ↗</a>
<input type="password" required autocomplete="off" placeholder="GitHub 细粒度令牌" aria-label="GitHub 细粒度令牌">
<p role="alert">仅在本页内存中使用。退出后需重新验证。</p>
<button type="button">返回博客</button> <button type="submit">验证并进入</button></form>`;
document.body.append(gate);
gate.showModal();
const close=()=>parent.postMessage("writer-close", location.origin);
gate.oncancel=e=>{e.preventDefault();close()};
gate.querySelector("button").onclick=close;
window.addEventListener("message", e=>{
  if(e.source===parent && e.origin===location.origin && e.data?.type==="writer-theme")
    document.documentElement.dataset.theme=e.data.theme;
});
parent.postMessage("writer-ready",location.origin);
$("status").textContent="等待验证";
gate.querySelector("form").onsubmit=async e=>{
  e.preventDefault();
  const field=gate.querySelector("input"), button=gate.querySelector('[type=submit]');
  token=field.value.trim();
  field.value="";
  button.disabled=true;
  try {
    if (!/^github_pat_[a-zA-Z0-9_]*$/.test(token) || (await github("/user")).id!==52879885 || !(await github(repo)).permissions?.push)
      throw Error("仅限博主使用 GitHub 细粒度令牌进入");
    posts=await files("main");
    $("save").textContent="发布";
    $("new").insertAdjacentHTML("afterend",'<a id="progress" href="https://github.com/Tak1naa/blog/actions/workflows/publish.yml" target="_blank" rel="noopener">构建 ↗</a><button id="logout">退出</button>');
    $("logout").onclick=()=>location.reload();
    window.onlineWriter=api;
    await import("./edit.js");
    gate.remove();
  } catch(err) {
    token="";
    gate.querySelector('[role=alert]').textContent=err.message;
    button.disabled=false;
  }
};
