import test from "node:test";
import assert from "node:assert/strict";
import {createHash,randomUUID} from "node:crypto";
import {authServer} from "./server.mjs";
test("owner-only authorization, origin, state and single-use result",async t=>{
  let id=52879885;
  const server=authServer({client_id:"test",client_secret:"fixture"},async url=>
    Response.json(url.endsWith("/user")?{id}:{access_token:"fixture"}));
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  t.after(()=>server.close());
  const base="http://127.0.0.1:"+server.address().port+"/blog/api/writer/";
  const origin="https://tak1naa.github.io";
  for(id of [52879885,123]){
    const body=randomUUID();
    const start=base+"start?challenge="+createHash("sha256").update(body).digest("base64url");
    const post={method:"POST",redirect:"manual",headers:{origin}};
    assert.equal((await fetch(start,{...post,headers:{origin:"https://example.org"}})).status,403);
    const response=await fetch(start,post);
    assert.equal(response.status,302);
    const state=new URL(response.headers.get("location")).searchParams.get("state");
    const headers={cookie:response.headers.get("set-cookie").split(";")[0]};
    const callback=base+"callback?code=test&state=";
    assert.equal((await fetch(callback+"wrong",{headers})).status,403);
    const expected=id===52879885?200:403;
    assert.equal((await fetch(callback+state,{headers})).status,expected);
    assert.equal((await fetch(callback+state,{headers})).status,403);
    const result=()=>fetch(base+"result",{...post,body});
    assert.equal((await result()).status,expected);
    assert.equal((await result()).status,202);
  }
});
