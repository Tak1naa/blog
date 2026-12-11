function We(s) {
  return typeof s == "number";
}
function Ne(s) {
  return typeof s == "string";
}
function Me(s) {
  return typeof s == "boolean";
}
function at(s) {
  return Object.prototype.toString.call(s) === "[object Object]";
}
function $(s) {
  return Math.abs(s);
}
function ze(s) {
  return Math.sign(s);
}
function _e(s, n) {
  return $(s - n);
}
function jt(s, n) {
  if (s === 0 || n === 0 || $(s) <= $(n)) return 0;
  const e = _e($(s), $(n));
  return $(e / s);
}
function Gt(s) {
  return Math.round(s * 100) / 100;
}
function ye(s) {
  return we(s).map(Number);
}
function J(s) {
  return s[Se(s)];
}
function Se(s) {
  return Math.max(0, s.length - 1);
}
function Ue(s, n) {
  return n === Se(s);
}
function ct(s, n = 0) {
  return Array.from(Array(s), (e, o) => n + o);
}
function we(s) {
  return Object.keys(s);
}
function yt(s, n) {
  return [s, n].reduce((e, o) => (we(o).forEach((r) => {
    const c = e[r], u = o[r], g = at(c) && at(u);
    e[r] = g ? yt(c, u) : u;
  }), e), {});
}
function $e(s, n) {
  return typeof n.MouseEvent < "u" && s instanceof n.MouseEvent;
}
function Wt(s, n) {
  const e = {
    start: o,
    center: r,
    end: c
  };
  function o() {
    return 0;
  }
  function r(f) {
    return c(f) / 2;
  }
  function c(f) {
    return n - f;
  }
  function u(f, m) {
    return Ne(s) ? e[s](f) : s(n, f, m);
  }
  return {
    measure: u
  };
}
function ke() {
  let s = [];
  function n(r, c, u, g = {
    passive: !0
  }) {
    let f;
    if ("addEventListener" in r)
      r.addEventListener(c, u, g), f = () => r.removeEventListener(c, u, g);
    else {
      const m = r;
      m.addListener(u), f = () => m.removeListener(u);
    }
    return s.push(f), o;
  }
  function e() {
    s = s.filter((r) => r());
  }
  const o = {
    add: n,
    clear: e
  };
  return o;
}
function zt(s, n, e, o) {
  const r = ke(), c = 1e3 / 60;
  let u = null, g = 0, f = 0;
  function m() {
    r.add(s, "visibilitychange", () => {
      s.hidden && l();
    });
  }
  function b() {
    a(), r.clear();
  }
  function t(p) {
    if (!f) return;
    u || (u = p, e(), e());
    const d = p - u;
    for (u = p, g += d; g >= c; )
      e(), g -= c;
    const v = g / c;
    o(v), f && (f = n.requestAnimationFrame(t));
  }
  function i() {
    f || (f = n.requestAnimationFrame(t));
  }
  function a() {
    n.cancelAnimationFrame(f), u = null, g = 0, f = 0;
  }
  function l() {
    u = null, g = 0;
  }
  return {
    init: m,
    destroy: b,
    start: i,
    stop: a,
    update: e,
    render: o
  };
}
function Ut(s, n) {
  const e = n === "rtl", o = s === "y", r = o ? "y" : "x", c = o ? "x" : "y", u = !o && e ? -1 : 1, g = b(), f = t();
  function m(l) {
    const {
      height: h,
      width: p
    } = l;
    return o ? h : p;
  }
  function b() {
    return o ? "top" : e ? "right" : "left";
  }
  function t() {
    return o ? "bottom" : e ? "left" : "right";
  }
  function i(l) {
    return l * u;
  }
  return {
    scroll: r,
    cross: c,
    startEdge: g,
    endEdge: f,
    measureSize: m,
    direction: i
  };
}
function de(s = 0, n = 0) {
  const e = $(s - n);
  function o(m) {
    return m < s;
  }
  function r(m) {
    return m > n;
  }
  function c(m) {
    return o(m) || r(m);
  }
  function u(m) {
    return c(m) ? o(m) ? s : n : m;
  }
  function g(m) {
    return e ? m - e * Math.ceil((m - n) / e) : m;
  }
  return {
    length: e,
    max: n,
    min: s,
    constrain: u,
    reachedAny: c,
    reachedMax: r,
    reachedMin: o,
    removeOffset: g
  };
}
function wt(s, n, e) {
  const {
    constrain: o
  } = de(0, s), r = s + 1;
  let c = u(n);
  function u(i) {
    return e ? $((r + i) % r) : o(i);
  }
  function g() {
    return c;
  }
  function f(i) {
    return c = u(i), t;
  }
  function m(i) {
    return b().set(g() + i);
  }
  function b() {
    return wt(s, g(), e);
  }
  const t = {
    get: g,
    set: f,
    add: m,
    clone: b
  };
  return t;
}
function Yt(s, n, e, o, r, c, u, g, f, m, b, t, i, a, l, h, p, d, v) {
  const {
    cross: _,
    direction: S
  } = s, M = ["INPUT", "SELECT", "TEXTAREA"], x = {
    passive: !1
  }, A = ke(), L = ke(), w = de(50, 225).constrain(a.measure(20)), H = {
    mouse: 300,
    touch: 400
  }, P = {
    mouse: 500,
    touch: 600
  }, R = l ? 43 : 25;
  let z = !1, y = 0, T = 0, E = !1, C = !1, O = !1, F = !1;
  function q(k) {
    if (!v) return;
    function D(Y) {
      (Me(v) || v(k, Y)) && pe(Y);
    }
    const j = n;
    A.add(j, "dragstart", (Y) => Y.preventDefault(), x).add(j, "touchmove", () => {
    }, x).add(j, "touchend", () => {
    }).add(j, "touchstart", D).add(j, "mousedown", D).add(j, "touchcancel", U).add(j, "contextmenu", U).add(j, "click", te, !0);
  }
  function B() {
    A.clear(), L.clear();
  }
  function V() {
    const k = F ? e : n;
    L.add(k, "touchmove", X, x).add(k, "touchend", U).add(k, "mousemove", X, x).add(k, "mouseup", U);
  }
  function G(k) {
    const D = k.nodeName || "";
    return M.includes(D);
  }
  function W() {
    return (l ? P : H)[F ? "mouse" : "touch"];
  }
  function ee(k, D) {
    const j = t.add(ze(k) * -1), Y = b.byDistance(k, !l).distance;
    return l || $(k) < w ? Y : p && D ? Y * 0.5 : b.byIndex(j.get(), 0).distance;
  }
  function pe(k) {
    const D = $e(k, o);
    F = D, O = l && D && !k.buttons && z, z = _e(r.get(), u.get()) >= 2, !(D && k.button !== 0) && (G(k.target) || (E = !0, c.pointerDown(k), m.useFriction(0).useDuration(0), r.set(u), V(), y = c.readPoint(k), T = c.readPoint(k, _), i.emit("pointerDown")));
  }
  function X(k) {
    if (!$e(k, o) && k.touches.length >= 2) return U(k);
    const j = c.readPoint(k), Y = c.readPoint(k, _), Z = _e(j, y), ne = _e(Y, T);
    if (!C && !F && (!k.cancelable || (C = Z > ne, !C)))
      return U(k);
    const ce = c.pointerMove(k);
    Z > h && (O = !0), m.useFriction(0.3).useDuration(0.75), g.start(), r.add(S(ce)), k.preventDefault();
  }
  function U(k) {
    const j = b.byDistance(0, !1).index !== t.get(), Y = c.pointerUp(k) * W(), Z = ee(S(Y), j), ne = jt(Y, Z), ce = R - 10 * ne, se = d + ne / 50;
    C = !1, E = !1, L.clear(), m.useDuration(ce).useFriction(se), f.distance(Z, !l), F = !1, i.emit("pointerUp");
  }
  function te(k) {
    O && (k.stopPropagation(), k.preventDefault(), O = !1);
  }
  function Q() {
    return E;
  }
  return {
    init: q,
    destroy: B,
    pointerDown: Q
  };
}
function Xt(s, n) {
  let o, r;
  function c(t) {
    return t.timeStamp;
  }
  function u(t, i) {
    const l = `client${(i || s.scroll) === "x" ? "X" : "Y"}`;
    return ($e(t, n) ? t : t.touches[0])[l];
  }
  function g(t) {
    return o = t, r = t, u(t);
  }
  function f(t) {
    const i = u(t) - u(r), a = c(t) - c(o) > 170;
    return r = t, a && (o = t), i;
  }
  function m(t) {
    if (!o || !r) return 0;
    const i = u(r) - u(o), a = c(t) - c(o), l = c(t) - c(r) > 170, h = i / a;
    return a && !l && $(h) > 0.1 ? h : 0;
  }
  return {
    pointerDown: g,
    pointerMove: f,
    pointerUp: m,
    readPoint: u
  };
}
function Qt() {
  function s(e) {
    const {
      offsetTop: o,
      offsetLeft: r,
      offsetWidth: c,
      offsetHeight: u
    } = e;
    return {
      top: o,
      right: r + c,
      bottom: o + u,
      left: r,
      width: c,
      height: u
    };
  }
  return {
    measure: s
  };
}
function Jt(s) {
  function n(o) {
    return s * (o / 100);
  }
  return {
    measure: n
  };
}
function Kt(s, n, e, o, r, c, u) {
  const g = [s].concat(o);
  let f, m, b = [], t = !1;
  function i(p) {
    return r.measureSize(u.measure(p));
  }
  function a(p) {
    if (!c) return;
    m = i(s), b = o.map(i);
    function d(v) {
      for (const _ of v) {
        if (t) return;
        const S = _.target === s, M = o.indexOf(_.target), x = S ? m : b[M], A = i(S ? s : o[M]);
        if ($(A - x) >= 0.5) {
          p.reInit(), n.emit("resize");
          break;
        }
      }
    }
    f = new ResizeObserver((v) => {
      (Me(c) || c(p, v)) && d(v);
    }), e.requestAnimationFrame(() => {
      g.forEach((v) => f.observe(v));
    });
  }
  function l() {
    t = !0, f && f.disconnect();
  }
  return {
    init: a,
    destroy: l
  };
}
function Zt(s, n, e, o, r, c) {
  let u = 0, g = 0, f = r, m = c, b = s.get(), t = 0;
  function i() {
    const x = o.get() - s.get(), A = !f;
    let L = 0;
    return A ? (u = 0, e.set(o), s.set(o), L = x) : (e.set(s), u += x / f, u *= m, b += u, s.add(u), L = b - t), g = ze(L), t = b, M;
  }
  function a() {
    const x = o.get() - n.get();
    return $(x) < 1e-3;
  }
  function l() {
    return f;
  }
  function h() {
    return g;
  }
  function p() {
    return u;
  }
  function d() {
    return _(r);
  }
  function v() {
    return S(c);
  }
  function _(x) {
    return f = x, M;
  }
  function S(x) {
    return m = x, M;
  }
  const M = {
    direction: h,
    duration: l,
    velocity: p,
    seek: i,
    settled: a,
    useBaseFriction: v,
    useBaseDuration: d,
    useFriction: S,
    useDuration: _
  };
  return M;
}
function en(s, n, e, o, r) {
  const c = r.measure(10), u = r.measure(50), g = de(0.1, 0.99);
  let f = !1;
  function m() {
    return !(f || !s.reachedAny(e.get()) || !s.reachedAny(n.get()));
  }
  function b(a) {
    if (!m()) return;
    const l = s.reachedMin(n.get()) ? "min" : "max", h = $(s[l] - n.get()), p = e.get() - n.get(), d = g.constrain(h / u);
    e.subtract(p * d), !a && $(p) < c && (e.set(s.constrain(e.get())), o.useDuration(25).useBaseFriction());
  }
  function t(a) {
    f = !a;
  }
  return {
    shouldConstrain: m,
    constrain: b,
    toggleActive: t
  };
}
function tn(s, n, e, o, r) {
  const c = de(-n + s, 0), u = t(), g = b(), f = i();
  function m(l, h) {
    return _e(l, h) <= 1;
  }
  function b() {
    const l = u[0], h = J(u), p = u.lastIndexOf(l), d = u.indexOf(h) + 1;
    return de(p, d);
  }
  function t() {
    return e.map((l, h) => {
      const {
        min: p,
        max: d
      } = c, v = c.constrain(l), _ = !h, S = Ue(e, h);
      return _ ? d : S || m(p, v) ? p : m(d, v) ? d : v;
    }).map((l) => parseFloat(l.toFixed(3)));
  }
  function i() {
    if (n <= s + r) return [c.max];
    if (o === "keepSnaps") return u;
    const {
      min: l,
      max: h
    } = g;
    return u.slice(l, h);
  }
  return {
    snapsContained: f,
    scrollContainLimit: g
  };
}
function nn(s, n, e) {
  const o = n[0], r = e ? o - s : J(n);
  return {
    limit: de(r, o)
  };
}
function on(s, n, e, o) {
  const c = n.min + 0.1, u = n.max + 0.1, {
    reachedMin: g,
    reachedMax: f
  } = de(c, u);
  function m(i) {
    return i === 1 ? f(e.get()) : i === -1 ? g(e.get()) : !1;
  }
  function b(i) {
    if (!m(i)) return;
    const a = s * (i * -1);
    o.forEach((l) => l.add(a));
  }
  return {
    loop: b
  };
}
function rn(s) {
  const {
    max: n,
    length: e
  } = s;
  function o(c) {
    const u = c - n;
    return e ? u / -e : 0;
  }
  return {
    get: o
  };
}
function sn(s, n, e, o, r) {
  const {
    startEdge: c,
    endEdge: u
  } = s, {
    groupSlides: g
  } = r, f = t().map(n.measure), m = i(), b = a();
  function t() {
    return g(o).map((h) => J(h)[u] - h[0][c]).map($);
  }
  function i() {
    return o.map((h) => e[c] - h[c]).map((h) => -$(h));
  }
  function a() {
    return g(m).map((h) => h[0]).map((h, p) => h + f[p]);
  }
  return {
    snaps: m,
    snapsAligned: b
  };
}
function an(s, n, e, o, r, c) {
  const {
    groupSlides: u
  } = r, {
    min: g,
    max: f
  } = o, m = b();
  function b() {
    const i = u(c), a = !s || n === "keepSnaps";
    return e.length === 1 ? [c] : a ? i : i.slice(g, f).map((l, h, p) => {
      const d = !h, v = Ue(p, h);
      if (d) {
        const _ = J(p[0]) + 1;
        return ct(_);
      }
      if (v) {
        const _ = Se(c) - J(p)[0] + 1;
        return ct(_, J(p)[0]);
      }
      return l;
    });
  }
  return {
    slideRegistry: m
  };
}
function cn(s, n, e, o, r) {
  const {
    reachedAny: c,
    removeOffset: u,
    constrain: g
  } = o;
  function f(l) {
    return l.concat().sort((h, p) => $(h) - $(p))[0];
  }
  function m(l) {
    const h = s ? u(l) : g(l), p = n.map((v, _) => ({
      diff: b(v - h, 0),
      index: _
    })).sort((v, _) => $(v.diff) - $(_.diff)), {
      index: d
    } = p[0];
    return {
      index: d,
      distance: h
    };
  }
  function b(l, h) {
    const p = [l, l + e, l - e];
    if (!s) return l;
    if (!h) return f(p);
    const d = p.filter((v) => ze(v) === h);
    return d.length ? f(d) : J(p) - e;
  }
  function t(l, h) {
    const p = n[l] - r.get(), d = b(p, h);
    return {
      index: l,
      distance: d
    };
  }
  function i(l, h) {
    const p = r.get() + l, {
      index: d,
      distance: v
    } = m(p), _ = !s && c(p);
    if (!h || _) return {
      index: d,
      distance: l
    };
    const S = n[d] - v, M = l + b(S, 0);
    return {
      index: d,
      distance: M
    };
  }
  return {
    byDistance: i,
    byIndex: t,
    shortcut: b
  };
}
function ln(s, n, e, o, r, c, u) {
  function g(t) {
    const i = t.distance, a = t.index !== n.get();
    c.add(i), i && (o.duration() ? s.start() : (s.update(), s.render(1), s.update())), a && (e.set(n.get()), n.set(t.index), u.emit("select"));
  }
  function f(t, i) {
    const a = r.byDistance(t, i);
    g(a);
  }
  function m(t, i) {
    const a = n.clone().set(t), l = r.byIndex(a.get(), i);
    g(l);
  }
  return {
    distance: f,
    index: m
  };
}
function un(s, n, e, o, r, c, u, g) {
  const f = {
    passive: !0,
    capture: !0
  };
  let m = 0;
  function b(a) {
    if (!g) return;
    function l(h) {
      if ((/* @__PURE__ */ new Date()).getTime() - m > 10) return;
      u.emit("slideFocusStart"), s.scrollLeft = 0;
      const v = e.findIndex((_) => _.includes(h));
      We(v) && (r.useDuration(0), o.index(v, 0), u.emit("slideFocus"));
    }
    c.add(document, "keydown", t, !1), n.forEach((h, p) => {
      c.add(h, "focus", (d) => {
        (Me(g) || g(a, d)) && l(p);
      }, f);
    });
  }
  function t(a) {
    a.code === "Tab" && (m = (/* @__PURE__ */ new Date()).getTime());
  }
  return {
    init: b
  };
}
function ve(s) {
  let n = s;
  function e() {
    return n;
  }
  function o(f) {
    n = u(f);
  }
  function r(f) {
    n += u(f);
  }
  function c(f) {
    n -= u(f);
  }
  function u(f) {
    return We(f) ? f : f.get();
  }
  return {
    get: e,
    set: o,
    add: r,
    subtract: c
  };
}
function kt(s, n) {
  const e = s.scroll === "x" ? u : g, o = n.style;
  let r = null, c = !1;
  function u(i) {
    return `translate3d(${i}px,0px,0px)`;
  }
  function g(i) {
    return `translate3d(0px,${i}px,0px)`;
  }
  function f(i) {
    if (c) return;
    const a = Gt(s.direction(i));
    a !== r && (o.transform = e(a), r = a);
  }
  function m(i) {
    c = !i;
  }
  function b() {
    c || (o.transform = "", n.getAttribute("style") || n.removeAttribute("style"));
  }
  return {
    clear: b,
    to: f,
    toggleActive: m
  };
}
function dn(s, n, e, o, r, c, u, g, f) {
  const b = ye(r), t = ye(r).reverse(), i = d().concat(v());
  function a(A, L) {
    return A.reduce((w, H) => w - r[H], L);
  }
  function l(A, L) {
    return A.reduce((w, H) => a(w, L) > 0 ? w.concat([H]) : w, []);
  }
  function h(A) {
    return c.map((L, w) => ({
      start: L - o[w] + 0.5 + A,
      end: L + n - 0.5 + A
    }));
  }
  function p(A, L, w) {
    const H = h(L);
    return A.map((P) => {
      const R = w ? 0 : -e, z = w ? e : 0, y = w ? "end" : "start", T = H[P][y];
      return {
        index: P,
        loopPoint: T,
        slideLocation: ve(-1),
        translate: kt(s, f[P]),
        target: () => g.get() > T ? R : z
      };
    });
  }
  function d() {
    const A = u[0], L = l(t, A);
    return p(L, e, !1);
  }
  function v() {
    const A = n - u[0] - 1, L = l(b, A);
    return p(L, -e, !0);
  }
  function _() {
    return i.every(({
      index: A
    }) => {
      const L = b.filter((w) => w !== A);
      return a(L, n) <= 0.1;
    });
  }
  function S() {
    i.forEach((A) => {
      const {
        target: L,
        translate: w,
        slideLocation: H
      } = A, P = L();
      P !== H.get() && (w.to(P), H.set(P));
    });
  }
  function M() {
    i.forEach((A) => A.translate.clear());
  }
  return {
    canLoop: _,
    clear: M,
    loop: S,
    loopPoints: i
  };
}
function fn(s, n, e) {
  let o, r = !1;
  function c(f) {
    if (!e) return;
    function m(b) {
      for (const t of b)
        if (t.type === "childList") {
          f.reInit(), n.emit("slidesChanged");
          break;
        }
    }
    o = new MutationObserver((b) => {
      r || (Me(e) || e(f, b)) && m(b);
    }), o.observe(s, {
      childList: !0
    });
  }
  function u() {
    o && o.disconnect(), r = !0;
  }
  return {
    init: c,
    destroy: u
  };
}
function hn(s, n, e, o) {
  const r = {};
  let c = null, u = null, g, f = !1;
  function m() {
    g = new IntersectionObserver((l) => {
      f || (l.forEach((h) => {
        const p = n.indexOf(h.target);
        r[p] = h;
      }), c = null, u = null, e.emit("slidesInView"));
    }, {
      root: s.parentElement,
      threshold: o
    }), n.forEach((l) => g.observe(l));
  }
  function b() {
    g && g.disconnect(), f = !0;
  }
  function t(l) {
    return we(r).reduce((h, p) => {
      const d = parseInt(p), {
        isIntersecting: v
      } = r[d];
      return (l && v || !l && !v) && h.push(d), h;
    }, []);
  }
  function i(l = !0) {
    if (l && c) return c;
    if (!l && u) return u;
    const h = t(l);
    return l && (c = h), l || (u = h), h;
  }
  return {
    init: m,
    destroy: b,
    get: i
  };
}
function pn(s, n, e, o, r, c) {
  const {
    measureSize: u,
    startEdge: g,
    endEdge: f
  } = s, m = e[0] && r, b = l(), t = h(), i = e.map(u), a = p();
  function l() {
    if (!m) return 0;
    const v = e[0];
    return $(n[g] - v[g]);
  }
  function h() {
    if (!m) return 0;
    const v = c.getComputedStyle(J(o));
    return parseFloat(v.getPropertyValue(`margin-${f}`));
  }
  function p() {
    return e.map((v, _, S) => {
      const M = !_, x = Ue(S, _);
      return M ? i[_] + b : x ? i[_] + t : S[_ + 1][g] - v[g];
    }).map($);
  }
  return {
    slideSizes: i,
    slideSizesWithGaps: a,
    startGap: b,
    endGap: t
  };
}
function mn(s, n, e, o, r, c, u, g, f) {
  const {
    startEdge: m,
    endEdge: b,
    direction: t
  } = s, i = We(e);
  function a(d, v) {
    return ye(d).filter((_) => _ % v === 0).map((_) => d.slice(_, _ + v));
  }
  function l(d) {
    return d.length ? ye(d).reduce((v, _, S) => {
      const M = J(v) || 0, x = M === 0, A = _ === Se(d), L = r[m] - c[M][m], w = r[m] - c[_][b], H = !o && x ? t(u) : 0, P = !o && A ? t(g) : 0, R = $(w - P - (L + H));
      return S && R > n + f && v.push(_), A && v.push(d.length), v;
    }, []).map((v, _, S) => {
      const M = Math.max(S[_ - 1] || 0);
      return d.slice(M, v);
    }) : [];
  }
  function h(d) {
    return i ? a(d, e) : l(d);
  }
  return {
    groupSlides: h
  };
}
function gn(s, n, e, o, r, c, u) {
  const {
    align: g,
    axis: f,
    direction: m,
    startIndex: b,
    loop: t,
    duration: i,
    dragFree: a,
    dragThreshold: l,
    inViewThreshold: h,
    slidesToScroll: p,
    skipSnaps: d,
    containScroll: v,
    watchResize: _,
    watchSlides: S,
    watchDrag: M,
    watchFocus: x
  } = c, A = 2, L = Qt(), w = L.measure(n), H = e.map(L.measure), P = Ut(f, m), R = P.measureSize(w), z = Jt(R), y = Wt(g, R), T = !t && !!v, E = t || !!v, {
    slideSizes: C,
    slideSizesWithGaps: O,
    startGap: F,
    endGap: q
  } = pn(P, w, H, e, E, r), B = mn(P, R, p, t, w, H, F, q, A), {
    snaps: V,
    snapsAligned: G
  } = sn(P, y, w, H, B), W = -J(V) + J(O), {
    snapsContained: ee,
    scrollContainLimit: pe
  } = tn(R, W, G, v, A), X = T ? ee : G, {
    limit: U
  } = nn(W, X, t), te = wt(Se(X), b, t), Q = te.clone(), N = ye(e), k = ({
    dragHandler: fe,
    scrollBody: Fe,
    scrollBounds: qe,
    options: {
      loop: Ae
    }
  }) => {
    Ae || qe.constrain(fe.pointerDown()), Fe.seek();
  }, D = ({
    scrollBody: fe,
    translate: Fe,
    location: qe,
    offsetLocation: Ae,
    previousLocation: qt,
    scrollLooper: Bt,
    slideLooper: Ht,
    dragHandler: Dt,
    animation: Nt,
    eventHandler: tt,
    scrollBounds: $t,
    options: {
      loop: nt
    }
  }, ot) => {
    const it = fe.settled(), Vt = !$t.shouldConstrain(), rt = nt ? it : it && Vt, st = rt && !Dt.pointerDown();
    st && Nt.stop();
    const Rt = qe.get() * ot + qt.get() * (1 - ot);
    Ae.set(Rt), nt && (Bt.loop(fe.direction()), Ht.loop()), Fe.to(Ae.get()), st && tt.emit("settle"), rt || tt.emit("scroll");
  }, j = zt(o, r, () => k(Ce), (fe) => D(Ce, fe)), Y = 0.68, Z = X[te.get()], ne = ve(Z), ce = ve(Z), se = ve(Z), le = ve(Z), me = Zt(ne, se, ce, le, i, Y), Oe = cn(t, X, W, U, le), Pe = ln(j, te, Q, me, Oe, le, u), Ke = rn(U), Ze = ke(), Ct = hn(n, e, u, h), {
    slideRegistry: et
  } = an(T, v, X, pe, B, N), Ft = un(s, e, et, Pe, me, Ze, u, x), Ce = {
    ownerDocument: o,
    ownerWindow: r,
    eventHandler: u,
    containerRect: w,
    slideRects: H,
    animation: j,
    axis: P,
    dragHandler: Yt(P, s, o, r, le, Xt(P, r), ne, j, Pe, me, Oe, te, u, z, a, l, d, Y, M),
    eventStore: Ze,
    percentOfView: z,
    index: te,
    indexPrevious: Q,
    limit: U,
    location: ne,
    offsetLocation: se,
    previousLocation: ce,
    options: c,
    resizeHandler: Kt(n, u, r, e, P, _, L),
    scrollBody: me,
    scrollBounds: en(U, se, le, me, z),
    scrollLooper: on(W, U, se, [ne, se, ce, le]),
    scrollProgress: Ke,
    scrollSnapList: X.map(Ke.get),
    scrollSnaps: X,
    scrollTarget: Oe,
    scrollTo: Pe,
    slideLooper: dn(P, R, W, C, O, V, X, se, e),
    slideFocus: Ft,
    slidesHandler: fn(n, u, S),
    slidesInView: Ct,
    slideIndexes: N,
    slideRegistry: et,
    slidesToScroll: B,
    target: le,
    translate: kt(P, n)
  };
  return Ce;
}
function vn() {
  let s = {}, n;
  function e(m) {
    n = m;
  }
  function o(m) {
    return s[m] || [];
  }
  function r(m) {
    return o(m).forEach((b) => b(n, m)), f;
  }
  function c(m, b) {
    return s[m] = o(m).concat([b]), f;
  }
  function u(m, b) {
    return s[m] = o(m).filter((t) => t !== b), f;
  }
  function g() {
    s = {};
  }
  const f = {
    init: e,
    emit: r,
    off: u,
    on: c,
    clear: g
  };
  return f;
}
const bn = {
  align: "center",
  axis: "x",
  container: null,
  slides: null,
  containScroll: "trimSnaps",
  direction: "ltr",
  slidesToScroll: 1,
  inViewThreshold: 0,
  breakpoints: {},
  dragFree: !1,
  dragThreshold: 10,
  loop: !1,
  skipSnaps: !1,
  duration: 25,
  startIndex: 0,
  active: !0,
  watchDrag: !0,
  watchResize: !0,
  watchSlides: !0,
  watchFocus: !0
};
function _n(s) {
  function n(c, u) {
    return yt(c, u || {});
  }
  function e(c) {
    const u = c.breakpoints || {}, g = we(u).filter((f) => s.matchMedia(f).matches).map((f) => u[f]).reduce((f, m) => n(f, m), {});
    return n(c, g);
  }
  function o(c) {
    return c.map((u) => we(u.breakpoints || {})).reduce((u, g) => u.concat(g), []).map(s.matchMedia);
  }
  return {
    mergeOptions: n,
    optionsAtMedia: e,
    optionsMediaQueries: o
  };
}
function yn(s) {
  let n = [];
  function e(c, u) {
    return n = u.filter(({
      options: g
    }) => s.optionsAtMedia(g).active !== !1), n.forEach((g) => g.init(c, s)), u.reduce((g, f) => Object.assign(g, {
      [f.name]: f
    }), {});
  }
  function o() {
    n = n.filter((c) => c.destroy());
  }
  return {
    init: e,
    destroy: o
  };
}
function Ye(s, n, e) {
  const o = s.ownerDocument, r = o.defaultView, c = _n(r), u = yn(c), g = ke(), f = vn(), {
    mergeOptions: m,
    optionsAtMedia: b,
    optionsMediaQueries: t
  } = c, {
    on: i,
    off: a,
    emit: l
  } = f, h = P;
  let p = !1, d, v = m(bn, Ye.globalOptions), _ = m(v), S = [], M, x, A;
  function L() {
    const {
      container: N,
      slides: k
    } = _;
    x = (Ne(N) ? s.querySelector(N) : N) || s.children[0];
    const j = Ne(k) ? x.querySelectorAll(k) : k;
    A = [].slice.call(j || x.children);
  }
  function w(N) {
    const k = gn(s, x, A, o, r, N, f);
    if (N.loop && !k.slideLooper.canLoop()) {
      const D = Object.assign({}, N, {
        loop: !1
      });
      return w(D);
    }
    return k;
  }
  function H(N, k) {
    p || (v = m(v, N), _ = b(v), S = k || S, L(), d = w(_), t([v, ...S.map(({
      options: D
    }) => D)]).forEach((D) => g.add(D, "change", P)), _.active && (d.translate.to(d.location.get()), d.animation.init(), d.slidesInView.init(), d.slideFocus.init(Q), d.eventHandler.init(Q), d.resizeHandler.init(Q), d.slidesHandler.init(Q), d.options.loop && d.slideLooper.loop(), x.offsetParent && A.length && d.dragHandler.init(Q), M = u.init(Q, S)));
  }
  function P(N, k) {
    const D = B();
    R(), H(m({
      startIndex: D
    }, N), k), f.emit("reInit");
  }
  function R() {
    d.dragHandler.destroy(), d.eventStore.clear(), d.translate.clear(), d.slideLooper.clear(), d.resizeHandler.destroy(), d.slidesHandler.destroy(), d.slidesInView.destroy(), d.animation.destroy(), u.destroy(), g.clear();
  }
  function z() {
    p || (p = !0, g.clear(), R(), f.emit("destroy"), f.clear());
  }
  function y(N, k, D) {
    !_.active || p || (d.scrollBody.useBaseFriction().useDuration(k === !0 ? 0 : _.duration), d.scrollTo.index(N, D || 0));
  }
  function T(N) {
    const k = d.index.add(1).get();
    y(k, N, -1);
  }
  function E(N) {
    const k = d.index.add(-1).get();
    y(k, N, 1);
  }
  function C() {
    return d.index.add(1).get() !== B();
  }
  function O() {
    return d.index.add(-1).get() !== B();
  }
  function F() {
    return d.scrollSnapList;
  }
  function q() {
    return d.scrollProgress.get(d.offsetLocation.get());
  }
  function B() {
    return d.index.get();
  }
  function V() {
    return d.indexPrevious.get();
  }
  function G() {
    return d.slidesInView.get();
  }
  function W() {
    return d.slidesInView.get(!1);
  }
  function ee() {
    return M;
  }
  function pe() {
    return d;
  }
  function X() {
    return s;
  }
  function U() {
    return x;
  }
  function te() {
    return A;
  }
  const Q = {
    canScrollNext: C,
    canScrollPrev: O,
    containerNode: U,
    internalEngine: pe,
    destroy: z,
    off: a,
    on: i,
    emit: l,
    plugins: ee,
    previousScrollSnap: V,
    reInit: h,
    rootNode: X,
    scrollNext: T,
    scrollPrev: E,
    scrollProgress: q,
    scrollSnapList: F,
    scrollTo: y,
    selectedScrollSnap: B,
    slideNodes: te,
    slidesInView: G,
    slidesNotInView: W
  };
  return H(n, e), setTimeout(() => f.emit("init"), 0), Q;
}
Ye.globalOptions = void 0;
const wn = {
  active: !0,
  breakpoints: {},
  delay: 4e3,
  jump: !1,
  playOnInit: !0,
  stopOnFocusIn: !0,
  stopOnInteraction: !0,
  stopOnMouseEnter: !1,
  stopOnLastSnap: !1,
  rootNode: null
};
function kn(s, n) {
  const e = s.scrollSnapList();
  return typeof n == "number" ? e.map(() => n) : n(e, s);
}
function Sn(s, n) {
  const e = s.rootNode();
  return n && n(e) || e;
}
function Xe(s = {}) {
  let n, e, o, r, c = null, u = 0, g = !1, f = !1, m = !1, b = !1;
  function t(y, T) {
    e = y;
    const {
      mergeOptions: E,
      optionsAtMedia: C
    } = T, O = E(wn, Xe.globalOptions), F = E(O, s);
    if (n = C(F), e.scrollSnapList().length <= 1) return;
    b = n.jump, o = !1, r = kn(e, n.delay);
    const {
      eventStore: q,
      ownerDocument: B
    } = e.internalEngine(), V = !!e.internalEngine().options.watchDrag, G = Sn(e, n.rootNode);
    q.add(B, "visibilitychange", d), V && e.on("pointerDown", _), V && !n.stopOnInteraction && e.on("pointerUp", S), n.stopOnMouseEnter && q.add(G, "mouseenter", M), n.stopOnMouseEnter && !n.stopOnInteraction && q.add(G, "mouseleave", x), n.stopOnFocusIn && e.on("slideFocusStart", p), n.stopOnFocusIn && !n.stopOnInteraction && q.add(e.containerNode(), "focusout", h), n.playOnInit && h();
  }
  function i() {
    e.off("pointerDown", _).off("pointerUp", S).off("slideFocusStart", p), p(), o = !0, g = !1;
  }
  function a() {
    const {
      ownerWindow: y
    } = e.internalEngine();
    y.clearTimeout(u), u = y.setTimeout(P, r[e.selectedScrollSnap()]), c = (/* @__PURE__ */ new Date()).getTime(), e.emit("autoplay:timerset");
  }
  function l() {
    const {
      ownerWindow: y
    } = e.internalEngine();
    y.clearTimeout(u), u = 0, c = null, e.emit("autoplay:timerstopped");
  }
  function h() {
    if (!o) {
      if (v()) {
        m = !0;
        return;
      }
      g || e.emit("autoplay:play"), a(), g = !0;
    }
  }
  function p() {
    o || (g && e.emit("autoplay:stop"), l(), g = !1);
  }
  function d() {
    if (v())
      return m = g, p();
    m && h();
  }
  function v() {
    const {
      ownerDocument: y
    } = e.internalEngine();
    return y.visibilityState === "hidden";
  }
  function _() {
    f || p();
  }
  function S() {
    f || h();
  }
  function M() {
    f = !0, p();
  }
  function x() {
    f = !1, h();
  }
  function A(y) {
    typeof y < "u" && (b = y), h();
  }
  function L() {
    g && p();
  }
  function w() {
    g && h();
  }
  function H() {
    return g;
  }
  function P() {
    const {
      index: y
    } = e.internalEngine(), T = y.clone().add(1).get(), E = e.scrollSnapList().length - 1, C = n.stopOnLastSnap && T === E;
    if (e.canScrollNext() ? e.scrollNext(b) : e.scrollTo(0, b), e.emit("autoplay:select"), C) return p();
    h();
  }
  function R() {
    if (!c) return null;
    const y = r[e.selectedScrollSnap()], T = (/* @__PURE__ */ new Date()).getTime() - c;
    return y - T;
  }
  return {
    name: "autoplay",
    options: s,
    init: t,
    destroy: i,
    play: A,
    stop: L,
    reset: w,
    isPlaying: H,
    timeUntilNext: R
  };
}
Xe.globalOptions = void 0;
function lt(s, n, e) {
  return Math.min(Math.max(s, n), e);
}
function Be(s) {
  return typeof s == "number" && !isNaN(s);
}
function St(s = {}) {
  let r, c = [], u, g = 0, f = 0, m = 0, b = !1, t, i;
  function a(y) {
    r = y;
    const T = r.selectedScrollSnap(), {
      scrollBody: E,
      containerRect: C,
      axis: O
    } = r.internalEngine(), F = O.measureSize(C);
    u = lt(F * 0.75, 200, 500), b = !1, c = r.scrollSnapList().map((q, B) => B === T ? 1 : 0), t = E.settled, i = r.scrollProgress, E.settled = P, r.scrollProgress = R, r.on("select", v).on("slideFocus", h).on("pointerDown", d).on("pointerUp", p), S(), h();
  }
  function l() {
    const {
      scrollBody: y
    } = r.internalEngine();
    y.settled = t, r.scrollProgress = i, r.off("select", v).off("slideFocus", h).off("pointerDown", d).off("pointerUp", p), r.slideNodes().forEach((T) => {
      const E = T.style;
      E.opacity = "", E.transform = "", E.pointerEvents = "", T.getAttribute("style") || T.removeAttribute("style");
    });
  }
  function h() {
    const y = r.selectedScrollSnap();
    x(y, 1);
  }
  function p() {
    b = !1;
  }
  function d() {
    b = !1, g = 0, f = 0;
  }
  function v() {
    const y = r.internalEngine().scrollBody.duration();
    f = y ? 0 : 1, b = !0, y || h();
  }
  function _(y) {
    const {
      axis: T
    } = r.internalEngine();
    return `translate${T.scroll.toUpperCase()}(${T.direction(y)}px)`;
  }
  function S() {
    const {
      translate: y,
      slideLooper: T
    } = r.internalEngine();
    y.clear(), y.toggleActive(!1), T.loopPoints.forEach(({
      translate: E
    }) => {
      E.clear(), E.toggleActive(!1);
    });
  }
  function M(y) {
    const {
      scrollSnaps: T,
      location: E,
      target: C
    } = r.internalEngine();
    !Be(y) || c[y] < 0.5 || (E.set(T[y]), C.set(E));
  }
  function x(y, T) {
    r.scrollSnapList().forEach((C, O) => {
      const F = Math.abs(T), q = c[O], B = O === y, V = B ? q + F : q - F, G = lt(V, 0, 1);
      c[O] = G;
      const W = B && b, ee = r.previousScrollSnap();
      W && (c[ee] = 1 - G), B && L(y, G), A(O);
    });
  }
  function A(y) {
    const T = r.internalEngine().slideRegistry[y], {
      scrollSnaps: E,
      containerRect: C
    } = r.internalEngine(), O = c[y];
    T.forEach((F) => {
      const q = r.slideNodes()[F].style, B = parseFloat(O.toFixed(2)), V = B > 0, G = V ? E[y] : C.width + 2, W = _(G);
      V && (q.transform = W), q.opacity = B.toString(), q.pointerEvents = O > 0.5 ? "auto" : "none", V || (q.transform = W);
    });
  }
  function L(y, T) {
    const {
      index: E,
      dragHandler: C,
      scrollSnaps: O
    } = r.internalEngine(), F = C.pointerDown(), q = 1 / (O.length - 1);
    let B = y, V = F ? r.selectedScrollSnap() : r.previousScrollSnap();
    if (F && B === V) {
      const ee = Math.sign(g) * -1;
      B = V, V = E.clone().set(V).add(ee).get();
    }
    const G = V * q, W = (B - V) * q;
    m = G + W * T;
  }
  function w() {
    const {
      dragHandler: y,
      index: T,
      scrollBody: E
    } = r.internalEngine(), C = r.selectedScrollSnap();
    if (!y.pointerDown()) return C;
    const O = Math.sign(E.velocity()), F = Math.sign(g), q = T.clone().set(C).add(O * -1).get();
    return !O || !F ? null : F === O ? q : C;
  }
  function H(y) {
    const {
      dragHandler: T,
      scrollBody: E
    } = y.internalEngine(), C = T.pointerDown(), O = E.velocity(), F = E.duration(), q = w(), B = !Be(q);
    if (C) {
      if (!O) return;
      g += O, f = Math.abs(O / u), M(q);
    }
    if (!C) {
      if (!F || B) return;
      f += (1 - c[q]) / F, f *= 0.68;
    }
    B || x(q, f);
  }
  function P() {
    const {
      target: y,
      location: T
    } = r.internalEngine(), E = y.get() - T.get(), C = Math.abs(E) >= 1, O = w(), F = !Be(O);
    return H(r), F || C ? !1 : c[O] > 0.999;
  }
  function R() {
    return m;
  }
  return {
    name: "fade",
    options: s,
    init: a,
    destroy: l
  };
}
St.globalOptions = void 0;
function ut() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
class An {
  constructor(n, e, o) {
    this.config = n, this.onFallback = o, this.settings = e, this.mode = e.backgroundMode, this.theme = ut(), this.isMobile = matchMedia(`(max-width: ${n.mobile.breakpoint - 1}px)`).matches, this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches, this.root.id = "ff-media-background", this.root.dataset.theme = this.theme, this.root.setAttribute("aria-hidden", "true"), this.viewport.className = "ff-wallpaper-viewport", this.container.className = "ff-wallpaper-container", this.overlay.className = "ff-background-overlay", this.overlay.style.setProperty("--ff-overlay", String(e.overlayOpacity)), this.viewport.append(this.container), this.root.append(this.viewport, this.overlay), document.body.prepend(this.root), this.createSlides(), this.themeObserver = new MutationObserver(() => this.handleThemeChange()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.onScroll, { passive: !0 }), this.applyMode(this.allowedMode(this.mode)), this.updateRecede();
  }
  root = document.createElement("div");
  viewport = document.createElement("div");
  container = document.createElement("div");
  overlay = document.createElement("div");
  embla;
  autoplay;
  video;
  hls;
  loadTimer;
  mode;
  theme;
  settings;
  isMobile;
  reducedMotion;
  onVisibility = () => this.handleVisibility();
  onScroll = () => this.scheduleRecede();
  themeObserver;
  recedeFrame;
  recede = -1;
  updateSettings(n) {
    const e = n.carousel !== this.settings.carousel;
    this.settings = n, this.overlay.style.setProperty("--ff-overlay", String(n.overlayOpacity)), e && this.rebuildSlides(), this.applyMode(this.allowedMode(n.backgroundMode));
  }
  getMode() {
    return this.mode;
  }
  destroy() {
    this.themeObserver.disconnect(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("scroll", this.onScroll), window.removeEventListener("resize", this.onScroll), this.recedeFrame !== void 0 && cancelAnimationFrame(this.recedeFrame), this.destroyVideo(), this.embla?.destroy(), this.root.remove();
  }
  handleThemeChange() {
    const n = ut();
    n !== this.theme && (this.theme = n, this.root.dataset.theme = n, this.config.background.lightWallpapers?.length && this.rebuildSlides());
  }
  rebuildSlides() {
    this.embla?.destroy(), this.embla = void 0, this.autoplay = void 0, this.container.replaceChildren(), this.createSlides();
  }
  allowedMode(n) {
    return Tn(n, {
      enabled: this.config.background.video.enabled,
      userEnabled: this.settings.video,
      mobileBlocked: this.isMobile && !this.config.mobile.video,
      reducedMotion: this.reducedMotion
    });
  }
  createSlides() {
    const n = this.reducedMotion || this.isMobile && !this.config.mobile.carousel, e = xn(this.config.background, this.theme), o = n ? e.slice(0, 1) : e;
    for (const [u, g] of o.entries()) {
      const f = document.createElement("div");
      f.className = "ff-wallpaper-slide";
      const m = document.createElement("img");
      m.src = g.src, m.alt = g.alt, m.decoding = "async", m.loading = u === 0 ? "eager" : "lazy", m.addEventListener("error", () => f.classList.add("is-failed"), { once: !0 }), f.append(m), this.container.append(f);
    }
    const r = o.length > 1 && this.settings.carousel && !this.reducedMotion && (!this.isMobile || this.config.mobile.carousel), c = [St()];
    r ? (this.autoplay = Xe({ delay: this.config.background.intervalMs, stopOnInteraction: !1 }), c.push(this.autoplay)) : this.autoplay = void 0, this.embla = Ye(this.viewport, { loop: !0 }, c);
  }
  applyMode(n) {
    this.mode = n, this.root.dataset.mode = n, n === "video" ? this.createVideo() : this.destroyVideo();
  }
  createVideo() {
    if (this.video) return;
    const n = document.createElement("video");
    n.className = "ff-background-video", n.muted = !0, n.loop = !0, n.autoplay = !0, n.playsInline = !0, n.preload = "metadata", n.poster = this.config.background.video.poster;
    const e = this.config.background.video.sources.find(
      (o) => o.src.toLowerCase().includes(".m3u8")
    );
    if (e) this.attachHls(n, e.src);
    else
      for (const o of this.config.background.video.sources) {
        const r = document.createElement("source");
        r.src = o.src, r.type = o.type, n.append(r);
      }
    n.addEventListener("playing", () => this.clearTimer(), { once: !0 }), n.addEventListener("error", () => this.fallbackToWallpaper(), { once: !0 }), this.loadTimer = window.setTimeout(
      () => this.fallbackToWallpaper(),
      this.config.background.video.timeoutMs
    ), this.root.insertBefore(n, this.overlay), this.video = n, n.play().catch(() => this.fallbackToWallpaper());
  }
  async attachHls(n, e) {
    if (n.canPlayType("application/vnd.apple.mpegurl")) {
      n.src = e;
      return;
    }
    const { default: o } = await import("./hls-DoAwJBhU.js");
    if (!o.isSupported() || this.video !== n) return this.fallbackToWallpaper();
    const r = new o({ enableWorker: !0 });
    r.loadSource(e), r.attachMedia(n), r.on(o.Events.ERROR, (c, u) => {
      u.fatal && this.fallbackToWallpaper();
    }), this.hls = r;
  }
  fallbackToWallpaper() {
    this.applyMode("wallpaper"), this.onFallback();
  }
  destroyVideo() {
    this.clearTimer(), this.hls?.destroy(), this.hls = void 0, this.video && (this.video.pause(), this.video.removeAttribute("src"), this.video.querySelectorAll("source").forEach((n) => n.remove()), this.video.load(), this.video.remove(), this.video = void 0);
  }
  clearTimer() {
    this.loadTimer !== void 0 && window.clearTimeout(this.loadTimer), this.loadTimer = void 0;
  }
  scheduleRecede() {
    this.recedeFrame === void 0 && (this.recedeFrame = requestAnimationFrame(() => {
      this.recedeFrame = void 0, this.updateRecede();
    }));
  }
  // Set on the stage root rather than :root so a scroll frame only restyles the stage.
  updateRecede() {
    const n = document.querySelector("#page-header, #home_top"), e = Ln(window.scrollY, n?.offsetHeight || window.innerHeight);
    e !== this.recede && (this.recede = e, this.root.style.setProperty("--recede", String(e)));
  }
  handleVisibility() {
    document.hidden ? this.autoplay?.stop() : this.autoplay?.play(), this.video && (document.hidden ? this.video.pause() : this.mode === "video" && this.video.play().catch(() => this.fallbackToWallpaper()));
  }
}
function Tn(s, n) {
  return s === "video" && (!n.enabled || !n.userEnabled || n.mobileBlocked || n.reducedMotion) ? "wallpaper" : s;
}
function xn(s, n) {
  return n === "light" && s.lightWallpapers?.length ? s.lightWallpapers : s.wallpapers;
}
function Ln(s, n) {
  const e = Math.min(Math.max(s / Math.max(n, 1), 0), 1);
  return Math.round(e * 100) / 100;
}
const At = "blog-experience:v1", Tt = "blog-music:v1", xt = "blog-locale:v1";
function Mn(s) {
  try {
    const n = JSON.parse(localStorage.getItem(At) ?? "null");
    return !n || n.schema !== 1 ? s : {
      ...s,
      ...n,
      schema: 1,
      minimal: !!(n.minimal ?? s.minimal ?? !1),
      overlayOpacity: Lt(Number(n.overlayOpacity ?? s.overlayOpacity), 0, 0.85)
    };
  } catch {
    return s;
  }
}
function En(s) {
  try {
    localStorage.setItem(At, JSON.stringify(s));
  } catch {
  }
}
function In(s, n) {
  try {
    const e = JSON.parse(localStorage.getItem(Tt) ?? "null");
    return {
      trackId: e?.trackId,
      volume: Lt(Number(e?.volume ?? s), 0, 1),
      order: e?.order ?? n,
      seek: Math.max(0, Number(e?.seek ?? 0))
    };
  } catch {
    return { volume: s, order: n, seek: 0 };
  }
}
function On(s) {
  try {
    localStorage.setItem(Tt, JSON.stringify(s));
  } catch {
  }
}
function Pn() {
  try {
    return localStorage.getItem(xt) ?? void 0;
  } catch {
    return;
  }
}
function Cn(s) {
  try {
    localStorage.setItem(xt, s);
  } catch {
  }
}
function Lt(s, n, e) {
  return Math.min(e, Math.max(n, s));
}
const Fn = "takina-live2d-position-v1";
function qn() {
  try {
    localStorage.removeItem(Fn);
  } catch {
  }
}
const Ee = "en", he = {
  "media.play": "Play",
  "media.pause": "Pause",
  "media.openPlayer": "Open music player",
  "media.closePlayer": "Close music player",
  "bento.label": "Highlights",
  "bento.featured.eyebrow": "Featured Project",
  "bento.featured.title": "High-Performance Self-Hosted Speedtest Architecture",
  "bento.featured.description": "Browser-side measurement in Web Workers, HAProxy TLS termination and Redis rate limiting, tuned for gigabit local links.",
  "bento.featured.technologies": "Technologies",
  "bento.featured.latencyChart": "Latency trending down from {from} to {to} milliseconds",
  "bento.featured.latencyUnit": "ms p50",
  "bento.featured.throughputUnit": "Mbps",
  "bento.featured.cta": "Read the architecture",
  "bento.bio.eyebrow": "About Me",
  "bento.bio.name": "Takina",
  "bento.bio.tagline": "CS Undergrad @ BJTU · Java / Linux / AI Infra",
  "bento.bio.description": "Writing Java backends, Linux tools, self-hosted services, and LLM eval harnesses.",
  "bento.bio.focusLabel": "Interests",
  "bento.bio.focus.distributedSystems": "Java / Spring",
  "bento.bio.focus.frontendCraft": "AI Infra & Eval",
  "bento.bio.focus.webPerformance": "Linux & Self-Hosting",
  "bento.bio.linksLabel": "Profile links",
  "bento.bio.github": "GitHub",
  "bento.bio.projects": "Projects",
  "bento.bio.about": "About",
  "bento.audio.eyebrow": "Now Playing",
  "bento.audio.idleTitle": "Ambient soundtrack",
  "bento.audio.playing": "Playing",
  "bento.audio.paused": "Paused",
  "bento.audio.unavailable": "Audio unavailable",
  "bento.audio.player": "Player",
  "bento.writing.eyebrow": "Recent Writing",
  "bento.writing.archive": "Archive →",
  "bento.writing.epigraph": "“Make it work, make it right, make it fast.”",
  "bento.writing.epigraphAuthor": "Kent Beck",
  "bento.writing.browseAll": "Browse all articles",
  "bento.writing.untitled": "Untitled",
  "dock.label": "Quick controls",
  "dock.background.label": "Video background",
  "dock.background.video": "Video background (switch to wallpaper)",
  "dock.background.wallpaper": "Wallpaper background (switch to video)",
  "dock.background.unavailable": "Video background unavailable",
  "dock.theme.label": "Dark theme",
  "dock.theme.toLight": "Switch to light theme",
  "dock.theme.toDark": "Switch to dark theme",
  "dock.top": "Back to top",
  "dock.companion.label": "Takina companion",
  "dock.companion.call": "Call Takina",
  "dock.companion.dismiss": "Dismiss Takina",
  "music.title": "Music Player",
  "music.hint": "Click to play",
  "music.ready": "Ready",
  "music.instrumental": "Instrumental",
  "music.coverAlt": "Current Track Cover",
  "music.togglePlaylist": "Toggle playlist",
  "music.progress": "Track progress",
  "music.previous": "Previous Track",
  "music.next": "Next Track",
  "music.volume": "Volume",
  "music.playlist": "Playlist",
  "music.order.toggle": "Toggle Playback Mode",
  "music.order.current": "Playback Mode: {mode}",
  "music.order.list": "list",
  "music.order.loop": "loop",
  "music.order.single": "single",
  "music.order.random": "random",
  "settings.trigger": "Visual & Motion Settings",
  "settings.title": "Atmosphere & Motion",
  "settings.minimal": "Minimal Reading Mode",
  "settings.video": "Background Video",
  "settings.carousel": "Wallpaper Carousel",
  "settings.effects": "Ambient Effects",
  "settings.live2d": "Companion Widget (Off by default)",
  "settings.overlay": "Overlay Dimming",
  "settings.mode.wallpaper": "Wallpaper",
  "settings.mode.video": "Video",
  "settings.language": "Language",
  "live2d.dragTitle": "Drag companion",
  "live2d.canvasLabel": "Companion widget: drag to reposition, hover or focus to toggle expression",
  "live2d.loadFailed": "Live2D failed to load, downgraded gracefully.",
  "live2d.unavailable": "Companion widget unavailable, other features unaffected.",
  "quotes.source": "《{work}》 · {character}",
  "quotes.sourceTitle": "View quote source and original work",
  "app.initFailed": "Dynamic experience failed to initialize, running in fallback mode.",
  "nav.home": "Home",
  "nav.articles": "Articles",
  "nav.archives": "Archives",
  "nav.categories": "Categories",
  "nav.tags": "Tags",
  "nav.projects": "Projects",
  "nav.community": "Community",
  "nav.links": "Links",
  "nav.profile": "Profile",
  "nav.music": "Music",
  "nav.about": "About",
  "nav.backHome": "Back to home",
  "nav.backToTop": "Back to top",
  "nav.randomPost": "Random post",
  "nav.search": "Search",
  "nav.langToggle": "中文",
  "nav.switchLang": "Switch language to Chinese",
  "nav.rss": "Atom / RSS Feed",
  "nav.minimalOn": "Enable Minimal Reading Mode",
  "nav.minimalOff": "Exit Minimal Reading Mode",
  "sidebar.function": "Function",
  "sidebar.displayMode": "Display mode",
  "sidebar.tags": "Tags",
  "categoryBar.featured": "Featured",
  "categoryBar.featuredTip": "View all recommended posts",
  "categoryBar.allPosts": "All posts",
  "categoryBar.allPostsTip": "View all posts",
  "categoryBar.more": "More",
  "categoryBar.moreTip": "View all categories",
  "categoryBar.categoryTip": "View posts in {name}",
  "aside.greeting.morning": "✨ Good morning, ready for a new day",
  "aside.greeting.noon": "🍲 Lunch break",
  "aside.greeting.afternoon": "🌞 Good afternoon",
  "aside.greeting.night": "🌙 Welcome back into the night",
  "aside.greeting.goodnight": "Good night 😴",
  "aside.greeting.longTimeNoSee": "Long time no see, {name}",
  "aside.greeting.welcomeBack": "Welcome back, {name}",
  "aside.avatarAlt": "Avatar",
  "aside.bioDescription": "Writing Java backends, Linux tools, and self-hosted build notes.",
  "aside.bioTagline": "CS undergrad at BJTU · Java / Linux / AI Infra",
  "aside.recentPosts": "Recent posts",
  "aside.postsCount": "Posts:",
  "aside.runtime": "Runtime:",
  "aside.lastUpdate": "Last update:",
  "aside.daysUnit": "{count} days",
  "time.justNow": "now",
  "time.minutesAgo": "{count} minutes ago",
  "time.hoursAgo": "{count} hours ago",
  "time.daysAgo": "{count} days ago",
  "time.monthsAgo": "{count} months ago",
  "post.new": "New",
  "post.unread": "Unread",
  "post.toc": "Contents",
  "post.words": "{count} words",
  "post.readingTime": "{minutes} min read",
  "footer.navigation": "Navigation",
  "footer.resources": "Resources",
  "footer.archives": "Archives",
  "footer.projects": "Projects",
  "footer.tags": "Tags",
  "footer.about": "About",
  "footer.credits": "Credits",
  "footer.copyright": "© {years} By",
  "footer.framework": "Framework: {name}",
  "footer.theme": "Theme: {name}",
  "visits.label": "Site visits",
  "visits.today": "Today’s visits",
  "visits.total": "Total visits",
  "visits.unit": "views",
  "visits.loading": "Loading visit counts…",
  "visits.ready": "Site-wide page views · Busuanzi",
  "visits.local": "Local previews are not counted. Visit counts appear on the public domain.",
  "visits.unavailable": "Visit counts are temporarily unavailable.",
  "pages.comments": "Comment on the server edition"
}, Bn = /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i, K = /* @__PURE__ */ new Map([[Ee, { label: "English", messages: {} }]]), Ve = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set();
let ue = Ee, dt = 0;
function Qe(s) {
  const n = s.trim().replace(/_/g, "-");
  if (!Bn.test(n)) throw new TypeError(`Invalid locale code: "${s}"`);
  return n.split("-").map((e, o) => o === 0 ? e.toLowerCase() : e.length === 2 ? e.toUpperCase() : e.length === 4 ? e[0].toUpperCase() + e.slice(1).toLowerCase() : e.toLowerCase()).join("-");
}
function Mt(s) {
  const n = {};
  if (!s || typeof s != "object") return n;
  for (const [e, o] of Object.entries(s))
    e in he && typeof o == "string" && (n[e] = o);
  return n;
}
function Et() {
  Re.forEach((s) => {
    try {
      s();
    } catch (n) {
      console.error(n);
    }
  });
}
function It() {
  Ve.forEach((s) => {
    try {
      s(ue);
    } catch (n) {
      console.error(n);
    }
  });
}
function ft(s, n, e = {}) {
  const o = Qe(s), r = K.get(o);
  K.set(o, {
    ...r,
    label: n || r?.label || o,
    messages: { ...r?.messages, ...Mt(e) }
  }), Et(), Je().includes(o) && It();
}
function Hn(s) {
  const n = Qe(s.code), e = K.get(n);
  K.set(n, {
    ...e,
    label: s.label || e?.label || n,
    messages: e?.messages ?? {},
    load: () => Vn(s.url)
  }), Et();
}
function Ot() {
  return [...K].map(([s, n]) => ({ code: s, label: n.label }));
}
function oe() {
  return ue;
}
function Ie(s) {
  return be(s, !0);
}
async function be(s, n) {
  const e = je(s);
  if (!e) return !1;
  const o = ++dt;
  let r = !1;
  const [c, ...u] = Je(e).map((f) => Dn(f)), g = Promise.all(u.map((f) => f.catch(() => !1)));
  try {
    r = await c;
  } catch (f) {
    return console.warn(`Locale "${e}" could not be loaded, keeping "${ue}".`, f), !1;
  }
  return r = (await g).includes(!0) || r, o !== dt ? !1 : (n && Cn(e), typeof document < "u" && (document.documentElement.lang = e), e === ue && !r || (ue = e, It()), !0);
}
function Dn(s) {
  const n = K.get(s);
  return n?.load ? (n.pending ??= n.load().then((e) => {
    const o = e && typeof e == "object" && "messages" in e ? e.messages : e, r = K.get(s);
    return r.pack = Mt(o), delete r.load, delete r.pending, !0;
  }, (e) => {
    throw delete K.get(s)?.pending, e;
  }), n.pending) : Promise.resolve(!1);
}
function Je(s = ue) {
  return [.../* @__PURE__ */ new Set([s, Pt(s), Ee])];
}
function je(s) {
  let n;
  try {
    n = Qe(s);
  } catch {
    return;
  }
  if (K.has(n)) return n;
  const e = Pt(n);
  return K.has(e) ? e : void 0;
}
function Pt(s) {
  return s.split("-")[0];
}
function re(s) {
  return Ve.add(s), () => Ve.delete(s);
}
function Nn(s) {
  return Re.add(s), () => Re.delete(s);
}
function ht(s, n) {
  return n ? s.replace(/\{(\w+)\}/g, (e, o) => Object.hasOwn(n, o) ? String(n[o]) : e) : s;
}
function I(s, n) {
  for (const e of Je()) {
    const o = K.get(e), r = o?.messages[s] ?? o?.pack?.[s];
    if (r !== void 0) return ht(r, n);
  }
  return ht(he[s] ?? s, n);
}
function ie(s) {
  s.setAttribute("lang", ue);
  const n = [s, ...s.querySelectorAll("[data-i18n], [data-i18n-attr]")];
  for (const e of n) {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) continue;
    const o = $n(e.dataset.i18nParams), r = e.dataset.i18n;
    r && r in he && (e.textContent = I(r, o));
    for (const c of e.dataset.i18nAttr?.split(";") ?? []) {
      const [u, g] = c.split(":").map((f) => f.trim());
      u && g && g in he && e.setAttribute(u, I(g, o));
    }
  }
}
function $n(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
async function Vn(s) {
  const n = await fetch(s, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(6e3)
  });
  if (!n.ok) throw new Error(`Locale request failed: ${n.status}`);
  return n.json();
}
function Rn() {
  if (typeof navigator > "u" || /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|embedly/i.test(navigator.userAgent ?? ""))
    return;
  const s = navigator.languages?.length ? navigator.languages : navigator.language ? [navigator.language] : [];
  for (const n of s) {
    const e = je(n);
    if (e) return e;
    if (/^zh\b/i.test(n)) {
      const o = je("zh-CN");
      if (o) return o;
    }
  }
}
async function jn(s = {}) {
  const n = typeof window > "u" ? void 0 : window.__NOVA_LOCALES__;
  for (const [o, r] of Object.entries(n ?? {}))
    try {
      ft(o, r.label, r.messages);
    } catch (c) {
      console.warn("Ignoring invalid injected locale pack.", c);
    }
  for (const o of s.locales ?? [])
    try {
      Hn(o);
    } catch (r) {
      console.warn("Ignoring invalid locale pack entry.", r);
    }
  typeof window < "u" && (window.__NOVA_I18N__ = { registerLocale: ft, setLocale: Ie, getLocale: oe, listLocales: Ot, t: I });
  const e = Pn();
  if (!(e && await be(e, !1))) {
    if (s.defaultLocale === "auto") {
      const o = Rn();
      if (o && await be(o, !1)) return;
    } else if (s.defaultLocale && await be(s.defaultLocale, !1)) return;
    await be(Ee, !1);
  }
}
const Gn = 3;
function Te(s) {
  return oe().toLowerCase().startsWith("zh") ? s["zh-CN"] : s.en;
}
function ae(s) {
  return s.replace(/[&<>"']/g, (n) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[n]);
}
class Wn {
  constructor(n, e, o) {
    this.homePath = n, this.music = e, this.projects = o;
  }
  root;
  unsubscribeMusic;
  unsubscribeLocale;
  snapshot;
  /** Mount on home, unmount elsewhere. Safe to call repeatedly. */
  refresh() {
    if (!this.isHome()) {
      this.unmount();
      return;
    }
    const n = document.querySelector("#home_top");
    n && (this.root?.isConnected && n.contains(this.root) || (this.unmount(), this.mount(n)));
  }
  unmount() {
    this.unsubscribeMusic?.(), this.unsubscribeMusic = void 0, this.unsubscribeLocale?.(), this.unsubscribeLocale = void 0, this.snapshot = void 0, this.root?.removeEventListener("click", this.onClick), this.root?.remove(), this.root = void 0;
  }
  destroy() {
    this.unmount();
  }
  /** Re-read post metadata from #recent-posts after ThemeTranslator updates relative dates. */
  refreshPosts() {
    const n = this.root?.querySelector(".ff-bento-posts");
    n && (n.replaceChildren(), this.renderPosts(n), ie(n));
  }
  isHome() {
    return (window.location.pathname.replace(/\/+$/, "") || "/") === (this.homePath.replace(/\/+$/, "") || "/");
  }
  resolveUrl(n) {
    if (/^https?:\/\//i.test(n)) return n;
    const e = this.homePath.replace(/\/+$/, "");
    return e ? n.startsWith(`${e}/`) || n === e ? n : `${e}${n.startsWith("/") ? n : `/${n}`}` : n.startsWith("/") ? n : `/${n}`;
  }
  featuredProject() {
    const n = this.projects?.items ?? [];
    return n.find((e) => e.featured) ?? n[0];
  }
  mount(n) {
    const e = document.createElement("section");
    e.className = "ff-bento", e.dataset.i18nAttr = "aria-label:bento.label";
    const o = this.featuredProject(), r = this.resolveUrl(o?.url ?? "/blog/posts/speedtest-architecture/"), c = /^https?:\/\//i.test(r) ? ' target="_blank" rel="noopener noreferrer"' : "", g = (o?.tags?.length ? o.tags : ["WebWorker", "HAProxy TLS", "Redis"]).map((p) => `<li>${ae(p)}</li>`).join(""), f = this.resolveUrl("/blog/media/takina/avatar.png"), m = this.resolveUrl("/blog/archives/"), b = this.resolveUrl("/blog/projects/"), t = this.resolveUrl("/blog/about/"), i = this.projects?.profile?.github ?? "https://github.com/Tak1naa";
    e.innerHTML = `
      <article class="ff-bento-card ff-bento-featured">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.featured.eyebrow"></span><span class="ff-bento-dot" aria-hidden="true"></span></header>
        <h2 class="ff-bento-title">
          <a href="${ae(r)}"${c} data-bento-featured="title" data-i18n="bento.featured.title"></a>
        </h2>
        <p class="ff-bento-text" data-bento-featured="summary" data-i18n="bento.featured.description"></p>
        <ul class="ff-bento-badges" data-i18n-attr="aria-label:bento.featured.technologies">${g}</ul>
        <dl class="ff-bento-specs" data-bento-featured="metrics"></dl>
        <a class="ff-bento-link" href="${ae(r)}"${c}><span data-bento-featured="cta" data-i18n="bento.featured.cta"></span> <span aria-hidden="true">→</span></a>
      </article>

      <article class="ff-bento-card ff-bento-bio">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.bio.eyebrow"></span></header>
        <div class="ff-bento-profile">
          <img src="${ae(f)}" alt="" width="48" height="48" loading="lazy">
          <div><h2 class="ff-bento-title" data-i18n="bento.bio.name"></h2><p class="ff-bento-muted" data-i18n="bento.bio.tagline"></p></div>
        </div>
        <p class="ff-bento-text" data-i18n="bento.bio.description"></p>
        <ul class="ff-bento-focus" data-i18n-attr="aria-label:bento.bio.focusLabel">
          <li data-i18n="bento.bio.focus.distributedSystems"></li><li data-i18n="bento.bio.focus.frontendCraft"></li><li data-i18n="bento.bio.focus.webPerformance"></li>
        </ul>
        <nav class="ff-bento-profile-links" data-i18n-attr="aria-label:bento.bio.linksLabel">
          <a href="${ae(i)}" target="_blank" rel="noopener noreferrer" data-i18n="bento.bio.github"></a>
          <a href="${ae(b)}" data-i18n="bento.bio.projects"></a>
          <a href="${ae(t)}" data-i18n="bento.bio.about"></a>
        </nav>
      </article>

      <article class="ff-bento-card ff-bento-audio" data-state="idle">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.audio.eyebrow"></span>
          <span class="ff-bento-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </header>
        <div class="ff-bento-track">
          <strong data-bento="title"></strong>
          <span class="ff-bento-muted" data-bento="artists"></span>
        </div>
        <div class="ff-bento-audio-controls">
          <button type="button" data-bento="play">▶</button>
          <button type="button" data-bento="open" aria-controls="ff-music-player" aria-expanded="false" data-i18n="bento.audio.player"></button>
        </div>
      </article>

      <article class="ff-bento-card ff-bento-writing">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.writing.eyebrow"></span><a href="${ae(m)}" data-i18n="bento.writing.archive"></a></header>
        <blockquote class="ff-bento-epigraph"><span data-i18n="bento.writing.epigraph"></span><cite data-i18n="bento.writing.epigraphAuthor"></cite></blockquote>
        <ol class="ff-bento-posts"></ol>
      </article>`, this.renderPosts(e.querySelector(".ff-bento-posts")), e.addEventListener("click", this.onClick);
    const a = e.querySelector(".ff-bento-audio"), l = () => {
      ie(e), this.renderFeatured(e, o), this.renderMusic(a);
    };
    l(), this.unsubscribeLocale = re(l), this.music ? this.unsubscribeMusic = this.music.subscribe((p) => {
      this.snapshot = p, this.renderMusic(a);
    }) : a.querySelectorAll("button").forEach((p) => {
      p.disabled = !0;
    });
    const h = n.querySelector(":scope > .ff-hero-copy");
    h ? h.after(e) : n.prepend(e), this.root = e;
  }
  renderFeatured(n, e) {
    const o = n.querySelector('[data-bento-featured="metrics"]');
    if (!e) {
      o && (o.hidden = !0);
      return;
    }
    const r = n.querySelector('[data-bento-featured="title"]'), c = n.querySelector('[data-bento-featured="summary"]'), u = n.querySelector('[data-bento-featured="cta"]');
    r && (r.textContent = Te(e.title)), c && (c.textContent = Te(e.summary)), u && (u.textContent = Te(e.cta)), o && (e.metrics?.length ? (o.hidden = !1, o.replaceChildren(...e.metrics.map((g) => {
      const f = document.createElement("div"), m = document.createElement("dt");
      m.textContent = Te(g.label);
      const b = document.createElement("dd");
      return b.textContent = g.value, f.append(b, m), f;
    }))) : (o.hidden = !0, o.replaceChildren()));
  }
  /** Recent posts come from the rendered home list, so the grid never drifts from the content. */
  renderPosts(n) {
    const e = this.collectPosts();
    if (!e.length) {
      const o = document.createElement("li"), r = document.createElement("a");
      r.href = this.resolveUrl("/blog/archives/"), r.dataset.i18n = "bento.writing.browseAll", o.append(r), n.append(o);
      return;
    }
    for (const o of e) {
      const r = document.createElement("li"), c = document.createElement("a");
      c.href = o.href, c.textContent = o.title;
      const u = document.createElement("span");
      if (u.className = "ff-bento-meta", o.date) {
        const g = document.createElement("time");
        g.textContent = o.date, o.datetime && (g.dateTime = o.datetime), u.append(g);
      }
      for (const g of o.tags.slice(0, 2)) {
        const f = document.createElement("span");
        f.textContent = `#${g}`, u.append(f);
      }
      r.append(c, u), n.append(r);
    }
  }
  collectPosts() {
    const n = document.querySelectorAll("#recent-posts .recent-post-item"), e = [];
    for (const o of n) {
      const r = o.querySelector("a.article-title");
      if (!r?.href) continue;
      const c = o.querySelector(".post-meta-date time");
      if (e.push({
        title: r.title || r.textContent?.trim() || I("bento.writing.untitled"),
        href: r.getAttribute("href") ?? r.href,
        date: c?.textContent?.trim() || void 0,
        datetime: c?.getAttribute("datetime") ?? void 0,
        tags: [...o.querySelectorAll(".article-meta__tags")].map((u) => u.textContent?.replace(/^#/, "").trim() ?? "").filter(Boolean)
      }), e.length === Gn) break;
    }
    return e;
  }
  /** Before the player reports (or without one), the card shows its idle copy. */
  renderMusic(n) {
    const e = this.snapshot, o = n.querySelector("[data-bento=title]"), r = n.querySelector("[data-bento=artists]"), c = n.querySelector("[data-bento=play]"), u = n.querySelector("[data-bento=open]");
    if (!e) {
      n.dataset.state = this.music ? "idle" : "offline", o.textContent = I("bento.audio.idleTitle"), r.textContent = I(this.music ? "bento.audio.paused" : "bento.audio.unavailable"), c.setAttribute("aria-label", I("media.play")), u.setAttribute("aria-label", I("media.openPlayer"));
      return;
    }
    n.dataset.state = e.playing ? "playing" : "idle", o.textContent = e.title, r.textContent = e.artists || I(e.playing ? "bento.audio.playing" : "bento.audio.paused"), c.textContent = e.playing ? "⏸" : "▶", c.setAttribute("aria-label", I(e.playing ? "media.pause" : "media.play")), u.setAttribute("aria-expanded", String(e.open)), u.setAttribute("aria-label", I(e.open ? "media.closePlayer" : "media.openPlayer"));
  }
  onClick = (n) => {
    const e = n.target.closest("button[data-bento]");
    !e || e.disabled || !this.music || (e.dataset.bento === "play" && this.music.toggle(), e.dataset.bento === "open" && this.music.setOpen(!this.music.isOpen()));
  };
}
const zn = 160, Un = 12;
class Yn {
  constructor(n, e) {
    this.actions = n, this.music = e, this.root.className = "ff-dock", this.root.dataset.i18nAttr = "aria-label:dock.label", this.root.innerHTML = `
      <div class="ff-dock-slot ff-dock-audio" data-slot="audio">
        <button type="button" data-dock="play" data-i18n-attr="aria-label:media.play">▶</button>
        <div class="ff-dock-marquee"><span></span></div>
        <button type="button" data-dock="expand" data-i18n-attr="aria-label:media.openPlayer"
          aria-controls="ff-music-player" aria-expanded="false">⌃</button>
      </div>
      <div class="ff-dock-slot" data-slot="atmosphere">
        <button type="button" data-dock="background" data-i18n-attr="aria-label:dock.background.label" aria-pressed="false">◉</button>
        <button type="button" data-dock="theme" data-i18n-attr="aria-label:dock.theme.label" aria-pressed="false">☾</button>
      </div>
      <div class="ff-dock-slot" data-slot="top">
        <button type="button" data-dock="top" data-i18n-attr="aria-label:dock.top">↑</button>
      </div>
      <div class="ff-dock-slot" data-slot="companion">
        <button type="button" data-dock="companion" data-i18n-attr="aria-label:dock.companion.label" aria-pressed="false">
          <img alt="" src="/blog/media/takina/avatar.png" width="28" height="28">
        </button>
      </div>`, e || this.root.querySelector("[data-slot=audio]")?.remove(), document.body.append(this.root), this.root.addEventListener("click", this.onClick), this.root.addEventListener("transitionend", this.onTransitionEnd), document.addEventListener("keydown", this.onKeydown), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.notifyMove, { passive: !0 }), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), ie(this.root), this.syncTheme(), this.unsubscribeLocale = re(() => this.renderLocale()), e && (e.setDocked(!0), this.unsubscribeMusic = e.subscribe((o) => {
      this.snapshot = o, this.renderMusic();
    }));
  }
  root = document.createElement("nav");
  moveListeners = /* @__PURE__ */ new Set();
  reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  themeObserver;
  unsubscribeMusic;
  unsubscribeLocale;
  state;
  snapshot;
  hidden = !1;
  lastScrollY = window.scrollY;
  travel = 0;
  scrollFrame;
  /** The capsule's live box (including the hide transform) for anything perched on it. */
  anchor() {
    return this.root.isConnected ? this.root.getBoundingClientRect() : null;
  }
  onMove(n) {
    return this.moveListeners.add(n), () => this.moveListeners.delete(n);
  }
  sync(n) {
    this.state = n;
    const e = this.button("background");
    if (e) {
      const r = n.backgroundMode === "video";
      e.disabled = !n.videoAvailable, e.textContent = r ? "◉" : "▦", e.setAttribute("aria-pressed", String(r)), e.title = I(n.videoAvailable ? r ? "dock.background.video" : "dock.background.wallpaper" : "dock.background.unavailable");
    }
    const o = this.button("companion");
    o && (o.closest(".ff-dock-slot").hidden = !n.companionAvailable, o.setAttribute("aria-pressed", String(n.companion)), o.title = I(n.companion ? "dock.companion.dismiss" : "dock.companion.call")), this.root.classList.toggle("has-companion", n.companionAvailable && n.companion), this.notifyMove();
  }
  /** PJAX lifecycle hook: re-attach if needed and reveal the dock on the new page. */
  refresh() {
    this.root.isConnected || document.body.append(this.root), this.lastScrollY = window.scrollY, this.travel = 0, this.setHidden(!1), this.updateMarquee();
  }
  destroy() {
    this.root.removeEventListener("click", this.onClick), this.root.removeEventListener("transitionend", this.onTransitionEnd), document.removeEventListener("keydown", this.onKeydown), window.removeEventListener("scroll", this.onScroll), window.removeEventListener("resize", this.notifyMove), this.scrollFrame !== void 0 && cancelAnimationFrame(this.scrollFrame), this.themeObserver.disconnect(), this.unsubscribeLocale(), this.unsubscribeMusic?.(), this.music?.setDocked(!1), this.moveListeners.clear(), this.root.remove();
  }
  onClick = (n) => {
    const e = n.target.closest("[data-dock]");
    if (!e || e.disabled) return;
    const o = e.dataset.dock;
    o === "play" && this.music?.toggle(), o === "expand" && this.music?.setOpen(!this.music.isOpen()), o === "background" && this.actions.toggleBackground(), o === "theme" && this.toggleTheme(), o === "top" && this.toTop(), o === "companion" && this.actions.toggleCompanion();
  };
  onKeydown = (n) => {
    n.key !== "Escape" || !this.music?.isOpen() || (this.music.setOpen(!1), this.button("expand")?.focus());
  };
  onScroll = () => {
    this.scrollFrame === void 0 && (this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = void 0;
      const n = window.scrollY, e = n - this.lastScrollY;
      this.lastScrollY = n, this.travel = Math.sign(e) === Math.sign(this.travel) ? this.travel + e : e;
      const o = this.root.matches(":focus-within") || this.music?.isOpen();
      n < zn || o || this.travel < -6 ? this.setHidden(!1) : this.travel > Un && this.setHidden(!0);
    }));
  };
  onTransitionEnd = (n) => {
    n.target === this.root && this.notifyMove();
  };
  notifyMove = () => {
    this.moveListeners.forEach((n) => n());
  };
  setHidden(n) {
    n !== this.hidden && (this.hidden = n, this.root.classList.toggle("is-hidden", n), this.notifyMove());
  }
  /** Re-apply every translated string; widths change, so the marquee is re-measured. */
  renderLocale() {
    ie(this.root), this.syncTheme(), this.state && this.sync(this.state), this.renderMusic(), this.updateMarquee();
  }
  renderMusic() {
    const n = this.snapshot;
    if (!n) return;
    const e = this.button("play");
    e && (e.textContent = n.playing ? "⏸" : "▶", e.setAttribute("aria-label", I(n.playing ? "media.pause" : "media.play")));
    const o = this.button("expand");
    o && (o.setAttribute("aria-expanded", String(n.open)), o.setAttribute("aria-label", I(n.open ? "media.closePlayer" : "media.openPlayer")));
    const r = this.root.querySelector(".ff-dock-marquee span"), c = n.artists ? `${n.title} · ${n.artists}` : n.title;
    r && r.textContent !== c && (r.textContent = c, this.updateMarquee()), this.root.classList.toggle("is-playing", n.playing), n.open && this.setHidden(!1);
  }
  /** Scroll the title only when it overflows, by exactly the overflow distance. */
  updateMarquee() {
    const n = this.root.querySelector(".ff-dock-marquee"), e = n?.querySelector("span");
    if (!n || !e) return;
    const o = e.scrollWidth - n.clientWidth;
    n.classList.toggle("is-overflowing", o > 1), n.style.setProperty("--ff-marquee-distance", `${-Math.ceil(Math.max(0, o))}px`), n.style.setProperty("--ff-marquee-duration", `${Math.max(6, o / 18 + 4).toFixed(1)}s`);
  }
  toggleTheme() {
    const n = window.Solitude;
    if (n?.switchDarkMode) n.switchDarkMode();
    else {
      const e = document.documentElement;
      e.setAttribute("data-theme", e.getAttribute("data-theme") === "dark" ? "light" : "dark");
    }
  }
  syncTheme() {
    const n = document.documentElement.getAttribute("data-theme") === "dark", e = this.button("theme");
    e && (e.textContent = n ? "☾" : "☀", e.setAttribute("aria-pressed", String(n)), e.title = I(n ? "dock.theme.toLight" : "dock.theme.toDark"));
  }
  toTop() {
    window.scrollTo({ top: 0, behavior: this.reducedMotion.matches ? "auto" : "smooth" });
  }
  button(n) {
    return this.root.querySelector(`[data-dock=${n}]`);
  }
}
class Xn {
  constructor(n) {
    this.config = n;
  }
  // Only the reviewed build-time catalog can enter the rotation.
  index = 1;
  async next() {
    const n = this.config.subtitle, e = n[this.index % n.length];
    if (!e) throw new Error("The reviewed quote catalog is empty");
    return this.index += 1, e;
  }
}
function Ge(s, n) {
  const e = s.querySelector(".ff-quote-source");
  e && (e.textContent = I("quotes.source", { work: n.work, character: n.character }), e.href = n.originalSource ?? n.source, e.title = I("quotes.sourceTitle"), e.dataset.work = n.work, e.dataset.character = n.character);
}
function Qn(s = document) {
  s.querySelectorAll(".ff-quote-source[data-work]").forEach((n) => {
    n.textContent = I("quotes.source", { work: n.dataset.work ?? "", character: n.dataset.character ?? "" }), n.title = I("quotes.sourceTitle");
  });
}
class Jn {
  constructor(n) {
    this.config = n, this.quotes = new Xn(n.site);
  }
  canvas;
  worker;
  typingTimer;
  quotes;
  quoteGeneration = 0;
  fallbackFrame;
  visibilityHandler = () => this.setPaused(document.hidden);
  start() {
    this.config.effects.enabled && (this.config.effects.sakura && this.startSakura(), document.addEventListener("visibilitychange", this.visibilityHandler), this.refreshPage());
  }
  refreshPage() {
    this.stopTypewriter(), this.syncSakuraForRoute(), this.config.effects.typewriter && this.isHome() && this.startTypewriter();
  }
  /** Keep ambient sakura off article prose so technical reading stays distraction-free. */
  syncSakuraForRoute() {
    if (!this.canvas) return;
    const n = !!document.getElementById("post");
    this.canvas.hidden = n, this.setPaused(document.hidden || n);
  }
  stop() {
    document.removeEventListener("visibilitychange", this.visibilityHandler), this.stopTypewriter(), this.worker?.terminate(), this.worker = void 0, this.canvas?.remove(), this.canvas = void 0, this.fallbackFrame !== void 0 && cancelAnimationFrame(this.fallbackFrame), this.fallbackFrame = void 0;
  }
  startSakura() {
    if (this.canvas) return;
    const n = document.createElement("canvas");
    if (n.className = "ff-sakura-canvas", n.setAttribute("aria-hidden", "true"), document.body.append(n), this.canvas = n, "transferControlToOffscreen" in n) {
      const e = n.transferControlToOffscreen(), o = new Worker(new URL(
        /* @vite-ignore */
        "/blog/custom/assets/sakura.worker-BZc_27Px.js",
        import.meta.url
      ), { type: "module" });
      o.postMessage(
        {
          type: "init",
          canvas: e,
          width: window.innerWidth,
          height: window.innerHeight,
          dpr: Math.min(window.devicePixelRatio, 2),
          count: this.config.effects.maxParticles
        },
        [e]
      ), this.worker = o;
    } else this.startSakuraFallback(n);
  }
  startTypewriter() {
    const n = document.querySelector(".ff-hero-copy .ff-quote-zh"), e = document.querySelector(".ff-hero-copy .ff-quote-ja");
    if (!n || !e) return;
    n.classList.add("ff-typing-subtitle");
    let o = 0, r = !1;
    const c = this.config.site.subtitle[0];
    if (!c) return;
    let u = c;
    Ge(n.parentElement, u);
    const g = ++this.quoteGeneration, f = () => {
      if (g !== this.quoteGeneration || !n.isConnected) return;
      const m = Array.from(u.text), b = Array.from(u.ja ?? "");
      o += r ? -1 : 1, n.textContent = m.slice(0, Math.max(0, o)).join(""), e.textContent = b.slice(0, Math.max(0, o)).join("");
      let t = r ? 50 : 90;
      if (!r && o >= Math.max(m.length, b.length))
        r = !0, t = 5e3;
      else if (r && o <= 0) {
        r = !1, this.quotes.next().then((i) => {
          g === this.quoteGeneration && (u = i, Ge(n.parentElement, u), this.typingTimer = window.setTimeout(f, 350));
        });
        return;
      }
      this.typingTimer = window.setTimeout(f, t);
    };
    n.textContent = "", e.textContent = "", f();
  }
  stopTypewriter() {
    this.quoteGeneration += 1, this.typingTimer !== void 0 && window.clearTimeout(this.typingTimer), this.typingTimer = void 0, document.querySelector(".ff-hero-copy .ff-quote-zh")?.classList.remove("ff-typing-subtitle");
  }
  setPaused(n) {
    this.worker?.postMessage({ type: n ? "pause" : "resume" });
  }
  isHome() {
    return (window.location.pathname.replace(/\/+$/, "") || "/") === (this.config.site.homePath.replace(/\/+$/, "") || "/");
  }
  beforeNavigate() {
    this.stopTypewriter();
  }
  startSakuraFallback(n) {
    const e = n.getContext("2d");
    if (!e) return;
    const o = Math.min(window.devicePixelRatio, 2);
    n.width = window.innerWidth * o, n.height = window.innerHeight * o, e.setTransform(o, 0, 0, o, 0, 0);
    const r = Array.from({ length: Math.min(this.config.effects.maxParticles, 24) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      speed: 0.35 + Math.random() * 0.65,
      size: 3 + Math.random() * 4
    }));
    let c = 0;
    const u = (g) => {
      if (g - c >= 32 && !document.hidden) {
        c = g, e.clearRect(0, 0, window.innerWidth, window.innerHeight), e.fillStyle = "rgba(182,178,255,.68)";
        for (const f of r)
          f.y += f.speed, f.x += Math.sin((f.y + f.x) / 70) * 0.3, f.y > window.innerHeight + 12 && (f.y = -12, f.x = Math.random() * window.innerWidth), e.beginPath(), e.ellipse(f.x, f.y, f.size, f.size * 0.55, f.y / 90, 0, Math.PI * 2), e.fill();
      }
      this.fallbackFrame = requestAnimationFrame(u);
    };
    this.fallbackFrame = requestAnimationFrame(u);
  }
}
class Kn {
  constructor(n) {
    this.config = n, this.themeObserver = new MutationObserver(() => this.syncIframe()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.unsubscribeLocale = re(() => this.syncIframe()), this.refresh();
  }
  themeObserver;
  unsubscribeLocale;
  refresh() {
    const n = this.config;
    if (!n?.enabled || !n.repo || !n.repoId || !n.categoryId) return;
    const e = document.getElementById("ff-giscus-mount");
    if (!e || e.querySelector("script, iframe.giscus-frame")) return;
    const o = document.createElement("script");
    o.src = "https://giscus.app/client.js", o.async = !0, o.crossOrigin = "anonymous", o.dataset.repo = n.repo, o.dataset.repoId = n.repoId, o.dataset.category = n.category, o.dataset.categoryId = n.categoryId, o.dataset.mapping = n.mapping, o.dataset.strict = n.strict, o.dataset.reactionsEnabled = n.reactionsEnabled, o.dataset.emitMetadata = n.emitMetadata, o.dataset.inputPosition = n.inputPosition, o.dataset.theme = this.currentTheme(), o.dataset.lang = this.currentLang(), o.dataset.loading = "lazy", e.append(o);
  }
  destroy() {
    this.themeObserver.disconnect(), this.unsubscribeLocale();
  }
  currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark_dimmed" : "light";
  }
  currentLang() {
    return oe().toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
  syncIframe() {
    const n = document.querySelector("iframe.giscus-frame");
    n?.contentWindow && n.contentWindow.postMessage(
      { giscus: { setConfig: { theme: this.currentTheme(), lang: this.currentLang() } } },
      "https://giscus.app"
    );
  }
}
var ge = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, He = {};
/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */
var pt;
function Zn() {
  return pt || (pt = 1, function(s) {
    (function() {
      var n = function() {
        this.init();
      };
      n.prototype = {
        /**
         * Initialize the global Howler object.
         * @return {Howler}
         */
        init: function() {
          var t = this || e;
          return t._counter = 1e3, t._html5AudioPool = [], t.html5PoolSize = 10, t._codecs = {}, t._howls = [], t._muted = !1, t._volume = 1, t._canPlayEvent = "canplaythrough", t._navigator = typeof window < "u" && window.navigator ? window.navigator : null, t.masterGain = null, t.noAudio = !1, t.usingWebAudio = !0, t.autoSuspend = !0, t.ctx = null, t.autoUnlock = !0, t._setup(), t;
        },
        /**
         * Get/set the global volume for all sounds.
         * @param  {Float} vol Volume from 0.0 to 1.0.
         * @return {Howler/Float}     Returns self or current volume.
         */
        volume: function(t) {
          var i = this || e;
          if (t = parseFloat(t), i.ctx || b(), typeof t < "u" && t >= 0 && t <= 1) {
            if (i._volume = t, i._muted)
              return i;
            i.usingWebAudio && i.masterGain.gain.setValueAtTime(t, e.ctx.currentTime);
            for (var a = 0; a < i._howls.length; a++)
              if (!i._howls[a]._webAudio)
                for (var l = i._howls[a]._getSoundIds(), h = 0; h < l.length; h++) {
                  var p = i._howls[a]._soundById(l[h]);
                  p && p._node && (p._node.volume = p._volume * t);
                }
            return i;
          }
          return i._volume;
        },
        /**
         * Handle muting and unmuting globally.
         * @param  {Boolean} muted Is muted or not.
         */
        mute: function(t) {
          var i = this || e;
          i.ctx || b(), i._muted = t, i.usingWebAudio && i.masterGain.gain.setValueAtTime(t ? 0 : i._volume, e.ctx.currentTime);
          for (var a = 0; a < i._howls.length; a++)
            if (!i._howls[a]._webAudio)
              for (var l = i._howls[a]._getSoundIds(), h = 0; h < l.length; h++) {
                var p = i._howls[a]._soundById(l[h]);
                p && p._node && (p._node.muted = t ? !0 : p._muted);
              }
          return i;
        },
        /**
         * Handle stopping all sounds globally.
         */
        stop: function() {
          for (var t = this || e, i = 0; i < t._howls.length; i++)
            t._howls[i].stop();
          return t;
        },
        /**
         * Unload and destroy all currently loaded Howl objects.
         * @return {Howler}
         */
        unload: function() {
          for (var t = this || e, i = t._howls.length - 1; i >= 0; i--)
            t._howls[i].unload();
          return t.usingWebAudio && t.ctx && typeof t.ctx.close < "u" && (t.ctx.close(), t.ctx = null, b()), t;
        },
        /**
         * Check for codec support of specific extension.
         * @param  {String} ext Audio file extention.
         * @return {Boolean}
         */
        codecs: function(t) {
          return (this || e)._codecs[t.replace(/^x-/, "")];
        },
        /**
         * Setup various state values for global tracking.
         * @return {Howler}
         */
        _setup: function() {
          var t = this || e;
          if (t.state = t.ctx && t.ctx.state || "suspended", t._autoSuspend(), !t.usingWebAudio)
            if (typeof Audio < "u")
              try {
                var i = new Audio();
                typeof i.oncanplaythrough > "u" && (t._canPlayEvent = "canplay");
              } catch {
                t.noAudio = !0;
              }
            else
              t.noAudio = !0;
          try {
            var i = new Audio();
            i.muted && (t.noAudio = !0);
          } catch {
          }
          return t.noAudio || t._setupCodecs(), t;
        },
        /**
         * Check for browser support for various codecs and cache the results.
         * @return {Howler}
         */
        _setupCodecs: function() {
          var t = this || e, i = null;
          try {
            i = typeof Audio < "u" ? new Audio() : null;
          } catch {
            return t;
          }
          if (!i || typeof i.canPlayType != "function")
            return t;
          var a = i.canPlayType("audio/mpeg;").replace(/^no$/, ""), l = t._navigator ? t._navigator.userAgent : "", h = l.match(/OPR\/(\d+)/g), p = h && parseInt(h[0].split("/")[1], 10) < 33, d = l.indexOf("Safari") !== -1 && l.indexOf("Chrome") === -1, v = l.match(/Version\/(.*?) /), _ = d && v && parseInt(v[1], 10) < 15;
          return t._codecs = {
            mp3: !!(!p && (a || i.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!a,
            opus: !!i.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!i.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!i.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(i.canPlayType('audio/wav; codecs="1"') || i.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!i.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!i.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(i.canPlayType("audio/x-m4a;") || i.canPlayType("audio/m4a;") || i.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(i.canPlayType("audio/x-m4b;") || i.canPlayType("audio/m4b;") || i.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(i.canPlayType("audio/x-mp4;") || i.canPlayType("audio/mp4;") || i.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !!(!_ && i.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !!(!_ && i.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!i.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(i.canPlayType("audio/x-flac;") || i.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, t;
        },
        /**
         * Some browsers/devices will only allow audio to be played after a user interaction.
         * Attempt to automatically unlock audio on the first user interaction.
         * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
         * @return {Howler}
         */
        _unlockAudio: function() {
          var t = this || e;
          if (!(t._audioUnlocked || !t.ctx)) {
            t._audioUnlocked = !1, t.autoUnlock = !1, !t._mobileUnloaded && t.ctx.sampleRate !== 44100 && (t._mobileUnloaded = !0, t.unload()), t._scratchBuffer = t.ctx.createBuffer(1, 1, 22050);
            var i = function(a) {
              for (; t._html5AudioPool.length < t.html5PoolSize; )
                try {
                  var l = new Audio();
                  l._unlocked = !0, t._releaseHtml5Audio(l);
                } catch {
                  t.noAudio = !0;
                  break;
                }
              for (var h = 0; h < t._howls.length; h++)
                if (!t._howls[h]._webAudio)
                  for (var p = t._howls[h]._getSoundIds(), d = 0; d < p.length; d++) {
                    var v = t._howls[h]._soundById(p[d]);
                    v && v._node && !v._node._unlocked && (v._node._unlocked = !0, v._node.load());
                  }
              t._autoResume();
              var _ = t.ctx.createBufferSource();
              _.buffer = t._scratchBuffer, _.connect(t.ctx.destination), typeof _.start > "u" ? _.noteOn(0) : _.start(0), typeof t.ctx.resume == "function" && t.ctx.resume(), _.onended = function() {
                _.disconnect(0), t._audioUnlocked = !0, document.removeEventListener("touchstart", i, !0), document.removeEventListener("touchend", i, !0), document.removeEventListener("click", i, !0), document.removeEventListener("keydown", i, !0);
                for (var S = 0; S < t._howls.length; S++)
                  t._howls[S]._emit("unlock");
              };
            };
            return document.addEventListener("touchstart", i, !0), document.addEventListener("touchend", i, !0), document.addEventListener("click", i, !0), document.addEventListener("keydown", i, !0), t;
          }
        },
        /**
         * Get an unlocked HTML5 Audio object from the pool. If none are left,
         * return a new Audio object and throw a warning.
         * @return {Audio} HTML5 Audio object.
         */
        _obtainHtml5Audio: function() {
          var t = this || e;
          if (t._html5AudioPool.length)
            return t._html5AudioPool.pop();
          var i = new Audio().play();
          return i && typeof Promise < "u" && (i instanceof Promise || typeof i.then == "function") && i.catch(function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
          }), new Audio();
        },
        /**
         * Return an activated HTML5 Audio object to the pool.
         * @return {Howler}
         */
        _releaseHtml5Audio: function(t) {
          var i = this || e;
          return t._unlocked && i._html5AudioPool.push(t), i;
        },
        /**
         * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
         * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
         * @return {Howler}
         */
        _autoSuspend: function() {
          var t = this;
          if (!(!t.autoSuspend || !t.ctx || typeof t.ctx.suspend > "u" || !e.usingWebAudio)) {
            for (var i = 0; i < t._howls.length; i++)
              if (t._howls[i]._webAudio) {
                for (var a = 0; a < t._howls[i]._sounds.length; a++)
                  if (!t._howls[i]._sounds[a]._paused)
                    return t;
              }
            return t._suspendTimer && clearTimeout(t._suspendTimer), t._suspendTimer = setTimeout(function() {
              if (t.autoSuspend) {
                t._suspendTimer = null, t.state = "suspending";
                var l = function() {
                  t.state = "suspended", t._resumeAfterSuspend && (delete t._resumeAfterSuspend, t._autoResume());
                };
                t.ctx.suspend().then(l, l);
              }
            }, 3e4), t;
          }
        },
        /**
         * Automatically resume the Web Audio AudioContext when a new sound is played.
         * @return {Howler}
         */
        _autoResume: function() {
          var t = this;
          if (!(!t.ctx || typeof t.ctx.resume > "u" || !e.usingWebAudio))
            return t.state === "running" && t.ctx.state !== "interrupted" && t._suspendTimer ? (clearTimeout(t._suspendTimer), t._suspendTimer = null) : t.state === "suspended" || t.state === "running" && t.ctx.state === "interrupted" ? (t.ctx.resume().then(function() {
              t.state = "running";
              for (var i = 0; i < t._howls.length; i++)
                t._howls[i]._emit("resume");
            }), t._suspendTimer && (clearTimeout(t._suspendTimer), t._suspendTimer = null)) : t.state === "suspending" && (t._resumeAfterSuspend = !0), t;
        }
      };
      var e = new n(), o = function(t) {
        var i = this;
        if (!t.src || t.src.length === 0) {
          console.error("An array of source files must be passed with any new Howl.");
          return;
        }
        i.init(t);
      };
      o.prototype = {
        /**
         * Initialize a new Howl group object.
         * @param  {Object} o Passed in properties for this group.
         * @return {Howl}
         */
        init: function(t) {
          var i = this;
          return e.ctx || b(), i._autoplay = t.autoplay || !1, i._format = typeof t.format != "string" ? t.format : [t.format], i._html5 = t.html5 || !1, i._muted = t.mute || !1, i._loop = t.loop || !1, i._pool = t.pool || 5, i._preload = typeof t.preload == "boolean" || t.preload === "metadata" ? t.preload : !0, i._rate = t.rate || 1, i._sprite = t.sprite || {}, i._src = typeof t.src != "string" ? t.src : [t.src], i._volume = t.volume !== void 0 ? t.volume : 1, i._xhr = {
            method: t.xhr && t.xhr.method ? t.xhr.method : "GET",
            headers: t.xhr && t.xhr.headers ? t.xhr.headers : null,
            withCredentials: t.xhr && t.xhr.withCredentials ? t.xhr.withCredentials : !1
          }, i._duration = 0, i._state = "unloaded", i._sounds = [], i._endTimers = {}, i._queue = [], i._playLock = !1, i._onend = t.onend ? [{ fn: t.onend }] : [], i._onfade = t.onfade ? [{ fn: t.onfade }] : [], i._onload = t.onload ? [{ fn: t.onload }] : [], i._onloaderror = t.onloaderror ? [{ fn: t.onloaderror }] : [], i._onplayerror = t.onplayerror ? [{ fn: t.onplayerror }] : [], i._onpause = t.onpause ? [{ fn: t.onpause }] : [], i._onplay = t.onplay ? [{ fn: t.onplay }] : [], i._onstop = t.onstop ? [{ fn: t.onstop }] : [], i._onmute = t.onmute ? [{ fn: t.onmute }] : [], i._onvolume = t.onvolume ? [{ fn: t.onvolume }] : [], i._onrate = t.onrate ? [{ fn: t.onrate }] : [], i._onseek = t.onseek ? [{ fn: t.onseek }] : [], i._onunlock = t.onunlock ? [{ fn: t.onunlock }] : [], i._onresume = [], i._webAudio = e.usingWebAudio && !i._html5, typeof e.ctx < "u" && e.ctx && e.autoUnlock && e._unlockAudio(), e._howls.push(i), i._autoplay && i._queue.push({
            event: "play",
            action: function() {
              i.play();
            }
          }), i._preload && i._preload !== "none" && i.load(), i;
        },
        /**
         * Load the audio file.
         * @return {Howler}
         */
        load: function() {
          var t = this, i = null;
          if (e.noAudio) {
            t._emit("loaderror", null, "No audio support.");
            return;
          }
          typeof t._src == "string" && (t._src = [t._src]);
          for (var a = 0; a < t._src.length; a++) {
            var l, h;
            if (t._format && t._format[a])
              l = t._format[a];
            else {
              if (h = t._src[a], typeof h != "string") {
                t._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              l = /^data:audio\/([^;,]+);/i.exec(h), l || (l = /\.([^.]+)$/.exec(h.split("?", 1)[0])), l && (l = l[1].toLowerCase());
            }
            if (l || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), l && e.codecs(l)) {
              i = t._src[a];
              break;
            }
          }
          if (!i) {
            t._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          return t._src = i, t._state = "loading", window.location.protocol === "https:" && i.slice(0, 5) === "http:" && (t._html5 = !0, t._webAudio = !1), new r(t), t._webAudio && u(t), t;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(t, i) {
          var a = this, l = null;
          if (typeof t == "number")
            l = t, t = null;
          else {
            if (typeof t == "string" && a._state === "loaded" && !a._sprite[t])
              return null;
            if (typeof t > "u" && (t = "__default", !a._playLock)) {
              for (var h = 0, p = 0; p < a._sounds.length; p++)
                a._sounds[p]._paused && !a._sounds[p]._ended && (h++, l = a._sounds[p]._id);
              h === 1 ? t = null : l = null;
            }
          }
          var d = l ? a._soundById(l) : a._inactiveSound();
          if (!d)
            return null;
          if (l && !t && (t = d._sprite || "__default"), a._state !== "loaded") {
            d._sprite = t, d._ended = !1;
            var v = d._id;
            return a._queue.push({
              event: "play",
              action: function() {
                a.play(v);
              }
            }), v;
          }
          if (l && !d._paused)
            return i || a._loadQueue("play"), d._id;
          a._webAudio && e._autoResume();
          var _ = Math.max(0, d._seek > 0 ? d._seek : a._sprite[t][0] / 1e3), S = Math.max(0, (a._sprite[t][0] + a._sprite[t][1]) / 1e3 - _), M = S * 1e3 / Math.abs(d._rate), x = a._sprite[t][0] / 1e3, A = (a._sprite[t][0] + a._sprite[t][1]) / 1e3;
          d._sprite = t, d._ended = !1;
          var L = function() {
            d._paused = !1, d._seek = _, d._start = x, d._stop = A, d._loop = !!(d._loop || a._sprite[t][2]);
          };
          if (_ >= A) {
            a._ended(d);
            return;
          }
          var w = d._node;
          if (a._webAudio) {
            var H = function() {
              a._playLock = !1, L(), a._refreshBuffer(d);
              var y = d._muted || a._muted ? 0 : d._volume;
              w.gain.setValueAtTime(y, e.ctx.currentTime), d._playStart = e.ctx.currentTime, typeof w.bufferSource.start > "u" ? d._loop ? w.bufferSource.noteGrainOn(0, _, 86400) : w.bufferSource.noteGrainOn(0, _, S) : d._loop ? w.bufferSource.start(0, _, 86400) : w.bufferSource.start(0, _, S), M !== 1 / 0 && (a._endTimers[d._id] = setTimeout(a._ended.bind(a, d), M)), i || setTimeout(function() {
                a._emit("play", d._id), a._loadQueue();
              }, 0);
            };
            e.state === "running" && e.ctx.state !== "interrupted" ? H() : (a._playLock = !0, a.once("resume", H), a._clearTimer(d._id));
          } else {
            var P = function() {
              w.currentTime = _, w.muted = d._muted || a._muted || e._muted || w.muted, w.volume = d._volume * e.volume(), w.playbackRate = d._rate;
              try {
                var y = w.play();
                if (y && typeof Promise < "u" && (y instanceof Promise || typeof y.then == "function") ? (a._playLock = !0, L(), y.then(function() {
                  a._playLock = !1, w._unlocked = !0, i ? a._loadQueue() : a._emit("play", d._id);
                }).catch(function() {
                  a._playLock = !1, a._emit("playerror", d._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), d._ended = !0, d._paused = !0;
                })) : i || (a._playLock = !1, L(), a._emit("play", d._id)), w.playbackRate = d._rate, w.paused) {
                  a._emit("playerror", d._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                t !== "__default" || d._loop ? a._endTimers[d._id] = setTimeout(a._ended.bind(a, d), M) : (a._endTimers[d._id] = function() {
                  a._ended(d), w.removeEventListener("ended", a._endTimers[d._id], !1);
                }, w.addEventListener("ended", a._endTimers[d._id], !1));
              } catch (T) {
                a._emit("playerror", d._id, T);
              }
            };
            w.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" && (w.src = a._src, w.load());
            var R = window && window.ejecta || !w.readyState && e._navigator.isCocoonJS;
            if (w.readyState >= 3 || R)
              P();
            else {
              a._playLock = !0, a._state = "loading";
              var z = function() {
                a._state = "loaded", P(), w.removeEventListener(e._canPlayEvent, z, !1);
              };
              w.addEventListener(e._canPlayEvent, z, !1), a._clearTimer(d._id);
            }
          }
          return d._id;
        },
        /**
         * Pause playback and save current position.
         * @param  {Number} id The sound ID (empty to pause all in group).
         * @return {Howl}
         */
        pause: function(t) {
          var i = this;
          if (i._state !== "loaded" || i._playLock)
            return i._queue.push({
              event: "pause",
              action: function() {
                i.pause(t);
              }
            }), i;
          for (var a = i._getSoundIds(t), l = 0; l < a.length; l++) {
            i._clearTimer(a[l]);
            var h = i._soundById(a[l]);
            if (h && !h._paused && (h._seek = i.seek(a[l]), h._rateSeek = 0, h._paused = !0, i._stopFade(a[l]), h._node))
              if (i._webAudio) {
                if (!h._node.bufferSource)
                  continue;
                typeof h._node.bufferSource.stop > "u" ? h._node.bufferSource.noteOff(0) : h._node.bufferSource.stop(0), i._cleanBuffer(h._node);
              } else (!isNaN(h._node.duration) || h._node.duration === 1 / 0) && h._node.pause();
            arguments[1] || i._emit("pause", h ? h._id : null);
          }
          return i;
        },
        /**
         * Stop playback and reset to start.
         * @param  {Number} id The sound ID (empty to stop all in group).
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Howl}
         */
        stop: function(t, i) {
          var a = this;
          if (a._state !== "loaded" || a._playLock)
            return a._queue.push({
              event: "stop",
              action: function() {
                a.stop(t);
              }
            }), a;
          for (var l = a._getSoundIds(t), h = 0; h < l.length; h++) {
            a._clearTimer(l[h]);
            var p = a._soundById(l[h]);
            p && (p._seek = p._start || 0, p._rateSeek = 0, p._paused = !0, p._ended = !0, a._stopFade(l[h]), p._node && (a._webAudio ? p._node.bufferSource && (typeof p._node.bufferSource.stop > "u" ? p._node.bufferSource.noteOff(0) : p._node.bufferSource.stop(0), a._cleanBuffer(p._node)) : (!isNaN(p._node.duration) || p._node.duration === 1 / 0) && (p._node.currentTime = p._start || 0, p._node.pause(), p._node.duration === 1 / 0 && a._clearSound(p._node))), i || a._emit("stop", p._id));
          }
          return a;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(t, i) {
          var a = this;
          if (a._state !== "loaded" || a._playLock)
            return a._queue.push({
              event: "mute",
              action: function() {
                a.mute(t, i);
              }
            }), a;
          if (typeof i > "u")
            if (typeof t == "boolean")
              a._muted = t;
            else
              return a._muted;
          for (var l = a._getSoundIds(i), h = 0; h < l.length; h++) {
            var p = a._soundById(l[h]);
            p && (p._muted = t, p._interval && a._stopFade(p._id), a._webAudio && p._node ? p._node.gain.setValueAtTime(t ? 0 : p._volume, e.ctx.currentTime) : p._node && (p._node.muted = e._muted ? !0 : t), a._emit("mute", p._id));
          }
          return a;
        },
        /**
         * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
         *   volume() -> Returns the group's volume value.
         *   volume(id) -> Returns the sound id's current volume.
         *   volume(vol) -> Sets the volume of all sounds in this Howl group.
         *   volume(vol, id) -> Sets the volume of passed sound id.
         * @return {Howl/Number} Returns self or current volume.
         */
        volume: function() {
          var t = this, i = arguments, a, l;
          if (i.length === 0)
            return t._volume;
          if (i.length === 1 || i.length === 2 && typeof i[1] > "u") {
            var h = t._getSoundIds(), p = h.indexOf(i[0]);
            p >= 0 ? l = parseInt(i[0], 10) : a = parseFloat(i[0]);
          } else i.length >= 2 && (a = parseFloat(i[0]), l = parseInt(i[1], 10));
          var d;
          if (typeof a < "u" && a >= 0 && a <= 1) {
            if (t._state !== "loaded" || t._playLock)
              return t._queue.push({
                event: "volume",
                action: function() {
                  t.volume.apply(t, i);
                }
              }), t;
            typeof l > "u" && (t._volume = a), l = t._getSoundIds(l);
            for (var v = 0; v < l.length; v++)
              d = t._soundById(l[v]), d && (d._volume = a, i[2] || t._stopFade(l[v]), t._webAudio && d._node && !d._muted ? d._node.gain.setValueAtTime(a, e.ctx.currentTime) : d._node && !d._muted && (d._node.volume = a * e.volume()), t._emit("volume", d._id));
          } else
            return d = l ? t._soundById(l) : t._sounds[0], d ? d._volume : 0;
          return t;
        },
        /**
         * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id (omit to fade all sounds).
         * @return {Howl}
         */
        fade: function(t, i, a, l) {
          var h = this;
          if (h._state !== "loaded" || h._playLock)
            return h._queue.push({
              event: "fade",
              action: function() {
                h.fade(t, i, a, l);
              }
            }), h;
          t = Math.min(Math.max(0, parseFloat(t)), 1), i = Math.min(Math.max(0, parseFloat(i)), 1), a = parseFloat(a), h.volume(t, l);
          for (var p = h._getSoundIds(l), d = 0; d < p.length; d++) {
            var v = h._soundById(p[d]);
            if (v) {
              if (l || h._stopFade(p[d]), h._webAudio && !v._muted) {
                var _ = e.ctx.currentTime, S = _ + a / 1e3;
                v._volume = t, v._node.gain.setValueAtTime(t, _), v._node.gain.linearRampToValueAtTime(i, S);
              }
              h._startFadeInterval(v, t, i, a, p[d], typeof l > "u");
            }
          }
          return h;
        },
        /**
         * Starts the internal interval to fade a sound.
         * @param  {Object} sound Reference to sound to fade.
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id to fade.
         * @param  {Boolean} isGroup   If true, set the volume on the group.
         */
        _startFadeInterval: function(t, i, a, l, h, p) {
          var d = this, v = i, _ = a - i, S = Math.abs(_ / 0.01), M = Math.max(4, S > 0 ? l / S : l), x = Date.now();
          t._fadeTo = a, t._interval = setInterval(function() {
            var A = (Date.now() - x) / l;
            x = Date.now(), v += _ * A, v = Math.round(v * 100) / 100, _ < 0 ? v = Math.max(a, v) : v = Math.min(a, v), d._webAudio ? t._volume = v : d.volume(v, t._id, !0), p && (d._volume = v), (a < i && v <= a || a > i && v >= a) && (clearInterval(t._interval), t._interval = null, t._fadeTo = null, d.volume(a, t._id), d._emit("fade", t._id));
          }, M);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(t) {
          var i = this, a = i._soundById(t);
          return a && a._interval && (i._webAudio && a._node.gain.cancelScheduledValues(e.ctx.currentTime), clearInterval(a._interval), a._interval = null, i.volume(a._fadeTo, t), a._fadeTo = null, i._emit("fade", t)), i;
        },
        /**
         * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
         *   loop() -> Returns the group's loop value.
         *   loop(id) -> Returns the sound id's loop value.
         *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
         *   loop(loop, id) -> Sets the loop value of passed sound id.
         * @return {Howl/Boolean} Returns self or current loop value.
         */
        loop: function() {
          var t = this, i = arguments, a, l, h;
          if (i.length === 0)
            return t._loop;
          if (i.length === 1)
            if (typeof i[0] == "boolean")
              a = i[0], t._loop = a;
            else
              return h = t._soundById(parseInt(i[0], 10)), h ? h._loop : !1;
          else i.length === 2 && (a = i[0], l = parseInt(i[1], 10));
          for (var p = t._getSoundIds(l), d = 0; d < p.length; d++)
            h = t._soundById(p[d]), h && (h._loop = a, t._webAudio && h._node && h._node.bufferSource && (h._node.bufferSource.loop = a, a && (h._node.bufferSource.loopStart = h._start || 0, h._node.bufferSource.loopEnd = h._stop, t.playing(p[d]) && (t.pause(p[d], !0), t.play(p[d], !0)))));
          return t;
        },
        /**
         * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   rate() -> Returns the first sound node's current playback rate.
         *   rate(id) -> Returns the sound id's current playback rate.
         *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
         *   rate(rate, id) -> Sets the playback rate of passed sound id.
         * @return {Howl/Number} Returns self or the current playback rate.
         */
        rate: function() {
          var t = this, i = arguments, a, l;
          if (i.length === 0)
            l = t._sounds[0]._id;
          else if (i.length === 1) {
            var h = t._getSoundIds(), p = h.indexOf(i[0]);
            p >= 0 ? l = parseInt(i[0], 10) : a = parseFloat(i[0]);
          } else i.length === 2 && (a = parseFloat(i[0]), l = parseInt(i[1], 10));
          var d;
          if (typeof a == "number") {
            if (t._state !== "loaded" || t._playLock)
              return t._queue.push({
                event: "rate",
                action: function() {
                  t.rate.apply(t, i);
                }
              }), t;
            typeof l > "u" && (t._rate = a), l = t._getSoundIds(l);
            for (var v = 0; v < l.length; v++)
              if (d = t._soundById(l[v]), d) {
                t.playing(l[v]) && (d._rateSeek = t.seek(l[v]), d._playStart = t._webAudio ? e.ctx.currentTime : d._playStart), d._rate = a, t._webAudio && d._node && d._node.bufferSource ? d._node.bufferSource.playbackRate.setValueAtTime(a, e.ctx.currentTime) : d._node && (d._node.playbackRate = a);
                var _ = t.seek(l[v]), S = (t._sprite[d._sprite][0] + t._sprite[d._sprite][1]) / 1e3 - _, M = S * 1e3 / Math.abs(d._rate);
                (t._endTimers[l[v]] || !d._paused) && (t._clearTimer(l[v]), t._endTimers[l[v]] = setTimeout(t._ended.bind(t, d), M)), t._emit("rate", d._id);
              }
          } else
            return d = t._soundById(l), d ? d._rate : t._rate;
          return t;
        },
        /**
         * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   seek() -> Returns the first sound node's current seek position.
         *   seek(id) -> Returns the sound id's current seek position.
         *   seek(seek) -> Sets the seek position of the first sound node.
         *   seek(seek, id) -> Sets the seek position of passed sound id.
         * @return {Howl/Number} Returns self or the current seek position.
         */
        seek: function() {
          var t = this, i = arguments, a, l;
          if (i.length === 0)
            t._sounds.length && (l = t._sounds[0]._id);
          else if (i.length === 1) {
            var h = t._getSoundIds(), p = h.indexOf(i[0]);
            p >= 0 ? l = parseInt(i[0], 10) : t._sounds.length && (l = t._sounds[0]._id, a = parseFloat(i[0]));
          } else i.length === 2 && (a = parseFloat(i[0]), l = parseInt(i[1], 10));
          if (typeof l > "u")
            return 0;
          if (typeof a == "number" && (t._state !== "loaded" || t._playLock))
            return t._queue.push({
              event: "seek",
              action: function() {
                t.seek.apply(t, i);
              }
            }), t;
          var d = t._soundById(l);
          if (d)
            if (typeof a == "number" && a >= 0) {
              var v = t.playing(l);
              v && t.pause(l, !0), d._seek = a, d._ended = !1, t._clearTimer(l), !t._webAudio && d._node && !isNaN(d._node.duration) && (d._node.currentTime = a);
              var _ = function() {
                v && t.play(l, !0), t._emit("seek", l);
              };
              if (v && !t._webAudio) {
                var S = function() {
                  t._playLock ? setTimeout(S, 0) : _();
                };
                setTimeout(S, 0);
              } else
                _();
            } else if (t._webAudio) {
              var M = t.playing(l) ? e.ctx.currentTime - d._playStart : 0, x = d._rateSeek ? d._rateSeek - d._seek : 0;
              return d._seek + (x + M * Math.abs(d._rate));
            } else
              return d._node.currentTime;
          return t;
        },
        /**
         * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
         * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
         * @return {Boolean} True if playing and false if not.
         */
        playing: function(t) {
          var i = this;
          if (typeof t == "number") {
            var a = i._soundById(t);
            return a ? !a._paused : !1;
          }
          for (var l = 0; l < i._sounds.length; l++)
            if (!i._sounds[l]._paused)
              return !0;
          return !1;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(t) {
          var i = this, a = i._duration, l = i._soundById(t);
          return l && (a = i._sprite[l._sprite][1] / 1e3), a;
        },
        /**
         * Returns the current loaded state of this Howl.
         * @return {String} 'unloaded', 'loading', 'loaded'
         */
        state: function() {
          return this._state;
        },
        /**
         * Unload and destroy the current Howl object.
         * This will immediately stop all sound instances attached to this group.
         */
        unload: function() {
          for (var t = this, i = t._sounds, a = 0; a < i.length; a++)
            i[a]._paused || t.stop(i[a]._id), t._webAudio || (t._clearSound(i[a]._node), i[a]._node.removeEventListener("error", i[a]._errorFn, !1), i[a]._node.removeEventListener(e._canPlayEvent, i[a]._loadFn, !1), i[a]._node.removeEventListener("ended", i[a]._endFn, !1), e._releaseHtml5Audio(i[a]._node)), delete i[a]._node, t._clearTimer(i[a]._id);
          var l = e._howls.indexOf(t);
          l >= 0 && e._howls.splice(l, 1);
          var h = !0;
          for (a = 0; a < e._howls.length; a++)
            if (e._howls[a]._src === t._src || t._src.indexOf(e._howls[a]._src) >= 0) {
              h = !1;
              break;
            }
          return c && h && delete c[t._src], e.noAudio = !1, t._state = "unloaded", t._sounds = [], t = null, null;
        },
        /**
         * Listen to a custom event.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
         * @return {Howl}
         */
        on: function(t, i, a, l) {
          var h = this, p = h["_on" + t];
          return typeof i == "function" && p.push(l ? { id: a, fn: i, once: l } : { id: a, fn: i }), h;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(t, i, a) {
          var l = this, h = l["_on" + t], p = 0;
          if (typeof i == "number" && (a = i, i = null), i || a)
            for (p = 0; p < h.length; p++) {
              var d = a === h[p].id;
              if (i === h[p].fn && d || !i && d) {
                h.splice(p, 1);
                break;
              }
            }
          else if (t)
            l["_on" + t] = [];
          else {
            var v = Object.keys(l);
            for (p = 0; p < v.length; p++)
              v[p].indexOf("_on") === 0 && Array.isArray(l[v[p]]) && (l[v[p]] = []);
          }
          return l;
        },
        /**
         * Listen to a custom event and remove it once fired.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @return {Howl}
         */
        once: function(t, i, a) {
          var l = this;
          return l.on(t, i, a, 1), l;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(t, i, a) {
          for (var l = this, h = l["_on" + t], p = h.length - 1; p >= 0; p--)
            (!h[p].id || h[p].id === i || t === "load") && (setTimeout((function(d) {
              d.call(this, i, a);
            }).bind(l, h[p].fn), 0), h[p].once && l.off(t, h[p].fn, h[p].id));
          return l._loadQueue(t), l;
        },
        /**
         * Queue of actions initiated before the sound has loaded.
         * These will be called in sequence, with the next only firing
         * after the previous has finished executing (even if async like play).
         * @return {Howl}
         */
        _loadQueue: function(t) {
          var i = this;
          if (i._queue.length > 0) {
            var a = i._queue[0];
            a.event === t && (i._queue.shift(), i._loadQueue()), t || a.action();
          }
          return i;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(t) {
          var i = this, a = t._sprite;
          if (!i._webAudio && t._node && !t._node.paused && !t._node.ended && t._node.currentTime < t._stop)
            return setTimeout(i._ended.bind(i, t), 100), i;
          var l = !!(t._loop || i._sprite[a][2]);
          if (i._emit("end", t._id), !i._webAudio && l && i.stop(t._id, !0).play(t._id), i._webAudio && l) {
            i._emit("play", t._id), t._seek = t._start || 0, t._rateSeek = 0, t._playStart = e.ctx.currentTime;
            var h = (t._stop - t._start) * 1e3 / Math.abs(t._rate);
            i._endTimers[t._id] = setTimeout(i._ended.bind(i, t), h);
          }
          return i._webAudio && !l && (t._paused = !0, t._ended = !0, t._seek = t._start || 0, t._rateSeek = 0, i._clearTimer(t._id), i._cleanBuffer(t._node), e._autoSuspend()), !i._webAudio && !l && i.stop(t._id, !0), i;
        },
        /**
         * Clear the end timer for a sound playback.
         * @param  {Number} id The sound ID.
         * @return {Howl}
         */
        _clearTimer: function(t) {
          var i = this;
          if (i._endTimers[t]) {
            if (typeof i._endTimers[t] != "function")
              clearTimeout(i._endTimers[t]);
            else {
              var a = i._soundById(t);
              a && a._node && a._node.removeEventListener("ended", i._endTimers[t], !1);
            }
            delete i._endTimers[t];
          }
          return i;
        },
        /**
         * Return the sound identified by this ID, or return null.
         * @param  {Number} id Sound ID
         * @return {Object}    Sound object or null.
         */
        _soundById: function(t) {
          for (var i = this, a = 0; a < i._sounds.length; a++)
            if (t === i._sounds[a]._id)
              return i._sounds[a];
          return null;
        },
        /**
         * Return an inactive sound from the pool or create a new one.
         * @return {Sound} Sound playback object.
         */
        _inactiveSound: function() {
          var t = this;
          t._drain();
          for (var i = 0; i < t._sounds.length; i++)
            if (t._sounds[i]._ended)
              return t._sounds[i].reset();
          return new r(t);
        },
        /**
         * Drain excess inactive sounds from the pool.
         */
        _drain: function() {
          var t = this, i = t._pool, a = 0, l = 0;
          if (!(t._sounds.length < i)) {
            for (l = 0; l < t._sounds.length; l++)
              t._sounds[l]._ended && a++;
            for (l = t._sounds.length - 1; l >= 0; l--) {
              if (a <= i)
                return;
              t._sounds[l]._ended && (t._webAudio && t._sounds[l]._node && t._sounds[l]._node.disconnect(0), t._sounds.splice(l, 1), a--);
            }
          }
        },
        /**
         * Get all ID's from the sounds pool.
         * @param  {Number} id Only return one ID if one is passed.
         * @return {Array}    Array of IDs.
         */
        _getSoundIds: function(t) {
          var i = this;
          if (typeof t > "u") {
            for (var a = [], l = 0; l < i._sounds.length; l++)
              a.push(i._sounds[l]._id);
            return a;
          } else
            return [t];
        },
        /**
         * Load the sound back into the buffer source.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _refreshBuffer: function(t) {
          var i = this;
          return t._node.bufferSource = e.ctx.createBufferSource(), t._node.bufferSource.buffer = c[i._src], t._panner ? t._node.bufferSource.connect(t._panner) : t._node.bufferSource.connect(t._node), t._node.bufferSource.loop = t._loop, t._loop && (t._node.bufferSource.loopStart = t._start || 0, t._node.bufferSource.loopEnd = t._stop || 0), t._node.bufferSource.playbackRate.setValueAtTime(t._rate, e.ctx.currentTime), i;
        },
        /**
         * Prevent memory leaks by cleaning up the buffer source after playback.
         * @param  {Object} node Sound's audio node containing the buffer source.
         * @return {Howl}
         */
        _cleanBuffer: function(t) {
          var i = this, a = e._navigator && e._navigator.vendor.indexOf("Apple") >= 0;
          if (!t.bufferSource)
            return i;
          if (e._scratchBuffer && t.bufferSource && (t.bufferSource.onended = null, t.bufferSource.disconnect(0), a))
            try {
              t.bufferSource.buffer = e._scratchBuffer;
            } catch {
            }
          return t.bufferSource = null, i;
        },
        /**
         * Set the source to a 0-second silence to stop any downloading (except in IE).
         * @param  {Object} node Audio node to clear.
         */
        _clearSound: function(t) {
          var i = /MSIE |Trident\//.test(e._navigator && e._navigator.userAgent);
          i || (t.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
        }
      };
      var r = function(t) {
        this._parent = t, this.init();
      };
      r.prototype = {
        /**
         * Initialize a new Sound object.
         * @return {Sound}
         */
        init: function() {
          var t = this, i = t._parent;
          return t._muted = i._muted, t._loop = i._loop, t._volume = i._volume, t._rate = i._rate, t._seek = 0, t._paused = !0, t._ended = !0, t._sprite = "__default", t._id = ++e._counter, i._sounds.push(t), t.create(), t;
        },
        /**
         * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
         * @return {Sound}
         */
        create: function() {
          var t = this, i = t._parent, a = e._muted || t._muted || t._parent._muted ? 0 : t._volume;
          return i._webAudio ? (t._node = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), t._node.gain.setValueAtTime(a, e.ctx.currentTime), t._node.paused = !0, t._node.connect(e.masterGain)) : e.noAudio || (t._node = e._obtainHtml5Audio(), t._errorFn = t._errorListener.bind(t), t._node.addEventListener("error", t._errorFn, !1), t._loadFn = t._loadListener.bind(t), t._node.addEventListener(e._canPlayEvent, t._loadFn, !1), t._endFn = t._endListener.bind(t), t._node.addEventListener("ended", t._endFn, !1), t._node.src = i._src, t._node.preload = i._preload === !0 ? "auto" : i._preload, t._node.volume = a * e.volume(), t._node.load()), t;
        },
        /**
         * Reset the parameters of this sound to the original state (for recycle).
         * @return {Sound}
         */
        reset: function() {
          var t = this, i = t._parent;
          return t._muted = i._muted, t._loop = i._loop, t._volume = i._volume, t._rate = i._rate, t._seek = 0, t._rateSeek = 0, t._paused = !0, t._ended = !0, t._sprite = "__default", t._id = ++e._counter, t;
        },
        /**
         * HTML5 Audio error listener callback.
         */
        _errorListener: function() {
          var t = this;
          t._parent._emit("loaderror", t._id, t._node.error ? t._node.error.code : 0), t._node.removeEventListener("error", t._errorFn, !1);
        },
        /**
         * HTML5 Audio canplaythrough listener callback.
         */
        _loadListener: function() {
          var t = this, i = t._parent;
          i._duration = Math.ceil(t._node.duration * 10) / 10, Object.keys(i._sprite).length === 0 && (i._sprite = { __default: [0, i._duration * 1e3] }), i._state !== "loaded" && (i._state = "loaded", i._emit("load"), i._loadQueue()), t._node.removeEventListener(e._canPlayEvent, t._loadFn, !1);
        },
        /**
         * HTML5 Audio ended listener callback.
         */
        _endListener: function() {
          var t = this, i = t._parent;
          i._duration === 1 / 0 && (i._duration = Math.ceil(t._node.duration * 10) / 10, i._sprite.__default[1] === 1 / 0 && (i._sprite.__default[1] = i._duration * 1e3), i._ended(t)), t._node.removeEventListener("ended", t._endFn, !1);
        }
      };
      var c = {}, u = function(t) {
        var i = t._src;
        if (c[i]) {
          t._duration = c[i].duration, m(t);
          return;
        }
        if (/^data:[^;]+;base64,/.test(i)) {
          for (var a = atob(i.split(",")[1]), l = new Uint8Array(a.length), h = 0; h < a.length; ++h)
            l[h] = a.charCodeAt(h);
          f(l.buffer, t);
        } else {
          var p = new XMLHttpRequest();
          p.open(t._xhr.method, i, !0), p.withCredentials = t._xhr.withCredentials, p.responseType = "arraybuffer", t._xhr.headers && Object.keys(t._xhr.headers).forEach(function(d) {
            p.setRequestHeader(d, t._xhr.headers[d]);
          }), p.onload = function() {
            var d = (p.status + "")[0];
            if (d !== "0" && d !== "2" && d !== "3") {
              t._emit("loaderror", null, "Failed loading audio file with status: " + p.status + ".");
              return;
            }
            f(p.response, t);
          }, p.onerror = function() {
            t._webAudio && (t._html5 = !0, t._webAudio = !1, t._sounds = [], delete c[i], t.load());
          }, g(p);
        }
      }, g = function(t) {
        try {
          t.send();
        } catch {
          t.onerror();
        }
      }, f = function(t, i) {
        var a = function() {
          i._emit("loaderror", null, "Decoding audio data failed.");
        }, l = function(h) {
          h && i._sounds.length > 0 ? (c[i._src] = h, m(i, h)) : a();
        };
        typeof Promise < "u" && e.ctx.decodeAudioData.length === 1 ? e.ctx.decodeAudioData(t).then(l).catch(a) : e.ctx.decodeAudioData(t, l, a);
      }, m = function(t, i) {
        i && !t._duration && (t._duration = i.duration), Object.keys(t._sprite).length === 0 && (t._sprite = { __default: [0, t._duration * 1e3] }), t._state !== "loaded" && (t._state = "loaded", t._emit("load"), t._loadQueue());
      }, b = function() {
        if (e.usingWebAudio) {
          try {
            typeof AudioContext < "u" ? e.ctx = new AudioContext() : typeof webkitAudioContext < "u" ? e.ctx = new webkitAudioContext() : e.usingWebAudio = !1;
          } catch {
            e.usingWebAudio = !1;
          }
          e.ctx || (e.usingWebAudio = !1);
          var t = /iP(hone|od|ad)/.test(e._navigator && e._navigator.platform), i = e._navigator && e._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/), a = i ? parseInt(i[1], 10) : null;
          if (t && a && a < 9) {
            var l = /safari/.test(e._navigator && e._navigator.userAgent.toLowerCase());
            e._navigator && !l && (e.usingWebAudio = !1);
          }
          e.usingWebAudio && (e.masterGain = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), e.masterGain.gain.setValueAtTime(e._muted ? 0 : e._volume, e.ctx.currentTime), e.masterGain.connect(e.ctx.destination)), e._setup();
        }
      };
      s.Howler = e, s.Howl = o, typeof ge < "u" ? (ge.HowlerGlobal = n, ge.Howler = e, ge.Howl = o, ge.Sound = r) : typeof window < "u" && (window.HowlerGlobal = n, window.Howler = e, window.Howl = o, window.Sound = r);
    })();
    /*!
     *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
     *  
     *  howler.js v2.2.4
     *  howlerjs.com
     *
     *  (c) 2013-2020, James Simpson of GoldFire Studios
     *  goldfirestudios.com
     *
     *  MIT License
     */
    (function() {
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(e) {
        var o = this;
        if (!o.ctx || !o.ctx.listener)
          return o;
        for (var r = o._howls.length - 1; r >= 0; r--)
          o._howls[r].stereo(e);
        return o;
      }, HowlerGlobal.prototype.pos = function(e, o, r) {
        var c = this;
        if (!c.ctx || !c.ctx.listener)
          return c;
        if (o = typeof o != "number" ? c._pos[1] : o, r = typeof r != "number" ? c._pos[2] : r, typeof e == "number")
          c._pos = [e, o, r], typeof c.ctx.listener.positionX < "u" ? (c.ctx.listener.positionX.setTargetAtTime(c._pos[0], Howler.ctx.currentTime, 0.1), c.ctx.listener.positionY.setTargetAtTime(c._pos[1], Howler.ctx.currentTime, 0.1), c.ctx.listener.positionZ.setTargetAtTime(c._pos[2], Howler.ctx.currentTime, 0.1)) : c.ctx.listener.setPosition(c._pos[0], c._pos[1], c._pos[2]);
        else
          return c._pos;
        return c;
      }, HowlerGlobal.prototype.orientation = function(e, o, r, c, u, g) {
        var f = this;
        if (!f.ctx || !f.ctx.listener)
          return f;
        var m = f._orientation;
        if (o = typeof o != "number" ? m[1] : o, r = typeof r != "number" ? m[2] : r, c = typeof c != "number" ? m[3] : c, u = typeof u != "number" ? m[4] : u, g = typeof g != "number" ? m[5] : g, typeof e == "number")
          f._orientation = [e, o, r, c, u, g], typeof f.ctx.listener.forwardX < "u" ? (f.ctx.listener.forwardX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardY.setTargetAtTime(o, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardZ.setTargetAtTime(r, Howler.ctx.currentTime, 0.1), f.ctx.listener.upX.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), f.ctx.listener.upY.setTargetAtTime(u, Howler.ctx.currentTime, 0.1), f.ctx.listener.upZ.setTargetAtTime(g, Howler.ctx.currentTime, 0.1)) : f.ctx.listener.setOrientation(e, o, r, c, u, g);
        else
          return m;
        return f;
      }, Howl.prototype.init = /* @__PURE__ */ function(e) {
        return function(o) {
          var r = this;
          return r._orientation = o.orientation || [1, 0, 0], r._stereo = o.stereo || null, r._pos = o.pos || null, r._pannerAttr = {
            coneInnerAngle: typeof o.coneInnerAngle < "u" ? o.coneInnerAngle : 360,
            coneOuterAngle: typeof o.coneOuterAngle < "u" ? o.coneOuterAngle : 360,
            coneOuterGain: typeof o.coneOuterGain < "u" ? o.coneOuterGain : 0,
            distanceModel: typeof o.distanceModel < "u" ? o.distanceModel : "inverse",
            maxDistance: typeof o.maxDistance < "u" ? o.maxDistance : 1e4,
            panningModel: typeof o.panningModel < "u" ? o.panningModel : "HRTF",
            refDistance: typeof o.refDistance < "u" ? o.refDistance : 1,
            rolloffFactor: typeof o.rolloffFactor < "u" ? o.rolloffFactor : 1
          }, r._onstereo = o.onstereo ? [{ fn: o.onstereo }] : [], r._onpos = o.onpos ? [{ fn: o.onpos }] : [], r._onorientation = o.onorientation ? [{ fn: o.onorientation }] : [], e.call(this, o);
        };
      }(Howl.prototype.init), Howl.prototype.stereo = function(e, o) {
        var r = this;
        if (!r._webAudio)
          return r;
        if (r._state !== "loaded")
          return r._queue.push({
            event: "stereo",
            action: function() {
              r.stereo(e, o);
            }
          }), r;
        var c = typeof Howler.ctx.createStereoPanner > "u" ? "spatial" : "stereo";
        if (typeof o > "u")
          if (typeof e == "number")
            r._stereo = e, r._pos = [e, 0, 0];
          else
            return r._stereo;
        for (var u = r._getSoundIds(o), g = 0; g < u.length; g++) {
          var f = r._soundById(u[g]);
          if (f)
            if (typeof e == "number")
              f._stereo = e, f._pos = [e, 0, 0], f._node && (f._pannerAttr.panningModel = "equalpower", (!f._panner || !f._panner.pan) && n(f, c), c === "spatial" ? typeof f._panner.positionX < "u" ? (f._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), f._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), f._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : f._panner.setPosition(e, 0, 0) : f._panner.pan.setValueAtTime(e, Howler.ctx.currentTime)), r._emit("stereo", f._id);
            else
              return f._stereo;
        }
        return r;
      }, Howl.prototype.pos = function(e, o, r, c) {
        var u = this;
        if (!u._webAudio)
          return u;
        if (u._state !== "loaded")
          return u._queue.push({
            event: "pos",
            action: function() {
              u.pos(e, o, r, c);
            }
          }), u;
        if (o = typeof o != "number" ? 0 : o, r = typeof r != "number" ? -0.5 : r, typeof c > "u")
          if (typeof e == "number")
            u._pos = [e, o, r];
          else
            return u._pos;
        for (var g = u._getSoundIds(c), f = 0; f < g.length; f++) {
          var m = u._soundById(g[f]);
          if (m)
            if (typeof e == "number")
              m._pos = [e, o, r], m._node && ((!m._panner || m._panner.pan) && n(m, "spatial"), typeof m._panner.positionX < "u" ? (m._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), m._panner.positionY.setValueAtTime(o, Howler.ctx.currentTime), m._panner.positionZ.setValueAtTime(r, Howler.ctx.currentTime)) : m._panner.setPosition(e, o, r)), u._emit("pos", m._id);
            else
              return m._pos;
        }
        return u;
      }, Howl.prototype.orientation = function(e, o, r, c) {
        var u = this;
        if (!u._webAudio)
          return u;
        if (u._state !== "loaded")
          return u._queue.push({
            event: "orientation",
            action: function() {
              u.orientation(e, o, r, c);
            }
          }), u;
        if (o = typeof o != "number" ? u._orientation[1] : o, r = typeof r != "number" ? u._orientation[2] : r, typeof c > "u")
          if (typeof e == "number")
            u._orientation = [e, o, r];
          else
            return u._orientation;
        for (var g = u._getSoundIds(c), f = 0; f < g.length; f++) {
          var m = u._soundById(g[f]);
          if (m)
            if (typeof e == "number")
              m._orientation = [e, o, r], m._node && (m._panner || (m._pos || (m._pos = u._pos || [0, 0, -0.5]), n(m, "spatial")), typeof m._panner.orientationX < "u" ? (m._panner.orientationX.setValueAtTime(e, Howler.ctx.currentTime), m._panner.orientationY.setValueAtTime(o, Howler.ctx.currentTime), m._panner.orientationZ.setValueAtTime(r, Howler.ctx.currentTime)) : m._panner.setOrientation(e, o, r)), u._emit("orientation", m._id);
            else
              return m._orientation;
        }
        return u;
      }, Howl.prototype.pannerAttr = function() {
        var e = this, o = arguments, r, c, u;
        if (!e._webAudio)
          return e;
        if (o.length === 0)
          return e._pannerAttr;
        if (o.length === 1)
          if (typeof o[0] == "object")
            r = o[0], typeof c > "u" && (r.pannerAttr || (r.pannerAttr = {
              coneInnerAngle: r.coneInnerAngle,
              coneOuterAngle: r.coneOuterAngle,
              coneOuterGain: r.coneOuterGain,
              distanceModel: r.distanceModel,
              maxDistance: r.maxDistance,
              refDistance: r.refDistance,
              rolloffFactor: r.rolloffFactor,
              panningModel: r.panningModel
            }), e._pannerAttr = {
              coneInnerAngle: typeof r.pannerAttr.coneInnerAngle < "u" ? r.pannerAttr.coneInnerAngle : e._coneInnerAngle,
              coneOuterAngle: typeof r.pannerAttr.coneOuterAngle < "u" ? r.pannerAttr.coneOuterAngle : e._coneOuterAngle,
              coneOuterGain: typeof r.pannerAttr.coneOuterGain < "u" ? r.pannerAttr.coneOuterGain : e._coneOuterGain,
              distanceModel: typeof r.pannerAttr.distanceModel < "u" ? r.pannerAttr.distanceModel : e._distanceModel,
              maxDistance: typeof r.pannerAttr.maxDistance < "u" ? r.pannerAttr.maxDistance : e._maxDistance,
              refDistance: typeof r.pannerAttr.refDistance < "u" ? r.pannerAttr.refDistance : e._refDistance,
              rolloffFactor: typeof r.pannerAttr.rolloffFactor < "u" ? r.pannerAttr.rolloffFactor : e._rolloffFactor,
              panningModel: typeof r.pannerAttr.panningModel < "u" ? r.pannerAttr.panningModel : e._panningModel
            });
          else
            return u = e._soundById(parseInt(o[0], 10)), u ? u._pannerAttr : e._pannerAttr;
        else o.length === 2 && (r = o[0], c = parseInt(o[1], 10));
        for (var g = e._getSoundIds(c), f = 0; f < g.length; f++)
          if (u = e._soundById(g[f]), u) {
            var m = u._pannerAttr;
            m = {
              coneInnerAngle: typeof r.coneInnerAngle < "u" ? r.coneInnerAngle : m.coneInnerAngle,
              coneOuterAngle: typeof r.coneOuterAngle < "u" ? r.coneOuterAngle : m.coneOuterAngle,
              coneOuterGain: typeof r.coneOuterGain < "u" ? r.coneOuterGain : m.coneOuterGain,
              distanceModel: typeof r.distanceModel < "u" ? r.distanceModel : m.distanceModel,
              maxDistance: typeof r.maxDistance < "u" ? r.maxDistance : m.maxDistance,
              refDistance: typeof r.refDistance < "u" ? r.refDistance : m.refDistance,
              rolloffFactor: typeof r.rolloffFactor < "u" ? r.rolloffFactor : m.rolloffFactor,
              panningModel: typeof r.panningModel < "u" ? r.panningModel : m.panningModel
            };
            var b = u._panner;
            b || (u._pos || (u._pos = e._pos || [0, 0, -0.5]), n(u, "spatial"), b = u._panner), b.coneInnerAngle = m.coneInnerAngle, b.coneOuterAngle = m.coneOuterAngle, b.coneOuterGain = m.coneOuterGain, b.distanceModel = m.distanceModel, b.maxDistance = m.maxDistance, b.refDistance = m.refDistance, b.rolloffFactor = m.rolloffFactor, b.panningModel = m.panningModel;
          }
        return e;
      }, Sound.prototype.init = /* @__PURE__ */ function(e) {
        return function() {
          var o = this, r = o._parent;
          o._orientation = r._orientation, o._stereo = r._stereo, o._pos = r._pos, o._pannerAttr = r._pannerAttr, e.call(this), o._stereo ? r.stereo(o._stereo) : o._pos && r.pos(o._pos[0], o._pos[1], o._pos[2], o._id);
        };
      }(Sound.prototype.init), Sound.prototype.reset = /* @__PURE__ */ function(e) {
        return function() {
          var o = this, r = o._parent;
          return o._orientation = r._orientation, o._stereo = r._stereo, o._pos = r._pos, o._pannerAttr = r._pannerAttr, o._stereo ? r.stereo(o._stereo) : o._pos ? r.pos(o._pos[0], o._pos[1], o._pos[2], o._id) : o._panner && (o._panner.disconnect(0), o._panner = void 0, r._refreshBuffer(o)), e.call(this);
        };
      }(Sound.prototype.reset);
      var n = function(e, o) {
        o = o || "spatial", o === "spatial" ? (e._panner = Howler.ctx.createPanner(), e._panner.coneInnerAngle = e._pannerAttr.coneInnerAngle, e._panner.coneOuterAngle = e._pannerAttr.coneOuterAngle, e._panner.coneOuterGain = e._pannerAttr.coneOuterGain, e._panner.distanceModel = e._pannerAttr.distanceModel, e._panner.maxDistance = e._pannerAttr.maxDistance, e._panner.refDistance = e._pannerAttr.refDistance, e._panner.rolloffFactor = e._pannerAttr.rolloffFactor, e._panner.panningModel = e._pannerAttr.panningModel, typeof e._panner.positionX < "u" ? (e._panner.positionX.setValueAtTime(e._pos[0], Howler.ctx.currentTime), e._panner.positionY.setValueAtTime(e._pos[1], Howler.ctx.currentTime), e._panner.positionZ.setValueAtTime(e._pos[2], Howler.ctx.currentTime)) : e._panner.setPosition(e._pos[0], e._pos[1], e._pos[2]), typeof e._panner.orientationX < "u" ? (e._panner.orientationX.setValueAtTime(e._orientation[0], Howler.ctx.currentTime), e._panner.orientationY.setValueAtTime(e._orientation[1], Howler.ctx.currentTime), e._panner.orientationZ.setValueAtTime(e._orientation[2], Howler.ctx.currentTime)) : e._panner.setOrientation(e._orientation[0], e._orientation[1], e._orientation[2])) : (e._panner = Howler.ctx.createStereoPanner(), e._panner.pan.setValueAtTime(e._stereo, Howler.ctx.currentTime)), e._panner.connect(e._node), e._paused || e._parent.pause(e._id, !0).play(e._id, !0);
      };
    })();
  }(He)), He;
}
var De = Zn();
const mt = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
function eo(s) {
  const n = [];
  for (const e of s.split(/\r?\n/)) {
    const o = [...e.matchAll(mt)], r = e.replace(mt, "").trim();
    if (!(!r || o.length === 0))
      for (const c of o) {
        const u = Number(c[1]), g = Number(c[2]), f = c[3] ?? "0", m = Number(f) / 10 ** f.length;
        n.push({ time: u * 60 + g + m, text: r });
      }
  }
  return n.sort((e, o) => e.time - o.time);
}
function to(s, n) {
  let e = -1;
  for (let o = 0; o < s.length && !((s[o]?.time ?? Number.POSITIVE_INFINITY) > n); o += 1)
    e = o;
  return e;
}
class no {
  constructor(n) {
    this.config = n, this.state = In(n.initialVolume, n.order), De.Howler.volume(this.state.volume), this.root.id = "ff-music-player", this.root.className = "ff-music-player", this.root.dataset.i18nAttr = "aria-label:music.title", this.root.innerHTML = `
      <button class="ff-music-cover" type="button" data-action="expand" data-i18n-attr="aria-label:music.togglePlaylist">
        <img data-i18n-attr="alt:music.coverAlt" src="/blog/media/takina/avatar.png">
      </button>
      <div class="ff-music-main">
        <div class="ff-music-meta"><strong data-i18n="music.title"></strong><span data-i18n="music.hint"></span></div>
        <div class="ff-music-lyric" aria-live="polite" data-i18n="music.ready"></div>
        <input class="ff-music-progress" type="range" min="0" max="1000" value="0" data-i18n-attr="aria-label:music.progress">
        <div class="ff-music-controls">
          <button type="button" data-action="previous" data-i18n-attr="aria-label:music.previous">⏮</button>
          <button type="button" data-action="toggle">▶</button>
          <button type="button" data-action="next" data-i18n-attr="aria-label:music.next">⏭</button>
          <button type="button" data-action="order" data-i18n-attr="aria-label:music.order.toggle">↻</button>
          <input class="ff-music-volume" type="range" min="0" max="100" data-i18n-attr="aria-label:music.volume">
        </div>
      </div>
      <div class="ff-music-list" data-i18n-attr="aria-label:music.playlist"></div>`, this.renderLocale(), this.unsubscribeLocale = re(() => this.renderLocale()), document.body.append(this.root), this.alignToSidebar(), window.addEventListener("resize", this.onResize), this.bind(), this.loadPlaylist();
  }
  root = document.createElement("section");
  tracks = [];
  currentIndex = 0;
  sound;
  state;
  lyrics = [];
  frame;
  expanded = !1;
  docked = !1;
  open = !1;
  listeners = /* @__PURE__ */ new Set();
  onResize = () => this.alignToSidebar();
  unsubscribeLocale;
  destroy() {
    window.removeEventListener("resize", this.onResize), this.unsubscribeLocale(), this.frame !== void 0 && cancelAnimationFrame(this.frame), this.sound?.unload(), this.listeners.clear(), this.root.remove();
  }
  /** Listeners receive the current snapshot immediately, then every change. */
  subscribe(n) {
    return this.listeners.add(n), n(this.snapshot()), () => this.listeners.delete(n);
  }
  /** A docked player is a popover of the dock, hidden until opened. */
  setDocked(n) {
    this.docked = n, this.root.classList.toggle("is-docked", n), n || this.setOpen(!1), this.alignToSidebar();
  }
  setOpen(n) {
    this.open = n && this.docked, this.root.classList.toggle("is-open", this.open), this.emit();
  }
  isOpen() {
    return this.open;
  }
  alignToSidebar() {
    const e = (!this.docked && window.innerWidth > 1200 ? document.querySelector("#aside-content .card-widget") : null)?.getBoundingClientRect();
    if (!e?.width) {
      this.root.style.removeProperty("left"), this.root.style.removeProperty("width");
      return;
    }
    this.root.style.left = `${Math.round(e.left)}px`, this.root.style.width = `${Math.round(e.width)}px`;
  }
  async loadPlaylist() {
    this.tracks = [...this.config.localTracks];
    try {
      if (this.config.apiBase) {
        const e = await fetch(`${this.config.apiBase}/playlist`, {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(6e3)
        });
        if (e.ok) {
          const o = await e.json(), r = new Set(this.tracks.map((c) => `${c.source}:${c.id}`));
          for (const c of o.tracks ?? []) {
            const u = `${c.source}:${c.id}`;
            r.has(u) || this.tracks.push(c);
          }
        }
      }
    } catch {
    }
    const n = this.tracks.findIndex((e) => e.id === this.state.trackId);
    this.currentIndex = n >= 0 ? n : 0, this.renderTrack(), this.renderList();
  }
  bind() {
    this.root.addEventListener("click", (e) => {
      const o = e.target.closest("[data-action]");
      if (!o) return;
      const r = o.dataset.action;
      r === "toggle" && this.toggle(), r === "previous" && this.previous(), r === "next" && this.next(!1), r === "order" && this.cycleOrder(), r === "expand" && this.setExpanded(!this.expanded), r === "select" && this.select(Number(o.dataset.index));
    }), this.root.querySelector(".ff-music-volume")?.addEventListener("input", (e) => {
      this.state.volume = Number(e.target.value) / 100, De.Howler.volume(this.state.volume), this.persist();
    }), this.root.querySelector(".ff-music-progress")?.addEventListener("change", (e) => {
      const o = this.sound?.duration() ?? 0;
      o > 0 && this.sound?.seek(Number(e.target.value) / 1e3 * o);
    });
    const n = this.root.querySelector(".ff-music-volume");
    n && (n.value = String(Math.round(this.state.volume * 100))), this.installMediaSession();
  }
  toggle() {
    if (this.tracks.length) {
      if (!this.sound) {
        this.loadCurrent(!0);
        return;
      }
      this.sound.playing() ? this.sound.pause() : this.sound.play();
    }
  }
  async loadCurrent(n) {
    const e = this.tracks[this.currentIndex];
    if (!e) return;
    this.sound?.unload();
    const o = e.source === "local" ? e.url : `${this.config.apiBase}/tracks/${encodeURIComponent(e.neteaseId)}/stream`;
    this.sound = new De.Howl({
      src: [o],
      html5: !0,
      volume: this.state.volume,
      onplay: () => this.onPlay(),
      onpause: () => this.onPause(),
      onstop: () => this.onPause(),
      onend: () => this.next(!0),
      onloaderror: () => this.skipUnavailable(),
      onplayerror: () => this.onPause()
    }), await this.loadLyrics(e), this.renderTrack(), this.updateMediaMetadata(e), n && this.sound.play();
  }
  async loadLyrics(n) {
    const e = n.source === "local" ? n.lyric : `${this.config.apiBase}/tracks/${n.neteaseId}/lyric`;
    if (!e) {
      this.lyrics = [];
      return;
    }
    try {
      const o = await fetch(e, { signal: AbortSignal.timeout(5e3) }), r = o.headers.get("content-type")?.includes("json") ? (await o.json()).lyric ?? "" : await o.text();
      this.lyrics = eo(r);
    } catch {
      this.lyrics = [];
    }
  }
  onPlay() {
    this.root.classList.add("is-playing"), this.renderToggle(!0), "mediaSession" in navigator && (navigator.mediaSession.playbackState = "playing"), this.emit(), this.tick();
  }
  onPause() {
    this.root.classList.remove("is-playing"), this.renderToggle(!1), "mediaSession" in navigator && (navigator.mediaSession.playbackState = "paused"), this.persist(), this.emit();
  }
  tick = () => {
    const n = Number(this.sound?.seek() ?? 0), e = this.sound?.duration() ?? 0, o = this.root.querySelector(".ff-music-progress");
    o && e > 0 && (o.value = String(Math.round(n / e * 1e3))), this.renderLyric(n), this.sound?.playing() && (this.frame = requestAnimationFrame(this.tick));
  };
  previous() {
    this.currentIndex = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length, this.loadCurrent(!0);
  }
  next(n) {
    if (!this.tracks.length) return;
    if (n && this.state.order === "single") return void this.loadCurrent(!0);
    const e = oo(this.currentIndex, this.tracks.length, this.state.order, n);
    if (e === -1) return this.onPause();
    this.currentIndex = e, this.loadCurrent(!0);
  }
  select(n) {
    !Number.isInteger(n) || n < 0 || n >= this.tracks.length || (this.currentIndex = n, this.loadCurrent(!0));
  }
  skipUnavailable() {
    if (this.tracks.length <= 1) return this.onPause();
    this.next(!1);
  }
  cycleOrder() {
    const n = ["list", "loop", "single", "random"], e = n.indexOf(this.state.order);
    this.state.order = n[(e + 1) % n.length] ?? "loop", this.renderOrder(), this.persist();
  }
  renderTrack() {
    const n = this.tracks[this.currentIndex];
    if (!n) return;
    const e = this.root.querySelector(".ff-music-meta strong"), o = this.root.querySelector(".ff-music-meta span"), r = this.root.querySelector(".ff-music-cover img");
    e && (delete e.dataset.i18n, e.textContent = n.title), o && (delete o.dataset.i18n, o.textContent = n.artists.join(" / ")), r && (r.src = n.cover ?? "/blog/media/takina/avatar.png"), this.state.trackId = n.id, this.persist(), this.emit();
  }
  renderList() {
    const n = this.root.querySelector(".ff-music-list");
    n && (n.replaceChildren(), this.tracks.forEach((e, o) => {
      const r = document.createElement("button");
      r.type = "button", r.dataset.action = "select", r.dataset.index = String(o), r.textContent = `${e.title} · ${e.artists.join(" / ")}`, n.append(r);
    }));
  }
  setExpanded(n) {
    this.expanded = n, this.root.classList.toggle("is-expanded", n);
  }
  renderLocale() {
    ie(this.root), this.renderToggle(), this.renderOrder(), this.sound && this.renderLyric(Number(this.sound.seek() ?? 0)), this.emit();
  }
  renderToggle(n = this.sound?.playing() ?? !1) {
    const e = this.root.querySelector("[data-action=toggle]");
    e && (e.textContent = n ? "⏸" : "▶", e.setAttribute("aria-label", I(n ? "media.pause" : "media.play")));
  }
  renderOrder() {
    const n = this.root.querySelector("[data-action=order]"), e = I(`music.order.${this.state.order}`);
    n && (n.title = I("music.order.current", { mode: e }));
  }
  renderLyric(n) {
    const e = this.root.querySelector(".ff-music-lyric");
    if (!e) return;
    delete e.dataset.i18n;
    const o = this.lyrics[to(this.lyrics, n)]?.text;
    e.textContent = o ?? (this.lyrics.length ? "♪" : I("music.instrumental"));
  }
  snapshot() {
    const n = this.tracks[this.currentIndex];
    return {
      title: n?.title ?? I("music.title"),
      artists: n?.artists.join(" / ") ?? "",
      playing: this.sound?.playing() ?? !1,
      open: this.open
    };
  }
  emit() {
    const n = this.snapshot();
    this.listeners.forEach((e) => e(n));
  }
  persist() {
    On({ ...this.state, seek: Number(this.sound?.seek() ?? 0) });
  }
  installMediaSession() {
    "mediaSession" in navigator && (navigator.mediaSession.setActionHandler("play", () => this.toggle()), navigator.mediaSession.setActionHandler("pause", () => this.toggle()), navigator.mediaSession.setActionHandler("previoustrack", () => this.previous()), navigator.mediaSession.setActionHandler("nexttrack", () => this.next(!1)));
  }
  updateMediaMetadata(n) {
    "mediaSession" in navigator && (navigator.mediaSession.metadata = new MediaMetadata({
      title: n.title,
      artist: n.artists.join(" / "),
      album: n.source === "netease" ? n.album : "Takina Ying",
      artwork: n.cover ? [{ src: n.cover }] : void 0
    }));
  }
}
function oo(s, n, e, o, r = Math.random) {
  return n <= 0 ? -1 : e === "single" && o ? s : e === "random" ? Math.floor(r() * n) : s + 1 < n ? s + 1 : e === "list" && o ? -1 : 0;
}
const io = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="6.2" cy="17.8" r="2.2"/><path d="M4 10.5a9.5 9.5 0 0 1 9.5 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 4.5a15.5 15.5 0 0 1 15.5 15.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', ro = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>', so = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>', ao = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5zm16 0A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2V5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
class co {
  constructor(n, e) {
    this.homePath = n, this.handlers = e, this.root.className = "ff-nav-actions";
    const o = `${this.homePath.replace(/\/+$/, "")}/feed.xml`;
    this.root.innerHTML = `
      <button type="button" class="ff-nav-btn ff-nav-lang" data-nav-action="lang"></button>
      <a class="ff-nav-btn ff-nav-rss" data-nav-action="rss" href="${o}" target="_blank" rel="noopener noreferrer">${io}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${ao}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false"></button>`, this.root.addEventListener("click", this.onClick), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.unsubscribeLocale = re(() => this.render()), this.mount(), this.render();
  }
  root = document.createElement("div");
  themeObserver;
  unsubscribeLocale;
  minimal = !1;
  refresh() {
    this.mount(), this.render();
  }
  syncMinimal(n) {
    this.minimal = n;
    const e = this.root.querySelector('[data-nav-action="minimal"]');
    if (!e) return;
    e.setAttribute("aria-pressed", String(n)), e.classList.toggle("is-active", n);
    const o = I(n ? "nav.minimalOff" : "nav.minimalOn");
    e.setAttribute("aria-label", o), e.title = o;
  }
  destroy() {
    this.root.removeEventListener("click", this.onClick), this.themeObserver.disconnect(), this.unsubscribeLocale(), this.root.remove();
  }
  mount() {
    const n = document.querySelector("#nav #nav-right");
    if (!n || n.contains(this.root)) return;
    const e = n.querySelector("#randomPost_button") ?? n.firstElementChild;
    e ? n.insertBefore(this.root, e) : n.prepend(this.root);
  }
  render() {
    const n = this.root.querySelector('[data-nav-action="lang"]');
    if (n) {
      n.textContent = I("nav.langToggle");
      const o = I("nav.switchLang");
      n.setAttribute("aria-label", o), n.title = o;
    }
    const e = this.root.querySelector('[data-nav-action="rss"]');
    if (e) {
      const o = I("nav.rss");
      e.setAttribute("aria-label", o), e.title = o;
    }
    this.syncMinimal(this.minimal), this.syncTheme();
  }
  syncTheme() {
    const n = document.documentElement.getAttribute("data-theme") === "dark", e = this.root.querySelector('[data-nav-action="theme"]');
    if (!e) return;
    e.innerHTML = n ? ro : so, e.setAttribute("aria-pressed", String(n));
    const o = I(n ? "dock.theme.toLight" : "dock.theme.toDark");
    e.setAttribute("aria-label", o), e.title = o;
  }
  onClick = (n) => {
    const e = n.target?.closest("button[data-nav-action]");
    if (!e) return;
    const o = e.dataset.navAction;
    if (o === "lang") {
      const r = oe().toLowerCase().startsWith("zh") ? "en" : "zh-CN";
      Ie(r);
      return;
    }
    if (o === "minimal") {
      this.handlers.toggleMinimal();
      return;
    }
    if (o === "theme") {
      const r = window.Solitude;
      if (r?.switchDarkMode) r.switchDarkMode();
      else {
        const c = document.documentElement;
        c.setAttribute("data-theme", c.getAttribute("data-theme") === "dark" ? "light" : "dark");
      }
    }
  };
}
class lo {
  unsubscribeLocale;
  constructor() {
    document.addEventListener("click", this.onClick), this.unsubscribeLocale = re((n) => {
      this.sync(this.normalizeLang(n));
    }), this.refresh();
  }
  refresh() {
    const e = this.langFromHash() ?? this.normalizeLang(oe());
    this.sync(e);
  }
  destroy() {
    document.removeEventListener("click", this.onClick), this.unsubscribeLocale();
  }
  onClick = (n) => {
    const e = n.target?.closest("[data-switch-lang]");
    if (!e) return;
    const o = e.dataset.switchLang;
    if (!o) return;
    n.preventDefault();
    const r = this.normalizeLang(o);
    this.sync(r), history.replaceState && history.replaceState(null, "", `#${r}`), Ie(r);
  };
  langFromHash() {
    const n = window.location.hash.replace(/^#/, "").trim();
    if (!n) return;
    const e = this.normalizeLang(n);
    return document.querySelector(`[data-post-lang="${e}"]`) ? e : void 0;
  }
  normalizeLang(n) {
    return n.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
  sync(n) {
    const e = [...document.querySelectorAll("[data-post-lang]")];
    if (e.length === 0) return;
    const r = new Set(e.map((c) => c.dataset.postLang)).has(n) ? n : e[0]?.dataset.postLang ?? "en";
    for (const c of e) {
      const u = c.dataset.postLang === r;
      c.hidden = !u;
    }
    document.querySelectorAll("[data-switch-lang]").forEach((c) => {
      const u = this.normalizeLang(c.dataset.switchLang ?? "") === r;
      c.classList.toggle("is-active", u), c.setAttribute("aria-current", u ? "true" : "false");
    }), this.syncToc();
  }
  /** Hide TOC items pointing to headings inside hidden bilingual sections. */
  syncToc() {
    const n = document.querySelector("#card-toc, #toc-content");
    if (n)
      for (const e of n.querySelectorAll("li.toc-item")) {
        const r = e.querySelector(":scope > a.toc-link[href^='#']")?.getAttribute("href");
        if (!r || r.length < 2) continue;
        let c = r.slice(1);
        try {
          c = decodeURIComponent(c);
        } catch {
        }
        const g = document.getElementById(c)?.closest("[data-post-lang]");
        e.hidden = !!g?.hidden;
      }
  }
}
class uo {
  constructor(n, e) {
    this.settings = n, this.onChange = e, this.root.className = "ff-settings", this.root.innerHTML = `
      <button class="ff-settings-trigger" type="button" data-i18n-attr="aria-label:settings.trigger" aria-expanded="false">✦</button>
      <div class="ff-settings-panel" hidden>
        <strong data-i18n="settings.title"></strong>
        <label><span data-i18n="settings.minimal"></span><input type="checkbox" data-setting="minimal"></label>
        <label><span data-i18n="settings.video"></span><input type="checkbox" data-setting="video"></label>
        <label><span data-i18n="settings.carousel"></span><input type="checkbox" data-setting="carousel"></label>
        <label><span data-i18n="settings.effects"></span><input type="checkbox" data-setting="effects"></label>
        <label><span data-i18n="settings.live2d"></span><input type="checkbox" data-setting="live2d"></label>
        <label><span data-i18n="settings.overlay"></span><input type="range" min="0" max="85" data-setting="overlayOpacity"></label>
        <label class="ff-settings-locale" hidden><span data-i18n="settings.language"></span><select data-locale></select></label>
        <div class="ff-settings-mode">
          <button type="button" data-mode="wallpaper" data-i18n="settings.mode.wallpaper"></button>
          <button type="button" data-mode="video" data-i18n="settings.mode.video"></button>
        </div>
      </div>`, ie(this.root), this.renderLocales(), document.body.append(this.root), this.sync(), this.bind(), this.disposers.push(
      re(() => {
        ie(this.root), this.renderLocales();
      }),
      Nn(() => this.renderLocales())
    );
  }
  root = document.createElement("aside");
  disposers = [];
  destroy() {
    this.disposers.forEach((n) => n()), this.root.remove();
  }
  /** External controls (the dock) change settings through the same commit path. */
  patch(n) {
    this.settings = { ...this.settings, ...n }, this.commit();
  }
  setVideoFallback() {
    this.settings = { ...this.settings, backgroundMode: "wallpaper" }, this.commit();
  }
  bind() {
    const n = this.root.querySelector(".ff-settings-trigger"), e = this.root.querySelector(".ff-settings-panel");
    n?.addEventListener("click", () => {
      e && (e.hidden = !e.hidden, n.setAttribute("aria-expanded", String(!e.hidden)));
    }), this.root.querySelectorAll("[data-setting]").forEach((r) => {
      r.addEventListener("input", () => {
        const c = r.dataset.setting;
        c === "overlayOpacity" ? this.settings.overlayOpacity = Number(r.value) / 100 : c === "minimal" ? this.settings.minimal = r.checked : c === "video" ? this.settings.video = r.checked : c === "carousel" ? this.settings.carousel = r.checked : c === "effects" ? this.settings.effects = r.checked : c === "live2d" && (this.settings.live2d = r.checked), this.commit();
      });
    });
    const o = this.root.querySelector("[data-locale]");
    o?.addEventListener("change", () => {
      Ie(o.value).then((r) => {
        r || (o.value = oe());
      });
    }), this.root.querySelectorAll("[data-mode]").forEach((r) => {
      r.addEventListener("click", () => {
        this.settings.backgroundMode = r.dataset.mode === "video" ? "video" : "wallpaper", this.commit();
      });
    });
  }
  /** One option per registered locale; the row stays hidden until there is a choice. */
  renderLocales() {
    const n = this.root.querySelector(".ff-settings-locale"), e = n?.querySelector("select");
    if (!n || !e) return;
    const o = Ot();
    n.hidden = o.length < 2, e.replaceChildren(...o.map(({ code: r, label: c }) => {
      const u = document.createElement("option");
      return u.value = r, u.lang = r, u.textContent = c === r ? r : `${c} (${r})`, u;
    })), e.value = oe();
  }
  commit() {
    En(this.settings), this.sync(), this.onChange({ ...this.settings });
  }
  sync() {
    const n = this.root.querySelector('[data-setting="minimal"]');
    n && (n.checked = !!this.settings.minimal);
    for (const o of ["video", "carousel", "effects", "live2d"]) {
      const r = this.root.querySelector(`[data-setting=${o}]`);
      r && (r.checked = this.settings[o]);
    }
    const e = this.root.querySelector("[data-setting=overlayOpacity]");
    e && (e.value = String(Math.round(this.settings.overlayOpacity * 100))), this.root.querySelectorAll("[data-mode]").forEach((o) => {
      o.classList.toggle("is-active", o.dataset.mode === this.settings.backgroundMode);
    });
  }
}
const fo = ["title", "heotip", "alt"], ho = [
  "nav.home",
  "nav.articles",
  "nav.archives",
  "nav.categories",
  "nav.tags",
  "nav.projects",
  "nav.community",
  "nav.links",
  "nav.profile",
  "nav.music",
  "nav.about"
], po = ["time.justNow", "time.minutesAgo", "time.hoursAgo", "time.daysAgo", "time.monthsAgo"], mo = [
  {
    selector: "#nav .menus_items a.site-page, #sidebar-menus .menus_items a.site-page",
    label: ":scope > span",
    keys: ho
  },
  {
    selector: "#site-name, #page-name-text, #randomPost_button > a, #search-button > a, #nav-totop",
    attributesOnly: !0,
    keys: ["nav.backHome", "nav.backToTop", "nav.randomPost", "nav.search"]
  },
  { selector: "#sidebar-menus .site-data .headline", keys: ["nav.archives", "nav.categories", "nav.tags"] },
  { selector: "#sidebar-menus > .sidebar-menu-item-title", keys: ["sidebar.function", "sidebar.tags"] },
  { selector: "#sidebar-menus .darkmode_switchbutton > span", keys: ["sidebar.displayMode"] },
  {
    selector: "#category-bar .category-bar-item > a, #category-bar .category-bar-more",
    label: ":scope > span:not(.category-bar-link-icon)",
    keys: [
      "categoryBar.featured",
      "categoryBar.featuredTip",
      "categoryBar.allPosts",
      "categoryBar.allPostsTip",
      "categoryBar.more",
      "categoryBar.moreTip",
      "categoryBar.categoryTip"
    ]
  },
  {
    selector: "#aside-content #sayhi",
    keys: [
      "aside.greeting.morning",
      "aside.greeting.noon",
      "aside.greeting.afternoon",
      "aside.greeting.night",
      "aside.greeting.goodnight",
      "aside.greeting.longTimeNoSee",
      "aside.greeting.welcomeBack"
    ]
  },
  { selector: "#aside-content .card-info .avatar img", attributesOnly: !0, keys: ["aside.avatarAlt"] },
  { selector: "#aside-content .card-info .description", keys: ["aside.bioDescription"] },
  { selector: "#aside-content .card-info .bottom-group .desc", keys: ["aside.bioTagline"] },
  { selector: "#aside-content .card-recent-post .item-headline > span", keys: ["aside.recentPosts"] },
  { selector: "#aside-content .webinfo-item .item-name", keys: ["aside.postsCount", "aside.runtime", "aside.lastUpdate"] },
  { selector: "#aside-content #runtimeshow", keys: ["aside.daysUnit"] },
  { selector: "#aside-content .webinfo-item time, #recent-posts .post-meta-date time", keys: po },
  { selector: "#recent-posts .recent-post-info-top-tips > span.original", keys: ["post.new"] },
  { selector: "#recent-posts .recent-post-info-top-tips > .unvisited-post", keys: ["post.unread"] },
  { selector: "#st-footer .footer-title", keys: ["footer.navigation", "footer.resources"] },
  { selector: "#st-footer .footer-item", keys: ["footer.archives", "footer.projects", "footer.tags", "footer.about", "footer.credits"] },
  { selector: "#footer_mini_logo, #footer_mini_logo img", attributesOnly: !0, keys: ["nav.backToTop"] },
  { selector: "#footer-bar .copyright", keys: ["footer.copyright"] },
  { selector: "#footer-bar .beian-group > .footer-bar-link", keys: ["footer.framework", "footer.theme"] }
], xe = /* @__PURE__ */ new WeakMap(), gt = /* @__PURE__ */ new Map();
function Le(s) {
  return s.replace(/\s+/g, " ").trim();
}
function go(s) {
  let n = gt.get(s);
  if (!n) {
    const e = [], o = Le(he[s]).split(/(\{\w+\})/).map((r) => {
      const c = /^\{(\w+)\}$/.exec(r)?.[1];
      return c ? (e.push(c), "(.+?)") : r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("");
    n = { regex: new RegExp(`^${o}$`), names: e }, gt.set(s, n);
  }
  return n;
}
function vo(s, n) {
  const e = Le(s);
  if (e)
    for (const o of n) {
      const { regex: r, names: c } = go(o), u = r.exec(e);
      if (u)
        return c.length ? { key: o, params: Object.fromEntries(c.map((g, f) => [g, u[f + 1]])) } : { key: o };
    }
}
function bo(s, n) {
  if (!n.attributesOnly) {
    if (n.label) {
      const e = s.querySelector(n.label);
      if (e) return e;
    }
    return s.children.length ? [...s.childNodes].find((e) => e.nodeType === Node.TEXT_NODE && !!e.textContent?.trim()) : s;
  }
}
function _o(s, n, e) {
  return n !== "text" ? s.getAttribute(n) : e?.textContent ?? null;
}
function yo(s, n, e, o) {
  n !== "text" ? s.setAttribute(n, e) : o && (o.textContent = e);
}
function wo(s) {
  return `data-theme-i18n-${s}`;
}
function ko(s, n, e) {
  return oe() !== "en" || String(e?.count ?? "") !== "1" ? n : s === "time.minutesAgo" ? n.replace(/\bminutes\b/, "minute") : s === "time.hoursAgo" ? n.replace(/\bhours\b/, "hour") : s === "time.daysAgo" || s === "aside.daysUnit" ? n.replace(/\bdays\b/, "day") : s === "time.monthsAgo" ? n.replace(/\bmonths\b/, "month") : n;
}
function vt(s, n, e, o) {
  const r = _o(s, n, o);
  if (r === null) return;
  const c = Le(r), u = xe.get(s)?.get(n), g = wo(n);
  let f = s.getAttribute(g), m = So(s.getAttribute(`${g}-params`));
  if (!f || u !== c) {
    const i = vo(c, e);
    if (i)
      f = i.key, m = i.params, s.setAttribute(g, f), m ? s.setAttribute(`${g}-params`, JSON.stringify(m)) : s.removeAttribute(`${g}-params`);
    else if (u !== void 0 || !f || !(f in he)) {
      s.removeAttribute(g), s.removeAttribute(`${g}-params`), xe.get(s)?.delete(n);
      return;
    }
  }
  const b = ko(f, I(f, m), m);
  r !== b && yo(s, n, b, o);
  let t = xe.get(s);
  t || xe.set(s, t = /* @__PURE__ */ new Map()), t.set(n, Le(b));
}
function So(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
function bt(s = document) {
  for (const n of mo)
    for (const e of s.querySelectorAll(n.selector)) {
      const o = bo(e, n);
      o && vt(e, "text", n.keys, o);
      for (const r of fo) vt(e, r, n.keys);
    }
}
const Ao = "#sayhi, #runtimeshow, .webinfo-item time, .post-meta-date time";
class To {
  observer = new MutationObserver(() => this.schedule());
  scheduled = !1;
  refresh() {
    bt(), document.querySelectorAll(".ff-pages-comments, .ff-post-reading-meta, .ff-archive-heading").forEach(ie), document.querySelectorAll("#card-toc .item-headline > span").forEach((n) => {
      n.textContent = I("post.toc");
    }), this.observer.disconnect();
    for (const n of document.querySelectorAll(Ao))
      this.observer.observe(n, { childList: !0, characterData: !0, subtree: !0 });
  }
  destroy() {
    this.observer.disconnect();
  }
  schedule() {
    this.scheduled || (this.scheduled = !0, queueMicrotask(() => {
      this.scheduled = !1, bt();
    }));
  }
}
function xo(s) {
  if (!s || typeof s != "object") return;
  const n = s, e = (c) => {
    if (typeof c != "number" && !(typeof c == "string" && /^\d+$/.test(c))) return;
    const u = Number(c);
    return Number.isSafeInteger(u) && u >= 0 ? u : void 0;
  }, o = e(n.busuanzi_today_pv), r = e(n.busuanzi_site_pv);
  if (!(o === void 0 || r === void 0 || r < o))
    return { today: o, total: r };
}
class Lo {
  page;
  counts;
  status = "loading";
  request;
  unsubscribe = re(() => this.render());
  refresh() {
    if (!document.querySelector("[data-visit-stats]")) return;
    const n = location.origin + location.pathname;
    if (this.page === n) {
      this.render();
      return;
    }
    this.page = n, this.request?.abort(), this.counts = void 0;
    const e = location.hostname;
    if (e === "localhost" || e.endsWith(".localhost") || !e.includes(".") || e.includes(":") || /^(\d{1,3}\.){3}\d{1,3}$/.test(e)) {
      this.status = "local", this.render();
      return;
    }
    this.status = "loading", this.render();
    const o = new AbortController();
    this.request = o;
    const r = window.setTimeout(() => o.abort(), 6e3);
    let c = "";
    try {
      document.referrer && (c = new URL(document.referrer).origin);
    } catch {
    }
    fetch("https://cdn.busuanzi.cc/api.php", {
      method: "POST",
      body: JSON.stringify({ url: n, referrer: c }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal: o.signal
    }).then(async (u) => {
      if (!u.ok) throw new Error("Visit counts unavailable");
      const g = xo(await u.json());
      if (!g) throw new Error("Invalid visit counts");
      this.request === o && (this.counts = g, this.status = "ready");
    }).catch(() => {
      this.request === o && (this.counts = void 0, this.status = "unavailable");
    }).finally(() => {
      window.clearTimeout(r), this.request === o && this.render();
    });
  }
  render() {
    const n = document.querySelector("[data-visit-stats]");
    if (n) {
      ie(n), n.dataset.status = this.status, n.title = I(`visits.${this.status}`), n.setAttribute("aria-busy", String(this.status === "loading"));
      for (const e of ["today", "total"]) {
        const o = n.querySelector(`[data-visit-${e}]`);
        o && (o.textContent = this.counts ? new Intl.NumberFormat(oe()).format(this.counts[e]) : "—");
      }
    }
  }
  destroy() {
    this.unsubscribe(), this.request?.abort(), this.request = void 0;
  }
}
class Mo {
  constructor(n) {
    this.config = n, this.ensureHomeHero(), this.isMobile = matchMedia(`(max-width: ${n.mobile.breakpoint - 1}px)`).matches;
    const e = {
      schema: 1,
      backgroundMode: n.background.defaultMode,
      carousel: !0,
      video: n.background.video.enabled,
      overlayOpacity: n.background.overlayOpacity,
      effects: n.effects.enabled,
      live2d: n.live2d.defaultEnabled,
      minimal: !1
    };
    this.settings = Mn(e), this.applyMinimalState(), this.background = new An(
      n,
      this.effectiveBackgroundSettings(),
      () => this.settingsPanel?.setVideoFallback()
    ), n.music.enabled && (this.music = new no(n.music)), this.settingsPanel = new uo({ ...this.settings }, (o) => this.applySettings(o)), this.dock = new Yn({
      toggleBackground: () => this.toggleBackground(),
      toggleCompanion: () => this.toggleCompanion()
    }, this.music), this.dock.onMove(() => this.live2d?.followPerch()), this.navActions = new co(n.site.homePath, {
      toggleMinimal: () => this.toggleMinimal()
    }), this.navActions.syncMinimal(!!this.settings.minimal), this.bento = new Wn(n.site.homePath, this.music, n.projects), this.themeI18n.refresh(), this.bento.refresh(), this.giscus = new Kn(n.giscus), this.syncDock(), this.applyEffects(), this.applyLive2D(), this.bindLifecycle(), this.postBilingual.refresh(), this.visitStats.refresh(), this.disposers.push(re(() => {
      Qn(), this.themeI18n.refresh(), this.bento.refreshPosts();
    }));
  }
  background;
  music;
  live2d;
  live2dGeneration = 0;
  effects;
  settingsPanel;
  dock;
  navActions;
  bento;
  giscus;
  themeI18n = new To();
  postBilingual = new lo();
  visitStats = new Lo();
  settings;
  disposers = [];
  reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  isMobile;
  refreshPage() {
    this.ensureHomeHero(), this.themeI18n.refresh(), this.bento.refresh(), this.bento.refreshPosts(), this.navActions.refresh(), this.effects?.refreshPage(), this.dock.refresh(), this.postBilingual.refresh(), this.giscus.refresh(), this.visitStats.refresh(), requestAnimationFrame(() => this.music?.alignToSidebar());
  }
  ensureHomeHero() {
    const n = document.querySelector("#home_top");
    if (!n || n.querySelector(".ff-hero-copy")) return;
    const e = document.createElement("div");
    e.className = "ff-hero-copy";
    const o = document.createElement("h1");
    o.className = "ff-hero-title", o.textContent = this.config.site.title;
    const r = document.createElement("span");
    r.className = "ff-quote-zh", r.lang = "zh-CN";
    const c = document.createElement("span");
    c.className = "ff-quote-ja", c.lang = "ja";
    const u = this.config.site.subtitle[0];
    if (!u) return;
    r.textContent = u.text, c.textContent = u.ja ?? "";
    const g = document.createElement("a");
    g.className = "ff-quote-source", g.target = "_blank", g.rel = "noopener noreferrer", e.append(o, c, r, g), Ge(e, u), n.prepend(e);
  }
  destroy() {
    this.disposers.forEach((n) => n()), this.bento.destroy(), this.navActions.destroy(), this.giscus.destroy(), this.dock.destroy(), this.background.destroy(), this.music?.destroy(), this.live2dGeneration++, this.live2d?.stop(), this.effects?.stop(), this.settingsPanel.destroy(), this.themeI18n.destroy(), this.postBilingual.destroy(), this.visitStats.destroy(), delete document.documentElement.dataset.minimal, delete window.__fireflyEnhancements;
  }
  effectiveBackgroundSettings() {
    return this.settings.minimal ? { ...this.settings, backgroundMode: "wallpaper", carousel: !1, video: !1 } : this.settings;
  }
  applyMinimalState() {
    this.settings.minimal ? document.documentElement.setAttribute("data-minimal", "true") : document.documentElement.removeAttribute("data-minimal");
  }
  applySettings(n) {
    const e = n.effects !== this.settings.effects, o = n.live2d !== this.settings.live2d, r = !!n.minimal != !!this.settings.minimal;
    this.settings = n, this.applyMinimalState(), this.navActions.syncMinimal(!!this.settings.minimal), this.background.updateSettings(this.effectiveBackgroundSettings()), (e || r) && this.applyEffects(), e || o ? (this.live2d?.stop(), this.live2d = void 0, this.applyLive2D()) : r && !this.settings.minimal && !this.live2d && this.applyLive2D(), this.syncDock();
  }
  get videoAvailable() {
    return !this.settings.minimal && this.config.background.video.enabled && !this.reducedMotion && !(this.isMobile && !this.config.mobile.video);
  }
  get companionAvailable() {
    return !this.settings.minimal && this.config.live2d.enabled && !this.reducedMotion && !(this.isMobile && !this.config.mobile.live2d);
  }
  syncDock() {
    this.dock.sync({
      backgroundMode: this.background.getMode(),
      videoAvailable: this.videoAvailable,
      companion: !this.settings.minimal && this.settings.live2d && this.settings.effects,
      companionAvailable: this.companionAvailable
    });
  }
  toggleBackground() {
    this.background.getMode() === "video" ? this.settingsPanel.patch({ backgroundMode: "wallpaper" }) : this.settingsPanel.patch({ backgroundMode: "video", video: !0 });
  }
  toggleMinimal() {
    this.settingsPanel.patch({ minimal: !this.settings.minimal });
  }
  toggleCompanion() {
    if (this.settings.live2d && this.settings.effects) {
      this.settingsPanel.patch({ live2d: !1 });
      return;
    }
    qn(), this.settingsPanel.patch({ live2d: !0, effects: !0, minimal: !1 });
  }
  applyEffects() {
    this.effects?.stop(), this.effects = void 0, !(this.settings.minimal || !this.settings.effects || this.reducedMotion || this.isMobile) && (this.effects = new Jn(this.config), this.effects.start());
  }
  async applyLive2D() {
    const n = ++this.live2dGeneration;
    if (!(this.settings.minimal || !this.settings.live2d || !this.settings.effects || !this.config.live2d.enabled || this.reducedMotion || this.isMobile && !this.config.mobile.live2d))
      try {
        const { Live2DManager: e } = await import("./live2d-CEEJS6Sf.js");
        if (n !== this.live2dGeneration) return;
        this.live2d = new e(this.config.live2d, { perch: () => this.dock.anchor() }), await this.live2d.start();
      } catch (e) {
        console.warn(I("live2d.unavailable"), e);
      }
  }
  bindLifecycle() {
    const n = () => this.effects?.beforeNavigate(), e = () => this.refreshPage();
    document.addEventListener("solitude:beforeNavigate", n), document.addEventListener("solitude:afterNavigate", e), window.addEventListener("pjax:send", n), document.addEventListener("pjax:complete", e), this.disposers.push(
      () => document.removeEventListener("solitude:beforeNavigate", n),
      () => document.removeEventListener("solitude:afterNavigate", e),
      () => window.removeEventListener("pjax:send", n),
      () => document.removeEventListener("pjax:complete", e)
    );
  }
}
async function _t() {
  if (!window.__fireflyEnhancements)
    try {
      const s = await fetch("/blog/custom/config.json", {
        headers: { Accept: "application/json" },
        cache: "no-cache"
      });
      if (!s.ok) throw new Error(`Configuration request failed: ${s.status}`);
      const n = await s.json();
      await jn(n.i18n), window.__fireflyEnhancements = new Mo(n), document.documentElement.classList.add("ff-enhancements-ready");
    } catch (s) {
      console.error(I("app.initFailed"), s);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => void _t(), { once: !0 }) : _t();
export {
  Fn as C,
  qn as c,
  oe as g,
  ht as i,
  re as o,
  I as t
};
