import { i as et, g as q, o as Z, C as X, c as W, t as it } from "./app-DF468I_C.js";
let L;
function st() {
  return L || (L = new Promise((h, t) => {
    const i = document.createElement("script");
    i.src = "/blog/vendor/cubism/live2dcubismcore.js", i.async = !0;
    const s = window.setTimeout(() => e(), 1e4), e = () => {
      window.clearTimeout(s), i.remove(), t(new Error("Cubism Core failed to load"));
    };
    i.onerror = e, i.onload = () => {
      window.clearTimeout(s), h();
    }, document.head.append(i);
  }).catch((h) => {
    throw L = void 0, h;
  }), L);
}
function ot(h) {
  try {
    const t = h._state?.l2d6Model?._subdelegates?.[0]?.getLive2DManager()._models?.[0]?.getModel();
    if (!t) return;
    const i = t.getOverrideMultiplyAndScreenColor(), s = [];
    for (let e = 0; e < t.getDrawableCount(); e += 1)
      if (/Hair/.test(t.getDrawableId(e).getString())) {
        i.setDrawableScreenColorEnabled(e, !0);
        const a = t.getDrawableVertexUvs(e);
        let n = 1, o = 0;
        for (let l = 0; l < a.length; l += 2)
          n = Math.min(n, a[l]), o = Math.max(o, a[l]);
        s.push({ index: e, min: n, max: o });
      }
    return (e) => {
      const a = Math.max(0.08, Math.min(0.9, e));
      for (const { index: n, min: o, max: l } of s)
        i.setDrawableScreenColorByRGBA(n, 4e-3, 4e-3, 4e-3, Math.min(0.98, o + (l - o) * a));
    };
  } catch {
    return;
  }
}
class nt {
  angles = [0, 0, 0, 0];
  velocities = [0, 0, 0, 0];
  step(t, i) {
    const s = Math.max(0, Math.min(2, i));
    for (let e = 0; e < 4; e++) {
      const a = e < 2 ? 24 : 12;
      this.velocities[e] = (this.velocities[e] + (t[e] - this.angles[e]) * 0.065 * s) * Math.pow(0.83, s), this.angles[e] = Math.max(-a, Math.min(a, this.angles[e] + this.velocities[e] * s));
    }
    return this.angles;
  }
  reset() {
    this.angles.fill(0), this.velocities.fill(0);
  }
  get moving() {
    return this.angles.some((t, i) => Math.abs(t) + Math.abs(this.velocities[i]) > 0.05);
  }
}
const F = (h) => Math.max(0, Math.min(1, h));
function at(h) {
  const t = h._state?.l2d6Model?._subdelegates?.[0]?.getLive2DManager()._models?.[0];
  if (!t || typeof t.doDraw != "function") return;
  const i = t.getModel();
  let s = -1;
  for (let c = 0; c < i.getDrawableCount(); c++) if (/^ArtMeshTopwear/.test(i.getDrawableId(c).getString())) {
    s = c;
    break;
  }
  if (s < 0) return;
  const e = new Float32Array(i.getDrawableVertices(s));
  if (e.length < 8) return;
  let a = 1 / 0, n = -1 / 0, o = 1 / 0, l = -1 / 0;
  for (let c = 0; c < e.length; c += 2)
    a = Math.min(a, e[c]), n = Math.max(n, e[c]), o = Math.min(o, e[c + 1]), l = Math.max(l, e[c + 1]);
  const r = n - a, u = l - o;
  if (r <= 0 || u <= 0) return;
  const f = t.doDraw, w = new Float32Array(e.length), g = [];
  for (let c = 0; c < i.getDrawableCount(); c++)
    /^ArtMeshMouthOpen/.test(i.getDrawableId(c).getString()) && g.push({ index: c, saved: new Float32Array(i.getDrawableVertices(c).length) });
  let v = [0, 0, 0, 0], A = 0;
  const D = function() {
    const c = i.getDrawableVertices(s);
    w.set(c);
    for (let d = 0; d < c.length; d += 2) {
      const y = (e[d] - a) / r, x = (l - e[d + 1]) / u;
      let T, k, _, O;
      x > 0.64 ? (T = y < 0.5 ? 2 : 3, _ = y < 0.5 ? 0.38 : 0.62, O = 0.64, k = F((x - 0.64) / 0.14)) : (T = y < 0.5 ? 0 : 1, _ = y < 0.5 ? 0.27 : 0.73, O = 0.07, k = F((Math.abs(y - 0.5) - 0.17) / 0.15) * F(x / 0.12) * F((0.57 - x) / 0.08));
      const E = v[T] * k * Math.PI / 180;
      if (!E) continue;
      const V = a + _ * r, U = l - O * u, Y = w[d] - V, j = w[d + 1] - U;
      c[d] = V + Y * Math.cos(E) - j * Math.sin(E), c[d + 1] = U + Y * Math.sin(E) + j * Math.cos(E);
    }
    let M = 1 / 0, C = -1 / 0, S = 1 / 0, I = -1 / 0;
    for (const d of g) {
      d.saved.set(i.getDrawableVertices(d.index));
      for (let y = 0; y < d.saved.length; y += 2)
        M = Math.min(M, d.saved[y]), C = Math.max(C, d.saved[y]), S = Math.min(S, d.saved[y + 1]), I = Math.max(I, d.saved[y + 1]);
    }
    for (const d of g) {
      const y = i.getDrawableVertices(d.index), x = (M + C) / 2, T = (S + I) / 2;
      for (let k = 0; k < y.length; k += 2)
        y[k] = x + (d.saved[k] - x) * (1 + 1.1 * A), y[k + 1] = T + (d.saved[k + 1] - T) * (1 + 0.8 * A);
    }
    try {
      f.call(this);
    } finally {
      c.set(w);
      for (const d of g) i.getDrawableVertices(d.index).set(d.saved);
    }
  };
  return t.doDraw = D, { pose: (c, M = 0) => {
    v = [...c], A = F(M);
  }, destroy: () => {
    t.doDraw === D && (t.doDraw = f);
  } };
}
const rt = {
  actions: ["泷奈的动作", "Takina's actions"],
  stretch: ["伸懒腰", "Stretch"],
  think: ["认真思考", "Think"],
  look: ["左右张望", "Look around"],
  wink: ["眨眨眼", "Wink"],
  doze: ["打瞌睡", "Doze"],
  happy: ["开心晃动", "Happy sway"],
  wave: ["招手", "Wave"],
  surprised: ["小小惊讶", "Surprised"],
  pout: ["有点不满", "Pout"],
  speaking: ["说句话", "Say hello"],
  sleep: ["休息一下", "Rest"],
  wake: ["叫醒泷奈", "Wake up"],
  home: ["回到 Dock", "Return to Dock"],
  random: ["随机小动作", "Random actions"],
  autoReturn: ["松手后自动归位", "Return after release"],
  roam: ["短距离漫游", "Short strolls"],
  tools: ["天气与本地待办", "Weather & local tasks"],
  close: ["关闭", "Close"],
  greeting: ["我在这里。右键可以点播动作。", "I'm here. Right-click to choose an action."],
  hello: ["稍微休息一下，再继续吧。", "Take a little break before carrying on."],
  resting: ["休息一会儿，点击就能叫醒我。", "Resting. Click to wake me up."],
  awake: ["醒啦，继续陪着你。", "Awake and ready to keep you company."],
  fallback: ["这段动作暂不可用，先用表情回应你。", "That clip is unavailable. Here's an expression instead."],
  city: ["城市", "City"],
  search: ["查询天气", "Find weather"],
  weather: ["天气", "Weather"],
  weatherPrivacy: ["查询时将城市发送至 Open-Meteo；不自动定位。", "City searches go to Open-Meteo. No automatic location access."],
  loading: ["正在查询…", "Loading…"],
  chooseCity: ["请选择城市", "Choose a city"],
  noCity: ["没有找到城市，请补充省份或国家。", "No cities found. Try adding a region or country."],
  weatherError: ["天气查询失败，请稍后重试。", "Weather unavailable. Please try again."],
  conditions: ["{city}：{weather}，{temperature}°C", "{city}: {weather}, {temperature}°C"],
  weatherDetails: ["体感 {feels}°C · 湿度 {humidity}% · 风速 {wind} km/h", "Feels like {feels}°C · Humidity {humidity}% · Wind {wind} km/h"],
  updated: ["当地数据时间：{time}", "Local observation time: {time}"],
  clear: ["晴", "Clear"],
  cloudy: ["多云", "Cloudy"],
  fog: ["雾", "Fog"],
  rain: ["雨", "Rain"],
  snow: ["雪", "Snow"],
  storm: ["雷雨", "Thunderstorm"],
  unknownWeather: ["天气数据", "Weather"],
  tasks: ["本地待办", "Local tasks"],
  taskTitle: ["待办内容", "Task"],
  due: ["到期时间（可选）", "Due date (optional)"],
  add: ["添加", "Add"],
  save: ["保存修改", "Save changes"],
  cancel: ["取消编辑", "Cancel editing"],
  empty: ["还没有待办。", "No tasks yet."],
  edit: ["编辑", "Edit"],
  remove: ["删除", "Delete"],
  complete: ["标为完成", "Mark complete"],
  reopen: ["恢复待办", "Mark incomplete"],
  localOnly: ["仅保存到当前浏览器；网页打开时提供气泡提醒。", "Saved in this browser only. Reminders appear while this page is open."],
  storageError: ["浏览器无法保存；本次操作仅在当前页面有效。", "Storage unavailable. Changes will last only on this page."],
  taskLimit: ["最多保存 50 条待办，请先清理已完成项目。", "Up to 50 tasks. Remove completed tasks first."],
  dueReminder: ["有 {count} 项待办已到期，记得看看。", "{count} tasks are due. Take a look when you're ready."],
  taskDone: ["完成一项，做得不错。", "One task done. Nice work."],
  dragHint: ["拖动移动，点击互动；右键或 Shift+F10 打开动作菜单。", "Drag to move, click to interact; right-click or Shift+F10 for actions."]
};
function p(h, t) {
  return et(rt[h][q().startsWith("zh") ? 0 : 1], t);
}
const Q = "takina-companion:v1";
function B(h) {
  const t = { schema: 1, autoReturn: !0, random: !0, roam: !1, city: "", tasks: [] };
  if (!h || typeof h != "object" || !("schema" in h) || h.schema !== 1) return t;
  const i = h;
  for (const s of ["autoReturn", "random", "roam"]) typeof i[s] == "boolean" && (t[s] = i[s]);
  if (typeof i.city == "string" && (t.city = i.city.slice(0, 80)), Array.isArray(i.tasks)) {
    const s = /* @__PURE__ */ new Set();
    for (const e of i.tasks)
      if (!(!e || typeof e.id != "string" || !e.id || e.id.length > 100 || s.has(e.id) || typeof e.title != "string" || !e.title.trim()) && (s.add(e.id), t.tasks.push({
        id: e.id,
        title: e.title.trim().slice(0, 200),
        done: e.done === !0,
        reminded: e.reminded === !0,
        ...typeof e.dueAt == "string" && Number.isFinite(Date.parse(e.dueAt)) ? { dueAt: new Date(e.dueAt).toISOString() } : {}
      }), t.tasks.length === 50))
        break;
  }
  return t;
}
function ht() {
  try {
    return B(JSON.parse(localStorage.getItem(Q) ?? "null"));
  } catch {
    return B(null);
  }
}
function tt(h) {
  try {
    return localStorage.setItem(Q, JSON.stringify(h)), !0;
  } catch {
    return !1;
  }
}
function lt(h, t) {
  const i = h.filter((u) => t - u.time <= 120), s = i[0], e = i.at(-1);
  if (!s || !e || t - e.time > 65 || e.time - s.time < 12) return { x: 0, y: 0 };
  const a = (e.time - s.time) / 1e3, n = (e.x - s.x) / a, o = (e.y - s.y) / a, l = Math.hypot(n, o), r = l ? Math.min(1, 1400 / l) : 0;
  return { x: n * r, y: o * r };
}
function $(h, t, i, s) {
  const e = { ...h }, a = Math.max(0, Math.min(0.05, t)), n = Math.max(1, Math.ceil(Math.hypot(e.vx, e.vy) * a / 8));
  let o = !1;
  const l = Math.max(0, i.viewportWidth - i.width), r = Math.max(0, i.viewportHeight - i.height);
  for (let f = 0; f < n; f++) {
    const w = e.x, g = e.y, v = a / n;
    if (e.vx *= Math.exp(-2.8 * v), e.vy *= Math.exp(-2.8 * v), e.x += e.vx * v, e.y += e.vy * v, (e.x < 0 || e.x > l) && (e.x = Math.max(0, Math.min(l, e.x)), e.vx *= -0.42, o = !0), (e.y < 0 || e.y > r) && (e.y = Math.max(0, Math.min(r, e.y)), e.vy *= -0.42, o = !0), s && e.x + i.width > s.left && e.x < s.right && e.y + i.height > s.top && e.y < s.bottom) {
      if (g + i.height <= s.top)
        e.y = s.top - i.height, e.vy = -Math.abs(e.vy) * 0.36;
      else if (g >= s.bottom)
        e.y = s.bottom, e.vy = Math.abs(e.vy) * 0.36;
      else if (w + i.width <= s.left)
        e.x = s.left - i.width, e.vx = -Math.abs(e.vx) * 0.36;
      else if (w >= s.right)
        e.x = s.right, e.vx = Math.abs(e.vx) * 0.36;
      else continue;
      e.x = Math.max(0, Math.min(l, e.x)), e.y = Math.max(0, Math.min(r, e.y)), o = !0;
    }
  }
  const u = Math.hypot(e.vx, e.vy) < 12;
  return u && (e.vx = e.vy = 0), { state: e, hit: o, resting: u };
}
function dt(h, t = 0.16) {
  const i = h >= 0 && h < 0.8 ? t * Math.exp(-7 * h) * Math.cos(h * 23) : 0, s = Math.max(0.78, Math.min(1.18, 1 - i));
  return { x: 1 / Math.sqrt(s), y: s };
}
const m = (h, t = "") => {
  const i = document.createElement(h);
  return i.className = t, i;
};
function b(h, t) {
  t.dataset.copy = h, t.textContent = p(h);
}
function P(h, t) {
  const i = m("button");
  return i.type = "button", b(h, i), i.addEventListener("click", t), i;
}
function H(h, t) {
  const i = m("label"), s = m("span");
  return b(h, s), i.append(s, t), i;
}
function ct(h) {
  return h === 0 ? "clear" : h <= 3 ? "cloudy" : [45, 48].includes(h) ? "fog" : h >= 95 ? "storm" : [71, 73, 75, 77, 85, 86].includes(h) ? "snow" : h >= 51 && h <= 82 ? "rain" : "unknownWeather";
}
class ut {
  constructor(t, i) {
    this.state = t, this.hooks = i, this.root.hidden = !0, this.root.setAttribute("role", "dialog"), this.root.setAttribute("aria-labelledby", "ff-companion-tools-title");
    const s = m("h2");
    s.id = "ff-companion-tools-title", b("tools", s);
    const e = P("close", () => this.close());
    e.className = "ff-companion-tools-close";
    const a = m("h3");
    b("weather", a);
    const n = m("form", "ff-companion-form");
    this.city.type = "search", this.city.minLength = 2, this.city.maxLength = 80, this.city.required = !0, this.city.value = t.city;
    const o = m("button");
    o.type = "submit", b("search", o);
    const l = m("p", "ff-companion-help");
    b("weatherPrivacy", l);
    const r = m("a");
    r.href = "https://open-meteo.com/", r.target = "_blank", r.rel = "noopener noreferrer", r.textContent = "Open-Meteo · CC BY 4.0", this.weatherResult.setAttribute("aria-live", "polite"), n.append(H("city", this.city), o), n.addEventListener("submit", (g) => {
      g.preventDefault(), this.search();
    });
    const u = m("h3");
    b("tasks", u);
    const f = m("form", "ff-companion-form");
    this.title.required = !0, this.title.maxLength = 200, this.due.type = "datetime-local", this.submit.type = "submit", b("add", this.submit), this.cancel.hidden = !0, f.append(H("taskTitle", this.title), H("due", this.due), this.submit, this.cancel), f.addEventListener("submit", (g) => {
      g.preventDefault(), this.saveTask();
    });
    const w = m("p", "ff-companion-help");
    b("localOnly", w), this.status.setAttribute("role", "status"), this.root.append(s, e, a, n, l, this.weatherResult, r, u, f, this.tasks, w, this.status), this.root.addEventListener("keydown", (g) => {
      g.key === "Escape" && (g.stopPropagation(), this.close());
    }), document.body.append(this.root), this.renderTasks(), this.unsubscribe = Z(() => {
      for (const g of this.root.querySelectorAll("[data-copy]")) g.textContent = p(g.dataset.copy);
      this.renderTasks();
    }), this.interval = window.setInterval(() => this.remind(), 3e4);
  }
  root = m("section", "ff-companion-tools");
  status = m("p", "ff-companion-status");
  weatherResult = m("div", "ff-companion-weather-result");
  tasks = m("ul", "ff-companion-tasks");
  city = m("input");
  title = m("input");
  due = m("input");
  submit = m("button");
  cancel = P("cancel", () => this.resetForm());
  interval;
  unsubscribe;
  pending;
  generation = 0;
  editing;
  destroyed = !1;
  get isOpen() {
    return !this.root.hidden;
  }
  open() {
    this.root.hidden = !1, this.city.focus();
  }
  close() {
    this.pending && (this.weatherResult.textContent = ""), this.root.hidden = !0, this.pending?.abort(), this.generation++, this.hooks.focusTarget.focus({ preventScroll: !0 }), this.hooks.closed();
  }
  destroy() {
    this.destroyed = !0, this.generation++, this.pending?.abort(), window.clearInterval(this.interval), this.unsubscribe(), this.root.remove();
  }
  remind() {
    if (document.hidden || this.hooks.quiet()) return;
    const t = this.state.tasks.filter((i) => !i.done && !i.reminded && i.dueAt && Date.parse(i.dueAt) <= Date.now());
    t.length && (this.hooks.say(p("dueReminder", { count: t.length })), t.forEach((i) => {
      i.reminded = !0;
    }), this.persist());
  }
  persist() {
    tt(this.state) || (this.status.textContent = p("storageError"));
  }
  resetForm() {
    this.editing = void 0, this.title.value = "", this.due.value = "", this.cancel.hidden = !0, b("add", this.submit);
  }
  saveTask() {
    const t = this.title.value.trim();
    if (!t) return;
    const i = this.due.value ? new Date(this.due.value).toISOString() : void 0, s = this.state.tasks.find((e) => e.id === this.editing);
    if (s) Object.assign(s, { title: t, dueAt: i, reminded: !1 });
    else {
      if (this.state.tasks.length >= 50) {
        this.status.textContent = p("taskLimit");
        return;
      }
      this.state.tasks.push({ id: crypto.randomUUID(), title: t, dueAt: i, done: !1, reminded: !1 });
    }
    this.status.textContent = "", this.persist(), this.resetForm(), this.renderTasks(), this.title.focus();
  }
  renderTasks() {
    if (this.tasks.replaceChildren(), !this.state.tasks.length) {
      const t = m("li");
      t.textContent = p("empty"), this.tasks.append(t);
      return;
    }
    for (const t of this.state.tasks) {
      const i = m("li");
      i.classList.toggle("is-done", t.done);
      const s = m("input");
      s.type = "checkbox", s.checked = t.done, s.setAttribute("aria-label", `${p(t.done ? "reopen" : "complete")}: ${t.title}`), s.addEventListener("change", () => {
        t.done = s.checked, t.done ? this.hooks.completed() : t.reminded = !1, this.persist(), this.renderTasks();
      });
      const e = m("span", "ff-companion-task-text"), a = m("span");
      if (a.textContent = t.title, e.append(a), t.dueAt) {
        const l = m("time");
        l.dateTime = t.dueAt, l.textContent = new Date(t.dueAt).toLocaleString(q()), e.append(l);
      }
      const n = P("edit", () => {
        if (this.editing = t.id, this.title.value = t.title, t.dueAt) {
          const l = new Date(t.dueAt);
          this.due.value = new Date(l.getTime() - l.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
        } else this.due.value = "";
        b("save", this.submit), this.cancel.hidden = !1, this.title.focus();
      }), o = P("remove", () => {
        this.state.tasks = this.state.tasks.filter((l) => l.id !== t.id), this.editing === t.id && this.resetForm(), this.persist(), this.renderTasks();
      });
      i.append(s, e, n, o), this.tasks.append(i);
    }
  }
  async request(t, i) {
    const s = await fetch(t, { signal: i, credentials: "omit", referrerPolicy: "no-referrer" });
    if (!s.ok) throw new Error(`Weather HTTP ${s.status}`);
    return s.json();
  }
  async search() {
    const t = this.city.value.trim();
    if (t.length < 2) return;
    this.state.city = t, this.persist(), this.weatherResult.textContent = p("loading"), this.pending?.abort();
    const i = new AbortController();
    this.pending = i;
    const s = ++this.generation, e = window.setTimeout(() => i.abort(), 8e3);
    try {
      const a = new URL("https://geocoding-api.open-meteo.com/v1/search");
      a.search = new URLSearchParams({ name: t, count: "5", language: q().startsWith("zh") ? "zh" : "en", format: "json" }).toString();
      const n = await this.request(a, i.signal);
      if (s !== this.generation || this.destroyed) return;
      const o = Array.isArray(n.results) ? n.results.filter((r) => typeof r.name == "string" && Number.isFinite(r.latitude) && Math.abs(r.latitude) <= 90 && Number.isFinite(r.longitude) && Math.abs(r.longitude) <= 180) : [];
      if (this.weatherResult.replaceChildren(), !o.length) {
        this.weatherResult.textContent = p("noCity");
        return;
      }
      const l = m("p");
      l.textContent = p("chooseCity"), this.weatherResult.append(l);
      for (const r of o) {
        const u = m("button");
        u.type = "button", u.textContent = [r.name, r.admin1, r.country].filter(Boolean).join(" · "), u.addEventListener("click", () => {
          this.forecast(r);
        }), this.weatherResult.append(u);
      }
    } catch {
      s === this.generation && !this.destroyed && (this.weatherResult.textContent = p("weatherError"));
    } finally {
      window.clearTimeout(e), this.pending === i && (this.pending = void 0);
    }
  }
  async forecast(t) {
    this.pending?.abort();
    const i = new AbortController();
    this.pending = i;
    const s = ++this.generation, e = window.setTimeout(() => i.abort(), 8e3);
    this.weatherResult.textContent = p("loading");
    try {
      const a = new URL("https://api.open-meteo.com/v1/forecast");
      a.search = new URLSearchParams({ latitude: String(t.latitude), longitude: String(t.longitude), timezone: "auto", current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code" }).toString();
      const n = await this.request(a, i.signal), o = n.current;
      if (s !== this.generation || this.destroyed) return;
      if (!o || ![o.temperature_2m, o.apparent_temperature, o.relative_humidity_2m, o.wind_speed_10m, o.weather_code].every(Number.isFinite) || typeof o.time != "string") throw new Error("Invalid weather payload");
      const l = p("conditions", { city: t.name, weather: p(ct(o.weather_code)), temperature: o.temperature_2m.toFixed(1) });
      this.weatherResult.replaceChildren();
      for (const r of [l, p("weatherDetails", { feels: o.apparent_temperature.toFixed(1), humidity: o.relative_humidity_2m, wind: o.wind_speed_10m }), p("updated", { time: o.time.replace("T", " ") })]) {
        const u = m("p");
        u.textContent = r, this.weatherResult.append(u);
      }
      this.hooks.say(l);
    } catch {
      s === this.generation && !this.destroyed && (this.weatherResult.textContent = p("weatherError"));
    } finally {
      window.clearTimeout(e), this.pending === i && (this.pending = void 0);
    }
  }
}
class mt {
  constructor(t, i, s) {
    this.root = t, this.clips = i, this.finished = s;
    const e = this.element;
    e.className = "ff-companion-video", e.muted = !0, e.defaultMuted = !0, e.playsInline = !0, e.preload = "none", e.setAttribute("aria-hidden", "true"), e.tabIndex = -1, t.append(e);
  }
  element = document.createElement("video");
  generation = 0;
  timer;
  releaseTimer;
  pending;
  resolve;
  active = !1;
  destroyed = !1;
  has(t) {
    return !!this.clips[t];
  }
  releaseSource() {
    this.releaseTimer !== void 0 && window.clearTimeout(this.releaseTimer), this.releaseTimer = void 0, this.element.hasAttribute("src") && (this.element.removeAttribute("src"), this.element.load());
  }
  async play(t) {
    if (this.cancel(!0), this.destroyed || !this.clips[t] || !this.element.canPlayType('video/webm; codecs="vp9"')) return !1;
    const i = this.generation, s = new AbortController();
    this.pending = s;
    const e = s.signal, a = this.element;
    return new Promise((n) => {
      this.resolve = n;
      const o = () => {
        if (i !== this.generation) return;
        const r = this.active;
        this.cancel(!1), r && this.finished();
      }, l = (r) => {
        let u = !1;
        const f = () => {
          !u && i === this.generation && !this.destroyed && (u = !0, r());
        }, w = a;
        if (typeof w.requestVideoFrameCallback == "function") {
          const g = w.requestVideoFrameCallback(f), v = window.setTimeout(f, 80);
          e.addEventListener("abort", () => {
            w.cancelVideoFrameCallback?.(g), window.clearTimeout(v);
          }, { once: !0 });
        } else {
          const g = requestAnimationFrame(f);
          e.addEventListener("abort", () => cancelAnimationFrame(g), { once: !0 });
        }
      };
      a.addEventListener("error", o, { signal: e }), a.addEventListener("ended", () => {
        i === this.generation && (this.cancel(!1), this.finished());
      }, { signal: e }), a.addEventListener("loadeddata", () => {
        if (i !== this.generation || document.hidden) {
          o();
          return;
        }
        try {
          const r = document.createElement("canvas");
          r.width = r.height = 1;
          const u = r.getContext("2d");
          if (!u) {
            o();
            return;
          }
          if (u.drawImage(a, 0, 0, 1, 1, 0, 0, 1, 1), u.getImageData(0, 0, 1, 1).data[3] > 16) {
            o();
            return;
          }
        } catch {
          o();
          return;
        }
        a.play().then(() => {
          i !== this.generation || this.destroyed || l(() => {
            this.active = !0, this.root.classList.add("is-video-playing"), this.root.dataset.videoAction = t, this.timer !== void 0 && window.clearTimeout(this.timer), this.timer = window.setTimeout(o, Math.min(15e3, a.duration * 1e3 + 1500)), this.resolve?.(!0), this.resolve = void 0;
          });
        }).catch(o);
      }, { once: !0, signal: e }), this.timer = window.setTimeout(o, 7e3), a.src = this.clips[t], a.load();
    });
  }
  cancel(t = !1) {
    this.generation++, this.pending?.abort(), this.pending = void 0, this.timer !== void 0 && window.clearTimeout(this.timer), this.timer = void 0, this.resolve?.(!1), this.resolve = void 0;
    const i = this.active;
    this.active = !1, this.root.classList.remove("is-video-playing"), delete this.root.dataset.videoAction, this.element.pause(), t ? this.releaseSource() : i && this.element.hasAttribute("src") ? (this.releaseTimer !== void 0 && window.clearTimeout(this.releaseTimer), this.releaseTimer = window.setTimeout(() => this.releaseSource(), 140)) : this.releaseTimer === void 0 && this.element.hasAttribute("src") && this.releaseSource();
  }
  destroy() {
    this.destroyed = !0, this.cancel(!0), this.element.remove();
  }
}
const pt = ["stretch", "think", "look", "wink", "doze", "happy", "wave", "surprised", "pout", "speaking"], R = (h, t) => Math.max(0, Math.min(Math.max(0, t), h));
class ft {
  constructor(t, i, s, e = {}) {
    this.root = t, this.canvas = i, this.hooks = s, this.video = new mt(t, e, () => this.finishAction()), this.bubble.className = "ff-companion-bubble", this.bubble.hidden = !0, this.bubble.setAttribute("aria-live", "polite"), t.append(this.bubble), this.tools = new ut(this.state, {
      quiet: () => this.sleeping || !!this.drag || !!this.action || !!this.flight,
      say: (o) => this.say(o),
      completed: () => {
        this.say(p("taskDone")), this.playAction("happy");
      },
      closed: () => this.scheduleIdle(),
      focusTarget: i
    }), i.style.touchAction = "none", i.tabIndex = 0, this.translate(), this.unsubscribe = Z(() => {
      this.translate(), this.closeMenu(!1);
    });
    let a = !1;
    if (!this.state.autoReturn)
      try {
        const o = JSON.parse(localStorage.getItem(X) ?? "null");
        o && Number.isFinite(o.x) && Number.isFinite(o.y) && (this.position(o.x, o.y), a = !0);
      } catch {
      }
    s.perch(!a);
    const n = this.abort.signal;
    i.addEventListener("pointerdown", this.onDown, { signal: n }), i.addEventListener("pointermove", this.onMove, { signal: n }), i.addEventListener("pointerup", this.onUp, { signal: n }), i.addEventListener("pointercancel", this.onCancel, { signal: n }), i.addEventListener("lostpointercapture", this.onCancel, { signal: n }), i.addEventListener("click", (o) => {
      if (o.preventDefault(), o.stopImmediatePropagation(), this.suppressClick) {
        this.suppressClick = !1;
        return;
      }
      if (this.sleeping) {
        this.setSleeping(!1);
        return;
      }
      this.cancelAction(), this.bounce(), this.playAction("happy");
    }, { capture: !0, signal: n }), i.addEventListener("contextmenu", (o) => {
      o.preventDefault(), this.openMenu(o.clientX, o.clientY);
    }, { capture: !0, signal: n }), i.addEventListener("keydown", (o) => {
      if (o.key === "ContextMenu" || o.shiftKey && o.key === "F10") {
        o.preventDefault();
        const l = t.getBoundingClientRect();
        this.openMenu(l.right, l.top + 30);
      } else o.key === "Enter" || o.key === " " ? (o.preventDefault(), i.click()) : o.key === "Escape" && (this.cancelAction(), this.closeMenu());
    }, { signal: n }), document.addEventListener("pointermove", this.onGaze, { passive: !0, signal: n }), document.addEventListener("visibilitychange", this.onVisibility, { signal: n }), document.addEventListener("pointerdown", (o) => {
      this.menu && !this.menu.contains(o.target) && this.closeMenu(!1);
    }, { capture: !0, signal: n }), window.addEventListener("resize", () => {
      this.closeMenu(!1), this.hooks.isPerched() || this.position(t.offsetLeft, t.offsetTop);
    }, { signal: n });
  }
  state = ht();
  abort = new AbortController();
  video;
  tools;
  bubble = document.createElement("output");
  joints = new nt();
  unsubscribe;
  menu;
  drag;
  flight;
  frame = 0;
  lastFrame = 0;
  idleTimer;
  bubbleTimer;
  action;
  videoFallback = !1;
  actionStarted = 0;
  actionUntil = 0;
  lastAction;
  generation = 0;
  sleeping = !1;
  ready = !1;
  destroyed = !1;
  suppressClick = !1;
  squishStart = -1e4;
  squishDepth = 0.16;
  angle = 0;
  angularVelocity = 0;
  targetAngle = 0;
  impulse = 0;
  head = { x: 0, y: 0, z: 0 };
  gaze = { x: 0, y: 0 };
  mouth = 0;
  previousDown = -1e3;
  start() {
    this.ready = !0, this.say(p("greeting")), this.scheduleIdle(), this.wake();
  }
  translate() {
    this.canvas.title = p("dragHint"), this.canvas.setAttribute("aria-label", p("dragHint"));
  }
  get busy() {
    return !!this.drag || !!this.flight || !!this.action || !!this.menu || this.tools.isOpen;
  }
  position(t, i) {
    this.root.style.left = `${R(t, window.innerWidth - this.root.offsetWidth).toFixed(2)}px`, this.root.style.top = `${R(i, window.innerHeight - this.root.offsetHeight).toFixed(2)}px`, this.root.style.right = this.root.style.bottom = "auto", this.root.dataset.tipSide = this.root.offsetLeft + this.root.offsetWidth / 2 > window.innerWidth / 2 ? "start" : "end";
  }
  savePosition() {
    if (this.state.autoReturn) {
      W();
      return;
    }
    try {
      localStorage.setItem(X, JSON.stringify({ x: this.root.offsetLeft, y: this.root.offsetTop }));
    } catch {
    }
  }
  saveState() {
    tt(this.state) || this.say(p("storageError"));
  }
  scheduleIdle() {
    this.idleTimer !== void 0 && window.clearTimeout(this.idleTimer), this.idleTimer = void 0, !(!this.ready || this.destroyed || document.hidden || this.sleeping || !this.state.random && !this.state.roam) && (this.idleTimer = window.setTimeout(() => {
      if (this.idleTimer = void 0, this.busy) {
        this.scheduleIdle();
        return;
      }
      if (this.state.roam && Math.random() < 0.25) {
        this.hooks.perch(!1);
        const t = this.root.offsetLeft > window.innerWidth / 2 ? -1 : 1;
        this.flight = { x: this.root.offsetLeft, y: this.root.offsetTop, vx: t * 120, vy: -20 }, this.wake();
      } else if (this.state.random) {
        const t = ["stretch", "think", "look", "wave", "doze", "wink", "happy"].filter((i) => i !== this.lastAction);
        this.playAction(t[Math.floor(Math.random() * t.length)]);
      } else this.scheduleIdle();
    }, 16e3 + Math.random() * 1e4));
  }
  say(t) {
    this.destroyed || this.sleeping || document.hidden || (this.bubbleTimer !== void 0 && window.clearTimeout(this.bubbleTimer), this.bubble.textContent = t, this.bubble.hidden = !1, this.bubbleTimer = window.setTimeout(() => {
      this.bubble.hidden = !0;
    }, 5e3));
  }
  cancelAction(t = !1) {
    this.generation++, this.action = void 0, this.videoFallback = !1, this.actionUntil = 0, this.video.cancel(t), this.root.dataset.action = this.sleeping ? "sleep" : "idle", this.hooks.expression(this.sleeping ? "sleepy" : "neutral");
  }
  finishAction() {
    this.cancelAction(), this.wake(), this.tools.remind(), this.scheduleIdle();
  }
  async playAction(t) {
    if (!this.ready || this.destroyed || document.hidden || this.drag || this.flight) return;
    this.sleeping && this.setSleeping(!1), this.cancelAction();
    const i = this.generation;
    this.action = this.lastAction = t, this.videoFallback = !1, this.actionStarted = performance.now(), this.actionUntil = this.actionStarted + 4500, this.root.dataset.action = t;
    const s = { stretch: "smile", think: "curious", look: "curious", wink: "wink", doze: "sleepy", happy: "laugh", wave: "smile", surprised: "surprised", pout: "pout", speaking: "speaking" }, e = this.video.has(t);
    if (this.hooks.expression(s[t], !e), e) {
      this.actionUntil = this.actionStarted + 16e3;
      const a = await this.video.play(t);
      if (i !== this.generation || this.destroyed) return;
      a || (this.videoFallback = !0, this.hooks.expression(s[t], !0), this.actionUntil = performance.now() + 3500, this.say(p("fallback")));
    }
    t === "speaking" && this.say(p("hello")), this.wake();
  }
  setSleeping(t) {
    this.sleeping = t, this.cancelAction(), this.root.classList.toggle("is-sleeping", t), t ? (this.bubble.hidden = !0, this.idleTimer !== void 0 && window.clearTimeout(this.idleTimer), this.idleTimer = void 0) : (this.say(p("awake")), this.tools.remind(), this.scheduleIdle()), this.wake();
  }
  bounce(t = 0.16) {
    this.squishStart = performance.now(), this.squishDepth = t, this.wake();
  }
  onDown = (t) => {
    if (t.button !== 0 || !this.ready || this.drag) return;
    this.closeMenu(!1), this.cancelAction(!0), this.flight = void 0, this.sleeping && this.setSleeping(!1);
    const i = performance.now(), s = this.root.getBoundingClientRect();
    this.drag = {
      id: t.pointerId,
      start: { x: t.clientX, y: t.clientY },
      origin: { x: s.left, y: s.top },
      moved: !1,
      sling: i - this.previousDown < 330,
      trail: [{ x: t.clientX, y: t.clientY, time: i }]
    }, this.previousDown = i;
    try {
      this.canvas.setPointerCapture(t.pointerId);
    } catch {
    }
  };
  onMove = (t) => {
    const i = this.drag;
    if (!i || t.pointerId !== i.id) return;
    const s = t.clientX - i.start.x, e = t.clientY - i.start.y, a = i.trail.at(-1);
    i.trail.push({ x: t.clientX, y: t.clientY, time: performance.now() }), i.trail = i.trail.slice(-20), !(!i.moved && Math.hypot(s, e) < 6) && (i.moved || (i.moved = !0, this.hooks.perch(!1), this.root.classList.add("is-carried"), this.root.dataset.action = "carried", this.hooks.expression("carried"), this.bubble.hidden = !0, i.origin = { x: i.start.x - this.root.offsetWidth * 0.62, y: i.start.y - this.root.offsetHeight * 0.44 }), this.targetAngle = -28 + Math.max(-10, Math.min(10, (t.clientX - a.x) * -0.8)), this.impulse = Math.max(-12, Math.min(12, this.impulse + (t.clientX - a.x) * 0.4 + (t.clientY - a.y) * 0.15)), this.position(i.origin.x + s, i.origin.y + e), this.wake());
  };
  onUp = (t) => {
    const i = this.drag;
    if (!i || t.pointerId !== i.id) return;
    if (this.drag = void 0, this.canvas.hasPointerCapture(t.pointerId) && this.canvas.releasePointerCapture(t.pointerId), !i.moved) {
      this.scheduleIdle();
      return;
    }
    this.suppressClick = !0, this.targetAngle = 0, this.root.classList.remove("is-carried"), this.root.classList.add("is-settling");
    let s = lt(i.trail, performance.now());
    if (i.sling) {
      const e = t.clientX - i.start.x, a = t.clientY - i.start.y, n = Math.min(4, 1400 / Math.max(1, Math.hypot(e, a)));
      s = { x: -e * n, y: -a * n };
    }
    this.flight = { x: this.root.offsetLeft, y: this.root.offsetTop, vx: s.x, vy: s.y }, this.wake();
  };
  onCancel = (t) => {
    this.drag?.id === t.pointerId && (this.drag = void 0, this.targetAngle = 0, this.flight = void 0, this.root.classList.remove("is-carried"), this.suppressClick = !0, this.state.autoReturn ? this.hooks.perch(!0) : this.savePosition(), this.finishAction());
  };
  onGaze = (t) => {
    if (document.hidden || !this.ready || this.sleeping) return;
    const i = this.root.getBoundingClientRect(), s = i.left + i.width / 2, e = i.top + i.height / 3;
    this.gaze.x = Math.max(-1, Math.min(1, (t.clientX - s) / Math.max(1, t.clientX < s ? s : window.innerWidth - s))), this.gaze.y = Math.max(-1, Math.min(1, -(t.clientY - e) / Math.max(1, t.clientY < e ? e : window.innerHeight - e))), this.wake();
  };
  onVisibility = () => {
    if (!document.hidden) {
      this.lastFrame = performance.now(), this.tools.remind(), this.scheduleIdle(), this.wake();
      return;
    }
    cancelAnimationFrame(this.frame), this.frame = 0, this.idleTimer !== void 0 && window.clearTimeout(this.idleTimer), this.idleTimer = void 0, this.drag = void 0, this.flight = void 0, this.targetAngle = this.angle = this.angularVelocity = 0, this.joints.reset(), this.cancelAction(!0), this.closeMenu(!1), this.bubble.hidden = !0, this.root.classList.remove("is-carried", "is-settling"), this.canvas.style.transform = this.video.element.style.transform = "", this.state.autoReturn ? this.hooks.perch(!0) : this.savePosition();
  };
  wake() {
    !this.frame && !document.hidden && !this.destroyed && this.ready && (this.lastFrame = performance.now(), this.frame = requestAnimationFrame(this.tick));
  }
  tick = (t) => {
    if (this.frame = 0, this.destroyed || document.hidden) return;
    const i = Math.min(0.2, Math.max(1e-3, (t - this.lastFrame) / 1e3)), s = Math.min(0.035, i), e = s * 60;
    this.lastFrame = t;
    const a = !!this.drag?.moved;
    if (this.flight) {
      let d = $(this.flight, 0, { width: this.root.offsetWidth, height: this.root.offsetHeight, viewportWidth: window.innerWidth, viewportHeight: window.innerHeight });
      const y = Math.ceil(i / 0.05);
      let x = !1;
      for (let T = 0; T < y; T++)
        d = $(d.state, i / y, { width: this.root.offsetWidth, height: this.root.offsetHeight, viewportWidth: window.innerWidth, viewportHeight: window.innerHeight }, this.hooks.dock() ?? void 0), x ||= d.hit;
      this.flight = d.state, this.position(d.state.x, d.state.y), x && this.bounce(0.11), d.resting && (this.flight = void 0, this.state.autoReturn ? this.hooks.perch(!0) : this.savePosition(), this.finishAction());
    }
    this.action && t > this.actionUntil && this.finishAction();
    const n = (t - this.actionStarted) / 1e3, o = Math.sin(n * 5), l = Math.ceil(i * 60), r = i * 60 / l;
    for (let d = 0; d < l; d++)
      this.angularVelocity = (this.angularVelocity + (this.targetAngle - this.angle) * 0.075 * r) * Math.pow(0.79, r), this.angle = Math.max(-42, Math.min(12, this.angle + this.angularVelocity * r));
    this.impulse *= Math.pow(0.9, i * 60);
    const u = !!this.action && this.video.has(this.action) && !this.videoFallback, f = u ? void 0 : this.action, w = a ? [10 + this.impulse, -10 + this.impulse, this.impulse * 0.5 + 5, this.impulse * 0.5 - 5] : f === "wave" ? [o * 12 - 8, 0, 0, 0] : f === "happy" ? [o * 8, -o * 8, o * 3, -o * 3] : f === "surprised" ? [-16, 16, -5, 5] : f === "pout" ? [6, -6, 2, -2] : [0, 0, 0, 0];
    for (let d = 0; d < l; d++) this.joints.step(w, r);
    const g = f === "speaking" ? 0.2 + 0.6 * Math.abs(Math.sin(t / 130)) : f === "happy" ? 0.65 : f === "surprised" ? 1 : 0;
    this.mouth += (g - this.mouth) * (1 - Math.pow(0.7, e));
    const v = f === "doze", A = {
      x: this.sleeping || u ? 0 : this.gaze.x * 6,
      y: this.sleeping ? -4 : a ? -5 : u ? 0 : v ? -3 * (0.5 + 0.5 * Math.sin(n * 3)) : this.gaze.y * 4,
      z: this.sleeping ? 7 : a ? -this.angle * 0.2 : f === "happy" ? o * 3 : f === "think" ? 6 : 0
    }, D = 1 - Math.pow(0.88, e);
    for (const d of ["x", "y", "z"]) this.head[d] += (A[d] - this.head[d]) * D;
    const c = { ParamAngleX: this.head.x, ParamAngleY: this.head.y, ParamAngleZ: this.head.z, ParamBodyAngleZ: this.angle * 0.35, ParamMouthOpenY: this.mouth };
    u ? (c.ParamEyeBallX = 0, c.ParamEyeBallY = 0) : !this.sleeping && !v && !this.action && !a && (c.ParamEyeBallX = this.gaze.x * 0.6, c.ParamEyeBallY = this.gaze.y * 0.45), (this.sleeping || v) && (c.ParamEyeLOpen = c.ParamEyeROpen = this.sleeping ? 0 : Math.max(0.05, 0.3 + 0.25 * Math.cos(n * 3))), this.hooks.pose(c, this.joints.angles, this.mouth, 0.35 + this.head.x * 0.012 + this.angle * 8e-3), this.root.dataset.headPose = Object.values(this.head).map((d) => d.toFixed(3)).join(","), this.root.dataset.limbPose = this.joints.angles.map((d) => d.toFixed(2)).join(",");
    const M = dt((t - this.squishStart) / 1e3, this.squishDepth), C = this.action === "happy" ? o * 2 : 0, S = Math.abs(this.angle) + Math.abs(C) > 0.05 || Math.abs(M.y - 1) > 1e-3 ? `rotate(${(this.angle + C).toFixed(3)}deg) scale(${M.x.toFixed(4)},${M.y.toFixed(4)})` : "";
    this.canvas.style.transformOrigin = this.video.element.style.transformOrigin = a || Math.abs(this.angle) > 1 ? "62% 44%" : "50% 94%", this.canvas.style.transform = this.video.element.style.transform = S, !a && !this.flight && Math.abs(this.angle) + Math.abs(this.angularVelocity) < 0.05 && this.root.classList.remove("is-settling"), (this.busy || this.joints.moving || Math.abs(this.angle) + Math.abs(this.angularVelocity) > 0.05 || Math.abs(this.mouth - g) > 0.01 || ["x", "y", "z"].some((d) => Math.abs(this.head[d] - A[d]) > 0.01) || t - this.squishStart < 800) && !this.frame && (this.frame = requestAnimationFrame(this.tick));
  };
  closeMenu(t = !0) {
    this.menu && (this.menu.remove(), this.menu = void 0, t && this.canvas.focus({ preventScroll: !0 }), this.scheduleIdle());
  }
  openMenu(t, i) {
    if (!this.ready) return;
    this.closeMenu(!1), this.cancelAction();
    const s = document.createElement("section");
    s.className = "ff-companion-menu", s.setAttribute("role", "menu"), s.setAttribute("aria-label", p("actions"));
    const e = (n, o, l) => {
      const r = document.createElement("button");
      r.type = "button", r.textContent = p(n), r.setAttribute("role", l === void 0 ? "menuitem" : "menuitemcheckbox"), l !== void 0 && r.setAttribute("aria-checked", String(l)), r.dataset.companionAction = n, r.addEventListener("click", () => {
        this.closeMenu(), o();
      }), s.append(r);
    };
    for (const n of pt) e(n, () => {
      this.playAction(n);
    });
    const a = document.createElement("hr");
    a.setAttribute("role", "separator"), s.append(a), e(this.sleeping ? "wake" : "sleep", () => this.setSleeping(!this.sleeping)), e("home", () => {
      this.flight = void 0, this.hooks.perch(!0), W();
    });
    for (const n of ["autoReturn", "random", "roam"]) e(n, () => {
      this.state[n] = !this.state[n], this.saveState(), n === "autoReturn" && this.state.autoReturn && (this.flight = void 0, this.hooks.perch(!0), W()), this.scheduleIdle();
    }, this.state[n]);
    e("tools", () => this.tools.open()), s.addEventListener("keydown", (n) => {
      const o = [...s.querySelectorAll("button")], l = o.indexOf(document.activeElement);
      let r = l;
      if (n.key === "Escape" || n.key === "Tab") {
        n.key === "Escape" && n.preventDefault(), this.closeMenu();
        return;
      }
      if (n.key === "ArrowDown") r = (l + 1) % o.length;
      else if (n.key === "ArrowUp") r = (l - 1 + o.length) % o.length;
      else if (n.key === "Home") r = 0;
      else if (n.key === "End") r = o.length - 1;
      else return;
      n.preventDefault(), o[r]?.focus();
    }), document.body.append(s), this.menu = s, s.style.left = `${R(t, window.innerWidth - s.offsetWidth - 12) + 6}px`, s.style.top = `${R(i, window.innerHeight - s.offsetHeight - 12) + 6}px`, s.querySelector("button")?.focus();
  }
  destroy() {
    this.destroyed = !0, this.ready = !1, this.generation++, this.abort.abort(), this.unsubscribe(), cancelAnimationFrame(this.frame), this.idleTimer !== void 0 && window.clearTimeout(this.idleTimer), this.bubbleTimer !== void 0 && window.clearTimeout(this.bubbleTimer), this.video.destroy(), this.tools.destroy(), this.menu?.remove(), this.bubble.remove(), this.canvas.style.transform = "";
  }
}
const N = { width: 240, height: 300 }, J = 0.75, z = 140, G = 2 * Math.sqrt(z) * 0.62, gt = 14, yt = 34;
function K(h, t) {
  return Math.min(Math.max(0, h), Math.max(0, t));
}
class vt {
  constructor(t, i = {}) {
    this.config = t, this.options = i;
  }
  instance;
  loading = !1;
  loadTimer;
  dragCleanup;
  interactions;
  generation = 0;
  light;
  doll;
  root;
  perched = !1;
  perchFrame = 0;
  perchUntil = 0;
  perchTime = 0;
  spring = { x: 0, y: 0, vx: 0, vy: 0, placed: !1 };
  /**
   * Re-target the perch after the dock moved (scroll hide/show, resize, layout).
   * The spring keeps sampling the live dock box for a short window so it also
   * follows the dock's own CSS transition instead of only its end state.
   */
  followPerch() {
    !this.perched || !this.root || (this.perchUntil = performance.now() + 500, !this.perchFrame && !document.hidden && (this.perchTime = performance.now(), this.perchFrame = requestAnimationFrame(this.stepPerch)));
  }
  async start() {
    if (this.instance || this.loading || !this.config.enabled) return;
    this.loading = !0;
    const t = ++this.generation;
    try {
      await st();
      const i = await import("./index-BGoXlr71.js");
      if (t !== this.generation) return;
      const s = this.config.modelPaths.map((n) => ({
        path: n,
        tips: !1
      })), e = i.createWidget({
        model: s,
        menus: { items: [] },
        position: "bottom-right",
        size: this.options.perch ? { width: Math.round(N.width * J), height: Math.round(N.height * J) } : N,
        transitionType: "fade",
        transitionDuration: 900,
        primaryColor: "rgba(91, 111, 220, .86)"
      });
      this.instance = e, this.enableDragging(e);
      let a = !1;
      e.l2d?.on?.("loaded", () => {
        if (t !== this.generation || this.instance !== e) return;
        a = !0, this.light = ot(e.l2d), this.doll = at(e.l2d), this.light?.(0.35);
        const n = e.l2d?.getCanvas?.().parentElement;
        n && (n.dataset.hairLight = this.light ? "masked" : "unavailable"), n && (n.dataset.dollRig = this.doll ? "soft-joints" : "unavailable"), document.documentElement.classList.add("ff-live2d-ready"), this.interactions?.start(), this.loadTimer !== void 0 && window.clearTimeout(this.loadTimer), this.loadTimer = void 0;
      }), this.loadTimer = window.setTimeout(() => {
        !a && this.instance === e && this.stop();
      }, 15e3);
    } catch (i) {
      console.warn(it("live2d.loadFailed"), i);
    } finally {
      t === this.generation && (this.loading = !1);
    }
  }
  stop() {
    this.generation += 1, this.loading = !1, this.loadTimer !== void 0 && window.clearTimeout(this.loadTimer), this.loadTimer = void 0, this.dragCleanup?.(), this.dragCleanup = void 0, this.interactions = void 0, this.setPerched(!1), this.root = void 0, this.light = void 0, this.doll?.destroy(), this.doll = void 0, this.instance?.destroy(), this.instance = void 0, document.documentElement.classList.remove("ff-live2d-ready");
  }
  setPerched(t) {
    this.perched = t && !!this.options.perch && !!this.root, this.root?.classList.toggle("is-perched", this.perched), cancelAnimationFrame(this.perchFrame), this.perchFrame = 0, this.spring.placed = !!this.root?.style.left.endsWith("px"), this.spring.placed && this.root && (this.spring.x = this.root.offsetLeft, this.spring.y = this.root.offsetTop), this.spring.vx = this.spring.vy = 0, this.perched && this.followPerch();
  }
  perchTarget(t) {
    const i = this.options.perch?.();
    if (!i?.width) return;
    const s = i.right - yt - t.offsetWidth / 2, e = i.top - t.offsetHeight + gt;
    return {
      x: K(s, window.innerWidth - t.offsetWidth),
      y: K(e, window.innerHeight - t.offsetHeight)
    };
  }
  /** Semi-implicit Euler: integrate velocity first, then position with the new velocity. */
  stepPerch = (t) => {
    this.perchFrame = 0;
    const i = this.root;
    if (!this.perched || !i) return;
    const s = this.perchTarget(i);
    if (!s) return;
    const e = this.spring, a = Math.min(1 / 30, Math.max(0, (t - this.perchTime) / 1e3));
    this.perchTime = t, e.placed ? (e.vx += (z * (s.x - e.x) - G * e.vx) * a, e.vy += (z * (s.y - e.y) - G * e.vy) * a, e.x += e.vx * a, e.y += e.vy * a) : Object.assign(e, { x: s.x, y: s.y, vx: 0, vy: 0, placed: !0 });
    const n = Math.abs(s.x - e.x) + Math.abs(s.y - e.y) < 0.3 && Math.abs(e.vx) + Math.abs(e.vy) < 2;
    n && Object.assign(e, { x: s.x, y: s.y, vx: 0, vy: 0 }), i.style.left = `${e.x.toFixed(2)}px`, i.style.top = `${e.y.toFixed(2)}px`, i.style.right = "auto", i.style.bottom = "auto", i.dataset.tipSide = e.x + i.offsetWidth / 2 > window.innerWidth / 2 ? "start" : "end", (!n || t < this.perchUntil) && (this.perchFrame = requestAnimationFrame(this.stepPerch));
  };
  enableDragging(t) {
    const i = t.l2d?.getCanvas?.(), s = i?.parentElement;
    !i || !s || (s.classList.add("ff-live2d-shell"), this.root = s, this.interactions = new ft(s, i, {
      isPerched: () => this.perched,
      perch: (e) => this.setPerched(e),
      dock: () => this.options.perch?.() ?? null,
      expression: (e, a = !0) => {
        a && t.l2d?.setExpression?.(e), s.dataset.expression = e;
      },
      pose: (e, a, n, o) => {
        t.l2d?.setParams?.(e), this.doll?.pose(a, n), this.light?.(o);
      }
    }, this.config.videos), this.dragCleanup = () => this.interactions?.destroy());
  }
}
export {
  vt as Live2DManager
};
