function Ue(s) {
  return typeof s == "number";
}
function je(s) {
  return typeof s == "string";
}
function Ie(s) {
  return typeof s == "boolean";
}
function lt(s) {
  return Object.prototype.toString.call(s) === "[object Object]";
}
function j(s) {
  return Math.abs(s);
}
function Ye(s) {
  return Math.sign(s);
}
function we(s, t) {
  return j(s - t);
}
function Wt(s, t) {
  if (s === 0 || t === 0 || j(s) <= j(t)) return 0;
  const e = we(j(s), j(t));
  return j(e / s);
}
function Ut(s) {
  return Math.round(s * 100) / 100;
}
function ke(s) {
  return xe(s).map(Number);
}
function Z(s) {
  return s[Ae(s)];
}
function Ae(s) {
  return Math.max(0, s.length - 1);
}
function Qe(s, t) {
  return t === Ae(s);
}
function dt(s, t = 0) {
  return Array.from(Array(s), (e, i) => t + i);
}
function xe(s) {
  return Object.keys(s);
}
function xt(s, t) {
  return [s, t].reduce((e, i) => (xe(i).forEach((r) => {
    const c = e[r], d = i[r], m = lt(c) && lt(d);
    e[r] = m ? xt(c, d) : d;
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
  function d(f, g) {
    return je(s) ? e[s](f) : s(t, f, g);
  }
  return {
    measure: d
  };
}
function Se() {
  let s = [];
  function t(r, c, d, m = {
    passive: !0
  }) {
    let f;
    if ("addEventListener" in r)
      r.addEventListener(c, d, m), f = () => r.removeEventListener(c, d, m);
    else {
      const g = r;
      g.addListener(d), f = () => g.removeListener(d);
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
  const r = Se(), c = 1e3 / 60;
  let d = null, m = 0, f = 0;
  function g() {
    r.add(s, "visibilitychange", () => {
      s.hidden && l();
    });
  }
  function v() {
    a(), r.clear();
  }
  function n(h) {
    if (!f) return;
    d || (d = h, e(), e());
    const u = h - d;
    for (d = h, m += u; m >= c; )
      e(), m -= c;
    const b = m / c;
    i(b), f && (f = t.requestAnimationFrame(n));
  }
  function o() {
    f || (f = t.requestAnimationFrame(n));
  }
  function a() {
    t.cancelAnimationFrame(f), d = null, m = 0, f = 0;
  }
  function l() {
    d = null, m = 0;
  }
  return {
    init: g,
    destroy: v,
    start: o,
    stop: a,
    update: e,
    render: i
  };
}
function Xt(s, t) {
  const e = t === "rtl", i = s === "y", r = i ? "y" : "x", c = i ? "x" : "y", d = !i && e ? -1 : 1, m = v(), f = n();
  function g(l) {
    const {
      height: p,
      width: h
    } = l;
    return i ? p : h;
  }
  function v() {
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
    startEdge: m,
    endEdge: f,
    measureSize: g,
    direction: o
  };
}
function pe(s = 0, t = 0) {
  const e = j(s - t);
  function i(g) {
    return g < s;
  }
  function r(g) {
    return g > t;
  }
  function c(g) {
    return i(g) || r(g);
  }
  function d(g) {
    return c(g) ? i(g) ? s : t : g;
  }
  function m(g) {
    return e ? g - e * Math.ceil((g - t) / e) : g;
  }
  return {
    length: e,
    max: t,
    min: s,
    constrain: d,
    reachedAny: c,
    reachedMax: r,
    reachedMin: i,
    removeOffset: m
  };
}
function St(s, t, e) {
  const {
    constrain: i
  } = pe(0, s), r = s + 1;
  let c = d(t);
  function d(o) {
    return e ? j((r + o) % r) : i(o);
  }
  function m() {
    return c;
  }
  function f(o) {
    return c = d(o), n;
  }
  function g(o) {
    return v().set(m() + o);
  }
  function v() {
    return St(s, m(), e);
  }
  const n = {
    get: m,
    set: f,
    add: g,
    clone: v
  };
  return n;
}
function Jt(s, t, e, i, r, c, d, m, f, g, v, n, o, a, l, p, h, u, b) {
  const {
    cross: y,
    direction: x
  } = s, E = ["INPUT", "SELECT", "TEXTAREA"], T = {
    passive: !1
  }, S = Se(), M = Se(), w = pe(50, 225).constrain(a.measure(20)), F = {
    mouse: 300,
    touch: 400
  }, C = {
    mouse: 500,
    touch: 600
  }, G = l ? 43 : 25;
  let Y = !1, _ = 0, A = 0, O = !1, B = !1, P = !1, $ = !1;
  function H(k) {
    if (!b) return;
    function D(X) {
      (Ie(b) || b(k, X)) && ge(X);
    }
    const z = t;
    S.add(z, "dragstart", (X) => X.preventDefault(), T).add(z, "touchmove", () => {
    }, T).add(z, "touchend", () => {
    }).add(z, "touchstart", D).add(z, "mousedown", D).add(z, "touchcancel", Q).add(z, "contextmenu", Q).add(z, "click", oe, !0);
  }
  function q() {
    S.clear(), M.clear();
  }
  function R() {
    const k = $ ? e : t;
    M.add(k, "touchmove", J, T).add(k, "touchend", Q).add(k, "mousemove", J, T).add(k, "mouseup", Q);
  }
  function W(k) {
    const D = k.nodeName || "";
    return E.includes(D);
  }
  function U() {
    return (l ? C : F)[$ ? "mouse" : "touch"];
  }
  function ie(k, D) {
    const z = n.add(Ye(k) * -1), X = v.byDistance(k, !l).distance;
    return l || j(k) < w ? X : h && D ? X * 0.5 : v.byIndex(z.get(), 0).distance;
  }
  function ge(k) {
    const D = Re(k, i);
    $ = D, P = l && D && !k.buttons && Y, Y = we(r.get(), d.get()) >= 2, !(D && k.button !== 0) && (W(k.target) || (O = !0, c.pointerDown(k), g.useFriction(0).useDuration(0), r.set(d), R(), _ = c.readPoint(k), A = c.readPoint(k, y), o.emit("pointerDown")));
  }
  function J(k) {
    if (!Re(k, i) && k.touches.length >= 2) return Q(k);
    const z = c.readPoint(k), X = c.readPoint(k, y), te = we(z, _), re = we(X, A);
    if (!B && !$ && (!k.cancelable || (B = te > re, !B)))
      return Q(k);
    const de = c.pointerMove(k);
    te > p && (P = !0), g.useFriction(0.3).useDuration(0.75), m.start(), r.add(x(de)), k.preventDefault();
  }
  function Q(k) {
    const z = v.byDistance(0, !1).index !== n.get(), X = c.pointerUp(k) * U(), te = ie(x(X), z), re = Wt(X, te), de = G - 10 * re, le = u + re / 50;
    B = !1, O = !1, M.clear(), g.useDuration(de).useFriction(le), f.distance(te, !l), $ = !1, o.emit("pointerUp");
  }
  function oe(k) {
    P && (k.stopPropagation(), k.preventDefault(), P = !1);
  }
  function K() {
    return O;
  }
  return {
    init: H,
    destroy: q,
    pointerDown: K
  };
}
function Kt(s, t) {
  let i, r;
  function c(n) {
    return n.timeStamp;
  }
  function d(n, o) {
    const l = `client${(o || s.scroll) === "x" ? "X" : "Y"}`;
    return (Re(n, t) ? n : n.touches[0])[l];
  }
  function m(n) {
    return i = n, r = n, d(n);
  }
  function f(n) {
    const o = d(n) - d(r), a = c(n) - c(i) > 170;
    return r = n, a && (i = n), o;
  }
  function g(n) {
    if (!i || !r) return 0;
    const o = d(r) - d(i), a = c(n) - c(i), l = c(n) - c(r) > 170, p = o / a;
    return a && !l && j(p) > 0.1 ? p : 0;
  }
  return {
    pointerDown: m,
    pointerMove: f,
    pointerUp: g,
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
  const m = [s].concat(i);
  let f, g, v = [], n = !1;
  function o(h) {
    return r.measureSize(d.measure(h));
  }
  function a(h) {
    if (!c) return;
    g = o(s), v = i.map(o);
    function u(b) {
      for (const y of b) {
        if (n) return;
        const x = y.target === s, E = i.indexOf(y.target), T = x ? g : v[E], S = o(x ? s : i[E]);
        if (j(S - T) >= 0.5) {
          h.reInit(), t.emit("resize");
          break;
        }
      }
    }
    f = new ResizeObserver((b) => {
      (Ie(c) || c(h, b)) && u(b);
    }), e.requestAnimationFrame(() => {
      m.forEach((b) => f.observe(b));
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
  let d = 0, m = 0, f = r, g = c, v = s.get(), n = 0;
  function o() {
    const T = i.get() - s.get(), S = !f;
    let M = 0;
    return S ? (d = 0, e.set(i), s.set(i), M = T) : (e.set(s), d += T / f, d *= g, v += d, s.add(d), M = v - n), m = Ye(M), n = v, E;
  }
  function a() {
    const T = i.get() - t.get();
    return j(T) < 1e-3;
  }
  function l() {
    return f;
  }
  function p() {
    return m;
  }
  function h() {
    return d;
  }
  function u() {
    return y(r);
  }
  function b() {
    return x(c);
  }
  function y(T) {
    return f = T, E;
  }
  function x(T) {
    return g = T, E;
  }
  const E = {
    direction: p,
    duration: l,
    velocity: h,
    seek: o,
    settled: a,
    useBaseFriction: b,
    useBaseDuration: u,
    useFriction: x,
    useDuration: y
  };
  return E;
}
function on(s, t, e, i, r) {
  const c = r.measure(10), d = r.measure(50), m = pe(0.1, 0.99);
  let f = !1;
  function g() {
    return !(f || !s.reachedAny(e.get()) || !s.reachedAny(t.get()));
  }
  function v(a) {
    if (!g()) return;
    const l = s.reachedMin(t.get()) ? "min" : "max", p = j(s[l] - t.get()), h = e.get() - t.get(), u = m.constrain(p / d);
    e.subtract(h * u), !a && j(h) < c && (e.set(s.constrain(e.get())), i.useDuration(25).useBaseFriction());
  }
  function n(a) {
    f = !a;
  }
  return {
    shouldConstrain: g,
    constrain: v,
    toggleActive: n
  };
}
function rn(s, t, e, i, r) {
  const c = pe(-t + s, 0), d = n(), m = v(), f = o();
  function g(l, p) {
    return we(l, p) <= 1;
  }
  function v() {
    const l = d[0], p = Z(d), h = d.lastIndexOf(l), u = d.indexOf(p) + 1;
    return pe(h, u);
  }
  function n() {
    return e.map((l, p) => {
      const {
        min: h,
        max: u
      } = c, b = c.constrain(l), y = !p, x = Qe(e, p);
      return y ? u : x || g(h, b) ? h : g(u, b) ? u : b;
    }).map((l) => parseFloat(l.toFixed(3)));
  }
  function o() {
    if (t <= s + r) return [c.max];
    if (i === "keepSnaps") return d;
    const {
      min: l,
      max: p
    } = m;
    return d.slice(l, p);
  }
  return {
    snapsContained: f,
    scrollContainLimit: m
  };
}
function sn(s, t, e) {
  const i = t[0], r = e ? i - s : Z(t);
  return {
    limit: pe(r, i)
  };
}
function an(s, t, e, i) {
  const c = t.min + 0.1, d = t.max + 0.1, {
    reachedMin: m,
    reachedMax: f
  } = pe(c, d);
  function g(o) {
    return o === 1 ? f(e.get()) : o === -1 ? m(e.get()) : !1;
  }
  function v(o) {
    if (!g(o)) return;
    const a = s * (o * -1);
    i.forEach((l) => l.add(a));
  }
  return {
    loop: v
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
    groupSlides: m
  } = r, f = n().map(t.measure), g = o(), v = a();
  function n() {
    return m(i).map((p) => Z(p)[d] - p[0][c]).map(j);
  }
  function o() {
    return i.map((p) => e[c] - p[c]).map((p) => -j(p));
  }
  function a() {
    return m(g).map((p) => p[0]).map((p, h) => p + f[h]);
  }
  return {
    snaps: g,
    snapsAligned: v
  };
}
function dn(s, t, e, i, r, c) {
  const {
    groupSlides: d
  } = r, {
    min: m,
    max: f
  } = i, g = v();
  function v() {
    const o = d(c), a = !s || t === "keepSnaps";
    return e.length === 1 ? [c] : a ? o : o.slice(m, f).map((l, p, h) => {
      const u = !p, b = Qe(h, p);
      if (u) {
        const y = Z(h[0]) + 1;
        return dt(y);
      }
      if (b) {
        const y = Ae(c) - Z(h)[0] + 1;
        return dt(y, Z(h)[0]);
      }
      return l;
    });
  }
  return {
    slideRegistry: g
  };
}
function un(s, t, e, i, r) {
  const {
    reachedAny: c,
    removeOffset: d,
    constrain: m
  } = i;
  function f(l) {
    return l.concat().sort((p, h) => j(p) - j(h))[0];
  }
  function g(l) {
    const p = s ? d(l) : m(l), h = t.map((b, y) => ({
      diff: v(b - p, 0),
      index: y
    })).sort((b, y) => j(b.diff) - j(y.diff)), {
      index: u
    } = h[0];
    return {
      index: u,
      distance: p
    };
  }
  function v(l, p) {
    const h = [l, l + e, l - e];
    if (!s) return l;
    if (!p) return f(h);
    const u = h.filter((b) => Ye(b) === p);
    return u.length ? f(u) : Z(h) - e;
  }
  function n(l, p) {
    const h = t[l] - r.get(), u = v(h, p);
    return {
      index: l,
      distance: u
    };
  }
  function o(l, p) {
    const h = r.get() + l, {
      index: u,
      distance: b
    } = g(h), y = !s && c(h);
    if (!p || y) return {
      index: u,
      distance: l
    };
    const x = t[u] - b, E = l + v(x, 0);
    return {
      index: u,
      distance: E
    };
  }
  return {
    byDistance: o,
    byIndex: n,
    shortcut: v
  };
}
function fn(s, t, e, i, r, c, d) {
  function m(n) {
    const o = n.distance, a = n.index !== t.get();
    c.add(o), o && (i.duration() ? s.start() : (s.update(), s.render(1), s.update())), a && (e.set(t.get()), t.set(n.index), d.emit("select"));
  }
  function f(n, o) {
    const a = r.byDistance(n, o);
    m(a);
  }
  function g(n, o) {
    const a = t.clone().set(n), l = r.byIndex(a.get(), o);
    m(l);
  }
  return {
    distance: f,
    index: g
  };
}
function pn(s, t, e, i, r, c, d, m) {
  const f = {
    passive: !0,
    capture: !0
  };
  let g = 0;
  function v(a) {
    if (!m) return;
    function l(p) {
      if ((/* @__PURE__ */ new Date()).getTime() - g > 10) return;
      d.emit("slideFocusStart"), s.scrollLeft = 0;
      const b = e.findIndex((y) => y.includes(p));
      Ue(b) && (r.useDuration(0), i.index(b, 0), d.emit("slideFocus"));
    }
    c.add(document, "keydown", n, !1), t.forEach((p, h) => {
      c.add(p, "focus", (u) => {
        (Ie(m) || m(a, u)) && l(h);
      }, f);
    });
  }
  function n(a) {
    a.code === "Tab" && (g = (/* @__PURE__ */ new Date()).getTime());
  }
  return {
    init: v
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
function At(s, t) {
  const e = s.scroll === "x" ? d : m, i = t.style;
  let r = null, c = !1;
  function d(o) {
    return `translate3d(${o}px,0px,0px)`;
  }
  function m(o) {
    return `translate3d(0px,${o}px,0px)`;
  }
  function f(o) {
    if (c) return;
    const a = Ut(s.direction(o));
    a !== r && (i.transform = e(a), r = a);
  }
  function g(o) {
    c = !o;
  }
  function v() {
    c || (i.transform = "", t.getAttribute("style") || t.removeAttribute("style"));
  }
  return {
    clear: v,
    to: f,
    toggleActive: g
  };
}
function hn(s, t, e, i, r, c, d, m, f) {
  const v = ke(r), n = ke(r).reverse(), o = u().concat(b());
  function a(S, M) {
    return S.reduce((w, F) => w - r[F], M);
  }
  function l(S, M) {
    return S.reduce((w, F) => a(w, M) > 0 ? w.concat([F]) : w, []);
  }
  function p(S) {
    return c.map((M, w) => ({
      start: M - i[w] + 0.5 + S,
      end: M + t - 0.5 + S
    }));
  }
  function h(S, M, w) {
    const F = p(M);
    return S.map((C) => {
      const G = w ? 0 : -e, Y = w ? e : 0, _ = w ? "end" : "start", A = F[C][_];
      return {
        index: C,
        loopPoint: A,
        slideLocation: ye(-1),
        translate: At(s, f[C]),
        target: () => m.get() > A ? G : Y
      };
    });
  }
  function u() {
    const S = d[0], M = l(n, S);
    return h(M, e, !1);
  }
  function b() {
    const S = t - d[0] - 1, M = l(v, S);
    return h(M, -e, !0);
  }
  function y() {
    return o.every(({
      index: S
    }) => {
      const M = v.filter((w) => w !== S);
      return a(M, t) <= 0.1;
    });
  }
  function x() {
    o.forEach((S) => {
      const {
        target: M,
        translate: w,
        slideLocation: F
      } = S, C = M();
      C !== F.get() && (w.to(C), F.set(C));
    });
  }
  function E() {
    o.forEach((S) => S.translate.clear());
  }
  return {
    canLoop: y,
    clear: E,
    loop: x,
    loopPoints: o
  };
}
function mn(s, t, e) {
  let i, r = !1;
  function c(f) {
    if (!e) return;
    function g(v) {
      for (const n of v)
        if (n.type === "childList") {
          f.reInit(), t.emit("slidesChanged");
          break;
        }
    }
    i = new MutationObserver((v) => {
      r || (Ie(e) || e(f, v)) && g(v);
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
  let c = null, d = null, m, f = !1;
  function g() {
    m = new IntersectionObserver((l) => {
      f || (l.forEach((p) => {
        const h = t.indexOf(p.target);
        r[h] = p;
      }), c = null, d = null, e.emit("slidesInView"));
    }, {
      root: s.parentElement,
      threshold: i
    }), t.forEach((l) => m.observe(l));
  }
  function v() {
    m && m.disconnect(), f = !0;
  }
  function n(l) {
    return xe(r).reduce((p, h) => {
      const u = parseInt(h), {
        isIntersecting: b
      } = r[u];
      return (l && b || !l && !b) && p.push(u), p;
    }, []);
  }
  function o(l = !0) {
    if (l && c) return c;
    if (!l && d) return d;
    const p = n(l);
    return l && (c = p), l || (d = p), p;
  }
  return {
    init: g,
    destroy: v,
    get: o
  };
}
function bn(s, t, e, i, r, c) {
  const {
    measureSize: d,
    startEdge: m,
    endEdge: f
  } = s, g = e[0] && r, v = l(), n = p(), o = e.map(d), a = h();
  function l() {
    if (!g) return 0;
    const b = e[0];
    return j(t[m] - b[m]);
  }
  function p() {
    if (!g) return 0;
    const b = c.getComputedStyle(Z(i));
    return parseFloat(b.getPropertyValue(`margin-${f}`));
  }
  function h() {
    return e.map((b, y, x) => {
      const E = !y, T = Qe(x, y);
      return E ? o[y] + v : T ? o[y] + n : x[y + 1][m] - b[m];
    }).map(j);
  }
  return {
    slideSizes: o,
    slideSizesWithGaps: a,
    startGap: v,
    endGap: n
  };
}
function vn(s, t, e, i, r, c, d, m, f) {
  const {
    startEdge: g,
    endEdge: v,
    direction: n
  } = s, o = Ue(e);
  function a(u, b) {
    return ke(u).filter((y) => y % b === 0).map((y) => u.slice(y, y + b));
  }
  function l(u) {
    return u.length ? ke(u).reduce((b, y, x) => {
      const E = Z(b) || 0, T = E === 0, S = y === Ae(u), M = r[g] - c[E][g], w = r[g] - c[y][v], F = !i && T ? n(d) : 0, C = !i && S ? n(m) : 0, G = j(w - C - (M + F));
      return x && G > t + f && b.push(y), S && b.push(u.length), b;
    }, []).map((b, y, x) => {
      const E = Math.max(x[y - 1] || 0);
      return u.slice(E, b);
    }) : [];
  }
  function p(u) {
    return o ? a(u, e) : l(u);
  }
  return {
    groupSlides: p
  };
}
function yn(s, t, e, i, r, c, d) {
  const {
    align: m,
    axis: f,
    direction: g,
    startIndex: v,
    loop: n,
    duration: o,
    dragFree: a,
    dragThreshold: l,
    inViewThreshold: p,
    slidesToScroll: h,
    skipSnaps: u,
    containScroll: b,
    watchResize: y,
    watchSlides: x,
    watchDrag: E,
    watchFocus: T
  } = c, S = 2, M = Zt(), w = M.measure(t), F = e.map(M.measure), C = Xt(f, g), G = C.measureSize(w), Y = en(G), _ = Yt(m, G), A = !n && !!b, O = n || !!b, {
    slideSizes: B,
    slideSizesWithGaps: P,
    startGap: $,
    endGap: H
  } = bn(C, w, F, e, O, r), q = vn(C, G, h, n, w, F, $, H, S), {
    snaps: R,
    snapsAligned: W
  } = ln(C, _, w, F, q), U = -Z(R) + Z(P), {
    snapsContained: ie,
    scrollContainLimit: ge
  } = rn(G, U, W, b, S), J = A ? ie : W, {
    limit: Q
  } = sn(U, J, n), oe = St(Ae(J), v, n), K = oe.clone(), N = ke(e), k = ({
    dragHandler: he,
    scrollBody: He,
    scrollBounds: qe,
    options: {
      loop: Te
    }
  }) => {
    Te || qe.constrain(he.pointerDown()), He.seek();
  }, D = ({
    scrollBody: he,
    translate: He,
    location: qe,
    offsetLocation: Te,
    previousLocation: Ft,
    scrollLooper: Dt,
    slideLooper: Nt,
    dragHandler: jt,
    animation: Rt,
    eventHandler: it,
    scrollBounds: Vt,
    options: {
      loop: ot
    }
  }, rt) => {
    const st = he.settled(), Gt = !Vt.shouldConstrain(), at = ot ? st : st && Gt, ct = at && !jt.pointerDown();
    ct && Rt.stop();
    const zt = qe.get() * rt + Ft.get() * (1 - rt);
    Te.set(zt), ot && (Dt.loop(he.direction()), Nt.loop()), He.to(Te.get()), ct && it.emit("settle"), at || it.emit("scroll");
  }, z = Qt(i, r, () => k($e), (he) => D($e, he)), X = 0.68, te = J[oe.get()], re = ye(te), de = ye(te), le = ye(te), ue = ye(te), be = nn(re, le, de, ue, o, X), Ce = un(n, J, U, Q, ue), Be = fn(z, oe, K, be, Ce, ue, d), et = cn(Q), tt = Se(), Ht = gn(t, e, d, p), {
    slideRegistry: nt
  } = dn(A, b, J, ge, q, N), qt = pn(s, e, nt, Be, be, tt, d, T), $e = {
    ownerDocument: i,
    ownerWindow: r,
    eventHandler: d,
    containerRect: w,
    slideRects: F,
    animation: z,
    axis: C,
    dragHandler: Jt(C, s, i, r, ue, Kt(C, r), re, z, Be, be, Ce, oe, d, Y, a, l, u, X, E),
    eventStore: tt,
    percentOfView: Y,
    index: oe,
    indexPrevious: K,
    limit: Q,
    location: re,
    offsetLocation: le,
    previousLocation: de,
    options: c,
    resizeHandler: tn(t, d, r, e, C, y, M),
    scrollBody: be,
    scrollBounds: on(Q, le, ue, be, Y),
    scrollLooper: an(U, Q, le, [re, le, de, ue]),
    scrollProgress: et,
    scrollSnapList: J.map(et.get),
    scrollSnaps: J,
    scrollTarget: Ce,
    scrollTo: Be,
    slideLooper: hn(C, G, U, B, P, R, J, le, e),
    slideFocus: qt,
    slidesHandler: mn(t, d, x),
    slidesInView: Ht,
    slideIndexes: N,
    slideRegistry: nt,
    slidesToScroll: q,
    target: ue,
    translate: At(C, t)
  };
  return $e;
}
function _n() {
  let s = {}, t;
  function e(g) {
    t = g;
  }
  function i(g) {
    return s[g] || [];
  }
  function r(g) {
    return i(g).forEach((v) => v(t, g)), f;
  }
  function c(g, v) {
    return s[g] = i(g).concat([v]), f;
  }
  function d(g, v) {
    return s[g] = i(g).filter((n) => n !== v), f;
  }
  function m() {
    s = {};
  }
  const f = {
    init: e,
    emit: r,
    off: d,
    on: c,
    clear: m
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
    return xt(c, d || {});
  }
  function e(c) {
    const d = c.breakpoints || {}, m = xe(d).filter((f) => s.matchMedia(f).matches).map((f) => d[f]).reduce((f, g) => t(f, g), {});
    return t(c, m);
  }
  function i(c) {
    return c.map((d) => xe(d.breakpoints || {})).reduce((d, m) => d.concat(m), []).map(s.matchMedia);
  }
  return {
    mergeOptions: t,
    optionsAtMedia: e,
    optionsMediaQueries: i
  };
}
function xn(s) {
  let t = [];
  function e(c, d) {
    return t = d.filter(({
      options: m
    }) => s.optionsAtMedia(m).active !== !1), t.forEach((m) => m.init(c, s)), d.reduce((m, f) => Object.assign(m, {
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
  const i = s.ownerDocument, r = i.defaultView, c = kn(r), d = xn(c), m = Se(), f = _n(), {
    mergeOptions: g,
    optionsAtMedia: v,
    optionsMediaQueries: n
  } = c, {
    on: o,
    off: a,
    emit: l
  } = f, p = C;
  let h = !1, u, b = g(wn, Xe.globalOptions), y = g(b), x = [], E, T, S;
  function M() {
    const {
      container: N,
      slides: k
    } = y;
    T = (je(N) ? s.querySelector(N) : N) || s.children[0];
    const z = je(k) ? T.querySelectorAll(k) : k;
    S = [].slice.call(z || T.children);
  }
  function w(N) {
    const k = yn(s, T, S, i, r, N, f);
    if (N.loop && !k.slideLooper.canLoop()) {
      const D = Object.assign({}, N, {
        loop: !1
      });
      return w(D);
    }
    return k;
  }
  function F(N, k) {
    h || (b = g(b, N), y = v(b), x = k || x, M(), u = w(y), n([b, ...x.map(({
      options: D
    }) => D)]).forEach((D) => m.add(D, "change", C)), y.active && (u.translate.to(u.location.get()), u.animation.init(), u.slidesInView.init(), u.slideFocus.init(K), u.eventHandler.init(K), u.resizeHandler.init(K), u.slidesHandler.init(K), u.options.loop && u.slideLooper.loop(), T.offsetParent && S.length && u.dragHandler.init(K), E = d.init(K, x)));
  }
  function C(N, k) {
    const D = q();
    G(), F(g({
      startIndex: D
    }, N), k), f.emit("reInit");
  }
  function G() {
    u.dragHandler.destroy(), u.eventStore.clear(), u.translate.clear(), u.slideLooper.clear(), u.resizeHandler.destroy(), u.slidesHandler.destroy(), u.slidesInView.destroy(), u.animation.destroy(), d.destroy(), m.clear();
  }
  function Y() {
    h || (h = !0, m.clear(), G(), f.emit("destroy"), f.clear());
  }
  function _(N, k, D) {
    !y.active || h || (u.scrollBody.useBaseFriction().useDuration(k === !0 ? 0 : y.duration), u.scrollTo.index(N, D || 0));
  }
  function A(N) {
    const k = u.index.add(1).get();
    _(k, N, -1);
  }
  function O(N) {
    const k = u.index.add(-1).get();
    _(k, N, 1);
  }
  function B() {
    return u.index.add(1).get() !== q();
  }
  function P() {
    return u.index.add(-1).get() !== q();
  }
  function $() {
    return u.scrollSnapList;
  }
  function H() {
    return u.scrollProgress.get(u.offsetLocation.get());
  }
  function q() {
    return u.index.get();
  }
  function R() {
    return u.indexPrevious.get();
  }
  function W() {
    return u.slidesInView.get();
  }
  function U() {
    return u.slidesInView.get(!1);
  }
  function ie() {
    return E;
  }
  function ge() {
    return u;
  }
  function J() {
    return s;
  }
  function Q() {
    return T;
  }
  function oe() {
    return S;
  }
  const K = {
    canScrollNext: B,
    canScrollPrev: P,
    containerNode: Q,
    internalEngine: ge,
    destroy: Y,
    off: a,
    on: o,
    emit: l,
    plugins: ie,
    previousScrollSnap: R,
    reInit: p,
    rootNode: J,
    scrollNext: A,
    scrollPrev: O,
    scrollProgress: H,
    scrollSnapList: $,
    scrollTo: _,
    selectedScrollSnap: q,
    slideNodes: oe,
    slidesInView: W,
    slidesNotInView: U
  };
  return F(t, e), setTimeout(() => f.emit("init"), 0), K;
}
Xe.globalOptions = void 0;
const Sn = {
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
function An(s, t) {
  const e = s.scrollSnapList();
  return typeof t == "number" ? e.map(() => t) : t(e, s);
}
function Tn(s, t) {
  const e = s.rootNode();
  return t && t(e) || e;
}
function Je(s = {}) {
  let t, e, i, r, c = null, d = 0, m = !1, f = !1, g = !1, v = !1;
  function n(_, A) {
    e = _;
    const {
      mergeOptions: O,
      optionsAtMedia: B
    } = A, P = O(Sn, Je.globalOptions), $ = O(P, s);
    if (t = B($), e.scrollSnapList().length <= 1) return;
    v = t.jump, i = !1, r = An(e, t.delay);
    const {
      eventStore: H,
      ownerDocument: q
    } = e.internalEngine(), R = !!e.internalEngine().options.watchDrag, W = Tn(e, t.rootNode);
    H.add(q, "visibilitychange", u), R && e.on("pointerDown", y), R && !t.stopOnInteraction && e.on("pointerUp", x), t.stopOnMouseEnter && H.add(W, "mouseenter", E), t.stopOnMouseEnter && !t.stopOnInteraction && H.add(W, "mouseleave", T), t.stopOnFocusIn && e.on("slideFocusStart", h), t.stopOnFocusIn && !t.stopOnInteraction && H.add(e.containerNode(), "focusout", p), t.playOnInit && p();
  }
  function o() {
    e.off("pointerDown", y).off("pointerUp", x).off("slideFocusStart", h), h(), i = !0, m = !1;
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
  function p() {
    if (!i) {
      if (b()) {
        g = !0;
        return;
      }
      m || e.emit("autoplay:play"), a(), m = !0;
    }
  }
  function h() {
    i || (m && e.emit("autoplay:stop"), l(), m = !1);
  }
  function u() {
    if (b())
      return g = m, h();
    g && p();
  }
  function b() {
    const {
      ownerDocument: _
    } = e.internalEngine();
    return _.visibilityState === "hidden";
  }
  function y() {
    f || h();
  }
  function x() {
    f || p();
  }
  function E() {
    f = !0, h();
  }
  function T() {
    f = !1, p();
  }
  function S(_) {
    typeof _ < "u" && (v = _), p();
  }
  function M() {
    m && h();
  }
  function w() {
    m && p();
  }
  function F() {
    return m;
  }
  function C() {
    const {
      index: _
    } = e.internalEngine(), A = _.clone().add(1).get(), O = e.scrollSnapList().length - 1, B = t.stopOnLastSnap && A === O;
    if (e.canScrollNext() ? e.scrollNext(v) : e.scrollTo(0, v), e.emit("autoplay:select"), B) return h();
    p();
  }
  function G() {
    if (!c) return null;
    const _ = r[e.selectedScrollSnap()], A = (/* @__PURE__ */ new Date()).getTime() - c;
    return _ - A;
  }
  return {
    name: "autoplay",
    options: s,
    init: n,
    destroy: o,
    play: S,
    stop: M,
    reset: w,
    isPlaying: F,
    timeUntilNext: G
  };
}
Je.globalOptions = void 0;
function ut(s, t, e) {
  return Math.min(Math.max(s, t), e);
}
function Fe(s) {
  return typeof s == "number" && !isNaN(s);
}
function Tt(s = {}) {
  let r, c = [], d, m = 0, f = 0, g = 0, v = !1, n, o;
  function a(_) {
    r = _;
    const A = r.selectedScrollSnap(), {
      scrollBody: O,
      containerRect: B,
      axis: P
    } = r.internalEngine(), $ = P.measureSize(B);
    d = ut($ * 0.75, 200, 500), v = !1, c = r.scrollSnapList().map((H, q) => q === A ? 1 : 0), n = O.settled, o = r.scrollProgress, O.settled = C, r.scrollProgress = G, r.on("select", b).on("slideFocus", p).on("pointerDown", u).on("pointerUp", h), x(), p();
  }
  function l() {
    const {
      scrollBody: _
    } = r.internalEngine();
    _.settled = n, r.scrollProgress = o, r.off("select", b).off("slideFocus", p).off("pointerDown", u).off("pointerUp", h), r.slideNodes().forEach((A) => {
      const O = A.style;
      O.opacity = "", O.transform = "", O.pointerEvents = "", A.getAttribute("style") || A.removeAttribute("style");
    });
  }
  function p() {
    const _ = r.selectedScrollSnap();
    T(_, 1);
  }
  function h() {
    v = !1;
  }
  function u() {
    v = !1, m = 0, f = 0;
  }
  function b() {
    const _ = r.internalEngine().scrollBody.duration();
    f = _ ? 0 : 1, v = !0, _ || p();
  }
  function y(_) {
    const {
      axis: A
    } = r.internalEngine();
    return `translate${A.scroll.toUpperCase()}(${A.direction(_)}px)`;
  }
  function x() {
    const {
      translate: _,
      slideLooper: A
    } = r.internalEngine();
    _.clear(), _.toggleActive(!1), A.loopPoints.forEach(({
      translate: O
    }) => {
      O.clear(), O.toggleActive(!1);
    });
  }
  function E(_) {
    const {
      scrollSnaps: A,
      location: O,
      target: B
    } = r.internalEngine();
    !Fe(_) || c[_] < 0.5 || (O.set(A[_]), B.set(O));
  }
  function T(_, A) {
    r.scrollSnapList().forEach((B, P) => {
      const $ = Math.abs(A), H = c[P], q = P === _, R = q ? H + $ : H - $, W = ut(R, 0, 1);
      c[P] = W;
      const U = q && v, ie = r.previousScrollSnap();
      U && (c[ie] = 1 - W), q && M(_, W), S(P);
    });
  }
  function S(_) {
    const A = r.internalEngine().slideRegistry[_], {
      scrollSnaps: O,
      containerRect: B
    } = r.internalEngine(), P = c[_];
    A.forEach(($) => {
      const H = r.slideNodes()[$].style, q = parseFloat(P.toFixed(2)), R = q > 0, W = R ? O[_] : B.width + 2, U = y(W);
      R && (H.transform = U), H.opacity = q.toString(), H.pointerEvents = P > 0.5 ? "auto" : "none", R || (H.transform = U);
    });
  }
  function M(_, A) {
    const {
      index: O,
      dragHandler: B,
      scrollSnaps: P
    } = r.internalEngine(), $ = B.pointerDown(), H = 1 / (P.length - 1);
    let q = _, R = $ ? r.selectedScrollSnap() : r.previousScrollSnap();
    if ($ && q === R) {
      const ie = Math.sign(m) * -1;
      q = R, R = O.clone().set(R).add(ie).get();
    }
    const W = R * H, U = (q - R) * H;
    g = W + U * A;
  }
  function w() {
    const {
      dragHandler: _,
      index: A,
      scrollBody: O
    } = r.internalEngine(), B = r.selectedScrollSnap();
    if (!_.pointerDown()) return B;
    const P = Math.sign(O.velocity()), $ = Math.sign(m), H = A.clone().set(B).add(P * -1).get();
    return !P || !$ ? null : $ === P ? H : B;
  }
  function F(_) {
    const {
      dragHandler: A,
      scrollBody: O
    } = _.internalEngine(), B = A.pointerDown(), P = O.velocity(), $ = O.duration(), H = w(), q = !Fe(H);
    if (B) {
      if (!P) return;
      m += P, f = Math.abs(P / d), E(H);
    }
    if (!B) {
      if (!$ || q) return;
      f += (1 - c[H]) / $, f *= 0.68;
    }
    q || T(H, f);
  }
  function C() {
    const {
      target: _,
      location: A
    } = r.internalEngine(), O = _.get() - A.get(), B = Math.abs(O) >= 1, P = w(), $ = !Fe(P);
    return F(r), $ || B ? !1 : c[P] > 0.999;
  }
  function G() {
    return g;
  }
  return {
    name: "fade",
    options: s,
    init: a,
    destroy: l
  };
}
Tt.globalOptions = void 0;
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
    const t = this.reducedMotion || this.isMobile && !this.config.mobile.carousel, e = En(this.config.background, this.theme), i = t ? e.slice(0, 1) : e, r = [];
    for (const [n, o] of i.entries()) {
      const a = document.createElement("div");
      a.className = "ff-wallpaper-slide";
      const l = document.createElement("img");
      r.push(l), n === 0 && (l.src = o.src), l.alt = o.alt, l.decoding = "async", n > 0 && (l.fetchPriority = "low"), l.addEventListener("error", () => a.classList.add("is-failed"), { once: !0 }), a.append(l), this.container.append(a);
    }
    const c = i.length > 1 && this.settings.carousel && !this.reducedMotion && (!this.isMobile || this.config.mobile.carousel), d = [Tt()];
    c ? (this.autoplay = Je({ delay: this.config.background.intervalMs, stopOnInteraction: !1 }), d.push(this.autoplay)) : this.autoplay = void 0;
    const m = Xe(this.viewport, { loop: !0 }, d);
    this.embla = m;
    let f;
    const g = (n) => {
      const o = r[n], a = i[n];
      o && a && !o.hasAttribute("src") && (o.src = a.src);
    }, v = () => {
      window.clearTimeout(f);
      const n = m.selectedScrollSnap();
      g(n), c && (f = window.setTimeout(
        () => g((n + 1) % r.length),
        this.config.background.intervalMs * 0.6
      ));
    };
    m.on("select", v).on("destroy", () => window.clearTimeout(f)), v();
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
const On = "em{font-style:normal}@media (max-width: 700px){em{display:block;clear:both;font-size:14px;padding-top:9px}em:first-letter{font-size:0}}*{box-sizing:border-box}a{color:inherit;text-decoration:none}header,footer{display:flex;align-items:center;gap:20px}main{color:#182137;font:16px/1.6 Arial,sans-serif;background:#fafaff;padding:23px;border-radius:56px;--title-gap: 11px}header{background:#d7e3ff;border-radius:36px;padding:22px 48px 22px 22px;gap:28px}header img{width:18%;aspect-ratio:1;border-radius:26px;background:#fff;object-fit:cover;object-position:67% center;flex:none}h1,h2{margin:0}h1{font:500 54px/1.1 Arial,sans-serif;letter-spacing:-2px}small{font-size:21px;color:#586582;letter-spacing:0}span{display:inline-block;padding:1px 9px;border-radius:7px;font-size:13px;background:#fff;margin:8px 4px 0 0}span:first-of-type{background:#ffdfec}span:nth-of-type(2){background:#ffe6b5}section{margin-top:18px;padding:var(--title-gap) 16px 16px;background:#c4cde1;border-radius:36px;display:grid;gap:var(--title-gap);grid-template-columns:repeat(6,1fr);grid-auto-rows:clamp(76px,9vw,96px);grid-template-rows:repeat(6,clamp(76px,9vw,96px)) auto}button{color:inherit;border:0;padding:0;overflow:hidden;background:none;cursor:zoom-in;border-radius:21px;min-width:0;display:flex;flex-direction:column}button img{width:100%;height:100%;min-height:0;object-fit:cover;border-radius:inherit}button:hover img{filter:brightness(1.08)}strong.title{color:#17213a;align-self:center}button>strong.title{margin-bottom:var(--title-gap)}dialog{padding:0;border:none;border-radius:18px;background:transparent;cursor:zoom-out}dialog::backdrop{background:#101624df}dialog img{display:block;max-width:92vw;max-height:88vh}footer{font-size:14px;justify-content:center;flex-wrap:wrap;margin-top:18px}a:hover{text-decoration:underline}@media (max-width: 700px){main{padding:10px;border-radius:30px}header{display:block;padding:15px 40px 15px 15px;border-radius:22px}header img{float:left;width:74px;margin-right:13px;border-radius:18px}h1{font-size:32px}small{display:block;font-size:15px}footer{gap:12px}section{padding:var(--title-gap) 8px 8px;border-radius:23px;grid-template-columns:repeat(4,1fr);grid-auto-rows:22vw;margin-top:10px}button{border-radius:14px}section>button{grid-area:var(--phone)!important}}.bottom{grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr 3fr;gap:inherit}.stack{display:grid;gap:inherit;grid-template-rows:auto 1fr 1fr;min-width:0}.stack button,.instrument,.concert{position:relative;min-height:0}.stack img,.instrument img,.concert img{position:absolute;inset:0}.stack .title{grid-column:1/-1;justify-self:center}.records{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:inherit;min-width:0}.concert{grid-column:span 2;aspect-ratio:2.15;width:100%}.cover{aspect-ratio:1;width:100%;border-radius:12px}.cover img{object-fit:contain}@media (max-width: 700px){section{grid-template-rows:repeat(10,22vw) auto auto}.bottom{display:contents}.instrument{grid-area:9/3/11/5}.records,.stack{grid-column:1/-1}.stack{grid-template-columns:1fr 1fr;grid-template-rows:auto auto;order:1}.stack button{width:100%;aspect-ratio:4/3}}@media (max-width: 700px){main{--title-gap: 7px}}button[hidden]{display:none}h2,strong.title{font:400 23px/1.35 Arial,sans-serif;letter-spacing:-.8px}header h2{font-size:15px;letter-spacing:0;color:#455776}.lower{background:#c4cde1;border-radius:36px;padding:var(--title-gap) 16px 16px;margin-top:18px}.duo,.works,.pictures{display:grid;grid-template-columns:1fr 1fr;gap:11px}.lower h2{text-align:center;margin:0 0 var(--title-gap)}.duo>div{min-width:0}.pictures{grid-template-rows:2fr 1fr;aspect-ratio:1.15}.pictures button:first-child{grid-column:span 2}.pictures button{min-height:0;position:relative}.pictures img{position:absolute;inset:0}.desk{aspect-ratio:1.15;background:#141627;border-radius:21px;display:grid;place-items:center}.shell{color:#fff;width:88%;padding:16px;border-radius:14px;font:14px/1.8 monospace}.shell b{color:#92e6cf}.shell button{display:inline;color:#c6d8ff;cursor:pointer;font:inherit;margin-right:12px;text-decoration:underline}output{display:block;margin:6px 0;min-height:3.6em}.bar,.works a,footer{background:#edf2ff;border-radius:21px;padding:12px 16px}.bar{display:flex;align-items:center;gap:14px;margin-top:11px}#track{background:none;margin:0;padding:0;overflow-wrap:anywhere}.bar h2{margin:0 auto 0 0}#play{background:#253655;color:#fff;cursor:pointer;padding:8px 15px}.works a{display:flex;flex-direction:column;gap:10px}.works img{width:100%;aspect-ratio:2.2;object-fit:contain;background:#fff;border-radius:12px}.works a:first-child img{background:#1c1c29}footer h2{margin-right:auto}@media (max-width: 850px){.duo,.works{grid-template-columns:1fr}.desk{aspect-ratio:auto;min-height:220px}.shell{font-size:12px;padding:11px}.bar{flex-wrap:wrap;gap:8px;font-size:13px}.bar h2{width:100%;text-align:left}#play{margin-left:auto}h2,strong.title{font-size:19px}.duo{row-gap:var(--title-gap)}.lower{padding:var(--title-gap) 10px 10px;border-radius:24px}footer h2{width:100%;text-align:center}header h2{font-size:12px}}.close{position:sticky;top:18px;float:right;z-index:1;display:grid;place-items:center;margin:12px 10px 0 0;width:30px;height:30px;background:#253655;color:#fff;cursor:pointer;font:22px/1 Arial,sans-serif}.shell button[aria-pressed=true]{color:#92e6cf}:host(.dark) main{background:#181e2e;color:#edf2ff}:host(.dark) :is(header,.lower,section){background:#303b54}:host(.dark) :is(header h2,small,strong.title){color:#edf2ff}:host(.dark) :is(.bar,.works a,footer){background:#293249}header span{color:#182137}", Mt = "blog-experience:v1", Lt = "blog-music:v1", Et = "blog-locale:v1";
function Pn(s) {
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
function Cn(s) {
  try {
    localStorage.setItem(Mt, JSON.stringify(s));
  } catch {
  }
}
function Bn(s, t) {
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
function $n(s) {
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
const Fn = "takina-live2d-position-v1";
function Dn() {
  try {
    localStorage.removeItem(Fn);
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
  "bento.featured.title": "Self-Hosted Campus Speed Test",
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
}, Nn = /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i, ee = /* @__PURE__ */ new Map([[Oe, { label: "English", messages: {} }]]), Ve = /* @__PURE__ */ new Set(), Ge = /* @__PURE__ */ new Set();
let fe = Oe, pt = 0;
function Ke(s) {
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
  Ve.forEach((s) => {
    try {
      s(fe);
    } catch (t) {
      console.error(t);
    }
  });
}
function ht(s, t, e = {}) {
  const i = Ke(s), r = ee.get(i);
  ee.set(i, {
    ...r,
    label: t || r?.label || i,
    messages: { ...r?.messages, ...Ot(e) }
  }), Pt(), Ze().includes(i) && Ct();
}
function jn(s) {
  const t = Ke(s.code), e = ee.get(t);
  ee.set(t, {
    ...e,
    label: s.label || e?.label || t,
    messages: e?.messages ?? {},
    load: () => zn(s.url)
  }), Pt();
}
function Bt() {
  return [...ee].map(([s, t]) => ({ code: s, label: t.label }));
}
function ne() {
  return fe;
}
function Pe(s) {
  return _e(s, !0);
}
async function _e(s, t) {
  const e = ze(s);
  if (!e) return !1;
  const i = ++pt;
  let r = !1;
  const [c, ...d] = Ze(e).map((f) => Rn(f)), m = Promise.all(d.map((f) => f.catch(() => !1)));
  try {
    r = await c;
  } catch (f) {
    return console.warn(`Locale "${e}" could not be loaded, keeping "${fe}".`, f), !1;
  }
  return r = (await m).includes(!0) || r, i !== pt ? !1 : (t && qn(e), typeof document < "u" && (document.documentElement.lang = e), e === fe && !r || (fe = e, Ct()), !0);
}
function Rn(s) {
  const t = ee.get(s);
  return t?.load ? (t.pending ??= t.load().then((e) => {
    const i = e && typeof e == "object" && "messages" in e ? e.messages : e, r = ee.get(s);
    return r.pack = Ot(i), delete r.load, delete r.pending, !0;
  }, (e) => {
    throw delete ee.get(s)?.pending, e;
  }), t.pending) : Promise.resolve(!1);
}
function Ze(s = fe) {
  return [.../* @__PURE__ */ new Set([s, $t(s), Oe])];
}
function ze(s) {
  let t;
  try {
    t = Ke(s);
  } catch {
    return;
  }
  if (ee.has(t)) return t;
  const e = $t(t);
  return ee.has(e) ? e : void 0;
}
function $t(s) {
  return s.split("-")[0];
}
function ce(s) {
  return Ve.add(s), () => Ve.delete(s);
}
function Vn(s) {
  return Ge.add(s), () => Ge.delete(s);
}
function mt(s, t) {
  return t ? s.replace(/\{(\w+)\}/g, (e, i) => Object.hasOwn(t, i) ? String(t[i]) : e) : s;
}
function L(s, t) {
  for (const e of Ze()) {
    const i = ee.get(e), r = i?.messages[s] ?? i?.pack?.[s];
    if (r !== void 0) return mt(r, t);
  }
  return mt(me[s] ?? s, t);
}
function ae(s) {
  s.setAttribute("lang", fe);
  const t = [s, ...s.querySelectorAll("[data-i18n], [data-i18n-attr]")];
  for (const e of t) {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) continue;
    const i = Gn(e.dataset.i18nParams), r = e.dataset.i18n;
    r && r in me && (e.textContent = L(r, i));
    for (const c of e.dataset.i18nAttr?.split(";") ?? []) {
      const [d, m] = c.split(":").map((f) => f.trim());
      d && m && m in me && e.setAttribute(d, L(m, i));
    }
  }
}
function Gn(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
async function zn(s) {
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
    const e = ze(t);
    if (e) return e;
    if (/^zh\b/i.test(t)) {
      const i = ze("zh-CN");
      if (i) return i;
    }
  }
}
async function Un(s = {}) {
  const t = typeof window > "u" ? void 0 : window.__NOVA_LOCALES__;
  for (const [i, r] of Object.entries(t ?? {}))
    try {
      ht(i, r.label, r.messages);
    } catch (c) {
      console.warn("Ignoring invalid injected locale pack.", c);
    }
  for (const i of s.locales ?? [])
    try {
      jn(i);
    } catch (r) {
      console.warn("Ignoring invalid locale pack entry.", r);
    }
  typeof window < "u" && (window.__NOVA_I18N__ = { registerLocale: ht, setLocale: Pe, getLocale: ne, listLocales: Bt, t: L });
  const e = Hn();
  if (!(e && await _e(e, !1))) {
    if (s.defaultLocale === "auto") {
      const i = Wn();
      if (i && await _e(i, !1)) return;
    } else if (s.defaultLocale && await _e(s.defaultLocale, !1)) return;
    await _e(Oe, !1);
  }
}
function Yn(s, t) {
  const e = s.replace(/\/+$/, ""), i = (n, o) => ne().startsWith("zh") ? n : o, r = document.createElement("dialog");
  r.className = "ff-profile-dialog", r.setAttribute("aria-label", L("bento.bio.eyebrow"));
  const c = document.createElement("div");
  c.classList.toggle("dark", document.documentElement.dataset.theme === "dark"), r.append(c);
  const d = c.attachShadow({ mode: "open" });
  d.innerHTML = `<style>${On}</style>
<main><button class="close" aria-label="${i("关闭", "Close")}" autofocus>×</button><header><img src="${e}/media/profile/avatar.webp" alt="井之上泷奈"><div><h2>About Me</h2><h1>Takina <small>立立子 / Li³⁺</small></h1>@Tak1naa<em> · ${i("北京交通大学 · 计算机科学与技术", "Beijing Jiaotong University · Computer Science")}</em>
<div><span>${i("公路车", "Cycling")}</span><span>${i("电吉他", "Guitar")}</span><span>${i("看 Live", "Live shows")}</span><span>${i("动画", "Anime")}</span><span>Linux</span><span>${i("Java 后端", "Java backend")}</span></div>
</div></header>
<section><button style="grid-area:1/1/3/3;--phone:1/1/3/3"><strong class="title">My Perspective</strong><img src="${e}/media/profile/gate.webp" alt="树影下的交大校门" style="object-position:50% 18%"></button>
<button style="grid-area:1/3/5/5;--phone:1/3/5/5"><img src="${e}/media/profile/bridge.webp" alt="桥上的骑行者" style="object-position:50% 68%"></button>
<button style="grid-area:1/5/3/7;--phone:5/1/7/3"><img src="${e}/media/profile/port.webp" alt="香港海港" style="object-position:center"></button>
<button style="grid-area:3/1/5/2;--phone:3/1/5/2"><img src="${e}/media/profile/bloom.webp" alt="春天的花枝" style="object-position:center"></button>
<button style="grid-area:3/2/5/3;--phone:3/2/5/3"><img src="${e}/media/profile/ride.webp" alt="林荫路上的车队" style="object-position:75% 50%"></button>
<button style="grid-area:3/5/5/7;--phone:5/3/7/5"><img src="${e}/media/profile/shore.webp" alt="岩洞外的海岸" style="object-position:center"></button>
<button style="grid-area:5/1/7/3;--phone:7/1/9/3"><img src="${e}/media/profile/dusk.webp" alt="交大的晚霞" style="object-position:center"></button>
<button style="grid-area:5/3/7/5;--phone:7/3/9/5"><strong class="title">On Wheels</strong><img src="${e}/media/profile/bikes.webp" alt="${i("操场旁的公路车", "Road bikes by the track")}" style="object-position:center"></button>
<button style="grid-area:5/5/7/6;--phone:9/1/11/2"><img src="${e}/media/profile/hills.webp" alt="山谷" style="object-position:center"></button>
<button style="grid-area:5/6/7/7;--phone:9/2/11/3"><img src="${e}/media/profile/wave.webp" alt="海浪" style="object-position:center"></button>
<div class="bottom">
<div class="stack">
<strong class="title">Myself</strong>
<button><img src="${e}/media/profile/reflection.webp" alt="屏幕里的倒影"></button>
<button><img src="${e}/media/profile/bow.webp" alt="红色领结"></button>
</div>
<button class="instrument"><img src="${e}/media/profile/guitar.webp" alt="${i("灯下的电吉他", "Electric guitar")}"></button>
<div class="records">
<button class="concert"><img src="${e}/media/profile/live.webp" alt="TOGENASHI TOGEARI 香港现场"></button>
<button class="cover"><img src="${e}/media/profile/bass.jpg" alt="GIRLS BAND CRY 蓝色贝斯封面"></button>
<button class="cover"><img src="${e}/media/profile/band.jpg" alt="全部をさらして生きてやる 专辑封面"></button>
</div></div>
</section>
<div class="bar"><h2>My Music</h2><span id="track"></span><button id="play"></button><a href="${e}/music/">${i("音乐页", "Music")} ↗</a></div>
<div class="lower duo">
<div><h2>My Aesthetic</h2>
<div class="pictures">
<button><img src="${e}/media/profile/lyco-red.jpg" alt="泷奈 · 红色背景与水手服"></button>
<button><img src="${e}/media/profile/lyco-guitar.jpg" alt="泷奈 · 白色连帽衫与吉他"></button>
<button><img src="${e}/media/profile/lyco-blue.jpg" alt="泷奈 · 蓝色背景与红丝带"></button>
</div></div>
<div><h2>My Playground</h2>
<div class="desk"><div class="shell">
<b>● &nbsp; Linux / ${i("终端示意", "Terminal")}</b><br>
<button data-info="Fedora / Debian|${i("平时用 Linux，终端里也能查课表。", "Linux daily driver. I check my timetable in the terminal.")}">desktop</button>
<button data-info="${i("笔记本 / 软路由", "Laptop / Router")}|${i("折腾虚拟化、网络和自托管服务。", "Virtualization, networking and self-hosting.")}">devices</button>
<button data-info="SpeedTest / HAProxy / Redis|${i("校园网双栈测速与限流。", "Dual-stack campus speed tests and rate limiting.")}">services</button>
<output aria-live="polite"></output>
<a href="${e}/posts/pve-openwrt-campus-router/">${i("阅读软路由笔记", "Router notes")} ↗</a>
</div></div></div></div>
<div class="lower"><h2>My Works</h2>
<div class="works">
<a href="${e}/projects/"><img src="${e}/media/profile/lite.png" alt="终端课表与作业预览">${i("交大自由行 Lite", "BJTUselfService Lite")} · Rust ↗</a>
<a href="${e}/projects/"><img src="${e}/media/profile/speed.png" alt="测速站界面">SpeedTest · ${i("校园网测速", "Campus speed test")} ↗</a>
</div></div>
<footer><h2>Find Me</h2><a href="https://github.com/Tak1naa">GitHub ↗</a><a href="https://www.bjtu.top/u/Takina/discussions">${i("思源论坛", "BJTU forum")} ↗</a><a href="${e}/feed.xml">RSS ↗</a><a href="${e}/about/">${i("详细介绍", "Full bio")} ↗</a></footer></main>
<dialog aria-label="${i("照片预览", "Photo preview")}"></dialog>
`;
  const m = d.querySelector("dialog");
  m.onclick = () => m.close();
  for (const n of d.querySelectorAll(
    "button:has(img)"
  ))
    n.onclick = () => {
      m.replaceChildren(n.querySelector("img").cloneNode()), m.showModal();
    };
  const f = d.querySelectorAll("[data-info]");
  for (const n of f)
    n.onclick = () => {
      d.querySelector("output").innerText = n.dataset.info.replace(
        "|",
        `
`
      ), f.forEach(
        (o) => o.setAttribute("aria-pressed", String(o === n))
      );
    };
  f[0].click();
  const g = d.querySelector("#play");
  g.hidden = !t, g.onclick = () => t?.toggle();
  const v = t?.subscribe(({ playing: n, title: o, artists: a }) => {
    g.textContent = L(n ? "media.pause" : "media.play"), d.querySelector("#track").textContent = [o, a].filter(Boolean).join(" · ");
  });
  return d.querySelector(".close").onclick = () => r.close(), r.onclick = (n) => {
    n.target === r && r.close();
  }, r.onclose = () => {
    v?.(), r.remove();
  }, document.body.append(r), r.showModal(), r;
}
function V(s, t = 18) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${s}</svg>`;
}
const I = {
  // Topbar & navigation
  languages: V('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
  rss: V('<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>'),
  sunMedium: V('<circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>'),
  moonStar: V('<path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'),
  bookOpen: V('<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>'),
  compass: V('<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'),
  search: V('<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>'),
  menu: V('<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
  close: V('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  arrowUp: V('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
  // Music player, dock & bento controls (16px optical size for compact player controls)
  play: V('<path d="M6 4.75a1.25 1.25 0 0 1 1.88-1.08l11.25 6.75a1.25 1.25 0 0 1 0 2.16L7.88 19.33A1.25 1.25 0 0 1 6 18.25z"/>', 16),
  pause: V('<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>', 16),
  skipBack: V('<path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"/><path d="M3 20V4"/>', 15),
  skipForward: V('<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>', 15),
  repeat: V('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', 15),
  repeatOne: V('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>', 15),
  shuffle: V('<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>', 15),
  listOrdered: V('<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', 15),
  chevronUp: V('<path d="m18 15-6-6-6 6"/>', 17),
  image: V('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', 17),
  film: V('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>', 17),
  slidersHorizontal: V('<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>', 18)
}, Qn = 3;
function Me(s) {
  return ne().toLowerCase().startsWith("zh") ? s["zh-CN"] : s.en;
}
function se(s) {
  return s.replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
class Xn {
  constructor(t, e, i) {
    this.homePath = t, this.music = e, this.projects = i;
  }
  profile;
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
    this.profile?.close(), this.profile = void 0, this.unsubscribeMusic?.(), this.unsubscribeMusic = void 0, this.unsubscribeLocale?.(), this.unsubscribeLocale = void 0, this.snapshot = void 0, this.root?.removeEventListener("click", this.onClick), this.root?.remove(), this.root = void 0;
  }
  destroy() {
    this.unmount();
  }
  /** Re-read post metadata from #recent-posts after ThemeTranslator updates relative dates. */
  refreshPosts() {
    const t = this.root?.querySelector(".ff-bento-posts");
    t && (t.replaceChildren(), this.renderPosts(t), ae(t));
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
    const i = this.featuredProject(), r = this.resolveUrl(i?.url ?? "/blog/posts/speedtest-architecture/"), c = /^https?:\/\//i.test(r) ? ' target="_blank" rel="noopener noreferrer"' : "", m = (i?.tags?.length ? i.tags : ["WebWorker", "HAProxy TLS", "Redis"]).map((h) => `<li>${se(h)}</li>`).join(""), f = this.resolveUrl("/blog/media/profile/avatar.webp"), g = this.resolveUrl("/blog/archives/"), v = this.resolveUrl("/blog/projects/"), n = this.resolveUrl("/blog/about/"), o = this.projects?.profile?.github ?? "https://github.com/Tak1naa";
    e.innerHTML = `
      <article class="ff-bento-card ff-bento-featured">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.featured.eyebrow"></span><span class="ff-bento-dot" aria-hidden="true"></span></header>
        <h2 class="ff-bento-title">
          <a href="${se(r)}"${c} data-bento-featured="title" data-i18n="bento.featured.title"></a>
        </h2>
        <p class="ff-bento-text" data-bento-featured="summary" data-i18n="bento.featured.description"></p>
        <ul class="ff-bento-badges" data-i18n-attr="aria-label:bento.featured.technologies">${m}</ul>
        <dl class="ff-bento-specs" data-bento-featured="metrics"></dl>
        <a class="ff-bento-link" href="${se(r)}"${c}><span data-bento-featured="cta" data-i18n="bento.featured.cta"></span> <span aria-hidden="true">→</span></a>
      </article>

      <article class="ff-bento-card ff-bento-bio">
        <button class="ff-profile-trigger" type="button" aria-haspopup="dialog">
          <span class="ff-bento-eyebrow"><span data-i18n="bento.bio.eyebrow"></span><span aria-hidden="true">↗</span></span>
          <span class="ff-bento-profile">
            <img src="${se(f)}" alt="" loading="lazy">
            <span><strong class="ff-bento-title">Takina</strong><br>立立子 / Li³⁺</span>
          </span>
          <span class="ff-profile-strip" aria-hidden="true">
            ${["dusk.webp", "bikes.webp", "wave.webp"].map((h) => `<img src="${se(this.resolveUrl("/blog/media/profile/" + h))}" alt="" loading="lazy">`).join("")}
          </span>
        </button>
        <nav class="ff-bento-profile-links" data-i18n-attr="aria-label:bento.bio.linksLabel">
          <a href="${se(o)}" target="_blank" rel="noopener noreferrer" data-i18n="bento.bio.github"></a>
          <a href="${se(v)}" data-i18n="bento.bio.projects"></a>
          <a href="${se(n)}" data-i18n="bento.bio.about"></a>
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
          <button type="button" data-bento="play">${I.play}</button>
          <button type="button" data-bento="open" aria-controls="ff-music-player" aria-expanded="false" data-i18n="bento.audio.player"></button>
        </div>
      </article>

      <article class="ff-bento-card ff-bento-writing">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.writing.eyebrow"></span><a href="${se(g)}" data-i18n="bento.writing.archive"></a></header>
        <blockquote class="ff-bento-epigraph"><span data-i18n="bento.writing.epigraph"></span><cite data-i18n="bento.writing.epigraphAuthor"></cite></blockquote>
        <ol class="ff-bento-posts"></ol>
      </article>`, e.querySelector(".ff-profile-trigger").onclick = () => {
      this.profile = Yn(this.homePath, this.music);
    }, this.renderPosts(e.querySelector(".ff-bento-posts")), e.addEventListener("click", this.onClick);
    const a = e.querySelector(".ff-bento-audio"), l = () => {
      ae(e), this.renderFeatured(e, i), this.renderMusic(a);
    };
    l(), this.unsubscribeLocale = ce(l), this.music ? this.unsubscribeMusic = this.music.subscribe((h) => {
      this.snapshot = h, this.renderMusic(a);
    }) : a.querySelectorAll("button").forEach((h) => {
      h.disabled = !0;
    });
    const p = t.querySelector(":scope > .ff-hero-copy");
    p ? p.after(e) : t.prepend(e), this.root = e;
  }
  renderFeatured(t, e) {
    const i = t.querySelector('[data-bento-featured="metrics"]');
    if (!e) {
      i && (i.hidden = !0);
      return;
    }
    const r = t.querySelector('[data-bento-featured="title"]'), c = t.querySelector('[data-bento-featured="summary"]'), d = t.querySelector('[data-bento-featured="cta"]');
    r && (r.textContent = Me(e.title)), c && (c.textContent = Me(e.summary)), d && (d.textContent = Me(e.cta)), i && (e.metrics?.length ? (i.hidden = !1, i.replaceChildren(...e.metrics.map((m) => {
      const f = document.createElement("div"), g = document.createElement("dt");
      g.textContent = Me(m.label);
      const v = document.createElement("dd");
      return v.textContent = m.value, f.append(v, g), f;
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
        const m = document.createElement("time");
        m.textContent = i.date, i.datetime && (m.dateTime = i.datetime), d.append(m);
      }
      for (const m of i.tags.slice(0, 2)) {
        const f = document.createElement("span");
        f.textContent = `#${m}`, d.append(f);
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
        title: r.title || r.textContent?.trim() || L("bento.writing.untitled"),
        href: r.getAttribute("href") ?? r.href,
        date: c?.textContent?.trim() || void 0,
        datetime: c?.getAttribute("datetime") ?? void 0,
        tags: [...i.querySelectorAll(".article-meta__tags")].map((d) => d.textContent?.replace(/^#/, "").trim() ?? "").filter(Boolean)
      }), e.length === Qn) break;
    }
    return e;
  }
  /** Before the player reports (or without one), the card shows its idle copy. */
  renderMusic(t) {
    const e = this.snapshot, i = t.querySelector("[data-bento=title]"), r = t.querySelector("[data-bento=artists]"), c = t.querySelector("[data-bento=play]"), d = t.querySelector("[data-bento=open]");
    if (!e) {
      t.dataset.state = this.music ? "idle" : "offline", i.textContent = L("bento.audio.idleTitle"), r.textContent = L(this.music ? "bento.audio.paused" : "bento.audio.unavailable"), c.setAttribute("aria-label", L("media.play")), d.setAttribute("aria-label", L("media.openPlayer"));
      return;
    }
    t.dataset.state = e.playing ? "playing" : "idle", i.textContent = e.title, r.textContent = e.artists || L(e.playing ? "bento.audio.playing" : "bento.audio.paused"), c.innerHTML = e.playing ? I.pause : I.play, c.setAttribute("aria-label", L(e.playing ? "media.pause" : "media.play")), d.setAttribute("aria-expanded", String(e.open)), d.setAttribute("aria-label", L(e.open ? "media.closePlayer" : "media.openPlayer"));
  }
  onClick = (t) => {
    const e = t.target.closest("button[data-bento]");
    !e || e.disabled || !this.music || (e.dataset.bento === "play" && this.music.toggle(), e.dataset.bento === "open" && this.music.setOpen(!this.music.isOpen()));
  };
}
const Jn = 160, Kn = 12;
class Zn {
  constructor(t, e) {
    this.actions = t, this.music = e, this.root.className = "ff-dock", this.root.dataset.i18nAttr = "aria-label:dock.label", this.root.innerHTML = `
      <div class="ff-dock-slot ff-dock-audio" data-slot="audio">
        <button type="button" data-dock="play" data-i18n-attr="aria-label:media.play">${I.play}</button>
        <div class="ff-dock-marquee"><span></span></div>
        <button type="button" data-dock="expand" data-i18n-attr="aria-label:media.openPlayer"
          aria-controls="ff-music-player" aria-expanded="false">${I.chevronUp}</button>
      </div>
      <div class="ff-dock-slot" data-slot="atmosphere">
        <button type="button" data-dock="background" data-i18n-attr="aria-label:dock.background.label" aria-pressed="false">${I.image}</button>
        <button type="button" data-dock="theme" data-i18n-attr="aria-label:dock.theme.label" aria-pressed="false">${I.moonStar}</button>
      </div>
      <div class="ff-dock-slot" data-slot="top">
        <button type="button" data-dock="top" data-i18n-attr="aria-label:dock.top">${I.arrowUp}</button>
      </div>
      <div class="ff-dock-slot" data-slot="companion">
        <button type="button" data-dock="companion" data-i18n-attr="aria-label:dock.companion.label" aria-pressed="false">
          <img alt="" src="/blog/media/takina/avatar.png" width="28" height="28">
        </button>
      </div>`, e || this.root.querySelector("[data-slot=audio]")?.remove(), document.body.append(this.root), this.root.addEventListener("click", this.onClick), this.root.addEventListener("transitionend", this.onTransitionEnd), document.addEventListener("keydown", this.onKeydown), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.notifyMove, { passive: !0 }), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), ae(this.root), this.syncTheme(), this.unsubscribeLocale = ce(() => this.renderLocale()), e && (e.setDocked(!0), this.unsubscribeMusic = e.subscribe((i) => {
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
      e.disabled = !t.videoAvailable, e.innerHTML = r ? I.film : I.image, e.setAttribute("aria-pressed", String(r)), e.title = L(t.videoAvailable ? r ? "dock.background.video" : "dock.background.wallpaper" : "dock.background.unavailable");
    }
    const i = this.button("companion");
    i && (i.closest(".ff-dock-slot").hidden = !t.companionAvailable, i.setAttribute("aria-pressed", String(t.companion)), i.title = L(t.companion ? "dock.companion.dismiss" : "dock.companion.call")), this.root.classList.toggle("has-companion", t.companionAvailable && t.companion), this.notifyMove();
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
      t < Jn || i || this.travel < -6 ? this.setHidden(!1) : this.travel > Kn && this.setHidden(!0);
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
    ae(this.root), this.syncTheme(), this.state && this.sync(this.state), this.renderMusic(), this.updateMarquee();
  }
  renderMusic() {
    const t = this.snapshot;
    if (!t) return;
    const e = this.button("play");
    e && (e.innerHTML = t.playing ? I.pause : I.play, e.setAttribute("aria-label", L(t.playing ? "media.pause" : "media.play")));
    const i = this.button("expand");
    i && (i.setAttribute("aria-expanded", String(t.open)), i.setAttribute("aria-label", L(t.open ? "media.closePlayer" : "media.openPlayer")));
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
    e && (e.innerHTML = t ? I.sunMedium : I.moonStar, e.setAttribute("aria-pressed", String(t)), e.title = L(t ? "dock.theme.toLight" : "dock.theme.toDark"));
  }
  toTop() {
    window.scrollTo({ top: 0, behavior: this.reducedMotion.matches ? "auto" : "smooth" });
  }
  button(t) {
    return this.root.querySelector(`[data-dock=${t}]`);
  }
}
class ei {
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
function We(s, t) {
  const e = s.querySelector(".ff-quote-source");
  e && (e.textContent = L("quotes.source", { work: t.work, character: t.character }), e.href = t.originalSource ?? t.source, e.title = L("quotes.sourceTitle"), e.dataset.work = t.work, e.dataset.character = t.character);
}
function ti(s = document) {
  s.querySelectorAll(".ff-quote-source[data-work]").forEach((t) => {
    t.textContent = L("quotes.source", { work: t.dataset.work ?? "", character: t.dataset.character ?? "" }), t.title = L("quotes.sourceTitle");
  });
}
class ni {
  constructor(t) {
    this.config = t, this.quotes = new ei(t.site);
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
    We(t.parentElement, d);
    const m = ++this.quoteGeneration, f = () => {
      if (m !== this.quoteGeneration || !t.isConnected) return;
      const g = Array.from(d.text), v = Array.from(d.ja ?? "");
      i += r ? -1 : 1, t.textContent = g.slice(0, Math.max(0, i)).join(""), e.textContent = v.slice(0, Math.max(0, i)).join("");
      let n = r ? 50 : 90;
      if (!r && i >= Math.max(g.length, v.length))
        r = !0, n = 5e3;
      else if (r && i <= 0) {
        r = !1, this.quotes.next().then((o) => {
          m === this.quoteGeneration && (d = o, We(t.parentElement, d), this.typingTimer = window.setTimeout(f, 350));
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
    const d = (m) => {
      if (m - c >= 32 && !document.hidden) {
        c = m, e.clearRect(0, 0, window.innerWidth, window.innerHeight), e.fillStyle = "rgba(182,178,255,.68)";
        for (const f of r)
          f.y += f.speed, f.x += Math.sin((f.y + f.x) / 70) * 0.3, f.y > window.innerHeight + 12 && (f.y = -12, f.x = Math.random() * window.innerWidth), e.beginPath(), e.ellipse(f.x, f.y, f.size, f.size * 0.55, f.y / 90, 0, Math.PI * 2), e.fill();
      }
      this.fallbackFrame = requestAnimationFrame(d);
    };
    this.fallbackFrame = requestAnimationFrame(d);
  }
}
class ii {
  constructor(t) {
    this.config = t, this.themeObserver = new MutationObserver(() => this.syncIframe()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.unsubscribeLocale = ce(() => this.syncIframe()), this.refresh();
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
    return `https://tak1naa.github.io/blog/media/giscus/${document.documentElement.getAttribute("data-theme") === "dark" ? "dark_dimmed" : "light"}.css`;
  }
  currentLang() {
    return ne().toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  }
  syncIframe() {
    const t = document.querySelector("iframe.giscus-frame");
    t?.contentWindow && t.contentWindow.postMessage(
      { giscus: { setConfig: { theme: this.currentTheme(), lang: this.currentLang() } } },
      "https://giscus.app"
    );
  }
}
var ve = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, De = {};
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
function oi() {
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
          if (n = parseFloat(n), o.ctx || v(), typeof n < "u" && n >= 0 && n <= 1) {
            if (o._volume = n, o._muted)
              return o;
            o.usingWebAudio && o.masterGain.gain.setValueAtTime(n, e.ctx.currentTime);
            for (var a = 0; a < o._howls.length; a++)
              if (!o._howls[a]._webAudio)
                for (var l = o._howls[a]._getSoundIds(), p = 0; p < l.length; p++) {
                  var h = o._howls[a]._soundById(l[p]);
                  h && h._node && (h._node.volume = h._volume * n);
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
          o.ctx || v(), o._muted = n, o.usingWebAudio && o.masterGain.gain.setValueAtTime(n ? 0 : o._volume, e.ctx.currentTime);
          for (var a = 0; a < o._howls.length; a++)
            if (!o._howls[a]._webAudio)
              for (var l = o._howls[a]._getSoundIds(), p = 0; p < l.length; p++) {
                var h = o._howls[a]._soundById(l[p]);
                h && h._node && (h._node.muted = n ? !0 : h._muted);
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
          return n.usingWebAudio && n.ctx && typeof n.ctx.close < "u" && (n.ctx.close(), n.ctx = null, v()), n;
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
          var a = o.canPlayType("audio/mpeg;").replace(/^no$/, ""), l = n._navigator ? n._navigator.userAgent : "", p = l.match(/OPR\/(\d+)/g), h = p && parseInt(p[0].split("/")[1], 10) < 33, u = l.indexOf("Safari") !== -1 && l.indexOf("Chrome") === -1, b = l.match(/Version\/(.*?) /), y = u && b && parseInt(b[1], 10) < 15;
          return n._codecs = {
            mp3: !!(!h && (a || o.canPlayType("audio/mp3;").replace(/^no$/, ""))),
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
              for (var p = 0; p < n._howls.length; p++)
                if (!n._howls[p]._webAudio)
                  for (var h = n._howls[p]._getSoundIds(), u = 0; u < h.length; u++) {
                    var b = n._howls[p]._soundById(h[u]);
                    b && b._node && !b._node._unlocked && (b._node._unlocked = !0, b._node.load());
                  }
              n._autoResume();
              var y = n.ctx.createBufferSource();
              y.buffer = n._scratchBuffer, y.connect(n.ctx.destination), typeof y.start > "u" ? y.noteOn(0) : y.start(0), typeof n.ctx.resume == "function" && n.ctx.resume(), y.onended = function() {
                y.disconnect(0), n._audioUnlocked = !0, document.removeEventListener("touchstart", o, !0), document.removeEventListener("touchend", o, !0), document.removeEventListener("click", o, !0), document.removeEventListener("keydown", o, !0);
                for (var x = 0; x < n._howls.length; x++)
                  n._howls[x]._emit("unlock");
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
          return e.ctx || v(), o._autoplay = n.autoplay || !1, o._format = typeof n.format != "string" ? n.format : [n.format], o._html5 = n.html5 || !1, o._muted = n.mute || !1, o._loop = n.loop || !1, o._pool = n.pool || 5, o._preload = typeof n.preload == "boolean" || n.preload === "metadata" ? n.preload : !0, o._rate = n.rate || 1, o._sprite = n.sprite || {}, o._src = typeof n.src != "string" ? n.src : [n.src], o._volume = n.volume !== void 0 ? n.volume : 1, o._xhr = {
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
            var l, p;
            if (n._format && n._format[a])
              l = n._format[a];
            else {
              if (p = n._src[a], typeof p != "string") {
                n._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              l = /^data:audio\/([^;,]+);/i.exec(p), l || (l = /\.([^.]+)$/.exec(p.split("?", 1)[0])), l && (l = l[1].toLowerCase());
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
              for (var p = 0, h = 0; h < a._sounds.length; h++)
                a._sounds[h]._paused && !a._sounds[h]._ended && (p++, l = a._sounds[h]._id);
              p === 1 ? n = null : l = null;
            }
          }
          var u = l ? a._soundById(l) : a._inactiveSound();
          if (!u)
            return null;
          if (l && !n && (n = u._sprite || "__default"), a._state !== "loaded") {
            u._sprite = n, u._ended = !1;
            var b = u._id;
            return a._queue.push({
              event: "play",
              action: function() {
                a.play(b);
              }
            }), b;
          }
          if (l && !u._paused)
            return o || a._loadQueue("play"), u._id;
          a._webAudio && e._autoResume();
          var y = Math.max(0, u._seek > 0 ? u._seek : a._sprite[n][0] / 1e3), x = Math.max(0, (a._sprite[n][0] + a._sprite[n][1]) / 1e3 - y), E = x * 1e3 / Math.abs(u._rate), T = a._sprite[n][0] / 1e3, S = (a._sprite[n][0] + a._sprite[n][1]) / 1e3;
          u._sprite = n, u._ended = !1;
          var M = function() {
            u._paused = !1, u._seek = y, u._start = T, u._stop = S, u._loop = !!(u._loop || a._sprite[n][2]);
          };
          if (y >= S) {
            a._ended(u);
            return;
          }
          var w = u._node;
          if (a._webAudio) {
            var F = function() {
              a._playLock = !1, M(), a._refreshBuffer(u);
              var _ = u._muted || a._muted ? 0 : u._volume;
              w.gain.setValueAtTime(_, e.ctx.currentTime), u._playStart = e.ctx.currentTime, typeof w.bufferSource.start > "u" ? u._loop ? w.bufferSource.noteGrainOn(0, y, 86400) : w.bufferSource.noteGrainOn(0, y, x) : u._loop ? w.bufferSource.start(0, y, 86400) : w.bufferSource.start(0, y, x), E !== 1 / 0 && (a._endTimers[u._id] = setTimeout(a._ended.bind(a, u), E)), o || setTimeout(function() {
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
                n !== "__default" || u._loop ? a._endTimers[u._id] = setTimeout(a._ended.bind(a, u), E) : (a._endTimers[u._id] = function() {
                  a._ended(u), w.removeEventListener("ended", a._endTimers[u._id], !1);
                }, w.addEventListener("ended", a._endTimers[u._id], !1));
              } catch (A) {
                a._emit("playerror", u._id, A);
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
            var p = o._soundById(a[l]);
            if (p && !p._paused && (p._seek = o.seek(a[l]), p._rateSeek = 0, p._paused = !0, o._stopFade(a[l]), p._node))
              if (o._webAudio) {
                if (!p._node.bufferSource)
                  continue;
                typeof p._node.bufferSource.stop > "u" ? p._node.bufferSource.noteOff(0) : p._node.bufferSource.stop(0), o._cleanBuffer(p._node);
              } else (!isNaN(p._node.duration) || p._node.duration === 1 / 0) && p._node.pause();
            arguments[1] || o._emit("pause", p ? p._id : null);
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
          for (var l = a._getSoundIds(n), p = 0; p < l.length; p++) {
            a._clearTimer(l[p]);
            var h = a._soundById(l[p]);
            h && (h._seek = h._start || 0, h._rateSeek = 0, h._paused = !0, h._ended = !0, a._stopFade(l[p]), h._node && (a._webAudio ? h._node.bufferSource && (typeof h._node.bufferSource.stop > "u" ? h._node.bufferSource.noteOff(0) : h._node.bufferSource.stop(0), a._cleanBuffer(h._node)) : (!isNaN(h._node.duration) || h._node.duration === 1 / 0) && (h._node.currentTime = h._start || 0, h._node.pause(), h._node.duration === 1 / 0 && a._clearSound(h._node))), o || a._emit("stop", h._id));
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
          for (var l = a._getSoundIds(o), p = 0; p < l.length; p++) {
            var h = a._soundById(l[p]);
            h && (h._muted = n, h._interval && a._stopFade(h._id), a._webAudio && h._node ? h._node.gain.setValueAtTime(n ? 0 : h._volume, e.ctx.currentTime) : h._node && (h._node.muted = e._muted ? !0 : n), a._emit("mute", h._id));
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
            var p = n._getSoundIds(), h = p.indexOf(o[0]);
            h >= 0 ? l = parseInt(o[0], 10) : a = parseFloat(o[0]);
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
            for (var b = 0; b < l.length; b++)
              u = n._soundById(l[b]), u && (u._volume = a, o[2] || n._stopFade(l[b]), n._webAudio && u._node && !u._muted ? u._node.gain.setValueAtTime(a, e.ctx.currentTime) : u._node && !u._muted && (u._node.volume = a * e.volume()), n._emit("volume", u._id));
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
          var p = this;
          if (p._state !== "loaded" || p._playLock)
            return p._queue.push({
              event: "fade",
              action: function() {
                p.fade(n, o, a, l);
              }
            }), p;
          n = Math.min(Math.max(0, parseFloat(n)), 1), o = Math.min(Math.max(0, parseFloat(o)), 1), a = parseFloat(a), p.volume(n, l);
          for (var h = p._getSoundIds(l), u = 0; u < h.length; u++) {
            var b = p._soundById(h[u]);
            if (b) {
              if (l || p._stopFade(h[u]), p._webAudio && !b._muted) {
                var y = e.ctx.currentTime, x = y + a / 1e3;
                b._volume = n, b._node.gain.setValueAtTime(n, y), b._node.gain.linearRampToValueAtTime(o, x);
              }
              p._startFadeInterval(b, n, o, a, h[u], typeof l > "u");
            }
          }
          return p;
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
        _startFadeInterval: function(n, o, a, l, p, h) {
          var u = this, b = o, y = a - o, x = Math.abs(y / 0.01), E = Math.max(4, x > 0 ? l / x : l), T = Date.now();
          n._fadeTo = a, n._interval = setInterval(function() {
            var S = (Date.now() - T) / l;
            T = Date.now(), b += y * S, b = Math.round(b * 100) / 100, y < 0 ? b = Math.max(a, b) : b = Math.min(a, b), u._webAudio ? n._volume = b : u.volume(b, n._id, !0), h && (u._volume = b), (a < o && b <= a || a > o && b >= a) && (clearInterval(n._interval), n._interval = null, n._fadeTo = null, u.volume(a, n._id), u._emit("fade", n._id));
          }, E);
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
          var n = this, o = arguments, a, l, p;
          if (o.length === 0)
            return n._loop;
          if (o.length === 1)
            if (typeof o[0] == "boolean")
              a = o[0], n._loop = a;
            else
              return p = n._soundById(parseInt(o[0], 10)), p ? p._loop : !1;
          else o.length === 2 && (a = o[0], l = parseInt(o[1], 10));
          for (var h = n._getSoundIds(l), u = 0; u < h.length; u++)
            p = n._soundById(h[u]), p && (p._loop = a, n._webAudio && p._node && p._node.bufferSource && (p._node.bufferSource.loop = a, a && (p._node.bufferSource.loopStart = p._start || 0, p._node.bufferSource.loopEnd = p._stop, n.playing(h[u]) && (n.pause(h[u], !0), n.play(h[u], !0)))));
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
            var p = n._getSoundIds(), h = p.indexOf(o[0]);
            h >= 0 ? l = parseInt(o[0], 10) : a = parseFloat(o[0]);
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
            for (var b = 0; b < l.length; b++)
              if (u = n._soundById(l[b]), u) {
                n.playing(l[b]) && (u._rateSeek = n.seek(l[b]), u._playStart = n._webAudio ? e.ctx.currentTime : u._playStart), u._rate = a, n._webAudio && u._node && u._node.bufferSource ? u._node.bufferSource.playbackRate.setValueAtTime(a, e.ctx.currentTime) : u._node && (u._node.playbackRate = a);
                var y = n.seek(l[b]), x = (n._sprite[u._sprite][0] + n._sprite[u._sprite][1]) / 1e3 - y, E = x * 1e3 / Math.abs(u._rate);
                (n._endTimers[l[b]] || !u._paused) && (n._clearTimer(l[b]), n._endTimers[l[b]] = setTimeout(n._ended.bind(n, u), E)), n._emit("rate", u._id);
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
            var p = n._getSoundIds(), h = p.indexOf(o[0]);
            h >= 0 ? l = parseInt(o[0], 10) : n._sounds.length && (l = n._sounds[0]._id, a = parseFloat(o[0]));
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
              var b = n.playing(l);
              b && n.pause(l, !0), u._seek = a, u._ended = !1, n._clearTimer(l), !n._webAudio && u._node && !isNaN(u._node.duration) && (u._node.currentTime = a);
              var y = function() {
                b && n.play(l, !0), n._emit("seek", l);
              };
              if (b && !n._webAudio) {
                var x = function() {
                  n._playLock ? setTimeout(x, 0) : y();
                };
                setTimeout(x, 0);
              } else
                y();
            } else if (n._webAudio) {
              var E = n.playing(l) ? e.ctx.currentTime - u._playStart : 0, T = u._rateSeek ? u._rateSeek - u._seek : 0;
              return u._seek + (T + E * Math.abs(u._rate));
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
          var p = !0;
          for (a = 0; a < e._howls.length; a++)
            if (e._howls[a]._src === n._src || n._src.indexOf(e._howls[a]._src) >= 0) {
              p = !1;
              break;
            }
          return c && p && delete c[n._src], e.noAudio = !1, n._state = "unloaded", n._sounds = [], n = null, null;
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
          var p = this, h = p["_on" + n];
          return typeof o == "function" && h.push(l ? { id: a, fn: o, once: l } : { id: a, fn: o }), p;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(n, o, a) {
          var l = this, p = l["_on" + n], h = 0;
          if (typeof o == "number" && (a = o, o = null), o || a)
            for (h = 0; h < p.length; h++) {
              var u = a === p[h].id;
              if (o === p[h].fn && u || !o && u) {
                p.splice(h, 1);
                break;
              }
            }
          else if (n)
            l["_on" + n] = [];
          else {
            var b = Object.keys(l);
            for (h = 0; h < b.length; h++)
              b[h].indexOf("_on") === 0 && Array.isArray(l[b[h]]) && (l[b[h]] = []);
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
          for (var l = this, p = l["_on" + n], h = p.length - 1; h >= 0; h--)
            (!p[h].id || p[h].id === o || n === "load") && (setTimeout((function(u) {
              u.call(this, o, a);
            }).bind(l, p[h].fn), 0), p[h].once && l.off(n, p[h].fn, p[h].id));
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
            var p = (n._stop - n._start) * 1e3 / Math.abs(n._rate);
            o._endTimers[n._id] = setTimeout(o._ended.bind(o, n), p);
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
          n._duration = c[o].duration, g(n);
          return;
        }
        if (/^data:[^;]+;base64,/.test(o)) {
          for (var a = atob(o.split(",")[1]), l = new Uint8Array(a.length), p = 0; p < a.length; ++p)
            l[p] = a.charCodeAt(p);
          f(l.buffer, n);
        } else {
          var h = new XMLHttpRequest();
          h.open(n._xhr.method, o, !0), h.withCredentials = n._xhr.withCredentials, h.responseType = "arraybuffer", n._xhr.headers && Object.keys(n._xhr.headers).forEach(function(u) {
            h.setRequestHeader(u, n._xhr.headers[u]);
          }), h.onload = function() {
            var u = (h.status + "")[0];
            if (u !== "0" && u !== "2" && u !== "3") {
              n._emit("loaderror", null, "Failed loading audio file with status: " + h.status + ".");
              return;
            }
            f(h.response, n);
          }, h.onerror = function() {
            n._webAudio && (n._html5 = !0, n._webAudio = !1, n._sounds = [], delete c[o], n.load());
          }, m(h);
        }
      }, m = function(n) {
        try {
          n.send();
        } catch {
          n.onerror();
        }
      }, f = function(n, o) {
        var a = function() {
          o._emit("loaderror", null, "Decoding audio data failed.");
        }, l = function(p) {
          p && o._sounds.length > 0 ? (c[o._src] = p, g(o, p)) : a();
        };
        typeof Promise < "u" && e.ctx.decodeAudioData.length === 1 ? e.ctx.decodeAudioData(n).then(l).catch(a) : e.ctx.decodeAudioData(n, l, a);
      }, g = function(n, o) {
        o && !n._duration && (n._duration = o.duration), Object.keys(n._sprite).length === 0 && (n._sprite = { __default: [0, n._duration * 1e3] }), n._state !== "loaded" && (n._state = "loaded", n._emit("load"), n._loadQueue());
      }, v = function() {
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
      s.Howler = e, s.Howl = i, typeof ve < "u" ? (ve.HowlerGlobal = t, ve.Howler = e, ve.Howl = i, ve.Sound = r) : typeof window < "u" && (window.HowlerGlobal = t, window.Howler = e, window.Howl = i, window.Sound = r);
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
      }, HowlerGlobal.prototype.orientation = function(e, i, r, c, d, m) {
        var f = this;
        if (!f.ctx || !f.ctx.listener)
          return f;
        var g = f._orientation;
        if (i = typeof i != "number" ? g[1] : i, r = typeof r != "number" ? g[2] : r, c = typeof c != "number" ? g[3] : c, d = typeof d != "number" ? g[4] : d, m = typeof m != "number" ? g[5] : m, typeof e == "number")
          f._orientation = [e, i, r, c, d, m], typeof f.ctx.listener.forwardX < "u" ? (f.ctx.listener.forwardX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardY.setTargetAtTime(i, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardZ.setTargetAtTime(r, Howler.ctx.currentTime, 0.1), f.ctx.listener.upX.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), f.ctx.listener.upY.setTargetAtTime(d, Howler.ctx.currentTime, 0.1), f.ctx.listener.upZ.setTargetAtTime(m, Howler.ctx.currentTime, 0.1)) : f.ctx.listener.setOrientation(e, i, r, c, d, m);
        else
          return g;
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
        for (var d = r._getSoundIds(i), m = 0; m < d.length; m++) {
          var f = r._soundById(d[m]);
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
        for (var m = d._getSoundIds(c), f = 0; f < m.length; f++) {
          var g = d._soundById(m[f]);
          if (g)
            if (typeof e == "number")
              g._pos = [e, i, r], g._node && ((!g._panner || g._panner.pan) && t(g, "spatial"), typeof g._panner.positionX < "u" ? (g._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), g._panner.positionY.setValueAtTime(i, Howler.ctx.currentTime), g._panner.positionZ.setValueAtTime(r, Howler.ctx.currentTime)) : g._panner.setPosition(e, i, r)), d._emit("pos", g._id);
            else
              return g._pos;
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
        for (var m = d._getSoundIds(c), f = 0; f < m.length; f++) {
          var g = d._soundById(m[f]);
          if (g)
            if (typeof e == "number")
              g._orientation = [e, i, r], g._node && (g._panner || (g._pos || (g._pos = d._pos || [0, 0, -0.5]), t(g, "spatial")), typeof g._panner.orientationX < "u" ? (g._panner.orientationX.setValueAtTime(e, Howler.ctx.currentTime), g._panner.orientationY.setValueAtTime(i, Howler.ctx.currentTime), g._panner.orientationZ.setValueAtTime(r, Howler.ctx.currentTime)) : g._panner.setOrientation(e, i, r)), d._emit("orientation", g._id);
            else
              return g._orientation;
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
        for (var m = e._getSoundIds(c), f = 0; f < m.length; f++)
          if (d = e._soundById(m[f]), d) {
            var g = d._pannerAttr;
            g = {
              coneInnerAngle: typeof r.coneInnerAngle < "u" ? r.coneInnerAngle : g.coneInnerAngle,
              coneOuterAngle: typeof r.coneOuterAngle < "u" ? r.coneOuterAngle : g.coneOuterAngle,
              coneOuterGain: typeof r.coneOuterGain < "u" ? r.coneOuterGain : g.coneOuterGain,
              distanceModel: typeof r.distanceModel < "u" ? r.distanceModel : g.distanceModel,
              maxDistance: typeof r.maxDistance < "u" ? r.maxDistance : g.maxDistance,
              refDistance: typeof r.refDistance < "u" ? r.refDistance : g.refDistance,
              rolloffFactor: typeof r.rolloffFactor < "u" ? r.rolloffFactor : g.rolloffFactor,
              panningModel: typeof r.panningModel < "u" ? r.panningModel : g.panningModel
            };
            var v = d._panner;
            v || (d._pos || (d._pos = e._pos || [0, 0, -0.5]), t(d, "spatial"), v = d._panner), v.coneInnerAngle = g.coneInnerAngle, v.coneOuterAngle = g.coneOuterAngle, v.coneOuterGain = g.coneOuterGain, v.distanceModel = g.distanceModel, v.maxDistance = g.maxDistance, v.refDistance = g.refDistance, v.rolloffFactor = g.rolloffFactor, v.panningModel = g.panningModel;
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
  }(De)), De;
}
var Ne = oi();
const bt = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
function ri(s) {
  const t = [];
  for (const e of s.split(/\r?\n/)) {
    const i = [...e.matchAll(bt)], r = e.replace(bt, "").trim();
    if (!(!r || i.length === 0))
      for (const c of i) {
        const d = Number(c[1]), m = Number(c[2]), f = c[3] ?? "0", g = Number(f) / 10 ** f.length;
        t.push({ time: d * 60 + m + g, text: r });
      }
  }
  return t.sort((e, i) => e.time - i.time);
}
function si(s, t) {
  let e = -1;
  for (let i = 0; i < s.length && !((s[i]?.time ?? Number.POSITIVE_INFINITY) > t); i += 1)
    e = i;
  return e;
}
class ai {
  constructor(t) {
    this.config = t, this.state = Bn(t.initialVolume, t.order), Ne.Howler.volume(this.state.volume), this.root.id = "ff-music-player", this.root.className = "ff-music-player", this.root.dataset.i18nAttr = "aria-label:music.title", this.root.innerHTML = `
      <button class="ff-music-cover" type="button" data-action="expand" data-i18n-attr="aria-label:music.togglePlaylist">
        <img data-i18n-attr="alt:music.coverAlt" src="/blog/media/takina/avatar.png">
      </button>
      <div class="ff-music-main">
        <div class="ff-music-meta"><strong data-i18n="music.title"></strong><span data-i18n="music.hint"></span></div>
        <div class="ff-music-lyric" aria-live="polite" data-i18n="music.ready"></div>
        <input class="ff-music-progress" type="range" min="0" max="1000" value="0" data-i18n-attr="aria-label:music.progress">
        <div class="ff-music-controls">
          <button type="button" data-action="previous" data-i18n-attr="aria-label:music.previous">${I.skipBack}</button>
          <button type="button" data-action="toggle">${I.play}</button>
          <button type="button" data-action="next" data-i18n-attr="aria-label:music.next">${I.skipForward}</button>
          <button type="button" data-action="order" data-i18n-attr="aria-label:music.order.toggle">${I.repeat}</button>
          <input class="ff-music-volume" type="range" min="0" max="100" data-i18n-attr="aria-label:music.volume">
        </div>
      </div>
      <div class="ff-music-list" data-i18n-attr="aria-label:music.playlist"></div>`, this.renderLocale(), this.unsubscribeLocale = ce(() => this.renderLocale()), document.body.append(this.root), this.alignToSidebar(), window.addEventListener("resize", this.onResize), this.bind(), this.loadPlaylist();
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
      this.state.volume = Number(e.target.value) / 100, Ne.Howler.volume(this.state.volume), this.persist();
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
    this.sound = new Ne.Howl({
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
      this.lyrics = ri(r);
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
    const e = ci(this.currentIndex, this.tracks.length, this.state.order, t);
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
    ae(this.root), this.renderToggle(), this.renderOrder(), this.sound && this.renderLyric(Number(this.sound.seek() ?? 0)), this.emit();
  }
  renderToggle(t = this.sound?.playing() ?? !1) {
    const e = this.root.querySelector("[data-action=toggle]");
    e && (e.innerHTML = t ? I.pause : I.play, e.setAttribute("aria-label", L(t ? "media.pause" : "media.play")));
  }
  renderOrder() {
    const t = this.root.querySelector("[data-action=order]"), e = L(`music.order.${this.state.order}`);
    if (!t) return;
    const i = {
      loop: I.repeat,
      single: I.repeatOne,
      random: I.shuffle,
      list: I.listOrdered
    };
    t.innerHTML = i[this.state.order], t.title = L("music.order.current", { mode: e });
  }
  renderLyric(t) {
    const e = this.root.querySelector(".ff-music-lyric");
    if (!e) return;
    delete e.dataset.i18n;
    const i = this.lyrics[si(this.lyrics, t)]?.text;
    e.textContent = i ?? (this.lyrics.length ? "♪" : L("music.instrumental"));
  }
  snapshot() {
    const t = this.tracks[this.currentIndex];
    return {
      title: t?.title ?? L("music.title"),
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
    $n({ ...this.state, seek: Number(this.sound?.seek() ?? 0) });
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
function ci(s, t, e, i, r = Math.random) {
  return t <= 0 ? -1 : e === "single" && i ? s : e === "random" ? Math.floor(r() * t) : s + 1 < t ? s + 1 : e === "list" && i ? -1 : 0;
}
class li {
  constructor(t) {
    this.toolbar = t;
    const e = /^#write=(\d{4,5})\.([\da-f-]{36})$/.exec(location.hash), i = e?.[1] ?? sessionStorage.getItem("ff-writer-port");
    !i || !/^\d{4,5}$/.test(i) || +i < 1024 || +i > 65535 || (e && history.replaceState(
      history.state,
      "",
      location.pathname + location.search
    ), this.origin = "http://127.0.0.1:" + i, this.frame.title = "文章编辑器", this.frame.className = "ff-writer", this.frame.hidden = !0, this.frame.referrerPolicy = "no-referrer", this.frame.src = this.origin + "/" + (e ? "#" + e[2] : ""), this.button.className = "ff-nav-btn ff-write-button", this.button.type = "button", this.button.onclick = () => this.toggle(this.frame.hidden), window.addEventListener("message", this.receive), document.body.append(this.frame), this.observer.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme"]
    }));
  }
  button = document.createElement("button");
  frame = document.createElement("iframe");
  observer = new MutationObserver(() => this.sync());
  origin = "";
  ready = !1;
  receive = (t) => {
    t.origin !== this.origin || t.source !== this.frame.contentWindow || (t.data === "writer-ready" ? (this.ready = !0, sessionStorage.setItem("ff-writer-port", new URL(this.origin).port), this.toolbar.prepend(this.button), this.sync(), this.refresh()) : t.data === "writer-close" ? this.toggle(!1) : t.data === "writer-locked" && sessionStorage.removeItem("ff-writer-port"));
  };
  get slug() {
    return location.pathname.match(
      /\/posts\/([a-z0-9_-]+)\/?(?:index\.html)?$/
    )?.[1] ?? "";
  }
  refresh() {
    this.ready && (this.button.textContent = this.slug ? "编辑本文" : "写文章", this.button.title = this.button.textContent, this.button.setAttribute("aria-label", this.button.title), this.toggle(!1));
  }
  sync() {
    if (!this.ready) return;
    const t = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    this.frame.contentWindow?.postMessage(
      { type: "writer-theme", theme: t },
      this.origin
    );
  }
  toggle(t) {
    this.frame.hidden = !t, document.documentElement.classList.toggle("ff-writing", t), this.button.setAttribute("aria-expanded", String(t)), t && (this.frame.contentWindow?.postMessage(
      { type: "writer-open", slug: this.slug },
      this.origin
    ), this.frame.focus());
  }
  destroy() {
    this.origin && (this.toggle(!1), this.observer.disconnect(), window.removeEventListener("message", this.receive), this.button.remove(), this.frame.remove());
  }
}
const di = "(max-width: 768px)";
function vt(s) {
  const t = s.replace(/\/index\.html$/i, "/");
  return t.endsWith("/") ? t : `${t}/`;
}
class ui {
  constructor(t, e) {
    this.handlers = e, this.basePrefix = t.replace(/\/$/, "");
    const i = `${this.basePrefix}/feed.xml`;
    this.langBtn.type = "button", this.langBtn.className = "ff-nav-btn ff-nav-lang", this.langBtn.dataset.navAction = "lang", this.langBtn.innerHTML = I.languages, this.langBtn.addEventListener("click", this.onLangClick), this.root.className = "ff-nav-actions", this.root.innerHTML = `
      <a class="ff-nav-btn ff-nav-rss" href="${i}">${I.rss}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${I.bookOpen}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false">${I.moonStar}</button>
      <span class="ff-nav-divider" aria-hidden="true"></span>
    `, this.root.addEventListener("click", this.onRootClick), this.writer = new li(this.root), this.menuBtn.type = "button", this.menuBtn.className = "ff-nav-btn ff-nav-mobile-menu", this.menuBtn.dataset.navAction = "mobile-menu", this.menuBtn.setAttribute("aria-expanded", "false"), this.menuBtn.setAttribute("aria-controls", "ff-mobile-dropdown"), this.menuBtn.innerHTML = I.menu, this.menuBtn.addEventListener("click", this.onMenuToggle), this.dropdown.id = "ff-mobile-dropdown", this.dropdown.className = "ff-mobile-dropdown", this.dropdown.hidden = !0, this.dropdown.innerHTML = `
      <nav class="ff-mobile-dd-nav">
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/" data-dd-nav="home"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/archives/" data-dd-nav="articles"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/projects/" data-dd-nav="projects"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/links/" data-dd-nav="community"></a>
        <a class="ff-mobile-dd-link" href="${this.basePrefix}/about/" data-dd-nav="profile"></a>
      </nav>
      <div class="ff-mobile-dd-tools">
        <button type="button" class="ff-mobile-dd-item" data-dd-action="minimal" aria-pressed="false">${I.bookOpen}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="search">${I.search}<span class="ff-mobile-dd-label"></span></button>
        <button type="button" class="ff-mobile-dd-item" data-dd-action="random">${I.compass}<span class="ff-mobile-dd-label"></span></button>
        <a class="ff-mobile-dd-item" href="${i}" data-dd-action="rss">${I.rss}<span class="ff-mobile-dd-label"></span></a>
        <button type="button" class="ff-mobile-dd-item ff-mobile-dd-wide" data-dd-action="top">${I.arrowUp}<span class="ff-mobile-dd-label"></span></button>
      </div>
    `, this.dropdown.addEventListener("click", this.onDropdownClick), this.unsubscribeLocale = ce(() => this.syncLabels()), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), this.mobileQuery.addEventListener("change", this.onViewportChange), document.addEventListener("click", this.onDocumentClick), document.addEventListener("keydown", this.onKeyDown), this.refresh();
  }
  root = document.createElement("div");
  langBtn = document.createElement("button");
  menuBtn = document.createElement("button");
  dropdown = document.createElement("div");
  mobileQuery = window.matchMedia(di);
  unsubscribeLocale;
  themeObserver;
  minimal = !1;
  menuOpen = !1;
  basePrefix;
  writer;
  refresh() {
    this.writer.refresh();
    const t = document.getElementById("nav"), e = document.getElementById("nav-right");
    !t || !e || (this.root.parentElement !== e && e.prepend(this.root), this.menuBtn.parentElement !== e && e.append(this.menuBtn), this.dropdown.parentElement !== t && t.append(this.dropdown), this.placeLangButton(), this.closeDropdown(), this.syncActiveRoute(), this.syncLabels());
  }
  syncMinimal(t) {
    this.minimal = t;
    const e = L(t ? "nav.minimalOff" : "nav.minimalOn"), i = this.root.querySelector('[data-nav-action="minimal"]');
    i && (i.setAttribute("aria-pressed", String(t)), i.classList.toggle("is-active", t), i.setAttribute("aria-label", e), i.title = e);
    const r = this.dropdown.querySelector('[data-dd-action="minimal"]');
    r && (r.setAttribute("aria-pressed", String(t)), r.classList.toggle("is-active", t), r.setAttribute("aria-label", e));
  }
  destroy() {
    this.writer.destroy(), this.unsubscribeLocale(), this.themeObserver.disconnect(), this.mobileQuery.removeEventListener("change", this.onViewportChange), document.removeEventListener("click", this.onDocumentClick), document.removeEventListener("keydown", this.onKeyDown), this.langBtn.remove(), this.menuBtn.remove(), this.dropdown.remove(), this.root.remove();
  }
  placeLangButton() {
    const t = document.getElementById("nav-left");
    this.mobileQuery.matches && t ? this.langBtn.parentElement !== t && t.prepend(this.langBtn) : this.langBtn.parentElement !== this.root && this.root.prepend(this.langBtn);
  }
  syncActiveRoute() {
    const t = vt(window.location.pathname);
    this.dropdown.querySelectorAll(".ff-mobile-dd-link").forEach((e) => {
      const i = vt(new URL(e.href, window.location.origin).pathname), c = e.dataset.ddNav === "home" ? t === i : t.startsWith(i);
      e.classList.toggle("is-active", c), c ? e.setAttribute("aria-current", "page") : e.removeAttribute("aria-current");
    });
  }
  syncLabels() {
    const t = L("nav.switchLang");
    this.langBtn.setAttribute("aria-label", t), this.langBtn.title = t, this.dropdown.querySelector(".ff-mobile-dd-nav")?.setAttribute("aria-label", L("footer.navigation"));
    const e = this.root.querySelector(".ff-nav-rss");
    if (e) {
      const c = L("nav.rss");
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
      const m = this.dropdown.querySelector(`[data-dd-nav="${c}"]`);
      m && (m.textContent = L(d));
    }
    const r = [
      ["minimal", "nav.minimalShort"],
      ["search", "nav.searchShort"],
      ["random", "nav.randomShort"],
      ["rss", "nav.rssShort"],
      ["top", "nav.backToTop"]
    ];
    for (const [c, d] of r) {
      const m = this.dropdown.querySelector(`[data-dd-action="${c}"] .ff-mobile-dd-label`);
      m && (m.textContent = L(d));
    }
    this.syncMenuState(), this.syncMinimal(this.minimal), this.syncTheme();
  }
  syncTheme() {
    const t = document.documentElement.getAttribute("data-theme") === "dark", e = this.root.querySelector('[data-nav-action="theme"]');
    if (!e) return;
    e.innerHTML = t ? I.sunMedium : I.moonStar, e.setAttribute("aria-pressed", String(t));
    const i = L(t ? "dock.theme.toLight" : "dock.theme.toDark");
    e.setAttribute("aria-label", i), e.title = i;
  }
  syncMenuState() {
    this.menuBtn.innerHTML = this.menuOpen ? I.close : I.menu, this.menuBtn.classList.toggle("is-active", this.menuOpen), this.menuBtn.setAttribute("aria-expanded", String(this.menuOpen));
    const t = L(this.menuOpen ? "nav.menuClose" : "nav.menuOpen");
    this.menuBtn.setAttribute("aria-label", t), this.menuBtn.title = t, this.dropdown.hidden = !this.menuOpen;
  }
  closeDropdown() {
    this.menuOpen && (this.menuOpen = !1, this.syncMenuState());
  }
  onViewportChange = () => {
    this.placeLangButton(), this.mobileQuery.matches || this.closeDropdown();
  };
  onLangClick = () => {
    const t = ne().toLowerCase().startsWith("zh") ? "en" : "zh-CN";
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
class fi {
  unsubscribeLocale;
  constructor() {
    document.addEventListener("click", this.onClick), this.unsubscribeLocale = ce((t) => {
      this.sync(this.normalizeLang(t));
    }), this.refresh();
  }
  refresh() {
    const e = this.langFromHash() ?? this.normalizeLang(ne());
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
        const m = document.getElementById(c)?.closest("[data-post-lang]");
        e.hidden = !!m?.hidden;
      }
  }
}
class pi {
  constructor(t, e) {
    this.settings = t, this.onChange = e, this.root.className = "ff-settings", this.root.innerHTML = `
      <button class="ff-settings-trigger" type="button" data-i18n-attr="aria-label:settings.trigger" aria-expanded="false">${I.slidersHorizontal}</button>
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
      </div>`, ae(this.root), this.renderLocales(), document.body.append(this.root), this.sync(), this.bind(), this.disposers.push(
      ce(() => {
        ae(this.root), this.renderLocales();
      }),
      Vn(() => this.renderLocales())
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
        r || (i.value = ne());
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
    })), e.value = ne();
  }
  commit() {
    Cn(this.settings), this.sync(), this.onChange({ ...this.settings });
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
const hi = ["title", "heotip", "alt"], mi = [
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
], gi = ["time.justNow", "time.minutesAgo", "time.hoursAgo", "time.daysAgo", "time.monthsAgo"], bi = [
  {
    selector: "#nav .menus_items a.site-page, #sidebar-menus .menus_items a.site-page",
    label: ":scope > span",
    keys: mi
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
  { selector: "#aside-content .webinfo-item time, #recent-posts .post-meta-date time", keys: gi },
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
function vi(s) {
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
function yi(s, t) {
  const e = Ee(s);
  if (e)
    for (const i of t) {
      const { regex: r, names: c } = vi(i), d = r.exec(e);
      if (d)
        return c.length ? { key: i, params: Object.fromEntries(c.map((m, f) => [m, d[f + 1]])) } : { key: i };
    }
}
function _i(s, t) {
  if (!t.attributesOnly) {
    if (t.label) {
      const e = s.querySelector(t.label);
      if (e) return e;
    }
    return s.children.length ? [...s.childNodes].find((e) => e.nodeType === Node.TEXT_NODE && !!e.textContent?.trim()) : s;
  }
}
function wi(s, t, e) {
  return t !== "text" ? s.getAttribute(t) : e?.textContent ?? null;
}
function ki(s, t, e, i) {
  t !== "text" ? s.setAttribute(t, e) : i && (i.textContent = e);
}
function xi(s) {
  return `data-theme-i18n-${s}`;
}
function Si(s, t, e) {
  return ne() !== "en" || String(e?.count ?? "") !== "1" ? t : s === "time.minutesAgo" ? t.replace(/\bminutes\b/, "minute") : s === "time.hoursAgo" ? t.replace(/\bhours\b/, "hour") : s === "time.daysAgo" || s === "aside.daysUnit" ? t.replace(/\bdays\b/, "day") : s === "time.monthsAgo" ? t.replace(/\bmonths\b/, "month") : t;
}
function _t(s, t, e, i) {
  const r = wi(s, t, i);
  if (r === null) return;
  const c = Ee(r), d = Le.get(s)?.get(t), m = xi(t);
  let f = s.getAttribute(m), g = Ai(s.getAttribute(`${m}-params`));
  if (!f || d !== c) {
    const o = yi(c, e);
    if (o)
      f = o.key, g = o.params, s.setAttribute(m, f), g ? s.setAttribute(`${m}-params`, JSON.stringify(g)) : s.removeAttribute(`${m}-params`);
    else if (d !== void 0 || !f || !(f in me)) {
      s.removeAttribute(m), s.removeAttribute(`${m}-params`), Le.get(s)?.delete(t);
      return;
    }
  }
  const v = Si(f, L(f, g), g);
  r !== v && ki(s, t, v, i);
  let n = Le.get(s);
  n || Le.set(s, n = /* @__PURE__ */ new Map()), n.set(t, Ee(v));
}
function Ai(s) {
  if (s)
    try {
      return JSON.parse(s);
    } catch {
      return;
    }
}
function wt(s = document) {
  for (const t of bi)
    for (const e of s.querySelectorAll(t.selector)) {
      const i = _i(e, t);
      i && _t(e, "text", t.keys, i);
      for (const r of hi) _t(e, r, t.keys);
    }
}
const Ti = "#sayhi, #runtimeshow, .webinfo-item time, .post-meta-date time";
class Mi {
  observer = new MutationObserver(() => this.schedule());
  scheduled = !1;
  refresh() {
    wt(), document.querySelectorAll(".ff-pages-comments, .ff-post-reading-meta, .ff-archive-heading").forEach(ae), document.querySelectorAll("#card-toc .item-headline > span").forEach((t) => {
      t.textContent = L("post.toc");
    }), this.observer.disconnect();
    for (const t of document.querySelectorAll(Ti))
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
function Li(s) {
  if (!s || typeof s != "object") return;
  const t = s, e = (c) => {
    if (typeof c != "number" && !(typeof c == "string" && /^\d+$/.test(c))) return;
    const d = Number(c);
    return Number.isSafeInteger(d) && d >= 0 ? d : void 0;
  }, i = e(t.busuanzi_today_pv), r = e(t.busuanzi_site_pv);
  if (!(i === void 0 || r === void 0 || r < i))
    return { today: i, total: r };
}
class Ei {
  page;
  counts;
  status = "loading";
  request;
  unsubscribe = ce(() => this.render());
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
      const m = Li(await d.json());
      if (!m) throw new Error("Invalid visit counts");
      this.request === i && (this.counts = m, this.status = "ready");
    }).catch(() => {
      this.request === i && (this.counts = void 0, this.status = "unavailable");
    }).finally(() => {
      window.clearTimeout(r), this.request === i && this.render();
    });
  }
  render() {
    const t = document.querySelector("[data-visit-stats]");
    if (t) {
      ae(t), t.dataset.status = this.status, t.title = L(`visits.${this.status}`), t.setAttribute("aria-busy", String(this.status === "loading"));
      for (const e of ["today", "total"]) {
        const i = t.querySelector(`[data-visit-${e}]`);
        i && (i.textContent = this.counts ? new Intl.NumberFormat(ne()).format(this.counts[e]) : "—");
      }
    }
  }
  destroy() {
    this.unsubscribe(), this.request?.abort(), this.request = void 0;
  }
}
class Ii {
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
    this.settings = Pn(e), this.applyMinimalState(), this.background = new Mn(
      t,
      this.effectiveBackgroundSettings(),
      () => this.settingsPanel?.setVideoFallback()
    ), t.music.enabled && (this.music = new ai(t.music)), this.settingsPanel = new pi({ ...this.settings }, (i) => this.applySettings(i)), this.dock = new Zn({
      toggleBackground: () => this.toggleBackground(),
      toggleCompanion: () => this.toggleCompanion()
    }, this.music), this.dock.onMove(() => this.live2d?.followPerch()), this.navActions = new ui(t.site.homePath, {
      toggleMinimal: () => this.toggleMinimal()
    }), this.navActions.syncMinimal(!!this.settings.minimal), this.bento = new Xn(t.site.homePath, this.music, t.projects), this.themeI18n.refresh(), this.bento.refresh(), this.giscus = new ii(t.giscus), this.syncDock(), this.applyEffects(), this.applyLive2D(), this.bindLifecycle(), this.postBilingual.refresh(), this.visitStats.refresh(), this.disposers.push(ce(() => {
      ti(), this.themeI18n.refresh(), this.bento.refreshPosts();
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
  themeI18n = new Mi();
  postBilingual = new fi();
  visitStats = new Ei();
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
    const m = document.createElement("a");
    m.className = "ff-quote-source", m.target = "_blank", m.rel = "noopener noreferrer", e.append(i, c, r, m), We(e, d), t.prepend(e);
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
    Dn(), this.settingsPanel.patch({ live2d: !0, effects: !0, minimal: !1 });
  }
  applyEffects() {
    this.effects?.stop(), this.effects = void 0, !(this.settings.minimal || !this.settings.effects || this.reducedMotion || this.isMobile) && (this.effects = new ni(this.config), this.effects.start());
  }
  async applyLive2D() {
    const t = ++this.live2dGeneration;
    if (!(this.settings.minimal || !this.settings.live2d || !this.settings.effects || !this.config.live2d.enabled || this.reducedMotion || this.isMobile && !this.config.mobile.live2d))
      try {
        const { Live2DManager: e } = await import("./live2d-CvTZJ9wg.js");
        if (t !== this.live2dGeneration) return;
        this.live2d = new e(this.config.live2d, { perch: () => this.dock.anchor() }), await this.live2d.start();
      } catch (e) {
        console.warn(L("live2d.unavailable"), e);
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
      await Un(t.i18n), window.__fireflyEnhancements = new Ii(t), document.documentElement.classList.add("ff-enhancements-ready");
    } catch (s) {
      console.error(L("app.initFailed"), s);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => void kt(), { once: !0 }) : kt();
export {
  Fn as C,
  Dn as c,
  ne as g,
  mt as i,
  ce as o,
  L as t
};
