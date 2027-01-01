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
gate.setAttribute("aria-labelledby","writer-title");
gate.innerHTML=`<form autocomplete="off" tabindex="-1" autofocus>
<button type="button" class="dismiss" aria-label="返回博客">×</button>
<img src="${root}media/profile/avatar.webp" alt="">
<h2 id="writer-title">Takina 的写作台</h2>
<p>仅限博主 @Tak1naa 进入</p>
<button type="button" id="github-login"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.7-2.8 5.7-5.5 6 .5.4.9 1.2.9 2.4v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>使用 GitHub 登录</button>
<p role="alert"></p>
<details><summary>使用细粒度令牌</summary>
<p>仅授权 Tak1naa/blog 的 Contents 读写权限。<a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">创建令牌 ↗</a></p>
<input type="password" required autocomplete="off" placeholder="GitHub 细粒度令牌" aria-label="GitHub 细粒度令牌">
<button type="submit">验证并进入</button></details></form>`;
document.documentElement.classList.add("login");
document.body.append(gate);
gate.showModal();
let poll;
const close=()=>{poll?.abort();parent.postMessage("writer-close",location.origin)};
gate.oncancel=e=>{e.preventDefault();close()};
gate.querySelector(".dismiss").onclick=close;
gate.onclick=e=>{if(e.target===gate)close()};
window.addEventListener("message", e=>{
  if(e.source===parent && e.origin===location.origin && e.data?.type==="writer-theme")
    document.documentElement.dataset.theme=e.data.theme;
});
parent.postMessage("writer-ready",location.origin);
const alert=gate.querySelector('[role=alert]');
const oauth=import.meta.env.VITE_WRITER_AUTH_URL;
async function authorize(signal){
  if(!oauth)throw Error("GitHub 授权服务尚未配置，请暂用下方令牌。");
  const popup=window.open("about:blank","_blank","popup,width=560,height=710");
  if(!popup)throw Error("请允许 GitHub 登录弹窗");
  popup.opener=null;
  const secret=crypto.randomUUID()+crypto.randomUUID().slice(0,20);
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(secret));
  const challenge=btoa(String.fromCharCode(...new Uint8Array(digest))).replaceAll("+","-").replaceAll("/","_").replace("=","");
  const start=popup.document.createElement("form");
  start.action=oauth+"start?challenge="+challenge;
  start.method="POST";
  popup.document.body.append(start);
  start.submit();
  alert.textContent="请在 GitHub 窗口完成授权";
  try {
    const deadline=Date.now()+180000;
    while(Date.now()<deadline){
      await new Promise(resolve=>setTimeout(resolve,1500));
      const result=await fetch(oauth+"result",{method:"POST",body:secret,credentials:"omit",redirect:"error",signal});
      if(result.status===200)return result.text();
      if(result.status!==202)throw Error("授权失败，请确认登录账号");
    }
    throw Error("授权超时，请重试");
  }finally{popup.close()}
}
async function login(useGitHub){
  const field=gate.querySelector("input"), button=gate.querySelector('[type=submit]');
  if(button.disabled)return;
  poll=new AbortController();
  button.disabled=$("github-login").disabled=true;
  alert.textContent="";
  try {
    token=useGitHub?await authorize(poll.signal):field.value.trim();
    field.value="";
    if ((!useGitHub && !/^github_pat_[a-zA-Z0-9_]*$/.test(token)) || (await github("/user")).id!==52879885 || !(await github(repo)).permissions?.push)
      throw Error("仅限博主使用有仓库写入权限的账号进入");
    posts=await files("main");
    $("save").textContent="发布";
    $("new").insertAdjacentHTML("afterend",'<a id="progress" href="https://github.com/Tak1naa/blog/actions/workflows/publish.yml" target="_blank" rel="noopener">构建 ↗</a><button id="logout">退出</button>');
    $("logout").onclick=()=>location.reload();
    window.onlineWriter=api;
    await import("./edit.js");
    gate.remove();
    document.documentElement.classList.remove("login");
  } catch(err) {
    token="";
    alert.textContent=poll.signal.aborted?"":err.message;
    button.disabled=$("github-login").disabled=false;
  }
}
$("github-login").onclick=()=>login(true);
gate.querySelector("form").onsubmit=e=>{e.preventDefault();login(false)};
