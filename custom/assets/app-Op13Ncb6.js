function Ue(s) {
  return typeof s == "number";
}
function Ve(s) {
  return typeof s == "string";
}
function Ie(s) {
  return typeof s == "boolean";
}
function lt(s) {
  return Object.prototype.toString.call(s) === "[object Object]";
}
function V(s) {
  return Math.abs(s);
}
function Ye(s) {
  return Math.sign(s);
}
function we(s, t) {
  return V(s - t);
}
function zt(s, t) {
  if (s === 0 || t === 0 || V(s) <= V(t)) return 0;
  const e = we(V(s), V(t));
  return V(e / s);
}
function Ut(s) {
  return Math.round(s * 100) / 100;
}
function ke(s) {
  return Se(s).map(Number);
}
function Z(s) {
  return s[Te(s)];
}
function Te(s) {
  return Math.max(0, s.length - 1);
}
function Qe(s, t) {
  return t === Te(s);
}
function dt(s, t = 0) {
  return Array.from(Array(s), (e, i) => t + i);
}
function Se(s) {
  return Object.keys(s);
}
function St(s, t) {
  return [s, t].reduce((e, i) => (Se(i).forEach((r) => {
    const c = e[r], d = i[r], g = lt(c) && lt(d);
    e[r] = g ? St(c, d) : d;
  }), e), {});
}
function Re(s, t) {
  return typeof t.MouseEvent < "u" && s instanceof t.MouseEvent;
}
function Yt(s, t) {
  const e = {
    start: i,
    center: r,
    end: c
  };
  function i() {
    return 0;
  }
  function r(f) {
    return c(f) / 2;
  }
  function c(f) {
    return t - f;
  }
  function d(f, m) {
    return Ve(s) ? e[s](f) : s(t, f, m);
  }
  return {
    measure: d
  };
}
function Ae() {
  let s = [];
  function t(r, c, d, g = {
    passive: !0
  }) {
    let f;
    if ("addEventListener" in r)
      r.addEventListener(c, d, g), f = () => r.removeEventListener(c, d, g);
    else {
      const m = r;
      m.addListener(d), f = () => m.removeListener(d);
    }
    return s.push(f), i;
  }
  function e() {
    s = s.filter((r) => r());
  }
  const i = {
    add: t,
    clear: e
  };
  return i;
}
function Qt(s, t, e, i) {
  const r = Ae(), c = 1e3 / 60;
  let d = null, g = 0, f = 0;
  function m() {
    r.add(s, "visibilitychange", () => {
      s.hidden && l();
    });
  }
  function b() {
    a(), r.clear();
  }
  function n(p) {
    if (!f) return;
    d || (d = p, e(), e());
    const u = p - d;
    for (d = p, g += u; g >= c; )
      e(), g -= c;
    const v = g / c;
    i(v), f && (f = t.requestAnimationFrame(n));
  }
  function o() {
    f || (f = t.requestAnimationFrame(n));
  }
  function a() {
    t.cancelAnimationFrame(f), d = null, g = 0, f = 0;
  }
  function l() {
    d = null, g = 0;
  }
  return {
    init: m,
    destroy: b,
    start: o,
    stop: a,
    update: e,
    render: i
  };
}
function Xt(s, t) {
  const e = t === "rtl", i = s === "y", r = i ? "y" : "x", c = i ? "x" : "y", d = !i && e ? -1 : 1, g = b(), f = n();
  function m(l) {
    const {
      height: h,
      width: p
    } = l;
    return i ? h : p;
  }
  function b() {
    return i ? "top" : e ? "right" : "left";
  }
  function n() {
    return i ? "bottom" : e ? "left" : "right";
  }
  function o(l) {
    return l * d;
  }
  return {
    scroll: r,
    cross: c,
    startEdge: g,
    endEdge: f,
    measureSize: m,
    direction: o
  };
}
function he(s = 0, t = 0) {
  const e = V(s - t);
  function i(m) {
    return m < s;
  }
  function r(m) {
    return m > t;
  }
  function c(m) {
    return i(m) || r(m);
  }
  function d(m) {
    return c(m) ? i(m) ? s : t : m;
  }
  function g(m) {
    return e ? m - e * Math.ceil((m - t) / e) : m;
  }
  return {
    length: e,
    max: t,
    min: s,
    constrain: d,
    reachedAny: c,
    reachedMax: r,
    reachedMin: i,
    removeOffset: g
  };
}
function At(s, t, e) {
  const {
    constrain: i
  } = he(0, s), r = s + 1;
  let c = d(t);
  function d(o) {
    return e ? V((r + o) % r) : i(o);
  }
  function g() {
    return c;
  }
  function f(o) {
    return c = d(o), n;
  }
  function m(o) {
    return b().set(g() + o);
  }
  function b() {
    return At(s, g(), e);
  }
  const n = {
    get: g,
    set: f,
    add: m,
    clone: b
  };
  return n;
}
function Kt(s, t, e, i, r, c, d, g, f, m, b, n, o, a, l, h, p, u, v) {
  const {
    cross: y,
    direction: S
  } = s, L = ["INPUT", "SELECT", "TEXTAREA"], x = {
    passive: !1
  }, A = Ae(), M = Ae(), w = he(50, 225).constrain(a.measure(20)), F = {
    mouse: 300,
    touch: 400
  }, C = {
    mouse: 500,
    touch: 600
  }, G = l ? 43 : 25;
  let Y = !1, _ = 0, T = 0, I = !1, B = !1, P = !1, H = !1;
  function q(k) {
    if (!v) return;
    function N(X) {
      (Ie(v) || v(k, X)) && ge(X);
    }
    const W = t;
    A.add(W, "dragstart", (X) => X.preventDefault(), x).add(W, "touchmove", () => {
    }, x).add(W, "touchend", () => {
    }).add(W, "touchstart", N).add(W, "mousedown", N).add(W, "touchcancel", Q).add(W, "contextmenu", Q).add(W, "click", ie, !0);
  }
  function D() {
    A.clear(), M.clear();
  }
  function R() {
    const k = H ? e : t;
    M.add(k, "touchmove", K, x).add(k, "touchend", Q).add(k, "mousemove", K, x).add(k, "mouseup", Q);
  }
  function z(k) {
    const N = k.nodeName || "";
    return L.includes(N);
  }
  function U() {
    return (l ? C : F)[H ? "mouse" : "touch"];
  }
  function ne(k, N) {
    const W = n.add(Ye(k) * -1), X = b.byDistance(k, !l).distance;
    return l || V(k) < w ? X : p && N ? X * 0.5 : b.byIndex(W.get(), 0).distance;
  }
  function ge(k) {
    const N = Re(k, i);
    H = N, P = l && N && !k.buttons && Y, Y = we(r.get(), d.get()) >= 2, !(N && k.button !== 0) && (z(k.target) || (I = !0, c.pointerDown(k), m.useFriction(0).useDuration(0), r.set(d), R(), _ = c.readPoint(k), T = c.readPoint(k, y), o.emit("pointerDown")));
  }
  function K(k) {
    if (!Re(k, i) && k.touches.length >= 2) return Q(k);
    const W = c.readPoint(k), X = c.readPoint(k, y), te = we(W, _), oe = we(X, T);
    if (!B && !H && (!k.cancelable || (B = te > oe, !B)))
      return Q(k);
    const de = c.pointerMove(k);
    te > h && (P = !0), m.useFriction(0.3).useDuration(0.75), g.start(), r.add(S(de)), k.preventDefault();
  }
  function Q(k) {
    const W = b.byDistance(0, !1).index !== n.get(), X = c.pointerUp(k) * U(), te = ne(S(X), W), oe = zt(X, te), de = G - 10 * oe, ce = u + oe / 50;
    B = !1, I = !1, M.clear(), m.useDuration(de).useFriction(ce), f.distance(te, !l), H = !1, o.emit("pointerUp");
  }
  function ie(k) {
    P && (k.stopPropagation(), k.preventDefault(), P = !1);
  }
  function J() {
    return I;
  }
  return {
    init: q,
    destroy: D,
    pointerDown: J
  };
}
function Jt(s, t) {
  let i, r;
  function c(n) {
    return n.timeStamp;
  }
  function d(n, o) {
    const l = `client${(o || s.scroll) === "x" ? "X" : "Y"}`;
    return (Re(n, t) ? n : n.touches[0])[l];
  }
  function g(n) {
    return i = n, r = n, d(n);
  }
  function f(n) {
    const o = d(n) - d(r), a = c(n) - c(i) > 170;
    return r = n, a && (i = n), o;
  }
  function m(n) {
    if (!i || !r) return 0;
    const o = d(r) - d(i), a = c(n) - c(i), l = c(n) - c(r) > 170, h = o / a;
    return a && !l && V(h) > 0.1 ? h : 0;
  }
  return {
    pointerDown: g,
    pointerMove: f,
    pointerUp: m,
    readPoint: d
  };
}
function Zt() {
  function s(e) {
    const {
      offsetTop: i,
      offsetLeft: r,
      offsetWidth: c,
      offsetHeight: d
    } = e;
    return {
      top: i,
      right: r + c,
      bottom: i + d,
      left: r,
      width: c,
      height: d
    };
  }
  return {
    measure: s
  };
}
function en(s) {
  function t(i) {
    return s * (i / 100);
  }
  return {
    measure: t
  };
}
function tn(s, t, e, i, r, c, d) {
  const g = [s].concat(i);
  let f, m, b = [], n = !1;
  function o(p) {
    return r.measureSize(d.measure(p));
  }
  function a(p) {
    if (!c) return;
    m = o(s), b = i.map(o);
    function u(v) {
      for (const y of v) {
        if (n) return;
        const S = y.target === s, L = i.indexOf(y.target), x = S ? m : b[L], A = o(S ? s : i[L]);
        if (V(A - x) >= 0.5) {
          p.reInit(), t.emit("resize");
          break;
        }
      }
    }
    f = new ResizeObserver((v) => {
      (Ie(c) || c(p, v)) && u(v);
    }), e.requestAnimationFrame(() => {
      g.forEach((v) => f.observe(v));
    });
  }
  function l() {
    n = !0, f && f.disconnect();
  }
  return {
    init: a,
    destroy: l
  };
}
function nn(s, t, e, i, r, c) {
  let d = 0, g = 0, f = r, m = c, b = s.get(), n = 0;
  function o() {
    const x = i.get() - s.get(), A = !f;
    let M = 0;
    return A ? (d = 0, e.set(i), s.set(i), M = x) : (e.set(s), d += x / f, d *= m, b += d, s.add(d), M = b - n), g = Ye(M), n = b, L;
  }
  function a() {
    const x = i.get() - t.get();
    return V(x) < 1e-3;
  }
  function l() {
    return f;
  }
  function h() {
    return g;
  }
  function p() {
    return d;
  }
  function u() {
    return y(r);
  }
  function v() {
    return S(c);
  }
  function y(x) {
    return f = x, L;
  }
  function S(x) {
    return m = x, L;
  }
  const L = {
    direction: h,
    duration: l,
    velocity: p,
    seek: o,
    settled: a,
    useBaseFriction: v,
    useBaseDuration: u,
    useFriction: S,
    useDuration: y
  };
  return L;
}
function on(s, t, e, i, r) {
  const c = r.measure(10), d = r.measure(50), g = he(0.1, 0.99);
  let f = !1;
  function m() {
    return !(f || !s.reachedAny(e.get()) || !s.reachedAny(t.get()));
  }
  function b(a) {
    if (!m()) return;
    const l = s.reachedMin(t.get()) ? "min" : "max", h = V(s[l] - t.get()), p = e.get() - t.get(), u = g.constrain(h / d);
    e.subtract(p * u), !a && V(p) < c && (e.set(s.constrain(e.get())), i.useDuration(25).useBaseFriction());
  }
  function n(a) {
    f = !a;
  }
  return {
    shouldConstrain: m,
    constrain: b,
    toggleActive: n
  };
}
function rn(s, t, e, i, r) {
  const c = he(-t + s, 0), d = n(), g = b(), f = o();
  function m(l, h) {
    return we(l, h) <= 1;
  }
  function b() {
    const l = d[0], h = Z(d), p = d.lastIndexOf(l), u = d.indexOf(h) + 1;
    return he(p, u);
  }
  function n() {
    return e.map((l, h) => {
      const {
        min: p,
        max: u
      } = c, v = c.constrain(l), y = !h, S = Qe(e, h);
      return y ? u : S || m(p, v) ? p : m(u, v) ? u : v;
    }).map((l) => parseFloat(l.toFixed(3)));
  }
  function o() {
    if (t <= s + r) return [c.max];
    if (i === "keepSnaps") return d;
    const {
      min: l,
      max: h
    } = g;
    return d.slice(l, h);
  }
  return {
    snapsContained: f,
    scrollContainLimit: g
  };
}
function sn(s, t, e) {
  const i = t[0], r = e ? i - s : Z(t);
  return {
    limit: he(r, i)
  };
}
function an(s, t, e, i) {
  const c = t.min + 0.1, d = t.max + 0.1, {
    reachedMin: g,
    reachedMax: f
  } = he(c, d);
  function m(o) {
    return o === 1 ? f(e.get()) : o === -1 ? g(e.get()) : !1;
  }
  function b(o) {
    if (!m(o)) return;
    const a = s * (o * -1);
    i.forEach((l) => l.add(a));
  }
  return {
    loop: b
  };
}
function cn(s) {
  const {
    max: t,
    length: e
  } = s;
  function i(c) {
    const d = c - t;
    return e ? d / -e : 0;
  }
  return {
    get: i
  };
}
function ln(s, t, e, i, r) {
  const {
    startEdge: c,
    endEdge: d
  } = s, {
    groupSlides: g
  } = r, f = n().map(t.measure), m = o(), b = a();
  function n() {
    return g(i).map((h) => Z(h)[d] - h[0][c]).map(V);
  }
  function o() {
    return i.map((h) => e[c] - h[c]).map((h) => -V(h));
  }
  function a() {
    return g(m).map((h) => h[0]).map((h, p) => h + f[p]);
  }
  return {
    snaps: m,
    snapsAligned: b
  };
}
function dn(s, t, e, i, r, c) {
  const {
    groupSlides: d
  } = r, {
    min: g,
    max: f
  } = i, m = b();
  function b() {
    const o = d(c), a = !s || t === "keepSnaps";
    return e.length === 1 ? [c] : a ? o : o.slice(g, f).map((l, h, p) => {
      const u = !h, v = Qe(p, h);
      if (u) {
        const y = Z(p[0]) + 1;
        return dt(y);
      }
      if (v) {
        const y = Te(c) - Z(p)[0] + 1;
        return dt(y, Z(p)[0]);
      }
      return l;
    });
  }
  return {
    slideRegistry: m
  };
}
function un(s, t, e, i, r) {
  const {
    reachedAny: c,
    removeOffset: d,
    constrain: g
  } = i;
  function f(l) {
    return l.concat().sort((h, p) => V(h) - V(p))[0];
  }
  function m(l) {
    const h = s ? d(l) : g(l), p = t.map((v, y) => ({
      diff: b(v - h, 0),
      index: y
    })).sort((v, y) => V(v.diff) - V(y.diff)), {
      index: u
    } = p[0];
    return {
      index: u,
      distance: h
    };
  }
  function b(l, h) {
    const p = [l, l + e, l - e];
    if (!s) return l;
    if (!h) return f(p);
    const u = p.filter((v) => Ye(v) === h);
    return u.length ? f(u) : Z(p) - e;
  }
  function n(l, h) {
    const p = t[l] - r.get(), u = b(p, h);
    return {
      index: l,
      distance: u
    };
  }
  function o(l, h) {
    const p = r.get() + l, {
      index: u,
      distance: v
    } = m(p), y = !s && c(p);
    if (!h || y) return {
      index: u,
      distance: l
    };
    const S = t[u] - v, L = l + b(S, 0);
    return {
      index: u,
      distance: L
    };
  }
  return {
    byDistance: o,
    byIndex: n,
    shortcut: b
  };
}
function fn(s, t, e, i, r, c, d) {
  function g(n) {
    const o = n.distance, a = n.index !== t.get();
    c.add(o), o && (i.duration() ? s.start() : (s.update(), s.render(1), s.update())), a && (e.set(t.get()), t.set(n.index), d.emit("select"));
  }
  function f(n, o) {
    const a = r.byDistance(n, o);
    g(a);
  }
  function m(n, o) {
    const a = t.clone().set(n), l = r.byIndex(a.get(), o);
    g(l);
  }
  return {
    distance: f,
    index: m
  };
}
function hn(s, t, e, i, r, c, d, g) {
  const f = {
    passive: !0,
    capture: !0
  };
  let m = 0;
  function b(a) {
    if (!g) return;
    function l(h) {
      if ((/* @__PURE__ */ new Date()).getTime() - m > 10) return;
      d.emit("slideFocusStart"), s.scrollLeft = 0;
      const v = e.findIndex((y) => y.includes(h));
      Ue(v) && (r.useDuration(0), i.index(v, 0), d.emit("slideFocus"));
    }
    c.add(document, "keydown", n, !1), t.forEach((h, p) => {
      c.add(h, "focus", (u) => {
        (Ie(g) || g(a, u)) && l(p);
      }, f);
    });
  }
  function n(a) {
    a.code === "Tab" && (m = (/* @__PURE__ */ new Date()).getTime());
  }
  return {
    init: b
  };
}
function ye(s) {
  let t = s;
  function e() {
    return t;
  }
  function i(f) {
    t = d(f);
  }
  function r(f) {
    t += d(f);
  }
  function c(f) {
    t -= d(f);
  }
  function d(f) {
    return Ue(f) ? f : f.get();
  }
  return {
    get: e,
    set: i,
    add: r,
    subtract: c
  };
}
function Tt(s, t) {
  const e = s.scroll === "x" ? d : g, i = t.style;
  let r = null, c = !1;
  function d(o) {
    return `translate3d(${o}px,0px,0px)`;
  }
  function g(o) {
    return `translate3d(0px,${o}px,0px)`;
  }
  function f(o) {
    if (c) return;
    const a = Ut(s.direction(o));
    a !== r && (i.transform = e(a), r = a);
  }
  function m(o) {
    c = !o;
  }
  function b() {
    c || (i.transform = "", t.getAttribute("style") || t.removeAttribute("style"));
  }
  return {
    clear: b,
    to: f,
    toggleActive: m
  };
}
function pn(s, t, e, i, r, c, d, g, f) {
  const b = ke(r), n = ke(r).reverse(), o = u().concat(v());
  function a(A, M) {
    return A.reduce((w, F) => w - r[F], M);
  }
  function l(A, M) {
    return A.reduce((w, F) => a(w, M) > 0 ? w.concat([F]) : w, []);
  }
  function h(A) {
    return c.map((M, w) => ({
      start: M - i[w] + 0.5 + A,
      end: M + t - 0.5 + A
    }));
  }
  function p(A, M, w) {
    const F = h(M);
    return A.map((C) => {
      const G = w ? 0 : -e, Y = w ? e : 0, _ = w ? "end" : "start", T = F[C][_];
      return {
        index: C,
        loopPoint: T,
        slideLocation: ye(-1),
        translate: Tt(s, f[C]),
        target: () => g.get() > T ? G : Y
      };
    });
  }
  function u() {
    const A = d[0], M = l(n, A);
    return p(M, e, !1);
  }
  function v() {
    const A = t - d[0] - 1, M = l(b, A);
    return p(M, -e, !0);
  }
  function y() {
    return o.every(({
      index: A
    }) => {
      const M = b.filter((w) => w !== A);
      return a(M, t) <= 0.1;
    });
  }
  function S() {
    o.forEach((A) => {
      const {
        target: M,
        translate: w,
        slideLocation: F
      } = A, C = M();
      C !== F.get() && (w.to(C), F.set(C));
    });
  }
  function L() {
    o.forEach((A) => A.translate.clear());
  }
  return {
    canLoop: y,
    clear: L,
    loop: S,
    loopPoints: o
  };
}
function mn(s, t, e) {
  let i, r = !1;
  function c(f) {
    if (!e) return;
    function m(b) {
      for (const n of b)
        if (n.type === "childList") {
          f.reInit(), t.emit("slidesChanged");
          break;
        }
    }
    i = new MutationObserver((b) => {
      r || (Ie(e) || e(f, b)) && m(b);
    }), i.observe(s, {
      childList: !0
    });
  }
  function d() {
    i && i.disconnect(), r = !0;
  }
  return {
    init: c,
    destroy: d
  };
}
function gn(s, t, e, i) {
  const r = {};
  let c = null, d = null, g, f = !1;
  function m() {
    g = new IntersectionObserver((l) => {
      f || (l.forEach((h) => {
        const p = t.indexOf(h.target);
        r[p] = h;
      }), c = null, d = null, e.emit("slidesInView"));
    }, {
      root: s.parentElement,
      threshold: i
    }), t.forEach((l) => g.observe(l));
  }
  function b() {
    g && g.disconnect(), f = !0;
  }
  function n(l) {
    return Se(r).reduce((h, p) => {
      const u = parseInt(p), {
        isIntersecting: v
      } = r[u];
      return (l && v || !l && !v) && h.push(u), h;
    }, []);
  }
  function o(l = !0) {
    if (l && c) return c;
    if (!l && d) return d;
    const h = n(l);
    return l && (c = h), l || (d = h), h;
  }
  return {
    init: m,
    destroy: b,
    get: o
  };
}
function vn(s, t, e, i, r, c) {
  const {
    measureSize: d,
    startEdge: g,
    endEdge: f
  } = s, m = e[0] && r, b = l(), n = h(), o = e.map(d), a = p();
  function l() {
    if (!m) return 0;
    const v = e[0];
    return V(t[g] - v[g]);
  }
  function h() {
    if (!m) return 0;
    const v = c.getComputedStyle(Z(i));
    return parseFloat(v.getPropertyValue(`margin-${f}`));
  }
  function p() {
    return e.map((v, y, S) => {
      const L = !y, x = Qe(S, y);
      return L ? o[y] + b : x ? o[y] + n : S[y + 1][g] - v[g];
    }).map(V);
  }
  return {
    slideSizes: o,
    slideSizesWithGaps: a,
    startGap: b,
    endGap: n
  };
}
function bn(s, t, e, i, r, c, d, g, f) {
  const {
    startEdge: m,
    endEdge: b,
    direction: n
  } = s, o = Ue(e);
  function a(u, v) {
    return ke(u).filter((y) => y % v === 0).map((y) => u.slice(y, y + v));
  }
  function l(u) {
    return u.length ? ke(u).reduce((v, y, S) => {
      const L = Z(v) || 0, x = L === 0, A = y === Te(u), M = r[m] - c[L][m], w = r[m] - c[y][b], F = !i && x ? n(d) : 0, C = !i && A ? n(g) : 0, G = V(w - C - (M + F));
      return S && G > t + f && v.push(y), A && v.push(u.length), v;
    }, []).map((v, y, S) => {
      const L = Math.max(S[y - 1] || 0);
      return u.slice(L, v);
    }) : [];
  }
  function h(u) {
    return o ? a(u, e) : l(u);
  }
  return {
    groupSlides: h
  };
}
function yn(s, t, e, i, r, c, d) {
  const {
    align: g,
    axis: f,
    direction: m,
    startIndex: b,
    loop: n,
    duration: o,
    dragFree: a,
    dragThreshold: l,
    inViewThreshold: h,
    slidesToScroll: p,
    skipSnaps: u,
    containScroll: v,
    watchResize: y,
    watchSlides: S,
    watchDrag: L,
    watchFocus: x
  } = c, A = 2, M = Zt(), w = M.measure(t), F = e.map(M.measure), C = Xt(f, m), G = C.measureSize(w), Y = en(G), _ = Yt(g, G), T = !n && !!v, I = n || !!v, {
    slideSizes: B,
    slideSizesWithGaps: P,
    startGap: H,
    endGap: q
  } = vn(C, w, F, e, I, r), D = bn(C, G, p, n, w, F, H, q, A), {
    snaps: R,
    snapsAligned: z
  } = ln(C, _, w, F, D), U = -Z(R) + Z(P), {
    snapsContained: ne,
    scrollContainLimit: ge
  } = rn(G, U, z, v, A), K = T ? ne : z, {
    limit: Q
  } = sn(U, K, n), ie = At(Te(K), b, n), J = ie.clone(), $ = ke(e), k = ({
    dragHandler: pe,
    scrollBody: qe,
    scrollBounds: De,
    options: {
      loop: xe
    }
  }) => {
    xe || De.constrain(pe.pointerDown()), qe.seek();
  }, N = ({
    scrollBody: pe,
    translate: qe,
    location: De,
    offsetLocation: xe,
    previousLocation: Ft,
    scrollLooper: Nt,
    slideLooper: $t,
    dragHandler: Vt,
    animation: Rt,
    eventHandler: it,
    scrollBounds: jt,
    options: {
      loop: ot
    }
  }, rt) => {
    const st = pe.settled(), Gt = !jt.shouldConstrain(), at = ot ? st : st && Gt, ct = at && !Vt.pointerDown();
    ct && Rt.stop();
    const Wt = De.get() * rt + Ft.get() * (1 - rt);
    xe.set(Wt), ot && (Nt.loop(pe.direction()), $t.loop()), qe.to(xe.get()), ct && it.emit("settle"), at || it.emit("scroll");
  }, W = Qt(i, r, () => k(He), (pe) => N(He, pe)), X = 0.68, te = K[ie.get()], oe = ye(te), de = ye(te), ce = ye(te), ue = ye(te), ve = nn(oe, ce, de, ue, o, X), Ce = un(n, K, U, Q, ue), Be = fn(W, ie, J, ve, Ce, ue, d), et = cn(Q), tt = Ae(), qt = gn(t, e, d, h), {
    slideRegistry: nt
  } = dn(T, v, K, ge, D, $), Dt = hn(s, e, nt, Be, ve, tt, d, x), He = {
    ownerDocument: i,
    ownerWindow: r,
    eventHandler: d,
    containerRect: w,
    slideRects: F,
    animation: W,
    axis: C,
    dragHandler: Kt(C, s, i, r, ue, Jt(C, r), oe, W, Be, ve, Ce, ie, d, Y, a, l, u, X, L),
    eventStore: tt,
    percentOfView: Y,
    index: ie,
    indexPrevious: J,
    limit: Q,
    location: oe,
    offsetLocation: ce,
    previousLocation: de,
    options: c,
    resizeHandler: tn(t, d, r, e, C, y, M),
    scrollBody: ve,
    scrollBounds: on(Q, ce, ue, ve, Y),
    scrollLooper: an(U, Q, ce, [oe, ce, de, ue]),
    scrollProgress: et,
    scrollSnapList: K.map(et.get),
    scrollSnaps: K,
    scrollTarget: Ce,
    scrollTo: Be,
    slideLooper: pn(C, G, U, B, P, R, K, ce, e),
    slideFocus: Dt,
    slidesHandler: mn(t, d, S),
    slidesInView: qt,
    slideIndexes: $,
    slideRegistry: nt,
    slidesToScroll: D,
    target: ue,
    translate: Tt(C, t)
  };
  return He;
}
function _n() {
  let s = {}, t;
  function e(m) {
    t = m;
  }
  function i(m) {
    return s[m] || [];
  }
  function r(m) {
    return i(m).forEach((b) => b(t, m)), f;
  }
  function c(m, b) {
    return s[m] = i(m).concat([b]), f;
  }
  function d(m, b) {
    return s[m] = i(m).filter((n) => n !== b), f;
  }
  function g() {
    s = {};
  }
  const f = {
    init: e,
    emit: r,
    off: d,
    on: c,
    clear: g
  };
  return f;
}
const wn = {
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
function kn(s) {
  function t(c, d) {
    return St(c, d || {});
  }
  function e(c) {
    const d = c.breakpoints || {}, g = Se(d).filter((f) => s.matchMedia(f).matches).map((f) => d[f]).reduce((f, m) => t(f, m), {});
    return t(c, g);
  }
  function i(c) {
    return c.map((d) => Se(d.breakpoints || {})).reduce((d, g) => d.concat(g), []).map(s.matchMedia);
  }
  return {
    mergeOptions: t,
    optionsAtMedia: e,
    optionsMediaQueries: i
  };
}
function Sn(s) {
  let t = [];
  function e(c, d) {
    return t = d.filter(({
      options: g
    }) => s.optionsAtMedia(g).active !== !1), t.forEach((g) => g.init(c, s)), d.reduce((g, f) => Object.assign(g, {
      [f.name]: f
    }), {});
  }
  function i() {
    t = t.filter((c) => c.destroy());
  }
  return {
    init: e,
    destroy: i
  };
}
function Xe(s, t, e) {
  const i = s.ownerDocument, r = i.defaultView, c = kn(r), d = Sn(c), g = Ae(), f = _n(), {
    mergeOptions: m,
    optionsAtMedia: b,
    optionsMediaQueries: n
  } = c, {
    on: o,
    off: a,
    emit: l
  } = f, h = C;
  let p = !1, u, v = m(wn, Xe.globalOptions), y = m(v), S = [], L, x, A;
  function M() {
    const {
      container: $,
      slides: k
    } = y;
    x = (Ve($) ? s.querySelector($) : $) || s.children[0];
    const W = Ve(k) ? x.querySelectorAll(k) : k;
    A = [].slice.call(W || x.children);
  }
  function w($) {
    const k = yn(s, x, A, i, r, $, f);
    if ($.loop && !k.slideLooper.canLoop()) {
      const N = Object.assign({}, $, {
        loop: !1
      });
      return w(N);
    }
    return k;
  }
  function F($, k) {
    p || (v = m(v, $), y = b(v), S = k || S, M(), u = w(y), n([v, ...S.map(({
      options: N
    }) => N)]).forEach((N) => g.add(N, "change", C)), y.active && (u.translate.to(u.location.get()), u.animation.init(), u.slidesInView.init(), u.slideFocus.init(J), u.eventHandler.init(J), u.resizeHandler.init(J), u.slidesHandler.init(J), u.options.loop && u.slideLooper.loop(), x.offsetParent && A.length && u.dragHandler.init(J), L = d.init(J, S)));
  }
  function C($, k) {
    const N = D();
    G(), F(m({
      startIndex: N
    }, $), k), f.emit("reInit");
  }
  function G() {
    u.dragHandler.destroy(), u.eventStore.clear(), u.translate.clear(), u.slideLooper.clear(), u.resizeHandler.destroy(), u.slidesHandler.destroy(), u.slidesInView.destroy(), u.animation.destroy(), d.destroy(), g.clear();
  }
  function Y() {
    p || (p = !0, g.clear(), G(), f.emit("destroy"), f.clear());
  }
  function _($, k, N) {
    !y.active || p || (u.scrollBody.useBaseFriction().useDuration(k === !0 ? 0 : y.duration), u.scrollTo.index($, N || 0));
  }
  function T($) {
    const k = u.index.add(1).get();
    _(k, $, -1);
  }
  function I($) {
    const k = u.index.add(-1).get();
    _(k, $, 1);
  }
  function B() {
    return u.index.add(1).get() !== D();
  }
  function P() {
    return u.index.add(-1).get() !== D();
  }
  function H() {
    return u.scrollSnapList;
  }
  function q() {
    return u.scrollProgress.get(u.offsetLocation.get());
  }
  function D() {
    return u.index.get();
  }
  function R() {
    return u.indexPrevious.get();
  }
  function z() {
    return u.slidesInView.get();
  }
  function U() {
    return u.slidesInView.get(!1);
  }
  function ne() {
    return L;
  }
  function ge() {
    return u;
  }
  function K() {
    return s;
  }
  function Q() {
    return x;
  }
  function ie() {
    return A;
  }
  const J = {
    canScrollNext: B,
    canScrollPrev: P,
    containerNode: Q,
    internalEngine: ge,
    destroy: Y,
    off: a,
    on: o,
    emit: l,
    plugins: ne,
    previousScrollSnap: R,
    reInit: h,
    rootNode: K,
    scrollNext: T,
    scrollPrev: I,
    scrollProgress: q,
    scrollSnapList: H,
    scrollTo: _,
    selectedScrollSnap: D,
    slideNodes: ie,
    slidesInView: z,
    slidesNotInView: U
  };
  return F(t, e), setTimeout(() => f.emit("init"), 0), J;
}
Xe.globalOptions = void 0;
const An = {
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
function Tn(s, t) {
  const e = s.scrollSnapList();
  return typeof t == "number" ? e.map(() => t) : t(e, s);
}
function xn(s, t) {
  const e = s.rootNode();
  return t && t(e) || e;
}
function Ke(s = {}) {
  let t, e, i, r, c = null, d = 0, g = !1, f = !1, m = !1, b = !1;
  function n(_, T) {
    e = _;
    const {
      mergeOptions: I,
      optionsAtMedia: B
    } = T, P = I(An, Ke.globalOptions), H = I(P, s);
    if (t = B(H), e.scrollSnapList().length <= 1) return;
    b = t.jump, i = !1, r = Tn(e, t.delay);
    const {
      eventStore: q,
      ownerDocument: D
    } = e.internalEngine(), R = !!e.internalEngine().options.watchDrag, z = xn(e, t.rootNode);
    q.add(D, "visibilitychange", u), R && e.on("pointerDown", y), R && !t.stopOnInteraction && e.on("pointerUp", S), t.stopOnMouseEnter && q.add(z, "mouseenter", L), t.stopOnMouseEnter && !t.stopOnInteraction && q.add(z, "mouseleave", x), t.stopOnFocusIn && e.on("slideFocusStart", p), t.stopOnFocusIn && !t.stopOnInteraction && q.add(e.containerNode(), "focusout", h), t.playOnInit && h();
  }
  function o() {
    e.off("pointerDown", y).off("pointerUp", S).off("slideFocusStart", p), p(), i = !0, g = !1;
  }
  function a() {
    const {
      ownerWindow: _
    } = e.internalEngine();
    _.clearTimeout(d), d = _.setTimeout(C, r[e.selectedScrollSnap()]), c = (/* @__PURE__ */ new Date()).getTime(), e.emit("autoplay:timerset");
  }
  function l() {
    const {
      ownerWindow: _
    } = e.internalEngine();
    _.clearTimeout(d), d = 0, c = null, e.emit("autoplay:timerstopped");
  }
  function h() {
    if (!i) {
      if (v()) {
        m = !0;
        return;
      }
      g || e.emit("autoplay:play"), a(), g = !0;
    }
  }
  function p() {
    i || (g && e.emit("autoplay:stop"), l(), g = !1);
  }
  function u() {
    if (v())
      return m = g, p();
    m && h();
  }
  function v() {
    const {
      ownerDocument: _
    } = e.internalEngine();
    return _.visibilityState === "hidden";
  }
  function y() {
    f || p();
  }
  function S() {
    f || h();
  }
  function L() {
    f = !0, p();
  }
  function x() {
    f = !1, h();
  }
  function A(_) {
    typeof _ < "u" && (b = _), h();
  }
  function M() {
    g && p();
  }
  function w() {
    g && h();
  }
  function F() {
    return g;
  }
  function C() {
    const {
      index: _
    } = e.internalEngine(), T = _.clone().add(1).get(), I = e.scrollSnapList().length - 1, B = t.stopOnLastSnap && T === I;
    if (e.canScrollNext() ? e.scrollNext(b) : e.scrollTo(0, b), e.emit("autoplay:select"), B) return p();
    h();
  }
  function G() {
    if (!c) return null;
    const _ = r[e.selectedScrollSnap()], T = (/* @__PURE__ */ new Date()).getTime() - c;
    return _ - T;
  }
  return {
    name: "autoplay",
    options: s,
    init: n,
    destroy: o,
    play: A,
    stop: M,
    reset: w,
    isPlaying: F,
    timeUntilNext: G
  };
}
Ke.globalOptions = void 0;
function ut(s, t, e) {
  return Math.min(Math.max(s, t), e);
}
function Fe(s) {
  return typeof s == "number" && !isNaN(s);
}
function xt(s = {}) {
  let r, c = [], d, g = 0, f = 0, m = 0, b = !1, n, o;
  function a(_) {
    r = _;
    const T = r.selectedScrollSnap(), {
      scrollBody: I,
      containerRect: B,
      axis: P
    } = r.internalEngine(), H = P.measureSize(B);
    d = ut(H * 0.75, 200, 500), b = !1, c = r.scrollSnapList().map((q, D) => D === T ? 1 : 0), n = I.settled, o = r.scrollProgress, I.settled = C, r.scrollProgress = G, r.on("select", v).on("slideFocus", h).on("pointerDown", u).on("pointerUp", p), S(), h();
  }
  function l() {
    const {
      scrollBody: _
    } = r.internalEngine();
    _.settled = n, r.scrollProgress = o, r.off("select", v).off("slideFocus", h).off("pointerDown", u).off("pointerUp", p), r.slideNodes().forEach((T) => {
      const I = T.style;
      I.opacity = "", I.transform = "", I.pointerEvents = "", T.getAttribute("style") || T.removeAttribute("style");
    });
  }
  function h() {
    const _ = r.selectedScrollSnap();
    x(_, 1);
  }
  function p() {
    b = !1;
  }
  function u() {
    b = !1, g = 0, f = 0;
  }
  function v() {
    const _ = r.internalEngine().scrollBody.duration();
    f = _ ? 0 : 1, b = !0, _ || h();
  }
  function y(_) {
    const {
      axis: T
    } = r.internalEngine();
    return `translate${T.scroll.toUpperCase()}(${T.direction(_)}px)`;
  }
  function S() {
    const {
      translate: _,
      slideLooper: T
    } = r.internalEngine();
    _.clear(), _.toggleActive(!1), T.loopPoints.forEach(({
      translate: I
    }) => {
      I.clear(), I.toggleActive(!1);
    });
  }
  function L(_) {
    const {
      scrollSnaps: T,
      location: I,
      target: B
    } = r.internalEngine();
    !Fe(_) || c[_] < 0.5 || (I.set(T[_]), B.set(I));
  }
  function x(_, T) {
    r.scrollSnapList().forEach((B, P) => {
      const H = Math.abs(T), q = c[P], D = P === _, R = D ? q + H : q - H, z = ut(R, 0, 1);
      c[P] = z;
      const U = D && b, ne = r.previousScrollSnap();
      U && (c[ne] = 1 - z), D && M(_, z), A(P);
    });
  }
  function A(_) {
    const T = r.internalEngine().slideRegistry[_], {
      scrollSnaps: I,
      containerRect: B
    } = r.internalEngine(), P = c[_];
    T.forEach((H) => {
      const q = r.slideNodes()[H].style, D = parseFloat(P.toFixed(2)), R = D > 0, z = R ? I[_] : B.width + 2, U = y(z);
      R && (q.transform = U), q.opacity = D.toString(), q.pointerEvents = P > 0.5 ? "auto" : "none", R || (q.transform = U);
    });
  }
  function M(_, T) {
    const {
      index: I,
      dragHandler: B,
      scrollSnaps: P
    } = r.internalEngine(), H = B.pointerDown(), q = 1 / (P.length - 1);
    let D = _, R = H ? r.selectedScrollSnap() : r.previousScrollSnap();
    if (H && D === R) {
      const ne = Math.sign(g) * -1;
      D = R, R = I.clone().set(R).add(ne).get();
    }
    const z = R * q, U = (D - R) * q;
    m = z + U * T;
  }
  function w() {
    const {
      dragHandler: _,
      index: T,
      scrollBody: I
    } = r.internalEngine(), B = r.selectedScrollSnap();
    if (!_.pointerDown()) return B;
    const P = Math.sign(I.velocity()), H = Math.sign(g), q = T.clone().set(B).add(P * -1).get();
    return !P || !H ? null : H === P ? q : B;
  }
  function F(_) {
    const {
      dragHandler: T,
      scrollBody: I
    } = _.internalEngine(), B = T.pointerDown(), P = I.velocity(), H = I.duration(), q = w(), D = !Fe(q);
    if (B) {
      if (!P) return;
      g += P, f = Math.abs(P / d), L(q);
    }
    if (!B) {
      if (!H || D) return;
      f += (1 - c[q]) / H, f *= 0.68;
    }
    D || x(q, f);
  }
  function C() {
    const {
      target: _,
      location: T
    } = r.internalEngine(), I = _.get() - T.get(), B = Math.abs(I) >= 1, P = w(), H = !Fe(P);
    return F(r), H || B ? !1 : c[P] > 0.999;
  }
  function G() {
    return m;
  }
  return {
    name: "fade",
    options: s,
    init: a,
    destroy: l
  };
}
xt.globalOptions = void 0;
function ft() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
class Mn {
  constructor(t, e, i) {
    this.config = t, this.onFallback = i, this.settings = e, this.mode = e.backgroundMode, this.theme = ft(), this.isMobile = matchMedia(`(max-width: ${t.mobile.breakpoint - 1}px)`).matches, this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches, this.root.id = "ff-media-background", this.root.dataset.theme = this.theme, this.root.setAttribute("aria-hidden", "true"), this.viewport.className = "ff-wallpaper-viewport", this.container.className = "ff-wallpaper-container", this.overlay.className = "ff-background-overlay", this.overlay.style.setProperty("--ff-overlay", String(e.overlayOpacity)), this.viewport.append(this.container), this.root.append(this.viewport, this.overlay), document.body.prepend(this.root), this.createSlides(), this.themeObserver = new MutationObserver(() => this.handleThemeChange()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.onScroll, { passive: !0 }), this.applyMode(this.allowedMode(this.mode)), this.updateRecede();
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
  updateSettings(t) {
    const e = t.carousel !== this.settings.carousel;
    this.settings = t, this.overlay.style.setProperty("--ff-overlay", String(t.overlayOpacity)), e && this.rebuildSlides(), this.applyMode(this.allowedMode(t.backgroundMode));
  }
  getMode() {
    return this.mode;
  }
  destroy() {
    this.themeObserver.disconnect(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("scroll", this.onScroll), window.removeEventListener("resize", this.onScroll), this.recedeFrame !== void 0 && cancelAnimationFrame(this.recedeFrame), this.destroyVideo(), this.embla?.destroy(), this.root.remove();
  }
  handleThemeChange() {
    const t = ft();
    t !== this.theme && (this.theme = t, this.root.dataset.theme = t, this.config.background.lightWallpapers?.length && this.rebuildSlides());
  }
  rebuildSlides() {
    this.embla?.destroy(), this.embla = void 0, this.autoplay = void 0, this.container.replaceChildren(), this.createSlides();
  }
  allowedMode(t) {
    return Ln(t, {
      enabled: this.config.background.video.enabled,
      userEnabled: this.settings.video,
      mobileBlocked: this.isMobile && !this.config.mobile.video,
      reducedMotion: this.reducedMotion
    });
  }
  createSlides() {
    const t = this.reducedMotion || this.isMobile && !this.config.mobile.carousel, e = En(this.config.background, this.theme), i = t ? e.slice(0, 1) : e;
    for (const [d, g] of i.entries()) {
      const f = document.createElement("div");
      f.className = "ff-wallpaper-slide";
      const m = document.createElement("img");
      m.src = g.src, m.alt = g.alt, m.decoding = "async", m.loading = d === 0 ? "eager" : "lazy", m.addEventListener("error", () => f.classList.add("is-failed"), { once: !0 }), f.append(m), this.container.append(f);
    }
    const r = i.length > 1 && this.settings.carousel && !this.reducedMotion && (!this.isMobile || this.config.mobile.carousel), c = [xt()];
    r ? (this.autoplay = Ke({ delay: this.config.background.intervalMs, stopOnInteraction: !1 }), c.push(this.autoplay)) : this.autoplay = void 0, this.embla = Xe(this.viewport, { loop: !0 }, c);
  }
  applyMode(t) {
    this.mode = t, this.root.dataset.mode = t, t === "video" ? this.createVideo() : this.destroyVideo();
  }
  createVideo() {
    if (this.video) return;
    const t = document.createElement("video");
    t.className = "ff-background-video", t.muted = !0, t.loop = !0, t.autoplay = !0, t.playsInline = !0, t.preload = "metadata", t.poster = this.config.background.video.poster;
    const e = this.config.background.video.sources.find(
      (i) => i.src.toLowerCase().includes(".m3u8")
    );
    if (e) this.attachHls(t, e.src);
    else
      for (const i of this.config.background.video.sources) {
        const r = document.createElement("source");
        r.src = i.src, r.type = i.type, t.append(r);
      }
    t.addEventListener("playing", () => this.clearTimer(), { once: !0 }), t.addEventListener("error", () => this.fallbackToWallpaper(), { once: !0 }), this.loadTimer = window.setTimeout(
      () => this.fallbackToWallpaper(),
      this.config.background.video.timeoutMs
    ), this.root.insertBefore(t, this.overlay), this.video = t, t.play().catch(() => this.fallbackToWallpaper());
  }
  async attachHls(t, e) {
    if (t.canPlayType("application/vnd.apple.mpegurl")) {
      t.src = e;
      return;
    }
    const { default: i } = await import("./hls-DoAwJBhU.js");
    if (!i.isSupported() || this.video !== t) return this.fallbackToWallpaper();
    const r = new i({ enableWorker: !0 });
    r.loadSource(e), r.attachMedia(t), r.on(i.Events.ERROR, (c, d) => {
      d.fatal && this.fallbackToWallpaper();
    }), this.hls = r;
  }
  fallbackToWallpaper() {
    this.applyMode("wallpaper"), this.onFallback();
  }
  destroyVideo() {
    this.clearTimer(), this.hls?.destroy(), this.hls = void 0, this.video && (this.video.pause(), this.video.removeAttribute("src"), this.video.querySelectorAll("source").forEach((t) => t.remove()), this.video.load(), this.video.remove(), this.video = void 0);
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
    const t = document.querySelector("#page-header, #home_top"), e = In(window.scrollY, t?.offsetHeight || window.innerHeight);
    e !== this.recede && (this.recede = e, this.root.style.setProperty("--recede", String(e)));
  }
  handleVisibility() {
    document.hidden ? this.autoplay?.stop() : this.autoplay?.play(), this.video && (document.hidden ? this.video.pause() : this.mode === "video" && this.video.play().catch(() => this.fallbackToWallpaper()));
  }
}
function Ln(s, t) {
  return s === "video" && (!t.enabled || !t.userEnabled || t.mobileBlocked || t.reducedMotion) ? "wallpaper" : s;
}
function En(s, t) {
  return t === "light" && s.lightWallpapers?.length ? s.lightWallpapers : s.wallpapers;
}
function In(s, t) {
  const e = Math.min(Math.max(s / Math.max(t, 1), 0), 1);
  return Math.round(e * 100) / 100;
}
const Mt = "blog-experience:v1", Lt = "blog-music:v1", Et = "blog-locale:v1";
function On(s) {
  try {
    const t = JSON.parse(localStorage.getItem(Mt) ?? "null");
    return !t || t.schema !== 1 ? s : {
      ...s,
      ...t,
      schema: 1,
      minimal: !!(t.minimal ?? s.minimal ?? !1),
      overlayOpacity: It(Number(t.overlayOpacity ?? s.overlayOpacity), 0, 0.85)
    };
  } catch {
    return s;
  }
}
function Pn(s) {
  try {
    localStorage.setItem(Mt, JSON.stringify(s));
  } catch {
  }
}
function Cn(s, t) {
  try {
    const e = JSON.parse(localStorage.getItem(Lt) ?? "null");
    return {
      trackId: e?.trackId,
      volume: It(Number(e?.volume ?? s), 0, 1),
      order: e?.order ?? t,
      seek: Math.max(0, Number(e?.seek ?? 0))
    };
  } catch {
    return { volume: s, order: t, seek: 0 };
  }
}
function Bn(s) {
  try {
    localStorage.setItem(Lt, JSON.stringify(s));
  } catch {
  }
}
function Hn() {
  try {
    return localStorage.getItem(Et) ?? void 0;
  } catch {
    return;
  }
}
function qn(s) {
  try {
    localStorage.setItem(Et, s);
  } catch {
  }
}
function It(s, t, e) {
  return Math.min(e, Math.max(t, s));
}
const Dn = "takina-live2d-position-v1";
function Fn() {
  try {
    localStorage.removeItem(Dn);
  } catch {
  }
}
const Oe = "en", me = {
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
  "nav.menuOpen": "Open menu",
  "nav.menuClose": "Close menu",
  "nav.minimalShort": "Minimal Mode",
  "nav.rssShort": "RSS Feed",
  "nav.randomShort": "Random Post",
  "nav.searchShort": "Search",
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
}, Nn = /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i, ee = /* @__PURE__ */ new Map([[Oe, { label: "English", messages: {} }]]), je = /* @__PURE__ */ new Set(), Ge = /* @__PURE__ */ new Set();
let fe = Oe, ht = 0;
function Je(s) {
  const t = s.trim().replace(/_/g, "-");
  if (!Nn.test(t)) throw new TypeError(`Invalid locale code: "${s}"`);
  return t.split("-").map((e, i) => i === 0 ? e.toLowerCase() : e.length === 2 ? e.toUpperCase() : e.length === 4 ? e[0].toUpperCase() + e.slice(1).toLowerCase() : e.toLowerCase()).join("-");
}
function Ot(s) {
  const t = {};
  if (!s || typeof s != "object") return t;
  for (const [e, i] of Object.entries(s))
    e in me && typeof i == "string" && (t[e] = i);
  return t;
}
function Pt() {
  Ge.forEach((s) => {
    try {
      s();
    } catch (t) {
      console.error(t);
    }
  });
}
function Ct() {
  je.forEach((s) => {
    try {
      s(fe);
    } catch (t) {
      console.error(t);
    }
  });
}
function pt(s, t, e = {}) {
  const i = Je(s), r = ee.get(i);
  ee.set(i, {
    ...r,
    label: t || r?.label || i,
    messages: { ...r?.messages, ...Ot(e) }
  }), Pt(), Ze().includes(i) && Ct();
}
function $n(s) {
  const t = Je(s.code), e = ee.get(t);
  ee.set(t, {
    ...e,
    label: s.label || e?.label || t,
    messages: e?.messages ?? {},
    load: () => Gn(s.url)
  }), Pt();
}
function Bt() {
  return [...ee].map(([s, t]) => ({ code: s, label: t.label }));
}
function re() {
  return fe;
}
function Pe(s) {
  return _e(s, !0);
}
async function _e(s, t) {
  const e = We(s);
  if (!e) return !1;
  const i = ++ht;
  let r = !1;
  const [c, ...d] = Ze(e).map((f) => Vn(f)), g = Promise.all(d.map((f) => f.catch(() => !1)));
  try {
    r = await c;
  } catch (f) {
    return console.warn(`Locale "${e}" could not be loaded, keeping "${fe}".`, f), !1;
  }
  return r = (await g).includes(!0) || r, i !== ht ? !1 : (t && qn(e), typeof document < "u" && (document.documentElement.lang = e), e === fe && !r || (fe = e, Ct()), !0);
}
function Vn(s) {
  const t = ee.get(s);
  return t?.load ? (t.pending ??= t.load().then((e) => {
    const i = e && typeof e == "object" && "messages" in e ? e.messages : e, r = ee.get(s);
    return r.pack = Ot(i), delete r.load, delete r.pending, !0;
  }, (e) => {
    throw delete ee.get(s)?.pending, e;
  }), t.pending) : Promise.resolve(!1);
}
function Ze(s = fe) {
  return [.../* @__PURE__ */ new Set([s, Ht(s), Oe])];
}
function We(s) {
  let t;
  try {
    t = Je(s);
  } catch {
    return;
  }
  if (ee.has(t)) return t;
  const e = Ht(t);
  return ee.has(e) ? e : void 0;
}
function Ht(s) {
  return s.split("-")[0];
}
function ae(s) {
  return je.add(s), () => je.delete(s);
}
function Rn(s) {
  return Ge.add(s), () => Ge.delete(s);
}
function mt(s, t) {
  return t ? s.replace(/\{(\w+)\}/g, (e, i) => Object.hasOwn(t, i) ? String(t[i]) : e) : s;
}
function O(s, t) {
  for (const e of Ze()) {
    const i = ee.get(e), r = i?.messages[s] ?? i?.pack?.[s];
    if (r !== void 0) return mt(r, t);
  }
  return mt(me[s] ?? s, t);
}
function se(s) {
  s.setAttribute("lang", fe);
  const t = [s, ...s.querySelectorAll("[data-i18n], [data-i18n-attr]")];
  for (const e of t) {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) continue;
    const i = jn(e.dataset.i18nParams), r = e.dataset.i18n;
    r && r in me && (e.textContent = O(r, i));
    for (const c of e.dataset.i18nAttr?.split(";") ?? []) {
      const [d, g] = c.split(":").map((f) => f.trim());
      d && g && g in me && e.setAttribute(d, O(g, i));
    }
  }
}
function jn(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
async function Gn(s) {
  const t = await fetch(s, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(6e3)
  });
  if (!t.ok) throw new Error(`Locale request failed: ${t.status}`);
  return t.json();
}
function Wn() {
  if (typeof navigator > "u" || /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|embedly/i.test(navigator.userAgent ?? ""))
    return;
  const s = navigator.languages?.length ? navigator.languages : navigator.language ? [navigator.language] : [];
  for (const t of s) {
    const e = We(t);
    if (e) return e;
    if (/^zh\b/i.test(t)) {
      const i = We("zh-CN");
      if (i) return i;
    }
  }
}
async function zn(s = {}) {
  const t = typeof window > "u" ? void 0 : window.__NOVA_LOCALES__;
  for (const [i, r] of Object.entries(t ?? {}))
    try {
      pt(i, r.label, r.messages);
    } catch (c) {
      console.warn("Ignoring invalid injected locale pack.", c);
    }
  for (const i of s.locales ?? [])
    try {
      $n(i);
    } catch (r) {
      console.warn("Ignoring invalid locale pack entry.", r);
    }
  typeof window < "u" && (window.__NOVA_I18N__ = { registerLocale: pt, setLocale: Pe, getLocale: re, listLocales: Bt, t: O });
  const e = Hn();
  if (!(e && await _e(e, !1))) {
    if (s.defaultLocale === "auto") {
      const i = Wn();
      if (i && await _e(i, !1)) return;
    } else if (s.defaultLocale && await _e(s.defaultLocale, !1)) return;
    await _e(Oe, !1);
  }
}
function j(s, t = 18) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${s}</svg>`;
}
const E = {
  // Topbar & navigation
  languages: j('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
  rss: j('<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>'),
  sunMedium: j('<circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>'),
  moonStar: j('<path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'),
  bookOpen: j('<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>'),
  compass: j('<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'),
  search: j('<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>'),
  menu: j('<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
  close: j('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  arrowUp: j('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
  // Music player, dock & bento controls (16px optical size for compact player controls)
  play: j('<path d="M6 4.75a1.25 1.25 0 0 1 1.88-1.08l11.25 6.75a1.25 1.25 0 0 1 0 2.16L7.88 19.33A1.25 1.25 0 0 1 6 18.25z"/>', 16),
  pause: j('<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>', 16),
  skipBack: j('<path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"/><path d="M3 20V4"/>', 15),
  skipForward: j('<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>', 15),
  repeat: j('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', 15),
  repeatOne: j('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>', 15),
  shuffle: j('<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>', 15),
  listOrdered: j('<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', 15),
  chevronUp: j('<path d="m18 15-6-6-6 6"/>', 17),
  image: j('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', 17),
  film: j('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>', 17),
  slidersHorizontal: j('<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>', 18)
}, Un = 3;
function Me(s) {
  return re().toLowerCase().startsWith("zh") ? s["zh-CN"] : s.en;
}
function le(s) {
  return s.replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
class Yn {
  constructor(t, e, i) {
    this.homePath = t, this.music = e, this.projects = i;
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
    const t = document.querySelector("#home_top");
    t && (this.root?.isConnected && t.contains(this.root) || (this.unmount(), this.mount(t)));
  }
  unmount() {
    this.unsubscribeMusic?.(), this.unsubscribeMusic = void 0, this.unsubscribeLocale?.(), this.unsubscribeLocale = void 0, this.snapshot = void 0, this.root?.removeEventListener("click", this.onClick), this.root?.remove(), this.root = void 0;
  }
  destroy() {
    this.unmount();
  }
  /** Re-read post metadata from #recent-posts after ThemeTranslator updates relative dates. */
  refreshPosts() {
    const t = this.root?.querySelector(".ff-bento-posts");
    t && (t.replaceChildren(), this.renderPosts(t), se(t));
  }
  isHome() {
    return (window.location.pathname.replace(/\/+$/, "") || "/") === (this.homePath.replace(/\/+$/, "") || "/");
  }
  resolveUrl(t) {
    if (/^https?:\/\//i.test(t)) return t;
    const e = this.homePath.replace(/\/+$/, "");
    return e ? t.startsWith(`${e}/`) || t === e ? t : `${e}${t.startsWith("/") ? t : `/${t}`}` : t.startsWith("/") ? t : `/${t}`;
  }
  featuredProject() {
    const t = this.projects?.items ?? [];
    return t.find((e) => e.featured) ?? t[0];
  }
  mount(t) {
    const e = document.createElement("section");
    e.className = "ff-bento", e.dataset.i18nAttr = "aria-label:bento.label";
    const i = this.featuredProject(), r = this.resolveUrl(i?.url ?? "/blog/posts/speedtest-architecture/"), c = /^https?:\/\//i.test(r) ? ' target="_blank" rel="noopener noreferrer"' : "", g = (i?.tags?.length ? i.tags : ["WebWorker", "HAProxy TLS", "Redis"]).map((p) => `<li>${le(p)}</li>`).join(""), f = this.resolveUrl("/blog/media/takina/avatar.png"), m = this.resolveUrl("/blog/archives/"), b = this.resolveUrl("/blog/projects/"), n = this.resolveUrl("/blog/about/"), o = this.projects?.profile?.github ?? "https://github.com/Tak1naa";
    e.innerHTML = `
      <article class="ff-bento-card ff-bento-featured">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.featured.eyebrow"></span><span class="ff-bento-dot" aria-hidden="true"></span></header>
        <h2 class="ff-bento-title">
          <a href="${le(r)}"${c} data-bento-featured="title" data-i18n="bento.featured.title"></a>
        </h2>
        <p class="ff-bento-text" data-bento-featured="summary" data-i18n="bento.featured.description"></p>
        <ul class="ff-bento-badges" data-i18n-attr="aria-label:bento.featured.technologies">${g}</ul>
        <dl class="ff-bento-specs" data-bento-featured="metrics"></dl>
        <a class="ff-bento-link" href="${le(r)}"${c}><span data-bento-featured="cta" data-i18n="bento.featured.cta"></span> <span aria-hidden="true">→</span></a>
      </article>

      <article class="ff-bento-card ff-bento-bio">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.bio.eyebrow"></span></header>
        <div class="ff-bento-profile">
          <img src="${le(f)}" alt="" width="48" height="48" loading="lazy">
          <div><h2 class="ff-bento-title" data-i18n="bento.bio.name"></h2><p class="ff-bento-muted" data-i18n="bento.bio.tagline"></p></div>
        </div>
        <p class="ff-bento-text" data-i18n="bento.bio.description"></p>
        <ul class="ff-bento-focus" data-i18n-attr="aria-label:bento.bio.focusLabel">
          <li data-i18n="bento.bio.focus.distributedSystems"></li><li data-i18n="bento.bio.focus.frontendCraft"></li><li data-i18n="bento.bio.focus.webPerformance"></li>
        </ul>
        <nav class="ff-bento-profile-links" data-i18n-attr="aria-label:bento.bio.linksLabel">
          <a href="${le(o)}" target="_blank" rel="noopener noreferrer" data-i18n="bento.bio.github"></a>
          <a href="${le(b)}" data-i18n="bento.bio.projects"></a>
          <a href="${le(n)}" data-i18n="bento.bio.about"></a>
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
          <button type="button" data-bento="play">${E.play}</button>
          <button type="button" data-bento="open" aria-controls="ff-music-player" aria-expanded="false" data-i18n="bento.audio.player"></button>
        </div>
      </article>

      <article class="ff-bento-card ff-bento-writing">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.writing.eyebrow"></span><a href="${le(m)}" data-i18n="bento.writing.archive"></a></header>
        <blockquote class="ff-bento-epigraph"><span data-i18n="bento.writing.epigraph"></span><cite data-i18n="bento.writing.epigraphAuthor"></cite></blockquote>
        <ol class="ff-bento-posts"></ol>
      </article>`, this.renderPosts(e.querySelector(".ff-bento-posts")), e.addEventListener("click", this.onClick);
    const a = e.querySelector(".ff-bento-audio"), l = () => {
      se(e), this.renderFeatured(e, i), this.renderMusic(a);
    };
    l(), this.unsubscribeLocale = ae(l), this.music ? this.unsubscribeMusic = this.music.subscribe((p) => {
      this.snapshot = p, this.renderMusic(a);
    }) : a.querySelectorAll("button").forEach((p) => {
      p.disabled = !0;
    });
    const h = t.querySelector(":scope > .ff-hero-copy");
    h ? h.after(e) : t.prepend(e), this.root = e;
  }
  renderFeatured(t, e) {
    const i = t.querySelector('[data-bento-featured="metrics"]');
    if (!e) {
      i && (i.hidden = !0);
      return;
    }
    const r = t.querySelector('[data-bento-featured="title"]'), c = t.querySelector('[data-bento-featured="summary"]'), d = t.querySelector('[data-bento-featured="cta"]');
    r && (r.textContent = Me(e.title)), c && (c.textContent = Me(e.summary)), d && (d.textContent = Me(e.cta)), i && (e.metrics?.length ? (i.hidden = !1, i.replaceChildren(...e.metrics.map((g) => {
      const f = document.createElement("div"), m = document.createElement("dt");
      m.textContent = Me(g.label);
      const b = document.createElement("dd");
      return b.textContent = g.value, f.append(b, m), f;
    }))) : (i.hidden = !0, i.replaceChildren()));
  }
  /** Recent posts come from the rendered home list, so the grid never drifts from the content. */
  renderPosts(t) {
    const e = this.collectPosts();
    if (!e.length) {
      const i = document.createElement("li"), r = document.createElement("a");
      r.href = this.resolveUrl("/blog/archives/"), r.dataset.i18n = "bento.writing.browseAll", i.append(r), t.append(i);
      return;
    }
    for (const i of e) {
      const r = document.createElement("li"), c = document.createElement("a");
      c.href = i.href, c.textContent = i.title;
      const d = document.createElement("span");
      if (d.className = "ff-bento-meta", i.date) {
        const g = document.createElement("time");
        g.textContent = i.date, i.datetime && (g.dateTime = i.datetime), d.append(g);
      }
      for (const g of i.tags.slice(0, 2)) {
        const f = document.createElement("span");
        f.textContent = `#${g}`, d.append(f);
      }
      r.append(c, d), t.append(r);
    }
  }
  collectPosts() {
    const t = document.querySelectorAll("#recent-posts .recent-post-item"), e = [];
    for (const i of t) {
      const r = i.querySelector("a.article-title");
      if (!r?.href) continue;
      const c = i.querySelector(".post-meta-date time");
      if (e.push({
        title: r.title || r.textContent?.trim() || O("bento.writing.untitled"),
        href: r.getAttribute("href") ?? r.href,
        date: c?.textContent?.trim() || void 0,
        datetime: c?.getAttribute("datetime") ?? void 0,
        tags: [...i.querySelectorAll(".article-meta__tags")].map((d) => d.textContent?.replace(/^#/, "").trim() ?? "").filter(Boolean)
      }), e.length === Un) break;
    }
    return e;
  }
  /** Before the player reports (or without one), the card shows its idle copy. */
  renderMusic(t) {
    const e = this.snapshot, i = t.querySelector("[data-bento=title]"), r = t.querySelector("[data-bento=artists]"), c = t.querySelector("[data-bento=play]"), d = t.querySelector("[data-bento=open]");
    if (!e) {
      t.dataset.state = this.music ? "idle" : "offline", i.textContent = O("bento.audio.idleTitle"), r.textContent = O(this.music ? "bento.audio.paused" : "bento.audio.unavailable"), c.setAttribute("aria-label", O("media.play")), d.setAttribute("aria-label", O("media.openPlayer"));
      return;
    }
    t.dataset.state = e.playing ? "playing" : "idle", i.textContent = e.title, r.textContent = e.artists || O(e.playing ? "bento.audio.playing" : "bento.audio.paused"), c.innerHTML = e.playing ? E.pause : E.play, c.setAttribute("aria-label", O(e.playing ? "media.pause" : "media.play")), d.setAttribute("aria-expanded", String(e.open)), d.setAttribute("aria-label", O(e.open ? "media.closePlayer" : "media.openPlayer"));
  }
  onClick = (t) => {
    const e = t.target.closest("button[data-bento]");
    !e || e.disabled || !this.music || (e.dataset.bento === "play" && this.music.toggle(), e.dataset.bento === "open" && this.music.setOpen(!this.music.isOpen()));
  };
}
const Qn = 160, Xn = 12;
class Kn {
  constructor(t, e) {
    this.actions = t, this.music = e, this.root.className = "ff-dock", this.root.dataset.i18nAttr = "aria-label:dock.label", this.root.innerHTML = `
      <div class="ff-dock-slot ff-dock-audio" data-slot="audio">
        <button type="button" data-dock="play" data-i18n-attr="aria-label:media.play">${E.play}</button>
        <div class="ff-dock-marquee"><span></span></div>
        <button type="button" data-dock="expand" data-i18n-attr="aria-label:media.openPlayer"
          aria-controls="ff-music-player" aria-expanded="false">${E.chevronUp}</button>
      </div>
      <div class="ff-dock-slot" data-slot="atmosphere">
        <button type="button" data-dock="background" data-i18n-attr="aria-label:dock.background.label" aria-pressed="false">${E.image}</button>
        <button type="button" data-dock="theme" data-i18n-attr="aria-label:dock.theme.label" aria-pressed="false">${E.moonStar}</button>
      </div>
      <div class="ff-dock-slot" data-slot="top">
        <button type="button" data-dock="top" data-i18n-attr="aria-label:dock.top">${E.arrowUp}</button>
      </div>
      <div class="ff-dock-slot" data-slot="companion">
        <button type="button" data-dock="companion" data-i18n-attr="aria-label:dock.companion.label" aria-pressed="false">
          <img alt="" src="/blog/media/takina/avatar.png" width="28" height="28">
        </button>
      </div>`, e || this.root.querySelector("[data-slot=audio]")?.remove(), document.body.append(this.root), this.root.addEventListener("click", this.onClick), this.root.addEventListener("transitionend", this.onTransitionEnd), document.addEventListener("keydown", this.onKeydown), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.notifyMove, { passive: !0 }), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), se(this.root), this.syncTheme(), this.unsubscribeLocale = ae(() => this.renderLocale()), e && (e.setDocked(!0), this.unsubscribeMusic = e.subscribe((i) => {
      this.snapshot = i, this.renderMusic();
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
  onMove(t) {
    return this.moveListeners.add(t), () => this.moveListeners.delete(t);
  }
  sync(t) {
    this.state = t;
    const e = this.button("background");
    if (e) {
      const r = t.backgroundMode === "video";
      e.disabled = !t.videoAvailable, e.innerHTML = r ? E.film : E.image, e.setAttribute("aria-pressed", String(r)), e.title = O(t.videoAvailable ? r ? "dock.background.video" : "dock.background.wallpaper" : "dock.background.unavailable");
    }
    const i = this.button("companion");
    i && (i.closest(".ff-dock-slot").hidden = !t.companionAvailable, i.setAttribute("aria-pressed", String(t.companion)), i.title = O(t.companion ? "dock.companion.dismiss" : "dock.companion.call")), this.root.classList.toggle("has-companion", t.companionAvailable && t.companion), this.notifyMove();
  }
  /** PJAX lifecycle hook: re-attach if needed and reveal the dock on the new page. */
  refresh() {
    this.root.isConnected || document.body.append(this.root), this.lastScrollY = window.scrollY, this.travel = 0, this.setHidden(!1), this.updateMarquee();
  }
  destroy() {
    this.root.removeEventListener("click", this.onClick), this.root.removeEventListener("transitionend", this.onTransitionEnd), document.removeEventListener("keydown", this.onKeydown), window.removeEventListener("scroll", this.onScroll), window.removeEventListener("resize", this.notifyMove), this.scrollFrame !== void 0 && cancelAnimationFrame(this.scrollFrame), this.themeObserver.disconnect(), this.unsubscribeLocale(), this.unsubscribeMusic?.(), this.music?.setDocked(!1), this.moveListeners.clear(), this.root.remove();
  }
  onClick = (t) => {
    const e = t.target.closest("[data-dock]");
    if (!e || e.disabled) return;
    const i = e.dataset.dock;
    i === "play" && this.music?.toggle(), i === "expand" && this.music?.setOpen(!this.music.isOpen()), i === "background" && this.actions.toggleBackground(), i === "theme" && this.toggleTheme(), i === "top" && this.toTop(), i === "companion" && this.actions.toggleCompanion();
  };
  onKeydown = (t) => {
    t.key !== "Escape" || !this.music?.isOpen() || (this.music.setOpen(!1), this.button("expand")?.focus());
  };
  onScroll = () => {
    this.scrollFrame === void 0 && (this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = void 0;
      const t = window.scrollY, e = t - this.lastScrollY;
      this.lastScrollY = t, this.travel = Math.sign(e) === Math.sign(this.travel) ? this.travel + e : e;
      const i = this.root.matches(":focus-within") || this.music?.isOpen();
      t < Qn || i || this.travel < -6 ? this.setHidden(!1) : this.travel > Xn && this.setHidden(!0);
    }));
  };
  onTransitionEnd = (t) => {
    t.target === this.root && this.notifyMove();
  };
  notifyMove = () => {
    this.moveListeners.forEach((t) => t());
  };
  setHidden(t) {
    t !== this.hidden && (this.hidden = t, this.root.classList.toggle("is-hidden", t), this.notifyMove());
  }
  /** Re-apply every translated string; widths change, so the marquee is re-measured. */
  renderLocale() {
    se(this.root), this.syncTheme(), this.state && this.sync(this.state), this.renderMusic(), this.updateMarquee();
  }
  renderMusic() {
    const t = this.snapshot;
    if (!t) return;
    const e = this.button("play");
    e && (e.innerHTML = t.playing ? E.pause : E.play, e.setAttribute("aria-label", O(t.playing ? "media.pause" : "media.play")));
    const i = this.button("expand");
    i && (i.setAttribute("aria-expanded", String(t.open)), i.setAttribute("aria-label", O(t.open ? "media.closePlayer" : "media.openPlayer")));
    const r = this.root.querySelector(".ff-dock-marquee span"), c = t.artists ? `${t.title} · ${t.artists}` : t.title;
    r && r.textContent !== c && (r.textContent = c, this.updateMarquee()), this.root.classList.toggle("is-playing", t.playing), t.open && this.setHidden(!1);
  }
  /** Scroll the title only when it overflows, by exactly the overflow distance. */
  updateMarquee() {
    const t = this.root.querySelector(".ff-dock-marquee"), e = t?.querySelector("span");
    if (!t || !e) return;
    const i = e.scrollWidth - t.clientWidth;
    t.classList.toggle("is-overflowing", i > 1), t.style.setProperty("--ff-marquee-distance", `${-Math.ceil(Math.max(0, i))}px`), t.style.setProperty("--ff-marquee-duration", `${Math.max(6, i / 18 + 4).toFixed(1)}s`);
  }
  toggleTheme() {
    const t = window.Solitude;
    if (t?.switchDarkMode) t.switchDarkMode();
    else {
      const e = document.documentElement;
      e.setAttribute("data-theme", e.getAttribute("data-theme") === "dark" ? "light" : "dark");
    }
  }
  syncTheme() {
    const t = document.documentElement.getAttribute("data-theme") === "dark", e = this.button("theme");
    e && (e.innerHTML = t ? E.sunMedium : E.moonStar, e.setAttribute("aria-pressed", String(t)), e.title = O(t ? "dock.theme.toLight" : "dock.theme.toDark"));
  }
  toTop() {
    window.scrollTo({ top: 0, behavior: this.reducedMotion.matches ? "auto" : "smooth" });
  }
  button(t) {
    return this.root.querySelector(`[data-dock=${t}]`);
  }
}
class Jn {
  constructor(t) {
    this.config = t;
  }
  // Only the reviewed build-time catalog can enter the rotation.
  index = 1;
  async next() {
    const t = this.config.subtitle, e = t[this.index % t.length];
    if (!e) throw new Error("The reviewed quote catalog is empty");
    return this.index += 1, e;
  }
}
function ze(s, t) {
  const e = s.querySelector(".ff-quote-source");
  e && (e.textContent = O("quotes.source", { work: t.work, character: t.character }), e.href = t.originalSource ?? t.source, e.title = O("quotes.sourceTitle"), e.dataset.work = t.work, e.dataset.character = t.character);
}
function Zn(s = document) {
  s.querySelectorAll(".ff-quote-source[data-work]").forEach((t) => {
    t.textContent = O("quotes.source", { work: t.dataset.work ?? "", character: t.dataset.character ?? "" }), t.title = O("quotes.sourceTitle");
  });
}
class ei {
  constructor(t) {
    this.config = t, this.quotes = new Jn(t.site);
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
    const t = !!document.getElementById("post");
    this.canvas.hidden = t, this.setPaused(document.hidden || t);
  }
  stop() {
    document.removeEventListener("visibilitychange", this.visibilityHandler), this.stopTypewriter(), this.worker?.terminate(), this.worker = void 0, this.canvas?.remove(), this.canvas = void 0, this.fallbackFrame !== void 0 && cancelAnimationFrame(this.fallbackFrame), this.fallbackFrame = void 0;
  }
  startSakura() {
    if (this.canvas) return;
    const t = document.createElement("canvas");
    if (t.className = "ff-sakura-canvas", t.setAttribute("aria-hidden", "true"), document.body.append(t), this.canvas = t, "transferControlToOffscreen" in t) {
      const e = t.transferControlToOffscreen(), i = new Worker(new URL(
        /* @vite-ignore */
        "/blog/custom/assets/sakura.worker-BZc_27Px.js",
        import.meta.url
      ), { type: "module" });
      i.postMessage(
        {
          type: "init",
          canvas: e,
          width: window.innerWidth,
          height: window.innerHeight,
          dpr: Math.min(window.devicePixelRatio, 2),
          count: this.config.effects.maxParticles
        },
        [e]
      ), this.worker = i;
    } else this.startSakuraFallback(t);
  }
  startTypewriter() {
    const t = document.querySelector(".ff-hero-copy .ff-quote-zh"), e = document.querySelector(".ff-hero-copy .ff-quote-ja");
    if (!t || !e) return;
    t.classList.add("ff-typing-subtitle");
    let i = 0, r = !1;
    const c = this.config.site.subtitle[0];
    if (!c) return;
    let d = c;
    ze(t.parentElement, d);
    const g = ++this.quoteGeneration, f = () => {
      if (g !== this.quoteGeneration || !t.isConnected) return;
      const m = Array.from(d.text), b = Array.from(d.ja ?? "");
      i += r ? -1 : 1, t.textContent = m.slice(0, Math.max(0, i)).join(""), e.textContent = b.slice(0, Math.max(0, i)).join("");
      let n = r ? 50 : 90;
      if (!r && i >= Math.max(m.length, b.length))
        r = !0, n = 5e3;
      else if (r && i <= 0) {
        r = !1, this.quotes.next().then((o) => {
          g === this.quoteGeneration && (d = o, ze(t.parentElement, d), this.typingTimer = window.setTimeout(f, 350));
        });
        return;
      }
      this.typingTimer = window.setTimeout(f, n);
    };
    t.textContent = "", e.textContent = "", f();
  }
  stopTypewriter() {
    this.quoteGeneration += 1, this.typingTimer !== void 0 && window.clearTimeout(this.typingTimer), this.typingTimer = void 0, document.querySelector(".ff-hero-copy .ff-quote-zh")?.classList.remove("ff-typing-subtitle");
  }
  setPaused(t) {
    this.worker?.postMessage({ type: t ? "pause" : "resume" });
  }
  isHome() {
    return (window.location.pathname.replace(/\/+$/, "") || "/") === (this.config.site.homePath.replace(/\/+$/, "") || "/");
  }
  beforeNavigate() {
    this.stopTypewriter();
  }
  startSakuraFallback(t) {
    const e = t.getContext("2d");
    if (!e) return;
    const i = Math.min(window.devicePixelRatio, 2);
    t.width = window.innerWidth * i, t.height = window.innerHeight * i, e.setTransform(i, 0, 0, i, 0, 0);
    const r = Array.from({ length: Math.min(this.config.effects.maxParticles, 24) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      speed: 0.35 + Math.random() * 0.65,
      size: 3 + Math.random() * 4
    }));
    let c = 0;
    const d = (g) => {
      if (g - c >= 32 && !document.hidden) {
        c = g, e.clearRect(0, 0, window.innerWidth, window.innerHeight), e.fillStyle = "rgba(182,178,255,.68)";
        for (const f of r)
          f.y += f.speed, f.x += Math.sin((f.y + f.x) / 70) * 0.3, f.y > window.innerHeight + 12 && (f.y = -12, f.x = Math.random() * window.innerWidth), e.beginPath(), e.ellipse(f.x, f.y, f.size, f.size * 0.55, f.y / 90, 0, Math.PI * 2), e.fill();
      }
      this.fallbackFrame = requestAnimationFrame(d);
    };
    this.fallbackFrame = requestAnimationFrame(d);
  }
}
class ti {
  constructor(t) {
    this.config = t, this.themeObserver = new MutationObserver(() => this.syncIframe()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.unsubscribeLocale = ae(() => this.syncIframe()), this.refresh();
  }
  themeObserver;
  unsubscribeLocale;
  refresh() {
    const t = this.config;
    if (!t?.enabled || !t.repo || !t.repoId || !t.categoryId) return;
    const e = document.getElementById("ff-giscus-mount");
    if (!e || e.querySelector("script, iframe.giscus-frame")) return;
    const i = document.createElement("script");
    i.src = "https://giscus.app/client.js", i.async = !0, i.crossOrigin = "anonymous", i.dataset.repo = t.repo, i.dataset.repoId = t.repoId, i.dataset.category = t.category, i.dataset.categoryId = t.categoryId, i.dataset.mapping = t.mapping, i.dataset.strict = t.strict, i.dataset.reactionsEnabled = t.reactionsEnabled, i.dataset.emitMetadata = t.emitMetadata, i.dataset.inputPosition = t.inputPosition, i.dataset.theme = this.currentTheme(), i.dataset.lang = this.currentLang(), i.dataset.loading = "lazy", e.append(i);
  }
  destroy() {
    this.themeObserver.disconnect(), this.unsubscribeLocale();
  }
  currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark_dimmed" : "light";
  }
  currentLang() {
    return re().toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
  syncIframe() {
    const t = document.querySelector("iframe.giscus-frame");
    t?.contentWindow && t.contentWindow.postMessage(
      { giscus: { setConfig: { theme: this.currentTheme(), lang: this.currentLang() } } },
      "https://giscus.app"
    );
  }
}
var be = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Ne = {};
/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */
var gt;
function ni() {
  return gt || (gt = 1, function(s) {
    (function() {
      var t = function() {
        this.init();
      };
      t.prototype = {
        /**
         * Initialize the global Howler object.
         * @return {Howler}
         */
        init: function() {
          var n = this || e;
          return n._counter = 1e3, n._html5AudioPool = [], n.html5PoolSize = 10, n._codecs = {}, n._howls = [], n._muted = !1, n._volume = 1, n._canPlayEvent = "canplaythrough", n._navigator = typeof window < "u" && window.navigator ? window.navigator : null, n.masterGain = null, n.noAudio = !1, n.usingWebAudio = !0, n.autoSuspend = !0, n.ctx = null, n.autoUnlock = !0, n._setup(), n;
        },
        /**
         * Get/set the global volume for all sounds.
         * @param  {Float} vol Volume from 0.0 to 1.0.
         * @return {Howler/Float}     Returns self or current volume.
         */
        volume: function(n) {
          var o = this || e;
          if (n = parseFloat(n), o.ctx || b(), typeof n < "u" && n >= 0 && n <= 1) {
            if (o._volume = n, o._muted)
              return o;
            o.usingWebAudio && o.masterGain.gain.setValueAtTime(n, e.ctx.currentTime);
            for (var a = 0; a < o._howls.length; a++)
              if (!o._howls[a]._webAudio)
                for (var l = o._howls[a]._getSoundIds(), h = 0; h < l.length; h++) {
                  var p = o._howls[a]._soundById(l[h]);
                  p && p._node && (p._node.volume = p._volume * n);
                }
            return o;
          }
          return o._volume;
        },
        /**
         * Handle muting and unmuting globally.
         * @param  {Boolean} muted Is muted or not.
         */
        mute: function(n) {
          var o = this || e;
          o.ctx || b(), o._muted = n, o.usingWebAudio && o.masterGain.gain.setValueAtTime(n ? 0 : o._volume, e.ctx.currentTime);
          for (var a = 0; a < o._howls.length; a++)
            if (!o._howls[a]._webAudio)
              for (var l = o._howls[a]._getSoundIds(), h = 0; h < l.length; h++) {
                var p = o._howls[a]._soundById(l[h]);
                p && p._node && (p._node.muted = n ? !0 : p._muted);
              }
          return o;
        },
        /**
         * Handle stopping all sounds globally.
         */
        stop: function() {
          for (var n = this || e, o = 0; o < n._howls.length; o++)
            n._howls[o].stop();
          return n;
        },
        /**
         * Unload and destroy all currently loaded Howl objects.
         * @return {Howler}
         */
        unload: function() {
          for (var n = this || e, o = n._howls.length - 1; o >= 0; o--)
            n._howls[o].unload();
          return n.usingWebAudio && n.ctx && typeof n.ctx.close < "u" && (n.ctx.close(), n.ctx = null, b()), n;
        },
        /**
         * Check for codec support of specific extension.
         * @param  {String} ext Audio file extention.
         * @return {Boolean}
         */
        codecs: function(n) {
          return (this || e)._codecs[n.replace(/^x-/, "")];
        },
        /**
         * Setup various state values for global tracking.
         * @return {Howler}
         */
        _setup: function() {
          var n = this || e;
          if (n.state = n.ctx && n.ctx.state || "suspended", n._autoSuspend(), !n.usingWebAudio)
            if (typeof Audio < "u")
              try {
                var o = new Audio();
                typeof o.oncanplaythrough > "u" && (n._canPlayEvent = "canplay");
              } catch {
                n.noAudio = !0;
              }
            else
              n.noAudio = !0;
          try {
            var o = new Audio();
            o.muted && (n.noAudio = !0);
          } catch {
          }
          return n.noAudio || n._setupCodecs(), n;
        },
        /**
         * Check for browser support for various codecs and cache the results.
         * @return {Howler}
         */
        _setupCodecs: function() {
          var n = this || e, o = null;
          try {
            o = typeof Audio < "u" ? new Audio() : null;
          } catch {
            return n;
          }
          if (!o || typeof o.canPlayType != "function")
            return n;
          var a = o.canPlayType("audio/mpeg;").replace(/^no$/, ""), l = n._navigator ? n._navigator.userAgent : "", h = l.match(/OPR\/(\d+)/g), p = h && parseInt(h[0].split("/")[1], 10) < 33, u = l.indexOf("Safari") !== -1 && l.indexOf("Chrome") === -1, v = l.match(/Version\/(.*?) /), y = u && v && parseInt(v[1], 10) < 15;
          return n._codecs = {
            mp3: !!(!p && (a || o.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!a,
            opus: !!o.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!o.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!o.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(o.canPlayType('audio/wav; codecs="1"') || o.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!o.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!o.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(o.canPlayType("audio/x-m4a;") || o.canPlayType("audio/m4a;") || o.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(o.canPlayType("audio/x-m4b;") || o.canPlayType("audio/m4b;") || o.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(o.canPlayType("audio/x-mp4;") || o.canPlayType("audio/mp4;") || o.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !!(!y && o.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !!(!y && o.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!o.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(o.canPlayType("audio/x-flac;") || o.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, n;
        },
        /**
         * Some browsers/devices will only allow audio to be played after a user interaction.
         * Attempt to automatically unlock audio on the first user interaction.
         * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
         * @return {Howler}
         */
        _unlockAudio: function() {
          var n = this || e;
          if (!(n._audioUnlocked || !n.ctx)) {
            n._audioUnlocked = !1, n.autoUnlock = !1, !n._mobileUnloaded && n.ctx.sampleRate !== 44100 && (n._mobileUnloaded = !0, n.unload()), n._scratchBuffer = n.ctx.createBuffer(1, 1, 22050);
            var o = function(a) {
              for (; n._html5AudioPool.length < n.html5PoolSize; )
                try {
                  var l = new Audio();
                  l._unlocked = !0, n._releaseHtml5Audio(l);
                } catch {
                  n.noAudio = !0;
                  break;
                }
              for (var h = 0; h < n._howls.length; h++)
                if (!n._howls[h]._webAudio)
                  for (var p = n._howls[h]._getSoundIds(), u = 0; u < p.length; u++) {
                    var v = n._howls[h]._soundById(p[u]);
                    v && v._node && !v._node._unlocked && (v._node._unlocked = !0, v._node.load());
                  }
              n._autoResume();
              var y = n.ctx.createBufferSource();
              y.buffer = n._scratchBuffer, y.connect(n.ctx.destination), typeof y.start > "u" ? y.noteOn(0) : y.start(0), typeof n.ctx.resume == "function" && n.ctx.resume(), y.onended = function() {
                y.disconnect(0), n._audioUnlocked = !0, document.removeEventListener("touchstart", o, !0), document.removeEventListener("touchend", o, !0), document.removeEventListener("click", o, !0), document.removeEventListener("keydown", o, !0);
                for (var S = 0; S < n._howls.length; S++)
                  n._howls[S]._emit("unlock");
              };
            };
            return document.addEventListener("touchstart", o, !0), document.addEventListener("touchend", o, !0), document.addEventListener("click", o, !0), document.addEventListener("keydown", o, !0), n;
          }
        },
        /**
         * Get an unlocked HTML5 Audio object from the pool. If none are left,
         * return a new Audio object and throw a warning.
         * @return {Audio} HTML5 Audio object.
         */
        _obtainHtml5Audio: function() {
          var n = this || e;
          if (n._html5AudioPool.length)
            return n._html5AudioPool.pop();
          var o = new Audio().play();
          return o && typeof Promise < "u" && (o instanceof Promise || typeof o.then == "function") && o.catch(function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
          }), new Audio();
        },
        /**
         * Return an activated HTML5 Audio object to the pool.
         * @return {Howler}
         */
        _releaseHtml5Audio: function(n) {
          var o = this || e;
          return n._unlocked && o._html5AudioPool.push(n), o;
        },
        /**
         * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
         * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
         * @return {Howler}
         */
        _autoSuspend: function() {
          var n = this;
          if (!(!n.autoSuspend || !n.ctx || typeof n.ctx.suspend > "u" || !e.usingWebAudio)) {
            for (var o = 0; o < n._howls.length; o++)
              if (n._howls[o]._webAudio) {
                for (var a = 0; a < n._howls[o]._sounds.length; a++)
                  if (!n._howls[o]._sounds[a]._paused)
                    return n;
              }
            return n._suspendTimer && clearTimeout(n._suspendTimer), n._suspendTimer = setTimeout(function() {
              if (n.autoSuspend) {
                n._suspendTimer = null, n.state = "suspending";
                var l = function() {
                  n.state = "suspended", n._resumeAfterSuspend && (delete n._resumeAfterSuspend, n._autoResume());
                };
                n.ctx.suspend().then(l, l);
              }
            }, 3e4), n;
          }
        },
        /**
         * Automatically resume the Web Audio AudioContext when a new sound is played.
         * @return {Howler}
         */
        _autoResume: function() {
          var n = this;
          if (!(!n.ctx || typeof n.ctx.resume > "u" || !e.usingWebAudio))
            return n.state === "running" && n.ctx.state !== "interrupted" && n._suspendTimer ? (clearTimeout(n._suspendTimer), n._suspendTimer = null) : n.state === "suspended" || n.state === "running" && n.ctx.state === "interrupted" ? (n.ctx.resume().then(function() {
              n.state = "running";
              for (var o = 0; o < n._howls.length; o++)
                n._howls[o]._emit("resume");
            }), n._suspendTimer && (clearTimeout(n._suspendTimer), n._suspendTimer = null)) : n.state === "suspending" && (n._resumeAfterSuspend = !0), n;
        }
      };
      var e = new t(), i = function(n) {
        var o = this;
        if (!n.src || n.src.length === 0) {
          console.error("An array of source files must be passed with any new Howl.");
          return;
        }
        o.init(n);
      };
      i.prototype = {
        /**
         * Initialize a new Howl group object.
         * @param  {Object} o Passed in properties for this group.
         * @return {Howl}
         */
        init: function(n) {
          var o = this;
          return e.ctx || b(), o._autoplay = n.autoplay || !1, o._format = typeof n.format != "string" ? n.format : [n.format], o._html5 = n.html5 || !1, o._muted = n.mute || !1, o._loop = n.loop || !1, o._pool = n.pool || 5, o._preload = typeof n.preload == "boolean" || n.preload === "metadata" ? n.preload : !0, o._rate = n.rate || 1, o._sprite = n.sprite || {}, o._src = typeof n.src != "string" ? n.src : [n.src], o._volume = n.volume !== void 0 ? n.volume : 1, o._xhr = {
            method: n.xhr && n.xhr.method ? n.xhr.method : "GET",
            headers: n.xhr && n.xhr.headers ? n.xhr.headers : null,
            withCredentials: n.xhr && n.xhr.withCredentials ? n.xhr.withCredentials : !1
          }, o._duration = 0, o._state = "unloaded", o._sounds = [], o._endTimers = {}, o._queue = [], o._playLock = !1, o._onend = n.onend ? [{ fn: n.onend }] : [], o._onfade = n.onfade ? [{ fn: n.onfade }] : [], o._onload = n.onload ? [{ fn: n.onload }] : [], o._onloaderror = n.onloaderror ? [{ fn: n.onloaderror }] : [], o._onplayerror = n.onplayerror ? [{ fn: n.onplayerror }] : [], o._onpause = n.onpause ? [{ fn: n.onpause }] : [], o._onplay = n.onplay ? [{ fn: n.onplay }] : [], o._onstop = n.onstop ? [{ fn: n.onstop }] : [], o._onmute = n.onmute ? [{ fn: n.onmute }] : [], o._onvolume = n.onvolume ? [{ fn: n.onvolume }] : [], o._onrate = n.onrate ? [{ fn: n.onrate }] : [], o._onseek = n.onseek ? [{ fn: n.onseek }] : [], o._onunlock = n.onunlock ? [{ fn: n.onunlock }] : [], o._onresume = [], o._webAudio = e.usingWebAudio && !o._html5, typeof e.ctx < "u" && e.ctx && e.autoUnlock && e._unlockAudio(), e._howls.push(o), o._autoplay && o._queue.push({
            event: "play",
            action: function() {
              o.play();
            }
          }), o._preload && o._preload !== "none" && o.load(), o;
        },
        /**
         * Load the audio file.
         * @return {Howler}
         */
        load: function() {
          var n = this, o = null;
          if (e.noAudio) {
            n._emit("loaderror", null, "No audio support.");
            return;
          }
          typeof n._src == "string" && (n._src = [n._src]);
          for (var a = 0; a < n._src.length; a++) {
            var l, h;
            if (n._format && n._format[a])
              l = n._format[a];
            else {
              if (h = n._src[a], typeof h != "string") {
                n._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              l = /^data:audio\/([^;,]+);/i.exec(h), l || (l = /\.([^.]+)$/.exec(h.split("?", 1)[0])), l && (l = l[1].toLowerCase());
            }
            if (l || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), l && e.codecs(l)) {
              o = n._src[a];
              break;
            }
          }
          if (!o) {
            n._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          return n._src = o, n._state = "loading", window.location.protocol === "https:" && o.slice(0, 5) === "http:" && (n._html5 = !0, n._webAudio = !1), new r(n), n._webAudio && d(n), n;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(n, o) {
          var a = this, l = null;
          if (typeof n == "number")
            l = n, n = null;
          else {
            if (typeof n == "string" && a._state === "loaded" && !a._sprite[n])
              return null;
            if (typeof n > "u" && (n = "__default", !a._playLock)) {
              for (var h = 0, p = 0; p < a._sounds.length; p++)
                a._sounds[p]._paused && !a._sounds[p]._ended && (h++, l = a._sounds[p]._id);
              h === 1 ? n = null : l = null;
            }
          }
          var u = l ? a._soundById(l) : a._inactiveSound();
          if (!u)
            return null;
          if (l && !n && (n = u._sprite || "__default"), a._state !== "loaded") {
            u._sprite = n, u._ended = !1;
            var v = u._id;
            return a._queue.push({
              event: "play",
              action: function() {
                a.play(v);
              }
            }), v;
          }
          if (l && !u._paused)
            return o || a._loadQueue("play"), u._id;
          a._webAudio && e._autoResume();
          var y = Math.max(0, u._seek > 0 ? u._seek : a._sprite[n][0] / 1e3), S = Math.max(0, (a._sprite[n][0] + a._sprite[n][1]) / 1e3 - y), L = S * 1e3 / Math.abs(u._rate), x = a._sprite[n][0] / 1e3, A = (a._sprite[n][0] + a._sprite[n][1]) / 1e3;
          u._sprite = n, u._ended = !1;
          var M = function() {
            u._paused = !1, u._seek = y, u._start = x, u._stop = A, u._loop = !!(u._loop || a._sprite[n][2]);
          };
          if (y >= A) {
            a._ended(u);
            return;
          }
          var w = u._node;
          if (a._webAudio) {
            var F = function() {
              a._playLock = !1, M(), a._refreshBuffer(u);
              var _ = u._muted || a._muted ? 0 : u._volume;
              w.gain.setValueAtTime(_, e.ctx.currentTime), u._playStart = e.ctx.currentTime, typeof w.bufferSource.start > "u" ? u._loop ? w.bufferSource.noteGrainOn(0, y, 86400) : w.bufferSource.noteGrainOn(0, y, S) : u._loop ? w.bufferSource.start(0, y, 86400) : w.bufferSource.start(0, y, S), L !== 1 / 0 && (a._endTimers[u._id] = setTimeout(a._ended.bind(a, u), L)), o || setTimeout(function() {
                a._emit("play", u._id), a._loadQueue();
              }, 0);
            };
            e.state === "running" && e.ctx.state !== "interrupted" ? F() : (a._playLock = !0, a.once("resume", F), a._clearTimer(u._id));
          } else {
            var C = function() {
              w.currentTime = y, w.muted = u._muted || a._muted || e._muted || w.muted, w.volume = u._volume * e.volume(), w.playbackRate = u._rate;
              try {
                var _ = w.play();
                if (_ && typeof Promise < "u" && (_ instanceof Promise || typeof _.then == "function") ? (a._playLock = !0, M(), _.then(function() {
                  a._playLock = !1, w._unlocked = !0, o ? a._loadQueue() : a._emit("play", u._id);
                }).catch(function() {
                  a._playLock = !1, a._emit("playerror", u._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), u._ended = !0, u._paused = !0;
                })) : o || (a._playLock = !1, M(), a._emit("play", u._id)), w.playbackRate = u._rate, w.paused) {
                  a._emit("playerror", u._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                n !== "__default" || u._loop ? a._endTimers[u._id] = setTimeout(a._ended.bind(a, u), L) : (a._endTimers[u._id] = function() {
                  a._ended(u), w.removeEventListener("ended", a._endTimers[u._id], !1);
                }, w.addEventListener("ended", a._endTimers[u._id], !1));
              } catch (T) {
                a._emit("playerror", u._id, T);
              }
            };
            w.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" && (w.src = a._src, w.load());
            var G = window && window.ejecta || !w.readyState && e._navigator.isCocoonJS;
            if (w.readyState >= 3 || G)
              C();
            else {
              a._playLock = !0, a._state = "loading";
              var Y = function() {
                a._state = "loaded", C(), w.removeEventListener(e._canPlayEvent, Y, !1);
              };
              w.addEventListener(e._canPlayEvent, Y, !1), a._clearTimer(u._id);
            }
          }
          return u._id;
        },
        /**
         * Pause playback and save current position.
         * @param  {Number} id The sound ID (empty to pause all in group).
         * @return {Howl}
         */
        pause: function(n) {
          var o = this;
          if (o._state !== "loaded" || o._playLock)
            return o._queue.push({
              event: "pause",
              action: function() {
                o.pause(n);
              }
            }), o;
          for (var a = o._getSoundIds(n), l = 0; l < a.length; l++) {
            o._clearTimer(a[l]);
            var h = o._soundById(a[l]);
            if (h && !h._paused && (h._seek = o.seek(a[l]), h._rateSeek = 0, h._paused = !0, o._stopFade(a[l]), h._node))
              if (o._webAudio) {
                if (!h._node.bufferSource)
                  continue;
                typeof h._node.bufferSource.stop > "u" ? h._node.bufferSource.noteOff(0) : h._node.bufferSource.stop(0), o._cleanBuffer(h._node);
              } else (!isNaN(h._node.duration) || h._node.duration === 1 / 0) && h._node.pause();
            arguments[1] || o._emit("pause", h ? h._id : null);
          }
          return o;
        },
        /**
         * Stop playback and reset to start.
         * @param  {Number} id The sound ID (empty to stop all in group).
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Howl}
         */
        stop: function(n, o) {
          var a = this;
          if (a._state !== "loaded" || a._playLock)
            return a._queue.push({
              event: "stop",
              action: function() {
                a.stop(n);
              }
            }), a;
          for (var l = a._getSoundIds(n), h = 0; h < l.length; h++) {
            a._clearTimer(l[h]);
            var p = a._soundById(l[h]);
            p && (p._seek = p._start || 0, p._rateSeek = 0, p._paused = !0, p._ended = !0, a._stopFade(l[h]), p._node && (a._webAudio ? p._node.bufferSource && (typeof p._node.bufferSource.stop > "u" ? p._node.bufferSource.noteOff(0) : p._node.bufferSource.stop(0), a._cleanBuffer(p._node)) : (!isNaN(p._node.duration) || p._node.duration === 1 / 0) && (p._node.currentTime = p._start || 0, p._node.pause(), p._node.duration === 1 / 0 && a._clearSound(p._node))), o || a._emit("stop", p._id));
          }
          return a;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(n, o) {
          var a = this;
          if (a._state !== "loaded" || a._playLock)
            return a._queue.push({
              event: "mute",
              action: function() {
                a.mute(n, o);
              }
            }), a;
          if (typeof o > "u")
            if (typeof n == "boolean")
              a._muted = n;
            else
              return a._muted;
          for (var l = a._getSoundIds(o), h = 0; h < l.length; h++) {
            var p = a._soundById(l[h]);
            p && (p._muted = n, p._interval && a._stopFade(p._id), a._webAudio && p._node ? p._node.gain.setValueAtTime(n ? 0 : p._volume, e.ctx.currentTime) : p._node && (p._node.muted = e._muted ? !0 : n), a._emit("mute", p._id));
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
          var n = this, o = arguments, a, l;
          if (o.length === 0)
            return n._volume;
          if (o.length === 1 || o.length === 2 && typeof o[1] > "u") {
            var h = n._getSoundIds(), p = h.indexOf(o[0]);
            p >= 0 ? l = parseInt(o[0], 10) : a = parseFloat(o[0]);
          } else o.length >= 2 && (a = parseFloat(o[0]), l = parseInt(o[1], 10));
          var u;
          if (typeof a < "u" && a >= 0 && a <= 1) {
            if (n._state !== "loaded" || n._playLock)
              return n._queue.push({
                event: "volume",
                action: function() {
                  n.volume.apply(n, o);
                }
              }), n;
            typeof l > "u" && (n._volume = a), l = n._getSoundIds(l);
            for (var v = 0; v < l.length; v++)
              u = n._soundById(l[v]), u && (u._volume = a, o[2] || n._stopFade(l[v]), n._webAudio && u._node && !u._muted ? u._node.gain.setValueAtTime(a, e.ctx.currentTime) : u._node && !u._muted && (u._node.volume = a * e.volume()), n._emit("volume", u._id));
          } else
            return u = l ? n._soundById(l) : n._sounds[0], u ? u._volume : 0;
          return n;
        },
        /**
         * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id (omit to fade all sounds).
         * @return {Howl}
         */
        fade: function(n, o, a, l) {
          var h = this;
          if (h._state !== "loaded" || h._playLock)
            return h._queue.push({
              event: "fade",
              action: function() {
                h.fade(n, o, a, l);
              }
            }), h;
          n = Math.min(Math.max(0, parseFloat(n)), 1), o = Math.min(Math.max(0, parseFloat(o)), 1), a = parseFloat(a), h.volume(n, l);
          for (var p = h._getSoundIds(l), u = 0; u < p.length; u++) {
            var v = h._soundById(p[u]);
            if (v) {
              if (l || h._stopFade(p[u]), h._webAudio && !v._muted) {
                var y = e.ctx.currentTime, S = y + a / 1e3;
                v._volume = n, v._node.gain.setValueAtTime(n, y), v._node.gain.linearRampToValueAtTime(o, S);
              }
              h._startFadeInterval(v, n, o, a, p[u], typeof l > "u");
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
        _startFadeInterval: function(n, o, a, l, h, p) {
          var u = this, v = o, y = a - o, S = Math.abs(y / 0.01), L = Math.max(4, S > 0 ? l / S : l), x = Date.now();
          n._fadeTo = a, n._interval = setInterval(function() {
            var A = (Date.now() - x) / l;
            x = Date.now(), v += y * A, v = Math.round(v * 100) / 100, y < 0 ? v = Math.max(a, v) : v = Math.min(a, v), u._webAudio ? n._volume = v : u.volume(v, n._id, !0), p && (u._volume = v), (a < o && v <= a || a > o && v >= a) && (clearInterval(n._interval), n._interval = null, n._fadeTo = null, u.volume(a, n._id), u._emit("fade", n._id));
          }, L);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(n) {
          var o = this, a = o._soundById(n);
          return a && a._interval && (o._webAudio && a._node.gain.cancelScheduledValues(e.ctx.currentTime), clearInterval(a._interval), a._interval = null, o.volume(a._fadeTo, n), a._fadeTo = null, o._emit("fade", n)), o;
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
          var n = this, o = arguments, a, l, h;
          if (o.length === 0)
            return n._loop;
          if (o.length === 1)
            if (typeof o[0] == "boolean")
              a = o[0], n._loop = a;
            else
              return h = n._soundById(parseInt(o[0], 10)), h ? h._loop : !1;
          else o.length === 2 && (a = o[0], l = parseInt(o[1], 10));
          for (var p = n._getSoundIds(l), u = 0; u < p.length; u++)
            h = n._soundById(p[u]), h && (h._loop = a, n._webAudio && h._node && h._node.bufferSource && (h._node.bufferSource.loop = a, a && (h._node.bufferSource.loopStart = h._start || 0, h._node.bufferSource.loopEnd = h._stop, n.playing(p[u]) && (n.pause(p[u], !0), n.play(p[u], !0)))));
          return n;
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
          var n = this, o = arguments, a, l;
          if (o.length === 0)
            l = n._sounds[0]._id;
          else if (o.length === 1) {
            var h = n._getSoundIds(), p = h.indexOf(o[0]);
            p >= 0 ? l = parseInt(o[0], 10) : a = parseFloat(o[0]);
          } else o.length === 2 && (a = parseFloat(o[0]), l = parseInt(o[1], 10));
          var u;
          if (typeof a == "number") {
            if (n._state !== "loaded" || n._playLock)
              return n._queue.push({
                event: "rate",
                action: function() {
                  n.rate.apply(n, o);
                }
              }), n;
            typeof l > "u" && (n._rate = a), l = n._getSoundIds(l);
            for (var v = 0; v < l.length; v++)
              if (u = n._soundById(l[v]), u) {
                n.playing(l[v]) && (u._rateSeek = n.seek(l[v]), u._playStart = n._webAudio ? e.ctx.currentTime : u._playStart), u._rate = a, n._webAudio && u._node && u._node.bufferSource ? u._node.bufferSource.playbackRate.setValueAtTime(a, e.ctx.currentTime) : u._node && (u._node.playbackRate = a);
                var y = n.seek(l[v]), S = (n._sprite[u._sprite][0] + n._sprite[u._sprite][1]) / 1e3 - y, L = S * 1e3 / Math.abs(u._rate);
                (n._endTimers[l[v]] || !u._paused) && (n._clearTimer(l[v]), n._endTimers[l[v]] = setTimeout(n._ended.bind(n, u), L)), n._emit("rate", u._id);
              }
          } else
            return u = n._soundById(l), u ? u._rate : n._rate;
          return n;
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
          var n = this, o = arguments, a, l;
          if (o.length === 0)
            n._sounds.length && (l = n._sounds[0]._id);
          else if (o.length === 1) {
            var h = n._getSoundIds(), p = h.indexOf(o[0]);
            p >= 0 ? l = parseInt(o[0], 10) : n._sounds.length && (l = n._sounds[0]._id, a = parseFloat(o[0]));
          } else o.length === 2 && (a = parseFloat(o[0]), l = parseInt(o[1], 10));
          if (typeof l > "u")
            return 0;
          if (typeof a == "number" && (n._state !== "loaded" || n._playLock))
            return n._queue.push({
              event: "seek",
              action: function() {
                n.seek.apply(n, o);
              }
            }), n;
          var u = n._soundById(l);
          if (u)
            if (typeof a == "number" && a >= 0) {
              var v = n.playing(l);
              v && n.pause(l, !0), u._seek = a, u._ended = !1, n._clearTimer(l), !n._webAudio && u._node && !isNaN(u._node.duration) && (u._node.currentTime = a);
              var y = function() {
                v && n.play(l, !0), n._emit("seek", l);
              };
              if (v && !n._webAudio) {
                var S = function() {
                  n._playLock ? setTimeout(S, 0) : y();
                };
                setTimeout(S, 0);
              } else
                y();
            } else if (n._webAudio) {
              var L = n.playing(l) ? e.ctx.currentTime - u._playStart : 0, x = u._rateSeek ? u._rateSeek - u._seek : 0;
              return u._seek + (x + L * Math.abs(u._rate));
            } else
              return u._node.currentTime;
          return n;
        },
        /**
         * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
         * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
         * @return {Boolean} True if playing and false if not.
         */
        playing: function(n) {
          var o = this;
          if (typeof n == "number") {
            var a = o._soundById(n);
            return a ? !a._paused : !1;
          }
          for (var l = 0; l < o._sounds.length; l++)
            if (!o._sounds[l]._paused)
              return !0;
          return !1;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(n) {
          var o = this, a = o._duration, l = o._soundById(n);
          return l && (a = o._sprite[l._sprite][1] / 1e3), a;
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
          for (var n = this, o = n._sounds, a = 0; a < o.length; a++)
            o[a]._paused || n.stop(o[a]._id), n._webAudio || (n._clearSound(o[a]._node), o[a]._node.removeEventListener("error", o[a]._errorFn, !1), o[a]._node.removeEventListener(e._canPlayEvent, o[a]._loadFn, !1), o[a]._node.removeEventListener("ended", o[a]._endFn, !1), e._releaseHtml5Audio(o[a]._node)), delete o[a]._node, n._clearTimer(o[a]._id);
          var l = e._howls.indexOf(n);
          l >= 0 && e._howls.splice(l, 1);
          var h = !0;
          for (a = 0; a < e._howls.length; a++)
            if (e._howls[a]._src === n._src || n._src.indexOf(e._howls[a]._src) >= 0) {
              h = !1;
              break;
            }
          return c && h && delete c[n._src], e.noAudio = !1, n._state = "unloaded", n._sounds = [], n = null, null;
        },
        /**
         * Listen to a custom event.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
         * @return {Howl}
         */
        on: function(n, o, a, l) {
          var h = this, p = h["_on" + n];
          return typeof o == "function" && p.push(l ? { id: a, fn: o, once: l } : { id: a, fn: o }), h;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(n, o, a) {
          var l = this, h = l["_on" + n], p = 0;
          if (typeof o == "number" && (a = o, o = null), o || a)
            for (p = 0; p < h.length; p++) {
              var u = a === h[p].id;
              if (o === h[p].fn && u || !o && u) {
                h.splice(p, 1);
                break;
              }
            }
          else if (n)
            l["_on" + n] = [];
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
        once: function(n, o, a) {
          var l = this;
          return l.on(n, o, a, 1), l;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(n, o, a) {
          for (var l = this, h = l["_on" + n], p = h.length - 1; p >= 0; p--)
            (!h[p].id || h[p].id === o || n === "load") && (setTimeout((function(u) {
              u.call(this, o, a);
            }).bind(l, h[p].fn), 0), h[p].once && l.off(n, h[p].fn, h[p].id));
          return l._loadQueue(n), l;
        },
        /**
         * Queue of actions initiated before the sound has loaded.
         * These will be called in sequence, with the next only firing
         * after the previous has finished executing (even if async like play).
         * @return {Howl}
         */
        _loadQueue: function(n) {
          var o = this;
          if (o._queue.length > 0) {
            var a = o._queue[0];
            a.event === n && (o._queue.shift(), o._loadQueue()), n || a.action();
          }
          return o;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(n) {
          var o = this, a = n._sprite;
          if (!o._webAudio && n._node && !n._node.paused && !n._node.ended && n._node.currentTime < n._stop)
            return setTimeout(o._ended.bind(o, n), 100), o;
          var l = !!(n._loop || o._sprite[a][2]);
          if (o._emit("end", n._id), !o._webAudio && l && o.stop(n._id, !0).play(n._id), o._webAudio && l) {
            o._emit("play", n._id), n._seek = n._start || 0, n._rateSeek = 0, n._playStart = e.ctx.currentTime;
            var h = (n._stop - n._start) * 1e3 / Math.abs(n._rate);
            o._endTimers[n._id] = setTimeout(o._ended.bind(o, n), h);
          }
          return o._webAudio && !l && (n._paused = !0, n._ended = !0, n._seek = n._start || 0, n._rateSeek = 0, o._clearTimer(n._id), o._cleanBuffer(n._node), e._autoSuspend()), !o._webAudio && !l && o.stop(n._id, !0), o;
        },
        /**
         * Clear the end timer for a sound playback.
         * @param  {Number} id The sound ID.
         * @return {Howl}
         */
        _clearTimer: function(n) {
          var o = this;
          if (o._endTimers[n]) {
            if (typeof o._endTimers[n] != "function")
              clearTimeout(o._endTimers[n]);
            else {
              var a = o._soundById(n);
              a && a._node && a._node.removeEventListener("ended", o._endTimers[n], !1);
            }
            delete o._endTimers[n];
          }
          return o;
        },
        /**
         * Return the sound identified by this ID, or return null.
         * @param  {Number} id Sound ID
         * @return {Object}    Sound object or null.
         */
        _soundById: function(n) {
          for (var o = this, a = 0; a < o._sounds.length; a++)
            if (n === o._sounds[a]._id)
              return o._sounds[a];
          return null;
        },
        /**
         * Return an inactive sound from the pool or create a new one.
         * @return {Sound} Sound playback object.
         */
        _inactiveSound: function() {
          var n = this;
          n._drain();
          for (var o = 0; o < n._sounds.length; o++)
            if (n._sounds[o]._ended)
              return n._sounds[o].reset();
          return new r(n);
        },
        /**
         * Drain excess inactive sounds from the pool.
         */
        _drain: function() {
          var n = this, o = n._pool, a = 0, l = 0;
          if (!(n._sounds.length < o)) {
            for (l = 0; l < n._sounds.length; l++)
              n._sounds[l]._ended && a++;
            for (l = n._sounds.length - 1; l >= 0; l--) {
              if (a <= o)
                return;
              n._sounds[l]._ended && (n._webAudio && n._sounds[l]._node && n._sounds[l]._node.disconnect(0), n._sounds.splice(l, 1), a--);
            }
          }
        },
        /**
         * Get all ID's from the sounds pool.
         * @param  {Number} id Only return one ID if one is passed.
         * @return {Array}    Array of IDs.
         */
        _getSoundIds: function(n) {
          var o = this;
          if (typeof n > "u") {
            for (var a = [], l = 0; l < o._sounds.length; l++)
              a.push(o._sounds[l]._id);
            return a;
          } else
            return [n];
        },
        /**
         * Load the sound back into the buffer source.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _refreshBuffer: function(n) {
          var o = this;
          return n._node.bufferSource = e.ctx.createBufferSource(), n._node.bufferSource.buffer = c[o._src], n._panner ? n._node.bufferSource.connect(n._panner) : n._node.bufferSource.connect(n._node), n._node.bufferSource.loop = n._loop, n._loop && (n._node.bufferSource.loopStart = n._start || 0, n._node.bufferSource.loopEnd = n._stop || 0), n._node.bufferSource.playbackRate.setValueAtTime(n._rate, e.ctx.currentTime), o;
        },
        /**
         * Prevent memory leaks by cleaning up the buffer source after playback.
         * @param  {Object} node Sound's audio node containing the buffer source.
         * @return {Howl}
         */
        _cleanBuffer: function(n) {
          var o = this, a = e._navigator && e._navigator.vendor.indexOf("Apple") >= 0;
          if (!n.bufferSource)
            return o;
          if (e._scratchBuffer && n.bufferSource && (n.bufferSource.onended = null, n.bufferSource.disconnect(0), a))
            try {
              n.bufferSource.buffer = e._scratchBuffer;
            } catch {
            }
          return n.bufferSource = null, o;
        },
        /**
         * Set the source to a 0-second silence to stop any downloading (except in IE).
         * @param  {Object} node Audio node to clear.
         */
        _clearSound: function(n) {
          var o = /MSIE |Trident\//.test(e._navigator && e._navigator.userAgent);
          o || (n.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
        }
      };
      var r = function(n) {
        this._parent = n, this.init();
      };
      r.prototype = {
        /**
         * Initialize a new Sound object.
         * @return {Sound}
         */
        init: function() {
          var n = this, o = n._parent;
          return n._muted = o._muted, n._loop = o._loop, n._volume = o._volume, n._rate = o._rate, n._seek = 0, n._paused = !0, n._ended = !0, n._sprite = "__default", n._id = ++e._counter, o._sounds.push(n), n.create(), n;
        },
        /**
         * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
         * @return {Sound}
         */
        create: function() {
          var n = this, o = n._parent, a = e._muted || n._muted || n._parent._muted ? 0 : n._volume;
          return o._webAudio ? (n._node = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), n._node.gain.setValueAtTime(a, e.ctx.currentTime), n._node.paused = !0, n._node.connect(e.masterGain)) : e.noAudio || (n._node = e._obtainHtml5Audio(), n._errorFn = n._errorListener.bind(n), n._node.addEventListener("error", n._errorFn, !1), n._loadFn = n._loadListener.bind(n), n._node.addEventListener(e._canPlayEvent, n._loadFn, !1), n._endFn = n._endListener.bind(n), n._node.addEventListener("ended", n._endFn, !1), n._node.src = o._src, n._node.preload = o._preload === !0 ? "auto" : o._preload, n._node.volume = a * e.volume(), n._node.load()), n;
        },
        /**
         * Reset the parameters of this sound to the original state (for recycle).
         * @return {Sound}
         */
        reset: function() {
          var n = this, o = n._parent;
          return n._muted = o._muted, n._loop = o._loop, n._volume = o._volume, n._rate = o._rate, n._seek = 0, n._rateSeek = 0, n._paused = !0, n._ended = !0, n._sprite = "__default", n._id = ++e._counter, n;
        },
        /**
         * HTML5 Audio error listener callback.
         */
        _errorListener: function() {
          var n = this;
          n._parent._emit("loaderror", n._id, n._node.error ? n._node.error.code : 0), n._node.removeEventListener("error", n._errorFn, !1);
        },
        /**
         * HTML5 Audio canplaythrough listener callback.
         */
        _loadListener: function() {
          var n = this, o = n._parent;
          o._duration = Math.ceil(n._node.duration * 10) / 10, Object.keys(o._sprite).length === 0 && (o._sprite = { __default: [0, o._duration * 1e3] }), o._state !== "loaded" && (o._state = "loaded", o._emit("load"), o._loadQueue()), n._node.removeEventListener(e._canPlayEvent, n._loadFn, !1);
        },
        /**
         * HTML5 Audio ended listener callback.
         */
        _endListener: function() {
          var n = this, o = n._parent;
          o._duration === 1 / 0 && (o._duration = Math.ceil(n._node.duration * 10) / 10, o._sprite.__default[1] === 1 / 0 && (o._sprite.__default[1] = o._duration * 1e3), o._ended(n)), n._node.removeEventListener("ended", n._endFn, !1);
        }
      };
      var c = {}, d = function(n) {
        var o = n._src;
        if (c[o]) {
          n._duration = c[o].duration, m(n);
          return;
        }
        if (/^data:[^;]+;base64,/.test(o)) {
          for (var a = atob(o.split(",")[1]), l = new Uint8Array(a.length), h = 0; h < a.length; ++h)
            l[h] = a.charCodeAt(h);
          f(l.buffer, n);
        } else {
          var p = new XMLHttpRequest();
          p.open(n._xhr.method, o, !0), p.withCredentials = n._xhr.withCredentials, p.responseType = "arraybuffer", n._xhr.headers && Object.keys(n._xhr.headers).forEach(function(u) {
            p.setRequestHeader(u, n._xhr.headers[u]);
          }), p.onload = function() {
            var u = (p.status + "")[0];
            if (u !== "0" && u !== "2" && u !== "3") {
              n._emit("loaderror", null, "Failed loading audio file with status: " + p.status + ".");
              return;
            }
            f(p.response, n);
          }, p.onerror = function() {
            n._webAudio && (n._html5 = !0, n._webAudio = !1, n._sounds = [], delete c[o], n.load());
          }, g(p);
        }
      }, g = function(n) {
        try {
          n.send();
        } catch {
          n.onerror();
        }
      }, f = function(n, o) {
        var a = function() {
          o._emit("loaderror", null, "Decoding audio data failed.");
        }, l = function(h) {
          h && o._sounds.length > 0 ? (c[o._src] = h, m(o, h)) : a();
        };
        typeof Promise < "u" && e.ctx.decodeAudioData.length === 1 ? e.ctx.decodeAudioData(n).then(l).catch(a) : e.ctx.decodeAudioData(n, l, a);
      }, m = function(n, o) {
        o && !n._duration && (n._duration = o.duration), Object.keys(n._sprite).length === 0 && (n._sprite = { __default: [0, n._duration * 1e3] }), n._state !== "loaded" && (n._state = "loaded", n._emit("load"), n._loadQueue());
      }, b = function() {
        if (e.usingWebAudio) {
          try {
            typeof AudioContext < "u" ? e.ctx = new AudioContext() : typeof webkitAudioContext < "u" ? e.ctx = new webkitAudioContext() : e.usingWebAudio = !1;
          } catch {
            e.usingWebAudio = !1;
          }
          e.ctx || (e.usingWebAudio = !1);
          var n = /iP(hone|od|ad)/.test(e._navigator && e._navigator.platform), o = e._navigator && e._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/), a = o ? parseInt(o[1], 10) : null;
          if (n && a && a < 9) {
            var l = /safari/.test(e._navigator && e._navigator.userAgent.toLowerCase());
            e._navigator && !l && (e.usingWebAudio = !1);
          }
          e.usingWebAudio && (e.masterGain = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), e.masterGain.gain.setValueAtTime(e._muted ? 0 : e._volume, e.ctx.currentTime), e.masterGain.connect(e.ctx.destination)), e._setup();
        }
      };
      s.Howler = e, s.Howl = i, typeof be < "u" ? (be.HowlerGlobal = t, be.Howler = e, be.Howl = i, be.Sound = r) : typeof window < "u" && (window.HowlerGlobal = t, window.Howler = e, window.Howl = i, window.Sound = r);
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
        var i = this;
        if (!i.ctx || !i.ctx.listener)
          return i;
        for (var r = i._howls.length - 1; r >= 0; r--)
          i._howls[r].stereo(e);
        return i;
      }, HowlerGlobal.prototype.pos = function(e, i, r) {
        var c = this;
        if (!c.ctx || !c.ctx.listener)
          return c;
        if (i = typeof i != "number" ? c._pos[1] : i, r = typeof r != "number" ? c._pos[2] : r, typeof e == "number")
          c._pos = [e, i, r], typeof c.ctx.listener.positionX < "u" ? (c.ctx.listener.positionX.setTargetAtTime(c._pos[0], Howler.ctx.currentTime, 0.1), c.ctx.listener.positionY.setTargetAtTime(c._pos[1], Howler.ctx.currentTime, 0.1), c.ctx.listener.positionZ.setTargetAtTime(c._pos[2], Howler.ctx.currentTime, 0.1)) : c.ctx.listener.setPosition(c._pos[0], c._pos[1], c._pos[2]);
        else
          return c._pos;
        return c;
      }, HowlerGlobal.prototype.orientation = function(e, i, r, c, d, g) {
        var f = this;
        if (!f.ctx || !f.ctx.listener)
          return f;
        var m = f._orientation;
        if (i = typeof i != "number" ? m[1] : i, r = typeof r != "number" ? m[2] : r, c = typeof c != "number" ? m[3] : c, d = typeof d != "number" ? m[4] : d, g = typeof g != "number" ? m[5] : g, typeof e == "number")
          f._orientation = [e, i, r, c, d, g], typeof f.ctx.listener.forwardX < "u" ? (f.ctx.listener.forwardX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardY.setTargetAtTime(i, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardZ.setTargetAtTime(r, Howler.ctx.currentTime, 0.1), f.ctx.listener.upX.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), f.ctx.listener.upY.setTargetAtTime(d, Howler.ctx.currentTime, 0.1), f.ctx.listener.upZ.setTargetAtTime(g, Howler.ctx.currentTime, 0.1)) : f.ctx.listener.setOrientation(e, i, r, c, d, g);
        else
          return m;
        return f;
      }, Howl.prototype.init = /* @__PURE__ */ function(e) {
        return function(i) {
          var r = this;
          return r._orientation = i.orientation || [1, 0, 0], r._stereo = i.stereo || null, r._pos = i.pos || null, r._pannerAttr = {
            coneInnerAngle: typeof i.coneInnerAngle < "u" ? i.coneInnerAngle : 360,
            coneOuterAngle: typeof i.coneOuterAngle < "u" ? i.coneOuterAngle : 360,
            coneOuterGain: typeof i.coneOuterGain < "u" ? i.coneOuterGain : 0,
            distanceModel: typeof i.distanceModel < "u" ? i.distanceModel : "inverse",
            maxDistance: typeof i.maxDistance < "u" ? i.maxDistance : 1e4,
            panningModel: typeof i.panningModel < "u" ? i.panningModel : "HRTF",
            refDistance: typeof i.refDistance < "u" ? i.refDistance : 1,
            rolloffFactor: typeof i.rolloffFactor < "u" ? i.rolloffFactor : 1
          }, r._onstereo = i.onstereo ? [{ fn: i.onstereo }] : [], r._onpos = i.onpos ? [{ fn: i.onpos }] : [], r._onorientation = i.onorientation ? [{ fn: i.onorientation }] : [], e.call(this, i);
        };
      }(Howl.prototype.init), Howl.prototype.stereo = function(e, i) {
        var r = this;
        if (!r._webAudio)
          return r;
        if (r._state !== "loaded")
          return r._queue.push({
            event: "stereo",
            action: function() {
              r.stereo(e, i);
            }
          }), r;
        var c = typeof Howler.ctx.createStereoPanner > "u" ? "spatial" : "stereo";
        if (typeof i > "u")
          if (typeof e == "number")
            r._stereo = e, r._pos = [e, 0, 0];
          else
            return r._stereo;
        for (var d = r._getSoundIds(i), g = 0; g < d.length; g++) {
          var f = r._soundById(d[g]);
          if (f)
            if (typeof e == "number")
              f._stereo = e, f._pos = [e, 0, 0], f._node && (f._pannerAttr.panningModel = "equalpower", (!f._panner || !f._panner.pan) && t(f, c), c === "spatial" ? typeof f._panner.positionX < "u" ? (f._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), f._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), f._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : f._panner.setPosition(e, 0, 0) : f._panner.pan.setValueAtTime(e, Howler.ctx.currentTime)), r._emit("stereo", f._id);
            else
              return f._stereo;
        }
        return r;
      }, Howl.prototype.pos = function(e, i, r, c) {
        var d = this;
        if (!d._webAudio)
          return d;
        if (d._state !== "loaded")
          return d._queue.push({
            event: "pos",
            action: function() {
              d.pos(e, i, r, c);
            }
          }), d;
        if (i = typeof i != "number" ? 0 : i, r = typeof r != "number" ? -0.5 : r, typeof c > "u")
          if (typeof e == "number")
            d._pos = [e, i, r];
          else
            return d._pos;
        for (var g = d._getSoundIds(c), f = 0; f < g.length; f++) {
          var m = d._soundById(g[f]);
          if (m)
            if (typeof e == "number")
              m._pos = [e, i, r], m._node && ((!m._panner || m._panner.pan) && t(m, "spatial"), typeof m._panner.positionX < "u" ? (m._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), m._panner.positionY.setValueAtTime(i, Howler.ctx.currentTime), m._panner.positionZ.setValueAtTime(r, Howler.ctx.currentTime)) : m._panner.setPosition(e, i, r)), d._emit("pos", m._id);
            else
              return m._pos;
        }
        return d;
      }, Howl.prototype.orientation = function(e, i, r, c) {
        var d = this;
        if (!d._webAudio)
          return d;
        if (d._state !== "loaded")
          return d._queue.push({
            event: "orientation",
            action: function() {
              d.orientation(e, i, r, c);
            }
          }), d;
        if (i = typeof i != "number" ? d._orientation[1] : i, r = typeof r != "number" ? d._orientation[2] : r, typeof c > "u")
          if (typeof e == "number")
            d._orientation = [e, i, r];
          else
            return d._orientation;
        for (var g = d._getSoundIds(c), f = 0; f < g.length; f++) {
          var m = d._soundById(g[f]);
          if (m)
            if (typeof e == "number")
              m._orientation = [e, i, r], m._node && (m._panner || (m._pos || (m._pos = d._pos || [0, 0, -0.5]), t(m, "spatial")), typeof m._panner.orientationX < "u" ? (m._panner.orientationX.setValueAtTime(e, Howler.ctx.currentTime), m._panner.orientationY.setValueAtTime(i, Howler.ctx.currentTime), m._panner.orientationZ.setValueAtTime(r, Howler.ctx.currentTime)) : m._panner.setOrientation(e, i, r)), d._emit("orientation", m._id);
            else
              return m._orientation;
        }
        return d;
      }, Howl.prototype.pannerAttr = function() {
        var e = this, i = arguments, r, c, d;
        if (!e._webAudio)
          return e;
        if (i.length === 0)
          return e._pannerAttr;
        if (i.length === 1)
          if (typeof i[0] == "object")
            r = i[0], typeof c > "u" && (r.pannerAttr || (r.pannerAttr = {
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
            return d = e._soundById(parseInt(i[0], 10)), d ? d._pannerAttr : e._pannerAttr;
        else i.length === 2 && (r = i[0], c = parseInt(i[1], 10));
        for (var g = e._getSoundIds(c), f = 0; f < g.length; f++)
          if (d = e._soundById(g[f]), d) {
            var m = d._pannerAttr;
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
            var b = d._panner;
            b || (d._pos || (d._pos = e._pos || [0, 0, -0.5]), t(d, "spatial"), b = d._panner), b.coneInnerAngle = m.coneInnerAngle, b.coneOuterAngle = m.coneOuterAngle, b.coneOuterGain = m.coneOuterGain, b.distanceModel = m.distanceModel, b.maxDistance = m.maxDistance, b.refDistance = m.refDistance, b.rolloffFactor = m.rolloffFactor, b.panningModel = m.panningModel;
          }
        return e;
      }, Sound.prototype.init = /* @__PURE__ */ function(e) {
        return function() {
          var i = this, r = i._parent;
          i._orientation = r._orientation, i._stereo = r._stereo, i._pos = r._pos, i._pannerAttr = r._pannerAttr, e.call(this), i._stereo ? r.stereo(i._stereo) : i._pos && r.pos(i._pos[0], i._pos[1], i._pos[2], i._id);
        };
      }(Sound.prototype.init), Sound.prototype.reset = /* @__PURE__ */ function(e) {
        return function() {
          var i = this, r = i._parent;
          return i._orientation = r._orientation, i._stereo = r._stereo, i._pos = r._pos, i._pannerAttr = r._pannerAttr, i._stereo ? r.stereo(i._stereo) : i._pos ? r.pos(i._pos[0], i._pos[1], i._pos[2], i._id) : i._panner && (i._panner.disconnect(0), i._panner = void 0, r._refreshBuffer(i)), e.call(this);
        };
      }(Sound.prototype.reset);
      var t = function(e, i) {
        i = i || "spatial", i === "spatial" ? (e._panner = Howler.ctx.createPanner(), e._panner.coneInnerAngle = e._pannerAttr.coneInnerAngle, e._panner.coneOuterAngle = e._pannerAttr.coneOuterAngle, e._panner.coneOuterGain = e._pannerAttr.coneOuterGain, e._panner.distanceModel = e._pannerAttr.distanceModel, e._panner.maxDistance = e._pannerAttr.maxDistance, e._panner.refDistance = e._pannerAttr.refDistance, e._panner.rolloffFactor = e._pannerAttr.rolloffFactor, e._panner.panningModel = e._pannerAttr.panningModel, typeof e._panner.positionX < "u" ? (e._panner.positionX.setValueAtTime(e._pos[0], Howler.ctx.currentTime), e._panner.positionY.setValueAtTime(e._pos[1], Howler.ctx.currentTime), e._panner.positionZ.setValueAtTime(e._pos[2], Howler.ctx.currentTime)) : e._panner.setPosition(e._pos[0], e._pos[1], e._pos[2]), typeof e._panner.orientationX < "u" ? (e._panner.orientationX.setValueAtTime(e._orientation[0], Howler.ctx.currentTime), e._panner.orientationY.setValueAtTime(e._orientation[1], Howler.ctx.currentTime), e._panner.orientationZ.setValueAtTime(e._orientation[2], Howler.ctx.currentTime)) : e._panner.setOrientation(e._orientation[0], e._orientation[1], e._orientation[2])) : (e._panner = Howler.ctx.createStereoPanner(), e._panner.pan.setValueAtTime(e._stereo, Howler.ctx.currentTime)), e._panner.connect(e._node), e._paused || e._parent.pause(e._id, !0).play(e._id, !0);
      };
    })();
  }(Ne)), Ne;
}
var $e = ni();
const vt = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
function ii(s) {
  const t = [];
  for (const e of s.split(/\r?\n/)) {
    const i = [...e.matchAll(vt)], r = e.replace(vt, "").trim();
    if (!(!r || i.length === 0))
      for (const c of i) {
        const d = Number(c[1]), g = Number(c[2]), f = c[3] ?? "0", m = Number(f) / 10 ** f.length;
        t.push({ time: d * 60 + g + m, text: r });
      }
  }
  return t.sort((e, i) => e.time - i.time);
}
function oi(s, t) {
  let e = -1;
  for (let i = 0; i < s.length && !((s[i]?.time ?? Number.POSITIVE_INFINITY) > t); i += 1)
    e = i;
  return e;
}
class ri {
  constructor(t) {
    this.config = t, this.state = Cn(t.initialVolume, t.order), $e.Howler.volume(this.state.volume), this.root.id = "ff-music-player", this.root.className = "ff-music-player", this.root.dataset.i18nAttr = "aria-label:music.title", this.root.innerHTML = `
      <button class="ff-music-cover" type="button" data-action="expand" data-i18n-attr="aria-label:music.togglePlaylist">
        <img data-i18n-attr="alt:music.coverAlt" src="/blog/media/takina/avatar.png">
      </button>
      <div class="ff-music-main">
        <div class="ff-music-meta"><strong data-i18n="music.title"></strong><span data-i18n="music.hint"></span></div>
        <div class="ff-music-lyric" aria-live="polite" data-i18n="music.ready"></div>
        <input class="ff-music-progress" type="range" min="0" max="1000" value="0" data-i18n-attr="aria-label:music.progress">
        <div class="ff-music-controls">
          <button type="button" data-action="previous" data-i18n-attr="aria-label:music.previous">${E.skipBack}</button>
          <button type="button" data-action="toggle">${E.play}</button>
          <button type="button" data-action="next" data-i18n-attr="aria-label:music.next">${E.skipForward}</button>
          <button type="button" data-action="order" data-i18n-attr="aria-label:music.order.toggle">${E.repeat}</button>
          <input class="ff-music-volume" type="range" min="0" max="100" data-i18n-attr="aria-label:music.volume">
        </div>
      </div>
      <div class="ff-music-list" data-i18n-attr="aria-label:music.playlist"></div>`, this.renderLocale(), this.unsubscribeLocale = ae(() => this.renderLocale()), document.body.append(this.root), this.alignToSidebar(), window.addEventListener("resize", this.onResize), this.bind(), this.loadPlaylist();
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
  subscribe(t) {
    return this.listeners.add(t), t(this.snapshot()), () => this.listeners.delete(t);
  }
  /** A docked player is a popover of the dock, hidden until opened. */
  setDocked(t) {
    this.docked = t, this.root.classList.toggle("is-docked", t), t || this.setOpen(!1), this.alignToSidebar();
  }
  setOpen(t) {
    this.open = t && this.docked, this.root.classList.toggle("is-open", this.open), this.emit();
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
          const i = await e.json(), r = new Set(this.tracks.map((c) => `${c.source}:${c.id}`));
          for (const c of i.tracks ?? []) {
            const d = `${c.source}:${c.id}`;
            r.has(d) || this.tracks.push(c);
          }
        }
      }
    } catch {
    }
    const t = this.tracks.findIndex((e) => e.id === this.state.trackId);
    this.currentIndex = t >= 0 ? t : 0, this.renderTrack(), this.renderList();
  }
  bind() {
    this.root.addEventListener("click", (e) => {
      const i = e.target.closest("[data-action]");
      if (!i) return;
      const r = i.dataset.action;
      r === "toggle" && this.toggle(), r === "previous" && this.previous(), r === "next" && this.next(!1), r === "order" && this.cycleOrder(), r === "expand" && this.setExpanded(!this.expanded), r === "select" && this.select(Number(i.dataset.index));
    }), this.root.querySelector(".ff-music-volume")?.addEventListener("input", (e) => {
      this.state.volume = Number(e.target.value) / 100, $e.Howler.volume(this.state.volume), this.persist();
    }), this.root.querySelector(".ff-music-progress")?.addEventListener("change", (e) => {
      const i = this.sound?.duration() ?? 0;
      i > 0 && this.sound?.seek(Number(e.target.value) / 1e3 * i);
    });
    const t = this.root.querySelector(".ff-music-volume");
    t && (t.value = String(Math.round(this.state.volume * 100))), this.installMediaSession();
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
  async loadCurrent(t) {
    const e = this.tracks[this.currentIndex];
    if (!e) return;
    this.sound?.unload();
    const i = e.source === "local" ? e.url : `${this.config.apiBase}/tracks/${encodeURIComponent(e.neteaseId)}/stream`;
    this.sound = new $e.Howl({
      src: [i],
      html5: !0,
      volume: this.state.volume,
      onplay: () => this.onPlay(),
      onpause: () => this.onPause(),
      onstop: () => this.onPause(),
      onend: () => this.next(!0),
      onloaderror: () => this.skipUnavailable(),
      onplayerror: () => this.onPause()
    }), await this.loadLyrics(e), this.renderTrack(), this.updateMediaMetadata(e), t && this.sound.play();
  }
  async loadLyrics(t) {
    const e = t.source === "local" ? t.lyric : `${this.config.apiBase}/tracks/${t.neteaseId}/lyric`;
    if (!e) {
      this.lyrics = [];
      return;
    }
    try {
      const i = await fetch(e, { signal: AbortSignal.timeout(5e3) }), r = i.headers.get("content-type")?.includes("json") ? (await i.json()).lyric ?? "" : await i.text();
      this.lyrics = ii(r);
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
    const t = Number(this.sound?.seek() ?? 0), e = this.sound?.duration() ?? 0, i = this.root.querySelector(".ff-music-progress");
    i && e > 0 && (i.value = String(Math.round(t / e * 1e3))), this.renderLyric(t), this.sound?.playing() && (this.frame = requestAnimationFrame(this.tick));
  };
  previous() {
    this.currentIndex = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length, this.loadCurrent(!0);
  }
  next(t) {
    if (!this.tracks.length) return;
    if (t && this.state.order === "single") return void this.loadCurrent(!0);
    const e = si(this.currentIndex, this.tracks.length, this.state.order, t);
    if (e === -1) return this.onPause();
    this.currentIndex = e, this.loadCurrent(!0);
  }
  select(t) {
    !Number.isInteger(t) || t < 0 || t >= this.tracks.length || (this.currentIndex = t, this.loadCurrent(!0));
  }
  skipUnavailable() {
    if (this.tracks.length <= 1) return this.onPause();
    this.next(!1);
  }
  cycleOrder() {
    const t = ["list", "loop", "single", "random"], e = t.indexOf(this.state.order);
    this.state.order = t[(e + 1) % t.length] ?? "loop", this.renderOrder(), this.persist();
  }
  renderTrack() {
    const t = this.tracks[this.currentIndex];
    if (!t) return;
    const e = this.root.querySelector(".ff-music-meta strong"), i = this.root.querySelector(".ff-music-meta span"), r = this.root.querySelector(".ff-music-cover img");
    e && (delete e.dataset.i18n, e.textContent = t.title), i && (delete i.dataset.i18n, i.textContent = t.artists.join(" / ")), r && (r.src = t.cover ?? "/blog/media/takina/avatar.png"), this.state.trackId = t.id, this.persist(), this.emit();
  }
  renderList() {
    const t = this.root.querySelector(".ff-music-list");
    t && (t.replaceChildren(), this.tracks.forEach((e, i) => {
      const r = document.createElement("button");
      r.type = "button", r.dataset.action = "select", r.dataset.index = String(i), r.textContent = `${e.title} · ${e.artists.join(" / ")}`, t.append(r);
    }));
  }
  setExpanded(t) {
    this.expanded = t, this.root.classList.toggle("is-expanded", t);
  }
  renderLocale() {
    se(this.root), this.renderToggle(), this.renderOrder(), this.sound && this.renderLyric(Number(this.sound.seek() ?? 0)), this.emit();
  }
  renderToggle(t = this.sound?.playing() ?? !1) {
    const e = this.root.querySelector("[data-action=toggle]");
    e && (e.innerHTML = t ? E.pause : E.play, e.setAttribute("aria-label", O(t ? "media.pause" : "media.play")));
  }
  renderOrder() {
    const t = this.root.querySelector("[data-action=order]"), e = O(`music.order.${this.state.order}`);
    if (!t) return;
    const i = {
      loop: E.repeat,
      single: E.repeatOne,
      random: E.shuffle,
      list: E.listOrdered
    };
    t.innerHTML = i[this.state.order], t.title = O("music.order.current", { mode: e });
  }
  renderLyric(t) {
    const e = this.root.querySelector(".ff-music-lyric");
    if (!e) return;
    delete e.dataset.i18n;
    const i = this.lyrics[oi(this.lyrics, t)]?.text;
    e.textContent = i ?? (this.lyrics.length ? "♪" : O("music.instrumental"));
  }
  snapshot() {
    const t = this.tracks[this.currentIndex];
    return {
      title: t?.title ?? O("music.title"),
      artists: t?.artists.join(" / ") ?? "",
      playing: this.sound?.playing() ?? !1,
      open: this.open
    };
  }
  emit() {
    const t = this.snapshot();
    this.listeners.forEach((e) => e(t));
  }
  persist() {
    Bn({ ...this.state, seek: Number(this.sound?.seek() ?? 0) });
  }
  installMediaSession() {
    "mediaSession" in navigator && (navigator.mediaSession.setActionHandler("play", () => this.toggle()), navigator.mediaSession.setActionHandler("pause", () => this.toggle()), navigator.mediaSession.setActionHandler("previoustrack", () => this.previous()), navigator.mediaSession.setActionHandler("nexttrack", () => this.next(!1)));
  }
  updateMediaMetadata(t) {
    "mediaSession" in navigator && (navigator.mediaSession.metadata = new MediaMetadata({
      title: t.title,
      artist: t.artists.join(" / "),
      album: t.source === "netease" ? t.album : "Takina Ying",
      artwork: t.cover ? [{ src: t.cover }] : void 0
    }));
  }
}
function si(s, t, e, i, r = Math.random) {
  return t <= 0 ? -1 : e === "single" && i ? s : e === "random" ? Math.floor(r() * t) : s + 1 < t ? s + 1 : e === "list" && i ? -1 : 0;
}
const ai = "(max-width: 768px)";
function bt(s) {
  const t = s.replace(/\/index\.html$/i, "/");
  return t.endsWith("/") ? t : `${t}/`;
}
class ci {
  constructor(t, e) {
    this.handlers = e, this.basePrefix = t.replace(/\/$/, "");
    const i = `${this.basePrefix}/feed.xml`;
    this.langBtn.type = "button", this.langBtn.className = "ff-nav-btn ff-nav-lang", this.langBtn.dataset.navAction = "lang", this.langBtn.innerHTML = E.languages, this.langBtn.addEventListener("click", this.onLangClick), this.root.className = "ff-nav-actions", this.root.innerHTML = `
      <a class="ff-nav-btn ff-nav-rss" href="${i}">${E.rss}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${E.bookOpen}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false">${E.moonStar}</button>
      <span class="ff-nav-divider" aria-hidden="true"></span>
    `, this.root.addEventListener("click", this.onRootClick), this.menuBtn.type = "button", this.menuBtn.className = "ff-nav-btn ff-nav-mobile-menu", this.menuBtn.dataset.navAction = "mobile-menu", this.menuBtn.setAttribute("aria-expanded", "false"), this.menuBtn.setAttribute("aria-controls", "ff-mobile-dropdown"), this.menuBtn.innerHTML = E.menu, this.menuBtn.addEventListener("click", this.onMenuToggle), this.dropdown.id = "ff-mobile-dropdown", this.dropdown.className = "ff-mobile-dropdown", this.dropdown.hidden = !0, this.dropdown.innerHTML = `
      <nav class="ff-mobile-dd-nav">
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/" data-dd-nav="home"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/archives/" data-dd-nav="articles"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/projects/" data-dd-nav="projects"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/links/" data-dd-nav="community"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/about/" data-dd-nav="profile"></a>
      </nav>
      <div class="ff-mobile-dd-tools">
        <button type="button" class="ff-mobile-dd-item" data-dd-action="minimal" aria-pressed="false">${E.bookOpen}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="search">${E.search}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="random">${E.compass}<span class="ff-mobile-dd-label"></span></button>
        <a class="ff-mobile-dd-item" href="${i}" data-dd-action="rss">${E.rss}<span class="ff-mobile-dd-label"></span></a>
        <button type="button" class="ff-mobile-dd-item ff-mobile-dd-wide" data-dd-action="top">${E.arrowUp}<span class="ff-mobile-dd-label"></span></button>
      </div>
    `, this.dropdown.addEventListener("click", this.onDropdownClick), this.unsubscribeLocale = ae(() => this.syncLabels()), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.mobileQuery.addEventListener("change", this.onViewportChange), document.addEventListener("click", this.onDocumentClick), document.addEventListener("keydown", this.onKeyDown), this.refresh();
  }
  root = document.createElement("div");
  langBtn = document.createElement("button");
  menuBtn = document.createElement("button");
  dropdown = document.createElement("div");
  mobileQuery = window.matchMedia(ai);
  unsubscribeLocale;
  themeObserver;
  minimal = !1;
  menuOpen = !1;
  basePrefix;
  refresh() {
    const t = document.getElementById("nav"), e = document.getElementById("nav-right");
    !t || !e || (this.root.parentElement !== e && e.prepend(this.root), this.menuBtn.parentElement !== e && e.append(this.menuBtn), this.dropdown.parentElement !== t && t.append(this.dropdown), this.placeLangButton(), this.closeDropdown(), this.syncActiveRoute(), this.syncLabels());
  }
  syncMinimal(t) {
    this.minimal = t;
    const e = O(t ? "nav.minimalOff" : "nav.minimalOn"), i = this.root.querySelector('[data-nav-action="minimal"]');
    i && (i.setAttribute("aria-pressed", String(t)), i.classList.toggle("is-active", t), i.setAttribute("aria-label", e), i.title = e);
    const r = this.dropdown.querySelector('[data-dd-action="minimal"]');
    r && (r.setAttribute("aria-pressed", String(t)), r.classList.toggle("is-active", t), r.setAttribute("aria-label", e));
  }
  destroy() {
    this.unsubscribeLocale(), this.themeObserver.disconnect(), this.mobileQuery.removeEventListener("change", this.onViewportChange), document.removeEventListener("click", this.onDocumentClick), document.removeEventListener("keydown", this.onKeyDown), this.langBtn.remove(), this.menuBtn.remove(), this.dropdown.remove(), this.root.remove();
  }
  placeLangButton() {
    const t = document.getElementById("nav-left");
    this.mobileQuery.matches && t ? this.langBtn.parentElement !== t && t.prepend(this.langBtn) : this.langBtn.parentElement !== this.root && this.root.prepend(this.langBtn);
  }
  syncActiveRoute() {
    const t = bt(window.location.pathname);
    this.dropdown.querySelectorAll(".ff-mobile-dd-link").forEach((e) => {
      const i = bt(new URL(e.href, window.location.origin).pathname), c = e.dataset.ddNav === "home" ? t === i : t.startsWith(i);
      e.classList.toggle("is-active", c), c ? e.setAttribute("aria-current", "page") : e.removeAttribute("aria-current");
    });
  }
  syncLabels() {
    const t = O("nav.switchLang");
    this.langBtn.setAttribute("aria-label", t), this.langBtn.title = t, this.dropdown.querySelector(".ff-mobile-dd-nav")?.setAttribute("aria-label", O("footer.navigation"));
    const e = this.root.querySelector(".ff-nav-rss");
    if (e) {
      const c = O("nav.rss");
      e.setAttribute("aria-label", c), e.title = c;
    }
    const i = [
      ["home", "nav.home"],
      ["articles", "nav.articles"],
      ["projects", "nav.projects"],
      ["community", "nav.community"],
      ["profile", "nav.profile"]
    ];
    for (const [c, d] of i) {
      const g = this.dropdown.querySelector(`[data-dd-nav="${c}"]`);
      g && (g.textContent = O(d));
    }
    const r = [
      ["minimal", "nav.minimalShort"],
      ["search", "nav.searchShort"],
      ["random", "nav.randomShort"],
      ["rss", "nav.rssShort"],
      ["top", "nav.backToTop"]
    ];
    for (const [c, d] of r) {
      const g = this.dropdown.querySelector(`[data-dd-action="${c}"] .ff-mobile-dd-label`);
      g && (g.textContent = O(d));
    }
    this.syncMenuState(), this.syncMinimal(this.minimal), this.syncTheme();
  }
  syncTheme() {
    const t = document.documentElement.getAttribute("data-theme") === "dark", e = this.root.querySelector('[data-nav-action="theme"]');
    if (!e) return;
    e.innerHTML = t ? E.sunMedium : E.moonStar, e.setAttribute("aria-pressed", String(t));
    const i = O(t ? "dock.theme.toLight" : "dock.theme.toDark");
    e.setAttribute("aria-label", i), e.title = i;
  }
  syncMenuState() {
    this.menuBtn.innerHTML = this.menuOpen ? E.close : E.menu, this.menuBtn.classList.toggle("is-active", this.menuOpen), this.menuBtn.setAttribute("aria-expanded", String(this.menuOpen));
    const t = O(this.menuOpen ? "nav.menuClose" : "nav.menuOpen");
    this.menuBtn.setAttribute("aria-label", t), this.menuBtn.title = t, this.dropdown.hidden = !this.menuOpen;
  }
  closeDropdown() {
    this.menuOpen && (this.menuOpen = !1, this.syncMenuState());
  }
  onViewportChange = () => {
    this.placeLangButton(), this.mobileQuery.matches || this.closeDropdown();
  };
  onLangClick = () => {
    const t = re().toLowerCase().startsWith("zh") ? "en" : "zh-CN";
    Pe(t);
  };
  onMenuToggle = (t) => {
    t.stopPropagation(), this.menuOpen = !this.menuOpen, this.menuOpen && this.syncActiveRoute(), this.syncMenuState();
  };
  onRootClick = (t) => {
    const e = t.target?.closest("button[data-nav-action]");
    if (!e) return;
    const i = e.dataset.navAction;
    if (i === "minimal") {
      this.handlers.toggleMinimal();
      return;
    }
    if (i === "theme") {
      const r = window.Solitude;
      if (r?.switchDarkMode) r.switchDarkMode();
      else {
        const c = document.documentElement;
        c.setAttribute("data-theme", c.getAttribute("data-theme") === "dark" ? "light" : "dark");
      }
    }
  };
  onDropdownClick = (t) => {
    if (t.target?.closest("a")) {
      this.closeDropdown();
      return;
    }
    const i = t.target?.closest("button[data-dd-action]");
    if (!i) return;
    const r = i.dataset.ddAction;
    if (r === "minimal") {
      this.handlers.toggleMinimal(), this.closeDropdown();
      return;
    }
    if (r === "search") {
      this.closeDropdown(), document.querySelector("#search-button a.search")?.click();
      return;
    }
    if (r === "random") {
      this.closeDropdown(), document.querySelector("#randomPost_button a")?.click();
      return;
    }
    if (r === "top") {
      this.closeDropdown();
      const c = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: c ? "auto" : "smooth" });
    }
  };
  onDocumentClick = (t) => {
    if (!this.menuOpen) return;
    const e = t.target;
    e && (this.dropdown.contains(e) || this.menuBtn.contains(e) || this.closeDropdown());
  };
  onKeyDown = (t) => {
    t.key === "Escape" && this.menuOpen && (this.closeDropdown(), this.menuBtn.focus());
  };
}
class li {
  unsubscribeLocale;
  constructor() {
    document.addEventListener("click", this.onClick), this.unsubscribeLocale = ae((t) => {
      this.sync(this.normalizeLang(t));
    }), this.refresh();
  }
  refresh() {
    const e = this.langFromHash() ?? this.normalizeLang(re());
    this.sync(e);
  }
  destroy() {
    document.removeEventListener("click", this.onClick), this.unsubscribeLocale();
  }
  onClick = (t) => {
    const e = t.target?.closest("[data-switch-lang]");
    if (!e) return;
    const i = e.dataset.switchLang;
    if (!i) return;
    t.preventDefault();
    const r = this.normalizeLang(i);
    this.sync(r), history.replaceState && history.replaceState(null, "", `#${r}`), Pe(r);
  };
  langFromHash() {
    const t = window.location.hash.replace(/^#/, "").trim();
    if (!t) return;
    const e = this.normalizeLang(t);
    return document.querySelector(`[data-post-lang="${e}"]`) ? e : void 0;
  }
  normalizeLang(t) {
    return t.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
  sync(t) {
    const e = [...document.querySelectorAll("[data-post-lang]")];
    if (e.length === 0) return;
    const r = new Set(e.map((c) => c.dataset.postLang)).has(t) ? t : e[0]?.dataset.postLang ?? "en";
    for (const c of e) {
      const d = c.dataset.postLang === r;
      c.hidden = !d;
    }
    document.querySelectorAll("[data-switch-lang]").forEach((c) => {
      const d = this.normalizeLang(c.dataset.switchLang ?? "") === r;
      c.classList.toggle("is-active", d), c.setAttribute("aria-current", d ? "true" : "false");
    }), this.syncToc();
  }
  /** Hide TOC items pointing to headings inside hidden bilingual sections. */
  syncToc() {
    const t = document.querySelector("#card-toc, #toc-content");
    if (t)
      for (const e of t.querySelectorAll("li.toc-item")) {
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
class di {
  constructor(t, e) {
    this.settings = t, this.onChange = e, this.root.className = "ff-settings", this.root.innerHTML = `
      <button class="ff-settings-trigger" type="button" data-i18n-attr="aria-label:settings.trigger" aria-expanded="false">${E.slidersHorizontal}</button>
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
      </div>`, se(this.root), this.renderLocales(), document.body.append(this.root), this.sync(), this.bind(), this.disposers.push(
      ae(() => {
        se(this.root), this.renderLocales();
      }),
      Rn(() => this.renderLocales())
    );
  }
  root = document.createElement("aside");
  disposers = [];
  destroy() {
    this.disposers.forEach((t) => t()), this.root.remove();
  }
  /** External controls (the dock) change settings through the same commit path. */
  patch(t) {
    this.settings = { ...this.settings, ...t }, this.commit();
  }
  setVideoFallback() {
    this.settings = { ...this.settings, backgroundMode: "wallpaper" }, this.commit();
  }
  bind() {
    const t = this.root.querySelector(".ff-settings-trigger"), e = this.root.querySelector(".ff-settings-panel");
    t?.addEventListener("click", () => {
      e && (e.hidden = !e.hidden, t.setAttribute("aria-expanded", String(!e.hidden)));
    }), this.root.querySelectorAll("[data-setting]").forEach((r) => {
      r.addEventListener("input", () => {
        const c = r.dataset.setting;
        c === "overlayOpacity" ? this.settings.overlayOpacity = Number(r.value) / 100 : c === "minimal" ? this.settings.minimal = r.checked : c === "video" ? this.settings.video = r.checked : c === "carousel" ? this.settings.carousel = r.checked : c === "effects" ? this.settings.effects = r.checked : c === "live2d" && (this.settings.live2d = r.checked), this.commit();
      });
    });
    const i = this.root.querySelector("[data-locale]");
    i?.addEventListener("change", () => {
      Pe(i.value).then((r) => {
        r || (i.value = re());
      });
    }), this.root.querySelectorAll("[data-mode]").forEach((r) => {
      r.addEventListener("click", () => {
        this.settings.backgroundMode = r.dataset.mode === "video" ? "video" : "wallpaper", this.commit();
      });
    });
  }
  /** One option per registered locale; the row stays hidden until there is a choice. */
  renderLocales() {
    const t = this.root.querySelector(".ff-settings-locale"), e = t?.querySelector("select");
    if (!t || !e) return;
    const i = Bt();
    t.hidden = i.length < 2, e.replaceChildren(...i.map(({ code: r, label: c }) => {
      const d = document.createElement("option");
      return d.value = r, d.lang = r, d.textContent = c === r ? r : `${c} (${r})`, d;
    })), e.value = re();
  }
  commit() {
    Pn(this.settings), this.sync(), this.onChange({ ...this.settings });
  }
  sync() {
    const t = this.root.querySelector('[data-setting="minimal"]');
    t && (t.checked = !!this.settings.minimal);
    for (const i of ["video", "carousel", "effects", "live2d"]) {
      const r = this.root.querySelector(`[data-setting=${i}]`);
      r && (r.checked = this.settings[i]);
    }
    const e = this.root.querySelector("[data-setting=overlayOpacity]");
    e && (e.value = String(Math.round(this.settings.overlayOpacity * 100))), this.root.querySelectorAll("[data-mode]").forEach((i) => {
      i.classList.toggle("is-active", i.dataset.mode === this.settings.backgroundMode);
    });
  }
}
const ui = ["title", "heotip", "alt"], fi = [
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
], hi = ["time.justNow", "time.minutesAgo", "time.hoursAgo", "time.daysAgo", "time.monthsAgo"], pi = [
  {
    selector: "#nav .menus_items a.site-page, #sidebar-menus .menus_items a.site-page",
    label: ":scope > span",
    keys: fi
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
  { selector: "#aside-content .webinfo-item time, #recent-posts .post-meta-date time", keys: hi },
  { selector: "#recent-posts .recent-post-info-top-tips > span.original", keys: ["post.new"] },
  { selector: "#recent-posts .recent-post-info-top-tips > .unvisited-post", keys: ["post.unread"] },
  { selector: "#st-footer .footer-title", keys: ["footer.navigation", "footer.resources"] },
  { selector: "#st-footer .footer-item", keys: ["footer.archives", "footer.projects", "footer.tags", "footer.about", "footer.credits"] },
  { selector: "#footer_mini_logo, #footer_mini_logo img", attributesOnly: !0, keys: ["nav.backToTop"] },
  { selector: "#footer-bar .copyright", keys: ["footer.copyright"] },
  { selector: "#footer-bar .beian-group > .footer-bar-link", keys: ["footer.framework", "footer.theme"] }
], Le = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new Map();
function Ee(s) {
  return s.replace(/\s+/g, " ").trim();
}
function mi(s) {
  let t = yt.get(s);
  if (!t) {
    const e = [], i = Ee(me[s]).split(/(\{\w+\})/).map((r) => {
      const c = /^\{(\w+)\}$/.exec(r)?.[1];
      return c ? (e.push(c), "(.+?)") : r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("");
    t = { regex: new RegExp(`^${i}$`), names: e }, yt.set(s, t);
  }
  return t;
}
function gi(s, t) {
  const e = Ee(s);
  if (e)
    for (const i of t) {
      const { regex: r, names: c } = mi(i), d = r.exec(e);
      if (d)
        return c.length ? { key: i, params: Object.fromEntries(c.map((g, f) => [g, d[f + 1]])) } : { key: i };
    }
}
function vi(s, t) {
  if (!t.attributesOnly) {
    if (t.label) {
      const e = s.querySelector(t.label);
      if (e) return e;
    }
    return s.children.length ? [...s.childNodes].find((e) => e.nodeType === Node.TEXT_NODE && !!e.textContent?.trim()) : s;
  }
}
function bi(s, t, e) {
  return t !== "text" ? s.getAttribute(t) : e?.textContent ?? null;
}
function yi(s, t, e, i) {
  t !== "text" ? s.setAttribute(t, e) : i && (i.textContent = e);
}
function _i(s) {
  return `data-theme-i18n-${s}`;
}
function wi(s, t, e) {
  return re() !== "en" || String(e?.count ?? "") !== "1" ? t : s === "time.minutesAgo" ? t.replace(/\bminutes\b/, "minute") : s === "time.hoursAgo" ? t.replace(/\bhours\b/, "hour") : s === "time.daysAgo" || s === "aside.daysUnit" ? t.replace(/\bdays\b/, "day") : s === "time.monthsAgo" ? t.replace(/\bmonths\b/, "month") : t;
}
function _t(s, t, e, i) {
  const r = bi(s, t, i);
  if (r === null) return;
  const c = Ee(r), d = Le.get(s)?.get(t), g = _i(t);
  let f = s.getAttribute(g), m = ki(s.getAttribute(`${g}-params`));
  if (!f || d !== c) {
    const o = gi(c, e);
    if (o)
      f = o.key, m = o.params, s.setAttribute(g, f), m ? s.setAttribute(`${g}-params`, JSON.stringify(m)) : s.removeAttribute(`${g}-params`);
    else if (d !== void 0 || !f || !(f in me)) {
      s.removeAttribute(g), s.removeAttribute(`${g}-params`), Le.get(s)?.delete(t);
      return;
    }
  }
  const b = wi(f, O(f, m), m);
  r !== b && yi(s, t, b, i);
  let n = Le.get(s);
  n || Le.set(s, n = /* @__PURE__ */ new Map()), n.set(t, Ee(b));
}
function ki(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
function wt(s = document) {
  for (const t of pi)
    for (const e of s.querySelectorAll(t.selector)) {
      const i = vi(e, t);
      i && _t(e, "text", t.keys, i);
      for (const r of ui) _t(e, r, t.keys);
    }
}
const Si = "#sayhi, #runtimeshow, .webinfo-item time, .post-meta-date time";
class Ai {
  observer = new MutationObserver(() => this.schedule());
  scheduled = !1;
  refresh() {
    wt(), document.querySelectorAll(".ff-pages-comments, .ff-post-reading-meta, .ff-archive-heading").forEach(se), document.querySelectorAll("#card-toc .item-headline > span").forEach((t) => {
      t.textContent = O("post.toc");
    }), this.observer.disconnect();
    for (const t of document.querySelectorAll(Si))
      this.observer.observe(t, { childList: !0, characterData: !0, subtree: !0 });
  }
  destroy() {
    this.observer.disconnect();
  }
  schedule() {
    this.scheduled || (this.scheduled = !0, queueMicrotask(() => {
      this.scheduled = !1, wt();
    }));
  }
}
function Ti(s) {
  if (!s || typeof s != "object") return;
  const t = s, e = (c) => {
    if (typeof c != "number" && !(typeof c == "string" && /^\d+$/.test(c))) return;
    const d = Number(c);
    return Number.isSafeInteger(d) && d >= 0 ? d : void 0;
  }, i = e(t.busuanzi_today_pv), r = e(t.busuanzi_site_pv);
  if (!(i === void 0 || r === void 0 || r < i))
    return { today: i, total: r };
}
class xi {
  page;
  counts;
  status = "loading";
  request;
  unsubscribe = ae(() => this.render());
  refresh() {
    if (!document.querySelector("[data-visit-stats]")) return;
    const t = location.origin + location.pathname;
    if (this.page === t) {
      this.render();
      return;
    }
    this.page = t, this.request?.abort(), this.counts = void 0;
    const e = location.hostname;
    if (e === "localhost" || e.endsWith(".localhost") || !e.includes(".") || e.includes(":") || /^(\d{1,3}\.){3}\d{1,3}$/.test(e)) {
      this.status = "local", this.render();
      return;
    }
    this.status = "loading", this.render();
    const i = new AbortController();
    this.request = i;
    const r = window.setTimeout(() => i.abort(), 6e3);
    let c = "";
    try {
      document.referrer && (c = new URL(document.referrer).origin);
    } catch {
    }
    fetch("https://cdn.busuanzi.cc/api.php", {
      method: "POST",
      body: JSON.stringify({ url: t, referrer: c }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal: i.signal
    }).then(async (d) => {
      if (!d.ok) throw new Error("Visit counts unavailable");
      const g = Ti(await d.json());
      if (!g) throw new Error("Invalid visit counts");
      this.request === i && (this.counts = g, this.status = "ready");
    }).catch(() => {
      this.request === i && (this.counts = void 0, this.status = "unavailable");
    }).finally(() => {
      window.clearTimeout(r), this.request === i && this.render();
    });
  }
  render() {
    const t = document.querySelector("[data-visit-stats]");
    if (t) {
      se(t), t.dataset.status = this.status, t.title = O(`visits.${this.status}`), t.setAttribute("aria-busy", String(this.status === "loading"));
      for (const e of ["today", "total"]) {
        const i = t.querySelector(`[data-visit-${e}]`);
        i && (i.textContent = this.counts ? new Intl.NumberFormat(re()).format(this.counts[e]) : "—");
      }
    }
  }
  destroy() {
    this.unsubscribe(), this.request?.abort(), this.request = void 0;
  }
}
class Mi {
  constructor(t) {
    this.config = t, this.ensureHomeHero(), this.isMobile = matchMedia(`(max-width: ${t.mobile.breakpoint - 1}px)`).matches;
    const e = {
      schema: 1,
      backgroundMode: t.background.defaultMode,
      carousel: !0,
      video: t.background.video.enabled,
      overlayOpacity: t.background.overlayOpacity,
      effects: t.effects.enabled,
      live2d: t.live2d.defaultEnabled,
      minimal: !1
    };
    this.settings = On(e), this.applyMinimalState(), this.background = new Mn(
      t,
      this.effectiveBackgroundSettings(),
      () => this.settingsPanel?.setVideoFallback()
    ), t.music.enabled && (this.music = new ri(t.music)), this.settingsPanel = new di({ ...this.settings }, (i) => this.applySettings(i)), this.dock = new Kn({
      toggleBackground: () => this.toggleBackground(),
      toggleCompanion: () => this.toggleCompanion()
    }, this.music), this.dock.onMove(() => this.live2d?.followPerch()), this.navActions = new ci(t.site.homePath, {
      toggleMinimal: () => this.toggleMinimal()
    }), this.navActions.syncMinimal(!!this.settings.minimal), this.bento = new Yn(t.site.homePath, this.music, t.projects), this.themeI18n.refresh(), this.bento.refresh(), this.giscus = new ti(t.giscus), this.syncDock(), this.applyEffects(), this.applyLive2D(), this.bindLifecycle(), this.postBilingual.refresh(), this.visitStats.refresh(), this.disposers.push(ae(() => {
      Zn(), this.themeI18n.refresh(), this.bento.refreshPosts();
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
  themeI18n = new Ai();
  postBilingual = new li();
  visitStats = new xi();
  settings;
  disposers = [];
  reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  isMobile;
  refreshPage() {
    this.ensureHomeHero(), this.themeI18n.refresh(), this.bento.refresh(), this.bento.refreshPosts(), this.navActions.refresh(), this.effects?.refreshPage(), this.dock.refresh(), this.postBilingual.refresh(), this.giscus.refresh(), this.visitStats.refresh(), requestAnimationFrame(() => this.music?.alignToSidebar());
  }
  ensureHomeHero() {
    const t = document.querySelector("#home_top");
    if (!t || t.querySelector(".ff-hero-copy")) return;
    const e = document.createElement("div");
    e.className = "ff-hero-copy";
    const i = document.createElement("h1");
    i.className = "ff-hero-title", i.textContent = this.config.site.title;
    const r = document.createElement("span");
    r.className = "ff-quote-zh", r.lang = "zh-CN";
    const c = document.createElement("span");
    c.className = "ff-quote-ja", c.lang = "ja";
    const d = this.config.site.subtitle[0];
    if (!d) return;
    r.textContent = d.text, c.textContent = d.ja ?? "";
    const g = document.createElement("a");
    g.className = "ff-quote-source", g.target = "_blank", g.rel = "noopener noreferrer", e.append(i, c, r, g), ze(e, d), t.prepend(e);
  }
  destroy() {
    this.disposers.forEach((t) => t()), this.bento.destroy(), this.navActions.destroy(), this.giscus.destroy(), this.dock.destroy(), this.background.destroy(), this.music?.destroy(), this.live2dGeneration++, this.live2d?.stop(), this.effects?.stop(), this.settingsPanel.destroy(), this.themeI18n.destroy(), this.postBilingual.destroy(), this.visitStats.destroy(), delete document.documentElement.dataset.minimal, delete window.__fireflyEnhancements;
  }
  effectiveBackgroundSettings() {
    return this.settings.minimal ? { ...this.settings, backgroundMode: "wallpaper", carousel: !1, video: !1 } : this.settings;
  }
  applyMinimalState() {
    this.settings.minimal ? document.documentElement.setAttribute("data-minimal", "true") : document.documentElement.removeAttribute("data-minimal");
  }
  applySettings(t) {
    const e = t.effects !== this.settings.effects, i = t.live2d !== this.settings.live2d, r = !!t.minimal != !!this.settings.minimal;
    this.settings = t, this.applyMinimalState(), this.navActions.syncMinimal(!!this.settings.minimal), this.background.updateSettings(this.effectiveBackgroundSettings()), (e || r) && this.applyEffects(), e || i ? (this.live2d?.stop(), this.live2d = void 0, this.applyLive2D()) : r && !this.settings.minimal && !this.live2d && this.applyLive2D(), this.syncDock();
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
    Fn(), this.settingsPanel.patch({ live2d: !0, effects: !0, minimal: !1 });
  }
  applyEffects() {
    this.effects?.stop(), this.effects = void 0, !(this.settings.minimal || !this.settings.effects || this.reducedMotion || this.isMobile) && (this.effects = new ei(this.config), this.effects.start());
  }
  async applyLive2D() {
    const t = ++this.live2dGeneration;
    if (!(this.settings.minimal || !this.settings.live2d || !this.settings.effects || !this.config.live2d.enabled || this.reducedMotion || this.isMobile && !this.config.mobile.live2d))
      try {
        const { Live2DManager: e } = await import("./live2d-Bv_YRj2d.js");
        if (t !== this.live2dGeneration) return;
        this.live2d = new e(this.config.live2d, { perch: () => this.dock.anchor() }), await this.live2d.start();
      } catch (e) {
        console.warn(O("live2d.unavailable"), e);
      }
  }
  bindLifecycle() {
    const t = () => this.effects?.beforeNavigate(), e = () => this.refreshPage();
    document.addEventListener("solitude:beforeNavigate", t), document.addEventListener("solitude:afterNavigate", e), window.addEventListener("pjax:send", t), document.addEventListener("pjax:complete", e), this.disposers.push(
      () => document.removeEventListener("solitude:beforeNavigate", t),
      () => document.removeEventListener("solitude:afterNavigate", e),
      () => window.removeEventListener("pjax:send", t),
      () => document.removeEventListener("pjax:complete", e)
    );
  }
}
async function kt() {
  if (!window.__fireflyEnhancements)
    try {
      const s = await fetch("/blog/custom/config.json", {
        headers: { Accept: "application/json" },
        cache: "no-cache"
      });
      if (!s.ok) throw new Error(`Configuration request failed: ${s.status}`);
      const t = await s.json();
      await zn(t.i18n), window.__fireflyEnhancements = new Mi(t), document.documentElement.classList.add("ff-enhancements-ready");
    } catch (s) {
      console.error(O("app.initFailed"), s);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => void kt(), { once: !0 }) : kt();
export {
  Dn as C,
  Fn as c,
  re as g,
  mt as i,
  ae as o,
  O as t
};
