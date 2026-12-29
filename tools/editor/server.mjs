import { createRequire } from "node:module";
import { createServer } from "node:http";
import { randomUUID, createHash } from "node:crypto";
import { spawn } from "node:child_process";
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  mkdirSync,
  lstatSync,
  renameSync,
  realpathSync,
  existsSync,
  createReadStream,
  rmSync,
} from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import Hexo from "hexo";
import { parseDocument } from "yaml";

const root = fileURLToPath(new URL("../../", import.meta.url));
const ui = new Map([
  ["/", ["index.html", "text/html"]],
  ["/edit.js", ["edit.js", "text/javascript"]],
  ["/edit.css", ["edit.css", "text/css"]],
]);
const types = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  ogg: "audio/ogg",
  wav: "audio/wav",
};
const version = (text) => createHash("sha256").update(text).digest("hex");
const check = (ok, message, status = 400) => {
  if (!ok) throw Object.assign(new Error(message), { status });
};
function uploadType(data) {
  const tag = (n, size) => data.toString("latin1", n, n + size);
  if (tag(0, 3) === "\xff\xd8\xff") return "jpg";
  if (tag(0, 8) === "\x89PNG\r\n\x1a\n") return "png";
  if (["GIF87a", "GIF89a"].includes(tag(0, 6))) return "gif";
  if (tag(0, 4) === "RIFF" && tag(8, 4) === "WEBP") return "webp";
  if (tag(0, 4) === "RIFF" && tag(8, 4) === "WAVE") return "wav";
  if (tag(4, 4) === "ftyp" && /^(isom|iso2|mp4[12]|avc1|M4V )$/.test(tag(8, 4)))
    return "mp4";
  if (tag(0, 4) === "\x1a\x45\xdf\xa3" && tag(0, 80).includes("webm"))
    return "webm";
  if (tag(0, 4) === "OggS") return "ogg";
  if (
    tag(0, 3) === "ID3" ||
    (data[0] === 255 && [251, 243, 242].includes(data[1]))
  )
    return "mp3";
  check(false, "不支持这种媒体格式");
}
async function body(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    check(size <= limit, "文件过大", 413);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
const now = () => new Date().toISOString().slice(0, 19).replace("T", " ");
const slugPattern = /^[a-z0-9][a-z0-9_-]{0,119}$/;
function readPost(file) {
  check(lstatSync(file).isFile(), "仅支持普通文件");
  const text = readFileSync(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  check(match, "文章缺少 YAML 头");
  return {
    meta: match[1],
    text: text.slice(match[0].length).replace(/^\r?\n/, ""),
    revision: version(text),
  };
}

export async function startEditor(
  source = join(root, "source"),
  online = false,
) {
  const hexo = new Hexo(root, { silent: true });
  await hexo.init();
  const posts = join(source, "_posts"),
    media = join(source, "media");
  let blog = new URL("https://tak1naa.github.io/blog/");
  let site;
  if (!online) {
    const folder = join(root, "artifacts/pages/site");
    check(existsSync(join(folder, "blog/index.html")), "请先构建博客");
    const require = createRequire(import.meta.url);
    const serve = createRequire(require.resolve("hexo-server"))("serve-static")(
      folder,
    );
    site = createServer((req, res) => {
      if (req.headers.host !== blog.host) return res.writeHead(403).end();
      serve(req, res, () => res.writeHead(404).end());
    });
    await new Promise((done, reject) =>
      site.once("error", reject).listen(0, "127.0.0.1", done),
    );
    blog = new URL("http://127.0.0.1:" + site.address().port + "/blog/");
  }
  const ticket = randomUUID(),
    session = randomUUID(),
    previewPath = "/" + randomUUID();
  // A dropped photo stays in this session until a saved post references it.
  const pending = new Map();
  const deadline = Date.now() + 120000;
  let paired = false,
    origin;
  const server = createServer(async (req, res) => {
    const send = (value, status = 200) => {
      res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify(value));
    };
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.bjtu.top; media-src 'self'; connect-src 'self'; frame-src 'self' about:; frame-ancestors " +
        blog.origin +
        "; base-uri 'none'; form-action 'none'",
    );
    try {
      check("http://" + req.headers.host === origin, "无权访问", 403);
      const path = req.url;
      if (req.method === "GET" && ui.has(path)) {
        const [file, mime] = ui.get(path);
        res.setHeader("Content-Type", mime + "; charset=utf-8");
        const asset = readFileSync(new URL(file, import.meta.url), "utf8");
        return res.end(asset.replace("__BLOG_ORIGIN__", blog.origin));
      }
      if (
        paired &&
        req.method === "GET" &&
        path.startsWith(previewPath + "/") &&
        /^\/media\/[\w./-]+$/.test(path.slice(previewPath.length))
      ) {
        const relative = path.slice(previewPath.length);
        if (pending.has(relative)) {
          res.setHeader("Content-Type", types[relative.split(".").pop()]);
          return res.end(pending.get(relative));
        }
        const file = realpathSync(join(source, relative));
        const mime = types[path.split(".").pop()];
        check(
          file.startsWith(realpathSync(media) + sep) &&
            typeof mime === "string" &&
            lstatSync(file).isFile(),
          "无此媒体",
          404,
        );
        res.setHeader("Content-Type", mime);
        return createReadStream(file)
          .on("error", () => res.destroy())
          .pipe(res);
      }
      check(
        req.method === "POST" && req.headers.origin === origin,
        "无权访问",
        403,
      );
      const auth = req.headers.authorization;
      if (
        path === "/pair" &&
        Date.now() < deadline &&
        !paired &&
        auth === "Bearer " + ticket
      ) {
        paired = true;
        return send({ session });
      }
      check(
        paired && auth === "Bearer " + session,
        "请从本机启动器重新打开",
        403,
      );
      if (path === "/avatar")
        return send({ url: previewPath + "/media/profile/avatar.webp" });
      if (path === "/upload") {
        const bytes = await body(req, 64 * 1024 * 1024);
        const ext = uploadType(bytes),
          name = version(bytes) + "." + ext;
        const url = "/media/uploads/" + name;
        const used = [...pending.values()].reduce(
          (sum, chunk) => sum + chunk.length,
          0,
        );
        check(
          pending.has(url) || used + bytes.length <= 256 * 1024 * 1024,
          "暂存区已满，请先保存文章或重启编辑器",
          413,
        );
        pending.set(url, bytes);
        return send({ url, type: types[ext].split("/")[0] });
      }
      const input = JSON.parse((await body(req, 4 * 1024 * 1024)).toString());
      if (path === "/list") {
        const list = readdirSync(posts)
          .filter((f) => f.endsWith(".md") && slugPattern.test(f.slice(0, -3)))
          .map((f) => {
            const { meta } = readPost(join(posts, f)),
              doc = parseDocument(meta);
            return {
              slug: f.slice(0, -3),
              title: doc.get("title"),
              date: String(doc.get("date")),
            };
          });
        return send(list.sort((a, b) => b.date.localeCompare(a.date)));
      }
      if (path === "/preview") {
        check(typeof input.text === "string", "正文无效");
        const title = parseDocument(input.meta || "").get("title");
        return send({
          title: typeof title === "string" ? title : "",
          html: hexo.render
            .renderSync({ text: input.text, engine: "md" })
            .replace(/(["'(=])\/media\//g, "$1" + previewPath + "/media/"),
        });
      }
      check(
        typeof input.slug === "string" && slugPattern.test(input.slug),
        "链接名仅可使用小写字母、数字、横线或下划线",
      );
      const file = join(posts, input.slug + ".md");
      if (path === "/read") return send(readPost(file));
      check(path === "/save", "无此操作", 404);
      check(realpathSync(posts) === posts, "文章目录不能是软链接");
      const old = existsSync(file) ? readPost(file) : null;
      check(
        (old?.revision ?? null) === input.revision,
        "文件已有改动或同名文章，请保留草稿并重新打开",
        409,
      );
      check(
        typeof input.meta === "string" &&
          typeof input.text === "string" &&
          input.text.trim(),
        "请先填写正文",
      );
      const doc = parseDocument(input.meta);
      check(
        !doc.errors.length &&
          typeof doc.get("title") === "string" &&
          doc.get("title").trim(),
        "检查 YAML 和文章标题",
      );
      check(doc.get("abbrlink") === input.slug, "abbrlink 必须与文件名一致");
      check(
        typeof doc.get("date") === "string" &&
          Number.isFinite(Date.parse(doc.get("date"))),
        "请填写有效的文章日期",
      );
      doc.set("updated", now());
      const text =
        "---\n" +
        doc.toString({ lineWidth: 0 }) +
        "---\n\n" +
        input.text.trimEnd() +
        "\n";
      const referenced = [...pending.keys()].filter((url) =>
        text.includes(url),
      );
      for (const url of referenced) {
        const dir = join(media, "uploads");
        mkdirSync(dir, { recursive: true });
        check(realpathSync(dir) === dir, "媒体目录不能是软链接");
        const dest = join(source, url),
          bytes = pending.get(url);
        if (!existsSync(dest)) writeFileSync(dest, bytes, { flag: "wx" });
        else
          check(
            lstatSync(dest).isFile() && readFileSync(dest).equals(bytes),
            "媒体文件冲突",
          );
      }
      if (old) {
        const tmp = join(posts, "." + randomUUID() + ".tmp");
        try {
          writeFileSync(tmp, text, { flag: "wx" });
          renameSync(tmp, file);
        } finally {
          rmSync(tmp, { force: true });
        }
      } else writeFileSync(file, text, { flag: "wx" });
      for (const url of referenced) pending.delete(url);
      return send(readPost(file));
    } catch (error) {
      send(
        {
          error: error.status
            ? error.message
            : "无法完成操作，请检查文件和格式",
        },
        error.status || 400,
      );
    }
  });
  await new Promise((done, reject) =>
    server.once("error", reject).listen(0, "127.0.0.1", done),
  );
  origin = "http://127.0.0.1:" + server.address().port;
  server.on("close", () => site?.close());
  blog.hash = "write=" + server.address().port + "." + ticket;
  return { server, url: blog.href, origin };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const online = process.argv.includes("--online");
  if (
    !online &&
    (process.argv.includes("--build") ||
      !existsSync(join(root, "artifacts/pages/site/blog/index.html")))
  ) {
    const { execFileSync } = await import("node:child_process");
    execFileSync(process.execPath, ["tools/build-pages.mjs"], {
      cwd: root,
      stdio: "inherit",
    });
  }
  const { server, url } = await startEditor(undefined, online);
  console.log("博客写作模式已启动。关闭此终端或按 Ctrl+C 停止。");
  const browser = spawn("xdg-open", [url], { stdio: "ignore" });
  browser.on("error", () => {
    console.error("无法调用 xdg-open");
    server.close();
  });
  browser.on("exit", (code) => {
    if (code) {
      console.error("无法打开默认浏览器");
      server.close();
    }
  });
}
