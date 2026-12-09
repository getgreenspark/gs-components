import { reactive as tn, watchEffect as vt, toRef as D, Fragment as be, shallowRef as oe, capitalize as Ml, camelize as Fi, isVNode as lu, Comment as ou, unref as pe, warn as Sa, getCurrentInstance as Fl, inject as Te, computed as _, provide as tt, ref as q, defineComponent as Pe, h as On, onBeforeUnmount as rt, watch as le, readonly as Hi, onScopeDispose as Ke, effectScope as $i, toRaw as Oe, TransitionGroup as Ui, Transition as nn, createVNode as E, mergeProps as ee, toRefs as su, createElementVNode as C, normalizeStyle as te, normalizeClass as G, toValue as Lt, isRef as ri, onBeforeMount as pn, nextTick as Le, withDirectives as je, vShow as ln, onMounted as St, onUpdated as uu, useId as Gt, Text as cu, resolveDynamicComponent as Ln, toDisplayString as de, Teleport as du, onDeactivated as fu, cloneVNode as vu, createTextVNode as Qe, normalizeProps as Hl, guardReactiveProps as $l, onUnmounted as Gi, openBlock as z, createElementBlock as Z, createCommentVNode as _e, createBlock as Ie, withCtx as he, renderSlot as Be, renderList as ct, withKeys as dn, withModifiers as Zt, createSlots as ka, useAttrs as hu, useSlots as mu } from "vue";
import { createVuetify as gu } from "vuetify";
function $(e, t) {
  return (n) => Object.keys(e).reduce((a, i) => {
    const l = typeof e[i] == "object" && e[i] != null && !Array.isArray(e[i]) ? e[i] : {
      type: e[i]
    };
    return n && i in n ? a[i] = {
      ...l,
      default: n[i]
    } : a[i] = l, t && !a[i].source && (a[i].source = t), a;
  }, {});
}
const ce = $({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Ne = typeof window < "u", ji = Ne && "IntersectionObserver" in window, yr = Ne && "EyeDropper" in window;
function br(e, t, n) {
  yu(e, t), t.set(e, n);
}
function yu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function pr(e, t, n) {
  return e.set(Ul(e, t), n), n;
}
function Pt(e, t) {
  return e.get(Ul(e, t));
}
function Ul(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Gl(e, t, n) {
  const a = t.length - 1;
  if (a < 0) return e === void 0 ? n : e;
  for (let i = 0; i < a; i++) {
    if (e == null)
      return n;
    e = e[t[i]];
  }
  return e == null || e[t[a]] === void 0 ? n : e[t[a]];
}
function dt(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((a) => dt(e[a], t[a]));
}
function bu(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Gl(e, t.split("."), n));
}
function ht(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const i = t(e, n);
    return typeof i > "u" ? n : i;
  }
  if (typeof t == "string") return bu(e, t, n);
  if (Array.isArray(t)) return Gl(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function zi(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, a) => t + a);
}
function ne(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function li(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function wr(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function jl(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const Sr = Object.freeze({
  enter: 13,
  tab: 9,
  delete: 46,
  esc: 27,
  space: 32,
  up: 38,
  down: 40,
  left: 37,
  right: 39,
  end: 35,
  home: 36,
  del: 46,
  backspace: 8,
  insert: 45,
  pageup: 33,
  pagedown: 34,
  shift: 16
}), pu = Object.freeze({
  enter: "Enter",
  tab: "Tab",
  delete: "Delete",
  esc: "Escape",
  space: "Space",
  up: "ArrowUp",
  down: "ArrowDown",
  left: "ArrowLeft",
  right: "ArrowRight",
  end: "End",
  home: "Home",
  del: "Delete",
  backspace: "Backspace",
  insert: "Insert",
  pageup: "PageUp",
  pagedown: "PageDown",
  shift: "Shift"
});
function Qt(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function Ca(e, t) {
  const n = {};
  for (const a of t)
    Object.prototype.hasOwnProperty.call(e, a) && (n[a] = e[a]);
  return n;
}
function kr(e, t, n) {
  const a = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((l) => l instanceof RegExp ? l.test(r) : l === r) ? a[r] = e[r] : i[r] = e[r];
  return [a, i];
}
function jt(e, t) {
  const n = {
    ...e
  };
  return t.forEach((a) => delete n[a]), n;
}
const zl = /^on[^a-z]/, Wl = (e) => zl.test(e), wu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function ql(e) {
  const [t, n] = kr(e, [zl]), a = jt(t, wu), [i, r] = kr(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(r, a), [i, r];
}
function Je(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Su(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, r = new Array(i), l = 0; l < i; l++)
      r[l] = arguments[l];
    clearTimeout(n), n = setTimeout(() => e(...r), pe(t));
  };
  return a.clear = () => {
    clearTimeout(n);
  }, a.immediate = e, a;
}
function Ue(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function Cr(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function _r(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function ku(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const n = [];
  let a = 0;
  for (; a < e.length; )
    n.push(e.substr(a, t)), a += t;
  return n;
}
function It() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const a = {};
  for (const i in e)
    a[i] = e[i];
  for (const i in t) {
    const r = e[i], l = t[i];
    if (wr(r) && wr(l)) {
      a[i] = It(r, l, n);
      continue;
    }
    if (n && Array.isArray(r) && Array.isArray(l)) {
      a[i] = n(r, l);
      continue;
    }
    a[i] = l;
  }
  return a;
}
function Xl(e) {
  return e.map((t) => t.type === be ? Xl(t.children) : t).flat();
}
function Jt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Jt.cache.has(e)) return Jt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Jt.cache.set(e, t), t;
}
Jt.cache = /* @__PURE__ */ new Map();
function kn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => kn(e, n)).flat(1);
  if (t.suspense)
    return kn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => kn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return kn(e, t.component.subTree).flat(1);
  }
  return [];
}
var sn = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap();
class Cu {
  constructor(t) {
    br(this, sn, []), br(this, Kt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Kt, this)] = t, pr(Kt, this, (Pt(Kt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Kt, this)).concat(Pt(sn, this).slice(0, Pt(Kt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, pr(Kt, this, 0);
  }
}
function _u(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function Wi(e) {
  const t = tn({});
  vt(() => {
    const a = e();
    for (const i in a)
      t[i] = a[i];
  }, {
    flush: "sync"
  });
  const n = {};
  for (const a in t)
    n[a] = D(() => t[a]);
  return n;
}
function ra(e, t) {
  return e.includes(t);
}
function Yl(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Xe = () => [Function, Array];
function xr(e, t) {
  return t = "on" + Ml(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Kl(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const i of e)
      i(...n);
  else typeof e == "function" && e(...n);
}
function la(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function Zl(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    i += r, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function _n(e, t) {
  var a, i, r, l;
  const n = la(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (l = n[t]) == null || l.focus();
  else {
    const o = Zl(n, t);
    o ? o.focus() : _n(e, t === "next" ? "first" : "last");
  }
}
function oa(e, t) {
  if (!(Ne && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function Ql(e) {
  return e.some((t) => lu(t) ? t.type === ou ? !1 : t.type !== be || Ql(t.children) : !0) ? e : null;
}
function xu(e, t) {
  if (!Ne || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Eu(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), r = i.left, l = i.top, o = i.right, s = i.bottom;
  return n >= r && n <= o && a >= l && a <= s;
}
function sa() {
  const e = oe(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => jl(e.value)
  }), t;
}
function Er(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function Jl(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Pu(e) {
  const t = {};
  for (const n in e)
    t[Fi(n)] = e[n];
  return t;
}
const eo = ["top", "bottom"], Au = ["start", "end", "left", "right"];
function oi(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = ra(eo, n) ? "start" : ra(Au, n) ? "top" : "center"), {
    side: Pr(n, t),
    align: Pr(a, t)
  };
}
function Pr(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function Fa(e) {
  return {
    side: {
      center: "center",
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    }[e.side],
    align: e.align
  };
}
function Ha(e) {
  return {
    side: e.side,
    align: {
      center: "center",
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    }[e.align]
  };
}
function Ar(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Tr(e) {
  return ra(eo, e.side) ? "y" : "x";
}
class yt {
  constructor(t) {
    let {
      x: n,
      y: a,
      width: i,
      height: r
    } = t;
    this.x = n, this.y = a, this.width = i, this.height = r;
  }
  get top() {
    return this.y;
  }
  get bottom() {
    return this.y + this.height;
  }
  get left() {
    return this.x;
  }
  get right() {
    return this.x + this.width;
  }
}
function Ir(e, t) {
  return {
    x: {
      before: Math.max(0, t.left - e.left),
      after: Math.max(0, e.right - t.right)
    },
    y: {
      before: Math.max(0, t.top - e.top),
      after: Math.max(0, e.bottom - t.bottom)
    }
  };
}
function to(e) {
  return Array.isArray(e) ? new yt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function Tu(e) {
  if (e === document.documentElement)
    return visualViewport ? new yt({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new yt({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new yt({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function qi(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), a = n.transform;
  if (a) {
    let i, r, l, o, s;
    if (a.startsWith("matrix3d("))
      i = a.slice(9, -1).split(/, /), r = Number(i[0]), l = Number(i[5]), o = Number(i[12]), s = Number(i[13]);
    else if (a.startsWith("matrix("))
      i = a.slice(7, -1).split(/, /), r = Number(i[0]), l = Number(i[3]), o = Number(i[4]), s = Number(i[5]);
    else
      return new yt(t);
    const u = n.transformOrigin, c = t.x - o - (1 - r) * parseFloat(u), d = t.y - s - (1 - l) * parseFloat(u.slice(u.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, v = l ? t.height / l : e.offsetHeight + 1;
    return new yt({
      x: c,
      y: d,
      width: f,
      height: v
    });
  } else
    return new yt(t);
}
function fn(e, t, n) {
  if (typeof e.animate > "u") return {
    finished: Promise.resolve()
  };
  let a;
  try {
    a = e.animate(t, n);
  } catch {
    return {
      finished: Promise.resolve()
    };
  }
  return typeof a.finished > "u" && (a.finished = new Promise((i) => {
    a.onfinish = () => {
      i(a);
    };
  })), a;
}
const Qn = /* @__PURE__ */ new WeakMap();
function Iu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Wl(n)) {
      const a = Yl(n), i = Qn.get(e);
      if (t[n] == null)
        i == null || i.forEach((r) => {
          const [l, o] = r;
          l === a && (e.removeEventListener(a, o), i.delete(r));
        });
      else if (!i || ![...i].some((r) => r[0] === a && r[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const r = i || /* @__PURE__ */ new Set();
        r.add([a, t[n]]), Qn.has(e) || Qn.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Vu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Wl(n)) {
      const a = Yl(n), i = Qn.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Vr = 0.2126729, Br = 0.7151522, Or = 0.072175, Bu = 0.55, Ou = 0.58, Lu = 0.57, Nu = 0.62, qn = 0.03, Lr = 1.45, Ru = 5e-4, Du = 1.25, Mu = 1.25, Nr = 0.078, Rr = 12.82051282051282, Xn = 0.06, Dr = 1e-3;
function Mr(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, r = (t.r / 255) ** un, l = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Vr + a * Br + i * Or, u = r * Vr + l * Br + o * Or;
  if (s <= qn && (s += (qn - s) ** Lr), u <= qn && (u += (qn - u) ** Lr), Math.abs(u - s) < Ru) return 0;
  let c;
  if (u > s) {
    const d = (u ** Bu - s ** Ou) * Du;
    c = d < Dr ? 0 : d < Nr ? d - d * Rr * Xn : d - Xn;
  } else {
    const d = (u ** Nu - s ** Lu) * Mu;
    c = d > -Dr ? 0 : d > -Nr ? d - d * Rr * Xn : d + Xn;
  }
  return c * 100;
}
function $t(e) {
  Sa(`Vuetify: ${e}`);
}
function no(e) {
  Sa(`Vuetify error: ${e}`);
}
function Fu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, Sa(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Hu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], $u = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Uu(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], r = $u, l = Hu;
  t = r(t / 255), n = r(n / 255), a = r(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = l[o][0] * t + l[o][1] * n + l[o][2] * a;
  return i;
}
function si(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Gu(e) {
  return si(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Fr = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, ju = {
  rgb: (e, t, n, a) => ({
    r: e,
    g: t,
    b: n,
    a
  }),
  rgba: (e, t, n, a) => ({
    r: e,
    g: t,
    b: n,
    a
  }),
  hsl: (e, t, n, a) => Hr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => Hr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsv: (e, t, n, a) => bt({
    h: e,
    s: t,
    v: n,
    a
  }),
  hsva: (e, t, n, a) => bt({
    h: e,
    s: t,
    v: n,
    a
  })
};
function Vt(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && $t(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Fr.test(e)) {
    const {
      groups: t
    } = e.match(Fr), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((r, l) => r.endsWith("%") || // unitless slv are %
    l > 0 && l < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return ju[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || $t(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && $t(`'${e}' is not a valid hex(a) color`), ro(t);
  } else if (typeof e == "object") {
    if (Qt(e, ["r", "g", "b"]))
      return e;
    if (Qt(e, ["h", "s", "l"]))
      return bt(Xi(e));
    if (Qt(e, ["h", "s", "v"]))
      return bt(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function bt(e) {
  const {
    h: t,
    s: n,
    v: a,
    a: i
  } = e, r = (o) => {
    const s = (o + t / 60) % 6;
    return a - a * n * Math.max(Math.min(s, 4 - s, 1), 0);
  }, l = [r(5), r(3), r(1)].map((o) => Math.round(o * 255));
  return {
    r: l[0],
    g: l[1],
    b: l[2],
    a: i
  };
}
function Hr(e) {
  return bt(Xi(e));
}
function Nn(e) {
  if (!e) return {
    h: 0,
    s: 1,
    v: 1,
    a: 1
  };
  const t = e.r / 255, n = e.g / 255, a = e.b / 255, i = Math.max(t, n, a), r = Math.min(t, n, a);
  let l = 0;
  i !== r && (i === t ? l = 60 * (0 + (n - a) / (i - r)) : i === n ? l = 60 * (2 + (a - t) / (i - r)) : i === a && (l = 60 * (4 + (t - n) / (i - r)))), l < 0 && (l = l + 360);
  const o = i === 0 ? 0 : (i - r) / i, s = [l, o, i];
  return {
    h: s[0],
    s: s[1],
    v: s[2],
    a: e.a
  };
}
function ui(e) {
  const {
    h: t,
    s: n,
    v: a,
    a: i
  } = e, r = a - a * n / 2, l = r === 1 || r === 0 ? 0 : (a - r) / Math.min(r, 1 - r);
  return {
    h: t,
    s: l,
    l: r,
    a: i
  };
}
function Xi(e) {
  const {
    h: t,
    s: n,
    l: a,
    a: i
  } = e, r = a + n * Math.min(a, 1 - a), l = r === 0 ? 0 : 2 - 2 * a / r;
  return {
    h: t,
    s: l,
    v: r,
    a: i
  };
}
function ao(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function io(e) {
  return ao(bt(e));
}
function Yn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function zu(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return `#${[Yn(t), Yn(n), Yn(a), i !== void 0 ? Yn(Math.round(i * 255)) : ""].join("")}`;
}
function ro(e) {
  e = qu(e);
  let [t, n, a, i] = ku(e, 2).map((r) => parseInt(r, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function Wu(e) {
  const t = ro(e);
  return Nn(t);
}
function lo(e) {
  return zu(bt(e));
}
function qu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = _r(_r(e, 6), 8, "F")), e;
}
function $r(e) {
  const t = Vt(e);
  return Uu(t)[1];
}
function Xu(e, t) {
  const n = $r(e), a = $r(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function Yu(e) {
  const t = Math.abs(Mr(Vt(0), Vt(e)));
  return Math.abs(Mr(Vt(16777215), Vt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function De(e, t) {
  const n = Fl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = De(e).type;
  return Jt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Ku(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : De("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const ua = Symbol.for("vuetify:defaults");
function Yi() {
  const e = Te(ua);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function on(e, t) {
  const n = Yi(), a = q(e), i = _(() => {
    if (pe(t == null ? void 0 : t.disabled)) return n.value;
    const l = pe(t == null ? void 0 : t.scoped), o = pe(t == null ? void 0 : t.reset), s = pe(t == null ? void 0 : t.root);
    if (a.value == null && !(l || o || s)) return n.value;
    let u = It(a.value, {
      prev: n.value
    });
    if (l) return u;
    if (o || s) {
      const c = Number(o || 1 / 0);
      for (let d = 0; d <= c && !(!u || !("prev" in u)); d++)
        u = u.prev;
      return u && typeof s == "string" && s in u && (u = It(It(u, {
        prev: u
      }), u[s])), u;
    }
    return u.prev ? It(u.prev, u) : u;
  });
  return tt(ua, i), i;
}
function Zu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Jt(t)] < "u");
}
function Qu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Yi();
  const a = De("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = _(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), r = new Proxy(e, {
    get(s, u) {
      var v, m, g, y;
      const c = Reflect.get(s, u);
      if (u === "class" || u === "style")
        return [(v = i.value) == null ? void 0 : v[u], c].filter((h) => h != null);
      if (Zu(a.vnode, u)) return c;
      const d = (m = i.value) == null ? void 0 : m[u];
      if (d !== void 0) return d;
      const f = (y = (g = n.value) == null ? void 0 : g.global) == null ? void 0 : y[u];
      return f !== void 0 ? f : c;
    }
  }), l = oe();
  vt(() => {
    if (i.value) {
      const s = Object.entries(i.value).filter((u) => {
        let [c] = u;
        return c.startsWith(c[0].toUpperCase());
      });
      l.value = s.length ? Object.fromEntries(s) : void 0;
    } else
      l.value = void 0;
  });
  function o() {
    const s = Ku(ua, a);
    tt(ua, _(() => l.value ? It((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
  }
  return {
    props: r,
    provideSubDefaults: o
  };
}
function Ct(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return $t("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = $(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(a) {
      return Ca(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const r = Yi();
      if (!r.value) return e._setup(a, i);
      const {
        props: l,
        provideSubDefaults: o
      } = Qu(a, a._as ?? e.name, r), s = e._setup(l, i);
      return o(), s;
    };
  }
  return e;
}
function J() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Pe)(t);
}
function _a(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return J()({
    name: n ?? Ml(Fi(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...ce()
    },
    setup(a, i) {
      let {
        slots: r
      } = i;
      return () => {
        var l;
        return On(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (l = r.default) == null ? void 0 : l.call(r));
      };
    }
  });
}
function oo(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const ca = "cubic-bezier(0.4, 0, 0.2, 1)", Ju = "cubic-bezier(0.0, 0, 0.2, 1)", ec = "cubic-bezier(0.4, 0, 1, 1)";
function so(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? tc(e) : Ki(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function da(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Ki(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Ki(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function tc(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function nc(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ae(e) {
  const t = De("useRender");
  t.render = e;
}
function mn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = sa(), a = q();
  if (Ne) {
    const i = new ResizeObserver((r) => {
      e == null || e(r, i), r.length && (t === "content" ? a.value = r[0].contentRect : a.value = r[0].target.getBoundingClientRect());
    });
    rt(() => {
      i.disconnect();
    }), le(() => n.el, (r, l) => {
      l && (i.unobserve(l), a.value = void 0), r && i.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: Hi(a)
  };
}
function an(e, t) {
  let n;
  function a() {
    n = $i(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), a();
    }) : t());
  }
  le(e, (i) => {
    i && !n ? a() : i || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Ke(() => {
    n == null || n.stop();
  });
}
function Ee(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = De("useProxiedModel"), l = q(e[t] !== void 0 ? e[t] : n), o = Jt(t), u = o !== t ? _(() => {
    var d, f, v, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(o)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${o}`)));
  }) : _(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  an(() => !u.value, () => {
    le(() => e[t], (d) => {
      l.value = d;
    });
  });
  const c = _({
    get() {
      const d = e[t];
      return a(u.value ? d : l.value);
    },
    set(d) {
      const f = i(d), v = Oe(u.value ? e[t] : l.value);
      v === f || a(v) === d || (l.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : l.value
  }), c;
}
const uo = Symbol.for("vuetify:locale");
function Rn() {
  const e = Te(uo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function lt() {
  const e = Te(uo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const ci = Symbol.for("vuetify:theme"), Me = $({
  theme: String
}, "theme");
function We(e) {
  De("provideTheme");
  const t = Te(ci, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = D(() => e.theme ?? t.name.value), a = D(() => t.themes.value[n.value]), i = D(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return tt(ci, r), r;
}
function ac() {
  De("useTheme");
  const e = Te(ci, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const $e = $({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), ic = $({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function nt(e, t, n) {
  return J()({
    name: e,
    props: ic({
      mode: n,
      origin: t
    }),
    setup(a, i) {
      let {
        slots: r
      } = i;
      const l = {
        onBeforeEnter(o) {
          a.origin && (o.style.transformOrigin = a.origin);
        },
        onLeave(o) {
          if (a.leaveAbsolute) {
            const {
              offsetTop: s,
              offsetLeft: u,
              offsetWidth: c,
              offsetHeight: d
            } = o;
            o._transitionInitialStyles = {
              position: o.style.position,
              top: o.style.top,
              left: o.style.left,
              width: o.style.width,
              height: o.style.height
            }, o.style.position = "absolute", o.style.top = `${s}px`, o.style.left = `${u}px`, o.style.width = `${c}px`, o.style.height = `${d}px`;
          }
          a.hideOnLeave && o.style.setProperty("display", "none", "important");
        },
        onAfterLeave(o) {
          if (a.leaveAbsolute && (o != null && o._transitionInitialStyles)) {
            const {
              position: s,
              top: u,
              left: c,
              width: d,
              height: f
            } = o._transitionInitialStyles;
            delete o._transitionInitialStyles, o.style.position = s || "", o.style.top = u || "", o.style.left = c || "", o.style.width = d || "", o.style.height = f || "";
          }
        }
      };
      return () => {
        const o = a.group ? Ui : nn;
        return On(o, {
          name: a.disabled ? "" : e,
          css: !a.disabled,
          ...a.group ? void 0 : {
            mode: a.mode
          },
          ...a.disabled ? {} : l
        }, r.default);
      };
    }
  });
}
function co(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return J()({
    name: e,
    props: {
      mode: {
        type: String,
        default: n
      },
      disabled: Boolean,
      group: Boolean
    },
    setup(a, i) {
      let {
        slots: r
      } = i;
      const l = a.group ? Ui : nn;
      return () => On(l, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, r.default);
    }
  });
}
function fo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = Fi(`offset-${n}`);
  return {
    onBeforeEnter(l) {
      l._parent = l.parentNode, l._initialStyle = {
        transition: l.style.transition,
        overflow: l.style.overflow,
        [n]: l.style[n]
      };
    },
    onEnter(l) {
      const o = l._initialStyle;
      if (!o) return;
      l.style.setProperty("transition", "none", "important"), l.style.overflow = "hidden";
      const s = `${l[a]}px`;
      l.style[n] = "0", l.offsetHeight, l.style.transition = o.transition, e && l._parent && l._parent.classList.add(e), requestAnimationFrame(() => {
        l.style[n] = s;
      });
    },
    onAfterEnter: r,
    onEnterCancelled: r,
    onLeave(l) {
      l._initialStyle = {
        transition: "",
        overflow: l.style.overflow,
        [n]: l.style[n]
      }, l.style.overflow = "hidden", l.style[n] = `${l[a]}px`, l.offsetHeight, requestAnimationFrame(() => l.style[n] = "0");
    },
    onAfterLeave: i,
    onLeaveCancelled: i
  };
  function i(l) {
    e && l._parent && l._parent.classList.remove(e), r(l);
  }
  function r(l) {
    if (!l._initialStyle) return;
    const o = l._initialStyle[n];
    l.style.overflow = l._initialStyle.overflow, o != null && (l.style[n] = o), delete l._initialStyle;
  }
}
const rc = $({
  target: [Object, Array]
}, "v-dialog-transition"), $a = /* @__PURE__ */ new WeakMap(), vo = J()({
  name: "VDialogTransition",
  props: rc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = {
      onBeforeEnter(i) {
        i.style.pointerEvents = "none", i.style.visibility = "hidden";
      },
      async onEnter(i, r) {
        var v;
        await new Promise((m) => requestAnimationFrame(m)), await new Promise((m) => requestAnimationFrame(m)), i.style.visibility = "";
        const l = Gr(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        $a.set(i, l);
        const f = fn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Ju
        });
        (v = Ur(i)) == null || v.forEach((m) => {
          fn(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: ca
          });
        }), f.finished.then(() => r());
      },
      onAfterEnter(i) {
        i.style.removeProperty("pointer-events");
      },
      onBeforeLeave(i) {
        i.style.pointerEvents = "none";
      },
      async onLeave(i, r) {
        var v;
        await new Promise((m) => requestAnimationFrame(m));
        let l;
        !$a.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Gr(e.target, i) : l = $a.get(i);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        fn(i, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: ec
        }).finished.then(() => r()), (v = Ur(i)) == null || v.forEach((m) => {
          fn(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: ca
          });
        });
      },
      onAfterLeave(i) {
        i.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? E(nn, ee({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : E(nn, {
      name: "dialog-transition"
    }, n);
  }
});
function Ur(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function Gr(e, t) {
  const n = to(e), a = qi(t), [i, r] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = n.left + n.width / 2;
  l === "left" || o === "left" ? s -= n.width / 2 : (l === "right" || o === "right") && (s += n.width / 2);
  let u = n.top + n.height / 2;
  l === "top" || o === "top" ? u -= n.height / 2 : (l === "bottom" || o === "bottom") && (u += n.height / 2);
  const c = n.width / a.width, d = n.height / a.height, f = Math.max(1, c, d), v = c / f || 0, m = d / f || 0, g = a.width * a.height / (window.innerWidth * window.innerHeight), y = g > 0.12 ? Math.min(1.5, (g - 0.12) * 10 + 1) : 1;
  return {
    x: s - (i + a.left),
    y: u - (r + a.top),
    sx: v,
    sy: m,
    speed: y
  };
}
nt("fab-transition", "center center", "out-in");
nt("dialog-bottom-transition");
nt("dialog-top-transition");
const jr = nt("fade-transition"), lc = nt("scale-transition");
nt("scroll-x-transition");
nt("scroll-x-reverse-transition");
nt("scroll-y-transition");
nt("scroll-y-reverse-transition");
nt("slide-x-transition");
nt("slide-x-reverse-transition");
const ho = nt("slide-y-transition");
nt("slide-y-reverse-transition");
const oc = co("expand-transition", fo()), mo = co("expand-x-transition", fo("", !0)), sc = $({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), He = J(!1)({
  name: "VDefaultsProvider",
  props: sc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      defaults: a,
      disabled: i,
      reset: r,
      root: l,
      scoped: o
    } = su(e);
    return on(a, {
      reset: r,
      root: l,
      scoped: o,
      disabled: i
    }), () => {
      var s;
      return (s = n.default) == null ? void 0 : s.call(n);
    };
  }
}), _t = $({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function xt(e) {
  return {
    dimensionStyles: _(() => {
      const n = {}, a = ne(e.height), i = ne(e.maxHeight), r = ne(e.maxWidth), l = ne(e.minHeight), o = ne(e.minWidth), s = ne(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), r != null && (n.maxWidth = r), l != null && (n.minHeight = l), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function uc(e) {
  return {
    aspectStyles: _(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const go = $({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...ce(),
  ..._t()
}, "VResponsive"), zr = J()({
  name: "VResponsive",
  props: go(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = uc(e), {
      dimensionStyles: i
    } = xt(e);
    return ae(() => {
      var r;
      return C("div", {
        class: G(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([i.value, e.style])
      }, [C("div", {
        class: "v-responsive__sizer",
        style: te(a.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && C("div", {
        class: G(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function Zi(e) {
  return Wi(() => {
    const t = Lt(e), n = [], a = {};
    if (t.background)
      if (si(t.background)) {
        if (a.backgroundColor = t.background, !t.text && Gu(t.background)) {
          const i = Vt(t.background);
          if (i.a == null || i.a === 1) {
            const r = Yu(i);
            a.color = r, a.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (si(t.text) ? (a.color = t.text, a.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: a
    };
  });
}
function pt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Zi(() => ({
    text: Lt(e)
  }));
  return {
    textColorClasses: t,
    textColorStyles: n
  };
}
function et(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Zi(() => ({
    background: Lt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const ot = $({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function st(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    roundedClasses: _(() => {
      const a = ri(e) ? e.value : e.rounded, i = ri(e) ? e.value : e.tile, r = [];
      if (a === !0 || a === "")
        r.push(`${t}--rounded`);
      else if (typeof a == "string" || a === 0)
        for (const l of String(a).split(" "))
          r.push(`rounded-${l}`);
      else (i || a === !1) && r.push("rounded-0");
      return r;
    })
  };
}
const Dn = $({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), Bt = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: a,
    disabled: i,
    group: r,
    ...l
  } = e, {
    component: o = r ? Ui : nn,
    ...s
  } = li(a) ? a : {};
  let u;
  return li(a) ? u = ee(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = ee({
    name: i || !a ? "" : a
  }, l), On(o, u, n);
};
function cc(e, t) {
  if (!ji) return;
  const n = t.modifiers || {}, a = t.value, {
    handler: i,
    options: r
  } = typeof a == "object" ? a : {
    handler: a,
    options: {}
  }, l = new IntersectionObserver(function() {
    var d;
    let o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], s = arguments.length > 1 ? arguments[1] : void 0;
    const u = (d = e._observe) == null ? void 0 : d[t.instance.$.uid];
    if (!u) return;
    const c = o.some((f) => f.isIntersecting);
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? yo(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: l
  }, l.observe(e);
}
function yo(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const fa = {
  mounted: cc,
  unmounted: yo
}, dc = $({
  absolute: Boolean,
  alt: String,
  cover: Boolean,
  color: String,
  draggable: {
    type: [Boolean, String],
    default: void 0
  },
  eager: Boolean,
  gradient: String,
  lazySrc: String,
  options: {
    type: Object,
    // For more information on types, navigate to:
    // https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    default: () => ({
      root: void 0,
      rootMargin: void 0,
      threshold: void 0
    })
  },
  sizes: String,
  src: {
    type: [String, Object],
    default: ""
  },
  crossorigin: String,
  referrerpolicy: String,
  srcset: String,
  position: String,
  ...go(),
  ...ce(),
  ...ot(),
  ...Dn()
}, "VImg"), bo = J()({
  name: "VImg",
  directives: {
    vIntersect: fa
  },
  props: dc(),
  emits: {
    loadstart: (e) => !0,
    load: (e) => !0,
    error: (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: r
    } = et(() => e.color), {
      roundedClasses: l
    } = st(e), o = De("VImg"), s = oe(""), u = q(), c = oe(e.eager ? "loading" : "idle"), d = oe(), f = oe(), v = _(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), m = _(() => v.value.aspect || d.value / f.value || 0);
    le(() => e.src, () => {
      g(c.value !== "idle");
    }), le(m, (S, T) => {
      !S && T && u.value && w(u.value);
    }), pn(() => g());
    function g(S) {
      if (!(e.eager && S) && !(ji && !S && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const T = new Image();
          T.src = v.value.lazySrc, w(T, null);
        }
        v.value.src && Le(() => {
          var T;
          n("loadstart", ((T = u.value) == null ? void 0 : T.currentSrc) || v.value.src), setTimeout(() => {
            var V;
            if (!o.isUnmounted)
              if ((V = u.value) != null && V.complete) {
                if (u.value.naturalWidth || h(), c.value === "error") return;
                m.value || w(u.value, null), c.value === "loading" && y();
              } else
                m.value || w(u.value), b();
          });
        });
      }
    }
    function y() {
      var S;
      o.isUnmounted || (b(), w(u.value), c.value = "loaded", n("load", ((S = u.value) == null ? void 0 : S.currentSrc) || v.value.src));
    }
    function h() {
      var S;
      o.isUnmounted || (c.value = "error", n("error", ((S = u.value) == null ? void 0 : S.currentSrc) || v.value.src));
    }
    function b() {
      const S = u.value;
      S && (s.value = S.currentSrc || S.src);
    }
    let p = -1;
    rt(() => {
      clearTimeout(p);
    });
    function w(S) {
      let T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const V = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: O,
          naturalWidth: F
        } = S;
        O || F ? (d.value = F, f.value = O) : !S.complete && c.value === "loading" && T != null ? p = window.setTimeout(V, T) : (S.currentSrc.endsWith(".svg") || S.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      V();
    }
    const x = D(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var V;
      if (!v.value.src || c.value === "idle") return null;
      const S = C("img", {
        class: G(["v-img__img", x.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.src,
        srcset: v.value.srcset,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable,
        sizes: e.sizes,
        ref: u,
        onLoad: y,
        onError: h
      }, null), T = (V = a.sources) == null ? void 0 : V.call(a);
      return E(Bt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [je(T ? C("picture", {
          class: "v-img__picture"
        }, [T, S]) : S, [[ln, c.value === "loaded"]])]
      });
    }, A = () => E(Bt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && C("img", {
        class: G(["v-img__img", "v-img__img--preload", x.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), I = () => a.placeholder ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && C("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, N = () => a.error ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && C("div", {
        class: "v-img__error"
      }, [a.error()])]
    }) : null, U = () => e.gradient ? C("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, H = oe(!1);
    {
      const S = le(m, (T) => {
        T && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            H.value = !0;
          });
        }), S());
      });
    }
    return ae(() => {
      const S = zr.filterProps(e);
      return je(E(zr, ee({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !H.value
        }, i.value, l.value, e.class],
        style: [{
          width: ne(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, S, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(be, null, [E(k, null, null), E(A, null, null), E(U, null, null), E(I, null, null), E(N, null, null)]),
        default: a.default
      }), [[fa, {
        handler: g,
        options: e.options
      }, null, {
        once: !0
      }]]);
    }), {
      currentSrc: s,
      image: u,
      state: c,
      naturalWidth: d,
      naturalHeight: f
    };
  }
}), zt = $({
  border: [Boolean, Number, String]
}, "border");
function Wt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    borderClasses: _(() => {
      const a = e.border;
      return a === !0 || a === "" ? `${t}--border` : typeof a == "string" || a === 0 ? String(a).split(" ").map((i) => `border-${i}`) : [];
    })
  };
}
const Nt = $({
  elevation: {
    type: [Number, String],
    validator(e) {
      const t = parseInt(e);
      return !isNaN(t) && t >= 0 && // Material Design has a maximum elevation of 24
      // https://material.io/design/environment/elevation.html#default-elevations
      t <= 24;
    }
  }
}, "elevation");
function Rt(e) {
  return {
    elevationClasses: D(() => {
      const n = ri(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function fc() {
  const e = oe(!1);
  return St(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: D(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: Hi(e)
  };
}
const vc = [null, "default", "comfortable", "compact"], Et = $({
  density: {
    type: String,
    default: "default",
    validator: (e) => vc.includes(e)
  }
}, "density");
function Dt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: D(() => `${t}--density-${e.density}`)
  };
}
const hc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Mn(e, t) {
  return C(be, null, [e && C("span", {
    key: "overlay",
    class: G(`${t}__overlay`)
  }, null), C("span", {
    key: "underlay",
    class: G(`${t}__underlay`)
  }, null)]);
}
const qt = $({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => hc.includes(e)
  }
}, "variant");
function Fn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = D(() => {
    const {
      variant: r
    } = Lt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = Zi(() => {
    const {
      variant: r,
      color: l
    } = Lt(e);
    return {
      [["elevated", "flat"].includes(r) ? "background" : "text"]: l
    };
  });
  return {
    colorClasses: a,
    colorStyles: i,
    variantClasses: n
  };
}
const po = $({
  baseColor: String,
  divided: Boolean,
  ...zt(),
  ...ce(),
  ...Et(),
  ...Nt(),
  ...ot(),
  ...$e(),
  ...Me(),
  ...qt()
}, "VBtnGroup"), Wr = J()({
  name: "VBtnGroup",
  props: po(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      densityClasses: i
    } = Dt(e), {
      borderClasses: r
    } = Wt(e), {
      elevationClasses: l
    } = Rt(e), {
      roundedClasses: o
    } = st(e);
    on({
      VBtn: {
        height: "auto",
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        density: D(() => e.density),
        flat: !0,
        variant: D(() => e.variant)
      }
    }), ae(() => E(e.tag, {
      class: G(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, a.value, r.value, i.value, l.value, o.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), Qi = $({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), wo = $({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function So(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = De("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Gt();
  tt(Symbol.for(`${t.description}:id`), i);
  const r = Te(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = D(() => e.value), o = _(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: i,
    value: l,
    disabled: o
  }, a), rt(() => {
    r.unregister(i);
  });
  const s = _(() => r.isSelected(i)), u = _(() => r.items.value[0].id === i), c = _(() => r.items.value[r.items.value.length - 1].id === i), d = _(() => s.value && [r.selectedClass.value, e.selectedClass]);
  return le(s, (f) => {
    a.emit("group:selected", {
      value: f
    });
  }, {
    flush: "sync"
  }), {
    id: i,
    isSelected: s,
    isFirst: u,
    isLast: c,
    toggle: () => r.select(i, !s.value),
    select: (f) => r.select(i, f),
    selectedClass: d,
    value: l,
    disabled: o,
    group: r
  };
}
function Ji(e, t) {
  let n = !1;
  const a = tn([]), i = Ee(e, "modelValue", [], (f) => f == null ? [] : ko(a, Je(f)), (f) => {
    const v = gc(a, f);
    return e.multiple ? v : v[0];
  }), r = De("useGroup");
  function l(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = kn(g, r == null ? void 0 : r.vnode).indexOf(v);
    pe(m.value) == null && (m.value = h, m.useIndexAsValue = !0), h > -1 ? a.splice(h, 0, m) : a.push(m);
  }
  function o(f) {
    if (n) return;
    s();
    const v = a.findIndex((m) => m.id === f);
    a.splice(v, 1);
  }
  function s() {
    const f = a.find((v) => !v.disabled);
    f && e.mandatory === "force" && !i.value.length && (i.value = [f.id]);
  }
  St(() => {
    s();
  }), rt(() => {
    n = !0;
  }), uu(() => {
    for (let f = 0; f < a.length; f++)
      a[f].useIndexAsValue && (a[f].value = f);
  });
  function u(f, v) {
    const m = a.find((g) => g.id === f);
    if (!(v && (m != null && m.disabled)))
      if (e.multiple) {
        const g = i.value.slice(), y = g.findIndex((b) => b === f), h = ~y;
        if (v = v ?? !h, h && e.mandatory && g.length <= 1 || !h && e.max != null && g.length + 1 > e.max) return;
        y < 0 && v ? g.push(f) : y >= 0 && !v && g.splice(y, 1), i.value = g;
      } else {
        const g = i.value.includes(f);
        if (e.mandatory && g) return;
        i.value = v ?? !g ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && $t('This method is not supported when using "multiple" prop'), i.value.length) {
      const v = i.value[0], m = a.findIndex((h) => h.id === v);
      let g = (m + f) % a.length, y = a[g];
      for (; y.disabled && g !== m; )
        g = (g + f) % a.length, y = a[g];
      if (y.disabled) return;
      i.value = [a[g].id];
    } else {
      const v = a.find((m) => !m.disabled);
      v && (i.value = [v.id]);
    }
  }
  const d = {
    register: l,
    unregister: o,
    selected: i,
    select: u,
    disabled: D(() => e.disabled),
    prev: () => c(a.length - 1),
    next: () => c(1),
    isSelected: (f) => i.value.includes(f),
    selectedClass: D(() => e.selectedClass),
    items: D(() => a),
    getItemIndex: (f) => mc(a, f)
  };
  return tt(t, d), d;
}
function mc(e, t) {
  const n = ko(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function ko(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((l) => dt(a, l.value)), r = e[a];
    (i == null ? void 0 : i.value) != null ? n.push(i.id) : r != null && n.push(r.id);
  }), n;
}
function gc(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.findIndex((r) => r.id === a);
    if (~i) {
      const r = e[i];
      n.push(r.value != null ? r.value : i);
    }
  }), n;
}
const Co = Symbol.for("vuetify:v-btn-toggle"), yc = $({
  ...po(),
  ...Qi()
}, "VBtnToggle");
J()({
  name: "VBtnToggle",
  props: yc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isSelected: a,
      next: i,
      prev: r,
      select: l,
      selected: o
    } = Ji(e, Co);
    return ae(() => {
      const s = Wr.filterProps(e);
      return E(Wr, ee({
        class: ["v-btn-toggle", e.class]
      }, s, {
        style: e.style
      }), {
        default: () => {
          var u;
          return [(u = n.default) == null ? void 0 : u.call(n, {
            isSelected: a,
            next: i,
            prev: r,
            select: l,
            selected: o
          })];
        }
      });
    }), {
      next: i,
      prev: r,
      select: l
    };
  }
});
const bc = {
  collapse: "mdi-chevron-up",
  complete: "mdi-check",
  cancel: "mdi-close-circle",
  close: "mdi-close",
  delete: "mdi-close-circle",
  // delete (e.g. v-chip close)
  clear: "mdi-close-circle",
  success: "mdi-check-circle",
  info: "mdi-information",
  warning: "mdi-alert-circle",
  error: "mdi-close-circle",
  prev: "mdi-chevron-left",
  next: "mdi-chevron-right",
  checkboxOn: "mdi-checkbox-marked",
  checkboxOff: "mdi-checkbox-blank-outline",
  checkboxIndeterminate: "mdi-minus-box",
  delimiter: "mdi-circle",
  // for carousel
  sortAsc: "mdi-arrow-up",
  sortDesc: "mdi-arrow-down",
  expand: "mdi-chevron-down",
  menu: "mdi-menu",
  subgroup: "mdi-menu-down",
  dropdown: "mdi-menu-down",
  radioOn: "mdi-radiobox-marked",
  radioOff: "mdi-radiobox-blank",
  edit: "mdi-pencil",
  ratingEmpty: "mdi-star-outline",
  ratingFull: "mdi-star",
  ratingHalf: "mdi-star-half-full",
  loading: "mdi-cached",
  first: "mdi-page-first",
  last: "mdi-page-last",
  unfold: "mdi-unfold-more-horizontal",
  file: "mdi-paperclip",
  plus: "mdi-plus",
  minus: "mdi-minus",
  calendar: "mdi-calendar",
  treeviewCollapse: "mdi-menu-down",
  treeviewExpand: "mdi-menu-right",
  eyeDropper: "mdi-eyedropper",
  upload: "mdi-cloud-upload",
  color: "mdi-palette"
}, pc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => On(kc, {
    ...e,
    class: "mdi"
  })
}, Se = [String, Function, Object, Array], wc = Symbol.for("vuetify:icons"), xa = $({
  icon: {
    type: Se
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), qr = J()({
  name: "VComponentIcon",
  props: xa(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const a = e.icon;
      return E(e.tag, null, {
        default: () => {
          var i;
          return [e.icon ? E(a, null, null) : (i = n.default) == null ? void 0 : i.call(n)];
        }
      });
    };
  }
}), Sc = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: xa(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => E(e.tag, ee(n, {
      style: null
    }), {
      default: () => [C("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((a) => Array.isArray(a) ? C("path", {
        d: a[0],
        "fill-opacity": a[1]
      }, null) : C("path", {
        d: a
      }, null)) : C("path", {
        d: e.icon
      }, null)])]
    });
  }
});
Ct({
  name: "VLigatureIcon",
  props: xa(),
  setup(e) {
    return () => E(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const kc = Ct({
  name: "VClassIcon",
  props: xa(),
  setup(e) {
    return () => E(e.tag, {
      class: G(e.icon)
    }, null);
  }
}), Cc = (e) => {
  const t = Te(wc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: _(() => {
      var s;
      const a = Lt(e);
      if (!a) return {
        component: qr
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || $t(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: Sc,
          icon: i
        };
      if (typeof i != "string")
        return {
          component: qr,
          icon: i
        };
      const r = Object.keys(t.sets).find((u) => typeof i == "string" && i.startsWith(`${u}:`)), l = r ? i.slice(r.length + 1) : i;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: l
      };
    })
  };
}, _c = ["x-small", "small", "default", "large", "x-large"], Hn = $({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function $n(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return Wi(() => {
    const n = e.size;
    let a, i;
    return ra(_c, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ne(n),
      height: ne(n)
    }), {
      sizeClasses: a,
      sizeStyles: i
    };
  });
}
const xc = $({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: Se,
  opacity: [String, Number],
  ...ce(),
  ...Hn(),
  ...$e({
    tag: "i"
  }),
  ...Me()
}, "VIcon"), ke = J()({
  name: "VIcon",
  props: xc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = oe(), {
      themeClasses: r
    } = ac(), {
      iconData: l
    } = Cc(() => i.value || e.icon), {
      sizeClasses: o
    } = $n(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ae(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Xl(c).filter((m) => m.type === cu && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return E(l.value.component, {
        tag: e.tag,
        icon: l.value.icon,
        class: G(["v-icon", "notranslate", r.value, o.value, s.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: te([{
          "--v-icon-opacity": e.opacity
        }, o.value ? void 0 : {
          fontSize: ne(e.size),
          height: ne(e.size),
          width: ne(e.size)
        }, u.value, e.style]),
        role: d ? "button" : void 0,
        "aria-hidden": !d,
        tabindex: d ? e.disabled ? -1 : 0 : void 0
      }, {
        default: () => [c]
      });
    }), {};
  }
});
function _o(e, t) {
  const n = q(), a = oe(!1);
  if (ji) {
    const i = new IntersectionObserver((r) => {
      a.value = !!r.find((l) => l.isIntersecting);
    }, t);
    rt(() => {
      i.disconnect();
    }), le(n, (r, l) => {
      l && (i.unobserve(l), a.value = !1), r && i.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    intersectionRef: n,
    isIntersecting: a
  };
}
const Ec = $({
  bgColor: String,
  color: String,
  indeterminate: [Boolean, String],
  modelValue: {
    type: [Number, String],
    default: 0
  },
  rotate: {
    type: [Number, String],
    default: 0
  },
  width: {
    type: [Number, String],
    default: 4
  },
  ...ce(),
  ...Hn(),
  ...$e({
    tag: "div"
  }),
  ...Me()
}, "VProgressCircular"), xo = J()({
  name: "VProgressCircular",
  props: Ec(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, r = q(), {
      themeClasses: l
    } = We(e), {
      sizeClasses: o,
      sizeStyles: s
    } = $n(e), {
      textColorClasses: u,
      textColorStyles: c
    } = pt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = pt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = _o(), {
      resizeRef: g,
      contentRect: y
    } = mn(), h = D(() => Ue(parseFloat(e.modelValue), 0, 100)), b = D(() => Number(e.width)), p = D(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), w = D(() => a / (1 - b.value / p.value) * 2), x = D(() => b.value / p.value * w.value), k = D(() => ne((100 - h.value) / 100 * i));
    return vt(() => {
      v.value = r.value, g.value = r.value;
    }), ae(() => E(e.tag, {
      ref: r,
      class: G(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": m.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, l.value, o.value, u.value, e.class]),
      style: te([s.value, c.value, e.style]),
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": e.indeterminate ? void 0 : h.value
    }, {
      default: () => [C("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${w.value} ${w.value}`
      }, [C("circle", {
        class: G(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": x.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": 0
      }, null), C("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": x.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": k.value
      }, null)]), n.default && C("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: h.value
      })])]
    })), {};
  }
}), Xr = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Ea = $({
  location: String
}, "location");
function Pa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = lt();
  return {
    locationStyles: _(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: l
      } = oi(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return r !== "center" && (t ? s[Xr[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0), l !== "center" ? t ? s[Xr[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0 : (r === "center" ? s.top = s.left = "50%" : s[{
        top: "left",
        bottom: "left",
        left: "top",
        right: "top"
      }[r]] = "50%", s.transform = {
        top: "translateX(-50%)",
        bottom: "translateX(-50%)",
        left: "translateY(-50%)",
        right: "translateY(-50%)",
        center: "translate(-50%, -50%)"
      }[r]), s;
    })
  };
}
const Pc = $({
  absolute: Boolean,
  active: {
    type: Boolean,
    default: !0
  },
  bgColor: String,
  bgOpacity: [Number, String],
  bufferValue: {
    type: [Number, String],
    default: 0
  },
  bufferColor: String,
  bufferOpacity: [Number, String],
  clickable: Boolean,
  color: String,
  height: {
    type: [Number, String],
    default: 4
  },
  indeterminate: Boolean,
  max: {
    type: [Number, String],
    default: 100
  },
  modelValue: {
    type: [Number, String],
    default: 0
  },
  opacity: [Number, String],
  reverse: Boolean,
  stream: Boolean,
  striped: Boolean,
  roundedBar: Boolean,
  ...ce(),
  ...Ea({
    location: "top"
  }),
  ...ot(),
  ...$e(),
  ...Me()
}, "VProgressLinear"), Ac = J()({
  name: "VProgressLinear",
  props: Pc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var H;
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      isRtl: i,
      rtlClasses: r
    } = lt(), {
      themeClasses: l
    } = We(e), {
      locationStyles: o
    } = Pa(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = et(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = et(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: g
    } = et(() => e.color), {
      roundedClasses: y
    } = st(e), {
      intersectionRef: h,
      isIntersecting: b
    } = _o(), p = _(() => parseFloat(e.max)), w = _(() => parseFloat(e.height)), x = _(() => Ue(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), k = _(() => Ue(parseFloat(a.value) / p.value * 100, 0, 100)), A = _(() => i.value !== e.reverse), I = _(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Ne && ((H = window.matchMedia) == null ? void 0 : H.call(window, "(forced-colors: active)").matches);
    function U(S) {
      if (!h.value) return;
      const {
        left: T,
        right: V,
        width: O
      } = h.value.getBoundingClientRect(), F = A.value ? O - S.clientX + (V - O) : S.clientX - T;
      a.value = Math.round(F / O * p.value);
    }
    return ae(() => E(e.tag, {
      ref: h,
      class: G(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && b.value,
        "v-progress-linear--reverse": A.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, y.value, l.value, r.value, e.class]),
      style: te([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? ne(w.value) : 0,
        "--v-progress-linear-height": ne(w.value),
        ...e.absolute ? o.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(a.value), p.value),
      onClick: e.clickable && U
    }, {
      default: () => [e.stream && C("div", {
        key: "stream",
        class: G(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [A.value ? "left" : "right"]: ne(-w.value),
          borderTop: `${ne(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ne(w.value / 4)})`,
          width: ne(100 - x.value, "%"),
          "--v-progress-linear-stream-to": ne(w.value * (A.value ? 1 : -1))
        }
      }, null), C("div", {
        class: G(["v-progress-linear__background", N ? void 0 : c.value]),
        style: te([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), C("div", {
        class: G(["v-progress-linear__buffer", N ? void 0 : f.value]),
        style: te([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: ne(x.value, "%")
        }])
      }, null), E(nn, {
        name: I.value
      }, {
        default: () => [e.indeterminate ? C("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((S) => C("div", {
          key: S,
          class: G(["v-progress-linear__indeterminate", S, N ? void 0 : m.value]),
          style: te(g.value)
        }, null))]) : C("div", {
          class: G(["v-progress-linear__determinate", N ? void 0 : m.value]),
          style: te([g.value, {
            width: ne(k.value, "%")
          }])
        }, null)]
      }), n.default && C("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: k.value,
        buffer: x.value
      })])]
    })), {};
  }
}), er = $({
  loading: [Boolean, String]
}, "loader");
function tr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    loaderClasses: D(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Eo(e, t) {
  var a;
  let {
    slots: n
  } = t;
  return C("div", {
    class: G(`${e.name}__loader`)
  }, [((a = n.default) == null ? void 0 : a.call(n, {
    color: e.color,
    isActive: e.active
  })) || E(Ac, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Tc = ["static", "relative", "fixed", "absolute", "sticky"], nr = $({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Tc.includes(e)
    )
  }
}, "position");
function ar(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: D(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Ic() {
  const e = De("useRoute");
  return _(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Vc() {
  var e, t;
  return (t = (e = De("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Aa(e, t) {
  var c, d;
  const n = Ln("RouterLink"), a = D(() => !!(e.href || e.to)), i = _(() => (a == null ? void 0 : a.value) || xr(t, "click") || xr(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = D(() => e.href);
    return {
      isLink: a,
      isClickable: i,
      href: f,
      linkProps: tn({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: D(() => e.to || ""),
    replace: D(() => e.replace)
  }), l = _(() => e.to ? r : void 0), o = Ic(), s = _(() => {
    var f, v, m;
    return l.value ? e.exact ? o.value ? ((m = l.value.isExactActive) == null ? void 0 : m.value) && dt(l.value.route.value.query, o.value.query) : ((v = l.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = l.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), u = _(() => {
    var f;
    return e.to ? (f = l.value) == null ? void 0 : f.route.value.href : e.href;
  });
  return {
    isLink: a,
    isClickable: i,
    isActive: s,
    route: (c = l.value) == null ? void 0 : c.route,
    navigate: (d = l.value) == null ? void 0 : d.navigate,
    href: u,
    linkProps: tn({
      href: u,
      "aria-current": D(() => s.value ? "page" : void 0)
    })
  };
}
const Ta = $({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Ua = !1;
function Bc(e, t) {
  let n = !1, a, i;
  Ne && (e != null && e.beforeEach) && (Le(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      Ua ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Ua = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Ua = !1;
    });
  }), Ke(() => {
    window.removeEventListener("popstate", r), a == null || a(), i == null || i();
  }));
  function r(l) {
    var o;
    (o = l.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Oc(e, t) {
  le(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && Le(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const di = Symbol("rippleStop"), Lc = 80;
function Yr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function fi(e) {
  return e.constructor.name === "TouchEvent";
}
function Po(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Nc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!Po(e)) {
    const f = t.getBoundingClientRect(), v = fi(e) ? e.touches[e.touches.length - 1] : e;
    a = v.clientX - f.left, i = v.clientY - f.top;
  }
  let r = 0, l = 0.3;
  (d = t._ripple) != null && d.circle ? (l = 0.15, r = t.clientWidth / 2, r = n.center ? r : r + Math.sqrt((a - r) ** 2 + (i - r) ** 2) / 4) : r = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
  const o = `${(t.clientWidth - r * 2) / 2}px`, s = `${(t.clientHeight - r * 2) / 2}px`, u = n.center ? o : `${a - r}px`, c = n.center ? s : `${i - r}px`;
  return {
    radius: r,
    scale: l,
    x: u,
    y: c,
    centerX: o,
    centerY: s
  };
}, va = {
  /* eslint-disable max-statements */
  show(e, t) {
    var v;
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (!((v = t == null ? void 0 : t._ripple) != null && v.enabled))
      return;
    const a = document.createElement("span"), i = document.createElement("span");
    a.appendChild(i), a.className = "v-ripple__container", n.class && (a.className += ` ${n.class}`);
    const {
      radius: r,
      scale: l,
      x: o,
      y: s,
      centerX: u,
      centerY: c
    } = Nc(e, t, n), d = `${r * 2}px`;
    i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(a);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), Yr(i, `translate(${o}, ${s}) scale3d(${l},${l},${l})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), Yr(i, `translate(${u}, ${c}) scale3d(1,1,1)`);
      });
    });
  },
  hide(e) {
    var r;
    if (!((r = e == null ? void 0 : e._ripple) != null && r.enabled)) return;
    const t = e.getElementsByClassName("v-ripple__animation");
    if (t.length === 0) return;
    const n = t[t.length - 1];
    if (n.dataset.isHiding) return;
    n.dataset.isHiding = "true";
    const a = performance.now() - Number(n.dataset.activated), i = Math.max(250 - a, 0);
    setTimeout(() => {
      n.classList.remove("v-ripple__animation--in"), n.classList.add("v-ripple__animation--out"), setTimeout(() => {
        var o;
        e.getElementsByClassName("v-ripple__animation").length === 1 && e.dataset.previousPosition && (e.style.position = e.dataset.previousPosition, delete e.dataset.previousPosition), ((o = n.parentNode) == null ? void 0 : o.parentNode) === e && e.removeChild(n.parentNode);
      }, 300);
    }, i);
  }
};
function Ao(e) {
  return typeof e > "u" || !!e;
}
function xn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[di])) {
    if (e[di] = !0, fi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Po(e), n._ripple.class && (t.class = n._ripple.class), fi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        va.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Lc);
    } else
      va.show(e, n, t);
  }
}
function Kr(e) {
  e[di] = !0;
}
function Ze(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        Ze(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), va.hide(t);
  }
}
function To(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let En = !1;
function Io(e) {
  !En && (e.keyCode === Sr.enter || e.keyCode === Sr.space) && (En = !0, xn(e));
}
function Vo(e) {
  En = !1, Ze(e);
}
function Bo(e) {
  En && (En = !1, Ze(e));
}
function Oo(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = Ao(a);
  if (r || va.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, li(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Kr, {
        passive: !0
      }), e.addEventListener("mousedown", Kr);
      return;
    }
    e.addEventListener("touchstart", xn, {
      passive: !0
    }), e.addEventListener("touchend", Ze, {
      passive: !0
    }), e.addEventListener("touchmove", To, {
      passive: !0
    }), e.addEventListener("touchcancel", Ze), e.addEventListener("mousedown", xn), e.addEventListener("mouseup", Ze), e.addEventListener("mouseleave", Ze), e.addEventListener("keydown", Io), e.addEventListener("keyup", Vo), e.addEventListener("blur", Bo), e.addEventListener("dragstart", Ze, {
      passive: !0
    });
  } else !r && n && Lo(e);
}
function Lo(e) {
  e.removeEventListener("mousedown", xn), e.removeEventListener("touchstart", xn), e.removeEventListener("touchend", Ze), e.removeEventListener("touchmove", To), e.removeEventListener("touchcancel", Ze), e.removeEventListener("mouseup", Ze), e.removeEventListener("mouseleave", Ze), e.removeEventListener("keydown", Io), e.removeEventListener("keyup", Vo), e.removeEventListener("dragstart", Ze), e.removeEventListener("blur", Bo);
}
function Rc(e, t) {
  Oo(e, t, !1);
}
function Dc(e) {
  delete e._ripple, Lo(e);
}
function Mc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Ao(t.oldValue);
  Oo(e, t, n);
}
const at = {
  mounted: Rc,
  unmounted: Dc,
  updated: Mc
}, Fc = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: Co
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: Se,
  appendIcon: Se,
  block: Boolean,
  readonly: Boolean,
  slim: Boolean,
  stacked: Boolean,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  text: {
    type: [String, Number, Boolean],
    default: void 0
  },
  ...zt(),
  ...ce(),
  ...Et(),
  ..._t(),
  ...Nt(),
  ...wo(),
  ...er(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...Ta(),
  ...Hn(),
  ...$e({
    tag: "button"
  }),
  ...Me(),
  ...qt({
    variant: "elevated"
  })
}, "VBtn"), mt = J()({
  name: "VBtn",
  props: Fc(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      borderClasses: r
    } = Wt(e), {
      densityClasses: l
    } = Dt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Rt(e), {
      loaderClasses: u
    } = tr(e), {
      locationStyles: c
    } = Pa(e), {
      positionClasses: d
    } = ar(e), {
      roundedClasses: f
    } = st(e), {
      sizeClasses: v,
      sizeStyles: m
    } = $n(e), g = So(e, e.symbol, !1), y = Aa(e, n), h = _(() => {
      var H;
      return e.active !== void 0 ? e.active : y.isLink.value ? (H = y.isActive) == null ? void 0 : H.value : g == null ? void 0 : g.isSelected.value;
    }), b = D(() => h.value ? e.activeColor ?? e.color : e.color), p = _(() => {
      var S, T;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!y.isLink.value || ((S = y.isActive) == null ? void 0 : S.value)) || !g || ((T = y.isActive) == null ? void 0 : T.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: x,
      variantClasses: k
    } = Fn(p), A = _(() => (g == null ? void 0 : g.disabled.value) || e.disabled), I = D(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = _(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function U(H) {
      var S;
      A.value || y.isLink.value && (H.metaKey || H.ctrlKey || H.shiftKey || H.button !== 0 || n.target === "_blank") || ((S = y.navigate) == null || S.call(y, H), g == null || g.toggle());
    }
    return Oc(y, g == null ? void 0 : g.select), ae(() => {
      const H = y.isLink.value ? "a" : e.tag, S = !!(e.prependIcon || a.prepend), T = !!(e.appendIcon || a.append), V = !!(e.icon && e.icon !== !0);
      return je(E(H, ee({
        type: H === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": A.value,
          "v-btn--elevated": I.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, r.value, w.value, l.value, s.value, u.value, d.value, f.value, v.value, k.value, e.class],
        style: [x.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: A.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: U,
        value: N.value
      }, y.linkProps), {
        default: () => {
          var O;
          return [Mn(!0, "v-btn"), !e.icon && S && C("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? E(He, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, a.prepend) : E(ke, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), C("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && V ? E(ke, {
            key: "content-icon",
            icon: e.icon
          }, null) : E(He, {
            key: "content-defaults",
            disabled: !V,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var F;
              return [((F = a.default) == null ? void 0 : F.call(a)) ?? de(e.text)];
            }
          })]), !e.icon && T && C("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? E(He, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, a.append) : E(ke, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && C("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((O = a.loader) == null ? void 0 : O.call(a)) ?? E(xo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[at, !A.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), Hc = $({
  start: Boolean,
  end: Boolean,
  icon: Se,
  image: String,
  text: String,
  ...zt(),
  ...ce(),
  ...Et(),
  ...ot(),
  ...Hn(),
  ...$e(),
  ...Me(),
  ...qt({
    variant: "flat"
  })
}, "VAvatar"), rn = J()({
  name: "VAvatar",
  props: Hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      borderClasses: i
    } = Wt(e), {
      colorClasses: r,
      colorStyles: l,
      variantClasses: o
    } = Fn(e), {
      densityClasses: s
    } = Dt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c,
      sizeStyles: d
    } = $n(e);
    return ae(() => E(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? E(He, {
        key: "content-defaults",
        defaults: {
          VImg: {
            cover: !0,
            src: e.image
          },
          VIcon: {
            icon: e.icon
          }
        }
      }, {
        default: () => [n.default()]
      }) : e.image ? E(bo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? E(ke, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Mn(!1, "v-avatar")]
    })), {};
  }
}), $c = $({
  text: String,
  onClick: Xe(),
  ...ce(),
  ...Me()
}, "VLabel"), ir = J()({
  name: "VLabel",
  props: $c(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => {
      var a;
      return C("label", {
        class: G(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: te(e.style),
        onClick: e.onClick
      }, [e.text, (a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), No = Symbol.for("vuetify:selection-control-group"), Ro = $({
  color: String,
  disabled: {
    type: Boolean,
    default: null
  },
  defaultsTarget: String,
  error: Boolean,
  id: String,
  inline: Boolean,
  falseIcon: Se,
  trueIcon: Se,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  multiple: {
    type: Boolean,
    default: null
  },
  name: String,
  readonly: {
    type: Boolean,
    default: null
  },
  modelValue: null,
  type: String,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...ce(),
  ...Et(),
  ...Me()
}, "SelectionControlGroup"), Uc = $({
  ...Ro({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
J()({
  name: "VSelectionControlGroup",
  props: Uc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), i = Gt(), r = D(() => e.id || `v-selection-control-group-${i}`), l = D(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return tt(No, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ke(() => {
          o.delete(s);
        });
      }
    }), on({
      [e.defaultsTarget]: {
        color: D(() => e.color),
        disabled: D(() => e.disabled),
        density: D(() => e.density),
        error: D(() => e.error),
        inline: D(() => e.inline),
        modelValue: a,
        multiple: D(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)),
        name: l,
        falseIcon: D(() => e.falseIcon),
        trueIcon: D(() => e.trueIcon),
        readonly: D(() => e.readonly),
        ripple: D(() => e.ripple),
        type: D(() => e.type),
        valueComparator: D(() => e.valueComparator)
      }
    }), ae(() => {
      var s;
      return C("div", {
        class: G(["v-selection-control-group", {
          "v-selection-control-group--inline": e.inline
        }, e.class]),
        style: te(e.style),
        role: e.type === "radio" ? "radiogroup" : void 0
      }, [(s = n.default) == null ? void 0 : s.call(n)]);
    }), {};
  }
});
const Do = $({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...ce(),
  ...Ro()
}, "VSelectionControl");
function Gc(e) {
  const t = Te(No, void 0), {
    densityClasses: n
  } = Dt(e), a = Ee(e, "modelValue"), i = _(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = _(() => e.falseValue !== void 0 ? e.falseValue : !1), l = _(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = _({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return l.value ? Je(v).some((m) => e.valueComparator(m, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const m = v ? i.value : r.value;
      let g = m;
      l.value && (g = v ? [...Je(a.value), m] : Je(a.value).filter((y) => !e.valueComparator(y, i.value))), t ? t.modelValue.value = g : a.value = g;
    }
  }), {
    textColorClasses: s,
    textColorStyles: u
  } = pt(() => {
    if (!(e.error || e.disabled))
      return o.value ? e.color : e.baseColor;
  }), {
    backgroundColorClasses: c,
    backgroundColorStyles: d
  } = et(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = _(() => o.value ? e.trueIcon : e.falseIcon);
  return {
    group: t,
    densityClasses: n,
    trueValue: i,
    falseValue: r,
    model: o,
    textColorClasses: s,
    textColorStyles: u,
    backgroundColorClasses: c,
    backgroundColorStyles: d,
    icon: f
  };
}
const Zr = J()({
  name: "VSelectionControl",
  directives: {
    vRipple: at
  },
  inheritAttrs: !1,
  props: Do(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      group: i,
      densityClasses: r,
      icon: l,
      model: o,
      textColorClasses: s,
      textColorStyles: u,
      backgroundColorClasses: c,
      backgroundColorStyles: d,
      trueValue: f
    } = Gc(e), v = Gt(), m = oe(!1), g = oe(!1), y = q(), h = D(() => e.id || `input-${v}`), b = D(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(A) {
      b.value && (m.value = !0, oa(A.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function w() {
      m.value = !1, g.value = !1;
    }
    function x(A) {
      A.stopPropagation();
    }
    function k(A) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && Le(() => i.forceUpdate()), o.value = A.target.checked;
    }
    return ae(() => {
      var H, S;
      const A = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [I, N] = ql(n), U = C("input", ee({
        ref: y,
        checked: o.value,
        disabled: !!e.disabled,
        id: h.value,
        onBlur: w,
        onFocus: p,
        onInput: k,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: f.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? o.value : void 0
      }, N), null);
      return C("div", ee({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": m.value,
          "v-selection-control--focus-visible": g.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, I, {
        style: e.style
      }), [C("div", {
        class: G(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [(H = a.default) == null ? void 0 : H.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), je(C("div", {
        class: G(["v-selection-control__input"])
      }, [((S = a.input) == null ? void 0 : S.call(a, {
        model: o,
        textColorClasses: s,
        textColorStyles: u,
        backgroundColorClasses: c,
        backgroundColorStyles: d,
        inputNode: U,
        icon: l.value,
        props: {
          onFocus: p,
          onBlur: w,
          id: h.value
        }
      })) ?? C(be, null, [l.value && E(ke, {
        key: "icon",
        icon: l.value
      }, null), U])]), [[at, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), A && E(ir, {
        for: h.value,
        onClick: x
      }, {
        default: () => [A]
      })]);
    }), {
      isFocused: m,
      input: y
    };
  }
}), jc = $({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: Se,
    default: "$checkboxIndeterminate"
  },
  ...Do({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), zc = J()({
  name: "VCheckboxBtn",
  props: jc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "indeterminate"), i = Ee(e, "modelValue");
    function r(s) {
      a.value && (a.value = !1);
    }
    const l = D(() => a.value ? e.indeterminateIcon : e.falseIcon), o = D(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ae(() => {
      const s = jt(Zr.filterProps(e), ["modelValue"]);
      return E(Zr, ee(s, {
        modelValue: i.value,
        "onUpdate:modelValue": [(u) => i.value = u, r],
        class: ["v-checkbox-btn", e.class],
        style: e.style,
        type: "checkbox",
        falseIcon: l.value,
        trueIcon: o.value,
        "aria-checked": a.value ? "mixed" : void 0
      }), n);
    }), {};
  }
});
function Mo(e) {
  const {
    t
  } = Rn();
  function n(a) {
    let {
      name: i,
      color: r,
      ...l
    } = a;
    const o = {
      prepend: "prependAction",
      prependInner: "prependAction",
      append: "appendAction",
      appendInner: "appendAction",
      clear: "clear"
    }[i], s = e[`onClick:${i}`];
    function u(d) {
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), Kl(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return E(ke, ee({
      icon: e[`${i}Icon`],
      "aria-label": c,
      onClick: s,
      onKeydown: u,
      color: r
    }, l), null);
  }
  return {
    InputIcon: n
  };
}
const Wc = $({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...ce(),
  ...Dn({
    transition: {
      component: ho,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), qc = J()({
  name: "VMessages",
  props: Wc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = _(() => Je(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = pt(() => e.color);
    return ae(() => E(Bt, {
      transition: e.transition,
      tag: "div",
      class: G(["v-messages", i.value, e.class]),
      style: te([r.value, e.style])
    }, {
      default: () => [e.active && a.value.map((l, o) => C("div", {
        class: "v-messages__message",
        key: `${o}-${a.value}`
      }, [n.message ? n.message({
        message: l
      }) : l]))]
    })), {};
  }
}), rr = $({
  focused: Boolean,
  "onUpdate:focused": Xe()
}, "focus");
function lr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ee(e, "focused"), a = D(() => ({
    [`${t}--focused`]: n.value
  }));
  function i() {
    n.value = !0;
  }
  function r() {
    n.value = !1;
  }
  return {
    focusClasses: a,
    isFocused: n,
    focus: i,
    blur: r
  };
}
const Xc = Symbol.for("vuetify:form");
function Fo(e) {
  const t = Te(Xc, null);
  return {
    ...t,
    isReadonly: _(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: _(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Yc = Symbol.for("vuetify:rules");
function Kc(e) {
  const t = Te(Yc, null);
  return t ? t(e) : D(e);
}
const Zc = $({
  disabled: {
    type: Boolean,
    default: null
  },
  error: Boolean,
  errorMessages: {
    type: [Array, String],
    default: () => []
  },
  maxErrors: {
    type: [Number, String],
    default: 1
  },
  name: String,
  label: String,
  readonly: {
    type: Boolean,
    default: null
  },
  rules: {
    type: Array,
    default: () => []
  },
  modelValue: null,
  validateOn: String,
  validationValue: null,
  ...rr()
}, "validation");
function Qc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Gt();
  const a = Ee(e, "modelValue"), i = _(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Fo(e), l = Kc(() => e.rules), o = q([]), s = oe(!0), u = _(() => !!(Je(a.value === "" ? null : a.value).length || Je(i.value === "" ? null : i.value).length)), c = _(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? Je(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = _(() => {
    var k;
    let w = (e.validateOn ?? ((k = r.validateOn) == null ? void 0 : k.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const x = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: x.has("input"),
      blur: x.has("blur") || x.has("input") || x.has("invalid-input"),
      invalidInput: x.has("invalid-input"),
      lazy: x.has("lazy"),
      eager: x.has("eager")
    };
  }), f = _(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = oe(!1), m = _(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = De("validation"), y = _(() => e.name ?? pe(n));
  pn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: y.value,
      vm: g,
      validate: p,
      reset: h,
      resetValidation: b
    });
  }), rt(() => {
    var w;
    (w = r.unregister) == null || w.call(r, y.value);
  }), St(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  }), an(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    le(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const w = le(() => e.focused, (x) => {
          x || p(), w();
        });
      }
    });
  }), an(() => d.value.blur, () => {
    le(() => e.focused, (w) => {
      w || p();
    });
  }), le([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  });
  async function h() {
    a.value = null, await Le(), await b();
  }
  async function b() {
    s.value = !0, d.value.lazy ? o.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const x = [];
    v.value = !0;
    for (const k of l.value) {
      if (x.length >= Number(e.maxErrors ?? 1))
        break;
      const I = await (typeof k == "function" ? k : () => k)(i.value);
      if (I !== !0) {
        if (I !== !1 && typeof I != "string") {
          console.warn(`${I} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        x.push(I || "");
      }
    }
    return o.value = x, v.value = !1, s.value = w, o.value;
  }
  return {
    errorMessages: c,
    isDirty: u,
    isDisabled: r.isDisabled,
    isReadonly: r.isReadonly,
    isPristine: s,
    isValid: f,
    isValidating: v,
    reset: h,
    resetValidation: b,
    validate: p,
    validationClasses: m
  };
}
const or = $({
  id: String,
  appendIcon: Se,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: Se,
  hideDetails: [Boolean, String],
  hideSpinButtons: Boolean,
  hint: String,
  persistentHint: Boolean,
  messages: {
    type: [Array, String],
    default: () => []
  },
  direction: {
    type: String,
    default: "horizontal",
    validator: (e) => ["horizontal", "vertical"].includes(e)
  },
  "onClick:prepend": Xe(),
  "onClick:append": Xe(),
  ...ce(),
  ...Et(),
  ...Ca(_t(), ["maxWidth", "minWidth", "width"]),
  ...Me(),
  ...Zc()
}, "VInput"), Pn = J()({
  name: "VInput",
  props: {
    ...or()
  },
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const {
      densityClasses: r
    } = Dt(e), {
      dimensionStyles: l
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = lt(), {
      InputIcon: u
    } = Mo(e), c = Gt(), d = _(() => e.id || `input-${c}`), f = _(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: x,
      validate: k,
      validationClasses: A
    } = Qc(e, "v-input", d), I = _(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: x,
      validate: k
    })), N = D(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), U = D(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), H = _(() => {
      var S;
      return (S = e.errorMessages) != null && S.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ae(() => {
      var F, K, re, fe;
      const S = !!(a.prepend || e.prependIcon), T = !!(a.append || e.appendIcon), V = H.value.length > 0, O = !e.hideDetails || e.hideDetails === "auto" && (V || !!a.details);
      return C("div", {
        class: G(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, A.value, e.class]),
        style: te([l.value, e.style])
      }, [S && C("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(F = a.prepend) == null ? void 0 : F.call(a, I.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: U.value
      }, null)]), a.default && C("div", {
        class: "v-input__control"
      }, [(K = a.default) == null ? void 0 : K.call(a, I.value)]), T && C("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: U.value
      }, null), (re = a.append) == null ? void 0 : re.call(a, I.value)]), O && C("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(qc, {
        active: V,
        messages: H.value
      }, {
        message: a.message
      }), (fe = a.details) == null ? void 0 : fe.call(a, I.value)])]);
    }), {
      reset: w,
      resetValidation: x,
      validate: k,
      isValid: b,
      errorMessages: v
    };
  }
}), Jc = Symbol.for("vuetify:display"), ed = $({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function sr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Te(Jc);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const a = _(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), i = D(() => t ? {
    [`${t}--mobile`]: a.value
  } : {});
  return {
    ...n,
    displayClasses: i,
    mobile: a
  };
}
const td = Symbol.for("vuetify:goto");
function nd() {
  return {
    container: void 0,
    duration: 300,
    layout: !1,
    offset: 0,
    easing: "easeInOutCubic",
    patterns: {
      linear: (e) => e,
      easeInQuad: (e) => e ** 2,
      easeOutQuad: (e) => e * (2 - e),
      easeInOutQuad: (e) => e < 0.5 ? 2 * e ** 2 : -1 + (4 - 2 * e) * e,
      easeInCubic: (e) => e ** 3,
      easeOutCubic: (e) => --e ** 3 + 1,
      easeInOutCubic: (e) => e < 0.5 ? 4 * e ** 3 : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1,
      easeInQuart: (e) => e ** 4,
      easeOutQuart: (e) => 1 - --e ** 4,
      easeInOutQuart: (e) => e < 0.5 ? 8 * e ** 4 : 1 - 8 * --e ** 4,
      easeInQuint: (e) => e ** 5,
      easeOutQuint: (e) => 1 + --e ** 5,
      easeInOutQuint: (e) => e < 0.5 ? 16 * e ** 5 : 1 + 16 * --e ** 5
    }
  };
}
function ad(e) {
  return ur(e) ?? (document.scrollingElement || document.body);
}
function ur(e) {
  return typeof e == "string" ? document.querySelector(e) : jl(e);
}
function Ga(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = ur(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function Qr(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", r = It((a == null ? void 0 : a.options) ?? nd(), t), l = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : ur(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : ad(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = Ga(o, n, l);
  else if (c = Ga(o, n, l) - Ga(s, n, l), r.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += r.offset, c = rd(s, c, !!l, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(g) {
    const h = (g - f) / r.duration, b = Math.floor(d + (c - d) * u(Ue(h, 0, 1)));
    if (s[i] = b, h >= 1 && Math.abs(b - s[i]) < 10)
      return v(c);
    if (h > 2)
      return $t("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function id() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Te(td), {
    isRtl: n
  } = lt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: D(() => t.rtl.value || n.value)
  };
  async function i(r, l) {
    return Qr(r, It(e, l), !1, a);
  }
  return i.horizontal = async (r, l) => Qr(r, It(e, l), !0, a), i;
}
function rd(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - l), u = 0) : (s = 0, u = i - l) : (s = 0, u = r + -o), Ue(t, s, u);
}
function ld(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const r = An(i, n), l = Ho(i, a, n), o = An(i, t), s = $o(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function od(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = An(a, n), r = $o(a, t), l = An(a, t);
  return r - i / 2 + l / 2;
}
function Jr(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function sd(e, t) {
  const n = e ? "clientWidth" : "clientHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Ho(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: i,
    scrollWidth: r
  } = n;
  return e ? t ? r - i + a : a : n.scrollTop;
}
function An(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function $o(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const ud = Symbol.for("vuetify:v-slide-group"), Uo = $({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: ud
  },
  nextIcon: {
    type: Se,
    default: "$next"
  },
  prevIcon: {
    type: Se,
    default: "$prev"
  },
  showArrows: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || ["always", "desktop", "mobile"].includes(e)
  },
  ...ce(),
  ...ed({
    mobile: null
  }),
  ...$e(),
  ...Qi({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), el = J()({
  name: "VSlideGroup",
  props: Uo(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isRtl: a
    } = lt(), {
      displayClasses: i,
      mobile: r
    } = sr(e), l = Ji(e, e.symbol), o = oe(!1), s = oe(0), u = oe(0), c = oe(0), d = _(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = mn(), {
      resizeRef: m,
      contentRect: g
    } = mn(), y = id(), h = _(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = _(() => l.selected.value.length ? l.items.value.findIndex((P) => P.id === l.selected.value[0]) : -1), p = _(() => l.selected.value.length ? l.items.value.findIndex((P) => P.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Ne) {
      let P = -1;
      le(() => [l.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(P), P = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (b.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            x(L, e.centerActive);
          }
        });
      });
    }
    const w = oe(!1);
    function x(P, L) {
      let R = 0;
      L ? R = od({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: P
      }) : R = ld({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: P
      }), k(R);
    }
    function k(P) {
      if (!Ne || !f.el) return;
      const L = An(d.value, f.el), R = Ho(d.value, a.value, f.el);
      if (!(Jr(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(P - R) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: X,
            offsetWidth: W
          } = f.el;
          P = X - W - P;
        }
        d.value ? y.horizontal(P, h.value) : y(P, h.value);
      }
    }
    function A(P) {
      const {
        scrollTop: L,
        scrollLeft: R
      } = P.target;
      s.value = d.value ? R : L;
    }
    function I(P) {
      if (w.value = !0, !(!o.value || !m.el)) {
        for (const L of P.composedPath())
          for (const R of m.el.children)
            if (R === L) {
              x(R);
              return;
            }
      }
    }
    function N(P) {
      w.value = !1;
    }
    let U = !1;
    function H(P) {
      var L;
      !U && !w.value && !(P.relatedTarget && ((L = m.el) != null && L.contains(P.relatedTarget))) && O(), U = !1;
    }
    function S() {
      U = !0;
    }
    function T(P) {
      if (!m.el) return;
      function L(R) {
        P.preventDefault(), O(R);
      }
      d.value ? P.key === "ArrowRight" ? L(a.value ? "prev" : "next") : P.key === "ArrowLeft" && L(a.value ? "next" : "prev") : P.key === "ArrowDown" ? L("next") : P.key === "ArrowUp" && L("prev"), P.key === "Home" ? L("first") : P.key === "End" && L("last");
    }
    function V(P, L) {
      if (!P) return;
      let R = P;
      do
        R = R == null ? void 0 : R[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while (R != null && R.hasAttribute("disabled"));
      return R;
    }
    function O(P) {
      if (!m.el) return;
      let L;
      if (!P)
        L = la(m.el)[0];
      else if (P === "next") {
        if (L = V(m.el.querySelector(":focus"), P), !L) return O("first");
      } else if (P === "prev") {
        if (L = V(m.el.querySelector(":focus"), P), !L) return O("last");
      } else P === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = V(L, "next"))) : P === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = V(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function F(P) {
      const L = d.value && a.value ? -1 : 1, R = (P === "prev" ? -L : L) * u.value;
      let Y = s.value + R;
      if (d.value && a.value && f.el) {
        const {
          scrollWidth: X,
          offsetWidth: W
        } = f.el;
        Y += X - W;
      }
      k(Y);
    }
    const K = _(() => ({
      next: l.next,
      prev: l.prev,
      select: l.select,
      isSelected: l.isSelected
    })), re = _(() => {
      switch (e.showArrows) {
        // Always show arrows on desktop & mobile
        case "always":
          return !0;
        // Always show arrows on desktop
        case "desktop":
          return !r.value;
        // Show arrows on mobile when overflowing.
        // This matches the default 2.2 behavior
        case !0:
          return o.value || Math.abs(s.value) > 0;
        // Always show on mobile
        case "mobile":
          return r.value || o.value || Math.abs(s.value) > 0;
        // https://material.io/components/tabs#scrollable-tabs
        // Always show arrows when
        // overflowed on desktop
        default:
          return !r.value && (o.value || Math.abs(s.value) > 0);
      }
    }), fe = _(() => Math.abs(s.value) > 1), B = _(() => {
      if (!f.value) return !1;
      const P = Jr(d.value, f.el), L = sd(d.value, f.el);
      return P - L - Math.abs(s.value) > 1;
    });
    return ae(() => E(e.tag, {
      class: G(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": re.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: w.value || l.selected.value.length ? -1 : 0,
      onFocus: H
    }, {
      default: () => {
        var P, L, R;
        return [re.value && C("div", {
          key: "prev",
          class: G(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !fe.value
          }]),
          onMousedown: S,
          onClick: () => fe.value && F("prev")
        }, [((P = n.prev) == null ? void 0 : P.call(n, K.value)) ?? E(jr, null, {
          default: () => [E(ke, {
            icon: a.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), C("div", {
          key: "container",
          ref: f,
          class: "v-slide-group__container",
          onScroll: A
        }, [C("div", {
          ref: m,
          class: "v-slide-group__content",
          onFocusin: I,
          onFocusout: N,
          onKeydown: T
        }, [(L = n.default) == null ? void 0 : L.call(n, K.value)])]), re.value && C("div", {
          key: "next",
          class: G(["v-slide-group__next", {
            "v-slide-group__next--disabled": !B.value
          }]),
          onMousedown: S,
          onClick: () => B.value && F("next")
        }, [((R = n.next) == null ? void 0 : R.call(n, K.value)) ?? E(jr, null, {
          default: () => [E(ke, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: F,
      scrollOffset: s,
      focus: O,
      hasPrev: fe,
      hasNext: B
    };
  }
}), Go = Symbol.for("vuetify:v-chip-group"), cd = $({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...Uo(),
  ...ce(),
  ...Qi({
    selectedClass: "v-chip--selected"
  }),
  ...$e(),
  ...Me(),
  ...qt({
    variant: "tonal"
  })
}, "VChipGroup");
J()({
  name: "VChipGroup",
  props: cd(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      isSelected: i,
      select: r,
      next: l,
      prev: o,
      selected: s
    } = Ji(e, Go);
    return on({
      VChip: {
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        disabled: D(() => e.disabled),
        filter: D(() => e.filter),
        variant: D(() => e.variant)
      }
    }), ae(() => {
      const u = el.filterProps(e);
      return E(el, ee(u, {
        class: ["v-chip-group", {
          "v-chip-group--column": e.column
        }, a.value, e.class],
        style: e.style
      }), {
        default: () => {
          var c;
          return [(c = n.default) == null ? void 0 : c.call(n, {
            isSelected: i,
            select: r,
            next: l,
            prev: o,
            selected: s.value
          })];
        }
      });
    }), {};
  }
});
const dd = $({
  activeClass: String,
  appendAvatar: String,
  appendIcon: Se,
  baseColor: String,
  closable: Boolean,
  closeIcon: {
    type: Se,
    default: "$delete"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  draggable: Boolean,
  filter: Boolean,
  filterIcon: {
    type: Se,
    default: "$complete"
  },
  label: Boolean,
  link: {
    type: Boolean,
    default: void 0
  },
  pill: Boolean,
  prependAvatar: String,
  prependIcon: Se,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  text: {
    type: [String, Number, Boolean],
    default: void 0
  },
  modelValue: {
    type: Boolean,
    default: !0
  },
  onClick: Xe(),
  onClickOnce: Xe(),
  ...zt(),
  ...ce(),
  ...Et(),
  ...Nt(),
  ...wo(),
  ...ot(),
  ...Ta(),
  ...Hn(),
  ...$e({
    tag: "span"
  }),
  ...Me(),
  ...qt({
    variant: "tonal"
  })
}, "VChip"), fd = J()({
  name: "VChip",
  directives: {
    vRipple: at
  },
  props: dd(),
  emits: {
    "click:close": (e) => !0,
    "update:modelValue": (e) => !0,
    "group:selected": (e) => !0,
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: a,
      slots: i
    } = t;
    const {
      t: r
    } = Rn(), {
      borderClasses: l
    } = Wt(e), {
      densityClasses: o
    } = Dt(e), {
      elevationClasses: s
    } = Rt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c
    } = $n(e), {
      themeClasses: d
    } = We(e), f = Ee(e, "modelValue"), v = So(e, Go, !1), m = Aa(e, n), g = D(() => e.link !== !1 && m.isLink.value), y = _(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = D(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(A) {
        A.preventDefault(), A.stopPropagation(), f.value = !1, a("click:close", A);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: w
    } = Fn(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function x(A) {
      var I;
      a("click", A), y.value && ((I = m.navigate) == null || I.call(m, A), v == null || v.toggle());
    }
    function k(A) {
      (A.key === "Enter" || A.key === " ") && (A.preventDefault(), x(A));
    }
    return () => {
      var V;
      const A = m.isLink.value ? "a" : e.tag, I = !!(e.appendIcon || e.appendAvatar), N = !!(I || i.append), U = !!(i.close || e.closable), H = !!(i.filter || e.filter) && v, S = !!(e.prependIcon || e.prependAvatar), T = !!(S || i.prepend);
      return f.value && je(E(A, ee({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": H,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((V = m.isActive) == null ? void 0 : V.value)
        }, d.value, l.value, b.value, o.value, s.value, u.value, c.value, w.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: x,
        onKeydown: y.value && !g.value && k
      }, m.linkProps), {
        default: () => {
          var O;
          return [Mn(y.value, "v-chip"), H && E(mo, {
            key: "filter"
          }, {
            default: () => [je(C("div", {
              class: "v-chip__filter"
            }, [i.filter ? E(He, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, i.filter) : E(ke, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[ln, v.isSelected.value]])]
          }), T && C("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? E(He, {
            key: "prepend-defaults",
            disabled: !S,
            defaults: {
              VAvatar: {
                image: e.prependAvatar,
                start: !0
              },
              VIcon: {
                icon: e.prependIcon,
                start: !0
              }
            }
          }, i.prepend) : C(be, null, [e.prependIcon && E(ke, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && E(rn, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), C("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((O = i.default) == null ? void 0 : O.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? de(e.text)]), N && C("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? E(He, {
            key: "append-defaults",
            disabled: !I,
            defaults: {
              VAvatar: {
                end: !0,
                image: e.appendAvatar
              },
              VIcon: {
                end: !0,
                icon: e.appendIcon
              }
            }
          }, i.append) : C(be, null, [e.appendIcon && E(ke, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(rn, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), U && C("button", ee({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [i.close ? E(He, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, i.close) : E(ke, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[at, y.value && e.ripple, null]]);
    };
  }
}), vi = Symbol.for("vuetify:list");
function jo() {
  const e = Te(vi, {
    hasPrepend: oe(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: oe(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return tt(vi, t), e;
}
function zo() {
  return Te(vi, null);
}
const cr = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: a,
        value: i,
        activated: r
      } = n;
      return a = Oe(a), e && !i && r.size === 1 && r.has(a) || (i ? r.add(a) : r.delete(a)), r;
    },
    in: (n, a, i) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const l of Je(n))
          r = t.activate({
            id: l,
            value: !0,
            activated: new Set(r),
            children: a,
            parents: i
          });
      return r;
    },
    out: (n) => Array.from(n)
  };
  return t;
}, Wo = (e) => {
  const t = cr(e);
  return {
    activate: (a) => {
      let {
        activated: i,
        id: r,
        ...l
      } = a;
      r = Oe(r);
      const o = i.has(r) ? /* @__PURE__ */ new Set([r]) : /* @__PURE__ */ new Set();
      return t.activate({
        ...l,
        id: r,
        activated: o
      });
    },
    in: (a, i, r) => {
      let l = /* @__PURE__ */ new Set();
      if (a != null) {
        const o = Je(a);
        o.length && (l = t.in(o.slice(0, 1), i, r));
      }
      return l;
    },
    out: (a, i, r) => t.out(a, i, r)
  };
}, vd = (e) => {
  const t = cr(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: r,
        children: l,
        ...o
      } = a;
      return i = Oe(i), l.has(i) ? r : t.activate({
        id: i,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, hd = (e) => {
  const t = Wo(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: r,
        children: l,
        ...o
      } = a;
      return i = Oe(i), l.has(i) ? r : t.activate({
        id: i,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, md = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (n) {
      const r = /* @__PURE__ */ new Set();
      r.add(t);
      let l = i.get(t);
      for (; l != null; )
        r.add(l), l = i.get(l);
      return r;
    } else
      return a.delete(t), a;
  },
  select: () => null
}, qo = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (n) {
      let r = i.get(t);
      for (a.add(t); r != null && r !== t; )
        a.add(r), r = i.get(r);
      return a;
    } else
      a.delete(t);
    return a;
  },
  select: () => null
}, gd = {
  open: qo.open,
  select: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (!n) return a;
    const r = [];
    let l = i.get(t);
    for (; l != null; )
      r.push(l), l = i.get(l);
    return new Set(r);
  }
}, dr = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: r
      } = n;
      if (a = Oe(a), e && !i) {
        const l = Array.from(r.entries()).reduce((o, s) => {
          let [u, c] = s;
          return c === "on" && o.push(u), o;
        }, []);
        if (l.length === 1 && l[0] === a) return r;
      }
      return r.set(a, i ? "on" : "off"), r;
    },
    in: (n, a, i) => {
      const r = /* @__PURE__ */ new Map();
      for (const l of n || [])
        t.select({
          id: l,
          value: !0,
          selected: r,
          children: a,
          parents: i
        });
      return r;
    },
    out: (n) => {
      const a = [];
      for (const [i, r] of n.entries())
        r === "on" && a.push(i);
      return a;
    }
  };
  return t;
}, Xo = (e) => {
  const t = dr(e);
  return {
    select: (a) => {
      let {
        selected: i,
        id: r,
        ...l
      } = a;
      r = Oe(r);
      const o = i.has(r) ? /* @__PURE__ */ new Map([[r, i.get(r)]]) : /* @__PURE__ */ new Map();
      return t.select({
        ...l,
        id: r,
        selected: o
      });
    },
    in: (a, i, r) => a != null && a.length ? t.in(a.slice(0, 1), i, r) : /* @__PURE__ */ new Map(),
    out: (a, i, r) => t.out(a, i, r)
  };
}, yd = (e) => {
  const t = dr(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: r,
        children: l,
        ...o
      } = a;
      return i = Oe(i), l.has(i) ? r : t.select({
        id: i,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, bd = (e) => {
  const t = Xo(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: r,
        children: l,
        ...o
      } = a;
      return i = Oe(i), l.has(i) ? r : t.select({
        id: i,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, Yo = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: r,
        children: l,
        parents: o
      } = n;
      a = Oe(a);
      const s = new Map(r), u = [a];
      for (; u.length; ) {
        const d = u.shift();
        r.set(Oe(d), i ? "on" : "off"), l.has(d) && u.push(...l.get(d));
      }
      let c = Oe(o.get(a));
      for (; c; ) {
        const d = l.get(c), f = d.every((m) => r.get(Oe(m)) === "on"), v = d.every((m) => !r.has(Oe(m)) || r.get(Oe(m)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Oe(o.get(c));
      }
      return e && !i && Array.from(r.entries()).reduce((f, v) => {
        let [m, g] = v;
        return g === "on" && f.push(m), f;
      }, []).length === 0 ? s : r;
    },
    in: (n, a, i) => {
      let r = /* @__PURE__ */ new Map();
      for (const l of n || [])
        r = t.select({
          id: l,
          value: !0,
          selected: r,
          children: a,
          parents: i
        });
      return r;
    },
    out: (n, a) => {
      const i = [];
      for (const [r, l] of n.entries())
        l === "on" && !a.has(r) && i.push(r);
      return i;
    }
  };
  return t;
}, pd = (e) => {
  const t = Yo(e);
  return {
    select: t.select,
    in: t.in,
    out: (a, i, r) => {
      const l = [];
      for (const [o, s] of a.entries())
        if (s === "on") {
          if (r.has(o)) {
            const u = r.get(o);
            if (a.get(u) === "on") continue;
          }
          l.push(o);
        }
      return l;
    }
  };
}, Tn = Symbol.for("vuetify:nested"), Ko = {
  id: oe(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: q(/* @__PURE__ */ new Map()),
    children: q(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: q(!1),
    selectable: q(!1),
    opened: q(/* @__PURE__ */ new Set()),
    activated: q(/* @__PURE__ */ new Set()),
    selected: q(/* @__PURE__ */ new Map()),
    selectedValues: q([]),
    getPath: () => []
  }
}, wd = $({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), Sd = (e) => {
  let t = !1;
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Ee(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = _(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return vd(e.mandatory);
      case "single-leaf":
        return hd(e.mandatory);
      case "independent":
        return cr(e.mandatory);
      case "single-independent":
      default:
        return Wo(e.mandatory);
    }
  }), l = _(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return bd(e.mandatory);
      case "leaf":
        return yd(e.mandatory);
      case "independent":
        return dr(e.mandatory);
      case "single-independent":
        return Xo(e.mandatory);
      case "trunk":
        return pd(e.mandatory);
      case "classic":
      default:
        return Yo(e.mandatory);
    }
  }), o = _(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return gd;
      case "single":
        return md;
      case "multiple":
      default:
        return qo;
    }
  }), s = Ee(e, "activated", e.activated, (m) => r.value.in(m, n.value, a.value), (m) => r.value.out(m, n.value, a.value)), u = Ee(e, "selected", e.selected, (m) => l.value.in(m, n.value, a.value), (m) => l.value.out(m, n.value, a.value));
  rt(() => {
    t = !0;
  });
  function c(m) {
    const g = [];
    let y = m;
    for (; y != null; )
      g.unshift(y), y = a.value.get(y);
    return g;
  }
  const d = De("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: oe(),
    root: {
      opened: i,
      activatable: D(() => e.activatable),
      selectable: D(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: _(() => {
        const m = [];
        for (const [g, y] of u.value.entries())
          y === "on" && m.push(g);
        return m;
      }),
      register: (m, g, y) => {
        if (f.has(m)) {
          const h = c(m).map(String).join(" -> "), b = c(g).concat(m).map(String).join(" -> ");
          no(`Multiple nodes with the same ID
	${h}
	${b}`);
          return;
        } else
          f.add(m);
        g && m !== g && a.value.set(m, g), y && n.value.set(m, []), g != null && n.value.set(g, [...n.value.get(g) || [], m]);
      },
      unregister: (m) => {
        if (t) return;
        f.delete(m), n.value.delete(m);
        const g = a.value.get(m);
        if (g) {
          const y = n.value.get(g) ?? [];
          n.value.set(g, y.filter((h) => h !== m));
        }
        a.value.delete(m);
      },
      open: (m, g, y) => {
        d.emit("click:open", {
          id: m,
          value: g,
          path: c(m),
          event: y
        });
        const h = o.value.open({
          id: m,
          value: g,
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (i.value = h);
      },
      openOnSelect: (m, g, y) => {
        const h = o.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (i.value = h);
      },
      select: (m, g, y) => {
        d.emit("click:select", {
          id: m,
          value: g,
          path: c(m),
          event: y
        });
        const h = l.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (u.value = h), v.root.openOnSelect(m, g, y);
      },
      activate: (m, g, y) => {
        if (!e.activatable)
          return v.root.select(m, !0, y);
        d.emit("click:activate", {
          id: m,
          value: g,
          path: c(m),
          event: y
        });
        const h = r.value.activate({
          id: m,
          value: g,
          activated: new Set(s.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        if (h.size !== s.value.size)
          s.value = h;
        else {
          for (const b of h)
            if (!s.value.has(b)) {
              s.value = h;
              return;
            }
          for (const b of s.value)
            if (!h.has(b)) {
              s.value = h;
              return;
            }
        }
      },
      children: n,
      parents: a,
      getPath: c
    }
  };
  return tt(Tn, v), v.root;
}, Zo = (e, t) => {
  const n = Te(Tn, Ko), a = Symbol("nested item"), i = _(() => Lt(e) ?? a), r = {
    ...n,
    id: i,
    open: (l, o) => n.root.open(i.value, l, o),
    openOnSelect: (l, o) => n.root.openOnSelect(i.value, l, o),
    isOpen: _(() => n.root.opened.value.has(i.value)),
    parent: _(() => n.root.parents.value.get(i.value)),
    activate: (l, o) => n.root.activate(i.value, l, o),
    isActivated: _(() => n.root.activated.value.has(Oe(i.value))),
    select: (l, o) => n.root.select(i.value, l, o),
    isSelected: _(() => n.root.selected.value.get(Oe(i.value)) === "on"),
    isIndeterminate: _(() => n.root.selected.value.get(Oe(i.value)) === "indeterminate"),
    isLeaf: _(() => !n.root.children.value.get(i.value)),
    isGroupActivator: n.isGroupActivator
  };
  return pn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), rt(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && tt(Tn, r), r;
}, kd = () => {
  const e = Te(Tn, Ko);
  tt(Tn, {
    ...e,
    isGroupActivator: !0
  });
}, Cd = Ct({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return kd(), () => {
      var a;
      return (a = n.default) == null ? void 0 : a.call(n);
    };
  }
}), _d = $({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: Se,
    default: "$collapse"
  },
  expandIcon: {
    type: Se,
    default: "$expand"
  },
  prependIcon: Se,
  appendIcon: Se,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...ce(),
  ...$e()
}, "VListGroup"), tl = J()({
  name: "VListGroup",
  props: _d(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: a,
      open: i,
      id: r
    } = Zo(() => e.value, !0), l = _(() => `v-list-group--id-${String(r.value)}`), o = zo(), {
      isBooted: s
    } = fc();
    function u(v) {
      var m;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = v.target) == null ? void 0 : m.tagName) && i(!a.value, v);
    }
    const c = _(() => ({
      onClick: u,
      class: "v-list-group__header",
      id: l.value
    })), d = _(() => a.value ? e.collapseIcon : e.expandIcon), f = _(() => ({
      VListItem: {
        active: a.value,
        activeColor: e.activeColor,
        baseColor: e.baseColor,
        color: e.color,
        prependIcon: e.prependIcon || e.subgroup && d.value,
        appendIcon: e.appendIcon || !e.subgroup && d.value,
        title: e.title,
        value: e.value
      }
    }));
    return ae(() => E(e.tag, {
      class: G(["v-list-group", {
        "v-list-group--prepend": o == null ? void 0 : o.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": a.value
      }, e.class]),
      style: te(e.style)
    }, {
      default: () => [n.activator && E(He, {
        defaults: f.value
      }, {
        default: () => [E(Cd, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: a.value
          })]
        })]
      }), E(Bt, {
        transition: {
          component: oc
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [je(C("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": l.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[ln, a.value]])];
        }
      })]
    })), {
      isOpen: a
    };
  }
}), xd = $({
  opacity: [Number, String],
  ...ce(),
  ...$e()
}, "VListItemSubtitle"), Ed = J()({
  name: "VListItemSubtitle",
  props: xd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(e.tag, {
      class: G(["v-list-item-subtitle", e.class]),
      style: te([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Pd = _a("v-list-item-title"), Ad = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: Se,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: Se,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  slim: Boolean,
  subtitle: {
    type: [String, Number, Boolean],
    default: void 0
  },
  title: {
    type: [String, Number, Boolean],
    default: void 0
  },
  value: null,
  onClick: Xe(),
  onClickOnce: Xe(),
  ...zt(),
  ...ce(),
  ...Et(),
  ..._t(),
  ...Nt(),
  ...ot(),
  ...Ta(),
  ...$e(),
  ...Me(),
  ...qt({
    variant: "text"
  })
}, "VListItem"), In = J()({
  name: "VListItem",
  directives: {
    vRipple: at
  },
  props: Ad(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const r = Aa(e, n), l = _(() => e.value === void 0 ? r.href.value : e.value), {
      activate: o,
      isActivated: s,
      select: u,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: m,
      parent: g,
      openOnSelect: y,
      id: h
    } = Zo(l, !1), b = zo(), p = _(() => {
      var Y;
      return e.active !== !1 && (e.active || ((Y = r.isActive) == null ? void 0 : Y.value) || (m.activatable.value ? s.value : d.value));
    }), w = D(() => e.link !== !1 && r.isLink.value), x = _(() => !!b && (m.selectable.value || m.activatable.value || e.value != null)), k = _(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || x.value)), A = D(() => e.rounded || e.nav), I = D(() => e.color ?? e.activeColor), N = D(() => ({
      color: p.value ? I.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var Y;
      return (Y = r.isActive) == null ? void 0 : Y.value;
    }, (Y) => {
      Y && U();
    }), pn(() => {
      var Y;
      (Y = r.isActive) != null && Y.value && U();
    });
    function U() {
      g.value != null && m.open(g.value, !0), y(!0);
    }
    const {
      themeClasses: H
    } = We(e), {
      borderClasses: S
    } = Wt(e), {
      colorClasses: T,
      colorStyles: V,
      variantClasses: O
    } = Fn(N), {
      densityClasses: F
    } = Dt(e), {
      dimensionStyles: K
    } = xt(e), {
      elevationClasses: re
    } = Rt(e), {
      roundedClasses: fe
    } = st(A), B = D(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), P = _(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(Y) {
      var X, W;
      i("click", Y), !["INPUT", "TEXTAREA"].includes((X = Y.target) == null ? void 0 : X.tagName) && k.value && ((W = r.navigate) == null || W.call(r, Y), !v && (m.activatable.value ? o(!s.value, Y) : (m.selectable.value || e.value != null) && u(!d.value, Y)));
    }
    function R(Y) {
      const X = Y.target;
      ["INPUT", "TEXTAREA"].includes(X.tagName) || (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), Y.target.dispatchEvent(new MouseEvent("click", Y)));
    }
    return ae(() => {
      const Y = w.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, j = !!(e.appendAvatar || e.appendIcon), ue = !!(j || a.append), ve = !!(e.prependAvatar || e.prependIcon), Ve = !!(ve || a.prepend);
      return b == null || b.updateHasPrepend(Ve), e.activeColor && Fu("active-color", ["color", "base-color"]), je(E(Y, ee({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ve && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, H.value, S.value, T.value, F.value, re.value, B.value, fe.value, O.value, e.class],
        style: [V.value, K.value, e.style],
        tabindex: k.value ? b ? -2 : 0 : void 0,
        "aria-selected": x.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: k.value && !w.value && R
      }, r.linkProps), {
        default: () => {
          var Ce;
          return [Mn(k.value || p.value, "v-list-item"), Ve && C("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? E(He, {
            key: "prepend-defaults",
            disabled: !ve,
            defaults: {
              VAvatar: {
                density: e.density,
                image: e.prependAvatar
              },
              VIcon: {
                density: e.density,
                icon: e.prependIcon
              },
              VListItemAction: {
                start: !0
              }
            }
          }, {
            default: () => {
              var me;
              return [(me = a.prepend) == null ? void 0 : me.call(a, P.value)];
            }
          }) : C(be, null, [e.prependAvatar && E(rn, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && E(ke, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)]), C("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [X && E(Pd, {
            key: "title"
          }, {
            default: () => {
              var me;
              return [((me = a.title) == null ? void 0 : me.call(a, {
                title: e.title
              })) ?? de(e.title)];
            }
          }), W && E(Ed, {
            key: "subtitle"
          }, {
            default: () => {
              var me;
              return [((me = a.subtitle) == null ? void 0 : me.call(a, {
                subtitle: e.subtitle
              })) ?? de(e.subtitle)];
            }
          }), (Ce = a.default) == null ? void 0 : Ce.call(a, P.value)]), ue && C("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? E(He, {
            key: "append-defaults",
            disabled: !j,
            defaults: {
              VAvatar: {
                density: e.density,
                image: e.appendAvatar
              },
              VIcon: {
                density: e.density,
                icon: e.appendIcon
              },
              VListItemAction: {
                end: !0
              }
            }
          }, {
            default: () => {
              var me;
              return [(me = a.append) == null ? void 0 : me.call(a, P.value)];
            }
          }) : C(be, null, [e.appendIcon && E(ke, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(rn, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[at, k.value && e.ripple]]);
    }), {
      activate: o,
      isActivated: s,
      isGroupActivator: v,
      isSelected: d,
      list: b,
      select: u,
      root: m,
      id: h,
      link: r
    };
  }
}), Td = $({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ce(),
  ...$e()
}, "VListSubheader"), Id = J()({
  name: "VListSubheader",
  props: Td(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: a,
      textColorStyles: i
    } = pt(() => e.color);
    return ae(() => {
      const r = !!(n.default || e.title);
      return E(e.tag, {
        class: G(["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, a.value, e.class]),
        style: te([{
          textColorStyles: i
        }, e.style])
      }, {
        default: () => {
          var l;
          return [r && C("div", {
            class: "v-list-subheader__text"
          }, [((l = n.default) == null ? void 0 : l.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), Vd = $({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ce(),
  ...Me()
}, "VDivider"), Bd = J()({
  name: "VDivider",
  props: Vd(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      textColorClasses: r,
      textColorStyles: l
    } = pt(() => e.color), o = _(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = ne(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = ne(e.thickness)), s;
    });
    return ae(() => {
      const s = C("hr", {
        class: G([{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, i.value, r.value, e.class]),
        style: te([o.value, l.value, {
          "--v-border-opacity": e.opacity
        }, e.style]),
        "aria-orientation": !n.role || n.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${n.role || "separator"}`
      }, null);
      return a.default ? C("div", {
        class: G(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [s, C("div", {
        class: "v-divider__content"
      }, [a.default()]), s]) : s;
    }), {};
  }
}), Od = $({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), Qo = J()({
  name: "VListChildren",
  props: Od(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return jo(), () => {
      var a, i;
      return ((a = n.default) == null ? void 0 : a.call(n)) ?? ((i = e.items) == null ? void 0 : i.map((r) => {
        var f, v;
        let {
          children: l,
          props: o,
          type: s,
          raw: u
        } = r;
        if (s === "divider")
          return ((f = n.divider) == null ? void 0 : f.call(n, {
            props: o
          })) ?? E(Bd, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? E(Id, o, null);
        const c = {
          subtitle: n.subtitle ? (m) => {
            var g;
            return (g = n.subtitle) == null ? void 0 : g.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          prepend: n.prepend ? (m) => {
            var g;
            return (g = n.prepend) == null ? void 0 : g.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          append: n.append ? (m) => {
            var g;
            return (g = n.append) == null ? void 0 : g.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          title: n.title ? (m) => {
            var g;
            return (g = n.title) == null ? void 0 : g.call(n, {
              ...m,
              item: u
            });
          } : void 0
        }, d = tl.filterProps(o);
        return l ? E(tl, ee({
          value: o == null ? void 0 : o.value
        }, d), {
          activator: (m) => {
            let {
              props: g
            } = m;
            const y = {
              ...o,
              ...g,
              value: e.returnObject ? u : o.value
            };
            return n.header ? n.header({
              props: y
            }) : E(In, y, c);
          },
          default: () => E(Qo, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(In, ee(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), Jo = $({
  items: {
    type: Array,
    default: () => []
  },
  itemTitle: {
    type: [String, Array, Function],
    default: "title"
  },
  itemValue: {
    type: [String, Array, Function],
    default: "value"
  },
  itemChildren: {
    type: [Boolean, String, Array, Function],
    default: "children"
  },
  itemProps: {
    type: [Boolean, String, Array, Function],
    default: "props"
  },
  returnObject: Boolean,
  valueComparator: Function
}, "list-items");
function hi(e, t) {
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? jt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), l = {
    title: n,
    value: a,
    ...r
  };
  return {
    title: String(l.title ?? ""),
    value: l.value,
    props: l,
    children: Array.isArray(i) ? es(e, i) : void 0,
    raw: t
  };
}
function es(e, t) {
  const n = Ca(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(hi(n, i));
  return a;
}
function Ld(e) {
  const t = _(() => es(e, e.items)), n = _(() => t.value.some((o) => o.value === null)), a = oe(/* @__PURE__ */ new Map()), i = oe([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (Jl(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function r(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || dt, g = Ca(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        y.push(hi(g, h));
        continue;
      }
      const b = s.get(h);
      if (v || !b) {
        for (const p of v ? u : c)
          if (m(h, p.value)) {
            y.push(p);
            continue e;
          }
        y.push(hi(g, h));
        continue;
      }
      y.push(...b);
    }
    return y;
  }
  function l(o) {
    return e.returnObject ? o.map((s) => {
      let {
        raw: u
      } = s;
      return u;
    }) : o.map((s) => {
      let {
        value: u
      } = s;
      return u;
    });
  }
  return {
    items: t,
    transformIn: r,
    transformOut: l
  };
}
function Nd(e, t) {
  const n = ht(t, e.itemType, "item"), a = Jl(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), r = ht(t, e.itemChildren), l = e.itemProps === !0 ? jt(t, ["children"]) : ht(t, e.itemProps), o = {
    title: a,
    value: i,
    ...l
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && r ? ts(e, r) : void 0,
    raw: t
  };
}
function ts(e, t) {
  const n = [];
  for (const a of t)
    n.push(Nd(e, a));
  return n;
}
function Rd(e) {
  return {
    items: _(() => ts(e, e.items))
  };
}
const Dd = $({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: Se,
  collapseIcon: Se,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": Xe(),
  "onClick:select": Xe(),
  "onUpdate:opened": Xe(),
  ...wd({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...zt(),
  ...ce(),
  ...Et(),
  ..._t(),
  ...Nt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...Jo(),
  ...ot(),
  ...$e(),
  ...Me(),
  ...qt({
    variant: "text"
  })
}, "VList"), ns = J()({
  name: "VList",
  props: Dd(),
  emits: {
    "update:selected": (e) => !0,
    "update:activated": (e) => !0,
    "update:opened": (e) => !0,
    "click:open": (e) => !0,
    "click:activate": (e) => !0,
    "click:select": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      items: a
    } = Rd(e), {
      themeClasses: i
    } = We(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: l
    } = et(() => e.bgColor), {
      borderClasses: o
    } = Wt(e), {
      densityClasses: s
    } = Dt(e), {
      dimensionStyles: u
    } = xt(e), {
      elevationClasses: c
    } = Rt(e), {
      roundedClasses: d
    } = st(e), {
      children: f,
      open: v,
      parents: m,
      select: g,
      getPath: y
    } = Sd(e), h = D(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = D(() => e.activeColor), p = D(() => e.baseColor), w = D(() => e.color);
    jo(), on({
      VListGroup: {
        activeColor: b,
        baseColor: p,
        color: w,
        expandIcon: D(() => e.expandIcon),
        collapseIcon: D(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: D(() => e.activeClass),
        activeColor: b,
        baseColor: p,
        color: w,
        density: D(() => e.density),
        disabled: D(() => e.disabled),
        lines: D(() => e.lines),
        nav: D(() => e.nav),
        slim: D(() => e.slim),
        variant: D(() => e.variant)
      }
    });
    const x = oe(!1), k = q();
    function A(T) {
      x.value = !0;
    }
    function I(T) {
      x.value = !1;
    }
    function N(T) {
      var V;
      !x.value && !(T.relatedTarget && ((V = k.value) != null && V.contains(T.relatedTarget))) && S();
    }
    function U(T) {
      const V = T.target;
      if (!(!k.value || ["INPUT", "TEXTAREA"].includes(V.tagName))) {
        if (T.key === "ArrowDown")
          S("next");
        else if (T.key === "ArrowUp")
          S("prev");
        else if (T.key === "Home")
          S("first");
        else if (T.key === "End")
          S("last");
        else
          return;
        T.preventDefault();
      }
    }
    function H(T) {
      x.value = !0;
    }
    function S(T) {
      if (k.value)
        return _n(k.value, T);
    }
    return ae(() => E(e.tag, {
      ref: k,
      class: G(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, i.value, r.value, o.value, s.value, c.value, h.value, d.value, e.class]),
      style: te([l.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: A,
      onFocusout: I,
      onFocus: N,
      onKeydown: U,
      onMousedown: H
    }, {
      default: () => [E(Qo, {
        items: a.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: g,
      focus: S,
      children: f,
      parents: m,
      getPath: y
    };
  }
});
function ja(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function Md(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function nl(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: a
    } = e, i = a === "left" ? 0 : a === "center" ? t.width / 2 : a === "right" ? t.width : a, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return ja({
      x: i,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, r = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return ja({
      x: i,
      y: r
    }, t);
  }
  return ja({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const as = {
  static: $d,
  // specific viewport position, usually centered
  connected: Gd
  // connected to a certain element
}, Fd = $({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in as
  },
  location: {
    type: String,
    default: "bottom"
  },
  origin: {
    type: String,
    default: "auto"
  },
  offset: [Number, String, Array]
}, "VOverlay-location-strategies");
function Hd(e, t) {
  const n = q({}), a = q();
  Ne && an(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    le(() => e.locationStrategy, o), Ke(() => {
      window.removeEventListener("resize", i), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", l), a.value = void 0;
    }), window.addEventListener("resize", i, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", l, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = as[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
  });
  function i(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  function r(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  function l(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  return {
    contentStyles: n,
    updateLocation: a
  };
}
function $d() {
}
function Ud(e, t) {
  const n = qi(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Gd(e, t, n) {
  (Array.isArray(e.target.value) || nc(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: i,
    preferredOrigin: r
  } = Wi(() => {
    const h = oi(t.location, e.isRtl.value), b = t.origin === "overlap" ? h : t.origin === "auto" ? Fa(h) : oi(t.origin, e.isRtl.value);
    return h.side === b.side && h.align === Ha(b).align ? {
      preferredAnchor: Ar(h),
      preferredOrigin: Ar(b)
    } : {
      preferredAnchor: h,
      preferredOrigin: b
    };
  }), [l, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((h) => _(() => {
    const b = parseFloat(t[h]);
    return isNaN(b) ? 1 / 0 : b;
  })), c = _(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const h = t.offset.split(" ").map(parseFloat);
      return h.length < 2 && h.push(0), h;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const v = new Cu(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((b) => {
      b !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const b = v.values();
      if (dt(b.at(-1), b.at(-3)))
        return;
    }
    const h = y();
    h && v.push(h.flipped);
  });
  le([e.target, e.contentEl], (h, b) => {
    let [p, w] = h, [x, k] = b;
    x && !Array.isArray(x) && m.unobserve(x), p && !Array.isArray(p) && m.observe(p), k && m.unobserve(k), w && m.observe(w);
  }, {
    immediate: !0
  }), Ke(() => {
    m.disconnect();
  });
  let g = new yt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function y() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = to(e.target.value));
    const h = Ud(e.contentEl.value, e.isRtl.value), b = da(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = b.reduce((T, V) => {
      const O = Tu(V);
      return T ? new yt({
        x: Math.max(T.left, O.left),
        y: Math.max(T.top, O.top),
        width: Math.min(T.right, O.right) - Math.max(T.left, O.left),
        height: Math.min(T.bottom, O.bottom) - Math.max(T.top, O.top)
      }) : O;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let x = {
      anchor: i.value,
      origin: r.value
    };
    function k(T) {
      const V = new yt(h), O = nl(T.anchor, g), F = nl(T.origin, V);
      let {
        x: K,
        y: re
      } = Md(O, F);
      switch (T.anchor.side) {
        case "top":
          re -= c.value[0];
          break;
        case "bottom":
          re += c.value[0];
          break;
        case "left":
          K -= c.value[0];
          break;
        case "right":
          K += c.value[0];
          break;
      }
      switch (T.anchor.align) {
        case "top":
          re -= c.value[1];
          break;
        case "bottom":
          re += c.value[1];
          break;
        case "left":
          K -= c.value[1];
          break;
        case "right":
          K += c.value[1];
          break;
      }
      return V.x += K, V.y += re, V.width = Math.min(V.width, s.value), V.height = Math.min(V.height, u.value), {
        overflows: Ir(V, w),
        x: K,
        y: re
      };
    }
    let A = 0, I = 0;
    const N = {
      x: 0,
      y: 0
    }, U = {
      x: !1,
      y: !1
    };
    let H = -1;
    for (; ; ) {
      if (H++ > 10) {
        no("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: T,
        y: V,
        overflows: O
      } = k(x);
      A += T, I += V, h.x += T, h.y += V;
      {
        const F = Tr(x.anchor), K = O.x.before || O.x.after, re = O.y.before || O.y.after;
        let fe = !1;
        if (["x", "y"].forEach((B) => {
          if (B === "x" && K && !U.x || B === "y" && re && !U.y) {
            const P = {
              anchor: {
                ...x.anchor
              },
              origin: {
                ...x.origin
              }
            }, L = B === "x" ? F === "y" ? Ha : Fa : F === "y" ? Fa : Ha;
            P.anchor = L(P.anchor), P.origin = L(P.origin);
            const {
              overflows: R
            } = k(P);
            (R[B].before <= O[B].before && R[B].after <= O[B].after || R[B].before + R[B].after < (O[B].before + O[B].after) / 2) && (x = P, fe = U[B] = !0);
          }
        }), fe) continue;
      }
      O.x.before && (A += O.x.before, h.x += O.x.before), O.x.after && (A -= O.x.after, h.x -= O.x.after), O.y.before && (I += O.y.before, h.y += O.y.before), O.y.after && (I -= O.y.after, h.y -= O.y.after);
      {
        const F = Ir(h, w);
        N.x = w.width - F.x.before - F.x.after, N.y = w.height - F.y.before - F.y.after, A += F.x.before, h.x += F.x.before, I += F.y.before, h.y += F.y.before;
      }
      break;
    }
    const S = Tr(x.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${x.anchor.side} ${x.anchor.align}`,
      transformOrigin: `${x.origin.side} ${x.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ne(za(I)),
      left: e.isRtl.value ? void 0 : ne(za(A)),
      right: e.isRtl.value ? ne(za(-A)) : void 0,
      minWidth: ne(S === "y" ? Math.min(l.value, g.width) : l.value),
      maxWidth: ne(al(Ue(N.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ne(al(Ue(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: h,
      flipped: U
    };
  }
  return le(() => [i.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => y()), Le(() => {
    const h = y();
    if (!h) return;
    const {
      available: b,
      contentBox: p
    } = h;
    p.height > b.y && requestAnimationFrame(() => {
      y(), requestAnimationFrame(() => {
        y();
      });
    });
  }), {
    updateLocation: y
  };
}
function za(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function al(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let mi = !0;
const ha = [];
function jd(e) {
  !mi || ha.length ? (ha.push(e), gi()) : (mi = !1, e(), gi());
}
let il = -1;
function gi() {
  cancelAnimationFrame(il), il = requestAnimationFrame(() => {
    const e = ha.shift();
    e && e(), ha.length ? gi() : mi = !0;
  });
}
const Jn = {
  none: null,
  close: qd,
  block: Xd,
  reposition: Yd
}, zd = $({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Jn
  }
}, "VOverlay-scroll-strategies");
function Wd(e, t) {
  if (!Ne) return;
  let n;
  vt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = $i(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = Jn[e.scrollStrategy]) == null || a.call(Jn, t, e, n);
    }));
  }), Ke(() => {
    n == null || n.stop();
  });
}
function qd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  is(e.targetEl.value ?? e.contentEl.value, t);
}
function Xd(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...da(e.targetEl.value, t.contained ? n : void 0), ...da(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Ki(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ne(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ne(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ne(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ke(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Yd(e, t, n) {
  let a = !1, i = -1, r = -1;
  function l(o) {
    jd(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      is(e.targetEl.value ?? e.contentEl.value, (o) => {
        a ? (cancelAnimationFrame(i), i = requestAnimationFrame(() => {
          i = requestAnimationFrame(() => {
            l(o);
          });
        })) : l(o);
      });
    });
  }), Ke(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(i);
  });
}
function is(e, t) {
  const n = [document, ...da(e)];
  n.forEach((a) => {
    a.addEventListener("scroll", t, {
      passive: !0
    });
  }), Ke(() => {
    n.forEach((a) => {
      a.removeEventListener("scroll", t);
    });
  });
}
const yi = Symbol.for("vuetify:v-menu"), Kd = $({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Zd(e, t) {
  let n = () => {
  };
  function a(l) {
    n == null || n();
    const o = Number(l ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = xu(o, () => {
        t == null || t(l), s(l);
      });
    });
  }
  function i() {
    return a(!0);
  }
  function r() {
    return a(!1);
  }
  return {
    clearDelay: n,
    runOpenDelay: i,
    runCloseDelay: r
  };
}
const Qd = $({
  target: [String, Object],
  activator: [String, Object],
  activatorProps: {
    type: Object,
    default: () => ({})
  },
  openOnClick: {
    type: Boolean,
    default: void 0
  },
  openOnHover: Boolean,
  openOnFocus: {
    type: Boolean,
    default: void 0
  },
  closeOnContentClick: Boolean,
  ...Kd()
}, "VOverlay-activator");
function Jd(e, t) {
  let {
    isActive: n,
    isTop: a,
    contentEl: i
  } = t;
  const r = De("useActivator"), l = q();
  let o = !1, s = !1, u = !0;
  const c = _(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = _(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Zd(e, (I) => {
    I === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== I && (u = !0), n.value = I);
  }), m = q(), g = {
    onClick: (I) => {
      I.stopPropagation(), l.value = I.currentTarget || I.target, n.value || (m.value = [I.clientX, I.clientY]), n.value = !n.value;
    },
    onMouseenter: (I) => {
      var N;
      (N = I.sourceCapabilities) != null && N.firesTouchEvents || (o = !0, l.value = I.currentTarget || I.target, f());
    },
    onMouseleave: (I) => {
      o = !1, v();
    },
    onFocus: (I) => {
      oa(I.target, ":focus-visible") !== !1 && (s = !0, I.stopPropagation(), l.value = I.currentTarget || I.target, f());
    },
    onBlur: (I) => {
      s = !1, I.stopPropagation(), v();
    }
  }, y = _(() => {
    const I = {};
    return d.value && (I.onClick = g.onClick), e.openOnHover && (I.onMouseenter = g.onMouseenter, I.onMouseleave = g.onMouseleave), c.value && (I.onFocus = g.onFocus, I.onBlur = g.onBlur), I;
  }), h = _(() => {
    const I = {};
    if (e.openOnHover && (I.onMouseenter = () => {
      o = !0, f();
    }, I.onMouseleave = () => {
      o = !1, v();
    }), c.value && (I.onFocusin = () => {
      s = !0, f();
    }, I.onFocusout = () => {
      s = !1, v();
    }), e.closeOnContentClick) {
      const N = Te(yi, null);
      I.onClick = () => {
        n.value = !1, N == null || N.closeParents();
      };
    }
    return I;
  }), b = _(() => {
    const I = {};
    return e.openOnHover && (I.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, I.onMouseleave = () => {
      o = !1, v();
    }), I;
  });
  le(a, (I) => {
    var N;
    I && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((N = i.value) != null && N.contains(document.activeElement)) && (n.value = !1);
  }), le(n, (I) => {
    I || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = sa();
  vt(() => {
    p.value && Le(() => {
      l.value = p.el;
    });
  });
  const w = sa(), x = _(() => e.target === "cursor" && m.value ? m.value : w.value ? w.el : rs(e.target, r) || l.value), k = _(() => Array.isArray(x.value) ? void 0 : x.value);
  let A;
  return le(() => !!e.activator, (I) => {
    I && Ne ? (A = $i(), A.run(() => {
      ef(e, r, {
        activatorEl: l,
        activatorEvents: y
      });
    })) : A && A.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ke(() => {
    A == null || A.stop();
  }), {
    activatorEl: l,
    activatorRef: p,
    target: x,
    targetEl: k,
    targetRef: w,
    activatorEvents: y,
    contentEvents: h,
    scrimEvents: b
  };
}
function ef(e, t, n) {
  let {
    activatorEl: a,
    activatorEvents: i
  } = n;
  le(() => e.activator, (s, u) => {
    if (u && s !== u) {
      const c = o(u);
      c && l(c);
    }
    s && Le(() => r());
  }, {
    immediate: !0
  }), le(() => e.activatorProps, () => {
    r();
  }), Ke(() => {
    l();
  });
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Iu(s, ee(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Vu(s, ee(i.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = rs(s, t);
    return a.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, a.value;
  }
}
function rs(e, t) {
  var a, i;
  if (!e) return;
  let n;
  if (e === "parent") {
    let r = (i = (a = t == null ? void 0 : t.proxy) == null ? void 0 : a.$el) == null ? void 0 : i.parentNode;
    for (; r != null && r.hasAttribute("data-no-activator"); )
      r = r.parentNode;
    n = r;
  } else typeof e == "string" ? n = document.querySelector(e) : "$el" in e ? n = e.$el : n = e;
  return n;
}
function tf() {
  if (!Ne) return oe(!1);
  const {
    ssr: e
  } = sr();
  if (e) {
    const t = oe(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return oe(!0);
}
const nf = $({
  eager: Boolean
}, "lazy");
function af(e, t) {
  const n = oe(!1), a = D(() => n.value || e.eager || t.value);
  le(t, () => n.value = !0);
  function i() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: a,
    onAfterLeave: i
  };
}
function fr() {
  const t = De("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const rl = Symbol.for("vuetify:stack"), Sn = tn([]);
function rf(e, t, n) {
  const a = De("useStack"), i = !n, r = Te(rl, void 0), l = tn({
    activeChildren: /* @__PURE__ */ new Set()
  });
  tt(rl, l);
  const o = oe(Number(Lt(t)));
  an(e, () => {
    var d;
    const c = (d = Sn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Lt(t)), i && Sn.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Ke(() => {
      if (i) {
        const f = Oe(Sn).findIndex((v) => v[0] === a.uid);
        Sn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = oe(!0);
  i && vt(() => {
    var d;
    const c = ((d = Sn.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = D(() => !l.activeChildren.size);
  return {
    globalTop: Hi(s),
    localTop: u,
    stackStyles: D(() => ({
      zIndex: o.value
    }))
  };
}
function lf(e) {
  return {
    teleportTarget: _(() => {
      const n = e();
      if (n === !0 || !Ne) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        Sa(`Unable to locate target ${n}`);
        return;
      }
      let i = [...a.children].find((r) => r.matches(".v-overlay-container"));
      return i || (i = document.createElement("div"), i.className = "v-overlay-container", a.appendChild(i)), i;
    })
  };
}
function of() {
  return !0;
}
function ls(e, t, n) {
  if (!e || os(e, n) === !1) return !1;
  const a = oo(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((r) => r == null ? void 0 : r.contains(e.target));
}
function os(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || of)(e);
}
function sf(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && ls(e, t, n) && setTimeout(() => {
    os(e, n) && a && a(e);
  }, 0);
}
function ll(e, t) {
  const n = oo(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const ol = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => sf(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = ls(i, e, t);
    };
    ll(e, (i) => {
      i.addEventListener("click", n, !0), i.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: a
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (ll(e, (n) => {
      var r;
      if (!n || !((r = e._clickOutside) != null && r[t.instance.$.uid])) return;
      const {
        onClick: a,
        onMousedown: i
      } = e._clickOutside[t.instance.$.uid];
      n.removeEventListener("click", a, !0), n.removeEventListener("mousedown", i, !0);
    }), delete e._clickOutside[t.instance.$.uid]);
  }
};
function uf(e) {
  const {
    modelValue: t,
    color: n,
    ...a
  } = e;
  return E(nn, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && C("div", ee({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const vr = $({
  absolute: Boolean,
  attach: [Boolean, String, Object],
  closeOnBack: {
    type: Boolean,
    default: !0
  },
  contained: Boolean,
  contentClass: null,
  contentProps: null,
  disabled: Boolean,
  opacity: [Number, String],
  noClickAnimation: Boolean,
  modelValue: Boolean,
  persistent: Boolean,
  scrim: {
    type: [Boolean, String],
    default: !0
  },
  zIndex: {
    type: [Number, String],
    default: 2e3
  },
  ...Qd(),
  ...ce(),
  ..._t(),
  ...nf(),
  ...Fd(),
  ...zd(),
  ...Me(),
  ...Dn()
}, "VOverlay"), ma = J()({
  name: "VOverlay",
  directives: {
    vClickOutside: ol
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...vr()
  },
  emits: {
    "click:outside": (e) => !0,
    "update:modelValue": (e) => !0,
    keydown: (e) => !0,
    afterEnter: () => !0,
    afterLeave: () => !0
  },
  setup(e, t) {
    let {
      slots: n,
      attrs: a,
      emit: i
    } = t;
    const r = De("VOverlay"), l = q(), o = q(), s = q(), u = Ee(e, "modelValue"), c = _({
      get: () => u.value,
      set: (j) => {
        j && e.disabled || (u.value = j);
      }
    }), {
      themeClasses: d
    } = We(e), {
      rtlClasses: f,
      isRtl: v
    } = lt(), {
      hasContent: m,
      onAfterLeave: g
    } = af(e, c), y = et(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = rf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: x,
      target: k,
      targetEl: A,
      targetRef: I,
      activatorEvents: N,
      contentEvents: U,
      scrimEvents: H
    } = Jd(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: S
    } = lf(() => {
      var ve, Ve, Ce;
      const j = e.attach || e.contained;
      if (j) return j;
      const ue = ((ve = w == null ? void 0 : w.value) == null ? void 0 : ve.getRootNode()) || ((Ce = (Ve = r.proxy) == null ? void 0 : Ve.$el) == null ? void 0 : Ce.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: T
    } = xt(e), V = tf(), {
      scopeId: O
    } = fr();
    le(() => e.disabled, (j) => {
      j && (c.value = !1);
    });
    const {
      contentStyles: F,
      updateLocation: K
    } = Hd(e, {
      isRtl: v,
      contentEl: s,
      target: k,
      isActive: c
    });
    Wd(e, {
      root: l,
      contentEl: s,
      targetEl: A,
      isActive: c,
      updateLocation: K
    });
    function re(j) {
      i("click:outside", j), e.persistent ? Y() : c.value = !1;
    }
    function fe(j) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || j.target === o.value || j instanceof MouseEvent && j.shadowTarget === o.value);
    }
    Ne && le(c, (j) => {
      j ? window.addEventListener("keydown", B) : window.removeEventListener("keydown", B);
    }, {
      immediate: !0
    }), rt(() => {
      Ne && window.removeEventListener("keydown", B);
    });
    function B(j) {
      var ue, ve, Ve;
      j.key === "Escape" && h.value && ((ue = s.value) != null && ue.contains(document.activeElement) || i("keydown", j), e.persistent ? Y() : (c.value = !1, (ve = s.value) != null && ve.contains(document.activeElement) && ((Ve = w.value) == null || Ve.focus())));
    }
    function P(j) {
      j.key === "Escape" && !h.value || i("keydown", j);
    }
    const L = Vc();
    an(() => e.closeOnBack, () => {
      Bc(L, (j) => {
        h.value && c.value ? (j(!1), e.persistent ? Y() : c.value = !1) : j();
      });
    });
    const R = q();
    le(() => c.value && (e.absolute || e.contained) && S.value == null, (j) => {
      if (j) {
        const ue = so(l.value);
        ue && ue !== document.scrollingElement && (R.value = ue.scrollTop);
      }
    });
    function Y() {
      e.noClickAnimation || s.value && fn(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: ca
      });
    }
    function X() {
      i("afterEnter");
    }
    function W() {
      g(), i("afterLeave");
    }
    return ae(() => {
      var j;
      return C(be, null, [(j = n.activator) == null ? void 0 : j.call(n, {
        isActive: c.value,
        targetRef: I,
        props: ee({
          ref: x
        }, N.value, e.activatorProps)
      }), V.value && m.value && E(du, {
        disabled: !S.value,
        to: S.value
      }, {
        default: () => [C("div", ee({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: ne(R.value)
          }, e.style],
          ref: l,
          onKeydown: P
        }, O, a), [E(uf, ee({
          color: y,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, H.value), null), E(Bt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: k.value,
          onAfterEnter: X,
          onAfterLeave: W
        }, {
          default: () => {
            var ue;
            return [je(C("div", ee({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [T.value, F.value]
            }, U.value, e.contentProps), [(ue = n.default) == null ? void 0 : ue.call(n, {
              isActive: c
            })]), [[ln, c.value], [ol, {
              handler: re,
              closeConditional: fe,
              include: () => [w.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: w,
      scrimEl: o,
      target: k,
      animateClick: Y,
      contentEl: s,
      globalTop: h,
      localTop: b,
      updateLocation: K
    };
  }
}), Wa = Symbol("Forwarded refs");
function qa(e, t) {
  let n = e;
  for (; n; ) {
    const a = Reflect.getOwnPropertyDescriptor(n, t);
    if (a) return a;
    n = Object.getPrototypeOf(n);
  }
}
function Ia(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[Wa] = n, new Proxy(e, {
    get(i, r) {
      if (Reflect.has(i, r))
        return Reflect.get(i, r);
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const l of n)
          if (l.value && Reflect.has(l.value, r)) {
            const o = Reflect.get(l.value, r);
            return typeof o == "function" ? o.bind(l.value) : o;
          }
      }
    },
    has(i, r) {
      if (Reflect.has(i, r))
        return !0;
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const l of n)
        if (l.value && Reflect.has(l.value, r))
          return !0;
      return !1;
    },
    set(i, r, l) {
      if (Reflect.has(i, r))
        return Reflect.set(i, r, l);
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const o of n)
        if (o.value && Reflect.has(o.value, r))
          return Reflect.set(o.value, r, l);
      return !1;
    },
    getOwnPropertyDescriptor(i, r) {
      var o;
      const l = Reflect.getOwnPropertyDescriptor(i, r);
      if (l) return l;
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const s of n) {
          if (!s.value) continue;
          const u = qa(s.value, r) ?? ("_" in s.value ? qa((o = s.value._) == null ? void 0 : o.setupState, r) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Wa];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = qa(d.value, r);
            if (f) return f;
            const v = d.value && d.value[Wa];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const cf = $({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...jt(vr({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: vo
    }
  }), ["absolute"])
}, "VMenu"), Un = J()({
  name: "VMenu",
  props: cf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      scopeId: i
    } = fr(), {
      isRtl: r
    } = lt(), l = Gt(), o = D(() => e.id || `v-menu-${l}`), s = q(), u = Te(yi, null), c = oe(/* @__PURE__ */ new Set());
    tt(yi, {
      register() {
        c.value.add(l);
      },
      unregister() {
        c.value.delete(l);
      },
      closeParents(y) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (y == null || (h = s.value) != null && h.contentEl && !Eu(y, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), rt(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), fu(() => a.value = !1);
    async function d(y) {
      var p, w, x;
      const h = y.relatedTarget, b = y.target;
      await Le(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((w = s.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((x = la(s.value.contentEl)[0]) == null || x.focus());
    }
    le(a, (y) => {
      y ? (u == null || u.register(), Ne && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Ne && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(y) {
      u == null || u.closeParents(y);
    }
    function v(y) {
      var h, b, p, w, x;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), Zl(la((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (A) => A.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (x = (w = s.value) == null ? void 0 : w.activatorEl) == null || x.focus());
    }
    function m(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), _n(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), _n(h, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), _n(h, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => m(y))));
    }
    const g = _(() => ee({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ae(() => {
      const y = ma.filterProps(e);
      return E(ma, ee({
        ref: s,
        id: o.value,
        class: ["v-menu", e.class],
        style: e.style
      }, y, {
        modelValue: a.value,
        "onUpdate:modelValue": (h) => a.value = h,
        absolute: !0,
        activatorProps: g.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, i), {
        activator: n.activator,
        default: function() {
          for (var h = arguments.length, b = new Array(h), p = 0; p < h; p++)
            b[p] = arguments[p];
          return E(He, {
            root: "VMenu"
          }, {
            default: () => {
              var w;
              return [(w = n.default) == null ? void 0 : w.call(n, ...b)];
            }
          });
        }
      });
    }), Ia({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), df = $({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...ce(),
  ...Dn({
    transition: {
      component: ho
    }
  })
}, "VCounter"), ff = J()({
  name: "VCounter",
  functional: !0,
  props: df(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = D(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ae(() => E(Bt, {
      transition: e.transition
    }, {
      default: () => [je(C("div", {
        class: G(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: te(e.style)
      }, [n.default ? n.default({
        counter: a.value,
        max: e.max,
        value: e.value
      }) : a.value]), [[ln, e.active]])]
    })), {};
  }
}), vf = $({
  floating: Boolean,
  ...ce()
}, "VFieldLabel"), Kn = J()({
  name: "VFieldLabel",
  props: vf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(ir, {
      class: G(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), hf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], ss = $({
  appendInnerIcon: Se,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: Se,
    default: "$clear"
  },
  active: Boolean,
  centerAffix: {
    type: Boolean,
    default: void 0
  },
  color: String,
  baseColor: String,
  dirty: Boolean,
  disabled: {
    type: Boolean,
    default: null
  },
  glow: Boolean,
  error: Boolean,
  flat: Boolean,
  iconColor: [Boolean, String],
  label: String,
  persistentClear: Boolean,
  prependInnerIcon: Se,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => hf.includes(e)
  },
  "onClick:clear": Xe(),
  "onClick:appendInner": Xe(),
  "onClick:prependInner": Xe(),
  ...ce(),
  ...er(),
  ...ot(),
  ...Me()
}, "VField"), sl = J()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...rr(),
    ...ss()
  },
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: a,
      slots: i
    } = t;
    const {
      themeClasses: r
    } = We(e), {
      loaderClasses: l
    } = tr(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = lr(e), {
      InputIcon: d
    } = Mo(e), {
      roundedClasses: f
    } = st(e), {
      rtlClasses: v
    } = lt(), m = D(() => e.dirty || e.active), g = D(() => !!(e.label || i.label)), y = D(() => !e.singleLine && g.value), h = Gt(), b = _(() => e.id || `input-${h}`), p = D(() => `${b.value}-messages`), w = q(), x = q(), k = q(), A = _(() => ["plain", "underlined"].includes(e.variant)), I = _(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), N = _(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? I.value : e.iconColor;
    }), {
      backgroundColorClasses: U,
      backgroundColorStyles: H
    } = et(() => e.bgColor), {
      textColorClasses: S,
      textColorStyles: T
    } = pt(I);
    le(m, (F) => {
      if (y.value) {
        const K = w.value.$el, re = x.value.$el;
        requestAnimationFrame(() => {
          const fe = qi(K), B = re.getBoundingClientRect(), P = B.x - fe.x, L = B.y - fe.y - (fe.height / 2 - B.height / 2), R = B.width / 0.75, Y = Math.abs(R - fe.width) > 1 ? {
            maxWidth: ne(R)
          } : void 0, X = getComputedStyle(K), W = getComputedStyle(re), j = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), ve = W.getPropertyValue("color");
          K.style.visibility = "visible", re.style.visibility = "hidden", fn(K, {
            transform: `translate(${P}px, ${L}px) scale(${ue})`,
            color: ve,
            ...Y
          }, {
            duration: j,
            easing: ca,
            direction: F ? "normal" : "reverse"
          }).finished.then(() => {
            K.style.removeProperty("visibility"), re.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const V = _(() => ({
      isActive: m,
      isFocused: s,
      controlRef: k,
      blur: c,
      focus: u
    }));
    function O(F) {
      F.target !== document.activeElement && F.preventDefault();
    }
    return ae(() => {
      var P, L, R;
      const F = e.variant === "outlined", K = !!(i["prepend-inner"] || e.prependInnerIcon), re = !!(e.clearable || i.clear) && !e.disabled, fe = !!(i["append-inner"] || e.appendInnerIcon || re), B = () => i.label ? i.label({
        ...V.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return C("div", ee({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": fe,
          "v-field--center-affix": e.centerAffix ?? !A.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": K,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !B(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, U.value, o.value, l.value, f.value, v.value, e.class],
        style: [H.value, e.style],
        onClick: O
      }, n), [C("div", {
        class: "v-field__overlay"
      }, null), E(Eo, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: i.loader
      }), K && C("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && E(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: N.value
      }, null), (P = i["prepend-inner"]) == null ? void 0 : P.call(i, V.value)]), C("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(Kn, {
        key: "floating-label",
        ref: x,
        class: G([S.value]),
        floating: !0,
        for: b.value,
        style: te(T.value)
      }, {
        default: () => [B()]
      }), g.value && E(Kn, {
        key: "label",
        ref: w,
        for: b.value
      }, {
        default: () => [B()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...V.value,
        props: {
          id: b.value,
          class: "v-field__input",
          "aria-describedby": p.value
        },
        focus: u,
        blur: c
      })) ?? C("div", {
        id: b.value,
        class: "v-field__input",
        "aria-describedby": p.value
      }, null)]), re && E(mo, {
        key: "clear"
      }, {
        default: () => [je(C("div", {
          class: "v-field__clearable",
          onMousedown: (Y) => {
            Y.preventDefault(), Y.stopPropagation();
          }
        }, [E(He, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [i.clear ? i.clear({
            ...V.value,
            props: {
              onFocus: u,
              onBlur: c,
              onClick: e["onClick:clear"],
              tabindex: -1
            }
          }) : E(d, {
            name: "clear",
            onFocus: u,
            onBlur: c,
            tabindex: -1
          }, null)]
        })]), [[ln, e.dirty]])]
      }), fe && C("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(R = i["append-inner"]) == null ? void 0 : R.call(i, V.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), C("div", {
        class: G(["v-field__outline", S.value]),
        style: te(T.value)
      }, [F && C(be, null, [C("div", {
        class: "v-field__outline__start"
      }, null), y.value && C("div", {
        class: "v-field__outline__notch"
      }, [E(Kn, {
        ref: x,
        floating: !0,
        for: b.value
      }, {
        default: () => [B()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), A.value && y.value && E(Kn, {
        ref: x,
        floating: !0,
        for: b.value
      }, {
        default: () => [B()]
      })])]);
    }), {
      controlRef: k,
      fieldIconColor: N
    };
  }
}), mf = ["color", "file", "time", "date", "datetime-local", "week", "month"], us = $({
  autofocus: Boolean,
  counter: [Boolean, Number, String],
  counterValue: [Number, Function],
  prefix: String,
  placeholder: String,
  persistentPlaceholder: Boolean,
  persistentCounter: Boolean,
  suffix: String,
  role: String,
  type: {
    type: String,
    default: "text"
  },
  modelModifiers: Object,
  ...or(),
  ...ss()
}, "VTextField"), Vn = J()({
  name: "VTextField",
  directives: {
    vIntersect: fa
  },
  inheritAttrs: !1,
  props: us(),
  emits: {
    "click:control": (e) => !0,
    "mousedown:control": (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: a,
      slots: i
    } = t;
    const r = Ee(e, "modelValue"), {
      isFocused: l,
      focus: o,
      blur: s
    } = lr(e), u = _(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = _(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = _(() => ["plain", "underlined"].includes(e.variant));
    function f(k, A) {
      var I, N;
      !e.autofocus || !k || (N = (I = A[0].target) == null ? void 0 : I.focus) == null || N.call(I);
    }
    const v = q(), m = q(), g = q(), y = _(() => mf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), Le(() => {
        var k;
        g.value !== document.activeElement && ((k = g.value) == null || k.focus());
      });
    }
    function b(k) {
      a("mousedown:control", k), k.target !== g.value && (h(), k.preventDefault());
    }
    function p(k) {
      a("click:control", k);
    }
    function w(k, A) {
      k.stopPropagation(), h(), Le(() => {
        r.value = null, A(), Kl(e["onClick:clear"], k);
      });
    }
    function x(k) {
      var I;
      const A = k.target;
      if (r.value = A.value, (I = e.modelModifiers) != null && I.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [A.selectionStart, A.selectionEnd];
        Le(() => {
          A.selectionStart = N[0], A.selectionEnd = N[1];
        });
      }
    }
    return ae(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), A = !!(k || i.details), [I, N] = ql(n), {
        modelValue: U,
        ...H
      } = Pn.filterProps(e), S = sl.filterProps(e);
      return E(Pn, ee({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (T) => r.value = T,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, I, H, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...i,
        default: (T) => {
          let {
            id: V,
            isDisabled: O,
            isDirty: F,
            isReadonly: K,
            isValid: re,
            reset: fe
          } = T;
          return E(sl, ee({
            ref: m,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (B) => w(B, fe),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, S, {
            id: V.value,
            active: y.value || F.value,
            dirty: F.value || e.dirty,
            disabled: O.value,
            focused: l.value,
            error: re.value === !1
          }), {
            ...i,
            default: (B) => {
              let {
                props: {
                  class: P,
                  ...L
                }
              } = B;
              const R = je(C("input", ee({
                ref: g,
                value: r.value,
                onInput: x,
                autofocus: e.autofocus,
                readonly: K.value,
                disabled: O.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, N), null), [[fa, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return C(be, null, [e.prefix && C("span", {
                class: "v-text-field__prefix"
              }, [C("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? C("div", {
                class: G(P),
                "data-no-activator": ""
              }, [i.default(), R]) : vu(R, {
                class: P
              }), e.suffix && C("span", {
                class: "v-text-field__suffix"
              }, [C("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: A ? (T) => {
          var V;
          return C(be, null, [(V = i.details) == null ? void 0 : V.call(i, T), k && C(be, null, [C("span", null, null), E(ff, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Ia({}, v, m, g);
  }
}), gf = $({
  renderless: Boolean,
  ...ce()
}, "VVirtualScrollItem"), yf = J()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: gf(),
  emits: {
    "update:height": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: a,
      slots: i
    } = t;
    const {
      resizeRef: r,
      contentRect: l
    } = mn(void 0, "border");
    le(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ae(() => {
      var o, s;
      return e.renderless ? C(be, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : C("div", ee({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), bf = -1, pf = 1, Xa = 100, wf = $({
  itemHeight: {
    type: [Number, String],
    default: null
  },
  itemKey: {
    type: [String, Array, Function],
    default: null
  },
  height: [Number, String]
}, "virtual");
function Sf(e, t) {
  const n = sr(), a = oe(0);
  vt(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = oe(0), r = oe(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), l = oe(0), o = oe(0), s = q(), u = q();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = mn();
  vt(() => {
    d.value = s.value;
  });
  const v = _(() => {
    var B;
    return s.value === document.documentElement ? n.height.value : ((B = f.value) == null ? void 0 : B.height) || parseInt(e.height) || 0;
  }), m = _(() => !!(s.value && u.value && v.value && a.value));
  let g = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = oe(0);
  let b = -1;
  function p(B) {
    return g[B] || a.value;
  }
  const w = Su(() => {
    const B = performance.now();
    y[0] = 0;
    const P = t.value.length;
    for (let L = 1; L <= P - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - B);
  }, h), x = le(m, (B) => {
    B && (x(), c = u.value.offsetTop, w.immediate(), F(), ~b && Le(() => {
      Ne && window.requestAnimationFrame(() => {
        re(b), b = -1;
      });
    }));
  });
  Ke(() => {
    w.clear();
  });
  function k(B, P) {
    const L = g[B], R = a.value;
    a.value = R ? Math.min(a.value, P) : P, (L !== P || R !== a.value) && (g[B] = P, w());
  }
  function A(B) {
    return B = Ue(B, 0, t.value.length - 1), y[B] || 0;
  }
  function I(B) {
    return kf(y, B);
  }
  let N = 0, U = 0, H = 0;
  le(v, (B, P) => {
    P && (F(), B < P && requestAnimationFrame(() => {
      U = 0, F();
    }));
  });
  let S = -1;
  function T() {
    if (!s.value || !u.value) return;
    const B = s.value.scrollTop, P = performance.now();
    P - H > 500 ? (U = Math.sign(B - N), c = u.value.offsetTop) : U = B - N, N = B, H = P, window.clearTimeout(S), S = window.setTimeout(V, 500), F();
  }
  function V() {
    !s.value || !u.value || (U = 0, H = 0, window.clearTimeout(S), F());
  }
  let O = -1;
  function F() {
    cancelAnimationFrame(O), O = requestAnimationFrame(K);
  }
  function K() {
    if (!s.value || !v.value) return;
    const B = N - c, P = Math.sign(U), L = Math.max(0, B - Xa), R = Ue(I(L), 0, t.value.length), Y = B + v.value + Xa, X = Ue(I(Y) + 1, R + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (P !== bf || R < i.value) && (P !== pf || X > r.value)
    ) {
      const W = A(i.value) - A(R), j = A(X) - A(r.value);
      Math.max(W, j) > Xa ? (i.value = R, r.value = X) : (R <= 0 && (i.value = R), X >= t.value.length && (r.value = X));
    }
    l.value = A(i.value), o.value = A(t.value.length) - A(r.value);
  }
  function re(B) {
    const P = A(B);
    !s.value || B && !P ? b = B : s.value.scrollTop = P;
  }
  const fe = _(() => t.value.slice(i.value, r.value).map((B, P) => {
    const L = P + i.value;
    return {
      raw: B,
      index: L,
      key: ht(B, e.itemKey, L)
    };
  }));
  return le(t, () => {
    g = Array.from({
      length: t.value.length
    }), y = Array.from({
      length: t.value.length
    }), w.immediate(), F();
  }, {
    deep: 1
  }), {
    calculateVisibleItems: F,
    containerRef: s,
    markerRef: u,
    computedItems: fe,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: re,
    handleScroll: T,
    handleScrollend: V,
    handleItemResize: k
  };
}
function kf(e, t) {
  let n = e.length - 1, a = 0, i = 0, r = null, l = -1;
  if (e[n] < t)
    return n;
  for (; a <= n; )
    if (i = a + n >> 1, r = e[i], r > t)
      n = i - 1;
    else if (r < t)
      l = i, a = i + 1;
    else return r === t ? i : a;
  return l;
}
const Cf = $({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...wf(),
  ...ce(),
  ..._t()
}, "VVirtualScroll"), _f = J()({
  name: "VVirtualScroll",
  props: Cf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = De("VVirtualScroll"), {
      dimensionStyles: i
    } = xt(e), {
      calculateVisibleItems: r,
      containerRef: l,
      markerRef: o,
      handleScroll: s,
      handleScrollend: u,
      handleItemResize: c,
      scrollToIndex: d,
      paddingTop: f,
      paddingBottom: v,
      computedItems: m
    } = Sf(e, D(() => e.items));
    return an(() => e.renderless, () => {
      function g() {
        var b, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        l.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((b = l.value) == null || b[h]("scroll", s, {
          passive: !0
        }), (p = l.value) == null || p[h]("scrollend", u));
      }
      St(() => {
        l.value = so(a.vnode.el, !0), g(!0);
      }), Ke(g);
    }), ae(() => {
      const g = m.value.map((y) => E(yf, {
        key: y.key,
        renderless: e.renderless,
        "onUpdate:height": (h) => c(y.index, h)
      }, {
        default: (h) => {
          var b;
          return (b = n.default) == null ? void 0 : b.call(n, {
            item: y.raw,
            index: y.index,
            ...h
          });
        }
      }));
      return e.renderless ? C(be, null, [C("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: ne(f.value)
        }
      }, null), g, C("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: ne(v.value)
        }
      }, null)]) : C("div", {
        ref: l,
        class: G(["v-virtual-scroll", e.class]),
        onScrollPassive: s,
        onScrollend: u,
        style: te([i.value, e.style])
      }, [C("div", {
        ref: o,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: ne(f.value),
          paddingBottom: ne(v.value)
        }
      }, [g])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function xf(e, t) {
  const n = oe(!1);
  let a;
  function i(o) {
    cancelAnimationFrame(a), n.value = !0, a = requestAnimationFrame(() => {
      a = requestAnimationFrame(() => {
        n.value = !1;
      });
    });
  }
  async function r() {
    await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => {
      if (n.value) {
        const s = le(n, () => {
          s(), o();
        });
      } else o();
    });
  }
  async function l(o) {
    var c, d;
    if (o.key === "Tab" && ((c = t.value) == null || c.focus()), !["PageDown", "PageUp", "Home", "End"].includes(o.key)) return;
    const s = (d = e.value) == null ? void 0 : d.$el;
    if (!s) return;
    (o.key === "Home" || o.key === "End") && s.scrollTo({
      top: o.key === "Home" ? 0 : s.scrollHeight,
      behavior: "smooth"
    }), await r();
    const u = s.querySelectorAll(":scope > :not(.v-virtual-scroll__spacer)");
    if (o.key === "PageDown" || o.key === "Home") {
      const f = s.getBoundingClientRect().top;
      for (const v of u)
        if (v.getBoundingClientRect().top >= f) {
          v.focus();
          break;
        }
    } else {
      const f = s.getBoundingClientRect().bottom;
      for (const v of [...u].reverse())
        if (v.getBoundingClientRect().bottom <= f) {
          v.focus();
          break;
        }
    }
  }
  return {
    onScrollPassive: i,
    onKeydown: l
  };
}
const Ef = $({
  chips: Boolean,
  closableChips: Boolean,
  closeText: {
    type: String,
    default: "$vuetify.close"
  },
  openText: {
    type: String,
    default: "$vuetify.open"
  },
  eager: Boolean,
  hideNoData: Boolean,
  hideSelected: Boolean,
  listProps: {
    type: Object
  },
  menu: Boolean,
  menuIcon: {
    type: Se,
    default: "$dropdown"
  },
  menuProps: {
    type: Object
  },
  multiple: Boolean,
  noDataText: {
    type: String,
    default: "$vuetify.noDataText"
  },
  openOnClear: Boolean,
  itemColor: String,
  ...Jo({
    itemChildren: !1
  })
}, "Select"), Pf = $({
  ...Ef(),
  ...jt(us({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Dn({
    transition: {
      component: vo
    }
  })
}, "VSelect"), Af = J()({
  name: "VSelect",
  props: Pf(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:menu": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      t: a
    } = Rn(), i = q(), r = q(), l = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Ld(e), c = Ee(e, "modelValue", [], (B) => s(B === null ? [null] : Je(B)), (B) => {
      const P = u(B);
      return e.multiple ? P : P[0] ?? null;
    }), d = _(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Fo(e), v = _(() => c.value.map((B) => B.value)), m = oe(!1);
    let g = "", y = -1, h;
    const b = _(() => e.hideSelected ? o.value.filter((B) => !c.value.some((P) => (e.valueComparator || dt)(P, B))) : o.value), p = _(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), w = Ee(e, "menu"), x = _({
      get: () => w.value,
      set: (B) => {
        var P;
        w.value && !B && ((P = r.value) != null && P.ΨopenChildren.size) || B && p.value || (w.value = B);
      }
    }), k = D(() => x.value ? e.closeText : e.openText), A = _(() => {
      var B;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((B = e.menuProps) == null ? void 0 : B.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), I = q(), N = xf(I, i);
    function U(B) {
      e.openOnClear && (x.value = !0);
    }
    function H() {
      p.value || (x.value = !x.value);
    }
    function S(B) {
      Er(B) && T(B);
    }
    function T(B) {
      var ve, Ve, Ce;
      if (!B.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) && B.preventDefault(), ["Enter", "ArrowDown", " "].includes(B.key) && (x.value = !0), ["Escape", "Tab"].includes(B.key) && (x.value = !1), B.key === "Home" ? (ve = I.value) == null || ve.focus("first") : B.key === "End" && ((Ve = I.value) == null || Ve.focus("last"));
      const P = 1e3;
      if (!Er(B)) return;
      const L = performance.now();
      L - h > P && (g = "", y = -1), g += B.key.toLowerCase(), h = L;
      const R = b.value;
      function Y() {
        let me = X();
        return me || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), me = X(), me) || (y = -1, me = X(), me) ? me : (g = B.key.toLowerCase(), X());
      }
      function X() {
        for (let me = y + 1; me < R.length; me++) {
          const Yt = R[me];
          if (Yt.title.toLowerCase().startsWith(g))
            return [Yt, me];
        }
      }
      const W = Y();
      if (!W) return;
      const [j, ue] = W;
      y = ue, (Ce = I.value) == null || Ce.focus(ue), e.multiple || (c.value = [j]);
    }
    function V(B) {
      let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!B.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((Y) => (e.valueComparator || dt)(Y.value, B.value)), R = P ?? !~L;
          if (~L) {
            const Y = R ? [...c.value, B] : [...c.value];
            Y.splice(L, 1), c.value = Y;
          } else R && (c.value = [...c.value, B]);
        } else {
          const L = P !== !1;
          c.value = L ? [B] : [], Le(() => {
            x.value = !1;
          });
        }
    }
    function O(B) {
      var P;
      (P = I.value) != null && P.$el.contains(B.relatedTarget) || (x.value = !1);
    }
    function F() {
      var B;
      e.eager && ((B = l.value) == null || B.calculateVisibleItems());
    }
    function K() {
      var B;
      m.value && ((B = i.value) == null || B.focus());
    }
    function re(B) {
      m.value = !0;
    }
    function fe(B) {
      if (B == null) c.value = [];
      else if (oa(i.value, ":autofill") || oa(i.value, ":-webkit-autofill")) {
        const P = o.value.find((L) => L.title === B);
        P && V(P);
      } else i.value && (i.value.value = "");
    }
    return le(x, () => {
      if (!e.hideSelected && x.value && c.value.length) {
        const B = b.value.findIndex((P) => c.value.some((L) => (e.valueComparator || dt)(L.value, P.value)));
        Ne && window.requestAnimationFrame(() => {
          var P;
          B >= 0 && ((P = l.value) == null || P.scrollToIndex(B));
        });
      }
    }), le(() => e.items, (B, P) => {
      x.value || m.value && !P.length && B.length && (x.value = !0);
    }), ae(() => {
      const B = !!(e.chips || n.chip), P = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, R = Vn.filterProps(e), Y = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Vn, ee({
        ref: i
      }, R, {
        modelValue: c.value.map((X) => X.props.value).join(", "),
        "onUpdate:modelValue": fe,
        focused: m.value,
        "onUpdate:focused": (X) => m.value = X,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": x.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": c.value.length,
          "v-select--selection-slot": !!n.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: Y,
        "onClick:clear": U,
        "onMousedown:control": H,
        onBlur: O,
        onKeydown: T,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...n,
        default: () => C(be, null, [E(Un, ee({
          ref: r,
          modelValue: x.value,
          "onUpdate:modelValue": (X) => x.value = X,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: F,
          onAfterLeave: K
        }, A.value), {
          default: () => [P && E(ns, ee({
            ref: I,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (X) => X.preventDefault(),
            onKeydown: S,
            onFocusin: re,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, N, e.listProps), {
            default: () => {
              var X, W, j;
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !b.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? E(In, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(_f, {
                ref: l,
                renderless: !0,
                items: b.value,
                itemKey: "value"
              }, {
                default: (ue) => {
                  var zn;
                  let {
                    item: ve,
                    index: Ve,
                    itemRef: Ce
                  } = ue;
                  const me = Pu(ve.props), Yt = ee(ve.props, {
                    ref: Ce,
                    key: ve.value,
                    onClick: () => V(ve, null)
                  });
                  return ((zn = n.item) == null ? void 0 : zn.call(n, {
                    item: ve,
                    index: Ve,
                    props: Yt
                  })) ?? E(In, ee(Yt, {
                    role: "option"
                  }), {
                    prepend: (wn) => {
                      let {
                        isSelected: Wn
                      } = wn;
                      return C(be, null, [e.multiple && !e.hideSelected ? E(zc, {
                        key: ve.value,
                        modelValue: Wn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, me.prependAvatar && E(rn, {
                        image: me.prependAvatar
                      }, null), me.prependIcon && E(ke, {
                        icon: me.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (j = n["append-item"]) == null ? void 0 : j.call(n)];
            }
          })]
        }), c.value.map((X, W) => {
          function j(Ce) {
            Ce.stopPropagation(), Ce.preventDefault(), V(X, !1);
          }
          const ue = {
            "onClick:close": j,
            onKeydown(Ce) {
              Ce.key !== "Enter" && Ce.key !== " " || (Ce.preventDefault(), Ce.stopPropagation(), j(Ce));
            },
            onMousedown(Ce) {
              Ce.preventDefault(), Ce.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, ve = B ? !!n.chip : !!n.selection, Ve = ve ? Ql(B ? n.chip({
            item: X,
            index: W,
            props: ue
          }) : n.selection({
            item: X,
            index: W
          })) : void 0;
          if (!(ve && !Ve))
            return C("div", {
              key: X.value,
              class: "v-select__selection"
            }, [B ? n.chip ? E(He, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: X.title
                }
              }
            }, {
              default: () => [Ve]
            }) : E(fd, ee({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: X.title,
              disabled: X.props.disabled
            }, ue), null) : Ve ?? C("span", {
              class: "v-select__selection-text"
            }, [X.title, e.multiple && W < c.value.length - 1 && C("span", {
              class: "v-select__selection-comma"
            }, [Qe(",")])])]);
        })]),
        "append-inner": function() {
          var ue, ve;
          for (var X = arguments.length, W = new Array(X), j = 0; j < X; j++)
            W[j] = arguments[j];
          return C(be, null, [(ue = n["append-inner"]) == null ? void 0 : ue.call(n, ...W), e.menuIcon ? E(ke, {
            class: "v-select__menu-icon",
            color: (ve = i.value) == null ? void 0 : ve.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Ia({
      isFocused: m,
      menu: x,
      select: V
    }, i);
  }
}), Tf = J()({
  name: "VCardActions",
  props: ce(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return on({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ae(() => {
      var a;
      return C("div", {
        class: G(["v-card-actions", e.class]),
        style: te(e.style)
      }, [(a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), If = $({
  opacity: [Number, String],
  ...ce(),
  ...$e()
}, "VCardSubtitle"), Vf = J()({
  name: "VCardSubtitle",
  props: If(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(e.tag, {
      class: G(["v-card-subtitle", e.class]),
      style: te([{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Bf = _a("v-card-title"), Of = $({
  appendAvatar: String,
  appendIcon: Se,
  prependAvatar: String,
  prependIcon: Se,
  subtitle: {
    type: [String, Number, Boolean],
    default: void 0
  },
  title: {
    type: [String, Number, Boolean],
    default: void 0
  },
  ...ce(),
  ...Et()
}, "VCardItem"), Lf = J()({
  name: "VCardItem",
  props: Of(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return C("div", {
        class: G(["v-card-item", e.class]),
        style: te(e.style)
      }, [i && C("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? E(He, {
        key: "prepend-defaults",
        disabled: !a,
        defaults: {
          VAvatar: {
            density: e.density,
            image: e.prependAvatar
          },
          VIcon: {
            density: e.density,
            icon: e.prependIcon
          }
        }
      }, n.prepend) : C(be, null, [e.prependAvatar && E(rn, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && E(ke, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), C("div", {
        class: "v-card-item__content"
      }, [o && E(Bf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? de(e.title)];
        }
      }), s && E(Vf, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? de(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && C("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? E(He, {
        key: "append-defaults",
        disabled: !r,
        defaults: {
          VAvatar: {
            density: e.density,
            image: e.appendAvatar
          },
          VIcon: {
            density: e.density,
            icon: e.appendIcon
          }
        }
      }, n.append) : C(be, null, [e.appendIcon && E(ke, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && E(rn, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), Nf = $({
  opacity: [Number, String],
  ...ce(),
  ...$e()
}, "VCardText"), cs = J()({
  name: "VCardText",
  props: Nf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(e.tag, {
      class: G(["v-card-text", e.class]),
      style: te([{
        "--v-card-text-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Rf = $({
  appendAvatar: String,
  appendIcon: Se,
  disabled: Boolean,
  flat: Boolean,
  hover: Boolean,
  image: String,
  link: {
    type: Boolean,
    default: void 0
  },
  prependAvatar: String,
  prependIcon: Se,
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  subtitle: {
    type: [String, Number, Boolean],
    default: void 0
  },
  text: {
    type: [String, Number, Boolean],
    default: void 0
  },
  title: {
    type: [String, Number, Boolean],
    default: void 0
  },
  ...zt(),
  ...ce(),
  ...Et(),
  ..._t(),
  ...Nt(),
  ...er(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...Ta(),
  ...$e(),
  ...Me(),
  ...qt({
    variant: "elevated"
  })
}, "VCard"), Df = J()({
  name: "VCard",
  directives: {
    vRipple: at
  },
  props: Rf(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      borderClasses: r
    } = Wt(e), {
      colorClasses: l,
      colorStyles: o,
      variantClasses: s
    } = Fn(e), {
      densityClasses: u
    } = Dt(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Rt(e), {
      loaderClasses: f
    } = tr(e), {
      locationStyles: v
    } = Pa(e), {
      positionClasses: m
    } = ar(e), {
      roundedClasses: g
    } = st(e), y = Aa(e, n);
    return ae(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, w = !!(a.title || e.title != null), x = !!(a.subtitle || e.subtitle != null), k = w || x, A = !!(a.append || e.appendAvatar || e.appendIcon), I = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), U = k || I || A, H = !!(a.text || e.text != null);
      return je(E(p, ee({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": b
        }, i.value, r.value, l.value, u.value, d.value, f.value, m.value, g.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: b && y.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, y.linkProps), {
        default: () => {
          var S;
          return [N && C("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? E(He, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, a.image) : E(bo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), E(Eo, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), U && E(Lf, {
            key: "item",
            prependAvatar: e.prependAvatar,
            prependIcon: e.prependIcon,
            title: e.title,
            subtitle: e.subtitle,
            appendAvatar: e.appendAvatar,
            appendIcon: e.appendIcon
          }, {
            default: a.item,
            prepend: a.prepend,
            title: a.title,
            subtitle: a.subtitle,
            append: a.append
          }), H && E(cs, {
            key: "text"
          }, {
            default: () => {
              var T;
              return [((T = a.text) == null ? void 0 : T.call(a)) ?? e.text];
            }
          }), (S = a.default) == null ? void 0 : S.call(a), a.actions && E(Tf, null, {
            default: a.actions
          }), Mn(b, "v-card")];
        }
      }), [[at, b && e.ripple]]);
    }), {};
  }
}), Mf = $({
  color: {
    type: Object
  },
  disabled: Boolean,
  dotSize: {
    type: [Number, String],
    default: 10
  },
  height: {
    type: [Number, String],
    default: 150
  },
  width: {
    type: [Number, String],
    default: 300
  },
  ...ce()
}, "VColorPickerCanvas"), Ff = Ct({
  name: "VColorPickerCanvas",
  props: Mf(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = oe(!1), i = q(), r = oe(parseFloat(e.width)), l = oe(parseFloat(e.height)), o = q({
      x: 0,
      y: 0
    }), s = _({
      get: () => o.value,
      set(y) {
        var p, w;
        if (!i.value) return;
        const {
          x: h,
          y: b
        } = y;
        o.value = y, n("update:color", {
          h: ((p = e.color) == null ? void 0 : p.h) ?? 0,
          s: Ue(h, 0, r.value) / r.value,
          v: 1 - Ue(b, 0, l.value) / l.value,
          a: ((w = e.color) == null ? void 0 : w.a) ?? 1
        });
      }
    }), u = _(() => {
      const {
        x: y,
        y: h
      } = s.value, b = parseInt(e.dotSize, 10) / 2;
      return {
        width: ne(e.dotSize),
        height: ne(e.dotSize),
        transform: `translate(${ne(y - b)}, ${ne(h - b)})`
      };
    }), {
      resizeRef: c
    } = mn((y) => {
      var p;
      if (!((p = c.el) != null && p.offsetParent)) return;
      const {
        width: h,
        height: b
      } = y[0].contentRect;
      r.value = h, l.value = b;
    });
    function d(y, h, b) {
      const {
        left: p,
        top: w,
        width: x,
        height: k
      } = b;
      s.value = {
        x: Ue(y - p, 0, x),
        y: Ue(h - w, 0, k)
      };
    }
    function f(y) {
      y.type === "mousedown" && y.preventDefault(), !e.disabled && (v(y), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(y) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const h = _u(y);
      d(h.clientX, h.clientY, i.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", m);
    }
    function g() {
      var w;
      if (!i.value) return;
      const y = i.value, h = y.getContext("2d");
      if (!h) return;
      const b = h.createLinearGradient(0, 0, y.width, 0);
      b.addColorStop(0, "hsla(0, 0%, 100%, 1)"), b.addColorStop(1, `hsla(${((w = e.color) == null ? void 0 : w.h) ?? 0}, 100%, 50%, 1)`), h.fillStyle = b, h.fillRect(0, 0, y.width, y.height);
      const p = h.createLinearGradient(0, 0, 0, y.height);
      p.addColorStop(0, "hsla(0, 0%, 0%, 0)"), p.addColorStop(1, "hsla(0, 0%, 0%, 1)"), h.fillStyle = p, h.fillRect(0, 0, y.width, y.height);
    }
    return le(() => {
      var y;
      return (y = e.color) == null ? void 0 : y.h;
    }, g, {
      immediate: !0
    }), le(() => [r.value, l.value], (y, h) => {
      g(), o.value = {
        x: s.value.x * y[0] / h[0],
        y: s.value.y * y[1] / h[1]
      };
    }, {
      flush: "post"
    }), le(() => e.color, () => {
      if (a.value) {
        a.value = !1;
        return;
      }
      o.value = e.color ? {
        x: e.color.s * r.value,
        y: (1 - e.color.v) * l.value
      } : {
        x: 0,
        y: 0
      };
    }, {
      deep: !0,
      immediate: !0
    }), St(() => g()), ae(() => C("div", {
      ref: c,
      class: G(["v-color-picker-canvas", e.class]),
      style: te(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [C("canvas", {
      ref: i,
      width: r.value,
      height: l.value
    }, null), e.color && C("div", {
      class: G(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: te(u.value)
    }, null)])), {};
  }
});
function Hf(e, t) {
  if (t) {
    const {
      a: n,
      ...a
    } = e;
    return a;
  }
  return e;
}
function $f(e, t) {
  if (t == null || typeof t == "string") {
    const n = e.a !== 1;
    if (t != null && t.startsWith("rgb(")) {
      const {
        r: i,
        g: r,
        b: l,
        a: o
      } = bt(e);
      return `rgb(${i} ${r} ${l}` + (n ? ` / ${o})` : ")");
    } else if (t != null && t.startsWith("hsl(")) {
      const {
        h: i,
        s: r,
        l,
        a: o
      } = ui(e);
      return `hsl(${i} ${Math.round(r * 100)} ${Math.round(l * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = lo(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Qt(t, ["r", "g", "b"]) ? n = bt(e) : Qt(t, ["h", "s", "l"]) ? n = ui(e) : Qt(t, ["h", "s", "v"]) && (n = e), Hf(n, !Qt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const vn = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, bi = {
  inputProps: {
    type: "number",
    min: 0
  },
  inputs: [{
    label: "R",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.r),
    getColor: (e, t) => ({
      ...e,
      r: Number(t)
    })
  }, {
    label: "G",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.g),
    getColor: (e, t) => ({
      ...e,
      g: Number(t)
    })
  }, {
    label: "B",
    max: 255,
    step: 1,
    getValue: (e) => Math.round(e.b),
    getColor: (e, t) => ({
      ...e,
      b: Number(t)
    })
  }, {
    label: "A",
    max: 1,
    step: 0.01,
    getValue: (e) => {
      let {
        a: t
      } = e;
      return t != null ? Math.round(t * 100) / 100 : 1;
    },
    getColor: (e, t) => ({
      ...e,
      a: Number(t)
    })
  }],
  to: bt,
  from: Nn
};
var Dl;
const Uf = {
  ...bi,
  inputs: (Dl = bi.inputs) == null ? void 0 : Dl.slice(0, 3)
}, pi = {
  inputProps: {
    type: "number",
    min: 0
  },
  inputs: [{
    label: "H",
    max: 360,
    step: 1,
    getValue: (e) => Math.round(e.h),
    getColor: (e, t) => ({
      ...e,
      h: Number(t)
    })
  }, {
    label: "S",
    max: 1,
    step: 0.01,
    getValue: (e) => Math.round(e.s * 100) / 100,
    getColor: (e, t) => ({
      ...e,
      s: Number(t)
    })
  }, {
    label: "L",
    max: 1,
    step: 0.01,
    getValue: (e) => Math.round(e.l * 100) / 100,
    getColor: (e, t) => ({
      ...e,
      l: Number(t)
    })
  }, {
    label: "A",
    max: 1,
    step: 0.01,
    getValue: (e) => {
      let {
        a: t
      } = e;
      return t != null ? Math.round(t * 100) / 100 : 1;
    },
    getColor: (e, t) => ({
      ...e,
      a: Number(t)
    })
  }],
  to: ui,
  from: Xi
}, Gf = {
  ...pi,
  inputs: pi.inputs.slice(0, 3)
}, ds = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: lo,
  from: Wu
}, jf = {
  ...ds,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, en = {
  rgb: Uf,
  rgba: bi,
  hsl: Gf,
  hsla: pi,
  hex: jf,
  hexa: ds
}, zf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return C("div", {
    class: "v-color-picker-edit__input"
  }, [C("input", Hl($l(n)), null), C("span", null, [t])]);
}, Wf = $({
  color: Object,
  disabled: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys(en).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(en),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(en).includes(t))
  },
  ...ce()
}, "VColorPickerEdit"), qf = Ct({
  name: "VColorPickerEdit",
  props: Wf(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = _(() => e.modes.map((r) => ({
      ...en[r],
      name: r
    }))), i = _(() => {
      var o;
      const r = a.value.find((s) => s.name === e.mode);
      if (!r) return [];
      const l = e.color ? r.to(e.color) : null;
      return (o = r.inputs) == null ? void 0 : o.map((s) => {
        let {
          getValue: u,
          getColor: c,
          ...d
        } = s;
        return {
          ...r.inputProps,
          ...d,
          disabled: e.disabled,
          value: l && u(l),
          onChange: (f) => {
            const v = f.target;
            v && n("update:color", r.from(c(l ?? r.to(vn), v.value)));
          }
        };
      });
    });
    return ae(() => {
      var r;
      return C("div", {
        class: G(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(r = i.value) == null ? void 0 : r.map((l) => E(zf, l, null)), a.value.length > 1 && E(mt, {
        icon: "$unfold",
        size: "x-small",
        variant: "plain",
        onClick: () => {
          const l = a.value.findIndex((o) => o.name === e.mode);
          n("update:mode", a.value[(l + 1) % a.value.length].name);
        }
      }, null)]);
    }), {};
  }
}), hr = Symbol.for("vuetify:v-slider");
function Xf(e, t, n) {
  const a = n === "vertical", i = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return a ? r.clientY - (i.top + i.height / 2) : r.clientX - (i.left + i.width / 2);
}
function Yf(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const Kf = $({
  disabled: {
    type: Boolean,
    default: null
  },
  error: Boolean,
  readonly: {
    type: Boolean,
    default: null
  },
  max: {
    type: [Number, String],
    default: 100
  },
  min: {
    type: [Number, String],
    default: 0
  },
  step: {
    type: [Number, String],
    default: 0
  },
  thumbColor: String,
  thumbLabel: {
    type: [Boolean, String],
    default: void 0,
    validator: (e) => typeof e == "boolean" || e === "always"
  },
  thumbSize: {
    type: [Number, String],
    default: 20
  },
  showTicks: {
    type: [Boolean, String],
    default: !1,
    validator: (e) => typeof e == "boolean" || e === "always"
  },
  ticks: {
    type: [Array, Object]
  },
  tickSize: {
    type: [Number, String],
    default: 2
  },
  color: String,
  trackColor: String,
  trackFillColor: String,
  trackSize: {
    type: [Number, String],
    default: 4
  },
  direction: {
    type: String,
    default: "horizontal",
    validator: (e) => ["vertical", "horizontal"].includes(e)
  },
  reverse: Boolean,
  ...ot(),
  ...Nt({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), Zf = (e) => {
  const t = _(() => parseFloat(e.min)), n = _(() => parseFloat(e.max)), a = _(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = _(() => Math.max(Cr(a.value), Cr(t.value)));
  function r(l) {
    if (l = parseFloat(l), a.value <= 0) return l;
    const o = Ue(l, t.value, n.value), s = t.value % a.value;
    let u = Math.round((o - s) / a.value) * a.value + s;
    return o > u && u + a.value > n.value && (u = n.value), parseFloat(Math.min(u, n.value).toFixed(i.value));
  }
  return {
    min: t,
    max: n,
    step: a,
    decimals: i,
    roundValue: r
  };
}, Qf = (e) => {
  let {
    props: t,
    steps: n,
    onSliderStart: a,
    onSliderMove: i,
    onSliderEnd: r,
    getActiveThumb: l
  } = e;
  const {
    isRtl: o
  } = lt(), s = D(() => t.reverse), u = _(() => t.direction === "vertical"), c = _(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, y = _(() => parseInt(t.thumbSize, 10)), h = _(() => parseInt(t.tickSize, 10)), b = _(() => parseInt(t.trackSize, 10)), p = _(() => (f.value - d.value) / v.value), w = D(() => t.disabled), x = _(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = _(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), A = _(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), I = oe(!1), N = oe(0), U = q(), H = q();
  function S(W) {
    var Wn;
    const j = (Wn = U.value) == null ? void 0 : Wn.$el;
    if (!j) return;
    const ue = t.direction === "vertical", ve = ue ? "top" : "left", Ve = ue ? "height" : "width", Ce = ue ? "clientY" : "clientX", {
      [ve]: me,
      [Ve]: Yt
    } = j.getBoundingClientRect(), zn = Yf(W, Ce);
    let wn = Ue((zn - me - N.value) / Yt) || 0;
    return (ue ? c.value : c.value !== o.value) && (wn = 1 - wn), g(d.value + wn * (f.value - d.value));
  }
  const T = (W) => {
    const j = S(W);
    j != null && r({
      value: j
    }), I.value = !1, N.value = 0;
  }, V = (W) => {
    const j = S(W);
    H.value = l(W), H.value && (I.value = !0, H.value.contains(W.target) ? N.value = Xf(W, H.value, t.direction) : (N.value = 0, j != null && i({
      value: j
    })), j != null && a({
      value: j
    }), Le(() => {
      var ue;
      return (ue = H.value) == null ? void 0 : ue.focus();
    }));
  }, O = {
    passive: !0,
    capture: !0
  };
  function F(W) {
    const j = S(W);
    j != null && i({
      value: j
    });
  }
  function K(W) {
    W.stopPropagation(), W.preventDefault(), T(W), window.removeEventListener("mousemove", F, O), window.removeEventListener("mouseup", K);
  }
  function re(W) {
    var j;
    T(W), window.removeEventListener("touchmove", F, O), (j = W.target) == null || j.removeEventListener("touchend", re);
  }
  function fe(W) {
    var j;
    V(W), window.addEventListener("touchmove", F, O), (j = W.target) == null || j.addEventListener("touchend", re, {
      passive: !1
    });
  }
  function B(W) {
    W.button === 0 && (W.preventDefault(), V(W), window.addEventListener("mousemove", F, O), window.addEventListener("mouseup", K, {
      passive: !1
    }));
  }
  const P = (W) => {
    const j = (W - d.value) / (f.value - d.value) * 100;
    return Ue(isNaN(j) ? 0 : j, 0, 100);
  }, L = D(() => t.showTicks), R = _(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((W) => ({
    value: W,
    position: P(W),
    label: W.toString()
  })) : Object.keys(t.ticks).map((W) => ({
    value: parseFloat(W),
    position: P(parseFloat(W)),
    label: t.ticks[W]
  })) : p.value !== 1 / 0 ? zi(p.value + 1).map((W) => {
    const j = d.value + W * v.value;
    return {
      value: j,
      position: P(j)
    };
  }) : [] : []), Y = _(() => R.value.some((W) => {
    let {
      label: j
    } = W;
    return !!j;
  })), X = {
    activeThumbRef: H,
    color: D(() => t.color),
    decimals: m,
    disabled: w,
    direction: D(() => t.direction),
    elevation: D(() => t.elevation),
    hasLabels: Y,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: I,
    numTicks: p,
    onSliderMousedown: B,
    onSliderTouchstart: fe,
    parsedTicks: R,
    parseMouseMove: S,
    position: P,
    readonly: D(() => t.readonly),
    rounded: D(() => t.rounded),
    roundValue: g,
    showTicks: L,
    startOffset: N,
    step: v,
    thumbSize: y,
    thumbColor: x,
    thumbLabel: D(() => t.thumbLabel),
    ticks: D(() => t.ticks),
    tickSize: h,
    trackColor: k,
    trackContainerRef: U,
    trackFillColor: A,
    trackSize: b,
    vertical: u
  };
  return tt(hr, X), X;
}, Jf = $({
  focused: Boolean,
  max: {
    type: Number,
    required: !0
  },
  min: {
    type: Number,
    required: !0
  },
  modelValue: {
    type: Number,
    required: !0
  },
  position: {
    type: Number,
    required: !0
  },
  ripple: {
    type: [Boolean, Object],
    default: !0
  },
  name: String,
  ...ce()
}, "VSliderThumb"), ev = J()({
  name: "VSliderThumb",
  directives: {
    vRipple: at
  },
  props: Jf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = Te(hr), {
      isRtl: r,
      rtlClasses: l
    } = lt();
    if (!i) throw new Error("[Vuetify] v-slider-thumb must be used inside v-slider or v-range-slider");
    const {
      min: o,
      max: s,
      thumbColor: u,
      step: c,
      disabled: d,
      thumbSize: f,
      thumbLabel: v,
      direction: m,
      isReversed: g,
      vertical: y,
      readonly: h,
      elevation: b,
      mousePressed: p,
      decimals: w,
      indexFromEnd: x
    } = i, k = _(() => d.value ? void 0 : b.value), {
      elevationClasses: A
    } = Rt(k), {
      textColorClasses: I,
      textColorStyles: N
    } = pt(u), {
      pageup: U,
      pagedown: H,
      end: S,
      home: T,
      left: V,
      right: O,
      down: F,
      up: K
    } = pu, re = [U, H, S, T, V, O, F, K], fe = _(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function B(L, R) {
      if (!re.includes(L.key)) return;
      L.preventDefault();
      const Y = c.value || 0.1, X = (s.value - o.value) / Y;
      if ([V, O, F, K].includes(L.key)) {
        const j = (y.value ? [r.value ? V : O, g.value ? F : K] : x.value !== r.value ? [V, K] : [O, K]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        j === -1 && R === s.value && !ue && !Number.isInteger(X) ? R = R - X % 1 * Y : R = R + j * Y * fe.value[ue];
      } else if (L.key === T)
        R = o.value;
      else if (L.key === S)
        R = s.value;
      else {
        const W = L.key === H ? 1 : -1;
        R = R - W * Y * (X > 100 ? X / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, R));
    }
    function P(L) {
      const R = B(L, e.modelValue);
      R != null && a("update:modelValue", R);
    }
    return ae(() => {
      const L = ne(x.value ? 100 - e.position : e.position, "%");
      return C("div", {
        class: G(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && p.value
        }, e.class, l.value]),
        style: te([{
          "--v-slider-thumb-position": L,
          "--v-slider-thumb-size": ne(f.value)
        }, e.style]),
        role: "slider",
        tabindex: d.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": o.value,
        "aria-valuemax": s.value,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!h.value,
        "aria-orientation": m.value,
        onKeydown: h.value ? void 0 : P
      }, [C("div", {
        class: G(["v-slider-thumb__surface", I.value, A.value]),
        style: {
          ...N.value
        }
      }, null), je(C("div", {
        class: G(["v-slider-thumb__ripple", I.value]),
        style: te(N.value)
      }, null), [[at, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(lc, {
        origin: "bottom center"
      }, {
        default: () => {
          var R;
          return [je(C("div", {
            class: "v-slider-thumb__label-container"
          }, [C("div", {
            class: G(["v-slider-thumb__label", I.value])
          }, [C("div", null, [((R = n["thumb-label"]) == null ? void 0 : R.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? w.value : 1)])])]), [[ln, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), tv = $({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...ce()
}, "VSliderTrack"), nv = J()({
  name: "VSliderTrack",
  props: tv(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Te(hr);
    if (!a) throw new Error("[Vuetify] v-slider-track must be inside v-slider or v-range-slider");
    const {
      color: i,
      parsedTicks: r,
      rounded: l,
      showTicks: o,
      tickSize: s,
      trackColor: u,
      trackFillColor: c,
      trackSize: d,
      vertical: f,
      min: v,
      max: m,
      indexFromEnd: g
    } = a, {
      roundedClasses: y
    } = st(l), {
      backgroundColorClasses: h,
      backgroundColorStyles: b
    } = et(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: w
    } = et(u), x = _(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), k = _(() => f.value ? "height" : "width"), A = _(() => ({
      [x.value]: "0%",
      [k.value]: "100%"
    })), I = _(() => e.stop - e.start), N = _(() => ({
      [x.value]: ne(e.start, "%"),
      [k.value]: ne(I.value, "%")
    })), U = _(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((S, T) => {
      var O;
      const V = S.value !== v.value && S.value !== m.value ? ne(S.position, "%") : void 0;
      return C("div", {
        key: S.value,
        class: G(["v-slider-track__tick", {
          "v-slider-track__tick--filled": S.position >= e.start && S.position <= e.stop,
          "v-slider-track__tick--first": S.value === v.value,
          "v-slider-track__tick--last": S.value === m.value
        }]),
        style: {
          [x.value]: V
        }
      }, [(S.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((O = n["tick-label"]) == null ? void 0 : O.call(n, {
        tick: S,
        index: T
      })) ?? S.label])]);
    }) : []);
    return ae(() => C("div", {
      class: G(["v-slider-track", y.value, e.class]),
      style: te([{
        "--v-slider-track-size": ne(d.value),
        "--v-slider-tick-size": ne(s.value)
      }, e.style])
    }, [C("div", {
      class: G(["v-slider-track__background", p.value, {
        "v-slider-track__background--opacity": !!i.value || !c.value
      }]),
      style: {
        ...A.value,
        ...w.value
      }
    }, null), C("div", {
      class: G(["v-slider-track__fill", h.value]),
      style: {
        ...N.value,
        ...b.value
      }
    }, null), o.value && C("div", {
      class: G(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [U.value])])), {};
  }
}), av = $({
  ...rr(),
  ...Kf(),
  ...or(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), ul = J()({
  name: "VSlider",
  props: av(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    start: (e) => !0,
    end: (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = q(), {
      rtlClasses: r
    } = lt(), l = Zf(e), o = Ee(e, "modelValue", void 0, (k) => l.roundValue(k ?? l.min.value)), {
      min: s,
      max: u,
      mousePressed: c,
      roundValue: d,
      onSliderMousedown: f,
      onSliderTouchstart: v,
      trackContainerRef: m,
      position: g,
      hasLabels: y,
      readonly: h
    } = Qf({
      props: e,
      steps: l,
      onSliderStart: () => {
        a("start", o.value);
      },
      onSliderEnd: (k) => {
        let {
          value: A
        } = k;
        const I = d(A);
        o.value = I, a("end", I);
      },
      onSliderMove: (k) => {
        let {
          value: A
        } = k;
        return o.value = d(A);
      },
      getActiveThumb: () => {
        var k;
        return (k = i.value) == null ? void 0 : k.$el;
      }
    }), {
      isFocused: b,
      focus: p,
      blur: w
    } = lr(e), x = _(() => g(o.value));
    return ae(() => {
      const k = Pn.filterProps(e), A = !!(e.label || n.label || n.prepend);
      return E(Pn, ee({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || y.value,
          "v-slider--focused": b.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, r.value, e.class],
        style: e.style
      }, k, {
        focused: b.value
      }), {
        ...n,
        prepend: A ? (I) => {
          var N, U;
          return C(be, null, [((N = n.label) == null ? void 0 : N.call(n, I)) ?? (e.label ? E(ir, {
            id: I.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (U = n.prepend) == null ? void 0 : U.call(n, I)]);
        } : void 0,
        default: (I) => {
          let {
            id: N,
            messagesId: U
          } = I;
          return C("div", {
            class: "v-slider__container",
            onMousedown: h.value ? void 0 : f,
            onTouchstartPassive: h.value ? void 0 : v
          }, [C("input", {
            id: N.value,
            name: e.name || N.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: o.value
          }, null), E(nv, {
            ref: m,
            start: 0,
            stop: x.value
          }, {
            "tick-label": n["tick-label"]
          }), E(ev, {
            ref: i,
            "aria-describedby": U.value,
            focused: b.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (H) => o.value = H,
            position: x.value,
            elevation: e.elevation,
            onFocus: p,
            onBlur: w,
            ripple: e.ripple,
            name: e.name
          }, {
            "thumb-label": n["thumb-label"]
          })]);
        }
      });
    }), {};
  }
}), iv = $({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...ce()
}, "VColorPickerPreview"), rv = Ct({
  name: "VColorPickerPreview",
  props: iv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = new AbortController();
    Gi(() => a.abort());
    async function i() {
      if (!yr || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const l = await r.open({
          signal: a.signal
        }), o = Nn(Vt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? vn,
          ...o
        });
      } catch {
      }
    }
    return ae(() => {
      var r, l;
      return C("div", {
        class: G(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [yr && C("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [E(mt, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: i
      }, null)]), C("div", {
        class: "v-color-picker-preview__dot"
      }, [C("div", {
        style: {
          background: io(e.color ?? vn)
        }
      }, null)]), C("div", {
        class: "v-color-picker-preview__sliders"
      }, [E(ul, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? vn,
          h: o
        }),
        step: 0,
        min: 0,
        max: 360,
        disabled: e.disabled,
        thumbSize: 14,
        trackSize: 8,
        trackFillColor: "white",
        hideDetails: !0
      }, null), !e.hideAlpha && E(ul, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((l = e.color) == null ? void 0 : l.a) ?? 1,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? vn,
          a: o
        }),
        step: 1 / 256,
        min: 0,
        max: 1,
        disabled: e.disabled,
        thumbSize: 14,
        trackSize: 8,
        trackFillColor: "white",
        hideDetails: !0
      }, null)])]);
    }), {};
  }
}), lv = {
  base: "#f44336",
  lighten5: "#ffebee",
  lighten4: "#ffcdd2",
  lighten3: "#ef9a9a",
  lighten2: "#e57373",
  lighten1: "#ef5350",
  darken1: "#e53935",
  darken2: "#d32f2f",
  darken3: "#c62828",
  darken4: "#b71c1c",
  accent1: "#ff8a80",
  accent2: "#ff5252",
  accent3: "#ff1744",
  accent4: "#d50000"
}, ov = {
  base: "#e91e63",
  lighten5: "#fce4ec",
  lighten4: "#f8bbd0",
  lighten3: "#f48fb1",
  lighten2: "#f06292",
  lighten1: "#ec407a",
  darken1: "#d81b60",
  darken2: "#c2185b",
  darken3: "#ad1457",
  darken4: "#880e4f",
  accent1: "#ff80ab",
  accent2: "#ff4081",
  accent3: "#f50057",
  accent4: "#c51162"
}, sv = {
  base: "#9c27b0",
  lighten5: "#f3e5f5",
  lighten4: "#e1bee7",
  lighten3: "#ce93d8",
  lighten2: "#ba68c8",
  lighten1: "#ab47bc",
  darken1: "#8e24aa",
  darken2: "#7b1fa2",
  darken3: "#6a1b9a",
  darken4: "#4a148c",
  accent1: "#ea80fc",
  accent2: "#e040fb",
  accent3: "#d500f9",
  accent4: "#aa00ff"
}, uv = {
  base: "#673ab7",
  lighten5: "#ede7f6",
  lighten4: "#d1c4e9",
  lighten3: "#b39ddb",
  lighten2: "#9575cd",
  lighten1: "#7e57c2",
  darken1: "#5e35b1",
  darken2: "#512da8",
  darken3: "#4527a0",
  darken4: "#311b92",
  accent1: "#b388ff",
  accent2: "#7c4dff",
  accent3: "#651fff",
  accent4: "#6200ea"
}, cv = {
  base: "#3f51b5",
  lighten5: "#e8eaf6",
  lighten4: "#c5cae9",
  lighten3: "#9fa8da",
  lighten2: "#7986cb",
  lighten1: "#5c6bc0",
  darken1: "#3949ab",
  darken2: "#303f9f",
  darken3: "#283593",
  darken4: "#1a237e",
  accent1: "#8c9eff",
  accent2: "#536dfe",
  accent3: "#3d5afe",
  accent4: "#304ffe"
}, dv = {
  base: "#2196f3",
  lighten5: "#e3f2fd",
  lighten4: "#bbdefb",
  lighten3: "#90caf9",
  lighten2: "#64b5f6",
  lighten1: "#42a5f5",
  darken1: "#1e88e5",
  darken2: "#1976d2",
  darken3: "#1565c0",
  darken4: "#0d47a1",
  accent1: "#82b1ff",
  accent2: "#448aff",
  accent3: "#2979ff",
  accent4: "#2962ff"
}, fv = {
  base: "#03a9f4",
  lighten5: "#e1f5fe",
  lighten4: "#b3e5fc",
  lighten3: "#81d4fa",
  lighten2: "#4fc3f7",
  lighten1: "#29b6f6",
  darken1: "#039be5",
  darken2: "#0288d1",
  darken3: "#0277bd",
  darken4: "#01579b",
  accent1: "#80d8ff",
  accent2: "#40c4ff",
  accent3: "#00b0ff",
  accent4: "#0091ea"
}, vv = {
  base: "#00bcd4",
  lighten5: "#e0f7fa",
  lighten4: "#b2ebf2",
  lighten3: "#80deea",
  lighten2: "#4dd0e1",
  lighten1: "#26c6da",
  darken1: "#00acc1",
  darken2: "#0097a7",
  darken3: "#00838f",
  darken4: "#006064",
  accent1: "#84ffff",
  accent2: "#18ffff",
  accent3: "#00e5ff",
  accent4: "#00b8d4"
}, hv = {
  base: "#009688",
  lighten5: "#e0f2f1",
  lighten4: "#b2dfdb",
  lighten3: "#80cbc4",
  lighten2: "#4db6ac",
  lighten1: "#26a69a",
  darken1: "#00897b",
  darken2: "#00796b",
  darken3: "#00695c",
  darken4: "#004d40",
  accent1: "#a7ffeb",
  accent2: "#64ffda",
  accent3: "#1de9b6",
  accent4: "#00bfa5"
}, mv = {
  base: "#4caf50",
  lighten5: "#e8f5e9",
  lighten4: "#c8e6c9",
  lighten3: "#a5d6a7",
  lighten2: "#81c784",
  lighten1: "#66bb6a",
  darken1: "#43a047",
  darken2: "#388e3c",
  darken3: "#2e7d32",
  darken4: "#1b5e20",
  accent1: "#b9f6ca",
  accent2: "#69f0ae",
  accent3: "#00e676",
  accent4: "#00c853"
}, gv = {
  base: "#8bc34a",
  lighten5: "#f1f8e9",
  lighten4: "#dcedc8",
  lighten3: "#c5e1a5",
  lighten2: "#aed581",
  lighten1: "#9ccc65",
  darken1: "#7cb342",
  darken2: "#689f38",
  darken3: "#558b2f",
  darken4: "#33691e",
  accent1: "#ccff90",
  accent2: "#b2ff59",
  accent3: "#76ff03",
  accent4: "#64dd17"
}, yv = {
  base: "#cddc39",
  lighten5: "#f9fbe7",
  lighten4: "#f0f4c3",
  lighten3: "#e6ee9c",
  lighten2: "#dce775",
  lighten1: "#d4e157",
  darken1: "#c0ca33",
  darken2: "#afb42b",
  darken3: "#9e9d24",
  darken4: "#827717",
  accent1: "#f4ff81",
  accent2: "#eeff41",
  accent3: "#c6ff00",
  accent4: "#aeea00"
}, bv = {
  base: "#ffeb3b",
  lighten5: "#fffde7",
  lighten4: "#fff9c4",
  lighten3: "#fff59d",
  lighten2: "#fff176",
  lighten1: "#ffee58",
  darken1: "#fdd835",
  darken2: "#fbc02d",
  darken3: "#f9a825",
  darken4: "#f57f17",
  accent1: "#ffff8d",
  accent2: "#ffff00",
  accent3: "#ffea00",
  accent4: "#ffd600"
}, pv = {
  base: "#ffc107",
  lighten5: "#fff8e1",
  lighten4: "#ffecb3",
  lighten3: "#ffe082",
  lighten2: "#ffd54f",
  lighten1: "#ffca28",
  darken1: "#ffb300",
  darken2: "#ffa000",
  darken3: "#ff8f00",
  darken4: "#ff6f00",
  accent1: "#ffe57f",
  accent2: "#ffd740",
  accent3: "#ffc400",
  accent4: "#ffab00"
}, wv = {
  base: "#ff9800",
  lighten5: "#fff3e0",
  lighten4: "#ffe0b2",
  lighten3: "#ffcc80",
  lighten2: "#ffb74d",
  lighten1: "#ffa726",
  darken1: "#fb8c00",
  darken2: "#f57c00",
  darken3: "#ef6c00",
  darken4: "#e65100",
  accent1: "#ffd180",
  accent2: "#ffab40",
  accent3: "#ff9100",
  accent4: "#ff6d00"
}, Sv = {
  base: "#ff5722",
  lighten5: "#fbe9e7",
  lighten4: "#ffccbc",
  lighten3: "#ffab91",
  lighten2: "#ff8a65",
  lighten1: "#ff7043",
  darken1: "#f4511e",
  darken2: "#e64a19",
  darken3: "#d84315",
  darken4: "#bf360c",
  accent1: "#ff9e80",
  accent2: "#ff6e40",
  accent3: "#ff3d00",
  accent4: "#dd2c00"
}, kv = {
  base: "#795548",
  lighten5: "#efebe9",
  lighten4: "#d7ccc8",
  lighten3: "#bcaaa4",
  lighten2: "#a1887f",
  lighten1: "#8d6e63",
  darken1: "#6d4c41",
  darken2: "#5d4037",
  darken3: "#4e342e",
  darken4: "#3e2723"
}, Cv = {
  base: "#607d8b",
  lighten5: "#eceff1",
  lighten4: "#cfd8dc",
  lighten3: "#b0bec5",
  lighten2: "#90a4ae",
  lighten1: "#78909c",
  darken1: "#546e7a",
  darken2: "#455a64",
  darken3: "#37474f",
  darken4: "#263238"
}, _v = {
  base: "#9e9e9e",
  lighten5: "#fafafa",
  lighten4: "#f5f5f5",
  lighten3: "#eeeeee",
  lighten2: "#e0e0e0",
  lighten1: "#bdbdbd",
  darken1: "#757575",
  darken2: "#616161",
  darken3: "#424242",
  darken4: "#212121"
}, xv = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, Ev = {
  red: lv,
  pink: ov,
  purple: sv,
  deepPurple: uv,
  indigo: cv,
  blue: dv,
  lightBlue: fv,
  cyan: vv,
  teal: hv,
  green: mv,
  lightGreen: gv,
  lime: yv,
  yellow: bv,
  amber: pv,
  orange: wv,
  deepOrange: Sv,
  brown: kv,
  blueGrey: Cv,
  grey: _v,
  shades: xv
}, Pv = $({
  swatches: {
    type: Array,
    default: () => Av(Ev)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...ce()
}, "VColorPickerSwatches");
function Av(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Tv = Ct({
  name: "VColorPickerSwatches",
  props: Pv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ae(() => C("div", {
      class: G(["v-color-picker-swatches", e.class]),
      style: te([{
        maxHeight: ne(e.maxHeight)
      }, e.style])
    }, [C("div", null, [e.swatches.map((a) => C("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((i) => {
      const r = Vt(i), l = Nn(r), o = ao(r);
      return C("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [C("div", {
        style: {
          background: o
        }
      }, [e.color && dt(e.color, l) ? E(ke, {
        size: "x-small",
        icon: "$success",
        color: Xu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Iv = _a("v-picker-title"), fs = $({
  color: String,
  ...zt(),
  ...ce(),
  ..._t(),
  ...Nt(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...$e(),
  ...Me()
}, "VSheet"), wi = J()({
  name: "VSheet",
  props: fs(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: r
    } = et(() => e.color), {
      borderClasses: l
    } = Wt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Rt(e), {
      locationStyles: u
    } = Pa(e), {
      positionClasses: c
    } = ar(e), {
      roundedClasses: d
    } = st(e);
    return ae(() => E(e.tag, {
      class: G(["v-sheet", a.value, i.value, l.value, s.value, c.value, d.value, e.class]),
      style: te([r.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), vs = $({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...fs()
}, "VPicker"), cl = J()({
  name: "VPicker",
  props: vs(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = et(() => e.color);
    return ae(() => {
      const r = wi.filterProps(e), l = !!(e.title || n.title);
      return E(wi, ee(r, {
        color: e.bgColor,
        class: ["v-picker", {
          "v-picker--divided": e.divided,
          "v-picker--landscape": e.landscape,
          "v-picker--with-actions": !!n.actions
        }, e.class],
        style: e.style
      }), {
        default: () => {
          var o;
          return [!e.hideHeader && C("div", {
            key: "header",
            class: G([a.value]),
            style: te([i.value])
          }, [l && E(Iv, {
            key: "picker-title"
          }, {
            default: () => {
              var s;
              return [((s = n.title) == null ? void 0 : s.call(n)) ?? e.title];
            }
          }), n.header && C("div", {
            class: "v-picker__header"
          }, [n.header()])]), C("div", {
            class: "v-picker__body"
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(He, {
            defaults: {
              VBtn: {
                slim: !0,
                variant: "text"
              }
            }
          }, {
            default: () => [C("div", {
              class: "v-picker__actions"
            }, [n.actions()])]
          })];
        }
      });
    }), {};
  }
}), Vv = Symbol.for("vuetify:date-options");
function Bv(e, t, n) {
  const a = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), i = [t];
  for (let r = 1; r < a; r++) {
    const l = e.addDays(t, r);
    i.push(l);
  }
  return n && i.push(e.endOfDay(n)), i;
}
function Ov(e, t) {
  const n = tn(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return le(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Va() {
  const e = Te(Vv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Rn();
  return Ov(e, t);
}
const Lv = $({
  canvasHeight: {
    type: [String, Number],
    default: 150
  },
  disabled: Boolean,
  dotSize: {
    type: [Number, String],
    default: 10
  },
  hideCanvas: Boolean,
  hideSliders: Boolean,
  hideInputs: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys(en).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(en),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(en).includes(t))
  },
  showSwatches: Boolean,
  swatches: Array,
  swatchesMaxHeight: {
    type: [Number, String],
    default: 150
  },
  modelValue: {
    type: [Object, String]
  },
  ...vs({
    hideHeader: !0
  })
}, "VColorPicker"), Nv = Ct({
  name: "VColorPicker",
  props: Lv(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "mode"), i = q(null), r = Ee(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = Nn(Vt(c));
      } catch (f) {
        return $t(f), null;
      }
      return d;
    }, (c) => c ? $f(c, e.modelValue) : null), l = _(() => r.value ? {
      ...r.value,
      h: i.value ?? r.value.h
    } : null), {
      rtlClasses: o
    } = lt();
    let s = !0;
    le(r, (c) => {
      if (!s) {
        s = !0;
        return;
      }
      c && (i.value = c.h);
    }, {
      immediate: !0
    });
    const u = (c) => {
      s = !1, i.value = c.h, r.value = c;
    };
    return pn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), on({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ae(() => {
      const c = cl.filterProps(e);
      return E(cl, ee(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": io({
            ...l.value ?? vn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => C(be, null, [!e.hideCanvas && E(Ff, {
          key: "canvas",
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled,
          dotSize: e.dotSize,
          width: e.width,
          height: e.canvasHeight
        }, null), (!e.hideSliders || !e.hideInputs) && C("div", {
          key: "controls",
          class: "v-color-picker__controls"
        }, [!e.hideSliders && E(rv, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !a.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && E(qf, {
          key: "edit",
          modes: e.modes,
          mode: a.value,
          "onUpdate:mode": (d) => a.value = d,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && E(Tv, {
          key: "swatches",
          color: l.value,
          "onUpdate:color": u,
          maxHeight: e.swatchesMaxHeight,
          swatches: e.swatches,
          disabled: e.disabled
        }, null)])
      });
    }), {};
  }
}), Rv = _a("v-spacer", "div", "VSpacer"), Dv = $({
  allowedDates: [Array, Function],
  disabled: {
    type: Boolean,
    default: null
  },
  displayValue: null,
  modelValue: Array,
  month: [Number, String],
  max: null,
  min: null,
  showAdjacentMonths: Boolean,
  year: [Number, String],
  weekdays: {
    type: Array,
    default: () => [0, 1, 2, 3, 4, 5, 6]
  },
  weeksInMonth: {
    type: String,
    default: "dynamic"
  },
  firstDayOfWeek: {
    type: [Number, String],
    default: void 0
  }
}, "calendar");
function Mv(e) {
  const t = Va(), n = Ee(e, "modelValue", [], (v) => Je(v).map((m) => t.date(m))), a = _(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Ee(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), r = Ee(e, "month", void 0, (v) => {
    const m = v != null ? Number(v) : t.getMonth(a.value), g = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(g, m);
  }, (v) => t.getMonth(v)), l = _(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((m) => (m + v) % 7);
  }), o = _(() => {
    const v = t.getWeekArray(r.value, e.firstDayOfWeek), m = v.flat(), g = 6 * 7;
    if (e.weeksInMonth === "static" && m.length < g) {
      const y = m[m.length - 1];
      let h = [];
      for (let b = 1; b <= g - m.length; b++)
        h.push(t.addDays(y, b)), b % 7 === 0 && (v.push(h), h = []);
    }
    return v;
  });
  function s(v, m) {
    return v.filter((g) => l.value.includes(t.toJsDate(g).getDay())).map((g, y) => {
      const h = t.toISO(g), b = !t.isSameMonth(g, r.value), p = t.isSameDay(g, t.startOfMonth(r.value)), w = t.isSameDay(g, t.endOfMonth(r.value)), x = t.isSameDay(g, r.value);
      return {
        date: g,
        formatted: t.format(g, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(g),
        isEnd: w,
        isHidden: b && !e.showAdjacentMonths,
        isSame: x,
        isSelected: n.value.some((k) => t.isSameDay(g, k)),
        isStart: p,
        isToday: t.isSameDay(g, m),
        isWeekEnd: y % 7 === 6,
        isWeekStart: y % 7 === 0,
        isoDate: h,
        localized: t.format(g, "dayOfMonth"),
        month: t.getMonth(g),
        year: t.getYear(g)
      };
    });
  }
  const u = _(() => {
    const v = t.startOfWeek(a.value, e.firstDayOfWeek), m = [];
    for (let y = 0; y <= 6; y++)
      m.push(t.addDays(v, y));
    const g = t.date();
    return s(m, g);
  }), c = _(() => {
    const v = o.value.flat(), m = t.date();
    return s(v, m);
  }), d = _(() => o.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
  function f(v) {
    if (e.disabled) return !0;
    const m = t.date(v);
    return e.min && t.isAfter(t.date(e.min), m) || e.max && t.isAfter(m, t.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((g) => t.isSameDay(t.date(g), m)) : typeof e.allowedDates == "function" ? !e.allowedDates(m) : !e.weekdays.includes(t.toJsDate(m).getDay());
  }
  return {
    displayValue: a,
    daysInMonth: c,
    daysInWeek: u,
    genDays: s,
    model: n,
    weeksInMonth: o,
    weekDays: l,
    weekNumbers: d
  };
}
const Fv = $({
  color: String,
  hideWeekdays: Boolean,
  multiple: [Boolean, Number, String],
  showWeek: Boolean,
  transition: {
    type: String,
    default: "picker-transition"
  },
  reverseTransition: {
    type: String,
    default: "picker-reverse-transition"
  },
  ...jt(Dv(), ["displayValue"])
}, "VDatePickerMonth"), Hv = J()({
  name: "VDatePickerMonth",
  props: Fv(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:month": (e) => !0,
    "update:year": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = q(), {
      daysInMonth: r,
      model: l,
      weekNumbers: o
    } = Mv(e), s = Va(), u = oe(), c = oe(), d = oe(!1), f = D(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && l.value.length > 0 && (u.value = l.value[0], l.value.length > 1 && (c.value = l.value[l.value.length - 1]));
    const v = _(() => {
      const h = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return l.value.length >= h;
    });
    le(r, (h, b) => {
      b && (d.value = s.isBefore(h[0].date, b[0].date));
    });
    function m(h) {
      const b = s.startOfDay(h);
      if (l.value.length === 0 ? u.value = void 0 : l.value.length === 1 && (u.value = l.value[0], c.value = void 0), !u.value)
        u.value = b, l.value = [u.value];
      else if (c.value)
        u.value = h, c.value = void 0, l.value = [u.value];
      else {
        if (s.isSameDay(b, u.value)) {
          u.value = void 0, l.value = [];
          return;
        } else s.isBefore(b, u.value) ? (c.value = s.endOfDay(u.value), u.value = b) : c.value = s.endOfDay(b);
        l.value = Bv(s, u.value, c.value);
      }
    }
    function g(h) {
      const b = l.value.findIndex((p) => s.isSameDay(p, h));
      if (b === -1)
        l.value = [...l.value, h];
      else {
        const p = [...l.value];
        p.splice(b, 1), l.value = p;
      }
    }
    function y(h) {
      e.multiple === "range" ? m(h) : e.multiple ? g(h) : l.value = [h];
    }
    ae(() => C("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && C("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && C("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [Qe(" ")]), o.value.map((h) => C("div", {
      class: G(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [h]))]), E(Bt, {
      name: f.value
    }, {
      default: () => {
        var h;
        return [C("div", {
          ref: i,
          key: (h = r.value[0].date) == null ? void 0 : h.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((b) => C("div", {
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [b])), r.value.map((b, p) => {
          var x;
          const w = {
            props: {
              class: "v-date-picker-month__day-btn",
              color: b.isSelected || b.isToday ? e.color : void 0,
              disabled: b.isDisabled,
              icon: !0,
              ripple: !1,
              text: b.localized,
              variant: b.isSelected ? "flat" : b.isToday ? "outlined" : "text",
              onClick: () => y(b.date)
            },
            item: b,
            i: p
          };
          return v.value && !b.isSelected && (b.isDisabled = !0), C("div", {
            class: G(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": b.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": b.isHidden,
              "v-date-picker-month__day--selected": b.isSelected,
              "v-date-picker-month__day--week-end": b.isWeekEnd,
              "v-date-picker-month__day--week-start": b.isWeekStart
            }]),
            "data-v-date": b.isDisabled ? void 0 : b.isoDate
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((x = a.day) == null ? void 0 : x.call(a, w)) ?? E(mt, w.props, null))]);
        })])];
      }
    })]));
  }
}), $v = $({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), Uv = J()({
  name: "VDatePickerMonths",
  props: $v(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), r = Ee(e, "modelValue"), l = _(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), zi(12).map((u) => {
        const c = i.format(s, "monthShort"), d = !!(!o(u) || e.min && i.isAfter(i.startOfMonth(i.date(e.min)), s) || e.max && i.isAfter(s, i.startOfMonth(i.date(e.max))));
        return s = i.getNextMonth(s), {
          isDisabled: d,
          text: c,
          value: u
        };
      });
    });
    vt(() => {
      r.value = r.value ?? i.getMonth(i.date());
    });
    function o(s) {
      return Array.isArray(e.allowedMonths) && e.allowedMonths.length ? e.allowedMonths.includes(s) : typeof e.allowedMonths == "function" ? e.allowedMonths(s) : !0;
    }
    return ae(() => C("div", {
      class: "v-date-picker-months",
      style: {
        height: ne(e.height)
      }
    }, [C("div", {
      class: "v-date-picker-months__content"
    }, [l.value.map((s, u) => {
      var f;
      const c = {
        active: r.value === u,
        color: r.value === u ? e.color : void 0,
        disabled: s.isDisabled,
        rounded: !0,
        text: s.text,
        variant: r.value === s.value ? "flat" : "text",
        onClick: () => d(u)
      };
      function d(v) {
        if (r.value === v) {
          n("update:modelValue", r.value);
          return;
        }
        r.value = v;
      }
      return ((f = a.month) == null ? void 0 : f.call(a, {
        month: s,
        i: u,
        props: c
      })) ?? E(mt, ee({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), Gv = $({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), jv = J()({
  name: "VDatePickerYears",
  props: Gv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), r = Ee(e, "modelValue"), l = _(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), zi(d - c + 1, c).map((v) => {
        const m = i.format(f, "year");
        return f = i.setYear(f, i.getYear(f) + 1), {
          text: m,
          value: v,
          isDisabled: !s(v)
        };
      });
    });
    vt(() => {
      r.value = r.value ?? i.getYear(i.date());
    });
    const o = sa();
    St(async () => {
      var u;
      await Le(), (u = o.el) == null || u.scrollIntoView({
        block: "center"
      });
    });
    function s(u) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(u) : typeof e.allowedYears == "function" ? e.allowedYears(u) : !0;
    }
    return ae(() => C("div", {
      class: "v-date-picker-years",
      style: {
        height: ne(e.height)
      }
    }, [C("div", {
      class: "v-date-picker-years__content"
    }, [l.value.map((u, c) => {
      var f;
      const d = {
        ref: r.value === u.value ? o : void 0,
        active: r.value === u.value,
        color: r.value === u.value ? e.color : void 0,
        rounded: !0,
        text: u.text,
        disabled: u.isDisabled,
        variant: r.value === u.value ? "flat" : "text",
        onClick: () => {
          if (r.value === u.value) {
            n("update:modelValue", r.value);
            return;
          }
          r.value = u.value;
        }
      };
      return ((f = a.year) == null ? void 0 : f.call(a, {
        year: u,
        i: c,
        props: d
      })) ?? E(mt, ee({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), zv = {
  actions: "button@2",
  article: "heading, paragraph",
  avatar: "avatar",
  button: "button",
  card: "image, heading",
  "card-avatar": "image, list-item-avatar",
  chip: "chip",
  "date-picker": "list-item, heading, divider, date-picker-options, date-picker-days, actions",
  "date-picker-options": "text, avatar@2",
  "date-picker-days": "avatar@28",
  divider: "divider",
  heading: "heading",
  image: "image",
  "list-item": "text",
  "list-item-avatar": "avatar, text",
  "list-item-two-line": "sentences",
  "list-item-avatar-two-line": "avatar, sentences",
  "list-item-three-line": "paragraph",
  "list-item-avatar-three-line": "avatar, paragraph",
  ossein: "ossein",
  paragraph: "text@3",
  sentences: "text@2",
  subtitle: "text",
  table: "table-heading, table-thead, table-tbody, table-tfoot",
  "table-heading": "chip, text",
  "table-thead": "heading@6",
  "table-tbody": "table-row-divider@6",
  "table-row-divider": "table-row, divider",
  "table-row": "text@6",
  "table-tfoot": "text@2, avatar@2",
  text: "text"
};
function Wv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return C("div", {
    class: G(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function dl(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => Ba(t));
}
function Ba(e) {
  let t = [];
  if (!e) return t;
  const n = zv[e];
  if (e !== n) {
    if (e.includes(",")) return fl(e);
    if (e.includes("@")) return dl(e);
    n.includes(",") ? t = fl(n) : n.includes("@") ? t = dl(n) : n && t.push(Ba(n));
  }
  return [Wv(e, t)];
}
function fl(e) {
  return e.replace(/\s/g, "").split(",").map(Ba);
}
const qv = $({
  boilerplate: Boolean,
  color: String,
  loading: Boolean,
  loadingText: {
    type: String,
    default: "$vuetify.loading"
  },
  type: {
    type: [String, Array],
    default: "ossein"
  },
  ..._t(),
  ...Nt(),
  ...Me()
}, "VSkeletonLoader"), Xv = J()({
  name: "VSkeletonLoader",
  props: qv(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = et(() => e.color), {
      dimensionStyles: r
    } = xt(e), {
      elevationClasses: l
    } = Rt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Rn(), u = _(() => Ba(Je(e.type).join(",")));
    return ae(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return C("div", ee({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, a.value, l.value],
        style: [i.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Yv = $({
  id: String,
  interactive: Boolean,
  text: String,
  ...jt(vr({
    closeOnBack: !1,
    location: "end",
    locationStrategy: "connected",
    eager: !0,
    minWidth: 0,
    offset: 10,
    openOnClick: !1,
    openOnHover: !0,
    origin: "auto",
    scrim: !1,
    scrollStrategy: "reposition",
    transition: null
  }), ["absolute", "persistent"])
}, "VTooltip"), Kv = J()({
  name: "VTooltip",
  props: Yv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      scopeId: i
    } = fr(), r = Gt(), l = D(() => e.id || `v-tooltip-${r}`), o = q(), s = _(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = _(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = D(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = _(() => ee({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ae(() => {
      const f = ma.filterProps(e);
      return E(ma, ee({
        ref: o,
        class: ["v-tooltip", {
          "v-tooltip--interactive": e.interactive
        }, e.class],
        style: e.style,
        id: l.value
      }, f, {
        modelValue: a.value,
        "onUpdate:modelValue": (v) => a.value = v,
        transition: c.value,
        absolute: !0,
        location: s.value,
        origin: u.value,
        persistent: !0,
        role: "tooltip",
        activatorProps: d.value,
        _disableGlobalStack: !0
      }, i), {
        activator: n.activator,
        default: function() {
          var y;
          for (var v = arguments.length, m = new Array(v), g = 0; g < v; g++)
            m[g] = arguments[g];
          return ((y = n.default) == null ? void 0 : y.call(n, ...m)) ?? e.text;
        }
      });
    }), Ia({}, o);
  }
}), Zv = { class: "d-flex" }, Qv = { class: "gs-alert-bar__content" }, Jv = { class: "gs-alert-bar__icon" }, eh = { class: "d-flex flex-column" }, th = ["innerHTML"], nh = ["innerHTML"], ah = /* @__PURE__ */ Pe({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = _(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (a, i) => (z(), Z("div", {
      class: G(n.value),
      role: "alert"
    }, [
      C("div", Zv, [
        C("div", Qv, [
          C("div", Jv, [
            E(pe(ke), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", eh, [
            e.title ? (z(), Z("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, th)) : _e("", !0),
            C("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, nh)
          ])
        ])
      ])
    ], 2));
  }
}), Fe = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, i] of t)
    n[a] = i;
  return n;
}, ih = /* @__PURE__ */ Fe(ah, [["__scopeId", "data-v-5fb92636"]]), rh = {
  key: 1,
  class: "text"
}, lh = /* @__PURE__ */ Pe({
  __name: "GsButton",
  props: {
    tag: { default: "button" },
    type: { default: "primary" },
    size: {},
    icon: {},
    disabled: { type: Boolean },
    loading: { type: Boolean },
    fullWidth: { type: Boolean },
    href: {},
    width: {},
    target: { default: "_self" }
  },
  setup(e) {
    const t = e, n = _(() => t.href ? "a" : t.tag || "button"), a = _(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), i = _(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), r = _(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (l, o) => je((z(), Ie(Ln(n.value), {
      class: G(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: he(() => [
        t.icon && !t.loading ? (z(), Ie(pe(ke), {
          key: 0,
          class: "icon"
        }, {
          default: he(() => [
            Qe(de(t.icon), 1)
          ]),
          _: 1
        })) : _e("", !0),
        l.$slots.default ? (z(), Z("span", rh, [
          Be(l.$slots, "default", {}, void 0, !0)
        ])) : _e("", !0),
        t.loading ? (z(), Ie(pe(xo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : _e("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [at, a.value]
    ]);
  }
}), oh = /* @__PURE__ */ Fe(lh, [["__scopeId", "data-v-c9c252f8"]]);
var sh = Object.defineProperty, uh = Object.defineProperties, ch = Object.getOwnPropertyDescriptors, ga = Object.getOwnPropertySymbols, hs = Object.prototype.hasOwnProperty, ms = Object.prototype.propertyIsEnumerable, vl = (e, t, n) => t in e ? sh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    hs.call(t, n) && vl(e, n, t[n]);
  if (ga)
    for (var n of ga(t))
      ms.call(t, n) && vl(e, n, t[n]);
  return e;
}, dh = (e, t) => uh(e, ch(t)), gs = (e, t) => {
  var n = {};
  for (var a in e)
    hs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ga)
    for (var a of ga(e))
      t.indexOf(a) < 0 && ms.call(e, a) && (n[a] = e[a]);
  return n;
}, hl;
function fh(e, t) {
  for (var n = 0; n < t.length; n++) {
    const a = t[n];
    if (typeof a != "string" && !Array.isArray(a)) {
      for (const i in a)
        if (i !== "default" && !(i in e)) {
          const r = Object.getOwnPropertyDescriptor(a, i);
          r && Object.defineProperty(e, i, r.get ? r : {
            enumerable: !0,
            get: () => a[i]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function Oa(e) {
  return !!(e && typeof e.then == "function");
}
function ea(e, t) {
  return Oa(e) ? Promise.resolve(e).then(t) : t(e);
}
function Ya(e, t, n) {
  function a(i) {
    const r = t(i);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const i = n();
    return Oa(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function ml(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function vh(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function ys(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ut(e) {
  return ys(e) || [];
}
function hh(e, t) {
  return vh(t) ? ut(t == null ? void 0 : t[e]) : ut(t);
}
function Si(e) {
  return Array.from(new Set(e));
}
function bs(e) {
  return e && e.replace(/\/+$/, "");
}
function mh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const gh = (e, t) => fetch(e, t);
function yh(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const ps = (e = gh) => (t, n) => {
  let a = yh(n == null ? void 0 : n.headers);
  return a["x-api-key"] && (a = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, a)), e(t, Object.assign(Object.assign({}, n), { headers: a }));
};
function At(e) {
  let t = [];
  return Object.freeze({
    listen(n) {
      const a = (i) => {
        n(i);
      };
      return t.push(a), {
        unsubscribe() {
          t = t.filter((i) => a !== i);
        }
      };
    },
    emit(n) {
      e() && t.forEach((a) => a({ value: n }));
    }
  });
}
function bh(e, t, n) {
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  function r(s) {
    const u = new Set(t());
    i.forEach((c) => {
      (s === void 0 || (s == null ? void 0 : s.findIndex((f) => u.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let l = [];
  function o() {
    if (l.length === 0)
      return;
    const s = l;
    l = [], a.forEach((d) => {
      d({ value: void 0 });
    });
    let u = /* @__PURE__ */ new Set();
    s.forEach((d) => {
      d === void 0 ? u = void 0 : u !== void 0 && d.forEach((f) => u.add(f));
    });
    const c = u ? Array.from(u.keys()) : void 0;
    r(c);
  }
  return Object.freeze({
    emit(s, u) {
      e() && (l.push(s), u ? setTimeout(o, 0) : o());
    },
    listen(s) {
      return a.add(s), {
        unsubscribe: () => {
          a.delete(s);
        }
      };
    },
    listenSome(s) {
      const u = {
        fn: (d) => {
          s(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      i.add(u);
      const c = {
        unsubscribe: () => {
          i.delete(u);
        },
        subscribeNs: (d) => (ut(d).forEach((f) => u.namespaces.add(f)), d === void 0 && u.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function ph(e, t) {
  let n = !0;
  function a() {
    return n;
  }
  const i = Object.freeze({
    onPendingLanguageChange: At(a),
    onLanguageChange: At(a),
    onLoadingChange: At(a),
    onFetchingChange: At(a),
    onInitialLoaded: At(a),
    onRunningChange: At(a),
    onCacheChange: At(a),
    onUpdate: bh(a, e, t),
    onPermanentChange: At(a),
    onError: At(a),
    setEmitterActive(r) {
      n = r;
    },
    on: (r, l) => {
      switch (r) {
        case "pendingLanguage":
          return i.onPendingLanguageChange.listen(l);
        case "language":
          return i.onLanguageChange.listen(l);
        case "loading":
          return i.onLoadingChange.listen(l);
        case "fetching":
          return i.onFetchingChange.listen(l);
        case "initialLoad":
          return i.onInitialLoaded.listen(l);
        case "running":
          return i.onRunningChange.listen(l);
        case "cache":
          return i.onCacheChange.listen(l);
        case "update":
          return i.onUpdate.listen(l);
        case "permanentChange":
          return i.onPermanentChange.listen(l);
        case "error":
          return i.onError.listen(l);
      }
    }
  });
  return i.onInitialLoaded.listen(() => i.onUpdate.emit()), i.onLanguageChange.listen(() => i.onUpdate.emit()), i.onCacheChange.listen(({ value: r }) => i.onUpdate.emit([r.namespace], !0)), i;
}
class gl extends Error {
  constructor(t, n, a = !1) {
    const { language: i, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = a, this.name = "RecordFetchError", this.language = i, this.namespace = r;
  }
}
class wh extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class yl extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const ws = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        ws(a).forEach((i, r) => {
          t.set(n + "." + r, i);
        });
        return;
      }
      t.set(n, a);
    }
  }), t;
}, Cn = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, Tt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Sh(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, y, h) {
    const b = Tt(g);
    s.set(b, {
      data: ws(y),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function y(p) {
      const w = new gl(g, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const h = t(g);
    if (Oa(h)) {
      const p = await h.catch(y);
      if (p !== void 0)
        return p;
    }
    const b = u[Tt(g)];
    if (typeof b == "function")
      try {
        return await b();
      } catch (p) {
        y(p);
      }
    else
      return b;
  }
  async function v(g, y) {
    let h;
    if (y)
      try {
        h = await n(g);
      } catch (b) {
        const p = new gl(g, b, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(g)), h;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([y, h]) => {
        if (typeof h != "function") {
          const b = Cn(y), p = s.get(y);
          (!p || p.version === 0) && d(b, h, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(g, y) {
      d(g, y, c);
    },
    exists(g, y = !1) {
      const h = s.get(Tt(g));
      return h && y ? h.version === c : !!h;
    },
    getRecord(g) {
      var y;
      return (y = s.get(Tt(a(g)))) === null || y === void 0 ? void 0 : y.data;
    },
    getTranslation(g, y) {
      var h;
      return (h = s.get(Tt(g))) === null || h === void 0 ? void 0 : h.data.get(y);
    },
    getTranslationNs(g, y, h) {
      var b;
      for (const p of g)
        for (const w of y) {
          const x = (b = s.get(Tt({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (x != null)
            return [p];
        }
      return Si(g);
    },
    getTranslationFallback(g, y, h) {
      var b;
      for (const p of g)
        for (const w of y) {
          const x = (b = s.get(Tt({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (x != null)
            return x;
        }
    },
    changeTranslation(g, y, h) {
      var b;
      const p = (b = s.get(Tt(g))) === null || b === void 0 ? void 0 : b.data;
      p == null || p.set(y, h), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: y }));
    },
    isFetching(g) {
      if (i())
        return !0;
      if (g === void 0)
        return o.size > 0;
      const y = ut(g);
      return !!Array.from(o.keys()).find((h) => y.includes(Cn(h).namespace));
    },
    isLoading(g, y) {
      const h = ut(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = Cn(b);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, y) {
      const h = g.map((p) => {
        const w = a(p), x = Tt(w), k = o.get(x);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: w,
            cacheKey: x
          };
        const A = v(w, y) || Promise.resolve(void 0);
        return o.set(x, A), {
          new: !0,
          promise: A,
          keyObject: w,
          cacheKey: x
        };
      });
      r.notify(), l.notify();
      const b = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, w) => {
        const x = o.get(p.cacheKey) !== p.promise;
        if (p.new && !x) {
          o.delete(p.cacheKey);
          const k = b[w];
          k ? m.addRecord(p.keyObject, k) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, Cn(y)), { data: h.data }));
    }
  });
  return m;
}
function Ss(e, t) {
  var n = {};
  for (var a in e)
    Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
const kh = {
  tagAttributes: {
    textarea: ["placeholder"],
    input: ["value", "placeholder"],
    img: ["alt"],
    "*": ["aria-label", "title"]
  },
  restrictedElements: ["script", "style"],
  highlightKeys: ["Alt"],
  highlightColor: "rgb(255, 0, 0)",
  highlightWidth: 5,
  inputPrefix: "%-%tolgee:",
  inputSuffix: "%-%",
  passToParent: ["option", "optgroup"],
  fullKeyEncode: !1
}, ki = "invalid", Ch = "https://app.tolgee.io", _h = ({ key: e }) => e, xh = {
  defaultNs: "",
  observerOptions: kh,
  observerType: "invisible",
  onFormatError: ki,
  apiUrl: Ch,
  fetch: ps(),
  onTranslationMissing: _h
}, Ci = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function bl(e, t) {
  const n = Ci(xh, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = bs(n.apiUrl), e != null && e.fetch && (n.fetch = ps(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Eh(e, t, n, a, i, r, l, o) {
  const s = {
    ui: void 0
  }, u = {
    formatters: [],
    finalFormatter: void 0,
    observer: void 0,
    devBackend: void 0,
    backends: [],
    ui: void 0,
    languageDetector: void 0,
    languageStorage: void 0
  }, c = async ({ keysAndDefaults: S, target: T }) => {
    var V;
    const O = S.map(({ key: F, ns: K, defaultValue: re }) => ({
      key: F,
      defaultValue: re,
      fallbackNamespaces: a(K),
      namespace: i({ key: F, ns: K })[0],
      translation: r({
        key: F,
        ns: K
      })
    }));
    (V = u.ui) === null || V === void 0 || V.handleElementClick(O, T);
  }, d = (S, T) => {
    var V;
    return ((V = u.observer) === null || V === void 0 ? void 0 : V.findPositions(S, T)) || [];
  };
  function f(S) {
    const T = r({
      key: S.key,
      ns: S.ns
    });
    return H.formatTranslation(Object.assign(Object.assign({}, S), { translation: T, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function m(S) {
    u.observer = S == null ? void 0 : S();
  }
  function g() {
    return !!u.observer;
  }
  function y(S) {
    S && u.formatters.push(S);
  }
  function h(S) {
    u.finalFormatter = S;
  }
  function b(S) {
    s.ui = S;
  }
  function p() {
    return !!s.ui;
  }
  function w(S) {
    u.languageStorage = S;
  }
  function x(S) {
    u.languageDetector = S;
  }
  function k() {
    return Ya(o.onError, (S) => new yl("Tolgee: Failed to load language", S), () => {
      var S;
      return (S = u.languageStorage) === null || S === void 0 ? void 0 : S.getLanguage(v());
    });
  }
  function A() {
    if (!u.languageDetector)
      return;
    const S = n();
    return Ya(o.onError, (T) => new wh("Tolgee: Failed to detect language", T), () => {
      var T;
      return (T = u.languageDetector) === null || T === void 0 ? void 0 : T.getLanguage(Object.assign({ availableLanguages: S }, v()));
    });
  }
  function I(S) {
    S && u.backends.push(S);
  }
  function N(S) {
    u.devBackend = S;
  }
  function U(S, T) {
    const V = Object.freeze({
      setFinalFormatter: h,
      addFormatter: y,
      setObserver: m,
      hasObserver: g,
      setUi: b,
      hasUi: p,
      setDevBackend: N,
      addBackend: I,
      setLanguageDetector: x,
      setLanguageStorage: w
    });
    T(S, V);
  }
  const H = Object.freeze({
    addPlugin: U,
    findPositions: d,
    run() {
      var S, T;
      const { apiKey: V, apiUrl: O, projectId: F, observerOptions: K, tagNewKeys: re, filterTag: fe } = t();
      u.ui = (S = s.ui) === null || S === void 0 ? void 0 : S.call(s, {
        apiKey: V,
        apiUrl: O,
        projectId: F,
        highlight: H.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (B) => o.onPermanentChange.emit(B),
        tagNewKeys: re,
        filterTag: fe
      }), (T = u.observer) === null || T === void 0 || T.run({
        mouseHighlight: !0,
        options: K,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var S;
      u.ui = void 0, (S = u.observer) === null || S === void 0 || S.stop();
    },
    getLanguageStorage() {
      return u.languageStorage;
    },
    getInitialLanguage() {
      const S = n(), T = k();
      return ea(T, (V) => (!S || S.includes(V)) && V ? V : A());
    },
    setStoredLanguage(S) {
      return Ya(o.onError, (T) => new yl("Tolgee: Failed to store language", T), () => {
        var T;
        return (T = u.languageStorage) === null || T === void 0 ? void 0 : T.setLanguage(S, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: S, namespace: T }) => {
      for (const V of u.backends) {
        const O = await V.getRecord(Object.assign({
          language: S,
          namespace: T
        }, v()));
        if (O !== void 0)
          return O;
      }
    },
    getBackendDevRecord: async ({ language: S, namespace: T }) => {
      var V;
      const { apiKey: O, apiUrl: F, projectId: K, filterTag: re } = t();
      return (V = u.devBackend) === null || V === void 0 ? void 0 : V.getRecord(Object.assign({
        apiKey: O,
        apiUrl: F,
        projectId: K,
        language: S,
        namespace: T,
        filterTag: re
      }, v()));
    },
    getLanguageDetector() {
      return u.languageDetector;
    },
    retranslate() {
      var S;
      (S = u.observer) === null || S === void 0 || S.retranslate();
    },
    highlight: (S, T) => {
      var V, O;
      return ((O = (V = u.observer) === null || V === void 0 ? void 0 : V.highlight) === null || O === void 0 ? void 0 : O.call(V, S, T)) || { unhighlight() {
      } };
    },
    unwrap(S) {
      var T;
      return u.observer ? (T = u.observer) === null || T === void 0 ? void 0 : T.unwrap(S) : { text: S, keys: [] };
    },
    wrap(S) {
      var T;
      return u.observer ? (T = u.observer) === null || T === void 0 ? void 0 : T.wrap(S) : S.translation;
    },
    hasDevBackend() {
      return !!H.getDevBackend();
    },
    formatTranslation(S) {
      var T, { formatEnabled: V } = S, O = Ss(S, ["formatEnabled"]);
      const { key: F, translation: K, defaultValue: re, noWrap: fe, params: B, ns: P, orEmpty: L } = O, R = K ?? re;
      let Y = "";
      K == null && (Y = t().onTranslationMissing(O));
      let X = R ?? (L ? "" : Y);
      const W = e(), j = V || !(!((T = u.observer) === null || T === void 0) && T.outputNotFormattable), ue = (ve) => u.observer && !fe ? u.observer.wrap({
        key: F,
        translation: ve,
        defaultValue: re,
        params: B,
        ns: P
      }) : ve;
      X = ue(X);
      try {
        if (R && W && j)
          for (const ve of u.formatters)
            X = ve.format({
              translation: X,
              language: W,
              params: B
            });
        u.finalFormatter && R && W && j && (X = u.finalFormatter.format({
          translation: X,
          language: W,
          params: B
        }));
      } catch (ve) {
        console.error(ve);
        const Ve = mh(ve) || ki, Ce = t().onFormatError, me = typeof Ce;
        me === "string" ? X = Ce : me === "function" ? X = Ce(Ve, O) : X = ki, X = ue(X);
      }
      return X;
    }
  });
  return H;
}
const pl = (e, t, n) => {
  let a = e;
  return Object.freeze({
    init(i) {
      a = i;
    },
    notify() {
      const i = t();
      a !== i && n(i), a = i;
    }
  });
};
function Ph(e, t, n) {
  let a = bl(), i;
  const r = Object.freeze({
    init(l) {
      a = bl(l, a);
    },
    isRunning() {
      return a.isRunning;
    },
    setRunning(l) {
      a.isRunning !== l && (a.isRunning = l, n.emit(l));
    },
    isInitialLoading() {
      return a.isInitialLoading;
    },
    setInitialLoading(l) {
      a.isInitialLoading = l;
    },
    getLanguage() {
      return a.language || a.initialOptions.language;
    },
    setLanguage(l) {
      a.language !== l && (a.language = l, e.emit(l));
    },
    getPendingLanguage() {
      return a.pendingLanguage || r.getLanguage();
    },
    setPendingLanguage(l) {
      a.pendingLanguage !== l && (a.pendingLanguage = l, t.emit(l));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, a.initialOptions), i);
    },
    addActiveNs(l) {
      ut(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 ? a.activeNamespaces.set(s, u + 1) : a.activeNamespaces.set(s, 1);
      });
    },
    removeActiveNs(l) {
      ut(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 && u > 1 ? a.activeNamespaces.set(s, u - 1) : a.activeNamespaces.delete(s);
      });
    },
    getRequiredNamespaces() {
      return Si([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...ut(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(l) {
      const o = l || r.getLanguage();
      return o ? Si([
        o,
        ...hh(o, a.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return ut(a.initialOptions.fallbackNs);
    },
    getDefaultNs(l) {
      return l === void 0 ? a.initialOptions.defaultNs : l;
    },
    getAvailableLanguages() {
      if (a.initialOptions.availableLanguages)
        return a.initialOptions.availableLanguages;
      if (a.initialOptions.staticData) {
        const l = Object.keys(a.initialOptions.staticData).map((o) => Cn(o).language);
        return Array.from(new Set(l));
      }
    },
    withDefaultNs(l) {
      return {
        namespace: l.namespace === void 0 ? r.getInitialOptions().defaultNs : l.namespace,
        language: l.language
      };
    },
    overrideCredentials(l) {
      l ? i = Object.assign(Object.assign({}, l), { apiUrl: bs(l.apiUrl) }) : i = void 0;
    }
  });
  return r;
}
function Ah(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: r } = e, l = Ss(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: r
  }), { params: Object.assign({}, l) });
}
const ya = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Ah(a)), n)), n;
};
function Th({ options: e }) {
  const t = ph(s, u), n = pl(!1, () => l.isFetching(), t.onFetchingChange.emit), a = pl(!1, () => x.isLoading(), t.onLoadingChange.emit), i = Ph(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = Eh(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, h, f, t), l = Sh(t, r.getBackendRecord, r.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
  e && v(e);
  let o;
  t.onUpdate.listen(() => {
    i.isRunning() && r.retranslate();
  });
  function s() {
    return i.getFallbackNs();
  }
  function u(k) {
    return i.getDefaultNs(k);
  }
  function c(k) {
    return [...ut(u(k)), ...s()];
  }
  function d(k) {
    return [
      ...ut(k ?? u()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(k, A, I) {
    const N = i.withDefaultNs(k), U = l.getTranslation(N, A);
    return l.changeTranslation(N, A, I), {
      revert() {
        l.changeTranslation(N, A, U);
      }
    };
  }
  function v(k) {
    i.init(k), l.addStaticData(i.getInitialOptions().staticData);
  }
  function m(k, A) {
    const I = i.getFallbackLangs(k), N = d(A), U = [];
    return I.forEach((H) => {
      N.forEach((S) => {
        l.exists({ language: H, namespace: S }, !0) || U.push({ language: H, namespace: S });
      });
    }), U;
  }
  function g(k, A) {
    const I = m(k, A);
    if (I.length)
      return ea(x.loadRecords(I), () => {
      });
  }
  function y({ key: k, ns: A }) {
    const I = i.getFallbackLangs(), N = c(A ?? void 0);
    return l.getTranslationNs(N, I, k);
  }
  function h({ key: k, ns: A, language: I }) {
    const N = c(A ?? void 0), U = i.getFallbackLangs(I);
    return l.getTranslationFallback(N, U, k);
  }
  function b() {
    const k = ea(p(), () => g());
    if (Oa(k))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(k).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const A = r.getInitialLanguage();
    return ea(A, (I) => {
      const N = I || i.getInitialOptions().defaultLanguage;
      N && i.setLanguage(N);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(ml("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(ml(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
    init: v,
    getTranslation: h,
    changeTranslation: f,
    getTranslationNs: y,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(k) {
      i.getPendingLanguage() === k && i.getLanguage() === k || (i.setPendingLanguage(k), i.isRunning() && await g(k), k === i.getPendingLanguage() && (i.setLanguage(k), await r.setStoredLanguage(k)));
    },
    async addActiveNs(k, A) {
      A || i.addActiveNs(k), i.isRunning() && await g(void 0, k);
    },
    loadRecords(k) {
      return l.loadRecords(k, x.isDev());
    },
    async loadRecord(k) {
      return (await x.loadRecords([k]))[0];
    },
    isLoading(k) {
      return l.isLoading(i.getLanguage(), k);
    },
    isLoaded(k) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const I = i.getFallbackLangs(A), N = d(k), U = [];
      return I.forEach((H) => {
        N.forEach((S) => {
          l.exists({ language: H, namespace: S }) || U.push({ language: H, namespace: S });
        });
      }), U.length === 0;
    },
    t: (...k) => {
      const A = ya(...k), I = h(A);
      return r.formatTranslation(Object.assign(Object.assign({}, A), { translation: I }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return w(), i.isRunning() || (i.setRunning(!0), r.run(), o = b()), Promise.resolve(o);
    },
    stop() {
      i.isRunning() && (r.stop(), i.setRunning(!1));
    }
  }));
  return x;
}
function Ih(e) {
  const t = Th({
    options: e
  });
  t.isDev() && t.invalidate();
  function n(i) {
    const r = t.isRunning();
    r && t.stop(), i(), t.isDev() && t.invalidate(), r && t.run();
  }
  const a = Object.freeze({
    /**
     * Listen to tolgee events.
     */
    on: t.on,
    /**
     * Listen for specific namespaces changes.
     *
     * ```
     * const sub = tolgee.onUpdate(handler)
     *
     * // subscribe to selected namespace
     * sub.subscribeNs(['common'])
     *
     * // unsubscribe
     * sub.unsubscribe()
     * ```
     */
    onNsUpdate: t.onUpdate.listenSome,
    /**
     * Turn off/on events emitting. Is on by default.
     */
    setEmitterActive: t.setEmitterActive,
    /**
     * @return current language if set.
     */
    getLanguage: t.getLanguage,
    /**
     * `pendingLanguage` represents language which is currently being loaded.
     * @return current `pendingLanguage` if set.
     */
    getPendingLanguage: t.getPendingLanguage,
    /**
     * Change current language.
     * - if not running sets `pendingLanguage`, `language` to the new value
     * - if running sets `pendingLanguage` to the value, fetches necessary data and then changes `language`
     *
     * @return Promise which is resolved when `language` is changed.
     */
    changeLanguage: t.changeLanguage,
    /**
     * Temporarily change translation in cache.
     * @return object with revert method.
     */
    changeTranslation: t.changeTranslation,
    /**
     * Adds namespace(s) list of active namespaces. And if tolgee is running, loads required data.
     */
    addActiveNs: t.addActiveNs,
    /**
     * Remove namespace(s) from active namespaces.
     *
     * Tolgee internally counts how many times was each active namespace added,
     * so this method will remove namespace only if the counter goes down to 0.
     */
    removeActiveNs: t.removeActiveNs,
    /**
     * Manually load multiple records from `Backend` (or `DevBackend` when in dev mode)
     *
     * It loads data together and adds them to cache in one operation, to prevent partly loaded state.
     */
    loadRecords: t.loadRecords,
    /**
     * Manually load record from `Backend` (or `DevBackend` when in dev mode)
     */
    loadRecord: t.loadRecord,
    /**
     * Prefill static data
     */
    addStaticData: t.addStaticData,
    /**
     * Get record from cache.
     */
    getRecord: t.getRecord,
    /**
     * Get all records from cache.
     */
    getAllRecords: t.getAllRecords,
    /**
     * @param ns optional list of namespaces that you are interested in
     * @return `true` if there are data that need to be fetched.
     */
    isLoaded: t.isLoaded,
    /**
     * Returns records needed for instance to be `loaded`
     */
    getRequiredRecords: t.getRequiredRecords,
    /**
     * @return `true` if tolgee is loading initial data (triggered by `run`).
     */
    isInitialLoading: t.isInitialLoading,
    /**
     * @param ns optional list of namespaces that you are interested in
     * @return `true` if tolgee is loading some translations for the first time.
     */
    isLoading: t.isLoading,
    /**
     * @param ns optional list of namespaces that you are interested in
     * @return `true` if tolgee is fetching some translations.
     */
    isFetching: t.isFetching,
    /**
     * @return `true` if tolgee is running.
     */
    isRunning: t.isRunning,
    /**
     * Changes internal state to running: true and loads initial files.
     * Runs runnable plugins mainly Observer if present.
     */
    run: t.run,
    /**
     * Changes internal state to running: false and stops runnable plugins.
     */
    stop: t.stop,
    /**
     * Returns translated and formatted key.
     * If Observer is present and tolgee is running, wraps result to be identifiable in the DOM.
     */
    t: t.t,
    /**
     * Highlight keys that match selection.
     */
    highlight: t.highlight,
    /**
     * Find positions of keys in the DOM.
     */
    findPositions: t.findPositions,
    /**
     * @return current Tolgee options.
     */
    getInitialOptions: t.getInitialOptions,
    /**
     * Tolgee is in dev mode if `DevTools` plugin is used and `apiKey` + `apiUrl` are specified.
     * @return `true` if tolgee is in dev mode.
     */
    isDev: t.isDev,
    /**
     * Wraps translation if there is `Observer` plugin
     */
    wrap: t.wrap,
    /**
     * Unwrap translation
     */
    unwrap: t.unwrap,
    /**
     * Override creadentials passed on initialization.
     *
     * When called in running state, tolgee stops and runs again.
     */
    overrideCredentials(i) {
      n(() => t.overrideCredentials(i));
    },
    /**
     * Add tolgee plugin after initialization.
     *
     * When called in running state, tolgee stops and runs again.
     */
    addPlugin(i) {
      i && n(() => t.addPlugin(a, i));
    },
    /**
     * Updates options after instance creation. Extends existing options,
     * so it only changes the fields, that are listed.
     *
     * When called in running state, tolgee stops and runs again.
     */
    updateOptions(i) {
      i && n(() => t.init(i));
    }
  });
  return a;
}
const Vh = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Ci(e.options, n), t;
    },
    init(n) {
      const a = Ih(Ci(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, ks = 0, _i = 1, Bh = 2;
let Oh = class extends Error {
  constructor(t, n, a) {
    let i, r = "";
    t === ks ? i = "Empty parameter" : t === _i ? (i = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function wl(e) {
  return /\s/.test(e);
}
const Mt = 0, xi = 1, ta = 2, Ka = 3, Za = 4, Lh = /* @__PURE__ */ new Set([
  ta,
  xi,
  Mt
]), Ei = "'", Nh = /* @__PURE__ */ new Set(["{", "}", Ei]), Rh = (e) => /[0-9a-zA-Z_]/.test(e);
function Dh(e) {
  let t = Mt, n = "", a = "", i = "";
  const r = [], l = [];
  let o = 0;
  function s(f) {
    throw new Oh(f, o, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    Rh(i) || s(_i), a += i;
  }, d = () => {
    a === "" && s(ks), l.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case Mt:
        i === Ei ? (n += i, t = xi) : i === "{" ? (u(), t = Ka) : (n += i, t = Mt);
        break;
      case xi:
        Nh.has(i) ? (n = n.slice(0, -1) + i, t = ta) : (n += i, t = Mt);
        break;
      case ta:
        i === Ei ? t = Mt : (n += i, t = ta);
        break;
      case Ka:
        i === "}" ? (d(), t = Mt) : wl(i) ? a !== "" && (d(), t = Za) : (c(), t = Ka);
        break;
      case Za:
        i == "}" ? t = Mt : wl(i) ? t = Za : s(_i);
    }
  return Lh.has(t) || s(Bh), u(), [r, l];
}
function Mh(e, t) {
  const [n, a] = Dh(e), i = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const l = t == null ? void 0 : t[a[r - 1]];
    if (l === void 0)
      throw new Error(`Missing parameter "${a[r - 1]}" in "${e}"`);
    i.push(String(l)), i.push(n[r]);
  }
  return i.join("");
}
function Fh() {
  return {
    format: ({ translation: e, params: t }) => Mh(e, t)
  };
}
const Hh = () => (e, t) => (t.setFinalFormatter(Fh()), e);
var Qa = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Sl = {};
(function(e) {
  function t(h, b) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(b);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function a(h) {
    for (var b = 0, p = Math.min(256 * 256, h.length + 1), w = new Uint16Array(p), x = [], k = 0; ; ) {
      var A = b < h.length;
      if (!A || k >= p - 1) {
        var I = w.subarray(0, k), N = I;
        if (x.push(String.fromCharCode.apply(null, N)), !A)
          return x.join("");
        h = h.subarray(b), b = 0, k = 0;
      }
      var U = h[b++];
      if ((U & 128) === 0)
        w[k++] = U;
      else if ((U & 224) === 192) {
        var H = h[b++] & 63;
        w[k++] = (U & 31) << 6 | H;
      } else if ((U & 240) === 224) {
        var H = h[b++] & 63, S = h[b++] & 63;
        w[k++] = (U & 31) << 12 | H << 6 | S;
      } else if ((U & 248) === 240) {
        var H = h[b++] & 63, S = h[b++] & 63, T = h[b++] & 63, V = (U & 7) << 18 | H << 12 | S << 6 | T;
        V > 65535 && (V -= 65536, w[k++] = V >>> 10 & 1023 | 55296, V = 56320 | V & 1023), w[k++] = V;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, w = 0, x = Math.max(32, p + (p >>> 1) + 7), k = new Uint8Array(x >>> 3 << 3); b < p; ) {
      var A = h.charCodeAt(b++);
      if (A >= 55296 && A <= 56319) {
        if (b < p) {
          var I = h.charCodeAt(b);
          (I & 64512) === 56320 && (++b, A = ((A & 1023) << 10) + (I & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (w + 4 > k.length) {
        x += 8, x *= 1 + b / h.length * 2, x = x >>> 3 << 3;
        var N = new Uint8Array(x);
        N.set(k), k = N;
      }
      if ((A & 4294967168) === 0) {
        k[w++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        k[w++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        k[w++] = A >>> 12 & 15 | 224, k[w++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        k[w++] = A >>> 18 & 7 | 240, k[w++] = A >>> 12 & 63 | 128, k[w++] = A >>> 6 & 63 | 128;
      else
        continue;
      k[w++] = A & 63 | 128;
    }
    return k.slice ? k.slice(0, w) : k.subarray(0, w);
  }
  var r = "Failed to ", l = function(h, b, p) {
    if (h)
      throw new Error("".concat(r).concat(b, ": the '").concat(p, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, s = o ? n : i;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(h, b) {
    return l(b && b.stream, "encode", "stream"), s(h);
  };
  function c(h) {
    var b;
    try {
      var p = new Blob([h], { type: "text/plain;charset=UTF-8" });
      b = URL.createObjectURL(p);
      var w = new XMLHttpRequest();
      return w.open("GET", b, !1), w.send(), w.responseText;
    } finally {
      b && URL.revokeObjectURL(b);
    }
  }
  var d = !o && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = a;
  o ? v = t : d && (v = function(h) {
    try {
      return c(h);
    } catch {
      return a(h);
    }
  });
  var m = "construct 'TextDecoder'", g = "".concat(r, " ").concat(m, ": the ");
  function y(h, b) {
    l(b && b.fatal, m, "fatal"), h = h || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(h) : p = f.indexOf(h.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(g, " encoding label provided ('").concat(h, "') is invalid."));
    this.encoding = h, this.fatal = !1, this.ignoreBOM = !1;
  }
  y.prototype.decode = function(h, b) {
    l(b && b.stream, "decode", "stream");
    var p;
    return h instanceof Uint8Array ? p = h : h.buffer instanceof ArrayBuffer ? p = new Uint8Array(h.buffer) : p = new Uint8Array(h), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || y;
})(typeof window < "u" ? window : Qa);
const $h = /* @__PURE__ */ fh({
  __proto__: null,
  default: Sl
}, [Sl]);
(hl = console.assert) == null || hl.call(console, $h);
function Uh(e, t) {
  const n = (a) => {
    var i, r;
    e.includes((i = a.data) == null ? void 0 : i.type) && t((r = a.data) == null ? void 0 : r.data);
  };
  return window.addEventListener("message", n, !1), {
    unsubscribe() {
      window.removeEventListener("message", n);
    }
  };
}
function Gh({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: a = 1,
  timeout: i = 300
}) {
  let r = !1;
  const l = () => new Promise((s, u) => {
    const c = Uh(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(m, i);
    function f(g) {
      clearTimeout(d), v(), s(g);
    }
    function v() {
      c.unsubscribe();
    }
    function m() {
      v(), u();
    }
  });
  return {
    cancel() {
      r = !0;
    },
    promise: (async () => {
      for (let s = 0; s < a; s++) {
        if (r)
          return new Promise(() => {
          });
        try {
          return await l();
        } catch {
          continue;
        }
      }
      if (!r)
        throw `Didn't recieve ${t.join(" or ")} in time.`;
      return new Promise(() => {
      });
    })()
  };
}
function jh() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: a, promise: i } = Gh({
      message: "TOLGEE_READY",
      recievingMessage: ["TOLGEE_PLUGIN_READY", "TOLGEE_PLUGIN_UPDATED"],
      data: n,
      attempts: 4
    });
    return e = a, i;
  }
  return {
    update: t
  };
}
const zh = "tolgee-in-context-tools.umd.min.js", Wh = "@tolgee/in-context-tools", qh = "InContextTools", Xh = "https://cdn.jsdelivr.net/npm";
function Yh(e) {
  return new Promise((t, n) => {
    const a = document.createElement("script");
    a.src = e, a.addEventListener("load", () => t()), a.addEventListener("error", (i) => n(i.error)), document.head.appendChild(a);
  });
}
let Ja = null;
function Kh(e) {
  return Ja || (Ja = Yh(
    `${Xh}/@tolgee/web@${e}/dist/${zh}`
  ).then(() => window[Wh][qh])), Ja;
}
const Cs = "__tolgee_apiKey", _s = "__tolgee_apiUrl";
function kl() {
  const e = sessionStorage.getItem(Cs) || void 0, t = sessionStorage.getItem(_s) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Zh() {
  sessionStorage.removeItem(Cs), sessionStorage.removeItem(_s);
}
function Qh(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let xs = () => (e) => e;
const Jh = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Jh() && (xs = () => (e) => {
  const t = jh(), n = () => ({
    // prevent extension downloading ui library
    uiPresent: !0,
    uiVersion: void 0,
    // tolgee mode
    mode: e.isDev() ? "development" : "production",
    // pass credentials
    config: {
      apiUrl: e.getInitialOptions().apiUrl || "",
      apiKey: e.getInitialOptions().apiKey || ""
    }
  }), a = async () => {
    const r = await Kh(
      "prerelease"
    );
    return (l) => {
      const o = kl();
      return l.addPlugin(r({ credentials: o })), l;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Qh(() => {
      t.update(n()).catch(Zh);
    });
  }), kl() && a().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const em = (e, t, n, a) => {
  var i = a, { signal: r } = i, l = gs(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, cn({ signal: o.signal }, l));
    let d = !1;
    function f(g) {
      !d && s(g), d = !0;
    }
    function v(g) {
      !d && u(g), d = !0;
    }
    function m() {
      const g = new Error(`TIMEOUT: ${t}`);
      o.abort(g), v(g);
    }
    if (r && r.addEventListener("abort", m), n !== void 0) {
      const g = setTimeout(m, n);
      c.finally(() => clearTimeout(g));
    }
    c.catch(v).then(f);
  });
};
function Cl(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const tm = ({ namespace: e, language: t, prefix: n }) => e ? `${Cl(n)}/${e}/${t}.json` : `${Cl(n)}/${t}.json`;
function nm(e) {
  return e.json();
}
const _l = {
  prefix: "/i18n",
  getPath: tm,
  getData: nm,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function am(e) {
  const t = dh(cn(cn({}, _l), e), {
    headers: cn(cn({}, _l.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: a,
    getData: i,
    headers: r,
    timeout: l,
    fallbackOnFail: o
  } = t, s = gs(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: u, language: c, fetch: d }) {
      const f = a({
        namespace: u,
        language: c,
        prefix: n
      });
      try {
        const v = await em(d, f, l, cn({
          headers: r
        }, s));
        if (!v.ok)
          throw new Error(`${v.url} ${v.status}`);
        return await i(v);
      } catch (v) {
        if (o)
          return;
        throw v;
      }
    }
  };
}
const im = (e) => (t, n) => (n.addBackend(am(e)), t);
function rm() {
  return Vh().use(xs());
}
const lm = () => (e) => e;
Pe({
  name: "TolgeeProvider",
  props: {
    tolgee: { type: Object, required: !1 },
    fallback: {
      type: [Object, String]
    },
    staticData: {
      type: Object,
      required: !1
    },
    language: {
      type: String,
      required: !1
    }
  },
  setup(e) {
    const t = Te("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = _(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const i = n.value.getRequiredRecords(e.language).map(({ namespace: r, language: l }) => r ? `${r}:${l}` : l).filter((r) => {
          var l;
          return !(!((l = e.staticData) === null || l === void 0) && l[r]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${i.map((r) => `"${r}"`).join(", ")}`);
      }
    }
    St(() => {
      t.value.isInitialRender = !1;
    });
    const a = q(!n.value.isLoaded());
    return pn(() => {
      n.value.run().finally(() => {
        a.value = !1;
      });
    }), Gi(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Es = (e) => {
  const t = ys(e), n = Te("tolgeeContext"), a = _(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), r = a.value.onNsUpdate(() => {
    i.value = s(), l.value = !a.value.isLoaded(t);
  });
  r.subscribeNs(t), a.value.addActiveNs(t), Gi(() => {
    r == null || r.unsubscribe(), a.value.removeActiveNs(t);
  });
  const l = q(!a.value.isLoaded(t)), o = (u) => {
    r.subscribeNs(u);
  };
  function s() {
    return (u) => {
      var c;
      const d = (c = u.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return o(d), a.value.t(Object.assign(Object.assign({}, u), { ns: d }));
    };
  }
  return { t: i, isLoading: l };
};
Pe({
  name: "T",
  props: {
    keyName: { type: String, required: !0 },
    params: Object,
    defaultValue: String,
    noWrap: {
      type: Boolean,
      default: !1
    },
    ns: { type: String },
    language: { type: String }
  },
  setup() {
    const { t: e } = Es();
    return { t: e };
  },
  render() {
    const e = {};
    Object.keys(this.$slots).forEach((i) => {
      e[i] = this.$slots[i]();
    });
    const t = Object.assign({}, this.$props.params, e), n = {
      key: this.$props.keyName,
      params: t,
      defaultValue: this.$props.defaultValue,
      noWrap: this.$props.noWrap,
      ns: this.$props.ns,
      language: this.$props.language
    };
    return this.t(n);
  }
});
const Gn = (e) => {
  const { t, isLoading: n } = Es(e);
  return { t: _(() => (...i) => {
    const r = ya(...i);
    return t.value(r);
  }), isLoading: n };
}, om = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const a = !!(t != null && t.enableSSR), i = q({
      tolgee: n,
      isInitialRender: a
    });
    if (e.provide("tolgeeContext", i), a) {
      const r = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ya(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ya(...o);
        return n.t(Object.assign(Object.assign({}, s), { noWrap: !0 }));
      } });
      i.value.tolgee = l(), le(() => i.value.isInitialRender, (o) => {
        o || (i.value.tolgee = r());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => i.value.tolgee.t(...r), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, sm = ["disabled", "aria-label"], um = {
  key: 0,
  class: "gs-copy-button__label"
}, cm = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, dm = 2e3, fm = /* @__PURE__ */ Pe({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Gn(), r = q("idle");
    let l, o = !1;
    const s = _(() => n.disabled || n.text === ""), u = _(() => !n.label), c = _(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = _(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[r.value]
    );
    function f(m) {
      r.value = m, clearTimeout(l), l = setTimeout(() => r.value = "idle", dm);
    }
    async function v() {
      var m;
      if (!s.value) {
        try {
          if (!((m = navigator.clipboard) != null && m.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (g) {
          if (o) return;
          f("failed"), a("error", g);
          return;
        }
        o || (f("copied"), a("copied"));
      }
    }
    return rt(() => {
      o = !0, clearTimeout(l);
    }), (m, g) => (z(), Z("button", {
      type: "button",
      class: G([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${r.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: s.value,
      "aria-label": u.value ? pe(i)("copy") : void 0,
      onClick: v
    }, [
      E(pe(ke), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: he(() => [
          Qe(de(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? _e("", !0) : (z(), Z("span", um, [
        (z(!0), Z(be, null, ct(c.value, (y, h) => (z(), Z("span", {
          key: h,
          class: G([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === r.value }
          ])
        }, de(y), 3))), 128))
      ])),
      C("span", cm, de(r.value === "idle" ? "" : c.value[r.value]), 1)
    ], 10, sm));
  }
}), Ps = /* @__PURE__ */ Fe(fm, [["__scopeId", "data-v-cca9e044"]]), vm = { class: "gs-code-block__header" }, hm = {
  key: 0,
  class: "gs-code-block__title"
}, mm = { class: "gs-code-block__pre" }, gm = /* @__PURE__ */ Pe({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Gn();
    return (a, i) => (z(), Z("div", {
      class: G(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      C("div", vm, [
        t.title ? (z(), Z("span", hm, de(t.title), 1)) : _e("", !0),
        E(Ps, {
          class: "gs-code-block__copy",
          text: t.code,
          label: pe(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      C("pre", mm, [
        C("code", null, de(t.code), 1)
      ])
    ], 2));
  }
}), ym = /* @__PURE__ */ Fe(gm, [["__scopeId", "data-v-0e5a9a88"]]), bm = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], pm = {
  key: 0,
  class: "gs-color-picker-label"
}, wm = /* @__PURE__ */ Pe({
  __name: "GsColorPicker",
  props: {
    label: { default: "" },
    placeholder: { default: void 0 },
    disabled: { type: Boolean, default: !1 },
    colorModes: { default: () => ["hex"] },
    clearable: { type: Boolean, default: !1 },
    modelValue: { default: "" }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Gn(), r = _(() => n.placeholder ?? i.value("select_a_color")), l = _(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), o = _(
      () => n.modelValue ? i.value("color_picker_open", { color: n.modelValue }) : i.value("color_picker_open_empty")
    ), s = _(
      () => n.label ? i.value("color_picker_for", { label: n.label }) : i.value("color_picker")
    ), u = q(!1);
    function c() {
      n.disabled || (u.value = !0);
    }
    function d(f) {
      var v;
      a("update:modelValue", ""), (v = f.currentTarget.closest(".gs-color-picker")) == null || v.focus();
    }
    return (f, v) => (z(), Ie(pe(Un), {
      modelValue: u.value,
      "onUpdate:modelValue": v[3] || (v[3] = (m) => u.value = m),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: he(({ props: m }) => [
        C("div", ee({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, m, {
          onClick: v[1] || (v[1] = Zt(() => {
          }, ["stop"])),
          onKeydown: [
            dn(Zt(c, ["prevent"]), ["enter"]),
            dn(Zt(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (z(), Z("label", pm, de(e.label), 1)) : _e("", !0),
          E(pe(Vn), {
            "aria-label": e.label || r.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (g) => a("update:modelValue", g))
          }, ka({
            prepend: he(() => [
              C("div", {
                style: te({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: he(() => [
                E(pe(ke), {
                  "aria-label": pe(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Zt(d, ["stop"]),
                  onKeydown: [
                    dn(Zt(d, ["prevent", "stop"]), ["enter"]),
                    dn(Zt(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, bm)
      ]),
      default: he(() => [
        E(pe(Df), null, {
          default: he(() => [
            E(pe(cs), { class: "pa-0" }, {
              default: he(() => [
                E(pe(Nv), {
                  "aria-label": s.value,
                  "model-value": e.modelValue,
                  modes: l.value,
                  "onUpdate:modelValue": v[2] || (v[2] = (m) => a("update:modelValue", m))
                }, null, 8, ["aria-label", "model-value", "modes"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue", "disabled"]));
  }
}), Sm = /* @__PURE__ */ Fe(wm, [["__scopeId", "data-v-3fb49d05"]]), km = {
  key: 0,
  class: "gs-amount-picker__header"
}, Cm = {
  key: 0,
  class: "gs-amount-picker__label"
}, _m = ["aria-label"], xm = ["aria-pressed", "disabled", "onClick"], Em = ["aria-pressed", "aria-label", "disabled"], Pm = {
  key: 1,
  class: "gs-amount-picker__result"
}, Am = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Tm = { class: "gs-amount-picker__field" }, Im = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], Vm = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Bm = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Om = /* @__PURE__ */ Pe({
  name: "GsAmountPicker",
  __name: "GsAmountPicker",
  props: {
    modelValue: {},
    presets: {},
    label: { default: void 0 },
    otherLabel: { default: void 0 },
    emptyText: { default: void 0 },
    inputLabel: { default: void 0 },
    inputPlaceholder: { default: void 0 },
    unitLabel: { default: void 0 },
    step: { default: 1 },
    min: { default: 0 },
    max: { default: void 0 },
    rules: { default: () => [] },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "select"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Gn(), r = (P) => n.presets.some((L) => L.value === P), l = q(n.modelValue > 0 && !r(n.modelValue)), o = _(() => n.otherLabel ?? i.value("amount_picker_other")), s = _(() => n.emptyText ?? i.value("amount_picker_empty")), u = _(() => !l.value && n.modelValue > 0), c = _(() => !l.value && n.modelValue <= 0);
    function d(P) {
      return !l.value && P.value === n.modelValue;
    }
    function f(P) {
      if (n.disabled) return;
      U = !0;
      const L = d(P);
      l.value = !1, k = !1, A = !1, h.value = !1;
      const R = L ? 0 : P.value;
      a("update:modelValue", R), R > 0 && a("select", { source: "preset", value: R });
    }
    const v = q(null), m = q(n.modelValue > 0 ? String(n.modelValue) : ""), g = q(null), y = (P) => {
      const L = P === "" ? 0 : Number(P);
      return Number.isNaN(L) ? 0 : L;
    }, h = q(!1);
    function b(P) {
      m.value = P, h.value = !1;
    }
    le(h, (P, L) => {
      L && !P && Le(() => {
        var R;
        return (R = g.value) == null ? void 0 : R.validate(!0);
      });
    });
    const p = q(!1), w = _(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !h.value || i.value("amount_picker_unreadable"),
        (P) => P >= n.min || i.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (P) => n.max === void 0 || P <= n.max || i.value("rules.max_value", { limit: n.max })
      ]
    ), x = _(() => y(m.value));
    let k = !1, A = !1, I = !1, N = !1, U = !1;
    le(
      () => n.modelValue,
      (P) => {
        if (l.value && document.activeElement === v.value) {
          k || (I = !0);
          return;
        }
        H(P);
      }
    );
    function H(P) {
      k = !1, A = !1, I = !1, h.value = !1, l.value = P > 0 && !r(P), y(m.value) !== P && b(P > 0 ? String(P) : "");
    }
    le(
      () => n.presets.map((P) => P.value).join(","),
      () => {
        const P = n.modelValue;
        P <= 0 || A || (l.value = !r(P));
      }
    );
    async function S() {
      var P;
      if (!n.disabled) {
        if (U = !0, k = !1, h.value = !1, l.value) {
          A = !1, l.value = !1, b(""), a("update:modelValue", 0), await Le(), n.modelValue > 0 && !r(n.modelValue) && (l.value = !0, b(String(n.modelValue)));
          return;
        }
        A = !0, l.value = !0, await Le(), (P = v.value) == null || P.focus();
      }
    }
    function T(P) {
      if (n.disabled) return;
      const L = P.target, R = L.value;
      m.value = R, k = !0, A = !0, I = !1, h.value = L.validity.badInput, a("update:modelValue", Math.max(y(R), 0));
    }
    async function V() {
      var R;
      if (n.disabled || !k) return;
      k = !1;
      const P = n.modelValue;
      if (P <= 0) return;
      y(m.value) !== P && (b(String(P)), await Le());
      const L = await ((R = g.value) == null ? void 0 : R.validate());
      L != null && L.length || k || n.modelValue !== P || a("select", { source: "custom", value: P });
    }
    let O = !1;
    function F() {
      N = document.activeElement === v.value, U = !1, O = !1, N && window.addEventListener("pointerup", () => O = !0, { once: !0 });
    }
    function K() {
      if (k) return void V();
      if (I) return H(n.modelValue);
      n.modelValue > 0 && y(m.value) !== n.modelValue && b(String(n.modelValue));
    }
    function re() {
      if (p.value = !1, !N) return K();
      const P = () => setTimeout(() => {
        N = !1, U || K();
      });
      if (O) return void P();
      window.addEventListener("pointerup", P, { once: !0 });
    }
    function fe() {
      N = !1;
    }
    function B(P) {
      document.activeElement === v.value && P.preventDefault();
    }
    return (P, L) => (z(), Z("div", {
      class: G(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || P.$slots["label-aside"] ? (z(), Z("div", km, [
        e.label ? (z(), Z("span", Cm, de(e.label), 1)) : _e("", !0),
        Be(P.$slots, "label-aside", {}, void 0, !0)
      ])) : _e("", !0),
      C("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || pe(i)("amount_picker_amount"),
        style: te({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: F,
        onPointercancel: fe
      }, [
        (z(!0), Z(be, null, ct(e.presets, (R) => (z(), Z("button", {
          key: R.value,
          type: "button",
          class: G([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(R) }
          ]),
          "aria-pressed": d(R),
          disabled: e.disabled,
          onClick: (Y) => f(R)
        }, [
          C("span", null, de(R.label), 1),
          Be(P.$slots, "option", {
            preset: R,
            selected: d(R)
          }, void 0, !0)
        ], 10, xm))), 128)),
        C("button", {
          type: "button",
          class: G(["gs-amount-picker__option", { "gs-amount-picker__option--selected": l.value }]),
          "aria-pressed": l.value,
          "aria-label": o.value,
          disabled: e.disabled,
          onClick: S
        }, [
          E(pe(ke), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          C("span", null, de(o.value), 1)
        ], 10, Em)
      ], 44, _m),
      u.value && P.$slots.result ? (z(), Z("div", Pm, [
        Be(P.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (z(), Z("div", Am, [
        Be(P.$slots, "empty", {}, () => [
          Qe(de(s.value), 1)
        ], !0)
      ])) : l.value ? (z(), Ie(pe(Pn), {
        key: 3,
        ref_key: "field",
        ref: g,
        class: "gs-amount-picker__validator",
        "model-value": x.value,
        rules: w.value,
        "error-messages": h.value ? pe(i)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        focused: p.value,
        "hide-details": "auto"
      }, {
        default: he(({ messagesId: R, isValid: Y }) => [
          C("div", Tm, [
            C("input", {
              ref_key: "input",
              ref: v,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: m.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || pe(i)("amount_picker_amount"),
              "aria-invalid": Y.value === !1 ? !0 : void 0,
              "aria-describedby": Y.value === !1 ? R.value : void 0,
              onInput: T,
              onKeydown: dn(Zt(V, ["prevent"]), ["enter"]),
              onFocus: L[0] || (L[0] = (X) => p.value = !0),
              onBlur: re,
              onWheel: B
            }, null, 40, Im),
            e.unitLabel ? (z(), Z("span", Vm, de(e.unitLabel), 1)) : _e("", !0),
            P.$slots["field-aside"] ? (z(), Z("div", Bm, [
              Be(P.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : _e("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled", "focused"])) : _e("", !0)
    ], 2));
  }
}), Lm = /* @__PURE__ */ Fe(Om, [["__scopeId", "data-v-538549e3"]]), Nm = ["src", "alt"], Rm = { class: "gs-media-card__title-row" }, Dm = {
  key: 0,
  class: "gs-media-card__title-action"
}, Mm = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Fm = {
  key: 0,
  class: "gs-media-card__body"
}, Hm = {
  key: 0,
  class: "gs-media-card__footer"
}, $m = /* @__PURE__ */ Pe({
  name: "GsMediaCard",
  __name: "GsMediaCard",
  props: {
    title: {},
    imageSrc: { default: void 0 },
    imageAlt: { default: "" },
    bandColor: { default: "var(--ui-white)" },
    selected: { type: Boolean, default: !1 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => (z(), Z("article", {
      class: G(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      C("div", {
        class: "gs-media-card__band",
        style: te({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (z(), Z("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Nm)) : _e("", !0),
        C("div", Rm, [
          (z(), Ie(Ln(e.titleTag), { class: "gs-media-card__title" }, {
            default: he(() => [
              Qe(de(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (z(), Z("div", Dm, [
            Be(t.$slots, "title-action", {}, void 0, !0)
          ])) : _e("", !0)
        ]),
        t.$slots["media-extra"] ? (z(), Z("div", Mm, [
          Be(t.$slots, "media-extra", {}, void 0, !0)
        ])) : _e("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (z(), Z("div", Fm, [
        Be(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (z(), Z("div", Hm, [
          Be(t.$slots, "footer", {}, void 0, !0)
        ])) : _e("", !0)
      ])) : _e("", !0)
    ], 2));
  }
}), Um = /* @__PURE__ */ Fe($m, [["__scopeId", "data-v-a78d424a"]]), Gm = { class: "gs-calendar__header" }, jm = { class: "gs-calendar__body" }, zm = 10, Wm = 5, qm = /* @__PURE__ */ Pe({
  __name: "GsCalendar",
  props: {
    modelValue: { default: null },
    range: { type: Boolean, default: !1 },
    min: { default: void 0 },
    max: { default: void 0 },
    allowedDates: { type: Function, default: void 0 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, a = t;
    function i(S, T) {
      if (!S) return;
      const V = typeof S == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(S) : null, O = V ? new Date(+V[1], +V[2] - 1, +V[3]) : new Date(S);
      if (!Number.isNaN(O.getTime()))
        return T === "start" ? new Date(O.getFullYear(), O.getMonth(), O.getDate()) : new Date(O.getFullYear(), O.getMonth(), O.getDate(), 23, 59, 59, 999);
    }
    const r = _(() => i(n.min, "start")), l = _(() => i(n.max, "end")), o = _(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = _(() => {
      const [S] = o.value, T = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const V = [];
      for (const O = new Date(S); O <= T; O.setDate(O.getDate() + 1))
        V.push(new Date(O.getFullYear(), O.getMonth(), O.getDate()));
      return V;
    });
    function u() {
      const S = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && S < r.value ? r.value : l.value && S > l.value ? l.value : S;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = _(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), g = _(() => r.value ?? new Date(m - zm, 0, 1)), y = _(() => l.value ?? new Date(m + Wm, 11, 31)), h = _(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), b = _(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function p(S, T) {
      if (!n.allowedDates) return !0;
      for (const V = new Date(S); V <= T; V.setDate(V.getDate() + 1))
        if (n.allowedDates(new Date(V))) return !0;
      return !1;
    }
    const w = (S) => p(new Date(d.value, S, 1), new Date(d.value, S + 1, 0)), x = (S) => p(new Date(S, 0, 1), new Date(S, 11, 31));
    function k(S) {
      f.value = f.value === S ? "days" : S;
    }
    function A(S) {
      const T = new Date(d.value, c.value + S, 1);
      c.value = T.getMonth(), d.value = T.getFullYear();
    }
    function I(S) {
      c.value = S, f.value = "days";
    }
    function N(S) {
      d.value = S, f.value = "days";
    }
    function U(S) {
      S.stopPropagation();
    }
    function H(S) {
      const T = [].concat(S).map((O) => new Date(O));
      if (!n.range) {
        T[0] && a("update:modelValue", T[0]);
        return;
      }
      const [V] = o.value;
      if (!T.length && o.value.length === 1 && V) {
        const O = new Date(V.getFullYear(), V.getMonth(), V.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [V, O]);
      } else a("update:modelValue", T);
    }
    return (S, T) => (z(), Ie(wi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: dn(U, ["enter"])
    }, {
      default: he(() => [
        C("div", Gm, [
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: T[0] || (T[0] = (V) => k("months"))
          }, {
            default: he(() => [
              Qe(de(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: T[1] || (T[1] = (V) => k("years"))
          }, {
            default: he(() => [
              Qe(de(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(Rv),
          C("div", {
            class: G(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            E(mt, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !h.value,
              onClick: T[2] || (T[2] = (V) => A(-1))
            }, null, 8, ["disabled"]),
            E(mt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: T[3] || (T[3] = (V) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        C("div", jm, [
          f.value === "months" ? (z(), Ie(Uv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": I
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (z(), Ie(jv, {
            key: 1,
            "model-value": d.value,
            min: g.value,
            max: y.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (z(), Ie(Hv, {
            key: 2,
            "model-value": s.value,
            month: c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            multiple: e.range ? "range" : !1,
            "allowed-dates": e.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": H,
            "onUpdate:month": T[4] || (T[4] = (V) => c.value = V),
            "onUpdate:year": T[5] || (T[5] = (V) => d.value = V)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), As = /* @__PURE__ */ Fe(qm, [["__scopeId", "data-v-8259688d"]]), Xm = ["aria-busy"], Ym = { class: "gs-filter__title" }, Km = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Zm = { class: "gs-filter__title" }, xl = 48, Qm = /* @__PURE__ */ Pe({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    size: { default: "default" },
    date: { default: null },
    minDate: { default: void 0 },
    maxDate: { default: void 0 },
    allowedDates: { type: Function, default: void 0 },
    loading: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:date"],
  setup(e, { emit: t }) {
    const n = e, a = t;
    function i(p, w) {
      if (p.date) return c(p, w.currentTarget);
      p.value !== n.modelValue && a("update:modelValue", p.value);
    }
    const r = q(null), l = q(), o = q(null), s = _(() => n.categories.some((p) => p.date)), u = _({
      get: () => !!r.value,
      set: (p) => {
        p || (r.value = null);
      }
    });
    function c(p, w) {
      l.value = w, o.value = p.value === n.modelValue ? n.date : null, r.value = p;
    }
    le(r, (p, w) => {
      var x, k;
      p || !w || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((k = l.value) == null || k.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const w = r.value;
      !w || !p || (o.value = p, !(w.date === "range" && (!Array.isArray(p) || p.length < 2)) && (a("update:date", p), w.value !== n.modelValue && a("update:modelValue", w.value), r.value = null));
    }
    const f = _(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = q(null), m = q(!1), g = q(!1);
    function y() {
      const p = v.value;
      p && (m.value = p.scrollLeft > 1, g.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function h(p) {
      var I, N;
      const w = v.value, x = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !x) return;
      const k = x.offsetLeft, A = k + x.offsetWidth;
      k < w.scrollLeft ? (I = w.scrollTo) == null || I.call(w, { left: k - xl, behavior: p }) : A > w.scrollLeft + w.clientWidth && ((N = w.scrollTo) == null || N.call(w, { left: A + xl - w.clientWidth, behavior: p }));
    }
    let b;
    return St(() => {
      h("auto"), y(), typeof ResizeObserver < "u" && v.value && (b = new ResizeObserver(y), b.observe(v.value));
    }), rt(() => b == null ? void 0 : b.disconnect()), le(
      () => n.modelValue,
      () => h("smooth"),
      { flush: "post" }
    ), le(() => n.categories, y, { flush: "post" }), le(
      () => n.loading,
      () => {
        h("auto"), y();
      },
      { flush: "post" }
    ), (p, w) => (z(), Z("div", {
      ref_key: "root",
      ref: v,
      class: G([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": m.value,
          "gs-filter--fade-end": g.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: y
    }, [
      e.loading ? (z(!0), Z(be, { key: 0 }, ct(f.value, (x) => (z(), Z("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Be(p.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        C("span", Ym, de(x.title), 1)
      ]))), 128)) : (z(!0), Z(be, { key: 1 }, ct(e.categories, (x) => {
        var k;
        return z(), Z("button", {
          key: x.value,
          type: "button",
          class: G([
            "gs-filter__option",
            { "gs-filter__option--active": x.value === e.modelValue }
          ]),
          style: te(
            x.activeColor ? { "--gs-filter-active-bg": x.activeColor } : void 0
          ),
          disabled: x.disabled,
          "aria-pressed": x.value === e.modelValue,
          "aria-haspopup": x.date ? "dialog" : void 0,
          "aria-expanded": x.date ? ((k = r.value) == null ? void 0 : k.value) === x.value : void 0,
          onClick: (A) => i(x, A)
        }, [
          Be(p.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (z(), Ie(ke, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : _e("", !0)
          ], !0),
          C("span", Zm, de(x.title), 1)
        ], 14, Km);
      }), 128)),
      s.value ? (z(), Ie(Un, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": w[0] || (w[0] = (x) => u.value = x),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: he(() => {
          var x;
          return [
            E(As, {
              "model-value": o.value,
              range: ((x = r.value) == null ? void 0 : x.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : _e("", !0)
    ], 42, Xm));
  }
}), Jm = /* @__PURE__ */ Fe(Qm, [["__scopeId", "data-v-44304118"]]), eg = Pe({
  name: "GsTabs",
  props: {
    tabs: {
      type: Array,
      required: !0
    },
    modelValue: {
      type: String,
      required: !0
    }
  },
  emits: ["update:modelValue"],
  methods: {
    selectTab(e) {
      this.$emit("update:modelValue", e.value);
    }
  }
}), tg = { class: "gs-tabs" }, ng = ["disabled", "onClick"];
function ag(e, t, n, a, i, r) {
  return z(), Z("div", tg, [
    (z(!0), Z(be, null, ct(e.tabs, (l, o) => (z(), Z("button", {
      key: o,
      class: G(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, de(l.label), 11, ng))), 128))
  ]);
}
const ig = /* @__PURE__ */ Fe(eg, [["render", ag], ["__scopeId", "data-v-b020e60d"]]), rg = ["src"], lg = /* @__PURE__ */ Pe({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 },
    pill: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = _(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), a = _(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
        case "soft-green":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), i = _(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-black)";
        case "grey":
          return "var(--grey-scale-200)";
        case "beige":
          return "var(--ui-beige)";
        case "emerald-green":
          return "var(--ui-emerald-green)";
        case "soft-green":
          return "var(--ui-green-soft)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (r, l) => (z(), Z("div", {
      style: te({
        backgroundColor: `${i.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: G(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (z(), Ie(ke, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (z(), Z("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, rg)) : _e("", !0),
      C("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, de(e.label), 5)
    ], 6));
  }
}), og = /* @__PURE__ */ Fe(lg, [["__scopeId", "data-v-eda4cc64"]]), sg = /* @__PURE__ */ Pe({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (z(), Ie(Af, ee({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ka({ _: 2 }, [
      ct(t.$slots, (a, i) => ({
        name: i,
        fn: he((r) => [
          Be(t.$slots, i, Hl($l(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), ug = /* @__PURE__ */ Fe(sg, [["__scopeId", "data-v-8b972813"]]), cg = /* @__PURE__ */ Pe({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = _(() => {
      switch (t.color) {
        case "grey250":
          return "var(--grey-scale-250)";
        case "grey800":
          return "var(--grey-scale-800)";
        case "green":
          return "var(--ui-green)";
        default:
          return "var(--grey-scale-200)";
      }
    });
    return (a, i) => (z(), Z("hr", {
      style: te({
        borderColor: n.value,
        width: t.length,
        borderTopWidth: t.thickness === "thick" ? "1px" : "0px",
        margin: `${t.margin} 0`
      }),
      "aria-orientation": "horizontal",
      class: "gs-divider",
      role: "separator"
    }, null, 4));
  }
}), dg = /* @__PURE__ */ Fe(cg, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var hn = 9e15, Xt = 1e9, Pi = "0123456789abcdef", ba = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", pa = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ai = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed at run-time using the `Decimal.config` method.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used when rounding to `precision`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The modulo mode used when calculating the modulus: a mod n.
  // The quotient (q = a / n) is calculated according to the corresponding rounding mode.
  // The remainder (r) is calculated as: r = a - n * q.
  //
  // UP         0 The remainder is positive if the dividend is negative, else is negative.
  // DOWN       1 The remainder has the same sign as the dividend (JavaScript %).
  // FLOOR      3 The remainder has the same sign as the divisor (Python %).
  // HALF_EVEN  6 The IEEE 754 remainder function.
  // EUCLID     9 Euclidian division. q = sign(n) * floor(a / abs(n)). Always positive.
  //
  // Truncated division (1), floored division (3), the IEEE 754 remainder (6), and Euclidian
  // division (9) are commonly used for the modulus operation. The other rounding modes can also
  // be used, but they may not give useful results.
  modulo: 1,
  // 0 to 9
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -EXP_LIMIT
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to EXP_LIMIT
  // The minimum exponent value, beneath which underflow to zero occurs.
  // JavaScript numbers: -324  (5e-324)
  minE: -hn,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: hn,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Ts, Ot, se = !0, La = "[DecimalError] ", Ut = La + "Invalid argument: ", Is = La + "Precision limit exceeded", Vs = La + "crypto unavailable", Bs = "[object Decimal]", ze = Math.floor, Re = Math.pow, fg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, vg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, hg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Os = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, ie = 7, mg = 9007199254740991, gg = ba.length - 1, Ti = pa.length - 1, M = { toStringTag: Bs };
M.absoluteValue = M.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), Q(e);
};
M.ceil = function() {
  return Q(new this.constructor(this), this.e + 1, 2);
};
M.clampedTo = M.clamp = function(e, t) {
  var n, a = this, i = a.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(Ut + t);
  return n = a.cmp(e), n < 0 ? e : a.cmp(t) > 0 ? t : new i(a);
};
M.comparedTo = M.cmp = function(e) {
  var t, n, a, i, r = this, l = r.d, o = (e = new r.constructor(e)).d, s = r.s, u = e.s;
  if (!l || !o)
    return !s || !u ? NaN : s !== u ? s : l === o ? 0 : !l ^ s < 0 ? 1 : -1;
  if (!l[0] || !o[0]) return l[0] ? s : o[0] ? -u : 0;
  if (s !== u) return s;
  if (r.e !== e.e) return r.e > e.e ^ s < 0 ? 1 : -1;
  for (a = l.length, i = o.length, t = 0, n = a < i ? a : i; t < n; ++t)
    if (l[t] !== o[t]) return l[t] > o[t] ^ s < 0 ? 1 : -1;
  return a === i ? 0 : a > i ^ s < 0 ? 1 : -1;
};
M.cosine = M.cos = function() {
  var e, t, n = this, a = n.constructor;
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = yg(a, Ms(a, n)), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
M.cubeRoot = M.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, r = c.s * Re(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Ge(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Re(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = xe(u.plus(c).times(o), u.plus(s), l + 2, 1), Ge(o.d).slice(0, l) === (n = Ge(a.d)).slice(0, l))
      if (n = n.slice(l - 3, l + 1), n == "9999" || !i && n == "4999") {
        if (!i && (Q(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        l += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (Q(a, e + 1, 1), t = !a.times(a).times(a).eq(c));
        break;
      }
  return se = !0, Q(a, e, d.rounding, t);
};
M.decimalPlaces = M.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ze(this.e / ie)) * ie, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
M.dividedBy = M.div = function(e) {
  return xe(this, new this.constructor(e));
};
M.dividedToIntegerBy = M.divToInt = function(e) {
  var t = this, n = t.constructor;
  return Q(xe(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
M.equals = M.eq = function(e) {
  return this.cmp(e) === 0;
};
M.floor = function() {
  return Q(new this.constructor(this), this.e + 1, 3);
};
M.greaterThan = M.gt = function(e) {
  return this.cmp(e) > 0;
};
M.greaterThanOrEqualTo = M.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
M.hyperbolicCosine = M.cosh = function() {
  var e, t, n, a, i, r = this, l = r.constructor, o = new l(1);
  if (!r.isFinite()) return new l(r.s ? 1 / 0 : NaN);
  if (r.isZero()) return o;
  n = l.precision, a = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, i = r.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ra(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = gn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return Q(r, l.precision = n, l.rounding = a, !0);
};
M.hyperbolicSine = M.sinh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  if (!i.isFinite() || i.isZero()) return new r(i);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(i.e, i.sd()) + 4, r.rounding = 1, a = i.d.length, a < 3)
    i = gn(r, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ra(5, e)), i = gn(r, 2, i, i, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = i.times(i), i = i.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, Q(i, t, n, !0);
};
M.hyperbolicTangent = M.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, xe(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
};
M.inverseCosine = M.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), a = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? gt(t, a, i) : new t(0) : new t(NaN) : e.isZero() ? gt(t, a + 4, i).times(0.5) : (t.precision = a + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = a, t.rounding = i, e.times(2));
};
M.inverseHyperbolicCosine = M.acosh = function() {
  var e, t, n = this, a = n.constructor;
  return n.lte(1) ? new a(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, a.rounding = 1, se = !1, n = n.times(n).minus(1).sqrt().plus(n), se = !0, a.precision = e, a.rounding = t, n.ln()) : new a(n);
};
M.inverseHyperbolicSine = M.asinh = function() {
  var e, t, n = this, a = n.constructor;
  return !n.isFinite() || n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, a.rounding = 1, se = !1, n = n.times(n).plus(1).sqrt().plus(n), se = !0, a.precision = e, a.rounding = t, n.ln());
};
M.inverseHyperbolicTangent = M.atanh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? Q(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = xe(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
};
M.inverseSine = M.asin = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isZero() ? new r(i) : (t = i.abs().cmp(1), n = r.precision, a = r.rounding, t !== -1 ? t === 0 ? (e = gt(r, n + 4, a).times(0.5), e.s = i.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, i = i.div(new r(1).minus(i.times(i)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = a, i.times(2)));
};
M.inverseTangent = M.atan = function() {
  var e, t, n, a, i, r, l, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding;
  if (u.isFinite()) {
    if (u.isZero())
      return new c(u);
    if (u.abs().eq(1) && d + 4 <= Ti)
      return l = gt(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Ti)
      return l = gt(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ie + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (se = !1, t = Math.ceil(o / ie), a = 1, s = u.times(u), l = new c(u), i = u; e !== -1; )
    if (i = i.times(s), r = l.minus(i.div(a += 2)), i = i.times(s), l = r.plus(i.div(a += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), se = !0, Q(l, c.precision = d, c.rounding = f, !0);
};
M.isFinite = function() {
  return !!this.d;
};
M.isInteger = M.isInt = function() {
  return !!this.d && ze(this.e / ie) > this.d.length - 2;
};
M.isNaN = function() {
  return !this.s;
};
M.isNegative = M.isNeg = function() {
  return this.s < 0;
};
M.isPositive = M.isPos = function() {
  return this.s > 0;
};
M.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
M.lessThan = M.lt = function(e) {
  return this.cmp(e) < 0;
};
M.lessThanOrEqualTo = M.lte = function(e) {
  return this.cmp(e) < 1;
};
M.logarithm = M.log = function(e) {
  var t, n, a, i, r, l, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding, v = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = u.d, u.s < 0 || !n || !n[0] || u.eq(1))
    return new c(n && !n[0] ? -1 / 0 : u.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      r = !0;
    else {
      for (i = n[0]; i % 10 === 0; ) i /= 10;
      r = i !== 1;
    }
  if (se = !1, o = d + v, l = Ht(u, o), a = t ? wa(c, o + 10) : Ht(e, o), s = xe(l, a, o, 1), Bn(s.d, i = d, f))
    do
      if (o += 10, l = Ht(u, o), a = t ? wa(c, o + 10) : Ht(e, o), s = xe(l, a, o, 1), !r) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = Q(s, d + 1, 0));
        break;
      }
    while (Bn(s.d, i += 10, f));
  return se = !0, Q(s, d, f);
};
M.minus = M.sub = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.constructor;
  if (e = new m(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new m(NaN) : v.d ? e.s = -e.s : e = new m(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (u = v.d, f = e.d, o = m.precision, s = m.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new m(v);
    else return new m(s === 3 ? -0 : 0);
    return se ? Q(e, o, s) : e;
  }
  if (n = ze(e.e / ie), c = ze(v.e / ie), u = u.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = u, r = -r, l = f.length) : (t = f, n = c, l = u.length), a = Math.max(Math.ceil(o / ie), l) + 2, r > a && (r = a, t.length = 1), t.reverse(), a = r; a--; ) t.push(0);
    t.reverse();
  } else {
    for (a = u.length, l = f.length, d = a < l, d && (l = a), a = 0; a < l; a++)
      if (u[a] != f[a]) {
        d = u[a] < f[a];
        break;
      }
    r = 0;
  }
  for (d && (t = u, u = f, f = t, e.s = -e.s), l = u.length, a = f.length - l; a > 0; --a) u[l++] = 0;
  for (a = f.length; a > r; ) {
    if (u[--a] < f[a]) {
      for (i = a; i && u[--i] === 0; ) u[i] = ft - 1;
      --u[i], u[a] += ft;
    }
    u[a] -= f[a];
  }
  for (; u[--l] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (e.d = u, e.e = Na(u, n), se ? Q(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
M.modulo = M.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? Q(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = xe(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = xe(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
M.naturalExponential = M.exp = function() {
  return Ii(this);
};
M.naturalLogarithm = M.ln = function() {
  return Ht(this);
};
M.negated = M.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, Q(e);
};
M.plus = M.add = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), se ? Q(e, o, s) : e;
  if (r = ze(d.e / ie), a = ze(e.e / ie), u = u.slice(), i = r - a, i) {
    for (i < 0 ? (n = u, i = -i, l = c.length) : (n = c, a = r, l = u.length), r = Math.ceil(o / ie), l = r > l ? r + 1 : l + 1, i > l && (i = l, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, i = c.length, l - i < 0 && (i = l, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / ft | 0, u[i] %= ft;
  for (t && (u.unshift(t), ++a), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Na(u, a), se ? Q(e, o, s) : e;
};
M.precision = M.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ut + e);
  return n.d ? (t = Ls(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
M.round = function() {
  var e = this, t = e.constructor;
  return Q(new t(e), e.e + 1, t.rounding);
};
M.sine = M.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = pg(a, Ms(a, n)), a.precision = e, a.rounding = t, Q(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.squareRoot = M.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (se = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(xe(l, r, n + 2, 1)).times(0.5), Ge(r.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (Q(r, s + 1, 0), r.times(r).eq(l))) {
          a = r;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (Q(a, s + 1, 1), e = !a.times(a).eq(l));
        break;
      }
  return se = !0, Q(a, s, c.rounding, e);
};
M.tangent = M.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = xe(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.times = M.mul = function(e) {
  var t, n, a, i, r, l, o, s, u, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = ze(c.e / ie) + ze(e.e / ie), s = f.length, u = v.length, s < u && (r = f, f = v, v = r, l = s, s = u, u = l), r = [], l = s + u, a = l; a--; ) r.push(0);
  for (a = u; --a >= 0; ) {
    for (t = 0, i = s + a; i > a; )
      o = r[i] + v[a] * f[i - a - 1] + t, r[i--] = o % ft | 0, t = o / ft | 0;
    r[i] = (r[i] + t) % ft | 0;
  }
  for (; !r[--l]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = Na(r, n), se ? Q(e, d.precision, d.rounding) : e;
};
M.toBinary = function(e, t) {
  return mr(this, 2, e, t);
};
M.toDecimalPlaces = M.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Ye(e, 0, Xt), t === void 0 ? t = a.rounding : Ye(t, 0, 8), Q(n, e + n.e + 1, t));
};
M.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Ye(e, 0, Xt), t === void 0 ? t = i.rounding : Ye(t, 0, 8), a = Q(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = wt(i) : (Ye(e, 0, Xt), t === void 0 ? t = r.rounding : Ye(t, 0, 8), a = Q(new r(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
M.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), a = s = new g(0), t = new g(a), r = t.e = Ls(m) - v.e - 1, l = r % ie, t.d[0] = Re(10, l < 0 ? ie + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error(Ut + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (se = !1, o = new g(Ge(m)), c = g.precision, g.precision = r = m.length * ie * 2; d = xe(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = xe(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = xe(u, a, r, 1).minus(v).abs().cmp(xe(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], g.precision = c, se = !0, f;
};
M.toHexadecimal = M.toHex = function(e, t) {
  return mr(this, 16, e, t);
};
M.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Ye(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (se = !1, n = xe(n, e, 0, t, 1).times(e), se = !0, Q(n)) : (e.s = n.s, n = e), n;
};
M.toNumber = function() {
  return +this;
};
M.toOctal = function(e, t) {
  return mr(this, 8, e, t);
};
M.toPower = M.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Re(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return Q(o, a, r);
  if (t = ze(e.e / ie), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= mg)
    return i = Ns(s, o, n, a), e.s < 0 ? new s(1).div(i) : Q(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Re(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Ii(e.times(Ht(o, a + n)), a), i.d && (i = Q(i, a + 5, 1), Bn(i.d, a, r) && (t = a + 10, i = Q(Ii(e.times(Ht(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = Q(i, a + 1, 0)))), i.s = l, se = !0, s.rounding = r, Q(i, a, r));
};
M.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Ye(e, 1, Xt), t === void 0 ? t = i.rounding : Ye(t, 0, 8), a = Q(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toSignificantDigits = M.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Ye(e, 1, Xt), t === void 0 ? t = a.rounding : Ye(t, 0, 8)), Q(new a(n), e, t);
};
M.toString = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
M.truncated = M.trunc = function() {
  return Q(new this.constructor(this), this.e + 1, 1);
};
M.valueOf = M.toJSON = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Ge(e) {
  var t, n, a, i = e.length - 1, r = "", l = e[0];
  if (i > 0) {
    for (r += l, t = 1; t < i; t++)
      a = e[t] + "", n = ie - a.length, n && (r += Ft(n)), r += a;
    l = e[t], a = l + "", n = ie - a.length, n && (r += Ft(n));
  } else if (l === 0)
    return "0";
  for (; l % 10 === 0; ) l /= 10;
  return r + l;
}
function Ye(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ut + e);
}
function Bn(e, t, n, a) {
  var i, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += ie, i = 0) : (i = Math.ceil((t + 1) / ie), t %= ie), r = Re(10, ie - t), o = e[i] % r | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 100 | 0) == Re(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[i + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : l = ((a || n < 4) && o + 1 == r || !a && n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 1e3 | 0) == Re(10, t - 3) - 1, l;
}
function na(e, t, n) {
  for (var a, i = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = i.length; r--; ) i[r] *= t;
    for (i[0] += Pi.indexOf(e.charAt(l++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function yg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ra(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = gn(e, 1, t.times(i), new e(1));
  for (var r = n; r--; ) {
    var l = t.times(t);
    t = l.times(l).minus(l).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var xe = /* @__PURE__ */ function() {
  function e(a, i, r) {
    var l, o = 0, s = a.length;
    for (a = a.slice(); s--; )
      l = a[s] * i + o, a[s] = l % r | 0, o = l / r | 0;
    return o && a.unshift(o), a;
  }
  function t(a, i, r, l) {
    var o, s;
    if (r != l)
      s = r > l ? 1 : -1;
    else
      for (o = s = 0; o < r; o++)
        if (a[o] != i[o]) {
          s = a[o] > i[o] ? 1 : -1;
          break;
        }
    return s;
  }
  function n(a, i, r, l) {
    for (var o = 0; r--; )
      a[r] -= o, o = a[r] < i[r] ? 1 : 0, a[r] = o * l + a[r] - i[r];
    for (; !a[0] && a.length > 1; ) a.shift();
  }
  return function(a, i, r, l, o, s) {
    var u, c, d, f, v, m, g, y, h, b, p, w, x, k, A, I, N, U, H, S, T = a.constructor, V = a.s == i.s ? 1 : -1, O = a.d, F = i.d;
    if (!O || !O[0] || !F || !F[0])
      return new T(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (O ? F && O[0] == F[0] : !F) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          O && O[0] == 0 || !F ? V * 0 : V / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = ie, c = ze(a.e / v) - ze(i.e / v)), H = F.length, N = O.length, h = new T(V), b = h.d = [], d = 0; F[d] == (O[d] || 0); d++) ;
    if (F[d] > (O[d] || 0) && c--, r == null ? (k = r = T.precision, l = T.rounding) : o ? k = r + (a.e - i.e) + 1 : k = r, k < 0)
      b.push(1), m = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, H == 1) {
        for (f = 0, F = F[0], k++; (d < N || f) && k--; d++)
          A = f * s + (O[d] || 0), b[d] = A / F | 0, f = A % F | 0;
        m = f || d < N;
      } else {
        for (f = s / (F[0] + 1) | 0, f > 1 && (F = e(F, f, s), O = e(O, f, s), H = F.length, N = O.length), I = H, p = O.slice(0, H), w = p.length; w < H; ) p[w++] = 0;
        S = F.slice(), S.unshift(0), U = F[0], F[1] >= s / 2 && ++U;
        do
          f = 0, u = t(F, p, H, w), u < 0 ? (x = p[0], H != w && (x = x * s + (p[1] || 0)), f = x / U | 0, f > 1 ? (f >= s && (f = s - 1), g = e(F, f, s), y = g.length, w = p.length, u = t(g, p, y, w), u == 1 && (f--, n(g, H < y ? S : F, y, s))) : (f == 0 && (u = f = 1), g = F.slice()), y = g.length, y < w && g.unshift(0), n(p, g, w, s), u == -1 && (w = p.length, u = t(F, p, H, w), u < 1 && (f++, n(p, H < w ? S : F, w, s))), w = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[w++] = O[I] || 0 : (p = [O[I]], w = 1);
        while ((I++ < N || p[0] !== void 0) && k--);
        m = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Ts = m;
    else {
      for (d = 1, f = b[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, Q(h, o ? r + h.e + 1 : r, l, m);
    }
    return h;
  };
}();
function Q(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (r = t - i, r < 0)
      r += ie, l = t, c = d[f = 0], s = c / Re(10, i - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / ie), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, r %= ie, l = r - ie + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      r %= ie, l = r - ie + i, s = l < 0 ? 0 : c / Re(10, i - l - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % Re(10, i - l - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / Re(10, i - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Re(10, (ie - t % ie) % ie), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Re(10, ie - r), d[f] = l > 0 ? (c / Re(10, i - l) % Re(10, l) | 0) * o : 0), u)
      for (; ; )
        if (f == 0) {
          for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
          for (l = d[0] += o, o = 1; l >= 10; l /= 10) o++;
          r != o && (e.e++, d[0] == ft && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != ft) break;
          d[f--] = 0, o = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return se && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function wt(e, t, n) {
  if (!e.isFinite()) return Ds(e);
  var a, i = e.e, r = Ge(e.d), l = r.length;
  return t ? (n && (a = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Ft(a) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (r = "0." + Ft(-i - 1) + r, n && (a = n - l) > 0 && (r += Ft(a))) : i >= l ? (r += Ft(i + 1 - l), n && (a = n - i - 1) > 0 && (r = r + "." + Ft(a))) : ((a = i + 1) < l && (r = r.slice(0, a) + "." + r.slice(a)), n && (a = n - l) > 0 && (i + 1 === l && (r += "."), r += Ft(a))), r;
}
function Na(e, t) {
  var n = e[0];
  for (t *= ie; n >= 10; n /= 10) t++;
  return t;
}
function wa(e, t, n) {
  if (t > gg)
    throw se = !0, n && (e.precision = n), Error(Is);
  return Q(new e(ba), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Ti) throw Error(Is);
  return Q(new e(pa), t, n, !0);
}
function Ls(e) {
  var t = e.length - 1, n = t * ie + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Ft(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Ns(e, t, n, a) {
  var i, r = new e(1), l = Math.ceil(a / ie + 4);
  for (se = !1; ; ) {
    if (n % 2 && (r = r.times(t), Pl(r.d, l) && (i = !0)), n = ze(n / 2), n === 0) {
      n = r.d.length - 1, i && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Pl(t.d, l);
  }
  return se = !0, r;
}
function El(e) {
  return e.d[e.d.length - 1] & 1;
}
function Rs(e, t, n) {
  for (var a, i, r = new e(t[0]), l = 0; ++l < t.length; ) {
    if (i = new e(t[l]), !i.s) {
      r = i;
      break;
    }
    a = r.cmp(i), (a === n || a === 0 && r.s === n) && (r = i);
  }
  return r;
}
function Ii(e, t) {
  var n, a, i, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (se = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(Re(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = Q(r.times(e), s, 1), n = n.times(++c), o = l.plus(xe(r, n, s, 1)), Ge(o.d).slice(0, s) === Ge(l.d).slice(0, s)) {
      for (i = d; i--; ) l = Q(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && Bn(l.d, s - a, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return Q(l, f.precision = m, v, se = !0);
      else
        return f.precision = m, l;
    }
    l = o;
  }
}
function Ht(e, t) {
  var n, a, i, r, l, o, s, u, c, d, f, v = 1, m = 10, g = e, y = g.d, h = g.constructor, b = h.rounding, p = h.precision;
  if (g.s < 0 || !y || !y[0] || !g.e && y[0] == 1 && y.length == 1)
    return new h(y && !y[0] ? -1 / 0 : g.s != 1 ? NaN : y ? 0 : g);
  if (t == null ? (se = !1, c = p) : c = t, h.precision = c += m, n = Ge(y), a = n.charAt(0), Math.abs(r = g.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = Ge(g.d), a = n.charAt(0), v++;
    r = g.e, a > 1 ? (g = new h("0." + n), r++) : g = new h(a + "." + n.slice(1));
  } else
    return u = wa(h, c + 2, p).times(r + ""), g = Ht(new h(a + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? Q(g, p, b, se = !0) : g;
  for (d = g, s = l = g = xe(g.minus(1), g.plus(1), c, 1), f = Q(g.times(g), c, 1), i = 3; ; ) {
    if (l = Q(l.times(f), c, 1), u = s.plus(xe(l, new h(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(wa(h, c + 2, p).times(r + ""))), s = xe(s, new h(v), c, 1), t == null)
        if (Bn(s.d, c - m, b, o))
          h.precision = c += m, u = l = g = xe(d.minus(1), d.plus(1), c, 1), f = Q(g.times(g), c, 1), i = o = 1;
        else
          return Q(s, h.precision = p, b, se = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Ds(e) {
  return String(e.s * e.s / 0);
}
function aa(e, t) {
  var n, a, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (a = t.search(/e/i)) > 0 ? (n < 0 && (n = a), n += +t.slice(a + 1), t = t.substring(0, a)) : n < 0 && (n = t.length), a = 0; t.charCodeAt(a) === 48; a++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(a, i), t) {
    if (i -= a, e.e = n = n - a - 1, e.d = [], a = (n + 1) % ie, n < 0 && (a += ie), a < i) {
      for (a && e.d.push(+t.slice(0, a)), i -= ie; a < i; ) e.d.push(+t.slice(a, a += ie));
      t = t.slice(a), a = ie - t.length;
    } else
      a -= i;
    for (; a--; ) t += "0";
    e.d.push(+t), se && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function bg(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Os.test(t)) return aa(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (vg.test(t))
    n = 16, t = t.toLowerCase();
  else if (fg.test(t))
    n = 2;
  else if (hg.test(t))
    n = 8;
  else
    throw Error(Ut + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Ns(a, new a(n), r, r * 2)), u = na(t, n, ft), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Na(u, c), e.d = u, se = !1, l && (e = xe(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Re(2, s) : jn.pow(2, s))), se = !0, e);
}
function pg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : gn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ra(5, n)), t = gn(e, 2, t, t);
  for (var i, r = new e(5), l = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(r.plus(i.times(l.times(i).minus(o))));
  return t;
}
function gn(e, t, n, a, i) {
  var r, l, o, s, u = e.precision, c = Math.ceil(u / ie);
  for (se = !1, s = n.times(n), o = new e(a); ; ) {
    if (l = xe(o.times(s), new e(t++ * t++), u, 1), o = i ? a.plus(l) : a.minus(l), a = xe(l.times(s), new e(t++ * t++), u, 1), l = o.plus(a), l.d[c] !== void 0) {
      for (r = c; l.d[r] === o.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = o, o = a, a = l, l = r;
  }
  return se = !0, l.d.length = c + 1, l;
}
function Ra(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Ms(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), r = i.times(0.5);
  if (t = t.abs(), t.lte(r))
    return Ot = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ot = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(r))
      return Ot = El(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Ot = El(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function mr(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Ye(n, 1, Xt), a === void 0 ? a = v.rounding : Ye(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Ds(e);
  else {
    for (c = wt(e), l = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = na(wt(f), 10, i), f.e = f.d.length), d = na(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = xe(e, f, n, a, 0, i), d = e.d, r = e.e, u = Ts), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += Pi.charAt(d[l]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = na(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (l = 1, c = "1."; l < s; l++) c += Pi.charAt(d[l]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (r < 0 ? "p" : "p+") + r;
      } else if (r < 0) {
        for (; ++r; ) c = "0" + c;
        c = "0." + c;
      } else if (++r > s) for (r -= s; r--; ) c += "0";
      else r < s && (c = c.slice(0, r) + "." + c.slice(r));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function Pl(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function wg(e) {
  return new this(e).abs();
}
function Sg(e) {
  return new this(e).acos();
}
function kg(e) {
  return new this(e).acosh();
}
function Cg(e, t) {
  return new this(e).plus(t);
}
function _g(e) {
  return new this(e).asin();
}
function xg(e) {
  return new this(e).asinh();
}
function Eg(e) {
  return new this(e).atan();
}
function Pg(e) {
  return new this(e).atanh();
}
function Ag(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, r = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(xe(e, t, r, 1)), t = gt(this, r, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(xe(e, t, r, 1)), n;
}
function Tg(e) {
  return new this(e).cbrt();
}
function Ig(e) {
  return Q(e = new this(e), e.e + 1, 2);
}
function Vg(e, t, n) {
  return new this(e).clamp(t, n);
}
function Bg(e) {
  if (!e || typeof e != "object") throw Error(La + "Object expected");
  var t, n, a, i = e.defaults === !0, r = [
    "precision",
    1,
    Xt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -hn,
    0,
    "toExpPos",
    0,
    hn,
    "maxE",
    0,
    hn,
    "minE",
    -hn,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], i && (this[n] = Ai[n]), (a = e[n]) !== void 0)
      if (ze(a) === a && a >= r[t + 1] && a <= r[t + 2]) this[n] = a;
      else throw Error(Ut + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ai[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Vs);
      else
        this[n] = !1;
    else
      throw Error(Ut + n + ": " + a);
  return this;
}
function Og(e) {
  return new this(e).cos();
}
function Lg(e) {
  return new this(e).cosh();
}
function Fs(e) {
  var t, n, a;
  function i(r) {
    var l, o, s, u = this;
    if (!(u instanceof i)) return new i(r);
    if (u.constructor = i, Al(r)) {
      u.s = r.s, se ? !r.d || r.e > i.maxE ? (u.e = NaN, u.d = null) : r.e < i.minE ? (u.e = 0, u.d = [0]) : (u.e = r.e, u.d = r.d.slice()) : (u.e = r.e, u.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (s = typeof r, s === "number") {
      if (r === 0) {
        u.s = 1 / r < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, u.s = -1) : u.s = 1, r === ~~r && r < 1e7) {
        for (l = 0, o = r; o >= 10; o /= 10) l++;
        se ? l > i.maxE ? (u.e = NaN, u.d = null) : l < i.minE ? (u.e = 0, u.d = [0]) : (u.e = l, u.d = [r]) : (u.e = l, u.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return aa(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), Os.test(r) ? aa(u, r) : bg(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, aa(u, r.toString());
    throw Error(Ut + r);
  }
  if (i.prototype = M, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = Bg, i.clone = Fs, i.isDecimal = Al, i.abs = wg, i.acos = Sg, i.acosh = kg, i.add = Cg, i.asin = _g, i.asinh = xg, i.atan = Eg, i.atanh = Pg, i.atan2 = Ag, i.cbrt = Tg, i.ceil = Ig, i.clamp = Vg, i.cos = Og, i.cosh = Lg, i.div = Ng, i.exp = Rg, i.floor = Dg, i.hypot = Mg, i.ln = Fg, i.log = Hg, i.log10 = Ug, i.log2 = $g, i.max = Gg, i.min = jg, i.mod = zg, i.mul = Wg, i.pow = qg, i.random = Xg, i.round = Yg, i.sign = Kg, i.sin = Zg, i.sinh = Qg, i.sqrt = Jg, i.sub = e0, i.sum = t0, i.tan = n0, i.tanh = a0, i.trunc = i0, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function Ng(e, t) {
  return new this(e).div(t);
}
function Rg(e) {
  return new this(e).exp();
}
function Dg(e) {
  return Q(e = new this(e), e.e + 1, 3);
}
function Mg() {
  var e, t, n = new this(0);
  for (se = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return se = !0, new this(1 / 0);
      n = t;
    }
  return se = !0, n.sqrt();
}
function Al(e) {
  return e instanceof jn || e && e.toStringTag === Bs || !1;
}
function Fg(e) {
  return new this(e).ln();
}
function Hg(e, t) {
  return new this(e).log(t);
}
function $g(e) {
  return new this(e).log(2);
}
function Ug(e) {
  return new this(e).log(10);
}
function Gg() {
  return Rs(this, arguments, -1);
}
function jg() {
  return Rs(this, arguments, 1);
}
function zg(e, t) {
  return new this(e).mod(t);
}
function Wg(e, t) {
  return new this(e).mul(t);
}
function qg(e, t) {
  return new this(e).pow(t);
}
function Xg(e) {
  var t, n, a, i, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ye(e, 1, Xt), a = Math.ceil(e / ie), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); r < a; )
        i = t[r], i >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : o[r++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); r < a; )
        i = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (o.push(i % 1e7), r += 4);
      r = a / 4;
    } else
      throw Error(Vs);
  else for (; r < a; ) o[r++] = Math.random() * 1e7 | 0;
  for (a = o[--r], e %= ie, a && e && (i = Re(10, ie - e), o[r] = (a / i | 0) * i); o[r] === 0; r--) o.pop();
  if (r < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ie) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < ie && (n -= ie - a);
  }
  return l.e = n, l.d = o, l;
}
function Yg(e) {
  return Q(e = new this(e), e.e + 1, this.rounding);
}
function Kg(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Zg(e) {
  return new this(e).sin();
}
function Qg(e) {
  return new this(e).sinh();
}
function Jg(e) {
  return new this(e).sqrt();
}
function e0(e, t) {
  return new this(e).sub(t);
}
function t0() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (se = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return se = !0, Q(n, this.precision, this.rounding);
}
function n0(e) {
  return new this(e).tan();
}
function a0(e) {
  return new this(e).tanh();
}
function i0(e) {
  return Q(e = new this(e), e.e + 1, 1);
}
M[Symbol.for("nodejs.util.inspect.custom")] = M.toString;
M[Symbol.toStringTag] = "Decimal";
var jn = M.constructor = Fs(Ai);
ba = new jn(ba);
pa = new jn(pa);
var Vi = function(e, t) {
  return Vi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Vi(e, t);
};
function Da(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Vi(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var we = function() {
  return we = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, we.apply(this, arguments);
};
function r0(e, t) {
  var n = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
function ei(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, r; a < i; a++)
    (r || !(a in t)) && (r || (r = Array.prototype.slice.call(t, 0, a)), r[a] = t[a]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function ti(e, t) {
  var n = t && t.cache ? t.cache : d0, a = t && t.serializer ? t.serializer : c0, i = t && t.strategy ? t.strategy : s0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function l0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function o0(e, t, n, a) {
  var i = l0(a) ? a : n(a), r = t.get(i);
  return typeof r > "u" && (r = e.call(this, a), t.set(i, r)), r;
}
function Hs(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function $s(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function s0(e, t) {
  var n = e.length === 1 ? o0 : Hs;
  return $s(e, this, n, t.cache.create(), t.serializer);
}
function u0(e, t) {
  return $s(e, this, Hs, t.cache.create(), t.serializer);
}
var c0 = function() {
  return JSON.stringify(arguments);
};
function gr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
gr.prototype.get = function(e) {
  return this.cache[e];
};
gr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var d0 = {
  create: function() {
    return new gr();
  }
}, ni = {
  variadic: u0
}, ge;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ge || (ge = {}));
var Ae;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ae || (Ae = {}));
var yn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(yn || (yn = {}));
function Tl(e) {
  return e.type === Ae.literal;
}
function f0(e) {
  return e.type === Ae.argument;
}
function Us(e) {
  return e.type === Ae.number;
}
function Gs(e) {
  return e.type === Ae.date;
}
function js(e) {
  return e.type === Ae.time;
}
function zs(e) {
  return e.type === Ae.select;
}
function Ws(e) {
  return e.type === Ae.plural;
}
function v0(e) {
  return e.type === Ae.pound;
}
function qs(e) {
  return e.type === Ae.tag;
}
function Xs(e) {
  return !!(e && typeof e == "object" && e.type === yn.number);
}
function Bi(e) {
  return !!(e && typeof e == "object" && e.type === yn.dateTime);
}
var Ys = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, h0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function m0(e) {
  var t = {};
  return e.replace(h0, function(n) {
    var a = n.length;
    switch (n[0]) {
      // Era
      case "G":
        t.era = a === 4 ? "long" : a === 5 ? "narrow" : "short";
        break;
      // Year
      case "y":
        t.year = a === 2 ? "2-digit" : "numeric";
        break;
      case "Y":
      case "u":
      case "U":
      case "r":
        throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
      // Quarter
      case "q":
      case "Q":
        throw new RangeError("`q/Q` (quarter) patterns are not supported");
      // Month
      case "M":
      case "L":
        t.month = ["numeric", "2-digit", "short", "long", "narrow"][a - 1];
        break;
      // Week
      case "w":
      case "W":
        throw new RangeError("`w/W` (week) patterns are not supported");
      case "d":
        t.day = ["numeric", "2-digit"][a - 1];
        break;
      case "D":
      case "F":
      case "g":
        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
      // Weekday
      case "E":
        t.weekday = a === 4 ? "long" : a === 5 ? "narrow" : "short";
        break;
      case "e":
        if (a < 4)
          throw new RangeError("`e..eee` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][a - 4];
        break;
      case "c":
        if (a < 4)
          throw new RangeError("`c..ccc` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][a - 4];
        break;
      // Period
      case "a":
        t.hour12 = !0;
        break;
      case "b":
      // am, pm, noon, midnight
      case "B":
        throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
      // Hour
      case "h":
        t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][a - 1];
        break;
      case "H":
        t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][a - 1];
        break;
      case "K":
        t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][a - 1];
        break;
      case "k":
        t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][a - 1];
        break;
      case "j":
      case "J":
      case "C":
        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
      // Minute
      case "m":
        t.minute = ["numeric", "2-digit"][a - 1];
        break;
      // Second
      case "s":
        t.second = ["numeric", "2-digit"][a - 1];
        break;
      case "S":
      case "A":
        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
      // Zone
      case "z":
        t.timeZoneName = a < 4 ? "short" : "long";
        break;
      case "Z":
      // 1..3, 4, 5: The ISO8601 varios formats
      case "O":
      // 1, 4: milliseconds in day short, long
      case "v":
      // 1, 4: generic non-location format
      case "V":
      // 1, 2, 3, 4: time zone ID or city
      case "X":
      // 1, 2, 3, 4: The ISO8601 varios formats
      case "x":
        throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
    }
    return "";
  }), t;
}
var g0 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function y0(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(g0).filter(function(f) {
    return f.length > 0;
  }), n = [], a = 0, i = t; a < i.length; a++) {
    var r = i[a], l = r.split("/");
    if (l.length === 0)
      throw new Error("Invalid number skeleton");
    for (var o = l[0], s = l.slice(1), u = 0, c = s; u < c.length; u++) {
      var d = c[u];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: o, options: s });
  }
  return n;
}
function b0(e) {
  return e.replace(/^(.*?)-/, "");
}
var Il = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Ks = /^(@+)?(\+|#+)?[rs]?$/g, p0 = /(\*)(0+)|(#+)(0+)|(0+)/g, Zs = /^(0+)$/;
function Vl(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Ks, function(n, a, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length) : i === "+" ? t.minimumSignificantDigits = a.length : a[0] === "#" ? t.maximumSignificantDigits = a.length : (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function Qs(e) {
  switch (e) {
    case "sign-auto":
      return {
        signDisplay: "auto"
      };
    case "sign-accounting":
    case "()":
      return {
        currencySign: "accounting"
      };
    case "sign-always":
    case "+!":
      return {
        signDisplay: "always"
      };
    case "sign-accounting-always":
    case "()!":
      return {
        signDisplay: "always",
        currencySign: "accounting"
      };
    case "sign-except-zero":
    case "+?":
      return {
        signDisplay: "exceptZero"
      };
    case "sign-accounting-except-zero":
    case "()?":
      return {
        signDisplay: "exceptZero",
        currencySign: "accounting"
      };
    case "sign-never":
    case "+_":
      return {
        signDisplay: "never"
      };
  }
}
function w0(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Zs.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Bl(e) {
  var t = {}, n = Qs(e);
  return n || t;
}
function S0(e) {
  for (var t = {}, n = 0, a = e; n < a.length; n++) {
    var i = a[n];
    switch (i.stem) {
      case "percent":
      case "%":
        t.style = "percent";
        continue;
      case "%x100":
        t.style = "percent", t.scale = 100;
        continue;
      case "currency":
        t.style = "currency", t.currency = i.options[0];
        continue;
      case "group-off":
      case ",_":
        t.useGrouping = !1;
        continue;
      case "precision-integer":
      case ".":
        t.maximumFractionDigits = 0;
        continue;
      case "measure-unit":
      case "unit":
        t.style = "unit", t.unit = b0(i.options[0]);
        continue;
      case "compact-short":
      case "K":
        t.notation = "compact", t.compactDisplay = "short";
        continue;
      case "compact-long":
      case "KK":
        t.notation = "compact", t.compactDisplay = "long";
        continue;
      case "scientific":
        t = we(we(we({}, t), { notation: "scientific" }), i.options.reduce(function(s, u) {
          return we(we({}, s), Bl(u));
        }, {}));
        continue;
      case "engineering":
        t = we(we(we({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return we(we({}, s), Bl(u));
        }, {}));
        continue;
      case "notation-simple":
        t.notation = "standard";
        continue;
      // https://github.com/unicode-org/icu/blob/master/icu4c/source/i18n/unicode/unumberformatter.h
      case "unit-width-narrow":
        t.currencyDisplay = "narrowSymbol", t.unitDisplay = "narrow";
        continue;
      case "unit-width-short":
        t.currencyDisplay = "code", t.unitDisplay = "short";
        continue;
      case "unit-width-full-name":
        t.currencyDisplay = "name", t.unitDisplay = "long";
        continue;
      case "unit-width-iso-code":
        t.currencyDisplay = "symbol";
        continue;
      case "scale":
        t.scale = parseFloat(i.options[0]);
        continue;
      case "rounding-mode-floor":
        t.roundingMode = "floor";
        continue;
      case "rounding-mode-ceiling":
        t.roundingMode = "ceil";
        continue;
      case "rounding-mode-down":
        t.roundingMode = "trunc";
        continue;
      case "rounding-mode-up":
        t.roundingMode = "expand";
        continue;
      case "rounding-mode-half-even":
        t.roundingMode = "halfEven";
        continue;
      case "rounding-mode-half-down":
        t.roundingMode = "halfTrunc";
        continue;
      case "rounding-mode-half-up":
        t.roundingMode = "halfExpand";
        continue;
      // https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#integer-width
      case "integer-width":
        if (i.options.length > 1)
          throw new RangeError("integer-width stems only accept a single optional option");
        i.options[0].replace(p0, function(s, u, c, d, f, v) {
          if (u)
            t.minimumIntegerDigits = c.length;
          else {
            if (d && f)
              throw new Error("We currently do not support maximum integer digits");
            if (v)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (Zs.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (Il.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Il, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = i.options[0];
      r === "w" ? t = we(we({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = we(we({}, t), Vl(r)));
      continue;
    }
    if (Ks.test(i.stem)) {
      t = we(we({}, t), Vl(i.stem));
      continue;
    }
    var l = Qs(i.stem);
    l && (t = we(we({}, t), l));
    var o = w0(i.stem);
    o && (t = we(we({}, t), o));
  }
  return t;
}
var Zn = {
  "001": [
    "H",
    "h"
  ],
  419: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  AC: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  AD: [
    "H",
    "hB"
  ],
  AE: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  AF: [
    "H",
    "hb",
    "hB",
    "h"
  ],
  AG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  AI: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  AL: [
    "h",
    "H",
    "hB"
  ],
  AM: [
    "H",
    "hB"
  ],
  AO: [
    "H",
    "hB"
  ],
  AR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  AS: [
    "h",
    "H"
  ],
  AT: [
    "H",
    "hB"
  ],
  AU: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  AW: [
    "H",
    "hB"
  ],
  AX: [
    "H"
  ],
  AZ: [
    "H",
    "hB",
    "h"
  ],
  BA: [
    "H",
    "hB",
    "h"
  ],
  BB: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BD: [
    "h",
    "hB",
    "H"
  ],
  BE: [
    "H",
    "hB"
  ],
  BF: [
    "H",
    "hB"
  ],
  BG: [
    "H",
    "hB",
    "h"
  ],
  BH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  BI: [
    "H",
    "h"
  ],
  BJ: [
    "H",
    "hB"
  ],
  BL: [
    "H",
    "hB"
  ],
  BM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BN: [
    "hb",
    "hB",
    "h",
    "H"
  ],
  BO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  BQ: [
    "H"
  ],
  BR: [
    "H",
    "hB"
  ],
  BS: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BT: [
    "h",
    "H"
  ],
  BW: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  BY: [
    "H",
    "h"
  ],
  BZ: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CA: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  CC: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CD: [
    "hB",
    "H"
  ],
  CF: [
    "H",
    "h",
    "hB"
  ],
  CG: [
    "H",
    "hB"
  ],
  CH: [
    "H",
    "hB",
    "h"
  ],
  CI: [
    "H",
    "hB"
  ],
  CK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CL: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CM: [
    "H",
    "h",
    "hB"
  ],
  CN: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  CO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CP: [
    "H"
  ],
  CR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CU: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CV: [
    "H",
    "hB"
  ],
  CW: [
    "H",
    "hB"
  ],
  CX: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CY: [
    "h",
    "H",
    "hb",
    "hB"
  ],
  CZ: [
    "H"
  ],
  DE: [
    "H",
    "hB"
  ],
  DG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  DJ: [
    "h",
    "H"
  ],
  DK: [
    "H"
  ],
  DM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  DO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  DZ: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  EA: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  EC: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  EE: [
    "H",
    "hB"
  ],
  EG: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  EH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  ER: [
    "h",
    "H"
  ],
  ES: [
    "H",
    "hB",
    "h",
    "hb"
  ],
  ET: [
    "hB",
    "hb",
    "h",
    "H"
  ],
  FI: [
    "H"
  ],
  FJ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  FK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  FM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  FO: [
    "H",
    "h"
  ],
  FR: [
    "H",
    "hB"
  ],
  GA: [
    "H",
    "hB"
  ],
  GB: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GD: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GE: [
    "H",
    "hB",
    "h"
  ],
  GF: [
    "H",
    "hB"
  ],
  GG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GH: [
    "h",
    "H"
  ],
  GI: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GL: [
    "H",
    "h"
  ],
  GM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GN: [
    "H",
    "hB"
  ],
  GP: [
    "H",
    "hB"
  ],
  GQ: [
    "H",
    "hB",
    "h",
    "hb"
  ],
  GR: [
    "h",
    "H",
    "hb",
    "hB"
  ],
  GT: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  GU: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GW: [
    "H",
    "hB"
  ],
  GY: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  HK: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  HN: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  HR: [
    "H",
    "hB"
  ],
  HU: [
    "H",
    "h"
  ],
  IC: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  ID: [
    "H"
  ],
  IE: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IL: [
    "H",
    "hB"
  ],
  IM: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IN: [
    "h",
    "H"
  ],
  IO: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IQ: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  IR: [
    "hB",
    "H"
  ],
  IS: [
    "H"
  ],
  IT: [
    "H",
    "hB"
  ],
  JE: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  JM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  JO: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  JP: [
    "H",
    "K",
    "h"
  ],
  KE: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  KG: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  KH: [
    "hB",
    "h",
    "H",
    "hb"
  ],
  KI: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KM: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  KN: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KP: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  KR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  KW: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  KY: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KZ: [
    "H",
    "hB"
  ],
  LA: [
    "H",
    "hb",
    "hB",
    "h"
  ],
  LB: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  LC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  LI: [
    "H",
    "hB",
    "h"
  ],
  LK: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  LR: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  LS: [
    "h",
    "H"
  ],
  LT: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  LU: [
    "H",
    "h",
    "hB"
  ],
  LV: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  LY: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MA: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  MC: [
    "H",
    "hB"
  ],
  MD: [
    "H",
    "hB"
  ],
  ME: [
    "H",
    "hB",
    "h"
  ],
  MF: [
    "H",
    "hB"
  ],
  MG: [
    "H",
    "h"
  ],
  MH: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  ML: [
    "H"
  ],
  MM: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  MN: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  MO: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MP: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MQ: [
    "H",
    "hB"
  ],
  MR: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MS: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  MT: [
    "H",
    "h"
  ],
  MU: [
    "H",
    "h"
  ],
  MV: [
    "H",
    "h"
  ],
  MW: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MX: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  MY: [
    "hb",
    "hB",
    "h",
    "H"
  ],
  MZ: [
    "H",
    "hB"
  ],
  NA: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  NC: [
    "H",
    "hB"
  ],
  NE: [
    "H"
  ],
  NF: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NI: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  NL: [
    "H",
    "hB"
  ],
  NO: [
    "H",
    "h"
  ],
  NP: [
    "H",
    "h",
    "hB"
  ],
  NR: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NU: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NZ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  OM: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PA: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PE: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PF: [
    "H",
    "h",
    "hB"
  ],
  PG: [
    "h",
    "H"
  ],
  PH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PK: [
    "h",
    "hB",
    "H"
  ],
  PL: [
    "H",
    "h"
  ],
  PM: [
    "H",
    "hB"
  ],
  PN: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  PR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PS: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PT: [
    "H",
    "hB"
  ],
  PW: [
    "h",
    "H"
  ],
  PY: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  QA: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  RE: [
    "H",
    "hB"
  ],
  RO: [
    "H",
    "hB"
  ],
  RS: [
    "H",
    "hB",
    "h"
  ],
  RU: [
    "H"
  ],
  RW: [
    "H",
    "h"
  ],
  SA: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SB: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SC: [
    "H",
    "h",
    "hB"
  ],
  SD: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SE: [
    "H"
  ],
  SG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SH: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  SI: [
    "H",
    "hB"
  ],
  SJ: [
    "H"
  ],
  SK: [
    "H"
  ],
  SL: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SM: [
    "H",
    "h",
    "hB"
  ],
  SN: [
    "H",
    "h",
    "hB"
  ],
  SO: [
    "h",
    "H"
  ],
  SR: [
    "H",
    "hB"
  ],
  SS: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  ST: [
    "H",
    "hB"
  ],
  SV: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  SX: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  SY: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SZ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TA: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  TC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TD: [
    "h",
    "H",
    "hB"
  ],
  TF: [
    "H",
    "h",
    "hB"
  ],
  TG: [
    "H",
    "hB"
  ],
  TH: [
    "H",
    "h"
  ],
  TJ: [
    "H",
    "h"
  ],
  TL: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  TM: [
    "H",
    "h"
  ],
  TN: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  TO: [
    "h",
    "H"
  ],
  TR: [
    "H",
    "hB"
  ],
  TT: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TW: [
    "hB",
    "hb",
    "h",
    "H"
  ],
  TZ: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  UA: [
    "H",
    "hB",
    "h"
  ],
  UG: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  UM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  US: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  UY: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  UZ: [
    "H",
    "hB",
    "h"
  ],
  VA: [
    "H",
    "h",
    "hB"
  ],
  VC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VE: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  VG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VI: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VN: [
    "H",
    "h"
  ],
  VU: [
    "h",
    "H"
  ],
  WF: [
    "H",
    "hB"
  ],
  WS: [
    "h",
    "H"
  ],
  XK: [
    "H",
    "hB",
    "h"
  ],
  YE: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  YT: [
    "H",
    "hB"
  ],
  ZA: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  ZM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  ZW: [
    "H",
    "h"
  ],
  "af-ZA": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "ar-001": [
    "h",
    "hB",
    "hb",
    "H"
  ],
  "ca-ES": [
    "H",
    "h",
    "hB"
  ],
  "en-001": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "en-HK": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "en-IL": [
    "H",
    "h",
    "hb",
    "hB"
  ],
  "en-MY": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "es-BR": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "es-ES": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "es-GQ": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "fr-CA": [
    "H",
    "h",
    "hB"
  ],
  "gl-ES": [
    "H",
    "h",
    "hB"
  ],
  "gu-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "hi-IN": [
    "hB",
    "h",
    "H"
  ],
  "it-CH": [
    "H",
    "h",
    "hB"
  ],
  "it-IT": [
    "H",
    "h",
    "hB"
  ],
  "kn-IN": [
    "hB",
    "h",
    "H"
  ],
  "ml-IN": [
    "hB",
    "h",
    "H"
  ],
  "mr-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "pa-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "ta-IN": [
    "hB",
    "h",
    "hb",
    "H"
  ],
  "te-IN": [
    "hB",
    "h",
    "H"
  ],
  "zu-ZA": [
    "H",
    "hB",
    "hb",
    "h"
  ]
};
function k0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var r = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        r++, a++;
      var l = 1 + (r & 1), o = r < 2 ? 1 : 3 + (r >> 1), s = "a", u = C0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; l-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function C0(e) {
  var t = e.hourCycle;
  if (t === void 0 && // @ts-ignore hourCycle(s) is not identified yet
  e.hourCycles && // @ts-ignore
  e.hourCycles.length && (t = e.hourCycles[0]), t)
    switch (t) {
      case "h24":
        return "k";
      case "h23":
        return "H";
      case "h12":
        return "h";
      case "h11":
        return "K";
      default:
        throw new Error("Invalid hourCycle");
    }
  var n = e.language, a;
  n !== "root" && (a = e.maximize().region);
  var i = Zn[a || ""] || Zn[n || ""] || Zn["".concat(n, "-001")] || Zn["001"];
  return i[0];
}
var ai, _0 = new RegExp("^".concat(Ys.source, "*")), x0 = new RegExp("".concat(Ys.source, "*$"));
function ye(e, t) {
  return { start: e, end: t };
}
var E0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), P0 = !!String.fromCodePoint, A0 = !!Object.fromEntries, T0 = !!String.prototype.codePointAt, I0 = !!String.prototype.trimStart, V0 = !!String.prototype.trimEnd, B0 = !!Number.isSafeInteger, O0 = B0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Oi = !0;
try {
  var L0 = eu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Oi = ((ai = L0.exec("a")) === null || ai === void 0 ? void 0 : ai[0]) === "a";
} catch {
  Oi = !1;
}
var Ol = E0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Li = P0 ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var a = "", i = t.length, r = 0, l; i > r; ) {
      if (l = t[r++], l > 1114111)
        throw RangeError(l + " is not a valid code point");
      a += l < 65536 ? String.fromCharCode(l) : String.fromCharCode(((l -= 65536) >> 10) + 55296, l % 1024 + 56320);
    }
    return a;
  }
), Ll = (
  // native
  A0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var r = i[a], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), Js = T0 ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var a = t.length;
    if (!(n < 0 || n >= a)) {
      var i = t.charCodeAt(n), r;
      return i < 55296 || i > 56319 || n + 1 === a || (r = t.charCodeAt(n + 1)) < 56320 || r > 57343 ? i : (i - 55296 << 10) + (r - 56320) + 65536;
    }
  }
), N0 = I0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(_0, "");
  }
), R0 = V0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(x0, "");
  }
);
function eu(e, t) {
  return new RegExp(e, t);
}
var Ni;
if (Oi) {
  var Nl = eu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ni = function(t, n) {
    var a;
    Nl.lastIndex = n;
    var i = Nl.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Ni = function(t, n) {
    for (var a = []; ; ) {
      var i = Js(t, n);
      if (i === void 0 || tu(i) || H0(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Li.apply(void 0, a);
  };
var D0 = (
  /** @class */
  function() {
    function e(t, n) {
      n === void 0 && (n = {}), this.message = t, this.position = { offset: 0, line: 1, column: 1 }, this.ignoreTag = !!n.ignoreTag, this.locale = n.locale, this.requiresOtherClause = !!n.requiresOtherClause, this.shouldParseSkeletons = !!n.shouldParseSkeletons;
    }
    return e.prototype.parse = function() {
      if (this.offset() !== 0)
        throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, e.prototype.parseMessage = function(t, n, a) {
      for (var i = []; !this.isEOF(); ) {
        var r = this.char();
        if (r === 123) {
          var l = this.parseArgument(t, a);
          if (l.err)
            return l;
          i.push(l.val);
        } else {
          if (r === 125 && t > 0)
            break;
          if (r === 35 && (n === "plural" || n === "selectordinal")) {
            var o = this.clonePosition();
            this.bump(), i.push({
              type: Ae.pound,
              location: ye(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(ge.UNMATCHED_CLOSING_TAG, ye(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && Ri(this.peek() || 0)) {
            var l = this.parseTag(t, n);
            if (l.err)
              return l;
            i.push(l.val);
          } else {
            var l = this.parseLiteral(t, n);
            if (l.err)
              return l;
            i.push(l.val);
          }
        }
      }
      return { val: i, err: null };
    }, e.prototype.parseTag = function(t, n) {
      var a = this.clonePosition();
      this.bump();
      var i = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>"))
        return {
          val: {
            type: Ae.literal,
            value: "<".concat(i, "/>"),
            location: ye(a, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var l = r.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Ri(this.char()))
            return this.error(ge.INVALID_TAG, ye(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(ge.UNMATCHED_CLOSING_TAG, ye(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ae.tag,
              value: i,
              children: l,
              location: ye(a, this.clonePosition())
            },
            err: null
          } : this.error(ge.INVALID_TAG, ye(o, this.clonePosition())));
        } else
          return this.error(ge.UNCLOSED_TAG, ye(a, this.clonePosition()));
      } else
        return this.error(ge.INVALID_TAG, ye(a, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && F0(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var a = this.clonePosition(), i = ""; ; ) {
        var r = this.tryParseQuote(n);
        if (r) {
          i += r;
          continue;
        }
        var l = this.tryParseUnquoted(t, n);
        if (l) {
          i += l;
          continue;
        }
        var o = this.tryParseLeftAngleBracket();
        if (o) {
          i += o;
          continue;
        }
        break;
      }
      var s = ye(a, this.clonePosition());
      return {
        val: { type: Ae.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !M0(this.peek() || 0)) ? (this.bump(), "<") : null;
    }, e.prototype.tryParseQuote = function(t) {
      if (this.isEOF() || this.char() !== 39)
        return null;
      switch (this.peek()) {
        case 39:
          return this.bump(), this.bump(), "'";
        // '{', '<', '>', '}'
        case 123:
        case 60:
        case 62:
        case 125:
          break;
        case 35:
          if (t === "plural" || t === "selectordinal")
            break;
          return null;
        default:
          return null;
      }
      this.bump();
      var n = [this.char()];
      for (this.bump(); !this.isEOF(); ) {
        var a = this.char();
        if (a === 39)
          if (this.peek() === 39)
            n.push(39), this.bump();
          else {
            this.bump();
            break;
          }
        else
          n.push(a);
        this.bump();
      }
      return Li.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Li(a));
    }, e.prototype.parseArgument = function(t, n) {
      var a = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, ye(a, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(ge.EMPTY_ARGUMENT, ye(a, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(ge.MALFORMED_ARGUMENT, ye(a, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, ye(a, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Ae.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: ye(a, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, ye(a, this.clonePosition())) : this.parseArgumentOptions(t, n, i, a);
        default:
          return this.error(ge.MALFORMED_ARGUMENT, ye(a, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), a = Ni(this.message, n), i = n + a.length;
      this.bumpTo(i);
      var r = this.clonePosition(), l = ye(t, r);
      return { value: a, location: l };
    }, e.prototype.parseArgumentOptions = function(t, n, a, i) {
      var r, l = this.clonePosition(), o = this.parseIdentifierIfPossible().value, s = this.clonePosition();
      switch (o) {
        case "":
          return this.error(ge.EXPECT_ARGUMENT_TYPE, ye(l, s));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var u = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var c = this.clonePosition(), d = this.parseSimpleArgStyleIfPossible();
            if (d.err)
              return d;
            var f = R0(d.val);
            if (f.length === 0)
              return this.error(ge.EXPECT_ARGUMENT_STYLE, ye(this.clonePosition(), this.clonePosition()));
            var v = ye(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var g = ye(i, this.clonePosition());
          if (u && Ol(u == null ? void 0 : u.style, "::", 0)) {
            var y = N0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Ae.number, value: a, location: g, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(ge.EXPECT_DATE_TIME_SKELETON, g);
              var h = y;
              this.locale && (h = k0(y, this.locale));
              var f = {
                type: yn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? m0(h) : {}
              }, b = o === "date" ? Ae.date : Ae.time;
              return {
                val: { type: b, value: a, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ae.number : o === "date" ? Ae.date : Ae.time,
              value: a,
              location: g,
              style: (r = u == null ? void 0 : u.style) !== null && r !== void 0 ? r : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var p = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(ge.EXPECT_SELECT_ARGUMENT_OPTIONS, ye(p, we({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), x = 0;
          if (o !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ye(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), x = d.val;
          }
          var k = this.tryParsePluralOrSelectOptions(t, o, n, w);
          if (k.err)
            return k;
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var A = ye(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ae.select,
              value: a,
              options: Ll(k.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: Ae.plural,
              value: a,
              options: Ll(k.val),
              offset: x,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(ge.INVALID_ARGUMENT_TYPE, ye(l, s));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, ye(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var a = this.char();
        switch (a) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(ge.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, ye(i, this.clonePosition()));
            this.bump();
            break;
          }
          case 123: {
            t += 1, this.bump();
            break;
          }
          case 125: {
            if (t > 0)
              t -= 1;
            else
              return {
                val: this.message.slice(n.offset, this.offset()),
                err: null
              };
            break;
          }
          default:
            this.bump();
            break;
        }
      }
      return {
        val: this.message.slice(n.offset, this.offset()),
        err: null
      };
    }, e.prototype.parseNumberSkeletonFromString = function(t, n) {
      var a = [];
      try {
        a = y0(t);
      } catch {
        return this.error(ge.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: yn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? S0(a) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, a, i) {
      for (var r, l = !1, o = [], s = /* @__PURE__ */ new Set(), u = i.value, c = i.location; ; ) {
        if (u.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(ge.EXPECT_PLURAL_ARGUMENT_SELECTOR, ge.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = ye(d, this.clonePosition()), u = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (s.has(u))
          return this.error(n === "select" ? ge.DUPLICATE_SELECT_ARGUMENT_SELECTOR : ge.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        u === "other" && (l = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? ge.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : ge.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, ye(this.clonePosition(), this.clonePosition()));
        var m = this.parseMessage(t + 1, n, a);
        if (m.err)
          return m;
        var g = this.tryParseArgumentClose(v);
        if (g.err)
          return g;
        o.push([
          u,
          {
            value: m.val,
            location: ye(v, this.clonePosition())
          }
        ]), s.add(u), this.bumpSpace(), r = this.parseIdentifierIfPossible(), u = r.value, c = r.location;
      }
      return o.length === 0 ? this.error(n === "select" ? ge.EXPECT_SELECT_ARGUMENT_SELECTOR : ge.EXPECT_PLURAL_ARGUMENT_SELECTOR, ye(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !l ? this.error(ge.MISSING_OTHER_CLAUSE, ye(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var a = 1, i = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (a = -1);
      for (var r = !1, l = 0; !this.isEOF(); ) {
        var o = this.char();
        if (o >= 48 && o <= 57)
          r = !0, l = l * 10 + (o - 48), this.bump();
        else
          break;
      }
      var s = ye(i, this.clonePosition());
      return r ? (l *= a, O0(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
    }, e.prototype.offset = function() {
      return this.position.offset;
    }, e.prototype.isEOF = function() {
      return this.offset() === this.message.length;
    }, e.prototype.clonePosition = function() {
      return {
        offset: this.position.offset,
        line: this.position.line,
        column: this.position.column
      };
    }, e.prototype.char = function() {
      var t = this.position.offset;
      if (t >= this.message.length)
        throw Error("out of bound");
      var n = Js(this.message, t);
      if (n === void 0)
        throw Error("Offset ".concat(t, " is at invalid UTF-16 code unit boundary"));
      return n;
    }, e.prototype.error = function(t, n) {
      return {
        val: null,
        err: {
          kind: t,
          message: this.message,
          location: n
        }
      };
    }, e.prototype.bump = function() {
      if (!this.isEOF()) {
        var t = this.char();
        t === 10 ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += t < 65536 ? 1 : 2);
      }
    }, e.prototype.bumpIf = function(t) {
      if (Ol(this.message, t, this.offset())) {
        for (var n = 0; n < t.length; n++)
          this.bump();
        return !0;
      }
      return !1;
    }, e.prototype.bumpUntil = function(t) {
      var n = this.offset(), a = this.message.indexOf(t, n);
      return a >= 0 ? (this.bumpTo(a), !0) : (this.bumpTo(this.message.length), !1);
    }, e.prototype.bumpTo = function(t) {
      if (this.offset() > t)
        throw Error("targetOffset ".concat(t, " must be greater than or equal to the current offset ").concat(this.offset()));
      for (t = Math.min(t, this.message.length); ; ) {
        var n = this.offset();
        if (n === t)
          break;
        if (n > t)
          throw Error("targetOffset ".concat(t, " is at invalid UTF-16 code unit boundary"));
        if (this.bump(), this.isEOF())
          break;
      }
    }, e.prototype.bumpSpace = function() {
      for (; !this.isEOF() && tu(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), a = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return a ?? null;
    }, e;
  }()
);
function Ri(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function M0(e) {
  return Ri(e) || e === 47;
}
function F0(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function tu(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function H0(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Di(e) {
  e.forEach(function(t) {
    if (delete t.location, zs(t) || Ws(t))
      for (var n in t.options)
        delete t.options[n].location, Di(t.options[n].value);
    else Us(t) && Xs(t.style) || (Gs(t) || js(t)) && Bi(t.style) ? delete t.style.location : qs(t) && Di(t.children);
  });
}
function $0(e, t) {
  t === void 0 && (t = {}), t = we({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new D0(e, t).parse();
  if (n.err) {
    var a = SyntaxError(ge[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Di(n.val), n.val;
}
var bn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(bn || (bn = {}));
var Ma = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a, i) {
      var r = e.call(this, n) || this;
      return r.code = a, r.originalMessage = i, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Rl = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a, i, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), bn.INVALID_VALUE, r) || this;
    }
    return t;
  }(Ma)
), U0 = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), bn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Ma)
), G0 = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), bn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Ma)
), qe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(qe || (qe = {}));
function j0(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== qe.literal || n.type !== qe.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function z0(e) {
  return typeof e == "function";
}
function ia(e, t, n, a, i, r, l) {
  if (e.length === 1 && Tl(e[0]))
    return [
      {
        type: qe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Tl(c)) {
      o.push({
        type: qe.literal,
        value: c.value
      });
      continue;
    }
    if (v0(c)) {
      typeof r == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new G0(d, l);
    var f = i[d];
    if (f0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (Gs(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Bi(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (js(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Bi(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Us(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : Xs(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: qe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (qs(c)) {
      var m = c.children, g = c.value, y = i[g];
      if (!z0(y))
        throw new U0(g, "function", l);
      var h = ia(m, t, n, a, i, r), b = y(h.map(function(x) {
        return x.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(x) {
        return {
          type: typeof x == "string" ? qe.literal : qe.object,
          value: x
        };
      }));
    }
    if (zs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ia(p.value, t, n, a, i));
      continue;
    }
    if (Ws(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Ma(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, bn.MISSING_INTL_API, l);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ia(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return j0(o);
}
function W0(e, t) {
  return t ? we(we(we({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = we(we({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function q0(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = W0(e[a], t[a]), n;
  }, we({}, e)) : e;
}
function ii(e) {
  return {
    create: function() {
      return {
        get: function(t) {
          return e[t];
        },
        set: function(t, n) {
          e[t] = n;
        }
      };
    }
  };
}
function X0(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: ti(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.NumberFormat).bind.apply(t, ei([void 0], n, !1)))();
    }, {
      cache: ii(e.number),
      strategy: ni.variadic
    }),
    getDateTimeFormat: ti(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, ei([void 0], n, !1)))();
    }, {
      cache: ii(e.dateTime),
      strategy: ni.variadic
    }),
    getPluralRules: ti(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, ei([void 0], n, !1)))();
    }, {
      cache: ii(e.pluralRules),
      strategy: ni.variadic
    })
  };
}
var Y0 = (
  /** @class */
  function() {
    function e(t, n, a, i) {
      n === void 0 && (n = e.defaultLocale);
      var r = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(s) {
        var u = r.formatToParts(s);
        if (u.length === 1)
          return u[0].value;
        var c = u.reduce(function(d, f) {
          return !d.length || f.type !== qe.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(s) {
        return ia(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
      }, this.resolvedOptions = function() {
        var s;
        return {
          locale: ((s = r.resolvedLocale) === null || s === void 0 ? void 0 : s.toString()) || Intl.NumberFormat.supportedLocalesOf(r.locales)[0]
        };
      }, this.getAst = function() {
        return r.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var l = i || {};
        l.formatters;
        var o = r0(l, ["formatters"]);
        this.ast = e.__parse(t, we(we({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = q0(e.formats, a), this.formatters = i && i.formatters || X0(this.formatterCache);
    }
    return Object.defineProperty(e, "defaultLocale", {
      get: function() {
        return e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e.memoizedDefaultLocale;
      },
      enumerable: !1,
      configurable: !0
    }), e.memoizedDefaultLocale = null, e.resolveLocale = function(t) {
      if (!(typeof Intl.Locale > "u")) {
        var n = Intl.NumberFormat.supportedLocalesOf(t);
        return n.length > 0 ? new Intl.Locale(n[0]) : new Intl.Locale(typeof t == "string" ? t : t[0]);
      }
    }, e.__parse = $0, e.formats = {
      number: {
        integer: {
          maximumFractionDigits: 0
        },
        currency: {
          style: "currency"
        },
        percent: {
          style: "percent"
        }
      },
      date: {
        short: {
          month: "numeric",
          day: "numeric",
          year: "2-digit"
        },
        medium: {
          month: "short",
          day: "numeric",
          year: "numeric"
        },
        long: {
          month: "long",
          day: "numeric",
          year: "numeric"
        },
        full: {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric"
        }
      },
      time: {
        short: {
          hour: "numeric",
          minute: "numeric"
        },
        medium: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric"
        },
        long: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          timeZoneName: "short"
        },
        full: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          timeZoneName: "short"
        }
      }
    }, e;
  }()
), K0 = Y0;
const Z0 = () => {
  const e = /* @__PURE__ */ new Map();
  function t(i) {
    try {
      return !!Intl.NumberFormat.supportedLocalesOf(i).length;
    } catch {
      return !1;
    }
  }
  function n(i) {
    if (!e.get(i)) {
      let r = String(i).replace(/[^a-zA-Z]/g, "-");
      for (; !t(r); )
        r = r.split("-").slice(0, -1).join("-") || "en";
      e.set(i, r);
    }
    return e.get(i);
  }
  return Object.freeze({ getLanguage: n, format: ({ translation: i, language: r, params: l }) => {
    const o = !Object.values(l || {}).find((u) => typeof u == "function"), s = n(r);
    return new K0(i, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, Q0 = () => (e, t) => (t.setFinalFormatter(Z0()), e), J0 = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, ey = "Set your own", ty = "Other", ny = "Amount", ay = "Pick an amount", iy = "Enter a number, with a point for decimals", ry = "Copy", ly = "Copied", oy = "Copy failed", sy = "Select a color", uy = "Color picker", cy = "Color picker for {label}", dy = "Open color picker. Current color: {color}", fy = "Open color picker. No color selected", vy = "Clear color selection", hy = {
  rules: J0,
  set_your_own: ey,
  amount_picker_other: ty,
  amount_picker_amount: ny,
  amount_picker_empty: ay,
  amount_picker_unreadable: iy,
  copy: ry,
  copied: ly,
  copy_failed: oy,
  select_a_color: sy,
  color_picker: uy,
  color_picker_for: cy,
  color_picker_open: dy,
  color_picker_open_empty: fy,
  clear_color: vy
}, my = ["en"], gy = [...my, "en-US"], yy = {
  en: hy
}, nu = rm().use(lm()).use(Hh()).use(Q0()), by = window.location.hostname.startsWith("deploy-preview");
by && nu.use(im({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const it = nu.init({
  availableLanguages: [...gy],
  language: "en",
  staticData: yy
}), py = (e) => e == null ? !0 : Number(e) >= 0 && new jn(Number(e)).modulo(0.01).toNumber() === 0, wy = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : it.t("rules.positive_integer"), Sy = (e = 240) => (t) => (t || "").length <= e || it.t("rules.max_length", { limit: e }), ky = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || it.t("rules.min_length", { limit: e }), Cy = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || it.t("rules.max_value", { limit: e }), _y = (e = 0, t) => (n) => Number(n) >= e || t || it.t("rules.min_value", { limit: e }), xy = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || it.t("rules.url");
  }
  return !e || it.t("rules.required");
}, Ey = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Py = (e) => !!e || it.t("rules.required"), Ay = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || it.t("rules.email"), Ty = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Iy = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || it.t("form_hint_password_complexity"), Vy = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, By = (e) => (t) => (t == null ? void 0 : t.length) >= e || it.t("rules.array_min_length", { limit: e }), au = Pe({
  data() {
    return {
      rules: {
        arrayMinLength: By,
        domain: Ey,
        email: Ay,
        emailName: Ty,
        maxlength: Sy,
        maxTwoDecimal: py,
        maxValue: Cy,
        minlength: ky,
        minValue: _y,
        password: Iy,
        positiveInteger: wy,
        required: Py,
        unique: Vy,
        url: xy
      }
    };
  }
}), Oy = Pe({
  name: "GsInput",
  mixins: [au],
  emits: ["update:modelValue", "blur", "update:error"],
  methods: {
    input(e) {
      this.$emit("update:modelValue", e);
    },
    blur(e) {
      this.$emit("blur", e);
    },
    updateError(e) {
      this.$emit("update:error", e);
    }
  },
  props: {
    modelValue: {
      type: [String, Number]
    },
    hideDetails: {
      default: !0,
      type: Boolean
    },
    label: {
      type: String
    }
  }
});
function Ly(e, t, n, a, i, r) {
  return z(), Ie(Vn, ee({
    "hide-details": e.hideDetails,
    label: e.label,
    "model-value": e.modelValue,
    class: "gs-input",
    color: "green",
    flat: ""
  }, e.$attrs, {
    variant: "outlined",
    onBlur: e.blur,
    "onUpdate:modelValue": e.input
  }), ka({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: he(() => [
        Be(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const iu = /* @__PURE__ */ Fe(Oy, [["render", Ly], ["__scopeId", "data-v-7750213e"]]), Ny = /* @__PURE__ */ Pe({
  inheritAttrs: !1,
  __name: "GsDateInput",
  props: {
    modelValue: { default: null },
    range: { type: Boolean, default: !1 },
    hideDetails: { type: Boolean, default: !0 },
    min: { default: void 0 },
    max: { default: void 0 },
    allowedDates: { type: Function, default: void 0 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = q(!1), r = q(null), l = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), o = _(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = l.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${l.format(new Date(c[c.length - 1]))}`;
    });
    function s(c) {
      i.value = c, r.value = null;
    }
    function u(c) {
      if (Array.isArray(c) && c.length < 2) {
        r.value = c;
        return;
      }
      a("update:modelValue", c), s(!1);
    }
    return (c, d) => (z(), Ie(Un, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: he(({ props: f }) => [
        E(Vn, ee({ ...c.$attrs, ...f }, {
          "model-value": o.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => v || a("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: he(() => [
        E(As, {
          "model-value": r.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), Ry = { class: "gs-action-button__label" }, Dy = { class: "gs-action-button__item-content" }, My = { class: "gs-action-button__item-text" }, Fy = { class: "gs-action-button__item-title" }, Hy = { class: "gs-action-button__item-description" }, $y = /* @__PURE__ */ Pe({
  __name: "GsActionButton",
  props: {
    label: { default: "Actions" },
    items: { default: () => [] },
    disabled: { type: Boolean },
    fullWidth: { type: Boolean },
    width: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    var l;
    const n = e, a = t, i = (l = Fl()) == null ? void 0 : l.appContext.config.globalProperties.$router;
    function r(o, s) {
      o.to && i && i.push(o.to), a("select", o, s);
    }
    return (o, s) => (z(), Ie(pe(Un), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: he(({ props: u }) => [
        E(pe(mt), ee(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: he(() => [
            E(pe(ke), { size: "20" }, {
              default: he(() => [...s[0] || (s[0] = [
                Qe("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: he(() => [
            E(pe(ke), { size: "20" }, {
              default: he(() => [...s[1] || (s[1] = [
                Qe("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: he(() => [
            C("span", Ry, de(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: he(() => [
        E(pe(ns), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: he(() => [
            (z(!0), Z(be, null, ct(n.items, (u, c) => (z(), Ie(pe(In), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: he(() => [
                C("div", Dy, [
                  E(pe(ke), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: he(() => [
                      Qe(de(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", My, [
                    C("span", Fy, de(u.title), 1),
                    C("span", Hy, de(u.text), 1)
                  ])
                ])
              ]),
              _: 2
            }, 1032, ["onClick"]))), 128))
          ]),
          _: 1
        }, 8, ["style"])
      ]),
      _: 1
    }));
  }
}), Uy = /* @__PURE__ */ Fe($y, [["__scopeId", "data-v-b5e0b226"]]), Gy = ["aria-disabled", "aria-label"], jy = /* @__PURE__ */ Pe({
  __name: "GsActionCard",
  props: {
    padding: {},
    width: { default: "auto" },
    height: { default: "auto" },
    disabled: { type: Boolean, default: !1 },
    fullWidth: { type: Boolean, default: !1 },
    ariaLabel: {},
    selected: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = _(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), r = (l) => {
      n.disabled || a("click", l);
    };
    return (l, o) => (z(), Z("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: G(i.value),
      style: te({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: r
    }, [
      Be(l.$slots, "default", {}, void 0, !0)
    ], 14, Gy));
  }
}), Mi = /* @__PURE__ */ Fe(jy, [["__scopeId", "data-v-cc98c1b9"]]), zy = { class: "gs-tooltip" }, Wy = { class: "gs-tooltip__popup" }, qy = /* @__PURE__ */ Pe({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = _(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), a = _(() => t.placement || "top");
    return (i, r) => (z(), Z("div", zy, [
      E(Kv, {
        class: G([n.value]),
        interactive: !0,
        location: a.value,
        "open-on-click": !0,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2"
      }, {
        activator: he(({ props: l }) => [
          i.$slots.activator ? Be(i.$slots, "activator", { props: l }, void 0, !0, 0) : (z(), Z("div", ee({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            E(ke, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: he(() => [
          C("div", Wy, de(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), ru = /* @__PURE__ */ Fe(qy, [["__scopeId", "data-v-f2322950"]]), Xy = { class: "gs-preset-input" }, Yy = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Ky = { class: "gs-preset-input__card-content" }, Zy = { class: "gs-preset-input__card-label" }, Qy = { class: "gs-preset-input__card-value" }, Jy = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, eb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, tb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, nb = /* @__PURE__ */ Pe({
  name: "GsPresetInput",
  __name: "GsPresetInput",
  props: {
    presets: {},
    modelValue: {},
    prefix: {},
    postfix: {},
    inputLabel: {},
    inputPlaceholder: {},
    inputRules: {},
    inputHideDetails: { type: Boolean },
    prependInner: {}
  },
  emits: ["update:model-value"],
  setup(e, { emit: t }) {
    const { t: n } = Gn(), a = e, i = _(() => a.presets.findIndex((c) => c.value === a.modelValue)), r = q(!1);
    St(() => {
      r.value = a.modelValue ? i.value === -1 : !1;
    });
    const l = t;
    function o(c) {
      const d = typeof c == "number" ? c : Number(c);
      l("update:model-value", d);
    }
    function s(c) {
      r.value = !1, l("update:model-value", a.presets[c].value);
    }
    function u() {
      r.value = !0, l("update:model-value", 0);
    }
    return (c, d) => (z(), Z("div", Xy, [
      C("div", Yy, [
        (z(!0), Z(be, null, ct(a.presets, (f, v) => (z(), Ie(Mi, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => s(v)
        }, {
          default: he(() => [
            C("div", Ky, [
              C("div", Zy, [
                Qe(de(f.label) + " ", 1),
                f.info ? (z(), Ie(ru, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : _e("", !0)
              ]),
              C("div", Qy, de(a.prefix || "") + de(f.value) + de(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        E(Mi, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: he(() => [
            C("div", Jy, [
              C("div", eb, de(pe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (z(), Z("div", tb, [
        E(iu, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, ka({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: he(() => [
              C("strong", null, de(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : _e("", !0)
    ]));
  }
}), ab = /* @__PURE__ */ Fe(nb, [["__scopeId", "data-v-4fa71879"]]), ib = {
  key: 0,
  class: "simple-table__loading"
}, rb = { class: "simple-table__header" }, lb = ["aria-hidden"], ob = {
  key: 2,
  class: "simple-table__empty"
}, sb = /* @__PURE__ */ Pe({
  name: "GsSimpleTable",
  __name: "GsSimpleTable",
  props: {
    columns: {},
    items: {},
    loading: { type: Boolean, default: !1 },
    minHeight: { default: "304px" },
    skeletonRowCount: { default: 4 },
    rowsClickable: { type: Boolean, default: !0 }
  },
  emits: ["row-click"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = _(() => ({
      "--simple-table-min-height": n.minHeight
    })), r = (l) => {
      n.rowsClickable && a("row-click", l);
    };
    return (l, o) => (z(), Z("div", {
      class: G(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (z(), Z("div", ib, [
        (z(!0), Z(be, null, ct(e.skeletonRowCount, (s) => (z(), Ie(Xv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (z(), Z(be, { key: 1 }, [
        C("div", rb, [
          (z(!0), Z(be, null, ct(e.columns, (s) => (z(), Z("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, de(s.label), 9, lb))), 128))
        ]),
        (z(!0), Z(be, null, ct(e.items, (s) => (z(), Ie(Ln(e.rowsClickable ? "button" : "div"), ee({
          key: s.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: he(() => [
            Be(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (z(), Z("div", ob, [
        Be(l.$slots, "empty")
      ]))
    ], 6));
  }
}), ub = {
  key: 1,
  class: "gs-layout-card__description"
}, cb = {
  key: 0,
  class: "gs-layout-card__actions"
}, db = {
  key: 1,
  class: "gs-layout-card__body"
}, fb = {
  key: 2,
  class: "gs-layout-card__footer"
}, vb = /* @__PURE__ */ Pe({
  inheritAttrs: !1,
  __name: "GsLayoutCard",
  props: {
    title: {},
    description: {},
    titleTag: { default: "h2" },
    titleSize: { default: "lg" },
    variant: { default: "card" },
    padding: { default: "default" },
    flushOnMobile: { type: Boolean, default: !1 },
    stretch: { type: Boolean, default: !1 },
    contentGap: { default: "sm" }
  },
  setup(e) {
    const t = e, n = hu(), a = mu(), i = _(() => [
      "gs-layout-card",
      `gs-layout-card--${t.variant}`,
      `gs-layout-card--padding-${t.padding}`,
      {
        "gs-layout-card--flush-mobile": t.flushOnMobile,
        "gs-layout-card--stretch": t.stretch,
        "gs-layout-card--gap-md": t.contentGap === "md",
        "gs-layout-card--has-footer": !!a.footer
      },
      n.class
    ]), r = _(() => {
      const l = { ...n };
      return delete l.class, l;
    });
    return (l, o) => (z(), Z("section", ee({ class: i.value }, r.value), [
      e.title || e.description || l.$slots.header || l.$slots.actions ? (z(), Z("header", {
        key: 0,
        class: G([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        Be(l.$slots, "header", {}, () => [
          C("div", {
            class: G([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (z(), Ie(Ln(e.titleTag), {
              key: 0,
              class: G(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: he(() => [
                Qe(de(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : _e("", !0),
            e.description ? (z(), Z("p", ub, de(e.description), 1)) : _e("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (z(), Z("div", cb, [
          Be(l.$slots, "actions", {}, void 0, !0)
        ])) : _e("", !0)
      ], 2)) : _e("", !0),
      l.$slots.default ? (z(), Z("div", db, [
        Be(l.$slots, "default", {}, void 0, !0)
      ])) : _e("", !0),
      l.$slots.footer ? (z(), Z("div", fb, [
        Be(l.$slots, "footer", {}, void 0, !0)
      ])) : _e("", !0)
    ], 16));
  }
}), hb = /* @__PURE__ */ Fe(vb, [["__scopeId", "data-v-184a34e0"]]), mb = {
  dark: !1,
  colors: {
    primary: "#3B755F",
    secondary: "#E57066",
    black: "#212121",
    green: "#3B755F",
    lightGreen: "#AFC6BD",
    red: "#E57066",
    error: "#E57066",
    white: "#F9F9F9",
    grey: "#BBBBBB",
    beige: "#F2EBDB"
  }
}, gb = gu({
  icons: {
    defaultSet: "mdi",
    aliases: bc,
    sets: {
      mdi: pc
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: mb
    }
  }
});
function yb(e) {
  e.use(om, { tolgee: it }).use(gb);
}
const bb = {
  GsButton: oh,
  GsAlertBar: ih,
  GsFilter: Jm,
  GsMediaCard: Um,
  GsAmountPicker: Lm,
  GsCopyButton: Ps,
  GsCodeBlock: ym,
  GsColorPicker: Sm,
  GsTabs: ig,
  GsTag: og,
  GsSelect: ug,
  GsDivider: dg,
  GsInput: iu,
  GsDateInput: Ny,
  RulesMixin: au,
  GsActionButton: Uy,
  GsActionCard: Mi,
  GsTooltip: ru,
  GsPresetInput: ab,
  GsSimpleTable: sb,
  GsLayoutCard: hb
}, kb = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    yb(e);
    for (const [t, n] of Object.entries(bb))
      e.component(t, n);
  }
};
export {
  Uy as GsActionButton,
  Mi as GsActionCard,
  ih as GsAlertBar,
  Lm as GsAmountPicker,
  oh as GsButton,
  ym as GsCodeBlock,
  Sm as GsColorPicker,
  Ps as GsCopyButton,
  Ny as GsDateInput,
  dg as GsDivider,
  Jm as GsFilter,
  iu as GsInput,
  hb as GsLayoutCard,
  Um as GsMediaCard,
  ab as GsPresetInput,
  ug as GsSelect,
  sb as GsSimpleTable,
  ig as GsTabs,
  og as GsTag,
  ru as GsTooltip,
  au as RulesMixin,
  kb as default
};
