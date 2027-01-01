import { createServer } from "node:http";
import { randomBytes, createHash } from "node:crypto";

const base = "/blog/api/writer/";
const callback = "https://tak1na.top" + base + "callback";
const origins = ["https://tak1naa.github.io", "https://tak1na.top"];
const random = () => randomBytes(32).toString("base64url");
const hash = value => createHash("sha256").update(value).digest("base64url");

export function authServer({client_id, client_secret}, request = fetch) {
  if (!client_id || !client_secret) throw Error("Missing GitHub App credentials");
  const sessions = new Map();
  return createServer(async (req,res)=>{
    res.setHeader("Cache-Control","no-store");
    res.setHeader("Referrer-Policy","no-referrer");
    res.setHeader("Content-Type","text/plain; charset=utf-8");
    res.setHeader("Content-Security-Policy","default-src 'none'; frame-ancestors 'none'");
    const send=(code,msg="")=>{res.writeHead(code);res.end(msg)};
    const url=new URL(req.url,callback);
    const q=url.searchParams;
    if(req.method==="POST" && url.pathname===base+"start"){
      if(!origins.includes(req.headers.origin))return send(403);
      const key=q.get("challenge");
      if(!/^[\w-]{43}$/.test(key||"") || sessions.has(key))return send(400);
      if(sessions.size>=256)return send(429);
      const state=random(), verifier=random();
      sessions.set(key,{state,verifier});
      setTimeout(()=>sessions.delete(key),180000).unref();
      res.setHeader("Set-Cookie","__Host-writer="+key+"; Path=/; Max-Age=180; Secure; HttpOnly; SameSite=Lax");
      res.setHeader("Location","https://github.com/login/oauth/authorize?"+new URLSearchParams({
        client_id,state,redirect_uri:callback,code_challenge:hash(verifier),code_challenge_method:"S256",allow_signup:"false"
      }));
      return send(302);
    }
    if(req.method==="POST" && url.pathname===base+"result"){
      if(!origins.includes(req.headers.origin))return send(403);
      res.setHeader("Access-Control-Allow-Origin",req.headers.origin);
      res.setHeader("Vary","Origin");
      let secret="";
      for await(const chunk of req){secret+=chunk;if(secret.length>64)return send(400)}
      const key=hash(secret), session=sessions.get(key);
      if(!session || session.state)return send(202);
      sessions.delete(key);
      return session.token ? send(200,session.token) : send(403);
    }
    if(req.method!=="GET" || url.pathname!==base+"callback")return send(404);
    const key=req.headers.cookie?.match(/(?:^|; )__Host-writer=([\w-]{43})(?:;|$)/)?.[1];
    const session=sessions.get(key);
    if(!session?.state || q.get("state")!==session.state)return send(403);
    const {verifier}=session;
    sessions.set(key,{state:"pending-"+random()});
    res.setHeader("Set-Cookie","__Host-writer=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax");
    try {
      const code=q.get("code");
      if(!code)throw Error();
      const result=await request("https://github.com/login/oauth/access_token",{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(10000),
        headers:{Accept:"application/json"},body:new URLSearchParams({client_id,client_secret,code,redirect_uri:callback,code_verifier:verifier})
      });
      const {access_token}=await result.json();
      if(!result.ok || !access_token)throw Error();
      const user=await request("https://api.github.com/user",{redirect:"error",signal:AbortSignal.timeout(10000),headers:{Authorization:"Bearer "+access_token}});
      if(!user.ok || (await user.json()).id!==52879885 || !sessions.has(key))throw Error();
      sessions.set(key,{token:access_token});
      return send(200,"已验证 Takina，请返回博客继续写作。");
    }catch{
      if(sessions.has(key))sessions.set(key,{});
      return send(403,"授权未完成，请返回博客重试。");
    }
  });
}
