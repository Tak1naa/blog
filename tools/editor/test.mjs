import { startEditor } from "./server.mjs";
import { chromium } from "@playwright/test";
import {
  existsSync,
  mkdtempSync,
  cpSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const tmp = mkdtempSync(join(tmpdir(), "takina-editor-"));
cpSync("source/_posts", join(tmp, "_posts"), { recursive: true });
cpSync("source/media/profile", join(tmp, "media/profile"), { recursive: true });
const { server, url, origin } = await startEditor(tmp);
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.BROWSER_EXECUTABLE,
  });
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1366, height: 900 },
  });
  page.on("pageerror", (e) => console.error(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 120));
  });
  page.setDefaultTimeout(10000);
  assert.equal(
    (
      await fetch(origin + "/save", {
        method: "POST",
        headers: { Origin: origin },
      })
    ).status,
    403,
  );
  await page.route("https://**/*", (route) => route.abort());
  const home = new URL(url);
  await page.goto(home.origin + "/blog/");
  await page.waitForSelector(".ff-nav-theme");
  await page.locator(".ff-write-button").click();
  const guest = page.frameLocator(".ff-writer");
  await guest.locator("summary").click();
  await guest.locator("dialog input").fill("invalid");
  await guest.locator("dialog button[type=submit]").click();
  await guest.getByText(/仅限博主使用/).waitFor();
  assert.equal(await guest.locator("#save").isDisabled(), true);
  await guest.getByRole("button", { name: "返回博客" }).click();
  await page.locator(".ff-writer").waitFor({ state: "hidden" });
  home.pathname = "/blog/posts/bjtu-mcp/";
  await page.goto(home.href, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "编辑本文" }).click();
  const p = page.frames().find((f) => f.url().startsWith(origin + "/"));
  assert(p);
  await p.waitForSelector("#save:enabled");
  await p.waitForFunction(
    () => document.querySelector("#slug").value === "bjtu-mcp",
  );
  const frame = p.frameLocator("iframe");
  await frame.locator("h2").first().waitFor();
  const theme = page.locator("[data-nav-action=theme]");
  const initial = await page.locator("html").getAttribute("data-theme");
  await theme.click();
  const next = initial === "dark" ? "light" : "dark";
  await p.waitForSelector("html[data-theme=" + next + "]");
  await frame.locator("html[data-theme=" + next + "]").waitFor();
  if (process.env.SCREENSHOTS)
    await page.screenshot({ path: "artifacts/editor/alternate.png" });
  await theme.click();
  await p.waitForSelector("html[data-theme=" + initial + "]");
  if (process.env.SCREENSHOTS) {
    mkdirSync("artifacts/editor", { recursive: true });
    await page.screenshot({ path: "artifacts/editor/desktop.png" });
    await page.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({ path: "artifacts/editor/mobile.png" });
  }
  await p.click("#close");
  await page.goto(home.origin + "/blog/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "写文章" }).click();
  const editor = page.frames().find((f) => f.url().startsWith(origin + "/"));
  assert(editor);
  await editor.waitForSelector("#meta:visible");
  await editor.selectOption("#posts", "speedtest-architecture");
  const preview = editor.frameLocator("iframe");
  await preview.getByText("实现与隐私", { exact: true }).waitFor();
  await editor.click("#new");
  await editor.fill("#slug", "demo");
  await editor.fill(
    "#meta",
    (await editor.inputValue("#meta")).replace("未命名文章", "测试小记"),
  );
  await editor.click("#metadata");
  await editor.fill(
    "#text",
    '## 标题\n\n**粗体**\n\n<style>.note{color:rgb(41, 143, 123)}</style>\n\n<div class="note">CSS</div>\n\n<script>parent.document.body.remove()</script>\n',
  );
  await preview.locator(".note").waitFor();
  assert.equal(
    await preview.locator(".note").evaluate((n) => getComputedStyle(n).color),
    "rgb(41, 143, 123)",
  );
  assert.equal(await preview.locator("strong").innerText(), "粗体");
  await editor.setInputFiles("#file", "source/media/profile/avatar.webp");
  await preview.locator("img").waitFor();
  assert(
    await preview.locator("img").evaluate(async (i) => {
      await i.decode();
      return i.naturalWidth > 0;
    }),
  );
  assert(!existsSync(join(tmp, "media/uploads")));
  await editor.click("#save");
  await editor.getByText("已保存到本地源码", { exact: false }).waitFor();
  const file = join(tmp, "_posts/demo.md");
  const text = readFileSync(file, "utf8");
  assert(existsSync(join(tmp, text.match(/\/media\/uploads\/[^)]+/)[0])));
  assert.match(text, /\/media\/uploads\//);
  await editor.selectOption("#posts", "bjtu-mcp");
  await editor.waitForFunction(() =>
    document.querySelector("#text").value.includes("Let GPT"),
  );
  await editor.selectOption("#posts", "demo");
  await editor.waitForFunction(() =>
    document.querySelector("#text").value.includes("粗体"),
  );
  await editor.fill("#text", "新的正文");
  await page.keyboard.press("Control+s");
  await editor.getByText("已保存到本地源码", { exact: false }).waitFor();
  assert.match(readFileSync(file, "utf8"), /新的正文/);
  writeFileSync(file, text);
  await editor.fill("#text", "并发编辑");
  await editor.click("#save");
  await editor.getByText("文件已有改动", { exact: false }).waitFor();
  assert.equal(readFileSync(file, "utf8"), text);
  await editor.click("#close");
  await page.locator(".ff-writer").waitFor({ state: "hidden" });
  console.log("Editor smoke passed");
} finally {
  await browser?.close();
  server.close();
  rmSync(tmp, { recursive: true, force: true });
}
