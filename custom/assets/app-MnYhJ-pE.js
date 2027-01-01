function Ue(a) {
  return typeof a == "number";
}
function Re(a) {
  return typeof a == "string";
}
function Ie(a) {
  return typeof a == "boolean";
}
function lt(a) {
  return Object.prototype.toString.call(a) === "[object Object]";
}
function R(a) {
  return Math.abs(a);
}
function Xe(a) {
  return Math.sign(a);
}
function we(a, t) {
  return R(a - t);
}
function Wt(a, t) {
  if (a === 0 || t === 0 || R(a) <= R(t)) return 0;
  const e = we(R(a), R(t));
  return R(e / a);
}
function Ut(a) {
  return Math.round(a * 100) / 100;
}
function ke(a) {
  return xe(a).map(Number);
}
function Z(a) {
  return a[Ae(a)];
}
function Ae(a) {
  return Math.max(0, a.length - 1);
}
function Ye(a, t) {
  return t === Ae(a);
}
function dt(a, t = 0) {
  return Array.from(Array(a), (e, i) => t + i);
}
function xe(a) {
  return Object.keys(a);
}
function xt(a, t) {
  return [a, t].reduce((e, i) => (xe(i).forEach((r) => {
    const c = e[r], l = i[r], h = lt(c) && lt(l);
    e[r] = h ? xt(c, l) : l;
  }), e), {});
}
function je(a, t) {
  return typeof t.MouseEvent < "u" && a instanceof t.MouseEvent;
}
function Xt(a, t) {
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
  function l(f, g) {
    return Re(a) ? e[a](f) : a(t, f, g);
  }
  return {
    measure: l
  };
}
function Se() {
  let a = [];
  function t(r, c, l, h = {
    passive: !0
  }) {
    let f;
    if ("addEventListener" in r)
      r.addEventListener(c, l, h), f = () => r.removeEventListener(c, l, h);
    else {
      const g = r;
      g.addListener(l), f = () => g.removeListener(l);
    }
    return a.push(f), i;
  }
  function e() {
    a = a.filter((r) => r());
  }
  const i = {
    add: t,
    clear: e
  };
  return i;
}
function Yt(a, t, e, i) {
  const r = Se(), c = 1e3 / 60;
  let l = null, h = 0, f = 0;
  function g() {
    r.add(a, "visibilitychange", () => {
      a.hidden && d();
    });
  }
  function v() {
    s(), r.clear();
  }
  function n(m) {
    if (!f) return;
    l || (l = m, e(), e());
    const u = m - l;
    for (l = m, h += u; h >= c; )
      e(), h -= c;
    const b = h / c;
    i(b), f && (f = t.requestAnimationFrame(n));
  }
  function o() {
    f || (f = t.requestAnimationFrame(n));
  }
  function s() {
    t.cancelAnimationFrame(f), l = null, h = 0, f = 0;
  }
  function d() {
    l = null, h = 0;
  }
  return {
    init: g,
    destroy: v,
    start: o,
    stop: s,
    update: e,
    render: i
  };
}
function Qt(a, t) {
  const e = t === "rtl", i = a === "y", r = i ? "y" : "x", c = i ? "x" : "y", l = !i && e ? -1 : 1, h = v(), f = n();
  function g(d) {
    const {
      height: p,
      width: m
    } = d;
    return i ? p : m;
  }
  function v() {
    return i ? "top" : e ? "right" : "left";
  }
  function n() {
    return i ? "bottom" : e ? "left" : "right";
  }
  function o(d) {
    return d * l;
  }
  return {
    scroll: r,
    cross: c,
    startEdge: h,
    endEdge: f,
    measureSize: g,
    direction: o
  };
}
function pe(a = 0, t = 0) {
  const e = R(a - t);
  function i(g) {
    return g < a;
  }
  function r(g) {
    return g > t;
  }
  function c(g) {
    return i(g) || r(g);
  }
  function l(g) {
    return c(g) ? i(g) ? a : t : g;
  }
  function h(g) {
    return e ? g - e * Math.ceil((g - t) / e) : g;
  }
  return {
    length: e,
    max: t,
    min: a,
    constrain: l,
    reachedAny: c,
    reachedMax: r,
    reachedMin: i,
    removeOffset: h
  };
}
function St(a, t, e) {
  const {
    constrain: i
  } = pe(0, a), r = a + 1;
  let c = l(t);
  function l(o) {
    return e ? R((r + o) % r) : i(o);
  }
  function h() {
    return c;
  }
  function f(o) {
    return c = l(o), n;
  }
  function g(o) {
    return v().set(h() + o);
  }
  function v() {
    return St(a, h(), e);
  }
  const n = {
    get: h,
    set: f,
    add: g,
    clone: v
  };
  return n;
}
function Jt(a, t, e, i, r, c, l, h, f, g, v, n, o, s, d, p, m, u, b) {
  const {
    cross: y,
    direction: _
  } = a, T = ["INPUT", "SELECT", "TEXTAREA"], A = {
    passive: !1
  }, k = Se(), M = Se(), x = pe(50, 225).constrain(s.measure(20)), D = {
    mouse: 300,
    touch: 400
  }, C = {
    mouse: 500,
    touch: 600
  }, V = d ? 43 : 25;
  let X = !1, w = 0, L = 0, P = !1, B = !1, O = !1, $ = !1;
  function q(S) {
    if (!b) return;
    function F(Q) {
      (Ie(b) || b(S, Q)) && ge(Q);
    }
    const G = t;
    k.add(G, "dragstart", (Q) => Q.preventDefault(), A).add(G, "touchmove", () => {
    }, A).add(G, "touchend", () => {
    }).add(G, "touchstart", F).add(G, "mousedown", F).add(G, "touchcancel", Y).add(G, "contextmenu", Y).add(G, "click", oe, !0);
  }
  function H() {
    k.clear(), M.clear();
  }
  function j() {
    const S = $ ? e : t;
    M.add(S, "touchmove", J, A).add(S, "touchend", Y).add(S, "mousemove", J, A).add(S, "mouseup", Y);
  }
  function W(S) {
    const F = S.nodeName || "";
    return T.includes(F);
  }
  function U() {
    return (d ? C : D)[$ ? "mouse" : "touch"];
  }
  function ie(S, F) {
    const G = n.add(Xe(S) * -1), Q = v.byDistance(S, !d).distance;
    return d || R(S) < x ? Q : m && F ? Q * 0.5 : v.byIndex(G.get(), 0).distance;
  }
  function ge(S) {
    const F = je(S, i);
    $ = F, O = d && F && !S.buttons && X, X = we(r.get(), l.get()) >= 2, !(F && S.button !== 0) && (W(S.target) || (P = !0, c.pointerDown(S), g.useFriction(0).useDuration(0), r.set(l), j(), w = c.readPoint(S), L = c.readPoint(S, y), o.emit("pointerDown")));
  }
  function J(S) {
    if (!je(S, i) && S.touches.length >= 2) return Y(S);
    const G = c.readPoint(S), Q = c.readPoint(S, y), te = we(G, w), re = we(Q, L);
    if (!B && !$ && (!S.cancelable || (B = te > re, !B)))
      return Y(S);
    const de = c.pointerMove(S);
    te > p && (O = !0), g.useFriction(0.3).useDuration(0.75), h.start(), r.add(_(de)), S.preventDefault();
  }
  function Y(S) {
    const G = v.byDistance(0, !1).index !== n.get(), Q = c.pointerUp(S) * U(), te = ie(_(Q), G), re = Wt(Q, te), de = V - 10 * re, le = u + re / 50;
    B = !1, P = !1, M.clear(), g.useDuration(de).useFriction(le), f.distance(te, !d), $ = !1, o.emit("pointerUp");
  }
  function oe(S) {
    O && (S.stopPropagation(), S.preventDefault(), O = !1);
  }
  function K() {
    return P;
  }
  return {
    init: q,
    destroy: H,
    pointerDown: K
  };
}
function Kt(a, t) {
  let i, r;
  function c(n) {
    return n.timeStamp;
  }
  function l(n, o) {
    const d = `client${(o || a.scroll) === "x" ? "X" : "Y"}`;
    return (je(n, t) ? n : n.touches[0])[d];
  }
  function h(n) {
    return i = n, r = n, l(n);
  }
  function f(n) {
    const o = l(n) - l(r), s = c(n) - c(i) > 170;
    return r = n, s && (i = n), o;
  }
  function g(n) {
    if (!i || !r) return 0;
    const o = l(r) - l(i), s = c(n) - c(i), d = c(n) - c(r) > 170, p = o / s;
    return s && !d && R(p) > 0.1 ? p : 0;
  }
  return {
    pointerDown: h,
    pointerMove: f,
    pointerUp: g,
    readPoint: l
  };
}
function Zt() {
  function a(e) {
    const {
      offsetTop: i,
      offsetLeft: r,
      offsetWidth: c,
      offsetHeight: l
    } = e;
    return {
      top: i,
      right: r + c,
      bottom: i + l,
      left: r,
      width: c,
      height: l
    };
  }
  return {
    measure: a
  };
}
function en(a) {
  function t(i) {
    return a * (i / 100);
  }
  return {
    measure: t
  };
}
function tn(a, t, e, i, r, c, l) {
  const h = [a].concat(i);
  let f, g, v = [], n = !1;
  function o(m) {
    return r.measureSize(l.measure(m));
  }
  function s(m) {
    if (!c) return;
    g = o(a), v = i.map(o);
    function u(b) {
      for (const y of b) {
        if (n) return;
        const _ = y.target === a, T = i.indexOf(y.target), A = _ ? g : v[T], k = o(_ ? a : i[T]);
        if (R(k - A) >= 0.5) {
          m.reInit(), t.emit("resize");
          break;
        }
      }
    }
    f = new ResizeObserver((b) => {
      (Ie(c) || c(m, b)) && u(b);
    }), e.requestAnimationFrame(() => {
      h.forEach((b) => f.observe(b));
    });
  }
  function d() {
    n = !0, f && f.disconnect();
  }
  return {
    init: s,
    destroy: d
  };
}
function nn(a, t, e, i, r, c) {
  let l = 0, h = 0, f = r, g = c, v = a.get(), n = 0;
  function o() {
    const A = i.get() - a.get(), k = !f;
    let M = 0;
    return k ? (l = 0, e.set(i), a.set(i), M = A) : (e.set(a), l += A / f, l *= g, v += l, a.add(l), M = v - n), h = Xe(M), n = v, T;
  }
  function s() {
    const A = i.get() - t.get();
    return R(A) < 1e-3;
  }
  function d() {
    return f;
  }
  function p() {
    return h;
  }
  function m() {
    return l;
  }
  function u() {
    return y(r);
  }
  function b() {
    return _(c);
  }
  function y(A) {
    return f = A, T;
  }
  function _(A) {
    return g = A, T;
  }
  const T = {
    direction: p,
    duration: d,
    velocity: m,
    seek: o,
    settled: s,
    useBaseFriction: b,
    useBaseDuration: u,
    useFriction: _,
    useDuration: y
  };
  return T;
}
function on(a, t, e, i, r) {
  const c = r.measure(10), l = r.measure(50), h = pe(0.1, 0.99);
  let f = !1;
  function g() {
    return !(f || !a.reachedAny(e.get()) || !a.reachedAny(t.get()));
  }
  function v(s) {
    if (!g()) return;
    const d = a.reachedMin(t.get()) ? "min" : "max", p = R(a[d] - t.get()), m = e.get() - t.get(), u = h.constrain(p / l);
    e.subtract(m * u), !s && R(m) < c && (e.set(a.constrain(e.get())), i.useDuration(25).useBaseFriction());
  }
  function n(s) {
    f = !s;
  }
  return {
    shouldConstrain: g,
    constrain: v,
    toggleActive: n
  };
}
function rn(a, t, e, i, r) {
  const c = pe(-t + a, 0), l = n(), h = v(), f = o();
  function g(d, p) {
    return we(d, p) <= 1;
  }
  function v() {
    const d = l[0], p = Z(l), m = l.lastIndexOf(d), u = l.indexOf(p) + 1;
    return pe(m, u);
  }
  function n() {
    return e.map((d, p) => {
      const {
        min: m,
        max: u
      } = c, b = c.constrain(d), y = !p, _ = Ye(e, p);
      return y ? u : _ || g(m, b) ? m : g(u, b) ? u : b;
    }).map((d) => parseFloat(d.toFixed(3)));
  }
  function o() {
    if (t <= a + r) return [c.max];
    if (i === "keepSnaps") return l;
    const {
      min: d,
      max: p
    } = h;
    return l.slice(d, p);
  }
  return {
    snapsContained: f,
    scrollContainLimit: h
  };
}
function an(a, t, e) {
  const i = t[0], r = e ? i - a : Z(t);
  return {
    limit: pe(r, i)
  };
}
function sn(a, t, e, i) {
  const c = t.min + 0.1, l = t.max + 0.1, {
    reachedMin: h,
    reachedMax: f
  } = pe(c, l);
  function g(o) {
    return o === 1 ? f(e.get()) : o === -1 ? h(e.get()) : !1;
  }
  function v(o) {
    if (!g(o)) return;
    const s = a * (o * -1);
    i.forEach((d) => d.add(s));
  }
  return {
    loop: v
  };
}
function cn(a) {
  const {
    max: t,
    length: e
  } = a;
  function i(c) {
    const l = c - t;
    return e ? l / -e : 0;
  }
  return {
    get: i
  };
}
function ln(a, t, e, i, r) {
  const {
    startEdge: c,
    endEdge: l
  } = a, {
    groupSlides: h
  } = r, f = n().map(t.measure), g = o(), v = s();
  function n() {
    return h(i).map((p) => Z(p)[l] - p[0][c]).map(R);
  }
  function o() {
    return i.map((p) => e[c] - p[c]).map((p) => -R(p));
  }
  function s() {
    return h(g).map((p) => p[0]).map((p, m) => p + f[m]);
  }
  return {
    snaps: g,
    snapsAligned: v
  };
}
function dn(a, t, e, i, r, c) {
  const {
    groupSlides: l
  } = r, {
    min: h,
    max: f
  } = i, g = v();
  function v() {
    const o = l(c), s = !a || t === "keepSnaps";
    return e.length === 1 ? [c] : s ? o : o.slice(h, f).map((d, p, m) => {
      const u = !p, b = Ye(m, p);
      if (u) {
        const y = Z(m[0]) + 1;
        return dt(y);
      }
      if (b) {
        const y = Ae(c) - Z(m)[0] + 1;
        return dt(y, Z(m)[0]);
      }
      return d;
    });
  }
  return {
    slideRegistry: g
  };
}
function un(a, t, e, i, r) {
  const {
    reachedAny: c,
    removeOffset: l,
    constrain: h
  } = i;
  function f(d) {
    return d.concat().sort((p, m) => R(p) - R(m))[0];
  }
  function g(d) {
    const p = a ? l(d) : h(d), m = t.map((b, y) => ({
      diff: v(b - p, 0),
      index: y
    })).sort((b, y) => R(b.diff) - R(y.diff)), {
      index: u
    } = m[0];
    return {
      index: u,
      distance: p
    };
  }
  function v(d, p) {
    const m = [d, d + e, d - e];
    if (!a) return d;
    if (!p) return f(m);
    const u = m.filter((b) => Xe(b) === p);
    return u.length ? f(u) : Z(m) - e;
  }
  function n(d, p) {
    const m = t[d] - r.get(), u = v(m, p);
    return {
      index: d,
      distance: u
    };
  }
  function o(d, p) {
    const m = r.get() + d, {
      index: u,
      distance: b
    } = g(m), y = !a && c(m);
    if (!p || y) return {
      index: u,
      distance: d
    };
    const _ = t[u] - b, T = d + v(_, 0);
    return {
      index: u,
      distance: T
    };
  }
  return {
    byDistance: o,
    byIndex: n,
    shortcut: v
  };
}
function fn(a, t, e, i, r, c, l) {
  function h(n) {
    const o = n.distance, s = n.index !== t.get();
    c.add(o), o && (i.duration() ? a.start() : (a.update(), a.render(1), a.update())), s && (e.set(t.get()), t.set(n.index), l.emit("select"));
  }
  function f(n, o) {
    const s = r.byDistance(n, o);
    h(s);
  }
  function g(n, o) {
    const s = t.clone().set(n), d = r.byIndex(s.get(), o);
    h(d);
  }
  return {
    distance: f,
    index: g
  };
}
function pn(a, t, e, i, r, c, l, h) {
  const f = {
    passive: !0,
    capture: !0
  };
  let g = 0;
  function v(s) {
    if (!h) return;
    function d(p) {
      if ((/* @__PURE__ */ new Date()).getTime() - g > 10) return;
      l.emit("slideFocusStart"), a.scrollLeft = 0;
      const b = e.findIndex((y) => y.includes(p));
      Ue(b) && (r.useDuration(0), i.index(b, 0), l.emit("slideFocus"));
    }
    c.add(document, "keydown", n, !1), t.forEach((p, m) => {
      c.add(p, "focus", (u) => {
        (Ie(h) || h(s, u)) && d(m);
      }, f);
    });
  }
  function n(s) {
    s.code === "Tab" && (g = (/* @__PURE__ */ new Date()).getTime());
  }
  return {
    init: v
  };
}
function ye(a) {
  let t = a;
  function e() {
    return t;
  }
  function i(f) {
    t = l(f);
  }
  function r(f) {
    t += l(f);
  }
  function c(f) {
    t -= l(f);
  }
  function l(f) {
    return Ue(f) ? f : f.get();
  }
  return {
    get: e,
    set: i,
    add: r,
    subtract: c
  };
}
function At(a, t) {
  const e = a.scroll === "x" ? l : h, i = t.style;
  let r = null, c = !1;
  function l(o) {
    return `translate3d(${o}px,0px,0px)`;
  }
  function h(o) {
    return `translate3d(0px,${o}px,0px)`;
  }
  function f(o) {
    if (c) return;
    const s = Ut(a.direction(o));
    s !== r && (i.transform = e(s), r = s);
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
function hn(a, t, e, i, r, c, l, h, f) {
  const v = ke(r), n = ke(r).reverse(), o = u().concat(b());
  function s(k, M) {
    return k.reduce((x, D) => x - r[D], M);
  }
  function d(k, M) {
    return k.reduce((x, D) => s(x, M) > 0 ? x.concat([D]) : x, []);
  }
  function p(k) {
    return c.map((M, x) => ({
      start: M - i[x] + 0.5 + k,
      end: M + t - 0.5 + k
    }));
  }
  function m(k, M, x) {
    const D = p(M);
    return k.map((C) => {
      const V = x ? 0 : -e, X = x ? e : 0, w = x ? "end" : "start", L = D[C][w];
      return {
        index: C,
        loopPoint: L,
        slideLocation: ye(-1),
        translate: At(a, f[C]),
        target: () => h.get() > L ? V : X
      };
    });
  }
  function u() {
    const k = l[0], M = d(n, k);
    return m(M, e, !1);
  }
  function b() {
    const k = t - l[0] - 1, M = d(v, k);
    return m(M, -e, !0);
  }
  function y() {
    return o.every(({
      index: k
    }) => {
      const M = v.filter((x) => x !== k);
      return s(M, t) <= 0.1;
    });
  }
  function _() {
    o.forEach((k) => {
      const {
        target: M,
        translate: x,
        slideLocation: D
      } = k, C = M();
      C !== D.get() && (x.to(C), D.set(C));
    });
  }
  function T() {
    o.forEach((k) => k.translate.clear());
  }
  return {
    canLoop: y,
    clear: T,
    loop: _,
    loopPoints: o
  };
}
function mn(a, t, e) {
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
    }), i.observe(a, {
      childList: !0
    });
  }
  function l() {
    i && i.disconnect(), r = !0;
  }
  return {
    init: c,
    destroy: l
  };
}
function gn(a, t, e, i) {
  const r = {};
  let c = null, l = null, h, f = !1;
  function g() {
    h = new IntersectionObserver((d) => {
      f || (d.forEach((p) => {
        const m = t.indexOf(p.target);
        r[m] = p;
      }), c = null, l = null, e.emit("slidesInView"));
    }, {
      root: a.parentElement,
      threshold: i
    }), t.forEach((d) => h.observe(d));
  }
  function v() {
    h && h.disconnect(), f = !0;
  }
  function n(d) {
    return xe(r).reduce((p, m) => {
      const u = parseInt(m), {
        isIntersecting: b
      } = r[u];
      return (d && b || !d && !b) && p.push(u), p;
    }, []);
  }
  function o(d = !0) {
    if (d && c) return c;
    if (!d && l) return l;
    const p = n(d);
    return d && (c = p), d || (l = p), p;
  }
  return {
    init: g,
    destroy: v,
    get: o
  };
}
function bn(a, t, e, i, r, c) {
  const {
    measureSize: l,
    startEdge: h,
    endEdge: f
  } = a, g = e[0] && r, v = d(), n = p(), o = e.map(l), s = m();
  function d() {
    if (!g) return 0;
    const b = e[0];
    return R(t[h] - b[h]);
  }
  function p() {
    if (!g) return 0;
    const b = c.getComputedStyle(Z(i));
    return parseFloat(b.getPropertyValue(`margin-${f}`));
  }
  function m() {
    return e.map((b, y, _) => {
      const T = !y, A = Ye(_, y);
      return T ? o[y] + v : A ? o[y] + n : _[y + 1][h] - b[h];
    }).map(R);
  }
  return {
    slideSizes: o,
    slideSizesWithGaps: s,
    startGap: v,
    endGap: n
  };
}
function vn(a, t, e, i, r, c, l, h, f) {
  const {
    startEdge: g,
    endEdge: v,
    direction: n
  } = a, o = Ue(e);
  function s(u, b) {
    return ke(u).filter((y) => y % b === 0).map((y) => u.slice(y, y + b));
  }
  function d(u) {
    return u.length ? ke(u).reduce((b, y, _) => {
      const T = Z(b) || 0, A = T === 0, k = y === Ae(u), M = r[g] - c[T][g], x = r[g] - c[y][v], D = !i && A ? n(l) : 0, C = !i && k ? n(h) : 0, V = R(x - C - (M + D));
      return _ && V > t + f && b.push(y), k && b.push(u.length), b;
    }, []).map((b, y, _) => {
      const T = Math.max(_[y - 1] || 0);
      return u.slice(T, b);
    }) : [];
  }
  function p(u) {
    return o ? s(u, e) : d(u);
  }
  return {
    groupSlides: p
  };
}
function yn(a, t, e, i, r, c, l) {
  const {
    align: h,
    axis: f,
    direction: g,
    startIndex: v,
    loop: n,
    duration: o,
    dragFree: s,
    dragThreshold: d,
    inViewThreshold: p,
    slidesToScroll: m,
    skipSnaps: u,
    containScroll: b,
    watchResize: y,
    watchSlides: _,
    watchDrag: T,
    watchFocus: A
  } = c, k = 2, M = Zt(), x = M.measure(t), D = e.map(M.measure), C = Qt(f, g), V = C.measureSize(x), X = en(V), w = Xt(h, V), L = !n && !!b, P = n || !!b, {
    slideSizes: B,
    slideSizesWithGaps: O,
    startGap: $,
    endGap: q
  } = bn(C, x, D, e, P, r), H = vn(C, V, m, n, x, D, $, q, k), {
    snaps: j,
    snapsAligned: W
  } = ln(C, w, x, D, H), U = -Z(j) + Z(O), {
    snapsContained: ie,
    scrollContainLimit: ge
  } = rn(V, U, W, b, k), J = L ? ie : W, {
    limit: Y
  } = an(U, J, n), oe = St(Ae(J), v, n), K = oe.clone(), N = ke(e), S = ({
    dragHandler: he,
    scrollBody: qe,
    scrollBounds: He,
    options: {
      loop: Te
    }
  }) => {
    Te || He.constrain(he.pointerDown()), qe.seek();
  }, F = ({
    scrollBody: he,
    translate: qe,
    location: He,
    offsetLocation: Te,
    previousLocation: Dt,
    scrollLooper: Ft,
    slideLooper: Nt,
    dragHandler: Rt,
    animation: jt,
    eventHandler: it,
    scrollBounds: zt,
    options: {
      loop: ot
    }
  }, rt) => {
    const at = he.settled(), Vt = !zt.shouldConstrain(), st = ot ? at : at && Vt, ct = st && !Rt.pointerDown();
    ct && jt.stop();
    const Gt = He.get() * rt + Dt.get() * (1 - rt);
    Te.set(Gt), ot && (Ft.loop(he.direction()), Nt.loop()), qe.to(Te.get()), ct && it.emit("settle"), st || it.emit("scroll");
  }, G = Yt(i, r, () => S($e), (he) => F($e, he)), Q = 0.68, te = J[oe.get()], re = ye(te), de = ye(te), le = ye(te), ue = ye(te), be = nn(re, le, de, ue, o, Q), Ce = un(n, J, U, Y, ue), Be = fn(G, oe, K, be, Ce, ue, l), et = cn(Y), tt = Se(), qt = gn(t, e, l, p), {
    slideRegistry: nt
  } = dn(L, b, J, ge, H, N), Ht = pn(a, e, nt, Be, be, tt, l, A), $e = {
    ownerDocument: i,
    ownerWindow: r,
    eventHandler: l,
    containerRect: x,
    slideRects: D,
    animation: G,
    axis: C,
    dragHandler: Jt(C, a, i, r, ue, Kt(C, r), re, G, Be, be, Ce, oe, l, X, s, d, u, Q, T),
    eventStore: tt,
    percentOfView: X,
    index: oe,
    indexPrevious: K,
    limit: Y,
    location: re,
    offsetLocation: le,
    previousLocation: de,
    options: c,
    resizeHandler: tn(t, l, r, e, C, y, M),
    scrollBody: be,
    scrollBounds: on(Y, le, ue, be, X),
    scrollLooper: sn(U, Y, le, [re, le, de, ue]),
    scrollProgress: et,
    scrollSnapList: J.map(et.get),
    scrollSnaps: J,
    scrollTarget: Ce,
    scrollTo: Be,
    slideLooper: hn(C, V, U, B, O, j, J, le, e),
    slideFocus: Ht,
    slidesHandler: mn(t, l, _),
    slidesInView: qt,
    slideIndexes: N,
    slideRegistry: nt,
    slidesToScroll: H,
    target: ue,
    translate: At(C, t)
  };
  return $e;
}
function _n() {
  let a = {}, t;
  function e(g) {
    t = g;
  }
  function i(g) {
    return a[g] || [];
  }
  function r(g) {
    return i(g).forEach((v) => v(t, g)), f;
  }
  function c(g, v) {
    return a[g] = i(g).concat([v]), f;
  }
  function l(g, v) {
    return a[g] = i(g).filter((n) => n !== v), f;
  }
  function h() {
    a = {};
  }
  const f = {
    init: e,
    emit: r,
    off: l,
    on: c,
    clear: h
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
function kn(a) {
  function t(c, l) {
    return xt(c, l || {});
  }
  function e(c) {
    const l = c.breakpoints || {}, h = xe(l).filter((f) => a.matchMedia(f).matches).map((f) => l[f]).reduce((f, g) => t(f, g), {});
    return t(c, h);
  }
  function i(c) {
    return c.map((l) => xe(l.breakpoints || {})).reduce((l, h) => l.concat(h), []).map(a.matchMedia);
  }
  return {
    mergeOptions: t,
    optionsAtMedia: e,
    optionsMediaQueries: i
  };
}
function xn(a) {
  let t = [];
  function e(c, l) {
    return t = l.filter(({
      options: h
    }) => a.optionsAtMedia(h).active !== !1), t.forEach((h) => h.init(c, a)), l.reduce((h, f) => Object.assign(h, {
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
function Qe(a, t, e) {
  const i = a.ownerDocument, r = i.defaultView, c = kn(r), l = xn(c), h = Se(), f = _n(), {
    mergeOptions: g,
    optionsAtMedia: v,
    optionsMediaQueries: n
  } = c, {
    on: o,
    off: s,
    emit: d
  } = f, p = C;
  let m = !1, u, b = g(wn, Qe.globalOptions), y = g(b), _ = [], T, A, k;
  function M() {
    const {
      container: N,
      slides: S
    } = y;
    A = (Re(N) ? a.querySelector(N) : N) || a.children[0];
    const G = Re(S) ? A.querySelectorAll(S) : S;
    k = [].slice.call(G || A.children);
  }
  function x(N) {
    const S = yn(a, A, k, i, r, N, f);
    if (N.loop && !S.slideLooper.canLoop()) {
      const F = Object.assign({}, N, {
        loop: !1
      });
      return x(F);
    }
    return S;
  }
  function D(N, S) {
    m || (b = g(b, N), y = v(b), _ = S || _, M(), u = x(y), n([b, ..._.map(({
      options: F
    }) => F)]).forEach((F) => h.add(F, "change", C)), y.active && (u.translate.to(u.location.get()), u.animation.init(), u.slidesInView.init(), u.slideFocus.init(K), u.eventHandler.init(K), u.resizeHandler.init(K), u.slidesHandler.init(K), u.options.loop && u.slideLooper.loop(), A.offsetParent && k.length && u.dragHandler.init(K), T = l.init(K, _)));
  }
  function C(N, S) {
    const F = H();
    V(), D(g({
      startIndex: F
    }, N), S), f.emit("reInit");
  }
  function V() {
    u.dragHandler.destroy(), u.eventStore.clear(), u.translate.clear(), u.slideLooper.clear(), u.resizeHandler.destroy(), u.slidesHandler.destroy(), u.slidesInView.destroy(), u.animation.destroy(), l.destroy(), h.clear();
  }
  function X() {
    m || (m = !0, h.clear(), V(), f.emit("destroy"), f.clear());
  }
  function w(N, S, F) {
    !y.active || m || (u.scrollBody.useBaseFriction().useDuration(S === !0 ? 0 : y.duration), u.scrollTo.index(N, F || 0));
  }
  function L(N) {
    const S = u.index.add(1).get();
    w(S, N, -1);
  }
  function P(N) {
    const S = u.index.add(-1).get();
    w(S, N, 1);
  }
  function B() {
    return u.index.add(1).get() !== H();
  }
  function O() {
    return u.index.add(-1).get() !== H();
  }
  function $() {
    return u.scrollSnapList;
  }
  function q() {
    return u.scrollProgress.get(u.offsetLocation.get());
  }
  function H() {
    return u.index.get();
  }
  function j() {
    return u.indexPrevious.get();
  }
  function W() {
    return u.slidesInView.get();
  }
  function U() {
    return u.slidesInView.get(!1);
  }
  function ie() {
    return T;
  }
  function ge() {
    return u;
  }
  function J() {
    return a;
  }
  function Y() {
    return A;
  }
  function oe() {
    return k;
  }
  const K = {
    canScrollNext: B,
    canScrollPrev: O,
    containerNode: Y,
    internalEngine: ge,
    destroy: X,
    off: s,
    on: o,
    emit: d,
    plugins: ie,
    previousScrollSnap: j,
    reInit: p,
    rootNode: J,
    scrollNext: L,
    scrollPrev: P,
    scrollProgress: q,
    scrollSnapList: $,
    scrollTo: w,
    selectedScrollSnap: H,
    slideNodes: oe,
    slidesInView: W,
    slidesNotInView: U
  };
  return D(t, e), setTimeout(() => f.emit("init"), 0), K;
}
Qe.globalOptions = void 0;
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
function An(a, t) {
  const e = a.scrollSnapList();
  return typeof t == "number" ? e.map(() => t) : t(e, a);
}
function Tn(a, t) {
  const e = a.rootNode();
  return t && t(e) || e;
}
function Je(a = {}) {
  let t, e, i, r, c = null, l = 0, h = !1, f = !1, g = !1, v = !1;
  function n(w, L) {
    e = w;
    const {
      mergeOptions: P,
      optionsAtMedia: B
    } = L, O = P(Sn, Je.globalOptions), $ = P(O, a);
    if (t = B($), e.scrollSnapList().length <= 1) return;
    v = t.jump, i = !1, r = An(e, t.delay);
    const {
      eventStore: q,
      ownerDocument: H
    } = e.internalEngine(), j = !!e.internalEngine().options.watchDrag, W = Tn(e, t.rootNode);
    q.add(H, "visibilitychange", u), j && e.on("pointerDown", y), j && !t.stopOnInteraction && e.on("pointerUp", _), t.stopOnMouseEnter && q.add(W, "mouseenter", T), t.stopOnMouseEnter && !t.stopOnInteraction && q.add(W, "mouseleave", A), t.stopOnFocusIn && e.on("slideFocusStart", m), t.stopOnFocusIn && !t.stopOnInteraction && q.add(e.containerNode(), "focusout", p), t.playOnInit && p();
  }
  function o() {
    e.off("pointerDown", y).off("pointerUp", _).off("slideFocusStart", m), m(), i = !0, h = !1;
  }
  function s() {
    const {
      ownerWindow: w
    } = e.internalEngine();
    w.clearTimeout(l), l = w.setTimeout(C, r[e.selectedScrollSnap()]), c = (/* @__PURE__ */ new Date()).getTime(), e.emit("autoplay:timerset");
  }
  function d() {
    const {
      ownerWindow: w
    } = e.internalEngine();
    w.clearTimeout(l), l = 0, c = null, e.emit("autoplay:timerstopped");
  }
  function p() {
    if (!i) {
      if (b()) {
        g = !0;
        return;
      }
      h || e.emit("autoplay:play"), s(), h = !0;
    }
  }
  function m() {
    i || (h && e.emit("autoplay:stop"), d(), h = !1);
  }
  function u() {
    if (b())
      return g = h, m();
    g && p();
  }
  function b() {
    const {
      ownerDocument: w
    } = e.internalEngine();
    return w.visibilityState === "hidden";
  }
  function y() {
    f || m();
  }
  function _() {
    f || p();
  }
  function T() {
    f = !0, m();
  }
  function A() {
    f = !1, p();
  }
  function k(w) {
    typeof w < "u" && (v = w), p();
  }
  function M() {
    h && m();
  }
  function x() {
    h && p();
  }
  function D() {
    return h;
  }
  function C() {
    const {
      index: w
    } = e.internalEngine(), L = w.clone().add(1).get(), P = e.scrollSnapList().length - 1, B = t.stopOnLastSnap && L === P;
    if (e.canScrollNext() ? e.scrollNext(v) : e.scrollTo(0, v), e.emit("autoplay:select"), B) return m();
    p();
  }
  function V() {
    if (!c) return null;
    const w = r[e.selectedScrollSnap()], L = (/* @__PURE__ */ new Date()).getTime() - c;
    return w - L;
  }
  return {
    name: "autoplay",
    options: a,
    init: n,
    destroy: o,
    play: k,
    stop: M,
    reset: x,
    isPlaying: D,
    timeUntilNext: V
  };
}
Je.globalOptions = void 0;
function ut(a, t, e) {
  return Math.min(Math.max(a, t), e);
}
function De(a) {
  return typeof a == "number" && !isNaN(a);
}
function Tt(a = {}) {
  let r, c = [], l, h = 0, f = 0, g = 0, v = !1, n, o;
  function s(w) {
    r = w;
    const L = r.selectedScrollSnap(), {
      scrollBody: P,
      containerRect: B,
      axis: O
    } = r.internalEngine(), $ = O.measureSize(B);
    l = ut($ * 0.75, 200, 500), v = !1, c = r.scrollSnapList().map((q, H) => H === L ? 1 : 0), n = P.settled, o = r.scrollProgress, P.settled = C, r.scrollProgress = V, r.on("select", b).on("slideFocus", p).on("pointerDown", u).on("pointerUp", m), _(), p();
  }
  function d() {
    const {
      scrollBody: w
    } = r.internalEngine();
    w.settled = n, r.scrollProgress = o, r.off("select", b).off("slideFocus", p).off("pointerDown", u).off("pointerUp", m), r.slideNodes().forEach((L) => {
      const P = L.style;
      P.opacity = "", P.transform = "", P.pointerEvents = "", L.getAttribute("style") || L.removeAttribute("style");
    });
  }
  function p() {
    const w = r.selectedScrollSnap();
    A(w, 1);
  }
  function m() {
    v = !1;
  }
  function u() {
    v = !1, h = 0, f = 0;
  }
  function b() {
    const w = r.internalEngine().scrollBody.duration();
    f = w ? 0 : 1, v = !0, w || p();
  }
  function y(w) {
    const {
      axis: L
    } = r.internalEngine();
    return `translate${L.scroll.toUpperCase()}(${L.direction(w)}px)`;
  }
  function _() {
    const {
      translate: w,
      slideLooper: L
    } = r.internalEngine();
    w.clear(), w.toggleActive(!1), L.loopPoints.forEach(({
      translate: P
    }) => {
      P.clear(), P.toggleActive(!1);
    });
  }
  function T(w) {
    const {
      scrollSnaps: L,
      location: P,
      target: B
    } = r.internalEngine();
    !De(w) || c[w] < 0.5 || (P.set(L[w]), B.set(P));
  }
  function A(w, L) {
    r.scrollSnapList().forEach((B, O) => {
      const $ = Math.abs(L), q = c[O], H = O === w, j = H ? q + $ : q - $, W = ut(j, 0, 1);
      c[O] = W;
      const U = H && v, ie = r.previousScrollSnap();
      U && (c[ie] = 1 - W), H && M(w, W), k(O);
    });
  }
  function k(w) {
    const L = r.internalEngine().slideRegistry[w], {
      scrollSnaps: P,
      containerRect: B
    } = r.internalEngine(), O = c[w];
    L.forEach(($) => {
      const q = r.slideNodes()[$].style, H = parseFloat(O.toFixed(2)), j = H > 0, W = j ? P[w] : B.width + 2, U = y(W);
      j && (q.transform = U), q.opacity = H.toString(), q.pointerEvents = O > 0.5 ? "auto" : "none", j || (q.transform = U);
    });
  }
  function M(w, L) {
    const {
      index: P,
      dragHandler: B,
      scrollSnaps: O
    } = r.internalEngine(), $ = B.pointerDown(), q = 1 / (O.length - 1);
    let H = w, j = $ ? r.selectedScrollSnap() : r.previousScrollSnap();
    if ($ && H === j) {
      const ie = Math.sign(h) * -1;
      H = j, j = P.clone().set(j).add(ie).get();
    }
    const W = j * q, U = (H - j) * q;
    g = W + U * L;
  }
  function x() {
    const {
      dragHandler: w,
      index: L,
      scrollBody: P
    } = r.internalEngine(), B = r.selectedScrollSnap();
    if (!w.pointerDown()) return B;
    const O = Math.sign(P.velocity()), $ = Math.sign(h), q = L.clone().set(B).add(O * -1).get();
    return !O || !$ ? null : $ === O ? q : B;
  }
  function D(w) {
    const {
      dragHandler: L,
      scrollBody: P
    } = w.internalEngine(), B = L.pointerDown(), O = P.velocity(), $ = P.duration(), q = x(), H = !De(q);
    if (B) {
      if (!O) return;
      h += O, f = Math.abs(O / l), T(q);
    }
    if (!B) {
      if (!$ || H) return;
      f += (1 - c[q]) / $, f *= 0.68;
    }
    H || A(q, f);
  }
  function C() {
    const {
      target: w,
      location: L
    } = r.internalEngine(), P = w.get() - L.get(), B = Math.abs(P) >= 1, O = x(), $ = !De(O);
    return D(r), $ || B ? !1 : c[O] > 0.999;
  }
  function V() {
    return g;
  }
  return {
    name: "fade",
    options: a,
    init: s,
    destroy: d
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
      const s = document.createElement("div");
      s.className = "ff-wallpaper-slide";
      const d = document.createElement("img");
      r.push(d), n === 0 && (d.src = o.src), d.alt = o.alt, d.decoding = "async", n > 0 && (d.fetchPriority = "low"), d.addEventListener("error", () => s.classList.add("is-failed"), { once: !0 }), s.append(d), this.container.append(s);
    }
    const c = i.length > 1 && this.settings.carousel && !this.reducedMotion && (!this.isMobile || this.config.mobile.carousel), l = [Tt()];
    c ? (this.autoplay = Je({ delay: this.config.background.intervalMs, stopOnInteraction: !1 }), l.push(this.autoplay)) : this.autoplay = void 0;
    const h = Qe(this.viewport, { loop: !0 }, l);
    this.embla = h;
    let f;
    const g = (n) => {
      const o = r[n], s = i[n];
      o && s && !o.hasAttribute("src") && (o.src = s.src);
    }, v = () => {
      window.clearTimeout(f);
      const n = h.selectedScrollSnap();
      g(n), c && (f = window.setTimeout(
        () => g((n + 1) % r.length),
        this.config.background.intervalMs * 0.6
      ));
    };
    h.on("select", v).on("destroy", () => window.clearTimeout(f)), v();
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
    r.loadSource(e), r.attachMedia(t), r.on(i.Events.ERROR, (c, l) => {
      l.fatal && this.fallbackToWallpaper();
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
function Ln(a, t) {
  return a === "video" && (!t.enabled || !t.userEnabled || t.mobileBlocked || t.reducedMotion) ? "wallpaper" : a;
}
function En(a, t) {
  return t === "light" && a.lightWallpapers?.length ? a.lightWallpapers : a.wallpapers;
}
function In(a, t) {
  const e = Math.min(Math.max(a / Math.max(t, 1), 0), 1);
  return Math.round(e * 100) / 100;
}
const Pn = `#version 300 es
uniform vec2 size;
uniform vec3 press;
out vec2 uv;
out vec3 surface;
out vec2 slope;
flat out vec2 lean;
const int N = 48;
const vec2 corners[6] = vec2[6](vec2(0,0),vec2(1,0),vec2(0,1),
                               vec2(0,1),vec2(1,0),vec2(1,1));
void main() {
  int cell = gl_VertexID / 6;
  uv = (vec2(cell % N, cell / N) + corners[gl_VertexID % 6]) / float(N);
  vec2 p = (uv - .5) * size;
  vec2 d = (uv - press.xy) * size;
  // Tilt around the centre first. Keep the far corner inside the canvas.
  lean = 2. * press.z * (press.xy - .5);
  vec2 tilt = -.08 * lean / size;
  float cosine = sqrt(1. - dot(tilt, tilt));
  float depth = dot(p, tilt);
  vec2 rotated = p - tilt * depth / (1. + cosine);

  // Stiff stock only yields slightly under the pointer.
  const float flex = .008;
  const float radius2 = .19;
  float bend = press.z * flex * exp(-dot(d,d) / radius2);
  float z = depth - bend;
  slope = tilt / cosine + (2. * bend / radius2) * d;
  surface = vec3(rotated,z);
  vec2 projected = (rotated + vec2(.035,-.065)*z) / (1.0 - z*.54);
  gl_Position = vec4(projected * vec2(2.,-2.) / (size*1.08), 0., 1.);
}`, On = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec4 aperture;
uniform float frameWidth;
uniform vec2 axis;
uniform float azimuth;
uniform vec3 paper[3];
in vec2 uv;
in vec3 surface;
in vec2 slope;
flat in vec2 lean;
out vec4 pixel;
void main() {
  vec2 st = (uv-aperture.xy) / aperture.zw;
  vec2 edges = min(st,1.-st)/fwidth(st);
  float coating = smoothstep(-.6,1.9,min(edges.x,edges.y));
  float t = clamp(.5+dot(uv-.5,axis),0.,1.);
  vec3 stock = mix(mix(paper[0],paper[1],min(t*2.,1.)),paper[2],max(0.,t*2.-1.));
  vec2 sampleUV = vec2(.5 + (st.x - .5) * frameWidth, st.y);
  vec3 ink = texture(photo,sampleUV).rgb;
  float luma = dot(ink,vec3(.213,.715,.072));
  ink = (mix(vec3(luma),ink,.92)-.5)*.94+.5;
  vec3 base = mix(stock,ink,coating);

  // The normal and the reflected view both change as the sheet bows.
  vec3 n = normalize(vec3(-slope,1.));
  vec3 view = normalize(vec3(0.,0.,1.85)-surface);
  vec3 ray = reflect(-view,n);
  vec2 source = vec2(cos(azimuth),sin(azimuth));
  vec3 key = normalize(vec3(.86*source,1.));
  float light = dot(n,key)-key.z;
  // Project a finite strip light into the reflected view. The glossy
  // emulsion resolves its edge, while the paper scatters only the halo.
  // Keep the emitter anchored. Exaggerate foreshortening slightly so
  // the angle reads even with the small range of motion of a stiff print.
  vec2 center = .182 * source;
  vec2 r = ray.xy / max(ray.z,.25) - center;
  float angle = azimuth + 1.12 * dot(lean,vec2(source.y,-source.x));
  vec2 transverse = vec2(cos(angle),sin(angle));
  vec2 tangent = vec2(-transverse.y,transverse.x);
  float facing = dot(lean,transverse);
  float along = dot(r,tangent) * (1. + .16*abs(dot(lean,tangent)));
  float across = dot(r,transverse) / (1. - .24*facing);
  float edge = abs(across) - .031;
  float panel = (1.-smoothstep(-.018,.032,edge))
                * (1.-smoothstep(.14,.39,abs(along)));
  float halo = exp(-96.*across*across - 7.*along*along);
  float grazing = 1.-max(0.,dot(n,view));
  float gloss = .006*halo + coating*(.104*panel + .031*halo)
                * (1.+2.*grazing) * (1.+.24*facing);
  // Hash in paper coordinates so the fibres stay on the sheet during flex.
  vec3 seed = fract(floor(uv * vec2(textureSize(photo,0))).xyx * .1031);
  seed += dot(seed, seed.yzx + 33.33);
  float grain = fract((seed.x + seed.y) * seed.z) - .5;
  base *= 1.+.56*light+.05*dot(uv-.5,source);
  base += grain*mix(.042,.006,coating);
  // Blend in approximately linear light so dark ink can reflect a bright source.
  vec3 reflected = mix(base*base,vec3(.92,.96,1.),gloss);
  pixel = vec4(sqrt(reflected),1.);
}`;
function Cn(a) {
  const t = a.getContext("webgl2", { antialias: !0, depth: !1 });
  if (!t) return;
  const e = t.createProgram();
  for (const [c, l] of [
    [t.VERTEX_SHADER, Pn],
    [t.FRAGMENT_SHADER, On]
  ]) {
    const h = t.createShader(c);
    t.shaderSource(h, l), t.compileShader(h), t.attachShader(e, h), t.deleteShader(h);
  }
  if (t.linkProgram(e), !t.getProgramParameter(e, t.LINK_STATUS)) {
    console.warn(t.getProgramInfoLog(e));
    return;
  }
  t.useProgram(e), t.bindTexture(t.TEXTURE_2D, t.createTexture());
  for (const c of [t.TEXTURE_WRAP_S, t.TEXTURE_WRAP_T])
    t.texParameteri(t.TEXTURE_2D, c, t.CLAMP_TO_EDGE);
  const i = (c) => t.getUniformLocation(e, c), r = i("press");
  return {
    load(c, l) {
      t.uniform1f(i("azimuth"), l), t.uniform1f(
        i("frameWidth"),
        c.classList.contains("widescreen") ? 16 * c.naturalHeight / (9 * c.naturalWidth) : 1
      ), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, c), t.generateMipmap(t.TEXTURE_2D);
    },
    resize(c, l) {
      const h = c.clientWidth, f = c.clientHeight, g = Math.min(h, f), v = Math.min(devicePixelRatio, 2, 2400 / Math.max(h, f));
      a.width = Math.round(h * 1.08 * v), a.height = Math.round(f * 1.08 * v), t.viewport(0, 0, a.width, a.height), t.uniform2f(i("size"), h / g, f / g), t.uniform4f(
        i("aperture"),
        l.offsetLeft / h,
        l.offsetTop / f,
        l.width / h,
        l.height / f
      );
      const n = getComputedStyle(c), o = parseFloat(n.getPropertyValue("--angle")) * Math.PI / 180, s = h * Math.sin(o), d = -f * Math.cos(o), p = Math.abs(s) + Math.abs(d);
      t.uniform2f(i("axis"), s / p, d / p);
      const m = ["--first", "--middle", "--last"].flatMap((u) => {
        const b = n.getPropertyValue(u).trim();
        return b.length === 4 ? [...b.slice(1)].map((y) => parseInt(y, 16) / 15) : [1, 3, 5].map((y) => parseInt(b.slice(y, y + 2), 16) / 255);
      });
      t.uniform3fv(i("paper[0]"), m);
    },
    draw(c, l, h) {
      t.clear(t.COLOR_BUFFER_BIT), t.uniform3f(r, c, l, h), t.drawArrays(t.TRIANGLES, 0, 48 * 48 * 6);
    }
  };
}
function Bn(a) {
  const t = document.createElement("canvas");
  t.setAttribute("aria-hidden", "true");
  const e = matchMedia("(prefers-reduced-motion: reduce)");
  let i = e.matches ? void 0 : Cn(t), r, c = 0, l = 0, h = 0;
  const f = [0.5, 0.5, 0], g = [...f], v = [0, 0, 0];
  function n() {
    const [_, T, A] = f;
    i?.draw(_, T, A), t.style.setProperty(
      "--dx",
      `${(0.5 - _) * A * 18 - 9 * Math.cos(c)}px`
    ), t.style.setProperty(
      "--dy",
      `${(0.5 - T) * A * 18 - 9 * Math.sin(c)}px`
    );
  }
  function o(_) {
    const T = Math.min(0.025, (_ - h) / 1e3);
    h = _, l = 0;
    let A = !1;
    for (let k = 0; k < 3; k++) {
      const M = g[k] - f[k];
      v[k] = v[k] + (580 * M - 44 * v[k]) * T, f[k] = f[k] + v[k] * T, Math.abs(M) + Math.abs(v[k]) > 1e-3 && (A = !0);
    }
    A ? l = requestAnimationFrame(o) : (f.splice(0, 3, ...g), v.fill(0)), n();
  }
  function s(_, T = g[0], A = g[1]) {
    !r || e.matches || (!f[2] && !l && (f[0] = T, f[1] = A), g.splice(0, 3, T, A, _), l || (h = performance.now(), l = requestAnimationFrame(o)));
  }
  function d() {
    !r || !a.open || !i || (i.resize(a, r), n(), a.classList.add("flexing"));
  }
  const p = new ResizeObserver(d);
  function m() {
    cancelAnimationFrame(l), l = 0, p.disconnect(), r = void 0, f[2] = g[2] = 0, v.fill(0), a.classList.remove("flexing");
  }
  t.addEventListener("webglcontextlost", () => {
    i = void 0, m();
  });
  let u, b = !1;
  function y(_) {
    if (!_.isPrimary) return;
    u && Math.hypot(_.clientX - u.clientX, _.clientY - u.clientY) > 6 && (b = !0);
    const T = a.getBoundingClientRect(), A = (_.clientX - T.left) / T.width, k = (_.clientY - T.top) / T.height;
    if (A < 0 || A > 1 || k < 0 || k > 1) return s(0);
    s(u ? 1 : 0.82, A, k);
  }
  return a.onpointerdown = (_) => {
    _.isPrimary && (u = _, b = !1, y(_));
  }, a.onpointermove = y, a.onpointerup = (_) => {
    u = void 0, _.pointerType === "mouse" ? y(_) : s(0);
  }, a.onpointercancel = a.onpointerleave = () => {
    u = void 0, s(0);
  }, a.onclick = (_) => {
    (!b || !_.detail) && a.close(), b = !1;
  }, a.onclose = () => {
    a.open || m();
  }, (_) => {
    m(), a.replaceChildren(_, t), a.showModal(), !(!i || e.matches) && _.decode().then(() => {
      !i || !a.open || _.parentElement !== a || (r = _, c = Math.random() * 2 * Math.PI, i.load(_, c), d(), p.observe(a));
    }).catch(() => {
      _.parentElement === a && m();
    });
  };
}
const $n = `em{font-style:normal}@media (max-width: 700px){em{display:block;clear:both;font-size:14px;padding-top:9px}em:first-letter{font-size:0}}*{box-sizing:border-box}a{color:inherit;text-decoration:none}header,footer{display:flex;align-items:center;gap:20px}main{color:#182137;font:16px/1.6 Arial,sans-serif;background:#fafaff;padding:23px;border-radius:56px;--title-gap: 11px}header{background:#d7e3ff;border-radius:36px;padding:22px 48px 22px 22px;gap:28px}header img{width:18%;aspect-ratio:1;border-radius:26px;background:#fff;object-fit:cover;object-position:67% center;flex:none}h1,h2{margin:0}h1{font:500 54px/1.1 Arial,sans-serif;letter-spacing:-2px}small{font-size:21px;color:#586582;letter-spacing:0}span{display:inline-block;padding:1px 9px;border-radius:7px;font-size:13px;background:#fff;margin:8px 4px 0 0}span:first-of-type{background:#ffdfec}span:nth-of-type(2){background:#ffe6b5}section{margin-top:18px;padding:var(--title-gap) 16px 16px;background:#c4cde1;border-radius:36px;display:grid;gap:var(--title-gap);grid-template-columns:repeat(6,1fr);grid-auto-rows:clamp(76px,9vw,96px);grid-template-rows:repeat(6,clamp(76px,9vw,96px)) auto}button{color:inherit;border:0;padding:0;overflow:hidden;background:none;cursor:zoom-in;border-radius:21px;min-width:0;display:flex;flex-direction:column}button img{width:100%;height:100%;min-height:0;object-fit:cover;border-radius:inherit}button:hover img{filter:brightness(1.08)}strong.title{color:#17213a;align-self:center}button>strong.title{margin-bottom:var(--title-gap)}dialog{--rim: min(4.8vw, 4.6vh);--base: calc(4.5 * var(--rim));--top: calc(1.5 * var(--rim));--left: var(--rim);--right: var(--rim);--angle: 105deg;--first: #f4f4ee;--middle: #fff;--last: #f5f6f2;max-width:94vw;max-height:92vh;max-height:92dvh;padding:var(--top) var(--right) var(--base) var(--left);border:none;border-radius:2px;background:linear-gradient(112deg,#e4dbcc2e,#cbc4b918 42%,#a49d911e 85%,#fff9ef18),linear-gradient(var(--angle),var(--first),var(--middle),var(--last));box-shadow:inset 1px 1px 2px #ffffff70,inset -1px -2px 2px #524c3930,inset 0 -5px 8px #74674321,1px 2px 1px #27231e66,3px 5px 9px #0005,0 22px 54px #0005;overflow:hidden;isolation:isolate;cursor:zoom-out}dialog.mini{--rim: min(6.95vw, 4.28vh)}dialog.wide{--rim: min(3.35vw, 4.28vh)}dialog.square{--rim: min(4.7vw, 3.75vh);--top: calc(1.6 * var(--rim));--base: calc(5.25 * var(--rim))}dialog.mini.landscape{--rim: min(4.36vw, 6.8vh);--left: calc(4.5 * var(--rim));--right: calc(1.5 * var(--rim));--top: var(--rim);--base: var(--rim)}.black{--angle: 105deg;--first: #22232a;--middle: #15161b;--last: #1c1d23}.black:before{mix-blend-mode:screen}.pink-lemonade{--angle: 180deg;--first: #f4a6c5;--middle: #f4a6c5;--last: #ed96b7}.soft-lavender{--angle: 180deg;--first: #b0a7d2;--middle: #b0a7d2;--last: #aca2cd}.macaron{--angle: 90deg;--first: #1996c8;--middle: #87c1d3;--last: #c6db99}.mermaid-tail{--angle: 168deg;--first: #929bc5;--middle: #a8c6da;--last: #b5dcc1}.rainbow{--angle: 180deg;--first: #f57806;--middle: #f8550a;--last: #ed1013}.brushed-metallics{--angle: 112deg;--first: #bcb2b4;--middle: #bb9fa5;--last: #b08c75}.sunset{--angle: 112deg;--first: #d5e6ef;--middle: #ddc7c9;--last: #e4b898}dialog:before{content:"";position:absolute;pointer-events:none;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='paper' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.68 .86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='4' intercept='-1.8'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Cpath fill='white' filter='url(%23paper)' d='M0 0h180v180H0z'/%3E%3C/svg%3E");opacity:.065}.i-type.red{--angle: 180deg;--first: #bc393e;--middle: #bc393e;--last: #bc393e}.i-type.blue{--angle: 180deg;--first: #497bb6;--middle: #497bb6;--last: #497bb6}dialog canvas{display:none;position:absolute;inset:-4%;width:108%;height:108%;pointer-events:none;filter:drop-shadow(1px 2px 2px #0006) drop-shadow(var(--dx) var(--dy) 15px #0006)}dialog.flexing{background:transparent;box-shadow:none;overflow:visible}dialog.flexing img,dialog.flexing:before{opacity:0}dialog.flexing canvas{display:block}dialog::backdrop{background:#101624df}dialog img.widescreen{aspect-ratio:16 / 9;object-fit:cover;width:min(1920px,94vw - var(--left) - var(--right),(92dvh - var(--top) - var(--base)) * 16 / 9)}dialog img{position:relative;touch-action:pinch-zoom;filter:contrast(.94) saturate(.92) blur(.4px);display:block;max-width:calc(94vw - var(--left) - var(--right));max-height:calc(92vh - var(--top) - var(--base));max-height:calc(92dvh - var(--top) - var(--base));--edge: transparent, #000 1.8px, #000 calc(100% - 1.8px) , transparent;-webkit-mask-image:linear-gradient(to right,var(--edge)),linear-gradient(var(--edge));mask-image:linear-gradient(to right,var(--edge)),linear-gradient(var(--edge));-webkit-mask-composite:source-in;mask-composite:intersect}footer{font-size:14px;justify-content:center;flex-wrap:wrap;margin-top:18px}a:hover{text-decoration:underline}@media (max-width: 700px){main{padding:10px;border-radius:30px}header{display:block;padding:15px 40px 15px 15px;border-radius:22px}header img{float:left;width:74px;margin-right:13px;border-radius:18px}h1{font-size:32px}small{display:block;font-size:15px}footer{gap:12px}section{padding:var(--title-gap) 8px 8px;border-radius:23px;grid-template-columns:repeat(4,1fr);grid-auto-rows:22vw;margin-top:10px}button{border-radius:14px}section>button{grid-area:var(--phone)!important}}.bottom{grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr 3fr;gap:inherit}.stack{display:grid;gap:inherit;grid-template-rows:auto 1fr 1fr;min-width:0}.stack button,.instrument,.concert{position:relative;min-height:0}.stack img,.instrument img,.concert img{position:absolute;inset:0}.stack .title{grid-column:1/-1;justify-self:center}.records{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:inherit;min-width:0}.concert{grid-column:span 2;aspect-ratio:2.15;width:100%}.cover{aspect-ratio:1;width:100%;border-radius:12px}.cover img{object-fit:contain}@media (max-width: 700px){section{grid-template-rows:repeat(10,22vw) auto auto}.bottom{display:contents}.instrument{grid-area:9/3/11/5}.records,.stack{grid-column:1/-1}.stack{grid-template-columns:1fr 1fr;grid-template-rows:auto auto;order:1}.stack button{width:100%;aspect-ratio:4/3}}@media (max-width: 700px){main{--title-gap: 7px}}button[hidden]{display:none}h2,strong.title{font:400 23px/1.35 Arial,sans-serif;letter-spacing:-.8px}header h2{font-size:15px;letter-spacing:0;color:#455776}.lower{background:#c4cde1;border-radius:36px;padding:var(--title-gap) 16px 16px;margin-top:18px}.duo,.works,.pictures{display:grid;grid-template-columns:1fr 1fr;gap:11px}.lower h2{text-align:center;margin:0 0 var(--title-gap)}.duo>div{min-width:0}.pictures button:first-child{grid-column:span 2}.pictures button{width:100%;aspect-ratio:16 / 9;min-height:0;position:relative}.pictures img{position:absolute;inset:0}.desk{aspect-ratio:1.15;background:#141627;border-radius:21px;display:grid;place-items:center}.shell{color:#fff;width:88%;padding:16px;border-radius:14px;font:14px/1.8 monospace}.shell b{color:#92e6cf}.shell button{display:inline;color:#c6d8ff;cursor:pointer;font:inherit;margin-right:12px;text-decoration:underline}output{display:block;margin:6px 0;min-height:3.6em}.bar,.works a,footer{background:#edf2ff;border-radius:21px;padding:12px 16px}.bar{display:flex;align-items:center;gap:14px;margin-top:11px}#track{background:none;margin:0;padding:0;overflow-wrap:anywhere}.bar h2{margin:0 auto 0 0}#play{background:#253655;color:#fff;cursor:pointer;padding:8px 15px}.works a{display:flex;flex-direction:column;gap:10px}.works img{width:100%;aspect-ratio:2.2;object-fit:contain;background:#fff;border-radius:12px}.works a:first-child img{background:#1c1c29}footer h2{margin-right:auto}@media (max-width: 850px){.duo,.works{grid-template-columns:1fr}.desk{aspect-ratio:auto;min-height:220px}.shell{font-size:12px;padding:11px}.bar{flex-wrap:wrap;gap:8px;font-size:13px}.bar h2{width:100%;text-align:left}#play{margin-left:auto}h2,strong.title{font-size:19px}.duo{row-gap:var(--title-gap)}.lower{padding:var(--title-gap) 10px 10px;border-radius:24px}footer h2{width:100%;text-align:center}header h2{font-size:12px}}.close{position:sticky;top:18px;float:right;z-index:1;display:grid;place-items:center;margin:12px 10px 0 0;width:30px;height:30px;background:#253655;color:#fff;cursor:pointer;font:22px/1 Arial,sans-serif}.shell button[aria-pressed=true]{color:#92e6cf}:host(.dark) main{background:#181e2e;color:#edf2ff}:host(.dark) :is(header,.lower,section){background:#303b54}:host(.dark) :is(header h2,small,strong.title){color:#edf2ff}:host(.dark) :is(.bar,.works a,footer){background:#293249}header span{color:#182137}`, Mt = "blog-experience:v1", Lt = "blog-music:v1", Et = "blog-locale:v1";
function qn(a) {
  try {
    const t = JSON.parse(localStorage.getItem(Mt) ?? "null");
    return !t || t.schema !== 1 ? a : {
      ...a,
      ...t,
      schema: 1,
      minimal: !!(t.minimal ?? a.minimal ?? !1),
      overlayOpacity: It(Number(t.overlayOpacity ?? a.overlayOpacity), 0, 0.85)
    };
  } catch {
    return a;
  }
}
function Hn(a) {
  try {
    localStorage.setItem(Mt, JSON.stringify(a));
  } catch {
  }
}
function Dn(a, t) {
  try {
    const e = JSON.parse(localStorage.getItem(Lt) ?? "null");
    return {
      trackId: e?.trackId,
      volume: It(Number(e?.volume ?? a), 0, 1),
      order: e?.order ?? t,
      seek: Math.max(0, Number(e?.seek ?? 0))
    };
  } catch {
    return { volume: a, order: t, seek: 0 };
  }
}
function Fn(a) {
  try {
    localStorage.setItem(Lt, JSON.stringify(a));
  } catch {
  }
}
function Nn() {
  try {
    return localStorage.getItem(Et) ?? void 0;
  } catch {
    return;
  }
}
function Rn(a) {
  try {
    localStorage.setItem(Et, a);
  } catch {
  }
}
function It(a, t, e) {
  return Math.min(e, Math.max(t, a));
}
const jn = "takina-live2d-position-v1";
function zn() {
  try {
    localStorage.removeItem(jn);
  } catch {
  }
}
const Pe = "en", me = {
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
}, Vn = /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i, ee = /* @__PURE__ */ new Map([[Pe, { label: "English", messages: {} }]]), ze = /* @__PURE__ */ new Set(), Ve = /* @__PURE__ */ new Set();
let fe = Pe, pt = 0;
function Ke(a) {
  const t = a.trim().replace(/_/g, "-");
  if (!Vn.test(t)) throw new TypeError(`Invalid locale code: "${a}"`);
  return t.split("-").map((e, i) => i === 0 ? e.toLowerCase() : e.length === 2 ? e.toUpperCase() : e.length === 4 ? e[0].toUpperCase() + e.slice(1).toLowerCase() : e.toLowerCase()).join("-");
}
function Pt(a) {
  const t = {};
  if (!a || typeof a != "object") return t;
  for (const [e, i] of Object.entries(a))
    e in me && typeof i == "string" && (t[e] = i);
  return t;
}
function Ot() {
  Ve.forEach((a) => {
    try {
      a();
    } catch (t) {
      console.error(t);
    }
  });
}
function Ct() {
  ze.forEach((a) => {
    try {
      a(fe);
    } catch (t) {
      console.error(t);
    }
  });
}
function ht(a, t, e = {}) {
  const i = Ke(a), r = ee.get(i);
  ee.set(i, {
    ...r,
    label: t || r?.label || i,
    messages: { ...r?.messages, ...Pt(e) }
  }), Ot(), Ze().includes(i) && Ct();
}
function Gn(a) {
  const t = Ke(a.code), e = ee.get(t);
  ee.set(t, {
    ...e,
    label: a.label || e?.label || t,
    messages: e?.messages ?? {},
    load: () => Yn(a.url)
  }), Ot();
}
function Bt() {
  return [...ee].map(([a, t]) => ({ code: a, label: t.label }));
}
function ne() {
  return fe;
}
function Oe(a) {
  return _e(a, !0);
}
async function _e(a, t) {
  const e = Ge(a);
  if (!e) return !1;
  const i = ++pt;
  let r = !1;
  const [c, ...l] = Ze(e).map((f) => Wn(f)), h = Promise.all(l.map((f) => f.catch(() => !1)));
  try {
    r = await c;
  } catch (f) {
    return console.warn(`Locale "${e}" could not be loaded, keeping "${fe}".`, f), !1;
  }
  return r = (await h).includes(!0) || r, i !== pt ? !1 : (t && Rn(e), typeof document < "u" && (document.documentElement.lang = e), e === fe && !r || (fe = e, Ct()), !0);
}
function Wn(a) {
  const t = ee.get(a);
  return t?.load ? (t.pending ??= t.load().then((e) => {
    const i = e && typeof e == "object" && "messages" in e ? e.messages : e, r = ee.get(a);
    return r.pack = Pt(i), delete r.load, delete r.pending, !0;
  }, (e) => {
    throw delete ee.get(a)?.pending, e;
  }), t.pending) : Promise.resolve(!1);
}
function Ze(a = fe) {
  return [.../* @__PURE__ */ new Set([a, $t(a), Pe])];
}
function Ge(a) {
  let t;
  try {
    t = Ke(a);
  } catch {
    return;
  }
  if (ee.has(t)) return t;
  const e = $t(t);
  return ee.has(e) ? e : void 0;
}
function $t(a) {
  return a.split("-")[0];
}
function ce(a) {
  return ze.add(a), () => ze.delete(a);
}
function Un(a) {
  return Ve.add(a), () => Ve.delete(a);
}
function mt(a, t) {
  return t ? a.replace(/\{(\w+)\}/g, (e, i) => Object.hasOwn(t, i) ? String(t[i]) : e) : a;
}
function E(a, t) {
  for (const e of Ze()) {
    const i = ee.get(e), r = i?.messages[a] ?? i?.pack?.[a];
    if (r !== void 0) return mt(r, t);
  }
  return mt(me[a] ?? a, t);
}
function se(a) {
  a.setAttribute("lang", fe);
  const t = [a, ...a.querySelectorAll("[data-i18n], [data-i18n-attr]")];
  for (const e of t) {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) continue;
    const i = Xn(e.dataset.i18nParams), r = e.dataset.i18n;
    r && r in me && (e.textContent = E(r, i));
    for (const c of e.dataset.i18nAttr?.split(";") ?? []) {
      const [l, h] = c.split(":").map((f) => f.trim());
      l && h && h in me && e.setAttribute(l, E(h, i));
    }
  }
}
function Xn(a) {
  if (a)
    try {
      return JSON.parse(a);
    } catch {
      return;
    }
}
async function Yn(a) {
  const t = await fetch(a, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(6e3)
  });
  if (!t.ok) throw new Error(`Locale request failed: ${t.status}`);
  return t.json();
}
function Qn() {
  if (typeof navigator > "u" || /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|embedly/i.test(navigator.userAgent ?? ""))
    return;
  const a = navigator.languages?.length ? navigator.languages : navigator.language ? [navigator.language] : [];
  for (const t of a) {
    const e = Ge(t);
    if (e) return e;
    if (/^zh\b/i.test(t)) {
      const i = Ge("zh-CN");
      if (i) return i;
    }
  }
}
async function Jn(a = {}) {
  const t = typeof window > "u" ? void 0 : window.__NOVA_LOCALES__;
  for (const [i, r] of Object.entries(t ?? {}))
    try {
      ht(i, r.label, r.messages);
    } catch (c) {
      console.warn("Ignoring invalid injected locale pack.", c);
    }
  for (const i of a.locales ?? [])
    try {
      Gn(i);
    } catch (r) {
      console.warn("Ignoring invalid locale pack entry.", r);
    }
  typeof window < "u" && (window.__NOVA_I18N__ = { registerLocale: ht, setLocale: Oe, getLocale: ne, listLocales: Bt, t: E });
  const e = Nn();
  if (!(e && await _e(e, !1))) {
    if (a.defaultLocale === "auto") {
      const i = Qn();
      if (i && await _e(i, !1)) return;
    } else if (a.defaultLocale && await _e(a.defaultLocale, !1)) return;
    await _e(Pe, !1);
  }
}
function Kn(a, t) {
  const e = a.replace(/\/+$/, ""), i = (o, s) => ne().startsWith("zh") ? o : s, r = document.createElement("dialog");
  r.className = "ff-profile-dialog", r.setAttribute("aria-label", E("bento.bio.eyebrow"));
  const c = document.createElement("div");
  c.classList.toggle("dark", document.documentElement.dataset.theme === "dark"), r.append(c);
  const l = c.attachShadow({ mode: "open" });
  l.innerHTML = `<style>${$n}</style>
<main><button class="close" aria-label="${i("关闭", "Close")}" autofocus>×</button><header><img src="${e}/media/profile/avatar.webp" alt="井之上泷奈"><div><h2>About Me</h2><h1>Takina <small>立立子 / Li³⁺</small></h1>@Tak1naa<em> · ${i("北京交通大学 · 计算机科学与技术", "Beijing Jiaotong University · Computer Science")}</em>
<div><span>${i("公路车", "Cycling")}</span><span>${i("电吉他", "Guitar")}</span><span>${i("看 Live", "Live shows")}</span><span>${i("动画", "Anime")}</span><span>Linux</span><span>${i("Java 后端", "Java backend")}</span></div>
</div></header>
<section><button data-paper="mini white" style="grid-area:1/1/3/3;--phone:1/1/3/3"><strong class="title">My Perspective</strong><img src="${e}/media/profile/gate.webp" alt="树影下的交大校门" style="object-position:50% 18%"></button>
<button data-paper="mini mermaid-tail" style="grid-area:1/3/5/5;--phone:1/3/5/5"><img src="${e}/media/profile/bridge.webp" alt="桥上的骑行者" style="object-position:50% 68%"></button>
<button data-paper="mini landscape macaron" style="grid-area:1/5/3/7;--phone:5/1/7/3"><img src="${e}/media/profile/port.webp" alt="香港海港" style="object-position:center"></button>
<button data-paper="mini pink-lemonade" style="grid-area:3/1/5/2;--phone:3/1/5/2"><img src="${e}/media/profile/bloom.webp" alt="春天的花枝" style="object-position:center"></button>
<button data-paper="mini macaron" style="grid-area:3/2/5/3;--phone:3/2/5/3"><img src="${e}/media/profile/ride.webp" alt="林荫路上的车队" style="object-position:75% 50%"></button>
<button data-paper="wide black" style="grid-area:3/5/5/7;--phone:5/3/7/5"><img src="${e}/media/profile/shore.webp" alt="岩洞外的海岸" style="object-position:center"></button>
<button data-paper="square sunset" style="grid-area:5/1/7/3;--phone:7/1/9/3"><img src="${e}/media/profile/dusk.webp" alt="交大的晚霞" style="object-position:center"></button>
<button data-paper="mini landscape macaron" style="grid-area:5/3/7/5;--phone:7/3/9/5"><strong class="title">On Wheels</strong><img src="${e}/media/profile/bikes.webp" alt="${i("操场旁的公路车", "Road bikes by the track")}" style="object-position:center"></button>
<button data-paper="mini mermaid-tail" style="grid-area:5/5/7/6;--phone:9/1/11/2"><img src="${e}/media/profile/hills.webp" alt="山谷" style="object-position:center"></button>
<button data-paper="wide black" style="grid-area:5/6/7/7;--phone:9/2/11/3"><img src="${e}/media/profile/wave.webp" alt="海浪" style="object-position:center"></button>
<div class="bottom">
<div class="stack">
<strong class="title">Myself</strong>
<button data-paper="mini landscape soft-lavender"><img src="${e}/media/profile/reflection.webp" alt="屏幕里的倒影"></button>
<button data-paper="i-type red"><img src="${e}/media/profile/bow.webp" alt="红色领结"></button>
</div>
<button data-paper="mini black" class="instrument"><img src="${e}/media/profile/guitar.webp" alt="${i("灯下的电吉他", "Electric guitar")}"></button>
<div class="records">
<button data-paper="wide black" class="concert"><img src="${e}/media/profile/live.webp" alt="TOGENASHI TOGEARI 香港现场"></button>
<button data-paper="i-type blue" class="cover"><img src="${e}/media/profile/bass.jpg" alt="GIRLS BAND CRY 蓝色贝斯封面"></button>
<button data-paper="i-type black" class="cover"><img src="${e}/media/profile/band.jpg" alt="全部をさらして生きてやる 专辑封面"></button>
</div></div>
</section>
<div class="bar"><h2>My Music</h2><span id="track"></span><button id="play"></button><a href="${e}/music/">${i("音乐页", "Music")} ↗</a></div>
<div class="lower duo">
<div><h2>My Aesthetic</h2>
<div class="pictures">
<button data-paper="mini landscape rainbow"><img class="widescreen" src="${e}/media/profile/lyco-red.jpg" alt="泷奈 · 红色背景与水手服"></button>
<button data-paper="wide white"><img class="widescreen" src="${e}/media/profile/lyco-guitar.jpg" alt="泷奈 · 白色连帽衫与吉他"></button>
<button data-paper="mini landscape mermaid-tail"><img class="widescreen" src="${e}/media/profile/lyco-blue.jpg" alt="泷奈 · 蓝色背景与红丝带"></button>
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
  const h = l.querySelector("dialog");
  let f;
  for (const o of l.querySelectorAll(
    "button:has(img)"
  ))
    o.onclick = () => {
      h.className = o.dataset.paper ?? "wide white", f ??= Bn(h);
      const s = o.querySelector("img").cloneNode();
      s.draggable = !1, f(s);
    };
  const g = l.querySelectorAll("[data-info]");
  for (const o of g)
    o.onclick = () => {
      l.querySelector("output").innerText = o.dataset.info.replace(
        "|",
        `
`
      ), g.forEach(
        (s) => s.setAttribute("aria-pressed", String(s === o))
      );
    };
  g[0].click();
  const v = l.querySelector("#play");
  v.hidden = !t, v.onclick = () => t?.toggle();
  const n = t?.subscribe(({ playing: o, title: s, artists: d }) => {
    v.textContent = E(o ? "media.pause" : "media.play"), l.querySelector("#track").textContent = [s, d].filter(Boolean).join(" · ");
  });
  return l.querySelector(".close").onclick = () => r.close(), r.onclick = (o) => {
    o.target === r && r.close();
  }, r.onclose = () => {
    n?.(), r.remove();
  }, document.body.append(r), r.showModal(), r;
}
function z(a, t = 18) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${a}</svg>`;
}
const I = {
  // Topbar & navigation
  languages: z('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
  rss: z('<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>'),
  sunMedium: z('<circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>'),
  moonStar: z('<path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'),
  bookOpen: z('<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>'),
  compass: z('<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'),
  search: z('<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>'),
  menu: z('<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
  close: z('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  arrowUp: z('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
  // Music player, dock & bento controls (16px optical size for compact player controls)
  play: z('<path d="M6 4.75a1.25 1.25 0 0 1 1.88-1.08l11.25 6.75a1.25 1.25 0 0 1 0 2.16L7.88 19.33A1.25 1.25 0 0 1 6 18.25z"/>', 16),
  pause: z('<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>', 16),
  skipBack: z('<path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"/><path d="M3 20V4"/>', 15),
  skipForward: z('<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>', 15),
  repeat: z('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', 15),
  repeatOne: z('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>', 15),
  shuffle: z('<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>', 15),
  listOrdered: z('<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', 15),
  chevronUp: z('<path d="m18 15-6-6-6 6"/>', 17),
  image: z('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', 17),
  film: z('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>', 17),
  slidersHorizontal: z('<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>', 18)
}, Zn = 3;
function Me(a) {
  return ne().toLowerCase().startsWith("zh") ? a["zh-CN"] : a.en;
}
function ae(a) {
  return a.replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
class ei {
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
    const i = this.featuredProject(), r = this.resolveUrl(i?.url ?? "/blog/posts/speedtest-architecture/"), c = /^https?:\/\//i.test(r) ? ' target="_blank" rel="noopener noreferrer"' : "", h = (i?.tags?.length ? i.tags : ["WebWorker", "HAProxy TLS", "Redis"]).map((m) => `<li>${ae(m)}</li>`).join(""), f = this.resolveUrl("/blog/media/profile/avatar.webp"), g = this.resolveUrl("/blog/archives/"), v = this.resolveUrl("/blog/projects/"), n = this.resolveUrl("/blog/about/"), o = this.projects?.profile?.github ?? "https://github.com/Tak1naa";
    e.innerHTML = `
      <article class="ff-bento-card ff-bento-featured">
        <header class="ff-bento-eyebrow"><span data-i18n="bento.featured.eyebrow"></span><span class="ff-bento-dot" aria-hidden="true"></span></header>
        <h2 class="ff-bento-title">
          <a href="${ae(r)}"${c} data-bento-featured="title" data-i18n="bento.featured.title"></a>
        </h2>
        <p class="ff-bento-text" data-bento-featured="summary" data-i18n="bento.featured.description"></p>
        <ul class="ff-bento-badges" data-i18n-attr="aria-label:bento.featured.technologies">${h}</ul>
        <dl class="ff-bento-specs" data-bento-featured="metrics"></dl>
        <a class="ff-bento-link" href="${ae(r)}"${c}><span data-bento-featured="cta" data-i18n="bento.featured.cta"></span> <span aria-hidden="true">→</span></a>
      </article>

      <article class="ff-bento-card ff-bento-bio">
        <button class="ff-profile-trigger" type="button" aria-haspopup="dialog">
          <span class="ff-bento-eyebrow"><span data-i18n="bento.bio.eyebrow"></span><span aria-hidden="true">↗</span></span>
          <span class="ff-bento-profile">
            <img src="${ae(f)}" alt="" loading="lazy">
            <span><strong class="ff-bento-title">Takina</strong><br>立立子 / Li³⁺</span>
          </span>
          <span class="ff-profile-strip" aria-hidden="true">
            ${["dusk.webp", "bikes.webp", "wave.webp"].map((m) => `<img src="${ae(this.resolveUrl("/blog/media/profile/" + m))}" alt="" loading="lazy">`).join("")}
          </span>
        </button>
        <nav class="ff-bento-profile-links" data-i18n-attr="aria-label:bento.bio.linksLabel">
          <a href="${ae(o)}" target="_blank" rel="noopener noreferrer" data-i18n="bento.bio.github"></a>
          <a href="${ae(v)}" data-i18n="bento.bio.projects"></a>
          <a href="${ae(n)}" data-i18n="bento.bio.about"></a>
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
        <header class="ff-bento-eyebrow"><span data-i18n="bento.writing.eyebrow"></span><a href="${ae(g)}" data-i18n="bento.writing.archive"></a></header>
        <blockquote class="ff-bento-epigraph"><span data-i18n="bento.writing.epigraph"></span><cite data-i18n="bento.writing.epigraphAuthor"></cite></blockquote>
        <ol class="ff-bento-posts"></ol>
      </article>`, e.querySelector(".ff-profile-trigger").onclick = () => {
      this.profile = Kn(this.homePath, this.music);
    }, this.renderPosts(e.querySelector(".ff-bento-posts")), e.addEventListener("click", this.onClick);
    const s = e.querySelector(".ff-bento-audio"), d = () => {
      se(e), this.renderFeatured(e, i), this.renderMusic(s);
    };
    d(), this.unsubscribeLocale = ce(d), this.music ? this.unsubscribeMusic = this.music.subscribe((m) => {
      this.snapshot = m, this.renderMusic(s);
    }) : s.querySelectorAll("button").forEach((m) => {
      m.disabled = !0;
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
    const r = t.querySelector('[data-bento-featured="title"]'), c = t.querySelector('[data-bento-featured="summary"]'), l = t.querySelector('[data-bento-featured="cta"]');
    r && (r.textContent = Me(e.title)), c && (c.textContent = Me(e.summary)), l && (l.textContent = Me(e.cta)), i && (e.metrics?.length ? (i.hidden = !1, i.replaceChildren(...e.metrics.map((h) => {
      const f = document.createElement("div"), g = document.createElement("dt");
      g.textContent = Me(h.label);
      const v = document.createElement("dd");
      return v.textContent = h.value, f.append(v, g), f;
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
      const l = document.createElement("span");
      if (l.className = "ff-bento-meta", i.date) {
        const h = document.createElement("time");
        h.textContent = i.date, i.datetime && (h.dateTime = i.datetime), l.append(h);
      }
      for (const h of i.tags.slice(0, 2)) {
        const f = document.createElement("span");
        f.textContent = `#${h}`, l.append(f);
      }
      r.append(c, l), t.append(r);
    }
  }
  collectPosts() {
    const t = document.querySelectorAll("#recent-posts .recent-post-item"), e = [];
    for (const i of t) {
      const r = i.querySelector("a.article-title");
      if (!r?.href) continue;
      const c = i.querySelector(".post-meta-date time");
      if (e.push({
        title: r.title || r.textContent?.trim() || E("bento.writing.untitled"),
        href: r.getAttribute("href") ?? r.href,
        date: c?.textContent?.trim() || void 0,
        datetime: c?.getAttribute("datetime") ?? void 0,
        tags: [...i.querySelectorAll(".article-meta__tags")].map((l) => l.textContent?.replace(/^#/, "").trim() ?? "").filter(Boolean)
      }), e.length === Zn) break;
    }
    return e;
  }
  /** Before the player reports (or without one), the card shows its idle copy. */
  renderMusic(t) {
    const e = this.snapshot, i = t.querySelector("[data-bento=title]"), r = t.querySelector("[data-bento=artists]"), c = t.querySelector("[data-bento=play]"), l = t.querySelector("[data-bento=open]");
    if (!e) {
      t.dataset.state = this.music ? "idle" : "offline", i.textContent = E("bento.audio.idleTitle"), r.textContent = E(this.music ? "bento.audio.paused" : "bento.audio.unavailable"), c.setAttribute("aria-label", E("media.play")), l.setAttribute("aria-label", E("media.openPlayer"));
      return;
    }
    t.dataset.state = e.playing ? "playing" : "idle", i.textContent = e.title, r.textContent = e.artists || E(e.playing ? "bento.audio.playing" : "bento.audio.paused"), c.innerHTML = e.playing ? I.pause : I.play, c.setAttribute("aria-label", E(e.playing ? "media.pause" : "media.play")), l.setAttribute("aria-expanded", String(e.open)), l.setAttribute("aria-label", E(e.open ? "media.closePlayer" : "media.openPlayer"));
  }
  onClick = (t) => {
    const e = t.target.closest("button[data-bento]");
    !e || e.disabled || !this.music || (e.dataset.bento === "play" && this.music.toggle(), e.dataset.bento === "open" && this.music.setOpen(!this.music.isOpen()));
  };
}
const ti = 160, ni = 12;
class ii {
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
      </div>`, e || this.root.querySelector("[data-slot=audio]")?.remove(), document.body.append(this.root), this.root.addEventListener("click", this.onClick), this.root.addEventListener("transitionend", this.onTransitionEnd), document.addEventListener("keydown", this.onKeydown), window.addEventListener("scroll", this.onScroll, { passive: !0 }), window.addEventListener("resize", this.notifyMove, { passive: !0 }), this.themeObserver = new MutationObserver(() => this.syncTheme()), this.themeObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), se(this.root), this.syncTheme(), this.unsubscribeLocale = ce(() => this.renderLocale()), e && (e.setDocked(!0), this.unsubscribeMusic = e.subscribe((i) => {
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
      e.disabled = !t.videoAvailable, e.innerHTML = r ? I.film : I.image, e.setAttribute("aria-pressed", String(r)), e.title = E(t.videoAvailable ? r ? "dock.background.video" : "dock.background.wallpaper" : "dock.background.unavailable");
    }
    const i = this.button("companion");
    i && (i.closest(".ff-dock-slot").hidden = !t.companionAvailable, i.setAttribute("aria-pressed", String(t.companion)), i.title = E(t.companion ? "dock.companion.dismiss" : "dock.companion.call")), this.root.classList.toggle("has-companion", t.companionAvailable && t.companion), this.notifyMove();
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
      t < ti || i || this.travel < -6 ? this.setHidden(!1) : this.travel > ni && this.setHidden(!0);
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
    e && (e.innerHTML = t.playing ? I.pause : I.play, e.setAttribute("aria-label", E(t.playing ? "media.pause" : "media.play")));
    const i = this.button("expand");
    i && (i.setAttribute("aria-expanded", String(t.open)), i.setAttribute("aria-label", E(t.open ? "media.closePlayer" : "media.openPlayer")));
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
    e && (e.innerHTML = t ? I.sunMedium : I.moonStar, e.setAttribute("aria-pressed", String(t)), e.title = E(t ? "dock.theme.toLight" : "dock.theme.toDark"));
  }
  toTop() {
    window.scrollTo({ top: 0, behavior: this.reducedMotion.matches ? "auto" : "smooth" });
  }
  button(t) {
    return this.root.querySelector(`[data-dock=${t}]`);
  }
}
class oi {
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
function We(a, t) {
  const e = a.querySelector(".ff-quote-source");
  e && (e.textContent = E("quotes.source", { work: t.work, character: t.character }), e.href = t.originalSource ?? t.source, e.title = E("quotes.sourceTitle"), e.dataset.work = t.work, e.dataset.character = t.character);
}
function ri(a = document) {
  a.querySelectorAll(".ff-quote-source[data-work]").forEach((t) => {
    t.textContent = E("quotes.source", { work: t.dataset.work ?? "", character: t.dataset.character ?? "" }), t.title = E("quotes.sourceTitle");
  });
}
class ai {
  constructor(t) {
    this.config = t, this.quotes = new oi(t.site);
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
    let l = c;
    We(t.parentElement, l);
    const h = ++this.quoteGeneration, f = () => {
      if (h !== this.quoteGeneration || !t.isConnected) return;
      const g = Array.from(l.text), v = Array.from(l.ja ?? "");
      i += r ? -1 : 1, t.textContent = g.slice(0, Math.max(0, i)).join(""), e.textContent = v.slice(0, Math.max(0, i)).join("");
      let n = r ? 50 : 90;
      if (!r && i >= Math.max(g.length, v.length))
        r = !0, n = 5e3;
      else if (r && i <= 0) {
        r = !1, this.quotes.next().then((o) => {
          h === this.quoteGeneration && (l = o, We(t.parentElement, l), this.typingTimer = window.setTimeout(f, 350));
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
    const l = (h) => {
      if (h - c >= 32 && !document.hidden) {
        c = h, e.clearRect(0, 0, window.innerWidth, window.innerHeight), e.fillStyle = "rgba(182,178,255,.68)";
        for (const f of r)
          f.y += f.speed, f.x += Math.sin((f.y + f.x) / 70) * 0.3, f.y > window.innerHeight + 12 && (f.y = -12, f.x = Math.random() * window.innerWidth), e.beginPath(), e.ellipse(f.x, f.y, f.size, f.size * 0.55, f.y / 90, 0, Math.PI * 2), e.fill();
      }
      this.fallbackFrame = requestAnimationFrame(l);
    };
    this.fallbackFrame = requestAnimationFrame(l);
  }
}
class si {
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
var ve = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Fe = {};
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
function ci() {
  return gt || (gt = 1, function(a) {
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
            for (var s = 0; s < o._howls.length; s++)
              if (!o._howls[s]._webAudio)
                for (var d = o._howls[s]._getSoundIds(), p = 0; p < d.length; p++) {
                  var m = o._howls[s]._soundById(d[p]);
                  m && m._node && (m._node.volume = m._volume * n);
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
          for (var s = 0; s < o._howls.length; s++)
            if (!o._howls[s]._webAudio)
              for (var d = o._howls[s]._getSoundIds(), p = 0; p < d.length; p++) {
                var m = o._howls[s]._soundById(d[p]);
                m && m._node && (m._node.muted = n ? !0 : m._muted);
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
          var s = o.canPlayType("audio/mpeg;").replace(/^no$/, ""), d = n._navigator ? n._navigator.userAgent : "", p = d.match(/OPR\/(\d+)/g), m = p && parseInt(p[0].split("/")[1], 10) < 33, u = d.indexOf("Safari") !== -1 && d.indexOf("Chrome") === -1, b = d.match(/Version\/(.*?) /), y = u && b && parseInt(b[1], 10) < 15;
          return n._codecs = {
            mp3: !!(!m && (s || o.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!s,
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
            var o = function(s) {
              for (; n._html5AudioPool.length < n.html5PoolSize; )
                try {
                  var d = new Audio();
                  d._unlocked = !0, n._releaseHtml5Audio(d);
                } catch {
                  n.noAudio = !0;
                  break;
                }
              for (var p = 0; p < n._howls.length; p++)
                if (!n._howls[p]._webAudio)
                  for (var m = n._howls[p]._getSoundIds(), u = 0; u < m.length; u++) {
                    var b = n._howls[p]._soundById(m[u]);
                    b && b._node && !b._node._unlocked && (b._node._unlocked = !0, b._node.load());
                  }
              n._autoResume();
              var y = n.ctx.createBufferSource();
              y.buffer = n._scratchBuffer, y.connect(n.ctx.destination), typeof y.start > "u" ? y.noteOn(0) : y.start(0), typeof n.ctx.resume == "function" && n.ctx.resume(), y.onended = function() {
                y.disconnect(0), n._audioUnlocked = !0, document.removeEventListener("touchstart", o, !0), document.removeEventListener("touchend", o, !0), document.removeEventListener("click", o, !0), document.removeEventListener("keydown", o, !0);
                for (var _ = 0; _ < n._howls.length; _++)
                  n._howls[_]._emit("unlock");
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
                for (var s = 0; s < n._howls[o]._sounds.length; s++)
                  if (!n._howls[o]._sounds[s]._paused)
                    return n;
              }
            return n._suspendTimer && clearTimeout(n._suspendTimer), n._suspendTimer = setTimeout(function() {
              if (n.autoSuspend) {
                n._suspendTimer = null, n.state = "suspending";
                var d = function() {
                  n.state = "suspended", n._resumeAfterSuspend && (delete n._resumeAfterSuspend, n._autoResume());
                };
                n.ctx.suspend().then(d, d);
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
          for (var s = 0; s < n._src.length; s++) {
            var d, p;
            if (n._format && n._format[s])
              d = n._format[s];
            else {
              if (p = n._src[s], typeof p != "string") {
                n._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              d = /^data:audio\/([^;,]+);/i.exec(p), d || (d = /\.([^.]+)$/.exec(p.split("?", 1)[0])), d && (d = d[1].toLowerCase());
            }
            if (d || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), d && e.codecs(d)) {
              o = n._src[s];
              break;
            }
          }
          if (!o) {
            n._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          return n._src = o, n._state = "loading", window.location.protocol === "https:" && o.slice(0, 5) === "http:" && (n._html5 = !0, n._webAudio = !1), new r(n), n._webAudio && l(n), n;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(n, o) {
          var s = this, d = null;
          if (typeof n == "number")
            d = n, n = null;
          else {
            if (typeof n == "string" && s._state === "loaded" && !s._sprite[n])
              return null;
            if (typeof n > "u" && (n = "__default", !s._playLock)) {
              for (var p = 0, m = 0; m < s._sounds.length; m++)
                s._sounds[m]._paused && !s._sounds[m]._ended && (p++, d = s._sounds[m]._id);
              p === 1 ? n = null : d = null;
            }
          }
          var u = d ? s._soundById(d) : s._inactiveSound();
          if (!u)
            return null;
          if (d && !n && (n = u._sprite || "__default"), s._state !== "loaded") {
            u._sprite = n, u._ended = !1;
            var b = u._id;
            return s._queue.push({
              event: "play",
              action: function() {
                s.play(b);
              }
            }), b;
          }
          if (d && !u._paused)
            return o || s._loadQueue("play"), u._id;
          s._webAudio && e._autoResume();
          var y = Math.max(0, u._seek > 0 ? u._seek : s._sprite[n][0] / 1e3), _ = Math.max(0, (s._sprite[n][0] + s._sprite[n][1]) / 1e3 - y), T = _ * 1e3 / Math.abs(u._rate), A = s._sprite[n][0] / 1e3, k = (s._sprite[n][0] + s._sprite[n][1]) / 1e3;
          u._sprite = n, u._ended = !1;
          var M = function() {
            u._paused = !1, u._seek = y, u._start = A, u._stop = k, u._loop = !!(u._loop || s._sprite[n][2]);
          };
          if (y >= k) {
            s._ended(u);
            return;
          }
          var x = u._node;
          if (s._webAudio) {
            var D = function() {
              s._playLock = !1, M(), s._refreshBuffer(u);
              var w = u._muted || s._muted ? 0 : u._volume;
              x.gain.setValueAtTime(w, e.ctx.currentTime), u._playStart = e.ctx.currentTime, typeof x.bufferSource.start > "u" ? u._loop ? x.bufferSource.noteGrainOn(0, y, 86400) : x.bufferSource.noteGrainOn(0, y, _) : u._loop ? x.bufferSource.start(0, y, 86400) : x.bufferSource.start(0, y, _), T !== 1 / 0 && (s._endTimers[u._id] = setTimeout(s._ended.bind(s, u), T)), o || setTimeout(function() {
                s._emit("play", u._id), s._loadQueue();
              }, 0);
            };
            e.state === "running" && e.ctx.state !== "interrupted" ? D() : (s._playLock = !0, s.once("resume", D), s._clearTimer(u._id));
          } else {
            var C = function() {
              x.currentTime = y, x.muted = u._muted || s._muted || e._muted || x.muted, x.volume = u._volume * e.volume(), x.playbackRate = u._rate;
              try {
                var w = x.play();
                if (w && typeof Promise < "u" && (w instanceof Promise || typeof w.then == "function") ? (s._playLock = !0, M(), w.then(function() {
                  s._playLock = !1, x._unlocked = !0, o ? s._loadQueue() : s._emit("play", u._id);
                }).catch(function() {
                  s._playLock = !1, s._emit("playerror", u._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), u._ended = !0, u._paused = !0;
                })) : o || (s._playLock = !1, M(), s._emit("play", u._id)), x.playbackRate = u._rate, x.paused) {
                  s._emit("playerror", u._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                n !== "__default" || u._loop ? s._endTimers[u._id] = setTimeout(s._ended.bind(s, u), T) : (s._endTimers[u._id] = function() {
                  s._ended(u), x.removeEventListener("ended", s._endTimers[u._id], !1);
                }, x.addEventListener("ended", s._endTimers[u._id], !1));
              } catch (L) {
                s._emit("playerror", u._id, L);
              }
            };
            x.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" && (x.src = s._src, x.load());
            var V = window && window.ejecta || !x.readyState && e._navigator.isCocoonJS;
            if (x.readyState >= 3 || V)
              C();
            else {
              s._playLock = !0, s._state = "loading";
              var X = function() {
                s._state = "loaded", C(), x.removeEventListener(e._canPlayEvent, X, !1);
              };
              x.addEventListener(e._canPlayEvent, X, !1), s._clearTimer(u._id);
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
          for (var s = o._getSoundIds(n), d = 0; d < s.length; d++) {
            o._clearTimer(s[d]);
            var p = o._soundById(s[d]);
            if (p && !p._paused && (p._seek = o.seek(s[d]), p._rateSeek = 0, p._paused = !0, o._stopFade(s[d]), p._node))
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
          var s = this;
          if (s._state !== "loaded" || s._playLock)
            return s._queue.push({
              event: "stop",
              action: function() {
                s.stop(n);
              }
            }), s;
          for (var d = s._getSoundIds(n), p = 0; p < d.length; p++) {
            s._clearTimer(d[p]);
            var m = s._soundById(d[p]);
            m && (m._seek = m._start || 0, m._rateSeek = 0, m._paused = !0, m._ended = !0, s._stopFade(d[p]), m._node && (s._webAudio ? m._node.bufferSource && (typeof m._node.bufferSource.stop > "u" ? m._node.bufferSource.noteOff(0) : m._node.bufferSource.stop(0), s._cleanBuffer(m._node)) : (!isNaN(m._node.duration) || m._node.duration === 1 / 0) && (m._node.currentTime = m._start || 0, m._node.pause(), m._node.duration === 1 / 0 && s._clearSound(m._node))), o || s._emit("stop", m._id));
          }
          return s;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(n, o) {
          var s = this;
          if (s._state !== "loaded" || s._playLock)
            return s._queue.push({
              event: "mute",
              action: function() {
                s.mute(n, o);
              }
            }), s;
          if (typeof o > "u")
            if (typeof n == "boolean")
              s._muted = n;
            else
              return s._muted;
          for (var d = s._getSoundIds(o), p = 0; p < d.length; p++) {
            var m = s._soundById(d[p]);
            m && (m._muted = n, m._interval && s._stopFade(m._id), s._webAudio && m._node ? m._node.gain.setValueAtTime(n ? 0 : m._volume, e.ctx.currentTime) : m._node && (m._node.muted = e._muted ? !0 : n), s._emit("mute", m._id));
          }
          return s;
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
          var n = this, o = arguments, s, d;
          if (o.length === 0)
            return n._volume;
          if (o.length === 1 || o.length === 2 && typeof o[1] > "u") {
            var p = n._getSoundIds(), m = p.indexOf(o[0]);
            m >= 0 ? d = parseInt(o[0], 10) : s = parseFloat(o[0]);
          } else o.length >= 2 && (s = parseFloat(o[0]), d = parseInt(o[1], 10));
          var u;
          if (typeof s < "u" && s >= 0 && s <= 1) {
            if (n._state !== "loaded" || n._playLock)
              return n._queue.push({
                event: "volume",
                action: function() {
                  n.volume.apply(n, o);
                }
              }), n;
            typeof d > "u" && (n._volume = s), d = n._getSoundIds(d);
            for (var b = 0; b < d.length; b++)
              u = n._soundById(d[b]), u && (u._volume = s, o[2] || n._stopFade(d[b]), n._webAudio && u._node && !u._muted ? u._node.gain.setValueAtTime(s, e.ctx.currentTime) : u._node && !u._muted && (u._node.volume = s * e.volume()), n._emit("volume", u._id));
          } else
            return u = d ? n._soundById(d) : n._sounds[0], u ? u._volume : 0;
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
        fade: function(n, o, s, d) {
          var p = this;
          if (p._state !== "loaded" || p._playLock)
            return p._queue.push({
              event: "fade",
              action: function() {
                p.fade(n, o, s, d);
              }
            }), p;
          n = Math.min(Math.max(0, parseFloat(n)), 1), o = Math.min(Math.max(0, parseFloat(o)), 1), s = parseFloat(s), p.volume(n, d);
          for (var m = p._getSoundIds(d), u = 0; u < m.length; u++) {
            var b = p._soundById(m[u]);
            if (b) {
              if (d || p._stopFade(m[u]), p._webAudio && !b._muted) {
                var y = e.ctx.currentTime, _ = y + s / 1e3;
                b._volume = n, b._node.gain.setValueAtTime(n, y), b._node.gain.linearRampToValueAtTime(o, _);
              }
              p._startFadeInterval(b, n, o, s, m[u], typeof d > "u");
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
        _startFadeInterval: function(n, o, s, d, p, m) {
          var u = this, b = o, y = s - o, _ = Math.abs(y / 0.01), T = Math.max(4, _ > 0 ? d / _ : d), A = Date.now();
          n._fadeTo = s, n._interval = setInterval(function() {
            var k = (Date.now() - A) / d;
            A = Date.now(), b += y * k, b = Math.round(b * 100) / 100, y < 0 ? b = Math.max(s, b) : b = Math.min(s, b), u._webAudio ? n._volume = b : u.volume(b, n._id, !0), m && (u._volume = b), (s < o && b <= s || s > o && b >= s) && (clearInterval(n._interval), n._interval = null, n._fadeTo = null, u.volume(s, n._id), u._emit("fade", n._id));
          }, T);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(n) {
          var o = this, s = o._soundById(n);
          return s && s._interval && (o._webAudio && s._node.gain.cancelScheduledValues(e.ctx.currentTime), clearInterval(s._interval), s._interval = null, o.volume(s._fadeTo, n), s._fadeTo = null, o._emit("fade", n)), o;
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
          var n = this, o = arguments, s, d, p;
          if (o.length === 0)
            return n._loop;
          if (o.length === 1)
            if (typeof o[0] == "boolean")
              s = o[0], n._loop = s;
            else
              return p = n._soundById(parseInt(o[0], 10)), p ? p._loop : !1;
          else o.length === 2 && (s = o[0], d = parseInt(o[1], 10));
          for (var m = n._getSoundIds(d), u = 0; u < m.length; u++)
            p = n._soundById(m[u]), p && (p._loop = s, n._webAudio && p._node && p._node.bufferSource && (p._node.bufferSource.loop = s, s && (p._node.bufferSource.loopStart = p._start || 0, p._node.bufferSource.loopEnd = p._stop, n.playing(m[u]) && (n.pause(m[u], !0), n.play(m[u], !0)))));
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
          var n = this, o = arguments, s, d;
          if (o.length === 0)
            d = n._sounds[0]._id;
          else if (o.length === 1) {
            var p = n._getSoundIds(), m = p.indexOf(o[0]);
            m >= 0 ? d = parseInt(o[0], 10) : s = parseFloat(o[0]);
          } else o.length === 2 && (s = parseFloat(o[0]), d = parseInt(o[1], 10));
          var u;
          if (typeof s == "number") {
            if (n._state !== "loaded" || n._playLock)
              return n._queue.push({
                event: "rate",
                action: function() {
                  n.rate.apply(n, o);
                }
              }), n;
            typeof d > "u" && (n._rate = s), d = n._getSoundIds(d);
            for (var b = 0; b < d.length; b++)
              if (u = n._soundById(d[b]), u) {
                n.playing(d[b]) && (u._rateSeek = n.seek(d[b]), u._playStart = n._webAudio ? e.ctx.currentTime : u._playStart), u._rate = s, n._webAudio && u._node && u._node.bufferSource ? u._node.bufferSource.playbackRate.setValueAtTime(s, e.ctx.currentTime) : u._node && (u._node.playbackRate = s);
                var y = n.seek(d[b]), _ = (n._sprite[u._sprite][0] + n._sprite[u._sprite][1]) / 1e3 - y, T = _ * 1e3 / Math.abs(u._rate);
                (n._endTimers[d[b]] || !u._paused) && (n._clearTimer(d[b]), n._endTimers[d[b]] = setTimeout(n._ended.bind(n, u), T)), n._emit("rate", u._id);
              }
          } else
            return u = n._soundById(d), u ? u._rate : n._rate;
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
          var n = this, o = arguments, s, d;
          if (o.length === 0)
            n._sounds.length && (d = n._sounds[0]._id);
          else if (o.length === 1) {
            var p = n._getSoundIds(), m = p.indexOf(o[0]);
            m >= 0 ? d = parseInt(o[0], 10) : n._sounds.length && (d = n._sounds[0]._id, s = parseFloat(o[0]));
          } else o.length === 2 && (s = parseFloat(o[0]), d = parseInt(o[1], 10));
          if (typeof d > "u")
            return 0;
          if (typeof s == "number" && (n._state !== "loaded" || n._playLock))
            return n._queue.push({
              event: "seek",
              action: function() {
                n.seek.apply(n, o);
              }
            }), n;
          var u = n._soundById(d);
          if (u)
            if (typeof s == "number" && s >= 0) {
              var b = n.playing(d);
              b && n.pause(d, !0), u._seek = s, u._ended = !1, n._clearTimer(d), !n._webAudio && u._node && !isNaN(u._node.duration) && (u._node.currentTime = s);
              var y = function() {
                b && n.play(d, !0), n._emit("seek", d);
              };
              if (b && !n._webAudio) {
                var _ = function() {
                  n._playLock ? setTimeout(_, 0) : y();
                };
                setTimeout(_, 0);
              } else
                y();
            } else if (n._webAudio) {
              var T = n.playing(d) ? e.ctx.currentTime - u._playStart : 0, A = u._rateSeek ? u._rateSeek - u._seek : 0;
              return u._seek + (A + T * Math.abs(u._rate));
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
            var s = o._soundById(n);
            return s ? !s._paused : !1;
          }
          for (var d = 0; d < o._sounds.length; d++)
            if (!o._sounds[d]._paused)
              return !0;
          return !1;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(n) {
          var o = this, s = o._duration, d = o._soundById(n);
          return d && (s = o._sprite[d._sprite][1] / 1e3), s;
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
          for (var n = this, o = n._sounds, s = 0; s < o.length; s++)
            o[s]._paused || n.stop(o[s]._id), n._webAudio || (n._clearSound(o[s]._node), o[s]._node.removeEventListener("error", o[s]._errorFn, !1), o[s]._node.removeEventListener(e._canPlayEvent, o[s]._loadFn, !1), o[s]._node.removeEventListener("ended", o[s]._endFn, !1), e._releaseHtml5Audio(o[s]._node)), delete o[s]._node, n._clearTimer(o[s]._id);
          var d = e._howls.indexOf(n);
          d >= 0 && e._howls.splice(d, 1);
          var p = !0;
          for (s = 0; s < e._howls.length; s++)
            if (e._howls[s]._src === n._src || n._src.indexOf(e._howls[s]._src) >= 0) {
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
        on: function(n, o, s, d) {
          var p = this, m = p["_on" + n];
          return typeof o == "function" && m.push(d ? { id: s, fn: o, once: d } : { id: s, fn: o }), p;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(n, o, s) {
          var d = this, p = d["_on" + n], m = 0;
          if (typeof o == "number" && (s = o, o = null), o || s)
            for (m = 0; m < p.length; m++) {
              var u = s === p[m].id;
              if (o === p[m].fn && u || !o && u) {
                p.splice(m, 1);
                break;
              }
            }
          else if (n)
            d["_on" + n] = [];
          else {
            var b = Object.keys(d);
            for (m = 0; m < b.length; m++)
              b[m].indexOf("_on") === 0 && Array.isArray(d[b[m]]) && (d[b[m]] = []);
          }
          return d;
        },
        /**
         * Listen to a custom event and remove it once fired.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @return {Howl}
         */
        once: function(n, o, s) {
          var d = this;
          return d.on(n, o, s, 1), d;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(n, o, s) {
          for (var d = this, p = d["_on" + n], m = p.length - 1; m >= 0; m--)
            (!p[m].id || p[m].id === o || n === "load") && (setTimeout((function(u) {
              u.call(this, o, s);
            }).bind(d, p[m].fn), 0), p[m].once && d.off(n, p[m].fn, p[m].id));
          return d._loadQueue(n), d;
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
            var s = o._queue[0];
            s.event === n && (o._queue.shift(), o._loadQueue()), n || s.action();
          }
          return o;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(n) {
          var o = this, s = n._sprite;
          if (!o._webAudio && n._node && !n._node.paused && !n._node.ended && n._node.currentTime < n._stop)
            return setTimeout(o._ended.bind(o, n), 100), o;
          var d = !!(n._loop || o._sprite[s][2]);
          if (o._emit("end", n._id), !o._webAudio && d && o.stop(n._id, !0).play(n._id), o._webAudio && d) {
            o._emit("play", n._id), n._seek = n._start || 0, n._rateSeek = 0, n._playStart = e.ctx.currentTime;
            var p = (n._stop - n._start) * 1e3 / Math.abs(n._rate);
            o._endTimers[n._id] = setTimeout(o._ended.bind(o, n), p);
          }
          return o._webAudio && !d && (n._paused = !0, n._ended = !0, n._seek = n._start || 0, n._rateSeek = 0, o._clearTimer(n._id), o._cleanBuffer(n._node), e._autoSuspend()), !o._webAudio && !d && o.stop(n._id, !0), o;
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
              var s = o._soundById(n);
              s && s._node && s._node.removeEventListener("ended", o._endTimers[n], !1);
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
          for (var o = this, s = 0; s < o._sounds.length; s++)
            if (n === o._sounds[s]._id)
              return o._sounds[s];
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
          var n = this, o = n._pool, s = 0, d = 0;
          if (!(n._sounds.length < o)) {
            for (d = 0; d < n._sounds.length; d++)
              n._sounds[d]._ended && s++;
            for (d = n._sounds.length - 1; d >= 0; d--) {
              if (s <= o)
                return;
              n._sounds[d]._ended && (n._webAudio && n._sounds[d]._node && n._sounds[d]._node.disconnect(0), n._sounds.splice(d, 1), s--);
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
            for (var s = [], d = 0; d < o._sounds.length; d++)
              s.push(o._sounds[d]._id);
            return s;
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
          var o = this, s = e._navigator && e._navigator.vendor.indexOf("Apple") >= 0;
          if (!n.bufferSource)
            return o;
          if (e._scratchBuffer && n.bufferSource && (n.bufferSource.onended = null, n.bufferSource.disconnect(0), s))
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
          var n = this, o = n._parent, s = e._muted || n._muted || n._parent._muted ? 0 : n._volume;
          return o._webAudio ? (n._node = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), n._node.gain.setValueAtTime(s, e.ctx.currentTime), n._node.paused = !0, n._node.connect(e.masterGain)) : e.noAudio || (n._node = e._obtainHtml5Audio(), n._errorFn = n._errorListener.bind(n), n._node.addEventListener("error", n._errorFn, !1), n._loadFn = n._loadListener.bind(n), n._node.addEventListener(e._canPlayEvent, n._loadFn, !1), n._endFn = n._endListener.bind(n), n._node.addEventListener("ended", n._endFn, !1), n._node.src = o._src, n._node.preload = o._preload === !0 ? "auto" : o._preload, n._node.volume = s * e.volume(), n._node.load()), n;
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
      var c = {}, l = function(n) {
        var o = n._src;
        if (c[o]) {
          n._duration = c[o].duration, g(n);
          return;
        }
        if (/^data:[^;]+;base64,/.test(o)) {
          for (var s = atob(o.split(",")[1]), d = new Uint8Array(s.length), p = 0; p < s.length; ++p)
            d[p] = s.charCodeAt(p);
          f(d.buffer, n);
        } else {
          var m = new XMLHttpRequest();
          m.open(n._xhr.method, o, !0), m.withCredentials = n._xhr.withCredentials, m.responseType = "arraybuffer", n._xhr.headers && Object.keys(n._xhr.headers).forEach(function(u) {
            m.setRequestHeader(u, n._xhr.headers[u]);
          }), m.onload = function() {
            var u = (m.status + "")[0];
            if (u !== "0" && u !== "2" && u !== "3") {
              n._emit("loaderror", null, "Failed loading audio file with status: " + m.status + ".");
              return;
            }
            f(m.response, n);
          }, m.onerror = function() {
            n._webAudio && (n._html5 = !0, n._webAudio = !1, n._sounds = [], delete c[o], n.load());
          }, h(m);
        }
      }, h = function(n) {
        try {
          n.send();
        } catch {
          n.onerror();
        }
      }, f = function(n, o) {
        var s = function() {
          o._emit("loaderror", null, "Decoding audio data failed.");
        }, d = function(p) {
          p && o._sounds.length > 0 ? (c[o._src] = p, g(o, p)) : s();
        };
        typeof Promise < "u" && e.ctx.decodeAudioData.length === 1 ? e.ctx.decodeAudioData(n).then(d).catch(s) : e.ctx.decodeAudioData(n, d, s);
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
          var n = /iP(hone|od|ad)/.test(e._navigator && e._navigator.platform), o = e._navigator && e._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/), s = o ? parseInt(o[1], 10) : null;
          if (n && s && s < 9) {
            var d = /safari/.test(e._navigator && e._navigator.userAgent.toLowerCase());
            e._navigator && !d && (e.usingWebAudio = !1);
          }
          e.usingWebAudio && (e.masterGain = typeof e.ctx.createGain > "u" ? e.ctx.createGainNode() : e.ctx.createGain(), e.masterGain.gain.setValueAtTime(e._muted ? 0 : e._volume, e.ctx.currentTime), e.masterGain.connect(e.ctx.destination)), e._setup();
        }
      };
      a.Howler = e, a.Howl = i, typeof ve < "u" ? (ve.HowlerGlobal = t, ve.Howler = e, ve.Howl = i, ve.Sound = r) : typeof window < "u" && (window.HowlerGlobal = t, window.Howler = e, window.Howl = i, window.Sound = r);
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
      }, HowlerGlobal.prototype.orientation = function(e, i, r, c, l, h) {
        var f = this;
        if (!f.ctx || !f.ctx.listener)
          return f;
        var g = f._orientation;
        if (i = typeof i != "number" ? g[1] : i, r = typeof r != "number" ? g[2] : r, c = typeof c != "number" ? g[3] : c, l = typeof l != "number" ? g[4] : l, h = typeof h != "number" ? g[5] : h, typeof e == "number")
          f._orientation = [e, i, r, c, l, h], typeof f.ctx.listener.forwardX < "u" ? (f.ctx.listener.forwardX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardY.setTargetAtTime(i, Howler.ctx.currentTime, 0.1), f.ctx.listener.forwardZ.setTargetAtTime(r, Howler.ctx.currentTime, 0.1), f.ctx.listener.upX.setTargetAtTime(c, Howler.ctx.currentTime, 0.1), f.ctx.listener.upY.setTargetAtTime(l, Howler.ctx.currentTime, 0.1), f.ctx.listener.upZ.setTargetAtTime(h, Howler.ctx.currentTime, 0.1)) : f.ctx.listener.setOrientation(e, i, r, c, l, h);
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
        for (var l = r._getSoundIds(i), h = 0; h < l.length; h++) {
          var f = r._soundById(l[h]);
          if (f)
            if (typeof e == "number")
              f._stereo = e, f._pos = [e, 0, 0], f._node && (f._pannerAttr.panningModel = "equalpower", (!f._panner || !f._panner.pan) && t(f, c), c === "spatial" ? typeof f._panner.positionX < "u" ? (f._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), f._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), f._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : f._panner.setPosition(e, 0, 0) : f._panner.pan.setValueAtTime(e, Howler.ctx.currentTime)), r._emit("stereo", f._id);
            else
              return f._stereo;
        }
        return r;
      }, Howl.prototype.pos = function(e, i, r, c) {
        var l = this;
        if (!l._webAudio)
          return l;
        if (l._state !== "loaded")
          return l._queue.push({
            event: "pos",
            action: function() {
              l.pos(e, i, r, c);
            }
          }), l;
        if (i = typeof i != "number" ? 0 : i, r = typeof r != "number" ? -0.5 : r, typeof c > "u")
          if (typeof e == "number")
            l._pos = [e, i, r];
          else
            return l._pos;
        for (var h = l._getSoundIds(c), f = 0; f < h.length; f++) {
          var g = l._soundById(h[f]);
          if (g)
            if (typeof e == "number")
              g._pos = [e, i, r], g._node && ((!g._panner || g._panner.pan) && t(g, "spatial"), typeof g._panner.positionX < "u" ? (g._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime), g._panner.positionY.setValueAtTime(i, Howler.ctx.currentTime), g._panner.positionZ.setValueAtTime(r, Howler.ctx.currentTime)) : g._panner.setPosition(e, i, r)), l._emit("pos", g._id);
            else
              return g._pos;
        }
        return l;
      }, Howl.prototype.orientation = function(e, i, r, c) {
        var l = this;
        if (!l._webAudio)
          return l;
        if (l._state !== "loaded")
          return l._queue.push({
            event: "orientation",
            action: function() {
              l.orientation(e, i, r, c);
            }
          }), l;
        if (i = typeof i != "number" ? l._orientation[1] : i, r = typeof r != "number" ? l._orientation[2] : r, typeof c > "u")
          if (typeof e == "number")
            l._orientation = [e, i, r];
          else
            return l._orientation;
        for (var h = l._getSoundIds(c), f = 0; f < h.length; f++) {
          var g = l._soundById(h[f]);
          if (g)
            if (typeof e == "number")
              g._orientation = [e, i, r], g._node && (g._panner || (g._pos || (g._pos = l._pos || [0, 0, -0.5]), t(g, "spatial")), typeof g._panner.orientationX < "u" ? (g._panner.orientationX.setValueAtTime(e, Howler.ctx.currentTime), g._panner.orientationY.setValueAtTime(i, Howler.ctx.currentTime), g._panner.orientationZ.setValueAtTime(r, Howler.ctx.currentTime)) : g._panner.setOrientation(e, i, r)), l._emit("orientation", g._id);
            else
              return g._orientation;
        }
        return l;
      }, Howl.prototype.pannerAttr = function() {
        var e = this, i = arguments, r, c, l;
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
            return l = e._soundById(parseInt(i[0], 10)), l ? l._pannerAttr : e._pannerAttr;
        else i.length === 2 && (r = i[0], c = parseInt(i[1], 10));
        for (var h = e._getSoundIds(c), f = 0; f < h.length; f++)
          if (l = e._soundById(h[f]), l) {
            var g = l._pannerAttr;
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
            var v = l._panner;
            v || (l._pos || (l._pos = e._pos || [0, 0, -0.5]), t(l, "spatial"), v = l._panner), v.coneInnerAngle = g.coneInnerAngle, v.coneOuterAngle = g.coneOuterAngle, v.coneOuterGain = g.coneOuterGain, v.distanceModel = g.distanceModel, v.maxDistance = g.maxDistance, v.refDistance = g.refDistance, v.rolloffFactor = g.rolloffFactor, v.panningModel = g.panningModel;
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
  }(Fe)), Fe;
}
var Ne = ci();
const bt = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
function li(a) {
  const t = [];
  for (const e of a.split(/\r?\n/)) {
    const i = [...e.matchAll(bt)], r = e.replace(bt, "").trim();
    if (!(!r || i.length === 0))
      for (const c of i) {
        const l = Number(c[1]), h = Number(c[2]), f = c[3] ?? "0", g = Number(f) / 10 ** f.length;
        t.push({ time: l * 60 + h + g, text: r });
      }
  }
  return t.sort((e, i) => e.time - i.time);
}
function di(a, t) {
  let e = -1;
  for (let i = 0; i < a.length && !((a[i]?.time ?? Number.POSITIVE_INFINITY) > t); i += 1)
    e = i;
  return e;
}
class ui {
  constructor(t) {
    this.config = t, this.state = Dn(t.initialVolume, t.order), Ne.Howler.volume(this.state.volume), this.root.id = "ff-music-player", this.root.className = "ff-music-player", this.root.dataset.i18nAttr = "aria-label:music.title", this.root.innerHTML = `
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
            const l = `${c.source}:${c.id}`;
            r.has(l) || this.tracks.push(c);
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
      this.lyrics = li(r);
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
    const e = fi(this.currentIndex, this.tracks.length, this.state.order, t);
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
    e && (e.innerHTML = t ? I.pause : I.play, e.setAttribute("aria-label", E(t ? "media.pause" : "media.play")));
  }
  renderOrder() {
    const t = this.root.querySelector("[data-action=order]"), e = E(`music.order.${this.state.order}`);
    if (!t) return;
    const i = {
      loop: I.repeat,
      single: I.repeatOne,
      random: I.shuffle,
      list: I.listOrdered
    };
    t.innerHTML = i[this.state.order], t.title = E("music.order.current", { mode: e });
  }
  renderLyric(t) {
    const e = this.root.querySelector(".ff-music-lyric");
    if (!e) return;
    delete e.dataset.i18n;
    const i = this.lyrics[di(this.lyrics, t)]?.text;
    e.textContent = i ?? (this.lyrics.length ? "♪" : E("music.instrumental"));
  }
  snapshot() {
    const t = this.tracks[this.currentIndex];
    return {
      title: t?.title ?? E("music.title"),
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
    Fn({ ...this.state, seek: Number(this.sound?.seek() ?? 0) });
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
function fi(a, t, e, i, r = Math.random) {
  return t <= 0 ? -1 : e === "single" && i ? a : e === "random" ? Math.floor(r() * t) : a + 1 < t ? a + 1 : e === "list" && i ? -1 : 0;
}
class pi {
  constructor(t) {
    this.toolbar = t;
    const e = /^#write=(\d{4,5})\.([\da-f-]{36})$/.exec(location.hash), i = location.hostname === "127.0.0.1" || location.hostname === "localhost" ? e?.[1] ?? sessionStorage.getItem("ff-writer-port") : null;
    this.online = !i || !/^\d{4,5}$/.test(i) || +i < 1024 || +i > 65535, e && history.replaceState(
      history.state,
      "",
      location.pathname + location.search
    ), this.origin = this.online ? location.origin : "http://127.0.0.1:" + i, this.frame.title = "文章编辑器", this.frame.className = "ff-writer", this.frame.hidden = !0, this.frame.referrerPolicy = "no-referrer", this.online || (this.frame.src = this.origin + "/" + (e ? "#" + e[2] : "")), this.button.className = "ff-nav-btn ff-write-button", this.button.type = "button", this.button.onclick = () => this.toggle(this.frame.hidden), window.addEventListener("message", this.receive), document.body.append(this.frame), this.online && (this.ready = !0, this.toolbar.prepend(this.button), this.refresh()), this.observer.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme"]
    });
  }
  button = document.createElement("button");
  frame = document.createElement("iframe");
  observer = new MutationObserver(() => this.sync());
  origin = "";
  online = !1;
  ready = !1;
  receive = (t) => {
    if (!(t.origin !== this.origin || t.source !== this.frame.contentWindow))
      if (t.data === "writer-ready") {
        if (this.online) {
          this.sync(), this.frame.hidden || this.toggle(!0);
          return;
        }
        this.ready = !0, sessionStorage.setItem("ff-writer-port", new URL(this.origin).port), this.toolbar.prepend(this.button), this.sync(), this.refresh();
      } else t.data === "writer-close" ? this.toggle(!1) : t.data === "writer-locked" && sessionStorage.removeItem("ff-writer-port");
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
    this.frame.hidden = !t, document.documentElement.classList.toggle("ff-writing", t), this.button.setAttribute("aria-expanded", String(t)), t && (this.online && !this.frame.hasAttribute("src") && (this.frame.src = (location.pathname.startsWith("/blog/") ? "/blog/" : "/") + "custom/writer.html"), this.frame.contentWindow?.postMessage(
      { type: "writer-open", slug: this.slug },
      this.origin
    ), this.frame.focus());
  }
  destroy() {
    this.origin && (this.toggle(!1), this.observer.disconnect(), window.removeEventListener("message", this.receive), this.button.remove(), this.frame.remove());
  }
}
const hi = "(max-width: 768px)";
function vt(a) {
  const t = a.replace(/\/index\.html$/i, "/");
  return t.endsWith("/") ? t : `${t}/`;
}
class mi {
  constructor(t, e) {
    this.handlers = e, this.basePrefix = t.replace(/\/$/, "");
    const i = `${this.basePrefix}/feed.xml`;
    this.langBtn.type = "button", this.langBtn.className = "ff-nav-btn ff-nav-lang", this.langBtn.dataset.navAction = "lang", this.langBtn.innerHTML = I.languages, this.langBtn.addEventListener("click", this.onLangClick), this.root.className = "ff-nav-actions", this.root.innerHTML = `
      <a class="ff-nav-btn ff-nav-rss" href="${i}">${I.rss}</a>
      <button type="button" class="ff-nav-btn ff-nav-minimal" data-nav-action="minimal" aria-pressed="false">${I.bookOpen}</button>
      <button type="button" class="ff-nav-btn ff-nav-theme" data-nav-action="theme" aria-pressed="false">${I.moonStar}</button>
      <span class="ff-nav-divider" aria-hidden="true"></span>
    `, this.root.addEventListener("click", this.onRootClick), this.writer = new pi(this.root), this.menuBtn.type = "button", this.menuBtn.className = "ff-nav-btn ff-nav-mobile-menu", this.menuBtn.dataset.navAction = "mobile-menu", this.menuBtn.setAttribute("aria-expanded", "false"), this.menuBtn.setAttribute("aria-controls", "ff-mobile-dropdown"), this.menuBtn.innerHTML = I.menu, this.menuBtn.addEventListener("click", this.onMenuToggle), this.dropdown.id = "ff-mobile-dropdown", this.dropdown.className = "ff-mobile-dropdown", this.dropdown.hidden = !0, this.dropdown.innerHTML = `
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
  mobileQuery = window.matchMedia(hi);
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
    const e = E(t ? "nav.minimalOff" : "nav.minimalOn"), i = this.root.querySelector('[data-nav-action="minimal"]');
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
    const t = E("nav.switchLang");
    this.langBtn.setAttribute("aria-label", t), this.langBtn.title = t, this.dropdown.querySelector(".ff-mobile-dd-nav")?.setAttribute("aria-label", E("footer.navigation"));
    const e = this.root.querySelector(".ff-nav-rss");
    if (e) {
      const c = E("nav.rss");
      e.setAttribute("aria-label", c), e.title = c;
    }
    const i = [
      ["home", "nav.home"],
      ["articles", "nav.articles"],
      ["projects", "nav.projects"],
      ["community", "nav.community"],
      ["profile", "nav.profile"]
    ];
    for (const [c, l] of i) {
      const h = this.dropdown.querySelector(`[data-dd-nav="${c}"]`);
      h && (h.textContent = E(l));
    }
    const r = [
      ["minimal", "nav.minimalShort"],
      ["search", "nav.searchShort"],
      ["random", "nav.randomShort"],
      ["rss", "nav.rssShort"],
      ["top", "nav.backToTop"]
    ];
    for (const [c, l] of r) {
      const h = this.dropdown.querySelector(`[data-dd-action="${c}"] .ff-mobile-dd-label`);
      h && (h.textContent = E(l));
    }
    this.syncMenuState(), this.syncMinimal(this.minimal), this.syncTheme();
  }
  syncTheme() {
    const t = document.documentElement.getAttribute("data-theme") === "dark", e = this.root.querySelector('[data-nav-action="theme"]');
    if (!e) return;
    e.innerHTML = t ? I.sunMedium : I.moonStar, e.setAttribute("aria-pressed", String(t));
    const i = E(t ? "dock.theme.toLight" : "dock.theme.toDark");
    e.setAttribute("aria-label", i), e.title = i;
  }
  syncMenuState() {
    this.menuBtn.innerHTML = this.menuOpen ? I.close : I.menu, this.menuBtn.classList.toggle("is-active", this.menuOpen), this.menuBtn.setAttribute("aria-expanded", String(this.menuOpen));
    const t = E(this.menuOpen ? "nav.menuClose" : "nav.menuOpen");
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
    Oe(t);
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
class gi {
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
    this.sync(r), history.replaceState && history.replaceState(null, "", `#${r}`), Oe(r);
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
      const l = c.dataset.postLang === r;
      c.hidden = !l;
    }
    document.querySelectorAll("[data-switch-lang]").forEach((c) => {
      const l = this.normalizeLang(c.dataset.switchLang ?? "") === r;
      c.classList.toggle("is-active", l), c.setAttribute("aria-current", l ? "true" : "false");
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
        const h = document.getElementById(c)?.closest("[data-post-lang]");
        e.hidden = !!h?.hidden;
      }
  }
}
class bi {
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
      </div>`, se(this.root), this.renderLocales(), document.body.append(this.root), this.sync(), this.bind(), this.disposers.push(
      ce(() => {
        se(this.root), this.renderLocales();
      }),
      Un(() => this.renderLocales())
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
      Oe(i.value).then((r) => {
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
      const l = document.createElement("option");
      return l.value = r, l.lang = r, l.textContent = c === r ? r : `${c} (${r})`, l;
    })), e.value = ne();
  }
  commit() {
    Hn(this.settings), this.sync(), this.onChange({ ...this.settings });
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
const vi = ["title", "heotip", "alt"], yi = [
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
], _i = ["time.justNow", "time.minutesAgo", "time.hoursAgo", "time.daysAgo", "time.monthsAgo"], wi = [
  {
    selector: "#nav .menus_items a.site-page, #sidebar-menus .menus_items a.site-page",
    label: ":scope > span",
    keys: yi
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
  { selector: "#aside-content .webinfo-item time, #recent-posts .post-meta-date time", keys: _i },
  { selector: "#recent-posts .recent-post-info-top-tips > span.original", keys: ["post.new"] },
  { selector: "#recent-posts .recent-post-info-top-tips > .unvisited-post", keys: ["post.unread"] },
  { selector: "#st-footer .footer-title", keys: ["footer.navigation", "footer.resources"] },
  { selector: "#st-footer .footer-item", keys: ["footer.archives", "footer.projects", "footer.tags", "footer.about", "footer.credits"] },
  { selector: "#footer_mini_logo, #footer_mini_logo img", attributesOnly: !0, keys: ["nav.backToTop"] },
  { selector: "#footer-bar .copyright", keys: ["footer.copyright"] },
  { selector: "#footer-bar .beian-group > .footer-bar-link", keys: ["footer.framework", "footer.theme"] }
], Le = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new Map();
function Ee(a) {
  return a.replace(/\s+/g, " ").trim();
}
function ki(a) {
  let t = yt.get(a);
  if (!t) {
    const e = [], i = Ee(me[a]).split(/(\{\w+\})/).map((r) => {
      const c = /^\{(\w+)\}$/.exec(r)?.[1];
      return c ? (e.push(c), "(.+?)") : r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("");
    t = { regex: new RegExp(`^${i}$`), names: e }, yt.set(a, t);
  }
  return t;
}
function xi(a, t) {
  const e = Ee(a);
  if (e)
    for (const i of t) {
      const { regex: r, names: c } = ki(i), l = r.exec(e);
      if (l)
        return c.length ? { key: i, params: Object.fromEntries(c.map((h, f) => [h, l[f + 1]])) } : { key: i };
    }
}
function Si(a, t) {
  if (!t.attributesOnly) {
    if (t.label) {
      const e = a.querySelector(t.label);
      if (e) return e;
    }
    return a.children.length ? [...a.childNodes].find((e) => e.nodeType === Node.TEXT_NODE && !!e.textContent?.trim()) : a;
  }
}
function Ai(a, t, e) {
  return t !== "text" ? a.getAttribute(t) : e?.textContent ?? null;
}
function Ti(a, t, e, i) {
  t !== "text" ? a.setAttribute(t, e) : i && (i.textContent = e);
}
function Mi(a) {
  return `data-theme-i18n-${a}`;
}
function Li(a, t, e) {
  return ne() !== "en" || String(e?.count ?? "") !== "1" ? t : a === "time.minutesAgo" ? t.replace(/\bminutes\b/, "minute") : a === "time.hoursAgo" ? t.replace(/\bhours\b/, "hour") : a === "time.daysAgo" || a === "aside.daysUnit" ? t.replace(/\bdays\b/, "day") : a === "time.monthsAgo" ? t.replace(/\bmonths\b/, "month") : t;
}
function _t(a, t, e, i) {
  const r = Ai(a, t, i);
  if (r === null) return;
  const c = Ee(r), l = Le.get(a)?.get(t), h = Mi(t);
  let f = a.getAttribute(h), g = Ei(a.getAttribute(`${h}-params`));
  if (!f || l !== c) {
    const o = xi(c, e);
    if (o)
      f = o.key, g = o.params, a.setAttribute(h, f), g ? a.setAttribute(`${h}-params`, JSON.stringify(g)) : a.removeAttribute(`${h}-params`);
    else if (l !== void 0 || !f || !(f in me)) {
      a.removeAttribute(h), a.removeAttribute(`${h}-params`), Le.get(a)?.delete(t);
      return;
    }
  }
  const v = Li(f, E(f, g), g);
  r !== v && Ti(a, t, v, i);
  let n = Le.get(a);
  n || Le.set(a, n = /* @__PURE__ */ new Map()), n.set(t, Ee(v));
}
function Ei(a) {
  if (a)
    try {
      return JSON.parse(a);
    } catch {
      return;
    }
}
function wt(a = document) {
  for (const t of wi)
    for (const e of a.querySelectorAll(t.selector)) {
      const i = Si(e, t);
      i && _t(e, "text", t.keys, i);
      for (const r of vi) _t(e, r, t.keys);
    }
}
const Ii = "#sayhi, #runtimeshow, .webinfo-item time, .post-meta-date time";
class Pi {
  observer = new MutationObserver(() => this.schedule());
  scheduled = !1;
  refresh() {
    wt(), document.querySelectorAll(".ff-pages-comments, .ff-post-reading-meta, .ff-archive-heading").forEach(se), document.querySelectorAll("#card-toc .item-headline > span").forEach((t) => {
      t.textContent = E("post.toc");
    }), this.observer.disconnect();
    for (const t of document.querySelectorAll(Ii))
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
function Oi(a) {
  if (!a || typeof a != "object") return;
  const t = a, e = (c) => {
    if (typeof c != "number" && !(typeof c == "string" && /^\d+$/.test(c))) return;
    const l = Number(c);
    return Number.isSafeInteger(l) && l >= 0 ? l : void 0;
  }, i = e(t.busuanzi_today_pv), r = e(t.busuanzi_site_pv);
  if (!(i === void 0 || r === void 0 || r < i))
    return { today: i, total: r };
}
class Ci {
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
    }).then(async (l) => {
      if (!l.ok) throw new Error("Visit counts unavailable");
      const h = Oi(await l.json());
      if (!h) throw new Error("Invalid visit counts");
      this.request === i && (this.counts = h, this.status = "ready");
    }).catch(() => {
      this.request === i && (this.counts = void 0, this.status = "unavailable");
    }).finally(() => {
      window.clearTimeout(r), this.request === i && this.render();
    });
  }
  render() {
    const t = document.querySelector("[data-visit-stats]");
    if (t) {
      se(t), t.dataset.status = this.status, t.title = E(`visits.${this.status}`), t.setAttribute("aria-busy", String(this.status === "loading"));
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
class Bi {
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
    this.settings = qn(e), this.applyMinimalState(), this.background = new Mn(
      t,
      this.effectiveBackgroundSettings(),
      () => this.settingsPanel?.setVideoFallback()
    ), t.music.enabled && (this.music = new ui(t.music)), this.settingsPanel = new bi({ ...this.settings }, (i) => this.applySettings(i)), this.dock = new ii({
      toggleBackground: () => this.toggleBackground(),
      toggleCompanion: () => this.toggleCompanion()
    }, this.music), this.dock.onMove(() => this.live2d?.followPerch()), this.navActions = new mi(t.site.homePath, {
      toggleMinimal: () => this.toggleMinimal()
    }), this.navActions.syncMinimal(!!this.settings.minimal), this.bento = new ei(t.site.homePath, this.music, t.projects), this.themeI18n.refresh(), this.bento.refresh(), this.giscus = new si(t.giscus), this.syncDock(), this.applyEffects(), this.applyLive2D(), this.bindLifecycle(), this.postBilingual.refresh(), this.visitStats.refresh(), this.disposers.push(ce(() => {
      ri(), this.themeI18n.refresh(), this.bento.refreshPosts();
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
  themeI18n = new Pi();
  postBilingual = new gi();
  visitStats = new Ci();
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
    const l = this.config.site.subtitle[0];
    if (!l) return;
    r.textContent = l.text, c.textContent = l.ja ?? "";
    const h = document.createElement("a");
    h.className = "ff-quote-source", h.target = "_blank", h.rel = "noopener noreferrer", e.append(i, c, r, h), We(e, l), t.prepend(e);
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
    zn(), this.settingsPanel.patch({ live2d: !0, effects: !0, minimal: !1 });
  }
  applyEffects() {
    this.effects?.stop(), this.effects = void 0, !(this.settings.minimal || !this.settings.effects || this.reducedMotion || this.isMobile) && (this.effects = new ai(this.config), this.effects.start());
  }
  async applyLive2D() {
    const t = ++this.live2dGeneration;
    if (!(this.settings.minimal || !this.settings.live2d || !this.settings.effects || !this.config.live2d.enabled || this.reducedMotion || this.isMobile && !this.config.mobile.live2d))
      try {
        const { Live2DManager: e } = await import("./live2d-Ctv-ImNa.js");
        if (t !== this.live2dGeneration) return;
        this.live2d = new e(this.config.live2d, { perch: () => this.dock.anchor() }), await this.live2d.start();
      } catch (e) {
        console.warn(E("live2d.unavailable"), e);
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
      const a = await fetch("/blog/custom/config.json", {
        headers: { Accept: "application/json" },
        cache: "no-cache"
      });
      if (!a.ok) throw new Error(`Configuration request failed: ${a.status}`);
      const t = await a.json();
      await Jn(t.i18n), window.__fireflyEnhancements = new Bi(t), document.documentElement.classList.add("ff-enhancements-ready");
    } catch (a) {
      console.error(E("app.initFailed"), a);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => void kt(), { once: !0 }) : kt();
export {
  jn as C,
  zn as c,
  ne as g,
  mt as i,
  ce as o,
  E as t
};
