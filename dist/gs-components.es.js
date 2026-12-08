import { shallowRef as oe, reactive as It, watchEffect as xt, toRef as R, capitalize as Nr, Fragment as we, warn as jn, getCurrentInstance as Rr, inject as pe, computed as x, provide as Ke, ref as $, unref as ke, defineComponent as Se, h as dn, camelize as Dr, onBeforeUnmount as Je, watch as Q, readonly as na, onScopeDispose as Qe, effectScope as ia, toRaw as me, TransitionGroup as aa, Transition as Lt, createVNode as O, mergeProps as ee, toRefs as Hs, createElementVNode as P, normalizeStyle as ie, normalizeClass as G, toValue as gt, isRef as Ci, onBeforeMount as fn, nextTick as je, withDirectives as nt, vShow as vn, onMounted as kt, useId as jt, onUpdated as Fs, Text as $s, resolveDynamicComponent as zn, toDisplayString as fe, Teleport as Us, onDeactivated as Gs, cloneVNode as js, createTextVNode as dt, createElementBlock as J, openBlock as H, createCommentVNode as Ie, createBlock as _e, withCtx as le, renderSlot as Ge, withKeys as zs, renderList as St, onUnmounted as Vr, createSlots as Mr, useAttrs as Ws, useSlots as qs } from "vue";
import { createVuetify as Xs } from "vuetify";
function V(e, t) {
  return (n) => Object.keys(e).reduce((i, a) => {
    const o = typeof e[a] == "object" && e[a] != null && !Array.isArray(e[a]) ? e[a] : {
      type: e[a]
    };
    return n && a in n ? i[a] = {
      ...o,
      default: n[a]
    } : i[a] = o, t && !i[a].source && (i[a].source = t), i;
  }, {});
}
const he = V({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Ne = typeof window < "u", ra = Ne && "IntersectionObserver" in window;
function xa(e, t, n) {
  Ys(e, t), t.set(e, n);
}
function Ys(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function ka(e, t, n) {
  return e.set(Hr(e, t), n), n;
}
function ot(e, t) {
  return e.get(Hr(e, t));
}
function Hr(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Fr(e, t, n) {
  const i = t.length - 1;
  if (i < 0) return e === void 0 ? n : e;
  for (let a = 0; a < i; a++) {
    if (e == null)
      return n;
    e = e[t[a]];
  }
  return e == null || e[t[i]] === void 0 ? n : e[t[i]];
}
function Wn(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((i) => Wn(e[i], t[i]));
}
function Zs(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Fr(e, t.split("."), n));
}
function Jt(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const a = t(e, n);
    return typeof a > "u" ? n : a;
  }
  if (typeof t == "string") return Zs(e, t, n);
  if (Array.isArray(t)) return Fr(e, t, n);
  if (typeof t != "function") return n;
  const i = t(e, n);
  return typeof i > "u" ? n : i;
}
function $r(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, i) => t + i);
}
function Y(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function xi(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Aa(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Ks(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const Pa = Object.freeze({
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
});
function ri(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function Ur(e, t) {
  const n = {};
  for (const i of t)
    Object.prototype.hasOwnProperty.call(e, i) && (n[i] = e[i]);
  return n;
}
function Ta(e, t, n) {
  const i = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((o) => o instanceof RegExp ? o.test(r) : o === r) ? i[r] = e[r] : a[r] = e[r];
  return [i, a];
}
function hn(e, t) {
  const n = {
    ...e
  };
  return t.forEach((i) => delete n[i]), n;
}
const Gr = /^on[^a-z]/, jr = (e) => Gr.test(e), Js = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Qs(e) {
  const [t, n] = Ta(e, [Gr]), i = hn(t, Js), [a, r] = Ta(n, ["class", "style", "id", /^data-/]);
  return Object.assign(a, t), Object.assign(r, i), [a, r];
}
function ft(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function rn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function Oa(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function el(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const n = [];
  let i = 0;
  for (; i < e.length; )
    n.push(e.substr(i, t)), i += t;
  return n;
}
function Vt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const i = {};
  for (const a in e)
    i[a] = e[a];
  for (const a in t) {
    const r = e[a], o = t[a];
    if (Aa(r) && Aa(o)) {
      i[a] = Vt(r, o, n);
      continue;
    }
    if (n && Array.isArray(r) && Array.isArray(o)) {
      i[a] = n(r, o);
      continue;
    }
    i[a] = o;
  }
  return i;
}
function zr(e) {
  return e.map((t) => t.type === we ? zr(t.children) : t).flat();
}
function Bt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Bt.cache.has(e)) return Bt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Bt.cache.set(e, t), t;
}
Bt.cache = /* @__PURE__ */ new Map();
function en(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => en(e, n)).flat(1);
  if (t.suspense)
    return en(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => en(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return en(e, t.component.subTree).flat(1);
  }
  return [];
}
var Nt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap();
class tl {
  constructor(t) {
    xa(this, Nt, []), xa(this, Ot, 0), this.size = t;
  }
  get isFull() {
    return ot(Nt, this).length === this.size;
  }
  push(t) {
    ot(Nt, this)[ot(Ot, this)] = t, ka(Ot, this, (ot(Ot, this) + 1) % this.size);
  }
  values() {
    return ot(Nt, this).slice(ot(Ot, this)).concat(ot(Nt, this).slice(0, ot(Ot, this)));
  }
  clear() {
    ot(Nt, this).length = 0, ka(Ot, this, 0);
  }
}
function oa(e) {
  const t = It({});
  xt(() => {
    const i = e();
    for (const a in i)
      t[a] = i[a];
  }, {
    flush: "sync"
  });
  const n = {};
  for (const i in t)
    n[i] = R(() => t[i]);
  return n;
}
function Tn(e, t) {
  return e.includes(t);
}
function Wr(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const ze = () => [Function, Array];
function Ba(e, t) {
  return t = "on" + Nr(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function qr(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  if (Array.isArray(e))
    for (const a of e)
      a(...n);
  else typeof e == "function" && e(...n);
}
function ki(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((i) => `${i}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function Xr(e, t, n) {
  let i, a = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    a += r, i = e[a];
  while ((!i || i.offsetParent == null || !((n == null ? void 0 : n(i)) ?? !0)) && a < e.length && a >= 0);
  return i;
}
function an(e, t) {
  var i, a, r, o;
  const n = ki(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((i = n[0]) == null || i.focus());
  else if (t === "first")
    (a = n[0]) == null || a.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (o = n[t]) == null || o.focus();
  else {
    const s = Xr(n, t);
    s ? s.focus() : an(e, t === "next" ? "first" : "last");
  }
}
function nl(e, t) {
  if (!(Ne && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function il(e, t) {
  if (!Ne || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function al(e, t) {
  const n = e.clientX, i = e.clientY, a = t.getBoundingClientRect(), r = a.left, o = a.top, s = a.right, u = a.bottom;
  return n >= r && n <= s && i >= o && i <= u;
}
function On() {
  const e = oe(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Ks(e.value)
  }), t;
}
function rl(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
const Yr = ["top", "bottom"], ol = ["start", "end", "left", "right"];
function Ai(e, t) {
  let [n, i] = e.split(" ");
  return i || (i = Tn(Yr, n) ? "start" : Tn(ol, n) ? "top" : "center"), {
    side: Ia(n, t),
    align: Ia(i, t)
  };
}
function Ia(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function oi(e) {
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
function si(e) {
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
function La(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Na(e) {
  return Tn(Yr, e.side) ? "y" : "x";
}
class tt {
  constructor(t) {
    let {
      x: n,
      y: i,
      width: a,
      height: r
    } = t;
    this.x = n, this.y = i, this.width = a, this.height = r;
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
function Ra(e, t) {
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
function Zr(e) {
  return Array.isArray(e) ? new tt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function sl(e) {
  if (e === document.documentElement)
    return visualViewport ? new tt({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new tt({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new tt({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function sa(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), i = n.transform;
  if (i) {
    let a, r, o, s, u;
    if (i.startsWith("matrix3d("))
      a = i.slice(9, -1).split(/, /), r = Number(a[0]), o = Number(a[5]), s = Number(a[12]), u = Number(a[13]);
    else if (i.startsWith("matrix("))
      a = i.slice(7, -1).split(/, /), r = Number(a[0]), o = Number(a[3]), s = Number(a[4]), u = Number(a[5]);
    else
      return new tt(t);
    const l = n.transformOrigin, c = t.x - s - (1 - r) * parseFloat(l), d = t.y - u - (1 - o) * parseFloat(l.slice(l.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, v = o ? t.height / o : e.offsetHeight + 1;
    return new tt({
      x: c,
      y: d,
      width: f,
      height: v
    });
  } else
    return new tt(t);
}
function Mt(e, t, n) {
  if (typeof e.animate > "u") return {
    finished: Promise.resolve()
  };
  let i;
  try {
    i = e.animate(t, n);
  } catch {
    return {
      finished: Promise.resolve()
    };
  }
  return typeof i.finished > "u" && (i.finished = new Promise((a) => {
    i.onfinish = () => {
      a(i);
    };
  })), i;
}
const Sn = /* @__PURE__ */ new WeakMap();
function ll(e, t) {
  Object.keys(t).forEach((n) => {
    if (jr(n)) {
      const i = Wr(n), a = Sn.get(e);
      if (t[n] == null)
        a == null || a.forEach((r) => {
          const [o, s] = r;
          o === i && (e.removeEventListener(i, s), a.delete(r));
        });
      else if (!a || ![...a].some((r) => r[0] === i && r[1] === t[n])) {
        e.addEventListener(i, t[n]);
        const r = a || /* @__PURE__ */ new Set();
        r.add([i, t[n]]), Sn.has(e) || Sn.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function ul(e, t) {
  Object.keys(t).forEach((n) => {
    if (jr(n)) {
      const i = Wr(n), a = Sn.get(e);
      a == null || a.forEach((r) => {
        const [o, s] = r;
        o === i && (e.removeEventListener(i, s), a.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const Rt = 2.4, Da = 0.2126729, Va = 0.7151522, Ma = 0.072175, cl = 0.55, dl = 0.58, fl = 0.57, vl = 0.62, yn = 0.03, Ha = 1.45, hl = 5e-4, gl = 1.25, ml = 1.25, pl = 0.078, Fa = 12.82051282051282, bn = 0.06, yl = 1e-3;
function $a(e, t) {
  const n = (e.r / 255) ** Rt, i = (e.g / 255) ** Rt, a = (e.b / 255) ** Rt, r = (t.r / 255) ** Rt, o = (t.g / 255) ** Rt, s = (t.b / 255) ** Rt;
  let u = n * Da + i * Va + a * Ma, l = r * Da + o * Va + s * Ma;
  if (u <= yn && (u += (yn - u) ** Ha), l <= yn && (l += (yn - l) ** Ha), Math.abs(l - u) < hl) return 0;
  let c;
  if (l > u) {
    const d = (l ** cl - u ** dl) * gl;
    c = d < yl ? 0 : d < pl ? d - d * Fa * bn : d - bn;
  } else {
    const d = (l ** vl - u ** fl) * ml;
    c = d > -1e-3 ? 0 : d > -0.078 ? d - d * Fa * bn : d + bn;
  }
  return c * 100;
}
function Ht(e) {
  jn(`Vuetify: ${e}`);
}
function Kr(e) {
  jn(`Vuetify error: ${e}`);
}
function bl(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, jn(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
function Pi(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function wl(e) {
  return Pi(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Ua = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, _l = {
  rgb: (e, t, n, i) => ({
    r: e,
    g: t,
    b: n,
    a: i
  }),
  rgba: (e, t, n, i) => ({
    r: e,
    g: t,
    b: n,
    a: i
  }),
  hsl: (e, t, n, i) => Ga({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsla: (e, t, n, i) => Ga({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsv: (e, t, n, i) => on({
    h: e,
    s: t,
    v: n,
    a: i
  }),
  hsva: (e, t, n, i) => on({
    h: e,
    s: t,
    v: n,
    a: i
  })
};
function tn(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && Ht(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Ua.test(e)) {
    const {
      groups: t
    } = e.match(Ua), {
      fn: n,
      values: i
    } = t, a = i.split(/,\s*|\s*\/\s*|\s+/).map((r, o) => r.endsWith("%") || // unitless slv are %
    o > 0 && o < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return _l[n](...a);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((i) => i + i).join("") : [6, 8].includes(t.length) || Ht(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Ht(`'${e}' is not a valid hex(a) color`), Sl(t);
  } else if (typeof e == "object") {
    if (ri(e, ["r", "g", "b"]))
      return e;
    if (ri(e, ["h", "s", "l"]))
      return on(Jr(e));
    if (ri(e, ["h", "s", "v"]))
      return on(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function on(e) {
  const {
    h: t,
    s: n,
    v: i,
    a
  } = e, r = (s) => {
    const u = (s + t / 60) % 6;
    return i - i * n * Math.max(Math.min(u, 4 - u, 1), 0);
  }, o = [r(5), r(3), r(1)].map((s) => Math.round(s * 255));
  return {
    r: o[0],
    g: o[1],
    b: o[2],
    a
  };
}
function Ga(e) {
  return on(Jr(e));
}
function Jr(e) {
  const {
    h: t,
    s: n,
    l: i,
    a
  } = e, r = i + n * Math.min(i, 1 - i), o = r === 0 ? 0 : 2 - 2 * i / r;
  return {
    h: t,
    s: o,
    v: r,
    a
  };
}
function Sl(e) {
  e = El(e);
  let [t, n, i, a] = el(e, 2).map((r) => parseInt(r, 16));
  return a = a === void 0 ? a : a / 255, {
    r: t,
    g: n,
    b: i,
    a
  };
}
function El(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = Oa(Oa(e, 6), 8, "F")), e;
}
function Cl(e) {
  const t = Math.abs($a(tn(0), tn(e)));
  return Math.abs($a(tn(16777215), tn(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function xe(e, t) {
  const n = Rr();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function at() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = xe(e).type;
  return Bt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function xl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : xe("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const Bn = Symbol.for("vuetify:defaults");
function la() {
  const e = pe(Bn);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ua(e, t) {
  const n = la(), i = $(e), a = x(() => {
    if (ke(t == null ? void 0 : t.disabled)) return n.value;
    const o = ke(t == null ? void 0 : t.scoped), s = ke(t == null ? void 0 : t.reset), u = ke(t == null ? void 0 : t.root);
    if (i.value == null && !(o || s || u)) return n.value;
    let l = Vt(i.value, {
      prev: n.value
    });
    if (o) return l;
    if (s || u) {
      const c = Number(s || 1 / 0);
      for (let d = 0; d <= c && !(!l || !("prev" in l)); d++)
        l = l.prev;
      return l && typeof u == "string" && u in l && (l = Vt(Vt(l, {
        prev: l
      }), l[u])), l;
    }
    return l.prev ? Vt(l.prev, l) : l;
  });
  return Ke(Bn, a), a;
}
function kl(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Bt(t)] < "u");
}
function Al() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : la();
  const i = xe("useDefaults");
  if (t = t ?? i.type.name ?? i.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const a = x(() => {
    var u;
    return (u = n.value) == null ? void 0 : u[e._as ?? t];
  }), r = new Proxy(e, {
    get(u, l) {
      var v, m, h, b;
      const c = Reflect.get(u, l);
      if (l === "class" || l === "style")
        return [(v = a.value) == null ? void 0 : v[l], c].filter((g) => g != null);
      if (kl(i.vnode, l)) return c;
      const d = (m = a.value) == null ? void 0 : m[l];
      if (d !== void 0) return d;
      const f = (b = (h = n.value) == null ? void 0 : h.global) == null ? void 0 : b[l];
      return f !== void 0 ? f : c;
    }
  }), o = oe();
  xt(() => {
    if (a.value) {
      const u = Object.entries(a.value).filter((l) => {
        let [c] = l;
        return c.startsWith(c[0].toUpperCase());
      });
      o.value = u.length ? Object.fromEntries(u) : void 0;
    } else
      o.value = void 0;
  });
  function s() {
    const u = xl(Bn, i);
    Ke(Bn, x(() => o.value ? Vt((u == null ? void 0 : u.value) ?? {}, o.value) : u == null ? void 0 : u.value));
  }
  return {
    props: r,
    provideSubDefaults: s
  };
}
function gn(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Ht("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = V(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(i) {
      return Ur(i, t);
    }, e.props._as = String, e.setup = function(i, a) {
      const r = la();
      if (!r.value) return e._setup(i, a);
      const {
        props: o,
        provideSubDefaults: s
      } = Al(i, i._as ?? e.name, r), u = e._setup(o, a);
      return s(), u;
    };
  }
  return e;
}
function Z() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? gn : Se)(t);
}
function Qr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return Z()({
    name: n ?? Nr(Dr(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...he()
    },
    setup(i, a) {
      let {
        slots: r
      } = a;
      return () => {
        var o;
        return dn(i.tag, {
          class: [e, i.class],
          style: i.style
        }, (o = r.default) == null ? void 0 : o.call(r));
      };
    }
  });
}
function eo(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const In = "cubic-bezier(0.4, 0, 0.2, 1)", Pl = "cubic-bezier(0.0, 0, 0.2, 1)", Tl = "cubic-bezier(0.4, 0, 1, 1)";
function Ol(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? Bl(e) : ca(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function Ln(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (ca(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function ca(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function Bl(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function Il(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function re(e) {
  const t = xe("useRender");
  t.render = e;
}
function Ll(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = On(), i = $();
  if (Ne) {
    const a = new ResizeObserver((r) => {
      r.length && (t === "content" ? i.value = r[0].contentRect : i.value = r[0].target.getBoundingClientRect());
    });
    Je(() => {
      a.disconnect();
    }), Q(() => n.el, (r, o) => {
      o && (a.unobserve(o), i.value = void 0), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: na(i)
  };
}
function Ft(e, t) {
  let n;
  function i() {
    n = ia(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), i();
    }) : t());
  }
  Q(e, (a) => {
    a && !n ? i() : a || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Qe(() => {
    n == null || n.stop();
  });
}
function Pe(e, t, n) {
  let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = xe("useProxiedModel"), o = $(e[t] !== void 0 ? e[t] : n), s = Bt(t), l = s !== t ? x(() => {
    var d, f, v, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(s)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${s}`)));
  }) : x(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  Ft(() => !l.value, () => {
    Q(() => e[t], (d) => {
      o.value = d;
    });
  });
  const c = x({
    get() {
      const d = e[t];
      return i(l.value ? d : o.value);
    },
    set(d) {
      const f = a(d), v = me(l.value ? e[t] : o.value);
      v === f || i(v) === d || (o.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => l.value ? e[t] : o.value
  }), c;
}
const to = Symbol.for("vuetify:locale");
function da() {
  const e = pe(to);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function zt() {
  const e = pe(to);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const Ti = Symbol.for("vuetify:theme"), Re = V({
  theme: String
}, "theme");
function Fe(e) {
  xe("provideTheme");
  const t = pe(Ti, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), i = R(() => t.themes.value[n.value]), a = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: i,
    themeClasses: a
  };
  return Ke(Ti, r), r;
}
function Nl() {
  xe("useTheme");
  const e = pe(Ti, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const qe = V({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), Rl = V({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function $e(e, t, n) {
  return Z()({
    name: e,
    props: Rl({
      mode: n,
      origin: t
    }),
    setup(i, a) {
      let {
        slots: r
      } = a;
      const o = {
        onBeforeEnter(s) {
          i.origin && (s.style.transformOrigin = i.origin);
        },
        onLeave(s) {
          if (i.leaveAbsolute) {
            const {
              offsetTop: u,
              offsetLeft: l,
              offsetWidth: c,
              offsetHeight: d
            } = s;
            s._transitionInitialStyles = {
              position: s.style.position,
              top: s.style.top,
              left: s.style.left,
              width: s.style.width,
              height: s.style.height
            }, s.style.position = "absolute", s.style.top = `${u}px`, s.style.left = `${l}px`, s.style.width = `${c}px`, s.style.height = `${d}px`;
          }
          i.hideOnLeave && s.style.setProperty("display", "none", "important");
        },
        onAfterLeave(s) {
          if (i.leaveAbsolute && (s != null && s._transitionInitialStyles)) {
            const {
              position: u,
              top: l,
              left: c,
              width: d,
              height: f
            } = s._transitionInitialStyles;
            delete s._transitionInitialStyles, s.style.position = u || "", s.style.top = l || "", s.style.left = c || "", s.style.width = d || "", s.style.height = f || "";
          }
        }
      };
      return () => {
        const s = i.group ? aa : Lt;
        return dn(s, {
          name: i.disabled ? "" : e,
          css: !i.disabled,
          ...i.group ? void 0 : {
            mode: i.mode
          },
          ...i.disabled ? {} : o
        }, r.default);
      };
    }
  });
}
function no(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return Z()({
    name: e,
    props: {
      mode: {
        type: String,
        default: n
      },
      disabled: Boolean,
      group: Boolean
    },
    setup(i, a) {
      let {
        slots: r
      } = a;
      const o = i.group ? aa : Lt;
      return () => dn(o, {
        name: i.disabled ? "" : e,
        css: !i.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...i.disabled ? {} : t
      }, r.default);
    }
  });
}
function io() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", i = Dr(`offset-${n}`);
  return {
    onBeforeEnter(o) {
      o._parent = o.parentNode, o._initialStyle = {
        transition: o.style.transition,
        overflow: o.style.overflow,
        [n]: o.style[n]
      };
    },
    onEnter(o) {
      const s = o._initialStyle;
      if (!s) return;
      o.style.setProperty("transition", "none", "important"), o.style.overflow = "hidden";
      const u = `${o[i]}px`;
      o.style[n] = "0", o.offsetHeight, o.style.transition = s.transition, e && o._parent && o._parent.classList.add(e), requestAnimationFrame(() => {
        o.style[n] = u;
      });
    },
    onAfterEnter: r,
    onEnterCancelled: r,
    onLeave(o) {
      o._initialStyle = {
        transition: "",
        overflow: o.style.overflow,
        [n]: o.style[n]
      }, o.style.overflow = "hidden", o.style[n] = `${o[i]}px`, o.offsetHeight, requestAnimationFrame(() => o.style[n] = "0");
    },
    onAfterLeave: a,
    onLeaveCancelled: a
  };
  function a(o) {
    e && o._parent && o._parent.classList.remove(e), r(o);
  }
  function r(o) {
    if (!o._initialStyle) return;
    const s = o._initialStyle[n];
    o.style.overflow = o._initialStyle.overflow, s != null && (o.style[n] = s), delete o._initialStyle;
  }
}
const Dl = V({
  target: [Object, Array]
}, "v-dialog-transition"), li = /* @__PURE__ */ new WeakMap(), Vl = Z()({
  name: "VDialogTransition",
  props: Dl(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = {
      onBeforeEnter(a) {
        a.style.pointerEvents = "none", a.style.visibility = "hidden";
      },
      async onEnter(a, r) {
        var v;
        await new Promise((m) => requestAnimationFrame(m)), await new Promise((m) => requestAnimationFrame(m)), a.style.visibility = "";
        const o = za(e.target, a), {
          x: s,
          y: u,
          sx: l,
          sy: c,
          speed: d
        } = o;
        li.set(a, o);
        const f = Mt(a, [{
          transform: `translate(${s}px, ${u}px) scale(${l}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Pl
        });
        (v = ja(a)) == null || v.forEach((m) => {
          Mt(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: In
          });
        }), f.finished.then(() => r());
      },
      onAfterEnter(a) {
        a.style.removeProperty("pointer-events");
      },
      onBeforeLeave(a) {
        a.style.pointerEvents = "none";
      },
      async onLeave(a, r) {
        var v;
        await new Promise((m) => requestAnimationFrame(m));
        let o;
        !li.has(a) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? o = za(e.target, a) : o = li.get(a);
        const {
          x: s,
          y: u,
          sx: l,
          sy: c,
          speed: d
        } = o;
        Mt(a, [{}, {
          transform: `translate(${s}px, ${u}px) scale(${l}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: Tl
        }).finished.then(() => r()), (v = ja(a)) == null || v.forEach((m) => {
          Mt(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: In
          });
        });
      },
      onAfterLeave(a) {
        a.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? O(Lt, ee({
      name: "dialog-transition"
    }, i, {
      css: !1
    }), n) : O(Lt, {
      name: "dialog-transition"
    }, n);
  }
});
function ja(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function za(e, t) {
  const n = Zr(e), i = sa(t), [a, r] = getComputedStyle(t).transformOrigin.split(" ").map((g) => parseFloat(g)), [o, s] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let u = n.left + n.width / 2;
  o === "left" || s === "left" ? u -= n.width / 2 : (o === "right" || s === "right") && (u += n.width / 2);
  let l = n.top + n.height / 2;
  o === "top" || s === "top" ? l -= n.height / 2 : (o === "bottom" || s === "bottom") && (l += n.height / 2);
  const c = n.width / i.width, d = n.height / i.height, f = Math.max(1, c, d), v = c / f || 0, m = d / f || 0, h = i.width * i.height / (window.innerWidth * window.innerHeight), b = h > 0.12 ? Math.min(1.5, (h - 0.12) * 10 + 1) : 1;
  return {
    x: u - (a + i.left),
    y: l - (r + i.top),
    sx: v,
    sy: m,
    speed: b
  };
}
$e("fab-transition", "center center", "out-in");
$e("dialog-bottom-transition");
$e("dialog-top-transition");
$e("fade-transition");
$e("scale-transition");
$e("scroll-x-transition");
$e("scroll-x-reverse-transition");
$e("scroll-y-transition");
$e("scroll-y-reverse-transition");
$e("slide-x-transition");
$e("slide-x-reverse-transition");
const ao = $e("slide-y-transition");
$e("slide-y-reverse-transition");
const Ml = no("expand-transition", io()), Hl = no("expand-x-transition", io("", !0)), Fl = V({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), vt = Z(!1)({
  name: "VDefaultsProvider",
  props: Fl(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      defaults: i,
      disabled: a,
      reset: r,
      root: o,
      scoped: s
    } = Hs(e);
    return ua(i, {
      reset: r,
      root: o,
      scoped: s,
      disabled: a
    }), () => {
      var u;
      return (u = n.default) == null ? void 0 : u.call(n);
    };
  }
}), At = V({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function Pt(e) {
  return {
    dimensionStyles: x(() => {
      const n = {}, i = Y(e.height), a = Y(e.maxHeight), r = Y(e.maxWidth), o = Y(e.minHeight), s = Y(e.minWidth), u = Y(e.width);
      return i != null && (n.height = i), a != null && (n.maxHeight = a), r != null && (n.maxWidth = r), o != null && (n.minHeight = o), s != null && (n.minWidth = s), u != null && (n.width = u), n;
    })
  };
}
function $l(e) {
  return {
    aspectStyles: x(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const ro = V({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...he(),
  ...At()
}, "VResponsive"), Wa = Z()({
  name: "VResponsive",
  props: ro(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: i
    } = $l(e), {
      dimensionStyles: a
    } = Pt(e);
    return re(() => {
      var r;
      return P("div", {
        class: G(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: ie([a.value, e.style])
      }, [P("div", {
        class: "v-responsive__sizer",
        style: ie(i.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && P("div", {
        class: G(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function fa(e) {
  return oa(() => {
    const t = gt(e), n = [], i = {};
    if (t.background)
      if (Pi(t.background)) {
        if (i.backgroundColor = t.background, !t.text && wl(t.background)) {
          const a = tn(t.background);
          if (a.a == null || a.a === 1) {
            const r = Cl(a);
            i.color = r, i.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (Pi(t.text) ? (i.color = t.text, i.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: i
    };
  });
}
function Et(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = fa(() => ({
    text: gt(e)
  }));
  return {
    textColorClasses: t,
    textColorStyles: n
  };
}
function ht(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = fa(() => ({
    background: gt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const mt = V({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function pt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return {
    roundedClasses: x(() => {
      const i = Ci(e) ? e.value : e.rounded, a = Ci(e) ? e.value : e.tile, r = [];
      if (i === !0 || i === "")
        r.push(`${t}--rounded`);
      else if (typeof i == "string" || i === 0)
        for (const o of String(i).split(" "))
          r.push(`rounded-${o}`);
      else (a || i === !1) && r.push("rounded-0");
      return r;
    })
  };
}
const qn = V({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), ut = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: i,
    disabled: a,
    group: r,
    ...o
  } = e, {
    component: s = r ? aa : Lt,
    ...u
  } = xi(i) ? i : {};
  let l;
  return xi(i) ? l = ee(u, JSON.parse(JSON.stringify({
    disabled: a,
    group: r
  })), o) : l = ee({
    name: a || !i ? "" : i
  }, o), dn(s, l, n);
};
function Ul(e, t) {
  if (!ra) return;
  const n = t.modifiers || {}, i = t.value, {
    handler: a,
    options: r
  } = typeof i == "object" ? i : {
    handler: i,
    options: {}
  }, o = new IntersectionObserver(function() {
    var d;
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], u = arguments.length > 1 ? arguments[1] : void 0;
    const l = (d = e._observe) == null ? void 0 : d[t.instance.$.uid];
    if (!l) return;
    const c = s.some((f) => f.isIntersecting);
    a && (!n.quiet || l.init) && (!n.once || c || l.init) && a(c, s, u), c && n.once ? oo(e, t) : l.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: o
  }, o.observe(e);
}
function oo(e, t) {
  var i;
  const n = (i = e._observe) == null ? void 0 : i[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const Nn = {
  mounted: Ul,
  unmounted: oo
}, Gl = V({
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
  ...ro(),
  ...he(),
  ...mt(),
  ...qn()
}, "VImg"), jl = Z()({
  name: "VImg",
  directives: {
    vIntersect: Nn
  },
  props: Gl(),
  emits: {
    loadstart: (e) => !0,
    load: (e) => !0,
    error: (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = ht(() => e.color), {
      roundedClasses: o
    } = pt(e), s = xe("VImg"), u = oe(""), l = $(), c = oe(e.eager ? "loading" : "idle"), d = oe(), f = oe(), v = x(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), m = x(() => v.value.aspect || d.value / f.value || 0);
    Q(() => e.src, () => {
      h(c.value !== "idle");
    }), Q(m, (_, C) => {
      !_ && C && l.value && w(l.value);
    }), fn(() => h());
    function h(_) {
      if (!(e.eager && _) && !(ra && !_ && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const C = new Image();
          C.src = v.value.lazySrc, w(C, null);
        }
        v.value.src && je(() => {
          var C;
          n("loadstart", ((C = l.value) == null ? void 0 : C.currentSrc) || v.value.src), setTimeout(() => {
            var T;
            if (!s.isUnmounted)
              if ((T = l.value) != null && T.complete) {
                if (l.value.naturalWidth || g(), c.value === "error") return;
                m.value || w(l.value, null), c.value === "loading" && b();
              } else
                m.value || w(l.value), y();
          });
        });
      }
    }
    function b() {
      var _;
      s.isUnmounted || (y(), w(l.value), c.value = "loaded", n("load", ((_ = l.value) == null ? void 0 : _.currentSrc) || v.value.src));
    }
    function g() {
      var _;
      s.isUnmounted || (c.value = "error", n("error", ((_ = l.value) == null ? void 0 : _.currentSrc) || v.value.src));
    }
    function y() {
      const _ = l.value;
      _ && (u.value = _.currentSrc || _.src);
    }
    let p = -1;
    Je(() => {
      clearTimeout(p);
    });
    function w(_) {
      let C = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const T = () => {
        if (clearTimeout(p), s.isUnmounted) return;
        const {
          naturalHeight: I,
          naturalWidth: N
        } = _;
        I || N ? (d.value = N, f.value = I) : !_.complete && c.value === "loading" && C != null ? p = window.setTimeout(T, C) : (_.currentSrc.endsWith(".svg") || _.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      T();
    }
    const E = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), S = () => {
      var T;
      if (!v.value.src || c.value === "idle") return null;
      const _ = P("img", {
        class: G(["v-img__img", E.value]),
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
        ref: l,
        onLoad: b,
        onError: g
      }, null), C = (T = i.sources) == null ? void 0 : T.call(i);
      return O(ut, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [nt(C ? P("picture", {
          class: "v-img__picture"
        }, [C, _]) : _, [[vn, c.value === "loaded"]])]
      });
    }, k = () => O(ut, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && P("img", {
        class: G(["v-img__img", "v-img__img--preload", E.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), A = () => i.placeholder ? O(ut, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !i.error) && P("div", {
        class: "v-img__placeholder"
      }, [i.placeholder()])]
    }) : null, L = () => i.error ? O(ut, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && P("div", {
        class: "v-img__error"
      }, [i.error()])]
    }) : null, U = () => e.gradient ? P("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, D = oe(!1);
    {
      const _ = Q(m, (C) => {
        C && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            D.value = !0;
          });
        }), _());
      });
    }
    return re(() => {
      const _ = Wa.filterProps(e);
      return nt(O(Wa, ee({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !D.value
        }, a.value, o.value, e.class],
        style: [{
          width: Y(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, _, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => P(we, null, [O(S, null, null), O(k, null, null), O(U, null, null), O(A, null, null), O(L, null, null)]),
        default: i.default
      }), [[Nn, {
        handler: h,
        options: e.options
      }, null, {
        once: !0
      }]]);
    }), {
      currentSrc: u,
      image: l,
      state: c,
      naturalWidth: d,
      naturalHeight: f
    };
  }
}), Wt = V({
  border: [Boolean, Number, String]
}, "border");
function qt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return {
    borderClasses: x(() => {
      const i = e.border;
      return i === !0 || i === "" ? `${t}--border` : typeof i == "string" || i === 0 ? String(i).split(" ").map((a) => `border-${a}`) : [];
    })
  };
}
const Xt = V({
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
function Yt(e) {
  return {
    elevationClasses: R(() => {
      const n = Ci(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function zl() {
  const e = oe(!1);
  return kt(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: na(e)
  };
}
const Wl = [null, "default", "comfortable", "compact"], Zt = V({
  density: {
    type: String,
    default: "default",
    validator: (e) => Wl.includes(e)
  }
}, "density");
function Kt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const ql = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function va(e, t) {
  return P(we, null, [e && P("span", {
    key: "overlay",
    class: G(`${t}__overlay`)
  }, null), P("span", {
    key: "underlay",
    class: G(`${t}__underlay`)
  }, null)]);
}
const mn = V({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => ql.includes(e)
  }
}, "variant");
function ha(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  const n = R(() => {
    const {
      variant: r
    } = gt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: i,
    colorStyles: a
  } = fa(() => {
    const {
      variant: r,
      color: o
    } = gt(e);
    return {
      [["elevated", "flat"].includes(r) ? "background" : "text"]: o
    };
  });
  return {
    colorClasses: i,
    colorStyles: a,
    variantClasses: n
  };
}
const so = V({
  baseColor: String,
  divided: Boolean,
  ...Wt(),
  ...he(),
  ...Zt(),
  ...Xt(),
  ...mt(),
  ...qe(),
  ...Re(),
  ...mn()
}, "VBtnGroup"), qa = Z()({
  name: "VBtnGroup",
  props: so(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Fe(e), {
      densityClasses: a
    } = Kt(e), {
      borderClasses: r
    } = qt(e), {
      elevationClasses: o
    } = Yt(e), {
      roundedClasses: s
    } = pt(e);
    ua({
      VBtn: {
        height: "auto",
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        density: R(() => e.density),
        flat: !0,
        variant: R(() => e.variant)
      }
    }), re(() => O(e.tag, {
      class: G(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, i.value, r.value, a.value, o.value, s.value, e.class]),
      style: ie(e.style)
    }, n));
  }
}), Xl = V({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), Yl = V({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function Zl(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const i = xe("useGroupItem");
  if (!i)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const a = jt();
  Ke(Symbol.for(`${t.description}:id`), a);
  const r = pe(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const o = R(() => e.value), s = x(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: a,
    value: o,
    disabled: s
  }, i), Je(() => {
    r.unregister(a);
  });
  const u = x(() => r.isSelected(a)), l = x(() => r.items.value[0].id === a), c = x(() => r.items.value[r.items.value.length - 1].id === a), d = x(() => u.value && [r.selectedClass.value, e.selectedClass]);
  return Q(u, (f) => {
    i.emit("group:selected", {
      value: f
    });
  }, {
    flush: "sync"
  }), {
    id: a,
    isSelected: u,
    isFirst: l,
    isLast: c,
    toggle: () => r.select(a, !u.value),
    select: (f) => r.select(a, f),
    selectedClass: d,
    value: o,
    disabled: s,
    group: r
  };
}
function Kl(e, t) {
  let n = !1;
  const i = It([]), a = Pe(e, "modelValue", [], (f) => f == null ? [] : lo(i, ft(f)), (f) => {
    const v = Ql(i, f);
    return e.multiple ? v : v[0];
  }), r = xe("useGroup");
  function o(f, v) {
    const m = f, h = Symbol.for(`${t.description}:id`), g = en(h, r == null ? void 0 : r.vnode).indexOf(v);
    ke(m.value) == null && (m.value = g, m.useIndexAsValue = !0), g > -1 ? i.splice(g, 0, m) : i.push(m);
  }
  function s(f) {
    if (n) return;
    u();
    const v = i.findIndex((m) => m.id === f);
    i.splice(v, 1);
  }
  function u() {
    const f = i.find((v) => !v.disabled);
    f && e.mandatory === "force" && !a.value.length && (a.value = [f.id]);
  }
  kt(() => {
    u();
  }), Je(() => {
    n = !0;
  }), Fs(() => {
    for (let f = 0; f < i.length; f++)
      i[f].useIndexAsValue && (i[f].value = f);
  });
  function l(f, v) {
    const m = i.find((h) => h.id === f);
    if (!(v && (m != null && m.disabled)))
      if (e.multiple) {
        const h = a.value.slice(), b = h.findIndex((y) => y === f), g = ~b;
        if (v = v ?? !g, g && e.mandatory && h.length <= 1 || !g && e.max != null && h.length + 1 > e.max) return;
        b < 0 && v ? h.push(f) : b >= 0 && !v && h.splice(b, 1), a.value = h;
      } else {
        const h = a.value.includes(f);
        if (e.mandatory && h) return;
        a.value = v ?? !h ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Ht('This method is not supported when using "multiple" prop'), a.value.length) {
      const v = a.value[0], m = i.findIndex((g) => g.id === v);
      let h = (m + f) % i.length, b = i[h];
      for (; b.disabled && h !== m; )
        h = (h + f) % i.length, b = i[h];
      if (b.disabled) return;
      a.value = [i[h].id];
    } else {
      const v = i.find((m) => !m.disabled);
      v && (a.value = [v.id]);
    }
  }
  const d = {
    register: o,
    unregister: s,
    selected: a,
    select: l,
    disabled: R(() => e.disabled),
    prev: () => c(i.length - 1),
    next: () => c(1),
    isSelected: (f) => a.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => i),
    getItemIndex: (f) => Jl(i, f)
  };
  return Ke(t, d), d;
}
function Jl(e, t) {
  const n = lo(e, [t]);
  return n.length ? e.findIndex((i) => i.id === n[0]) : -1;
}
function lo(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.find((o) => Wn(i, o.value)), r = e[i];
    (a == null ? void 0 : a.value) != null ? n.push(a.id) : r != null && n.push(r.id);
  }), n;
}
function Ql(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.findIndex((r) => r.id === i);
    if (~a) {
      const r = e[a];
      n.push(r.value != null ? r.value : a);
    }
  }), n;
}
const uo = Symbol.for("vuetify:v-btn-toggle"), eu = V({
  ...so(),
  ...Xl()
}, "VBtnToggle");
Z()({
  name: "VBtnToggle",
  props: eu(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isSelected: i,
      next: a,
      prev: r,
      select: o,
      selected: s
    } = Kl(e, uo);
    return re(() => {
      const u = qa.filterProps(e);
      return O(qa, ee({
        class: ["v-btn-toggle", e.class]
      }, u, {
        style: e.style
      }), {
        default: () => {
          var l;
          return [(l = n.default) == null ? void 0 : l.call(n, {
            isSelected: i,
            next: a,
            prev: r,
            select: o,
            selected: s
          })];
        }
      });
    }), {
      next: a,
      prev: r,
      select: o
    };
  }
});
const tu = {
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
}, nu = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => dn(ru, {
    ...e,
    class: "mdi"
  })
}, Ce = [String, Function, Object, Array], iu = Symbol.for("vuetify:icons"), Xn = V({
  icon: {
    type: Ce
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Xa = Z()({
  name: "VComponentIcon",
  props: Xn(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const i = e.icon;
      return O(e.tag, null, {
        default: () => {
          var a;
          return [e.icon ? O(i, null, null) : (a = n.default) == null ? void 0 : a.call(n)];
        }
      });
    };
  }
}), au = gn({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Xn(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => O(e.tag, ee(n, {
      style: null
    }), {
      default: () => [P("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((i) => Array.isArray(i) ? P("path", {
        d: i[0],
        "fill-opacity": i[1]
      }, null) : P("path", {
        d: i
      }, null)) : P("path", {
        d: e.icon
      }, null)])]
    });
  }
});
gn({
  name: "VLigatureIcon",
  props: Xn(),
  setup(e) {
    return () => O(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const ru = gn({
  name: "VClassIcon",
  props: Xn(),
  setup(e) {
    return () => O(e.tag, {
      class: G(e.icon)
    }, null);
  }
}), ou = (e) => {
  const t = pe(iu);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: x(() => {
      var u;
      const i = gt(e);
      if (!i) return {
        component: Xa
      };
      let a = i;
      if (typeof a == "string" && (a = a.trim(), a.startsWith("$") && (a = (u = t.aliases) == null ? void 0 : u[a.slice(1)])), a || Ht(`Could not find aliased icon "${i}"`), Array.isArray(a))
        return {
          component: au,
          icon: a
        };
      if (typeof a != "string")
        return {
          component: Xa,
          icon: a
        };
      const r = Object.keys(t.sets).find((l) => typeof a == "string" && a.startsWith(`${l}:`)), o = r ? a.slice(r.length + 1) : a;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: o
      };
    })
  };
}, su = ["x-small", "small", "default", "large", "x-large"], Yn = V({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Zn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return oa(() => {
    const n = e.size;
    let i, a;
    return Tn(su, n) ? i = `${t}--size-${n}` : n && (a = {
      width: Y(n),
      height: Y(n)
    }), {
      sizeClasses: i,
      sizeStyles: a
    };
  });
}
const lu = V({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: Ce,
  opacity: [String, Number],
  ...he(),
  ...Yn(),
  ...qe({
    tag: "i"
  }),
  ...Re()
}, "VIcon"), Le = Z()({
  name: "VIcon",
  props: lu(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const a = oe(), {
      themeClasses: r
    } = Nl(), {
      iconData: o
    } = ou(() => a.value || e.icon), {
      sizeClasses: s
    } = Zn(e), {
      textColorClasses: u,
      textColorStyles: l
    } = Et(() => e.color);
    return re(() => {
      var f, v;
      const c = (f = i.default) == null ? void 0 : f.call(i);
      c && (a.value = (v = zr(c).filter((m) => m.type === $s && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return O(o.value.component, {
        tag: e.tag,
        icon: o.value.icon,
        class: G(["v-icon", "notranslate", r.value, s.value, u.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: ie([{
          "--v-icon-opacity": e.opacity
        }, s.value ? void 0 : {
          fontSize: Y(e.size),
          height: Y(e.size),
          width: Y(e.size)
        }, l.value, e.style]),
        role: d ? "button" : void 0,
        "aria-hidden": !d,
        tabindex: d ? e.disabled ? -1 : 0 : void 0
      }, {
        default: () => [c]
      });
    }), {};
  }
});
function co(e, t) {
  const n = $(), i = oe(!1);
  if (ra) {
    const a = new IntersectionObserver((r) => {
      i.value = !!r.find((o) => o.isIntersecting);
    }, t);
    Je(() => {
      a.disconnect();
    }), Q(n, (r, o) => {
      o && (a.unobserve(o), i.value = !1), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    intersectionRef: n,
    isIntersecting: i
  };
}
const uu = V({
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
  ...he(),
  ...Yn(),
  ...qe({
    tag: "div"
  }),
  ...Re()
}, "VProgressCircular"), fo = Z()({
  name: "VProgressCircular",
  props: uu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = 20, a = 2 * Math.PI * i, r = $(), {
      themeClasses: o
    } = Fe(e), {
      sizeClasses: s,
      sizeStyles: u
    } = Zn(e), {
      textColorClasses: l,
      textColorStyles: c
    } = Et(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = Et(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = co(), {
      resizeRef: h,
      contentRect: b
    } = Ll(), g = R(() => rn(parseFloat(e.modelValue), 0, 100)), y = R(() => Number(e.width)), p = R(() => u.value ? Number(e.size) : b.value ? b.value.width : Math.max(y.value, 32)), w = R(() => i / (1 - y.value / p.value) * 2), E = R(() => y.value / p.value * w.value), S = R(() => Y((100 - g.value) / 100 * a));
    return xt(() => {
      v.value = r.value, h.value = r.value;
    }), re(() => O(e.tag, {
      ref: r,
      class: G(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": m.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, o.value, s.value, l.value, e.class]),
      style: ie([u.value, c.value, e.style]),
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": e.indeterminate ? void 0 : g.value
    }, {
      default: () => [P("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${w.value} ${w.value}`
      }, [P("circle", {
        class: G(["v-progress-circular__underlay", d.value]),
        style: ie(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": E.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": 0
      }, null), P("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": E.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": S.value
      }, null)]), n.default && P("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: g.value
      })])]
    })), {};
  }
}), Ya = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, ga = V({
  location: String
}, "location");
function ma(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: i
  } = zt();
  return {
    locationStyles: x(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: o
      } = Ai(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, i.value);
      function s(l) {
        return n ? n(l) : 0;
      }
      const u = {};
      return r !== "center" && (t ? u[Ya[r]] = `calc(100% - ${s(r)}px)` : u[r] = 0), o !== "center" ? t ? u[Ya[o]] = `calc(100% - ${s(o)}px)` : u[o] = 0 : (r === "center" ? u.top = u.left = "50%" : u[{
        top: "left",
        bottom: "left",
        left: "top",
        right: "top"
      }[r]] = "50%", u.transform = {
        top: "translateX(-50%)",
        bottom: "translateX(-50%)",
        left: "translateY(-50%)",
        right: "translateY(-50%)",
        center: "translate(-50%, -50%)"
      }[r]), u;
    })
  };
}
const cu = V({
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
  ...he(),
  ...ga({
    location: "top"
  }),
  ...mt(),
  ...qe(),
  ...Re()
}, "VProgressLinear"), du = Z()({
  name: "VProgressLinear",
  props: cu(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var D;
    let {
      slots: n
    } = t;
    const i = Pe(e, "modelValue"), {
      isRtl: a,
      rtlClasses: r
    } = zt(), {
      themeClasses: o
    } = Fe(e), {
      locationStyles: s
    } = ma(e), {
      textColorClasses: u,
      textColorStyles: l
    } = Et(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = ht(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = ht(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: h
    } = ht(() => e.color), {
      roundedClasses: b
    } = pt(e), {
      intersectionRef: g,
      isIntersecting: y
    } = co(), p = x(() => parseFloat(e.max)), w = x(() => parseFloat(e.height)), E = x(() => rn(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), S = x(() => rn(parseFloat(i.value) / p.value * 100, 0, 100)), k = x(() => a.value !== e.reverse), A = x(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), L = Ne && ((D = window.matchMedia) == null ? void 0 : D.call(window, "(forced-colors: active)").matches);
    function U(_) {
      if (!g.value) return;
      const {
        left: C,
        right: T,
        width: I
      } = g.value.getBoundingClientRect(), N = k.value ? I - _.clientX + (T - I) : _.clientX - C;
      i.value = Math.round(N / I * p.value);
    }
    return re(() => O(e.tag, {
      ref: g,
      class: G(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && y.value,
        "v-progress-linear--reverse": k.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, b.value, o.value, r.value, e.class]),
      style: ie([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? Y(w.value) : 0,
        "--v-progress-linear-height": Y(w.value),
        ...e.absolute ? s.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(i.value), p.value),
      onClick: e.clickable && U
    }, {
      default: () => [e.stream && P("div", {
        key: "stream",
        class: G(["v-progress-linear__stream", u.value]),
        style: {
          ...l.value,
          [k.value ? "left" : "right"]: Y(-w.value),
          borderTop: `${Y(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${Y(w.value / 4)})`,
          width: Y(100 - E.value, "%"),
          "--v-progress-linear-stream-to": Y(w.value * (k.value ? 1 : -1))
        }
      }, null), P("div", {
        class: G(["v-progress-linear__background", L ? void 0 : c.value]),
        style: ie([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), P("div", {
        class: G(["v-progress-linear__buffer", L ? void 0 : f.value]),
        style: ie([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: Y(E.value, "%")
        }])
      }, null), O(Lt, {
        name: A.value
      }, {
        default: () => [e.indeterminate ? P("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((_) => P("div", {
          key: _,
          class: G(["v-progress-linear__indeterminate", _, L ? void 0 : m.value]),
          style: ie(h.value)
        }, null))]) : P("div", {
          class: G(["v-progress-linear__determinate", L ? void 0 : m.value]),
          style: ie([h.value, {
            width: Y(S.value, "%")
          }])
        }, null)]
      }), n.default && P("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: S.value,
        buffer: E.value
      })])]
    })), {};
  }
}), vo = V({
  loading: [Boolean, String]
}, "loader");
function ho(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return {
    loaderClasses: R(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function fu(e, t) {
  var i;
  let {
    slots: n
  } = t;
  return P("div", {
    class: G(`${e.name}__loader`)
  }, [((i = n.default) == null ? void 0 : i.call(n, {
    color: e.color,
    isActive: e.active
  })) || O(du, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const vu = ["static", "relative", "fixed", "absolute", "sticky"], go = V({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => vu.includes(e)
    )
  }
}, "position");
function mo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function hu() {
  const e = xe("useRoute");
  return x(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function gu() {
  var e, t;
  return (t = (e = xe("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function po(e, t) {
  var c, d;
  const n = zn("RouterLink"), i = R(() => !!(e.href || e.to)), a = x(() => (i == null ? void 0 : i.value) || Ba(t, "click") || Ba(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = R(() => e.href);
    return {
      isLink: i,
      isClickable: a,
      href: f,
      linkProps: It({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), o = x(() => e.to ? r : void 0), s = hu(), u = x(() => {
    var f, v, m;
    return o.value ? e.exact ? s.value ? ((m = o.value.isExactActive) == null ? void 0 : m.value) && Wn(o.value.route.value.query, s.value.query) : ((v = o.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = o.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), l = x(() => {
    var f;
    return e.to ? (f = o.value) == null ? void 0 : f.route.value.href : e.href;
  });
  return {
    isLink: i,
    isClickable: a,
    isActive: u,
    route: (c = o.value) == null ? void 0 : c.route,
    navigate: (d = o.value) == null ? void 0 : d.navigate,
    href: l,
    linkProps: It({
      href: l,
      "aria-current": R(() => u.value ? "page" : void 0)
    })
  };
}
const yo = V({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let ui = !1;
function mu(e, t) {
  let n = !1, i, a;
  Ne && (e != null && e.beforeEach) && (je(() => {
    window.addEventListener("popstate", r), i = e.beforeEach((o, s, u) => {
      ui ? n ? t(u) : u() : setTimeout(() => n ? t(u) : u()), ui = !0;
    }), a = e == null ? void 0 : e.afterEach(() => {
      ui = !1;
    });
  }), Qe(() => {
    window.removeEventListener("popstate", r), i == null || i(), a == null || a();
  }));
  function r(o) {
    var s;
    (s = o.state) != null && s.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function pu(e, t) {
  Q(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && je(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const Oi = Symbol("rippleStop"), yu = 80;
function Za(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function Bi(e) {
  return e.constructor.name === "TouchEvent";
}
function bo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const bu = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = 0, a = 0;
  if (!bo(e)) {
    const f = t.getBoundingClientRect(), v = Bi(e) ? e.touches[e.touches.length - 1] : e;
    i = v.clientX - f.left, a = v.clientY - f.top;
  }
  let r = 0, o = 0.3;
  (d = t._ripple) != null && d.circle ? (o = 0.15, r = t.clientWidth / 2, r = n.center ? r : r + Math.sqrt((i - r) ** 2 + (a - r) ** 2) / 4) : r = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
  const s = `${(t.clientWidth - r * 2) / 2}px`, u = `${(t.clientHeight - r * 2) / 2}px`, l = n.center ? s : `${i - r}px`, c = n.center ? u : `${a - r}px`;
  return {
    radius: r,
    scale: o,
    x: l,
    y: c,
    centerX: s,
    centerY: u
  };
}, Rn = {
  /* eslint-disable max-statements */
  show(e, t) {
    var v;
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (!((v = t == null ? void 0 : t._ripple) != null && v.enabled))
      return;
    const i = document.createElement("span"), a = document.createElement("span");
    i.appendChild(a), i.className = "v-ripple__container", n.class && (i.className += ` ${n.class}`);
    const {
      radius: r,
      scale: o,
      x: s,
      y: u,
      centerX: l,
      centerY: c
    } = bu(e, t, n), d = `${r * 2}px`;
    a.className = "v-ripple__animation", a.style.width = d, a.style.height = d, t.appendChild(i);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), a.classList.add("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--visible"), Za(a, `translate(${s}, ${u}) scale3d(${o},${o},${o})`), a.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        a.classList.remove("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--in"), Za(a, `translate(${l}, ${c}) scale3d(1,1,1)`);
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
    const i = performance.now() - Number(n.dataset.activated), a = Math.max(250 - i, 0);
    setTimeout(() => {
      n.classList.remove("v-ripple__animation--in"), n.classList.add("v-ripple__animation--out"), setTimeout(() => {
        var s;
        e.getElementsByClassName("v-ripple__animation").length === 1 && e.dataset.previousPosition && (e.style.position = e.dataset.previousPosition, delete e.dataset.previousPosition), ((s = n.parentNode) == null ? void 0 : s.parentNode) === e && e.removeChild(n.parentNode);
      }, 300);
    }, a);
  }
};
function wo(e) {
  return typeof e > "u" || !!e;
}
function sn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[Oi])) {
    if (e[Oi] = !0, Bi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || bo(e), n._ripple.class && (t.class = n._ripple.class), Bi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        Rn.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var i;
        (i = n == null ? void 0 : n._ripple) != null && i.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, yu);
    } else
      Rn.show(e, n, t);
  }
}
function Ka(e) {
  e[Oi] = !0;
}
function He(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        He(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), Rn.hide(t);
  }
}
function _o(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let ln = !1;
function So(e) {
  !ln && (e.keyCode === Pa.enter || e.keyCode === Pa.space) && (ln = !0, sn(e));
}
function Eo(e) {
  ln = !1, He(e);
}
function Co(e) {
  ln && (ln = !1, He(e));
}
function xo(e, t, n) {
  const {
    value: i,
    modifiers: a
  } = t, r = wo(i);
  if (r || Rn.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = a.center, e._ripple.circle = a.circle, xi(i) && i.class && (e._ripple.class = i.class), r && !n) {
    if (a.stop) {
      e.addEventListener("touchstart", Ka, {
        passive: !0
      }), e.addEventListener("mousedown", Ka);
      return;
    }
    e.addEventListener("touchstart", sn, {
      passive: !0
    }), e.addEventListener("touchend", He, {
      passive: !0
    }), e.addEventListener("touchmove", _o, {
      passive: !0
    }), e.addEventListener("touchcancel", He), e.addEventListener("mousedown", sn), e.addEventListener("mouseup", He), e.addEventListener("mouseleave", He), e.addEventListener("keydown", So), e.addEventListener("keyup", Eo), e.addEventListener("blur", Co), e.addEventListener("dragstart", He, {
      passive: !0
    });
  } else !r && n && ko(e);
}
function ko(e) {
  e.removeEventListener("mousedown", sn), e.removeEventListener("touchstart", sn), e.removeEventListener("touchend", He), e.removeEventListener("touchmove", _o), e.removeEventListener("touchcancel", He), e.removeEventListener("mouseup", He), e.removeEventListener("mouseleave", He), e.removeEventListener("keydown", So), e.removeEventListener("keyup", Eo), e.removeEventListener("dragstart", He), e.removeEventListener("blur", Co);
}
function wu(e, t) {
  xo(e, t, !1);
}
function _u(e) {
  delete e._ripple, ko(e);
}
function Su(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = wo(t.oldValue);
  xo(e, t, n);
}
const Dn = {
  mounted: wu,
  unmounted: _u,
  updated: Su
}, Eu = V({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: uo
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: Ce,
  appendIcon: Ce,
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
  ...Wt(),
  ...he(),
  ...Zt(),
  ...At(),
  ...Xt(),
  ...Yl(),
  ...vo(),
  ...ga(),
  ...go(),
  ...mt(),
  ...yo(),
  ...Yn(),
  ...qe({
    tag: "button"
  }),
  ...Re(),
  ...mn({
    variant: "elevated"
  })
}, "VBtn"), wt = Z()({
  name: "VBtn",
  props: Eu(),
  emits: {
    "group:selected": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = Fe(e), {
      borderClasses: r
    } = qt(e), {
      densityClasses: o
    } = Kt(e), {
      dimensionStyles: s
    } = Pt(e), {
      elevationClasses: u
    } = Yt(e), {
      loaderClasses: l
    } = ho(e), {
      locationStyles: c
    } = ma(e), {
      positionClasses: d
    } = mo(e), {
      roundedClasses: f
    } = pt(e), {
      sizeClasses: v,
      sizeStyles: m
    } = Zn(e), h = Zl(e, e.symbol, !1), b = po(e, n), g = x(() => {
      var D;
      return e.active !== void 0 ? e.active : b.isLink.value ? (D = b.isActive) == null ? void 0 : D.value : h == null ? void 0 : h.isSelected.value;
    }), y = R(() => g.value ? e.activeColor ?? e.color : e.color), p = x(() => {
      var _, C;
      return {
        color: (h == null ? void 0 : h.isSelected.value) && (!b.isLink.value || ((_ = b.isActive) == null ? void 0 : _.value)) || !h || ((C = b.isActive) == null ? void 0 : C.value) ? y.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: E,
      variantClasses: S
    } = ha(p), k = x(() => (h == null ? void 0 : h.disabled.value) || e.disabled), A = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), L = x(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function U(D) {
      var _;
      k.value || b.isLink.value && (D.metaKey || D.ctrlKey || D.shiftKey || D.button !== 0 || n.target === "_blank") || ((_ = b.navigate) == null || _.call(b, D), h == null || h.toggle());
    }
    return pu(b, h == null ? void 0 : h.select), re(() => {
      const D = b.isLink.value ? "a" : e.tag, _ = !!(e.prependIcon || i.prepend), C = !!(e.appendIcon || i.append), T = !!(e.icon && e.icon !== !0);
      return nt(O(D, ee({
        type: D === "a" ? void 0 : "button",
        class: ["v-btn", h == null ? void 0 : h.selectedClass.value, {
          "v-btn--active": g.value,
          "v-btn--block": e.block,
          "v-btn--disabled": k.value,
          "v-btn--elevated": A.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, a.value, r.value, w.value, o.value, u.value, l.value, d.value, f.value, v.value, S.value, e.class],
        style: [E.value, s.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: k.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: U,
        value: L.value
      }, b.linkProps), {
        default: () => {
          var I;
          return [va(!0, "v-btn"), !e.icon && _ && P("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [i.prepend ? O(vt, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, i.prepend) : O(Le, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), P("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!i.default && T ? O(Le, {
            key: "content-icon",
            icon: e.icon
          }, null) : O(vt, {
            key: "content-defaults",
            disabled: !T,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var N;
              return [((N = i.default) == null ? void 0 : N.call(i)) ?? fe(e.text)];
            }
          })]), !e.icon && C && P("span", {
            key: "append",
            class: "v-btn__append"
          }, [i.append ? O(vt, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, i.append) : O(Le, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && P("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((I = i.loader) == null ? void 0 : I.call(i)) ?? O(fo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[Dn, !k.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: h
    };
  }
}), Cu = V({
  start: Boolean,
  end: Boolean,
  icon: Ce,
  image: String,
  text: String,
  ...Wt(),
  ...he(),
  ...Zt(),
  ...mt(),
  ...Yn(),
  ...qe(),
  ...Re(),
  ...mn({
    variant: "flat"
  })
}, "VAvatar"), Ja = Z()({
  name: "VAvatar",
  props: Cu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Fe(e), {
      borderClasses: a
    } = qt(e), {
      colorClasses: r,
      colorStyles: o,
      variantClasses: s
    } = ha(e), {
      densityClasses: u
    } = Kt(e), {
      roundedClasses: l
    } = pt(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Zn(e);
    return re(() => O(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, i.value, a.value, r.value, u.value, l.value, c.value, s.value, e.class]),
      style: ie([o.value, d.value, e.style])
    }, {
      default: () => [n.default ? O(vt, {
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
      }) : e.image ? O(jl, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? O(Le, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, va(!1, "v-avatar")]
    })), {};
  }
}), xu = V({
  text: String,
  onClick: ze(),
  ...he(),
  ...Re()
}, "VLabel"), ku = Z()({
  name: "VLabel",
  props: xu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return re(() => {
      var i;
      return P("label", {
        class: G(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: ie(e.style),
        onClick: e.onClick
      }, [e.text, (i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
});
function Ao(e) {
  const {
    t
  } = da();
  function n(i) {
    let {
      name: a,
      color: r,
      ...o
    } = i;
    const s = {
      prepend: "prependAction",
      prependInner: "prependAction",
      append: "appendAction",
      appendInner: "appendAction",
      clear: "clear"
    }[a], u = e[`onClick:${a}`];
    function l(d) {
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), qr(u, new PointerEvent("click", d)));
    }
    const c = u && s ? t(`$vuetify.input.${s}`, e.label ?? "") : void 0;
    return O(Le, ee({
      icon: e[`${a}Icon`],
      "aria-label": c,
      onClick: u,
      onKeydown: l,
      color: r
    }, o), null);
  }
  return {
    InputIcon: n
  };
}
const Au = V({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...he(),
  ...qn({
    transition: {
      component: ao,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Pu = Z()({
  name: "VMessages",
  props: Au(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = x(() => ft(e.messages)), {
      textColorClasses: a,
      textColorStyles: r
    } = Et(() => e.color);
    return re(() => O(ut, {
      transition: e.transition,
      tag: "div",
      class: G(["v-messages", a.value, e.class]),
      style: ie([r.value, e.style])
    }, {
      default: () => [e.active && i.value.map((o, s) => P("div", {
        class: "v-messages__message",
        key: `${s}-${i.value}`
      }, [n.message ? n.message({
        message: o
      }) : o]))]
    })), {};
  }
}), Po = V({
  focused: Boolean,
  "onUpdate:focused": ze()
}, "focus");
function To(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  const n = Pe(e, "focused"), i = R(() => ({
    [`${t}--focused`]: n.value
  }));
  function a() {
    n.value = !0;
  }
  function r() {
    n.value = !1;
  }
  return {
    focusClasses: i,
    isFocused: n,
    focus: a,
    blur: r
  };
}
const Tu = Symbol.for("vuetify:form");
function Ou(e) {
  const t = pe(Tu, null);
  return {
    ...t,
    isReadonly: x(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: x(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Bu = Symbol.for("vuetify:rules");
function Iu(e) {
  const t = pe(Bu, null);
  return t ? t(e) : R(e);
}
const Lu = V({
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
  ...Po()
}, "validation");
function Nu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : jt();
  const i = Pe(e, "modelValue"), a = x(() => e.validationValue === void 0 ? i.value : e.validationValue), r = Ou(e), o = Iu(() => e.rules), s = $([]), u = oe(!0), l = x(() => !!(ft(i.value === "" ? null : i.value).length || ft(a.value === "" ? null : a.value).length)), c = x(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? ft(e.errorMessages).concat(s.value).slice(0, Math.max(0, Number(e.maxErrors))) : s.value;
  }), d = x(() => {
    var S;
    let w = (e.validateOn ?? ((S = r.validateOn) == null ? void 0 : S.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const E = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: E.has("input"),
      blur: E.has("blur") || E.has("input") || E.has("invalid-input"),
      invalidInput: E.has("invalid-input"),
      lazy: E.has("lazy"),
      eager: E.has("eager")
    };
  }), f = x(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? u.value ? s.value.length || d.value.lazy ? null : !0 : !s.value.length : !0;
  }), v = oe(!1), m = x(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: l.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), h = xe("validation"), b = x(() => e.name ?? ke(n));
  fn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: b.value,
      vm: h,
      validate: p,
      reset: g,
      resetValidation: y
    });
  }), Je(() => {
    var w;
    (w = r.unregister) == null || w.call(r, b.value);
  }), kt(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  }), Ft(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    Q(a, () => {
      if (a.value != null)
        p();
      else if (e.focused) {
        const w = Q(() => e.focused, (E) => {
          E || p(), w();
        });
      }
    });
  }), Ft(() => d.value.blur, () => {
    Q(() => e.focused, (w) => {
      w || p();
    });
  }), Q([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  });
  async function g() {
    i.value = null, await je(), await y();
  }
  async function y() {
    u.value = !0, d.value.lazy ? s.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const E = [];
    v.value = !0;
    for (const S of o.value) {
      if (E.length >= Number(e.maxErrors ?? 1))
        break;
      const A = await (typeof S == "function" ? S : () => S)(a.value);
      if (A !== !0) {
        if (A !== !1 && typeof A != "string") {
          console.warn(`${A} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        E.push(A || "");
      }
    }
    return s.value = E, v.value = !1, u.value = w, s.value;
  }
  return {
    errorMessages: c,
    isDirty: l,
    isDisabled: r.isDisabled,
    isReadonly: r.isReadonly,
    isPristine: u,
    isValid: f,
    isValidating: v,
    reset: g,
    resetValidation: y,
    validate: p,
    validationClasses: m
  };
}
const Oo = V({
  id: String,
  appendIcon: Ce,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: Ce,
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
  "onClick:prepend": ze(),
  "onClick:append": ze(),
  ...he(),
  ...Zt(),
  ...Ur(At(), ["maxWidth", "minWidth", "width"]),
  ...Re(),
  ...Lu()
}, "VInput"), Qa = Z()({
  name: "VInput",
  props: {
    ...Oo()
  },
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i,
      emit: a
    } = t;
    const {
      densityClasses: r
    } = Kt(e), {
      dimensionStyles: o
    } = Pt(e), {
      themeClasses: s
    } = Fe(e), {
      rtlClasses: u
    } = zt(), {
      InputIcon: l
    } = Ao(e), c = jt(), d = x(() => e.id || `input-${c}`), f = x(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: h,
      isReadonly: b,
      isPristine: g,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: E,
      validate: S,
      validationClasses: k
    } = Nu(e, "v-input", d), A = x(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: h,
      isReadonly: b,
      isPristine: g,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: E,
      validate: S
    })), L = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), U = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? L.value : e.iconColor;
    }), D = x(() => {
      var _;
      return (_ = e.errorMessages) != null && _.length || !g.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return re(() => {
      var N, z, te, ue;
      const _ = !!(i.prepend || e.prependIcon), C = !!(i.append || e.appendIcon), T = D.value.length > 0, I = !e.hideDetails || e.hideDetails === "auto" && (T || !!i.details);
      return P("div", {
        class: G(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, s.value, u.value, k.value, e.class]),
        style: ie([o.value, e.style])
      }, [_ && P("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(N = i.prepend) == null ? void 0 : N.call(i, A.value), e.prependIcon && O(l, {
        key: "prepend-icon",
        name: "prepend",
        color: U.value
      }, null)]), i.default && P("div", {
        class: "v-input__control"
      }, [(z = i.default) == null ? void 0 : z.call(i, A.value)]), C && P("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && O(l, {
        key: "append-icon",
        name: "append",
        color: U.value
      }, null), (te = i.append) == null ? void 0 : te.call(i, A.value)]), I && P("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [O(Pu, {
        active: T,
        messages: D.value
      }, {
        message: i.message
      }), (ue = i.details) == null ? void 0 : ue.call(i, A.value)])]);
    }), {
      reset: w,
      resetValidation: E,
      validate: S,
      isValid: y,
      errorMessages: v
    };
  }
}), Ru = Symbol.for("vuetify:display");
function Du() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : at();
  const n = pe(Ru);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const i = x(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), a = R(() => t ? {
    [`${t}--mobile`]: i.value
  } : {});
  return {
    ...n,
    displayClasses: a,
    mobile: i
  };
}
const Ii = Symbol.for("vuetify:list");
function Bo() {
  const e = pe(Ii, {
    hasPrepend: oe(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: oe(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return Ke(Ii, t), e;
}
function Io() {
  return pe(Ii, null);
}
const pa = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: i,
        value: a,
        activated: r
      } = n;
      return i = me(i), e && !a && r.size === 1 && r.has(i) || (a ? r.add(i) : r.delete(i)), r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const o of ft(n))
          r = t.activate({
            id: o,
            value: !0,
            activated: new Set(r),
            children: i,
            parents: a
          });
      return r;
    },
    out: (n) => Array.from(n)
  };
  return t;
}, Lo = (e) => {
  const t = pa(e);
  return {
    activate: (i) => {
      let {
        activated: a,
        id: r,
        ...o
      } = i;
      r = me(r);
      const s = a.has(r) ? /* @__PURE__ */ new Set([r]) : /* @__PURE__ */ new Set();
      return t.activate({
        ...o,
        id: r,
        activated: s
      });
    },
    in: (i, a, r) => {
      let o = /* @__PURE__ */ new Set();
      if (i != null) {
        const s = ft(i);
        s.length && (o = t.in(s.slice(0, 1), a, r));
      }
      return o;
    },
    out: (i, a, r) => t.out(i, a, r)
  };
}, Vu = (e) => {
  const t = pa(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = me(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Mu = (e) => {
  const t = Lo(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = me(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Hu = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: i,
      parents: a
    } = e;
    if (n) {
      const r = /* @__PURE__ */ new Set();
      r.add(t);
      let o = a.get(t);
      for (; o != null; )
        r.add(o), o = a.get(o);
      return r;
    } else
      return i.delete(t), i;
  },
  select: () => null
}, No = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: i,
      parents: a
    } = e;
    if (n) {
      let r = a.get(t);
      for (i.add(t); r != null && r !== t; )
        i.add(r), r = a.get(r);
      return i;
    } else
      i.delete(t);
    return i;
  },
  select: () => null
}, Fu = {
  open: No.open,
  select: (e) => {
    let {
      id: t,
      value: n,
      opened: i,
      parents: a
    } = e;
    if (!n) return i;
    const r = [];
    let o = a.get(t);
    for (; o != null; )
      r.push(o), o = a.get(o);
    return new Set(r);
  }
}, ya = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r
      } = n;
      if (i = me(i), e && !a) {
        const o = Array.from(r.entries()).reduce((s, u) => {
          let [l, c] = u;
          return c === "on" && s.push(l), s;
        }, []);
        if (o.length === 1 && o[0] === i) return r;
      }
      return r.set(i, a ? "on" : "off"), r;
    },
    in: (n, i, a) => {
      const r = /* @__PURE__ */ new Map();
      for (const o of n || [])
        t.select({
          id: o,
          value: !0,
          selected: r,
          children: i,
          parents: a
        });
      return r;
    },
    out: (n) => {
      const i = [];
      for (const [a, r] of n.entries())
        r === "on" && i.push(a);
      return i;
    }
  };
  return t;
}, Ro = (e) => {
  const t = ya(e);
  return {
    select: (i) => {
      let {
        selected: a,
        id: r,
        ...o
      } = i;
      r = me(r);
      const s = a.has(r) ? /* @__PURE__ */ new Map([[r, a.get(r)]]) : /* @__PURE__ */ new Map();
      return t.select({
        ...o,
        id: r,
        selected: s
      });
    },
    in: (i, a, r) => i != null && i.length ? t.in(i.slice(0, 1), a, r) : /* @__PURE__ */ new Map(),
    out: (i, a, r) => t.out(i, a, r)
  };
}, $u = (e) => {
  const t = ya(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = me(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Uu = (e) => {
  const t = Ro(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = me(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Do = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r,
        children: o,
        parents: s
      } = n;
      i = me(i);
      const u = new Map(r), l = [i];
      for (; l.length; ) {
        const d = l.shift();
        r.set(me(d), a ? "on" : "off"), o.has(d) && l.push(...o.get(d));
      }
      let c = me(s.get(i));
      for (; c; ) {
        const d = o.get(c), f = d.every((m) => r.get(me(m)) === "on"), v = d.every((m) => !r.has(me(m)) || r.get(me(m)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = me(s.get(c));
      }
      return e && !a && Array.from(r.entries()).reduce((f, v) => {
        let [m, h] = v;
        return h === "on" && f.push(m), f;
      }, []).length === 0 ? u : r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Map();
      for (const o of n || [])
        r = t.select({
          id: o,
          value: !0,
          selected: r,
          children: i,
          parents: a
        });
      return r;
    },
    out: (n, i) => {
      const a = [];
      for (const [r, o] of n.entries())
        o === "on" && !i.has(r) && a.push(r);
      return a;
    }
  };
  return t;
}, Gu = (e) => {
  const t = Do(e);
  return {
    select: t.select,
    in: t.in,
    out: (i, a, r) => {
      const o = [];
      for (const [s, u] of i.entries())
        if (u === "on") {
          if (r.has(s)) {
            const l = r.get(s);
            if (i.get(l) === "on") continue;
          }
          o.push(s);
        }
      return o;
    }
  };
}, un = Symbol.for("vuetify:nested"), Vo = {
  id: oe(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: $(/* @__PURE__ */ new Map()),
    children: $(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: $(!1),
    selectable: $(!1),
    opened: $(/* @__PURE__ */ new Set()),
    activated: $(/* @__PURE__ */ new Set()),
    selected: $(/* @__PURE__ */ new Map()),
    selectedValues: $([]),
    getPath: () => []
  }
}, ju = V({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), zu = (e) => {
  let t = !1;
  const n = $(/* @__PURE__ */ new Map()), i = $(/* @__PURE__ */ new Map()), a = Pe(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = x(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return Vu(e.mandatory);
      case "single-leaf":
        return Mu(e.mandatory);
      case "independent":
        return pa(e.mandatory);
      case "single-independent":
      default:
        return Lo(e.mandatory);
    }
  }), o = x(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return Uu(e.mandatory);
      case "leaf":
        return $u(e.mandatory);
      case "independent":
        return ya(e.mandatory);
      case "single-independent":
        return Ro(e.mandatory);
      case "trunk":
        return Gu(e.mandatory);
      case "classic":
      default:
        return Do(e.mandatory);
    }
  }), s = x(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return Fu;
      case "single":
        return Hu;
      case "multiple":
      default:
        return No;
    }
  }), u = Pe(e, "activated", e.activated, (m) => r.value.in(m, n.value, i.value), (m) => r.value.out(m, n.value, i.value)), l = Pe(e, "selected", e.selected, (m) => o.value.in(m, n.value, i.value), (m) => o.value.out(m, n.value, i.value));
  Je(() => {
    t = !0;
  });
  function c(m) {
    const h = [];
    let b = m;
    for (; b != null; )
      h.unshift(b), b = i.value.get(b);
    return h;
  }
  const d = xe("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: oe(),
    root: {
      opened: a,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: u,
      selected: l,
      selectedValues: x(() => {
        const m = [];
        for (const [h, b] of l.value.entries())
          b === "on" && m.push(h);
        return m;
      }),
      register: (m, h, b) => {
        if (f.has(m)) {
          const g = c(m).map(String).join(" -> "), y = c(h).concat(m).map(String).join(" -> ");
          Kr(`Multiple nodes with the same ID
	${g}
	${y}`);
          return;
        } else
          f.add(m);
        h && m !== h && i.value.set(m, h), b && n.value.set(m, []), h != null && n.value.set(h, [...n.value.get(h) || [], m]);
      },
      unregister: (m) => {
        if (t) return;
        f.delete(m), n.value.delete(m);
        const h = i.value.get(m);
        if (h) {
          const b = n.value.get(h) ?? [];
          n.value.set(h, b.filter((g) => g !== m));
        }
        i.value.delete(m);
      },
      open: (m, h, b) => {
        d.emit("click:open", {
          id: m,
          value: h,
          path: c(m),
          event: b
        });
        const g = s.value.open({
          id: m,
          value: h,
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        g && (a.value = g);
      },
      openOnSelect: (m, h, b) => {
        const g = s.value.select({
          id: m,
          value: h,
          selected: new Map(l.value),
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        g && (a.value = g);
      },
      select: (m, h, b) => {
        d.emit("click:select", {
          id: m,
          value: h,
          path: c(m),
          event: b
        });
        const g = o.value.select({
          id: m,
          value: h,
          selected: new Map(l.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        g && (l.value = g), v.root.openOnSelect(m, h, b);
      },
      activate: (m, h, b) => {
        if (!e.activatable)
          return v.root.select(m, !0, b);
        d.emit("click:activate", {
          id: m,
          value: h,
          path: c(m),
          event: b
        });
        const g = r.value.activate({
          id: m,
          value: h,
          activated: new Set(u.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        if (g.size !== u.value.size)
          u.value = g;
        else {
          for (const y of g)
            if (!u.value.has(y)) {
              u.value = g;
              return;
            }
          for (const y of u.value)
            if (!g.has(y)) {
              u.value = g;
              return;
            }
        }
      },
      children: n,
      parents: i,
      getPath: c
    }
  };
  return Ke(un, v), v.root;
}, Mo = (e, t) => {
  const n = pe(un, Vo), i = Symbol("nested item"), a = x(() => gt(e) ?? i), r = {
    ...n,
    id: a,
    open: (o, s) => n.root.open(a.value, o, s),
    openOnSelect: (o, s) => n.root.openOnSelect(a.value, o, s),
    isOpen: x(() => n.root.opened.value.has(a.value)),
    parent: x(() => n.root.parents.value.get(a.value)),
    activate: (o, s) => n.root.activate(a.value, o, s),
    isActivated: x(() => n.root.activated.value.has(me(a.value))),
    select: (o, s) => n.root.select(a.value, o, s),
    isSelected: x(() => n.root.selected.value.get(me(a.value)) === "on"),
    isIndeterminate: x(() => n.root.selected.value.get(me(a.value)) === "indeterminate"),
    isLeaf: x(() => !n.root.children.value.get(a.value)),
    isGroupActivator: n.isGroupActivator
  };
  return fn(() => {
    !n.isGroupActivator && n.root.register(a.value, n.id.value, t);
  }), Je(() => {
    !n.isGroupActivator && n.root.unregister(a.value);
  }), t && Ke(un, r), r;
}, Wu = () => {
  const e = pe(un, Vo);
  Ke(un, {
    ...e,
    isGroupActivator: !0
  });
}, qu = gn({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Wu(), () => {
      var i;
      return (i = n.default) == null ? void 0 : i.call(n);
    };
  }
}), Xu = V({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: Ce,
    default: "$collapse"
  },
  expandIcon: {
    type: Ce,
    default: "$expand"
  },
  prependIcon: Ce,
  appendIcon: Ce,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...he(),
  ...qe()
}, "VListGroup"), er = Z()({
  name: "VListGroup",
  props: Xu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: i,
      open: a,
      id: r
    } = Mo(() => e.value, !0), o = x(() => `v-list-group--id-${String(r.value)}`), s = Io(), {
      isBooted: u
    } = zl();
    function l(v) {
      var m;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = v.target) == null ? void 0 : m.tagName) && a(!i.value, v);
    }
    const c = x(() => ({
      onClick: l,
      class: "v-list-group__header",
      id: o.value
    })), d = x(() => i.value ? e.collapseIcon : e.expandIcon), f = x(() => ({
      VListItem: {
        active: i.value,
        activeColor: e.activeColor,
        baseColor: e.baseColor,
        color: e.color,
        prependIcon: e.prependIcon || e.subgroup && d.value,
        appendIcon: e.appendIcon || !e.subgroup && d.value,
        title: e.title,
        value: e.value
      }
    }));
    return re(() => O(e.tag, {
      class: G(["v-list-group", {
        "v-list-group--prepend": s == null ? void 0 : s.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": i.value
      }, e.class]),
      style: ie(e.style)
    }, {
      default: () => [n.activator && O(vt, {
        defaults: f.value
      }, {
        default: () => [O(qu, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: i.value
          })]
        })]
      }), O(ut, {
        transition: {
          component: Ml
        },
        disabled: !u.value
      }, {
        default: () => {
          var v;
          return [nt(P("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": o.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[vn, i.value]])];
        }
      })]
    })), {
      isOpen: i
    };
  }
}), Yu = V({
  opacity: [Number, String],
  ...he(),
  ...qe()
}, "VListItemSubtitle"), Zu = Z()({
  name: "VListItemSubtitle",
  props: Yu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return re(() => O(e.tag, {
      class: G(["v-list-item-subtitle", e.class]),
      style: ie([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Ku = Qr("v-list-item-title"), Ju = V({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: Ce,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: Ce,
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
  onClick: ze(),
  onClickOnce: ze(),
  ...Wt(),
  ...he(),
  ...Zt(),
  ...At(),
  ...Xt(),
  ...mt(),
  ...yo(),
  ...qe(),
  ...Re(),
  ...mn({
    variant: "text"
  })
}, "VListItem"), Li = Z()({
  name: "VListItem",
  directives: {
    vRipple: Dn
  },
  props: Ju(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i,
      emit: a
    } = t;
    const r = po(e, n), o = x(() => e.value === void 0 ? r.href.value : e.value), {
      activate: s,
      isActivated: u,
      select: l,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: m,
      parent: h,
      openOnSelect: b,
      id: g
    } = Mo(o, !1), y = Io(), p = x(() => {
      var q;
      return e.active !== !1 && (e.active || ((q = r.isActive) == null ? void 0 : q.value) || (m.activatable.value ? u.value : d.value));
    }), w = R(() => e.link !== !1 && r.isLink.value), E = x(() => !!y && (m.selectable.value || m.activatable.value || e.value != null)), S = x(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || E.value)), k = R(() => e.rounded || e.nav), A = R(() => e.color ?? e.activeColor), L = R(() => ({
      color: p.value ? A.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    Q(() => {
      var q;
      return (q = r.isActive) == null ? void 0 : q.value;
    }, (q) => {
      q && U();
    }), fn(() => {
      var q;
      (q = r.isActive) != null && q.value && U();
    });
    function U() {
      h.value != null && m.open(h.value, !0), b(!0);
    }
    const {
      themeClasses: D
    } = Fe(e), {
      borderClasses: _
    } = qt(e), {
      colorClasses: C,
      colorStyles: T,
      variantClasses: I
    } = ha(L), {
      densityClasses: N
    } = Kt(e), {
      dimensionStyles: z
    } = Pt(e), {
      elevationClasses: te
    } = Yt(e), {
      roundedClasses: ue
    } = pt(k), W = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), ge = x(() => ({
      isActive: p.value,
      select: l,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function Oe(q) {
      var ve, De;
      a("click", q), !["INPUT", "TEXTAREA"].includes((ve = q.target) == null ? void 0 : ve.tagName) && S.value && ((De = r.navigate) == null || De.call(r, q), !v && (m.activatable.value ? s(!u.value, q) : (m.selectable.value || e.value != null) && l(!d.value, q)));
    }
    function ce(q) {
      const ve = q.target;
      ["INPUT", "TEXTAREA"].includes(ve.tagName) || (q.key === "Enter" || q.key === " ") && (q.preventDefault(), q.target.dispatchEvent(new MouseEvent("click", q)));
    }
    return re(() => {
      const q = w.value ? "a" : e.tag, ve = i.title || e.title != null, De = i.subtitle || e.subtitle != null, X = !!(e.appendAvatar || e.appendIcon), ye = !!(X || i.append), Ee = !!(e.prependAvatar || e.prependIcon), Xe = !!(Ee || i.prepend);
      return y == null || y.updateHasPrepend(Xe), e.activeColor && bl("active-color", ["color", "base-color"]), nt(O(q, ee({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": S.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Xe && (y == null ? void 0 : y.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, D.value, _.value, C.value, N.value, te.value, W.value, ue.value, I.value, e.class],
        style: [T.value, z.value, e.style],
        tabindex: S.value ? y ? -2 : 0 : void 0,
        "aria-selected": E.value ? m.activatable.value ? u.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: Oe,
        onKeydown: S.value && !w.value && ce
      }, r.linkProps), {
        default: () => {
          var rt;
          return [va(S.value || p.value, "v-list-item"), Xe && P("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [i.prepend ? O(vt, {
            key: "prepend-defaults",
            disabled: !Ee,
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
              var Ve;
              return [(Ve = i.prepend) == null ? void 0 : Ve.call(i, ge.value)];
            }
          }) : P(we, null, [e.prependAvatar && O(Ja, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && O(Le, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), P("div", {
            class: "v-list-item__spacer"
          }, null)]), P("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [ve && O(Ku, {
            key: "title"
          }, {
            default: () => {
              var Ve;
              return [((Ve = i.title) == null ? void 0 : Ve.call(i, {
                title: e.title
              })) ?? fe(e.title)];
            }
          }), De && O(Zu, {
            key: "subtitle"
          }, {
            default: () => {
              var Ve;
              return [((Ve = i.subtitle) == null ? void 0 : Ve.call(i, {
                subtitle: e.subtitle
              })) ?? fe(e.subtitle)];
            }
          }), (rt = i.default) == null ? void 0 : rt.call(i, ge.value)]), ye && P("div", {
            key: "append",
            class: "v-list-item__append"
          }, [i.append ? O(vt, {
            key: "append-defaults",
            disabled: !X,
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
              var Ve;
              return [(Ve = i.append) == null ? void 0 : Ve.call(i, ge.value)];
            }
          }) : P(we, null, [e.appendIcon && O(Le, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && O(Ja, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), P("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[Dn, S.value && e.ripple]]);
    }), {
      activate: s,
      isActivated: u,
      isGroupActivator: v,
      isSelected: d,
      list: y,
      select: l,
      root: m,
      id: g,
      link: r
    };
  }
}), Qu = V({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...he(),
  ...qe()
}, "VListSubheader"), ec = Z()({
  name: "VListSubheader",
  props: Qu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: i,
      textColorStyles: a
    } = Et(() => e.color);
    return re(() => {
      const r = !!(n.default || e.title);
      return O(e.tag, {
        class: G(["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, i.value, e.class]),
        style: ie([{
          textColorStyles: a
        }, e.style])
      }, {
        default: () => {
          var o;
          return [r && P("div", {
            class: "v-list-subheader__text"
          }, [((o = n.default) == null ? void 0 : o.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), tc = V({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...he(),
  ...Re()
}, "VDivider"), nc = Z()({
  name: "VDivider",
  props: tc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = Fe(e), {
      textColorClasses: r,
      textColorStyles: o
    } = Et(() => e.color), s = x(() => {
      const u = {};
      return e.length && (u[e.vertical ? "height" : "width"] = Y(e.length)), e.thickness && (u[e.vertical ? "borderRightWidth" : "borderTopWidth"] = Y(e.thickness)), u;
    });
    return re(() => {
      const u = P("hr", {
        class: G([{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, a.value, r.value, e.class]),
        style: ie([s.value, o.value, {
          "--v-border-opacity": e.opacity
        }, e.style]),
        "aria-orientation": !n.role || n.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${n.role || "separator"}`
      }, null);
      return i.default ? P("div", {
        class: G(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [u, P("div", {
        class: "v-divider__content"
      }, [i.default()]), u]) : u;
    }), {};
  }
}), ic = V({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), Ho = Z()({
  name: "VListChildren",
  props: ic(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Bo(), () => {
      var i, a;
      return ((i = n.default) == null ? void 0 : i.call(n)) ?? ((a = e.items) == null ? void 0 : a.map((r) => {
        var f, v;
        let {
          children: o,
          props: s,
          type: u,
          raw: l
        } = r;
        if (u === "divider")
          return ((f = n.divider) == null ? void 0 : f.call(n, {
            props: s
          })) ?? O(nc, s, null);
        if (u === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: s
          })) ?? O(ec, s, null);
        const c = {
          subtitle: n.subtitle ? (m) => {
            var h;
            return (h = n.subtitle) == null ? void 0 : h.call(n, {
              ...m,
              item: l
            });
          } : void 0,
          prepend: n.prepend ? (m) => {
            var h;
            return (h = n.prepend) == null ? void 0 : h.call(n, {
              ...m,
              item: l
            });
          } : void 0,
          append: n.append ? (m) => {
            var h;
            return (h = n.append) == null ? void 0 : h.call(n, {
              ...m,
              item: l
            });
          } : void 0,
          title: n.title ? (m) => {
            var h;
            return (h = n.title) == null ? void 0 : h.call(n, {
              ...m,
              item: l
            });
          } : void 0
        }, d = er.filterProps(s);
        return o ? O(er, ee({
          value: s == null ? void 0 : s.value
        }, d), {
          activator: (m) => {
            let {
              props: h
            } = m;
            const b = {
              ...s,
              ...h,
              value: e.returnObject ? l : s.value
            };
            return n.header ? n.header({
              props: b
            }) : O(Li, b, c);
          },
          default: () => O(Ho, {
            items: o,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: s
        }) : O(Li, ee(s, {
          value: e.returnObject ? l : s.value
        }), c);
      }));
    };
  }
}), ac = V({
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
function rc(e, t) {
  const n = Jt(t, e.itemType, "item"), i = rl(t) ? t : Jt(t, e.itemTitle), a = Jt(t, e.itemValue, void 0), r = Jt(t, e.itemChildren), o = e.itemProps === !0 ? hn(t, ["children"]) : Jt(t, e.itemProps), s = {
    title: i,
    value: a,
    ...o
  };
  return {
    type: n,
    title: s.title,
    value: s.value,
    props: s,
    children: n === "item" && r ? Fo(e, r) : void 0,
    raw: t
  };
}
function Fo(e, t) {
  const n = [];
  for (const i of t)
    n.push(rc(e, i));
  return n;
}
function oc(e) {
  return {
    items: x(() => Fo(e, e.items))
  };
}
const sc = V({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: Ce,
  collapseIcon: Ce,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": ze(),
  "onClick:select": ze(),
  "onUpdate:opened": ze(),
  ...ju({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...Wt(),
  ...he(),
  ...Zt(),
  ...At(),
  ...Xt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...ac(),
  ...mt(),
  ...qe(),
  ...Re(),
  ...mn({
    variant: "text"
  })
}, "VList"), lc = Z()({
  name: "VList",
  props: sc(),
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
      items: i
    } = oc(e), {
      themeClasses: a
    } = Fe(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: o
    } = ht(() => e.bgColor), {
      borderClasses: s
    } = qt(e), {
      densityClasses: u
    } = Kt(e), {
      dimensionStyles: l
    } = Pt(e), {
      elevationClasses: c
    } = Yt(e), {
      roundedClasses: d
    } = pt(e), {
      children: f,
      open: v,
      parents: m,
      select: h,
      getPath: b
    } = zu(e), g = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), y = R(() => e.activeColor), p = R(() => e.baseColor), w = R(() => e.color);
    Bo(), ua({
      VListGroup: {
        activeColor: y,
        baseColor: p,
        color: w,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: y,
        baseColor: p,
        color: w,
        density: R(() => e.density),
        disabled: R(() => e.disabled),
        lines: R(() => e.lines),
        nav: R(() => e.nav),
        slim: R(() => e.slim),
        variant: R(() => e.variant)
      }
    });
    const E = oe(!1), S = $();
    function k(C) {
      E.value = !0;
    }
    function A(C) {
      E.value = !1;
    }
    function L(C) {
      var T;
      !E.value && !(C.relatedTarget && ((T = S.value) != null && T.contains(C.relatedTarget))) && _();
    }
    function U(C) {
      const T = C.target;
      if (!(!S.value || ["INPUT", "TEXTAREA"].includes(T.tagName))) {
        if (C.key === "ArrowDown")
          _("next");
        else if (C.key === "ArrowUp")
          _("prev");
        else if (C.key === "Home")
          _("first");
        else if (C.key === "End")
          _("last");
        else
          return;
        C.preventDefault();
      }
    }
    function D(C) {
      E.value = !0;
    }
    function _(C) {
      if (S.value)
        return an(S.value, C);
    }
    return re(() => O(e.tag, {
      ref: S,
      class: G(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, a.value, r.value, s.value, u.value, c.value, g.value, d.value, e.class]),
      style: ie([o.value, l.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: k,
      onFocusout: A,
      onFocus: L,
      onKeydown: U,
      onMousedown: D
    }, {
      default: () => [O(Ho, {
        items: i.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: h,
      focus: _,
      children: f,
      parents: m,
      getPath: b
    };
  }
});
function ci(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function uc(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function tr(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: i
    } = e, a = i === "left" ? 0 : i === "center" ? t.width / 2 : i === "right" ? t.width : i, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return ci({
      x: a,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: i
    } = e, a = n === "left" ? 0 : n === "right" ? t.width : n, r = i === "top" ? 0 : i === "center" ? t.height / 2 : i === "bottom" ? t.height : i;
    return ci({
      x: a,
      y: r
    }, t);
  }
  return ci({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const $o = {
  static: fc,
  // specific viewport position, usually centered
  connected: hc
  // connected to a certain element
}, cc = V({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in $o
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
function dc(e, t) {
  const n = $({}), i = $();
  Ne && Ft(() => !!(t.isActive.value && e.locationStrategy), (s) => {
    var u, l;
    Q(() => e.locationStrategy, s), Qe(() => {
      window.removeEventListener("resize", a), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", o), i.value = void 0;
    }), window.addEventListener("resize", a, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", o, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? i.value = (u = e.locationStrategy(t, e, n)) == null ? void 0 : u.updateLocation : i.value = (l = $o[e.locationStrategy](t, e, n)) == null ? void 0 : l.updateLocation;
  });
  function a(s) {
    var u;
    (u = i.value) == null || u.call(i, s);
  }
  function r(s) {
    var u;
    (u = i.value) == null || u.call(i, s);
  }
  function o(s) {
    var u;
    (u = i.value) == null || u.call(i, s);
  }
  return {
    contentStyles: n,
    updateLocation: i
  };
}
function fc() {
}
function vc(e, t) {
  const n = sa(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function hc(e, t, n) {
  (Array.isArray(e.target.value) || Il(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: a,
    preferredOrigin: r
  } = oa(() => {
    const g = Ai(t.location, e.isRtl.value), y = t.origin === "overlap" ? g : t.origin === "auto" ? oi(g) : Ai(t.origin, e.isRtl.value);
    return g.side === y.side && g.align === si(y).align ? {
      preferredAnchor: La(g),
      preferredOrigin: La(y)
    } : {
      preferredAnchor: g,
      preferredOrigin: y
    };
  }), [o, s, u, l] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((g) => x(() => {
    const y = parseFloat(t[g]);
    return isNaN(y) ? 1 / 0 : y;
  })), c = x(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const g = t.offset.split(" ").map(parseFloat);
      return g.length < 2 && g.push(0), g;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const v = new tl(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((y) => {
      y !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const y = v.values();
      if (Wn(y.at(-1), y.at(-3)))
        return;
    }
    const g = b();
    g && v.push(g.flipped);
  });
  Q([e.target, e.contentEl], (g, y) => {
    let [p, w] = g, [E, S] = y;
    E && !Array.isArray(E) && m.unobserve(E), p && !Array.isArray(p) && m.observe(p), S && m.unobserve(S), w && m.observe(w);
  }, {
    immediate: !0
  }), Qe(() => {
    m.disconnect();
  });
  let h = new tt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function b() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (h = Zr(e.target.value));
    const g = vc(e.contentEl.value, e.isRtl.value), y = Ln(e.contentEl.value), p = 12;
    y.length || (y.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (g.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), g.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = y.reduce((C, T) => {
      const I = sl(T);
      return C ? new tt({
        x: Math.max(C.left, I.left),
        y: Math.max(C.top, I.top),
        width: Math.min(C.right, I.right) - Math.max(C.left, I.left),
        height: Math.min(C.bottom, I.bottom) - Math.max(C.top, I.top)
      }) : I;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let E = {
      anchor: a.value,
      origin: r.value
    };
    function S(C) {
      const T = new tt(g), I = tr(C.anchor, h), N = tr(C.origin, T);
      let {
        x: z,
        y: te
      } = uc(I, N);
      switch (C.anchor.side) {
        case "top":
          te -= c.value[0];
          break;
        case "bottom":
          te += c.value[0];
          break;
        case "left":
          z -= c.value[0];
          break;
        case "right":
          z += c.value[0];
          break;
      }
      switch (C.anchor.align) {
        case "top":
          te -= c.value[1];
          break;
        case "bottom":
          te += c.value[1];
          break;
        case "left":
          z -= c.value[1];
          break;
        case "right":
          z += c.value[1];
          break;
      }
      return T.x += z, T.y += te, T.width = Math.min(T.width, u.value), T.height = Math.min(T.height, l.value), {
        overflows: Ra(T, w),
        x: z,
        y: te
      };
    }
    let k = 0, A = 0;
    const L = {
      x: 0,
      y: 0
    }, U = {
      x: !1,
      y: !1
    };
    let D = -1;
    for (; ; ) {
      if (D++ > 10) {
        Kr("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: C,
        y: T,
        overflows: I
      } = S(E);
      k += C, A += T, g.x += C, g.y += T;
      {
        const N = Na(E.anchor), z = I.x.before || I.x.after, te = I.y.before || I.y.after;
        let ue = !1;
        if (["x", "y"].forEach((W) => {
          if (W === "x" && z && !U.x || W === "y" && te && !U.y) {
            const ge = {
              anchor: {
                ...E.anchor
              },
              origin: {
                ...E.origin
              }
            }, Oe = W === "x" ? N === "y" ? si : oi : N === "y" ? oi : si;
            ge.anchor = Oe(ge.anchor), ge.origin = Oe(ge.origin);
            const {
              overflows: ce
            } = S(ge);
            (ce[W].before <= I[W].before && ce[W].after <= I[W].after || ce[W].before + ce[W].after < (I[W].before + I[W].after) / 2) && (E = ge, ue = U[W] = !0);
          }
        }), ue) continue;
      }
      I.x.before && (k += I.x.before, g.x += I.x.before), I.x.after && (k -= I.x.after, g.x -= I.x.after), I.y.before && (A += I.y.before, g.y += I.y.before), I.y.after && (A -= I.y.after, g.y -= I.y.after);
      {
        const N = Ra(g, w);
        L.x = w.width - N.x.before - N.x.after, L.y = w.height - N.y.before - N.y.after, k += N.x.before, g.x += N.x.before, A += N.y.before, g.y += N.y.before;
      }
      break;
    }
    const _ = Na(E.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${E.anchor.side} ${E.anchor.align}`,
      transformOrigin: `${E.origin.side} ${E.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: Y(di(A)),
      left: e.isRtl.value ? void 0 : Y(di(k)),
      right: e.isRtl.value ? Y(di(-k)) : void 0,
      minWidth: Y(_ === "y" ? Math.min(o.value, h.width) : o.value),
      maxWidth: Y(nr(rn(L.x, o.value === 1 / 0 ? 0 : o.value, u.value))),
      maxHeight: Y(nr(rn(L.y, s.value === 1 / 0 ? 0 : s.value, l.value)))
    }), {
      available: L,
      contentBox: g,
      flipped: U
    };
  }
  return Q(() => [a.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => b()), je(() => {
    const g = b();
    if (!g) return;
    const {
      available: y,
      contentBox: p
    } = g;
    p.height > y.y && requestAnimationFrame(() => {
      b(), requestAnimationFrame(() => {
        b();
      });
    });
  }), {
    updateLocation: b
  };
}
function di(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function nr(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let Ni = !0;
const Vn = [];
function gc(e) {
  !Ni || Vn.length ? (Vn.push(e), Ri()) : (Ni = !1, e(), Ri());
}
let ir = -1;
function Ri() {
  cancelAnimationFrame(ir), ir = requestAnimationFrame(() => {
    const e = Vn.shift();
    e && e(), Vn.length ? Ri() : Ni = !0;
  });
}
const En = {
  none: null,
  close: yc,
  block: bc,
  reposition: wc
}, mc = V({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in En
  }
}, "VOverlay-scroll-strategies");
function pc(e, t) {
  if (!Ne) return;
  let n;
  xt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = ia(), await new Promise((i) => setTimeout(i)), n.active && n.run(() => {
      var i;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (i = En[e.scrollStrategy]) == null || i.call(En, t, e, n);
    }));
  }), Qe(() => {
    n == null || n.stop();
  });
}
function yc(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  Uo(e.targetEl.value ?? e.contentEl.value, t);
}
function bc(e, t) {
  var o;
  const n = (o = e.root.value) == null ? void 0 : o.offsetParent, i = [.../* @__PURE__ */ new Set([...Ln(e.targetEl.value, t.contained ? n : void 0), ...Ln(e.contentEl.value, t.contained ? n : void 0)])].filter((s) => !s.classList.contains("v-overlay-scroll-blocked")), a = window.innerWidth - document.documentElement.offsetWidth, r = ((s) => ca(s) && s)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), i.forEach((s, u) => {
    s.style.setProperty("--v-body-scroll-x", Y(-s.scrollLeft)), s.style.setProperty("--v-body-scroll-y", Y(-s.scrollTop)), s !== document.documentElement && s.style.setProperty("--v-scrollbar-offset", Y(a)), s.classList.add("v-overlay-scroll-blocked");
  }), Qe(() => {
    i.forEach((s, u) => {
      const l = parseFloat(s.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(s.style.getPropertyValue("--v-body-scroll-y")), d = s.style.scrollBehavior;
      s.style.scrollBehavior = "auto", s.style.removeProperty("--v-body-scroll-x"), s.style.removeProperty("--v-body-scroll-y"), s.style.removeProperty("--v-scrollbar-offset"), s.classList.remove("v-overlay-scroll-blocked"), s.scrollLeft = -l, s.scrollTop = -c, s.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function wc(e, t, n) {
  let i = !1, a = -1, r = -1;
  function o(s) {
    gc(() => {
      var c, d;
      const u = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, s), i = (performance.now() - u) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (s) => s() : requestIdleCallback)(() => {
    n.run(() => {
      Uo(e.targetEl.value ?? e.contentEl.value, (s) => {
        i ? (cancelAnimationFrame(a), a = requestAnimationFrame(() => {
          a = requestAnimationFrame(() => {
            o(s);
          });
        })) : o(s);
      });
    });
  }), Qe(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(a);
  });
}
function Uo(e, t) {
  const n = [document, ...Ln(e)];
  n.forEach((i) => {
    i.addEventListener("scroll", t, {
      passive: !0
    });
  }), Qe(() => {
    n.forEach((i) => {
      i.removeEventListener("scroll", t);
    });
  });
}
const Di = Symbol.for("vuetify:v-menu"), _c = V({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Sc(e, t) {
  let n = () => {
  };
  function i(o) {
    n == null || n();
    const s = Number(o ? e.openDelay : e.closeDelay);
    return new Promise((u) => {
      n = il(s, () => {
        t == null || t(o), u(o);
      });
    });
  }
  function a() {
    return i(!0);
  }
  function r() {
    return i(!1);
  }
  return {
    clearDelay: n,
    runOpenDelay: a,
    runCloseDelay: r
  };
}
const Ec = V({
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
  ..._c()
}, "VOverlay-activator");
function Cc(e, t) {
  let {
    isActive: n,
    isTop: i,
    contentEl: a
  } = t;
  const r = xe("useActivator"), o = $();
  let s = !1, u = !1, l = !0;
  const c = x(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = x(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Sc(e, (A) => {
    A === (e.openOnHover && s || c.value && u) && !(e.openOnHover && n.value && !i.value) && (n.value !== A && (l = !0), n.value = A);
  }), m = $(), h = {
    onClick: (A) => {
      A.stopPropagation(), o.value = A.currentTarget || A.target, n.value || (m.value = [A.clientX, A.clientY]), n.value = !n.value;
    },
    onMouseenter: (A) => {
      var L;
      (L = A.sourceCapabilities) != null && L.firesTouchEvents || (s = !0, o.value = A.currentTarget || A.target, f());
    },
    onMouseleave: (A) => {
      s = !1, v();
    },
    onFocus: (A) => {
      nl(A.target, ":focus-visible") !== !1 && (u = !0, A.stopPropagation(), o.value = A.currentTarget || A.target, f());
    },
    onBlur: (A) => {
      u = !1, A.stopPropagation(), v();
    }
  }, b = x(() => {
    const A = {};
    return d.value && (A.onClick = h.onClick), e.openOnHover && (A.onMouseenter = h.onMouseenter, A.onMouseleave = h.onMouseleave), c.value && (A.onFocus = h.onFocus, A.onBlur = h.onBlur), A;
  }), g = x(() => {
    const A = {};
    if (e.openOnHover && (A.onMouseenter = () => {
      s = !0, f();
    }, A.onMouseleave = () => {
      s = !1, v();
    }), c.value && (A.onFocusin = () => {
      u = !0, f();
    }, A.onFocusout = () => {
      u = !1, v();
    }), e.closeOnContentClick) {
      const L = pe(Di, null);
      A.onClick = () => {
        n.value = !1, L == null || L.closeParents();
      };
    }
    return A;
  }), y = x(() => {
    const A = {};
    return e.openOnHover && (A.onMouseenter = () => {
      l && (s = !0, l = !1, f());
    }, A.onMouseleave = () => {
      s = !1, v();
    }), A;
  });
  Q(i, (A) => {
    var L;
    A && (e.openOnHover && !s && (!c.value || !u) || c.value && !u && (!e.openOnHover || !s)) && !((L = a.value) != null && L.contains(document.activeElement)) && (n.value = !1);
  }), Q(n, (A) => {
    A || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = On();
  xt(() => {
    p.value && je(() => {
      o.value = p.el;
    });
  });
  const w = On(), E = x(() => e.target === "cursor" && m.value ? m.value : w.value ? w.el : Go(e.target, r) || o.value), S = x(() => Array.isArray(E.value) ? void 0 : E.value);
  let k;
  return Q(() => !!e.activator, (A) => {
    A && Ne ? (k = ia(), k.run(() => {
      xc(e, r, {
        activatorEl: o,
        activatorEvents: b
      });
    })) : k && k.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Qe(() => {
    k == null || k.stop();
  }), {
    activatorEl: o,
    activatorRef: p,
    target: E,
    targetEl: S,
    targetRef: w,
    activatorEvents: b,
    contentEvents: g,
    scrimEvents: y
  };
}
function xc(e, t, n) {
  let {
    activatorEl: i,
    activatorEvents: a
  } = n;
  Q(() => e.activator, (u, l) => {
    if (l && u !== l) {
      const c = s(l);
      c && o(c);
    }
    u && je(() => r());
  }, {
    immediate: !0
  }), Q(() => e.activatorProps, () => {
    r();
  }), Qe(() => {
    o();
  });
  function r() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    u && ll(u, ee(a.value, l));
  }
  function o() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    u && ul(u, ee(a.value, l));
  }
  function s() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const l = Go(u, t);
    return i.value = (l == null ? void 0 : l.nodeType) === Node.ELEMENT_NODE ? l : void 0, i.value;
  }
}
function Go(e, t) {
  var i, a;
  if (!e) return;
  let n;
  if (e === "parent") {
    let r = (a = (i = t == null ? void 0 : t.proxy) == null ? void 0 : i.$el) == null ? void 0 : a.parentNode;
    for (; r != null && r.hasAttribute("data-no-activator"); )
      r = r.parentNode;
    n = r;
  } else typeof e == "string" ? n = document.querySelector(e) : "$el" in e ? n = e.$el : n = e;
  return n;
}
function kc() {
  if (!Ne) return oe(!1);
  const {
    ssr: e
  } = Du();
  if (e) {
    const t = oe(!1);
    return kt(() => {
      t.value = !0;
    }), t;
  } else
    return oe(!0);
}
const Ac = V({
  eager: Boolean
}, "lazy");
function Pc(e, t) {
  const n = oe(!1), i = R(() => n.value || e.eager || t.value);
  Q(t, () => n.value = !0);
  function a() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: i,
    onAfterLeave: a
  };
}
function ba() {
  const t = xe("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const ar = Symbol.for("vuetify:stack"), Qt = It([]);
function Tc(e, t, n) {
  const i = xe("useStack"), a = !n, r = pe(ar, void 0), o = It({
    activeChildren: /* @__PURE__ */ new Set()
  });
  Ke(ar, o);
  const s = oe(Number(gt(t)));
  Ft(e, () => {
    var d;
    const c = (d = Qt.at(-1)) == null ? void 0 : d[1];
    s.value = c ? c + 10 : Number(gt(t)), a && Qt.push([i.uid, s.value]), r == null || r.activeChildren.add(i.uid), Qe(() => {
      if (a) {
        const f = me(Qt).findIndex((v) => v[0] === i.uid);
        Qt.splice(f, 1);
      }
      r == null || r.activeChildren.delete(i.uid);
    });
  });
  const u = oe(!0);
  a && xt(() => {
    var d;
    const c = ((d = Qt.at(-1)) == null ? void 0 : d[0]) === i.uid;
    setTimeout(() => u.value = c);
  });
  const l = R(() => !o.activeChildren.size);
  return {
    globalTop: na(u),
    localTop: l,
    stackStyles: R(() => ({
      zIndex: s.value
    }))
  };
}
function Oc(e) {
  return {
    teleportTarget: x(() => {
      const n = e();
      if (n === !0 || !Ne) return;
      const i = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (i == null) {
        jn(`Unable to locate target ${n}`);
        return;
      }
      let a = [...i.children].find((r) => r.matches(".v-overlay-container"));
      return a || (a = document.createElement("div"), a.className = "v-overlay-container", i.appendChild(a)), a;
    })
  };
}
function Bc() {
  return !0;
}
function jo(e, t, n) {
  if (!e || zo(e, n) === !1) return !1;
  const i = eo(t);
  if (typeof ShadowRoot < "u" && i instanceof ShadowRoot && i.host === e.target) return !1;
  const a = (typeof n.value == "object" && n.value.include || (() => []))();
  return a.push(t), !a.some((r) => r == null ? void 0 : r.contains(e.target));
}
function zo(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || Bc)(e);
}
function Ic(e, t, n) {
  const i = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && jo(e, t, n) && setTimeout(() => {
    zo(e, n) && i && i(e);
  }, 0);
}
function rr(e, t) {
  const n = eo(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const or = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (a) => Ic(a, e, t), i = (a) => {
      e._clickOutside.lastMousedownWasOutside = jo(a, e, t);
    };
    rr(e, (a) => {
      a.addEventListener("click", n, !0), a.addEventListener("mousedown", i, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: i
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (rr(e, (n) => {
      var r;
      if (!n || !((r = e._clickOutside) != null && r[t.instance.$.uid])) return;
      const {
        onClick: i,
        onMousedown: a
      } = e._clickOutside[t.instance.$.uid];
      n.removeEventListener("click", i, !0), n.removeEventListener("mousedown", a, !0);
    }), delete e._clickOutside[t.instance.$.uid]);
  }
};
function Lc(e) {
  const {
    modelValue: t,
    color: n,
    ...i
  } = e;
  return O(Lt, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && P("div", ee({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, i), null)]
  });
}
const wa = V({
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
  ...Ec(),
  ...he(),
  ...At(),
  ...Ac(),
  ...cc(),
  ...mc(),
  ...Re(),
  ...qn()
}, "VOverlay"), Mn = Z()({
  name: "VOverlay",
  directives: {
    vClickOutside: or
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...wa()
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
      attrs: i,
      emit: a
    } = t;
    const r = xe("VOverlay"), o = $(), s = $(), u = $(), l = Pe(e, "modelValue"), c = x({
      get: () => l.value,
      set: (X) => {
        X && e.disabled || (l.value = X);
      }
    }), {
      themeClasses: d
    } = Fe(e), {
      rtlClasses: f,
      isRtl: v
    } = zt(), {
      hasContent: m,
      onAfterLeave: h
    } = Pc(e, c), b = ht(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: g,
      localTop: y,
      stackStyles: p
    } = Tc(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: E,
      target: S,
      targetEl: k,
      targetRef: A,
      activatorEvents: L,
      contentEvents: U,
      scrimEvents: D
    } = Cc(e, {
      isActive: c,
      isTop: y,
      contentEl: u
    }), {
      teleportTarget: _
    } = Oc(() => {
      var Ee, Xe, rt;
      const X = e.attach || e.contained;
      if (X) return X;
      const ye = ((Ee = w == null ? void 0 : w.value) == null ? void 0 : Ee.getRootNode()) || ((rt = (Xe = r.proxy) == null ? void 0 : Xe.$el) == null ? void 0 : rt.getRootNode());
      return ye instanceof ShadowRoot ? ye : !1;
    }), {
      dimensionStyles: C
    } = Pt(e), T = kc(), {
      scopeId: I
    } = ba();
    Q(() => e.disabled, (X) => {
      X && (c.value = !1);
    });
    const {
      contentStyles: N,
      updateLocation: z
    } = dc(e, {
      isRtl: v,
      contentEl: u,
      target: S,
      isActive: c
    });
    pc(e, {
      root: o,
      contentEl: u,
      targetEl: k,
      isActive: c,
      updateLocation: z
    });
    function te(X) {
      a("click:outside", X), e.persistent ? q() : c.value = !1;
    }
    function ue(X) {
      return c.value && g.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || X.target === s.value || X instanceof MouseEvent && X.shadowTarget === s.value);
    }
    Ne && Q(c, (X) => {
      X ? window.addEventListener("keydown", W) : window.removeEventListener("keydown", W);
    }, {
      immediate: !0
    }), Je(() => {
      Ne && window.removeEventListener("keydown", W);
    });
    function W(X) {
      var ye, Ee, Xe;
      X.key === "Escape" && g.value && ((ye = u.value) != null && ye.contains(document.activeElement) || a("keydown", X), e.persistent ? q() : (c.value = !1, (Ee = u.value) != null && Ee.contains(document.activeElement) && ((Xe = w.value) == null || Xe.focus())));
    }
    function ge(X) {
      X.key === "Escape" && !g.value || a("keydown", X);
    }
    const Oe = gu();
    Ft(() => e.closeOnBack, () => {
      mu(Oe, (X) => {
        g.value && c.value ? (X(!1), e.persistent ? q() : c.value = !1) : X();
      });
    });
    const ce = $();
    Q(() => c.value && (e.absolute || e.contained) && _.value == null, (X) => {
      if (X) {
        const ye = Ol(o.value);
        ye && ye !== document.scrollingElement && (ce.value = ye.scrollTop);
      }
    });
    function q() {
      e.noClickAnimation || u.value && Mt(u.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: In
      });
    }
    function ve() {
      a("afterEnter");
    }
    function De() {
      h(), a("afterLeave");
    }
    return re(() => {
      var X;
      return P(we, null, [(X = n.activator) == null ? void 0 : X.call(n, {
        isActive: c.value,
        targetRef: A,
        props: ee({
          ref: E
        }, L.value, e.activatorProps)
      }), T.value && m.value && O(Us, {
        disabled: !_.value,
        to: _.value
      }, {
        default: () => [P("div", ee({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: Y(ce.value)
          }, e.style],
          ref: o,
          onKeydown: ge
        }, I, i), [O(Lc, ee({
          color: b,
          modelValue: c.value && !!e.scrim,
          ref: s
        }, D.value), null), O(ut, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: S.value,
          onAfterEnter: ve,
          onAfterLeave: De
        }, {
          default: () => {
            var ye;
            return [nt(P("div", ee({
              ref: u,
              class: ["v-overlay__content", e.contentClass],
              style: [C.value, N.value]
            }, U.value, e.contentProps), [(ye = n.default) == null ? void 0 : ye.call(n, {
              isActive: c
            })]), [[vn, c.value], [or, {
              handler: te,
              closeConditional: ue,
              include: () => [w.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: w,
      scrimEl: s,
      target: S,
      animateClick: q,
      contentEl: u,
      globalTop: g,
      localTop: y,
      updateLocation: z
    };
  }
}), fi = Symbol("Forwarded refs");
function vi(e, t) {
  let n = e;
  for (; n; ) {
    const i = Reflect.getOwnPropertyDescriptor(n, t);
    if (i) return i;
    n = Object.getPrototypeOf(n);
  }
}
function _a(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  return e[fi] = n, new Proxy(e, {
    get(a, r) {
      if (Reflect.has(a, r))
        return Reflect.get(a, r);
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const o of n)
          if (o.value && Reflect.has(o.value, r)) {
            const s = Reflect.get(o.value, r);
            return typeof s == "function" ? s.bind(o.value) : s;
          }
      }
    },
    has(a, r) {
      if (Reflect.has(a, r))
        return !0;
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const o of n)
        if (o.value && Reflect.has(o.value, r))
          return !0;
      return !1;
    },
    set(a, r, o) {
      if (Reflect.has(a, r))
        return Reflect.set(a, r, o);
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const s of n)
        if (s.value && Reflect.has(s.value, r))
          return Reflect.set(s.value, r, o);
      return !1;
    },
    getOwnPropertyDescriptor(a, r) {
      var s;
      const o = Reflect.getOwnPropertyDescriptor(a, r);
      if (o) return o;
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const u of n) {
          if (!u.value) continue;
          const l = vi(u.value, r) ?? ("_" in u.value ? vi((s = u.value._) == null ? void 0 : s.setupState, r) : void 0);
          if (l) return l;
        }
        for (const u of n) {
          const l = u.value && u.value[fi];
          if (!l) continue;
          const c = l.slice();
          for (; c.length; ) {
            const d = c.shift(), f = vi(d.value, r);
            if (f) return f;
            const v = d.value && d.value[fi];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const Nc = V({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...hn(wa({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: Vl
    }
  }), ["absolute"])
}, "VMenu"), Sa = Z()({
  name: "VMenu",
  props: Nc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Pe(e, "modelValue"), {
      scopeId: a
    } = ba(), {
      isRtl: r
    } = zt(), o = jt(), s = R(() => e.id || `v-menu-${o}`), u = $(), l = pe(Di, null), c = oe(/* @__PURE__ */ new Set());
    Ke(Di, {
      register() {
        c.value.add(o);
      },
      unregister() {
        c.value.delete(o);
      },
      closeParents(b) {
        setTimeout(() => {
          var g;
          !c.value.size && !e.persistent && (b == null || (g = u.value) != null && g.contentEl && !al(b, u.value.contentEl)) && (i.value = !1, l == null || l.closeParents());
        }, 40);
      }
    }), Je(() => {
      l == null || l.unregister(), document.removeEventListener("focusin", d);
    }), Gs(() => i.value = !1);
    async function d(b) {
      var p, w, E;
      const g = b.relatedTarget, y = b.target;
      await je(), i.value && g !== y && ((p = u.value) != null && p.contentEl) && // We're the topmost menu
      ((w = u.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, u.value.contentEl].includes(y) && // It isn't inside the menu body
      !u.value.contentEl.contains(y) && ((E = ki(u.value.contentEl)[0]) == null || E.focus());
    }
    Q(i, (b) => {
      b ? (l == null || l.register(), Ne && document.addEventListener("focusin", d, {
        once: !0
      })) : (l == null || l.unregister(), Ne && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(b) {
      l == null || l.closeParents(b);
    }
    function v(b) {
      var g, y, p, w, E;
      if (!e.disabled)
        if (b.key === "Tab" || b.key === "Enter" && !e.closeOnContentClick) {
          if (b.key === "Enter" && (b.target instanceof HTMLTextAreaElement || b.target instanceof HTMLInputElement && b.target.closest("form"))) return;
          b.key === "Enter" && b.preventDefault(), Xr(ki((g = u.value) == null ? void 0 : g.contentEl, !1), b.shiftKey ? "prev" : "next", (k) => k.tabIndex >= 0) || (i.value = !1, (p = (y = u.value) == null ? void 0 : y.activatorEl) == null || p.focus());
        } else e.submenu && b.key === (r.value ? "ArrowRight" : "ArrowLeft") && (i.value = !1, (E = (w = u.value) == null ? void 0 : w.activatorEl) == null || E.focus());
    }
    function m(b) {
      var y;
      if (e.disabled) return;
      const g = (y = u.value) == null ? void 0 : y.contentEl;
      g && i.value ? b.key === "ArrowDown" ? (b.preventDefault(), b.stopImmediatePropagation(), an(g, "next")) : b.key === "ArrowUp" ? (b.preventDefault(), b.stopImmediatePropagation(), an(g, "prev")) : e.submenu && (b.key === (r.value ? "ArrowRight" : "ArrowLeft") ? i.value = !1 : b.key === (r.value ? "ArrowLeft" : "ArrowRight") && (b.preventDefault(), an(g, "first"))) : (e.submenu ? b.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(b.key)) && (i.value = !0, b.preventDefault(), setTimeout(() => setTimeout(() => m(b))));
    }
    const h = x(() => ee({
      "aria-haspopup": "menu",
      "aria-expanded": String(i.value),
      "aria-controls": s.value,
      onKeydown: m
    }, e.activatorProps));
    return re(() => {
      const b = Mn.filterProps(e);
      return O(Mn, ee({
        ref: u,
        id: s.value,
        class: ["v-menu", e.class],
        style: e.style
      }, b, {
        modelValue: i.value,
        "onUpdate:modelValue": (g) => i.value = g,
        absolute: !0,
        activatorProps: h.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, a), {
        activator: n.activator,
        default: function() {
          for (var g = arguments.length, y = new Array(g), p = 0; p < g; p++)
            y[p] = arguments[p];
          return O(vt, {
            root: "VMenu"
          }, {
            default: () => {
              var w;
              return [(w = n.default) == null ? void 0 : w.call(n, ...y)];
            }
          });
        }
      });
    }), _a({
      id: s,
      ΨopenChildren: c
    }, u);
  }
}), Rc = V({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...he(),
  ...qn({
    transition: {
      component: ao
    }
  })
}, "VCounter"), Dc = Z()({
  name: "VCounter",
  functional: !0,
  props: Rc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return re(() => O(ut, {
      transition: e.transition
    }, {
      default: () => [nt(P("div", {
        class: G(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: ie(e.style)
      }, [n.default ? n.default({
        counter: i.value,
        max: e.max,
        value: e.value
      }) : i.value]), [[vn, e.active]])]
    })), {};
  }
}), Vc = V({
  floating: Boolean,
  ...he()
}, "VFieldLabel"), wn = Z()({
  name: "VFieldLabel",
  props: Vc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return re(() => O(ku, {
      class: G(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: ie(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), Mc = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], Wo = V({
  appendInnerIcon: Ce,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: Ce,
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
  prependInnerIcon: Ce,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => Mc.includes(e)
  },
  "onClick:clear": ze(),
  "onClick:appendInner": ze(),
  "onClick:prependInner": ze(),
  ...he(),
  ...vo(),
  ...mt(),
  ...Re()
}, "VField"), sr = Z()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...Po(),
    ...Wo()
  },
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: i,
      slots: a
    } = t;
    const {
      themeClasses: r
    } = Fe(e), {
      loaderClasses: o
    } = ho(e), {
      focusClasses: s,
      isFocused: u,
      focus: l,
      blur: c
    } = To(e), {
      InputIcon: d
    } = Ao(e), {
      roundedClasses: f
    } = pt(e), {
      rtlClasses: v
    } = zt(), m = R(() => e.dirty || e.active), h = R(() => !!(e.label || a.label)), b = R(() => !e.singleLine && h.value), g = jt(), y = x(() => e.id || `input-${g}`), p = R(() => `${y.value}-messages`), w = $(), E = $(), S = $(), k = x(() => ["plain", "underlined"].includes(e.variant)), A = x(() => e.error || e.disabled ? void 0 : m.value && u.value ? e.color : e.baseColor), L = x(() => {
      if (!(!e.iconColor || e.glow && !u.value))
        return e.iconColor === !0 ? A.value : e.iconColor;
    }), {
      backgroundColorClasses: U,
      backgroundColorStyles: D
    } = ht(() => e.bgColor), {
      textColorClasses: _,
      textColorStyles: C
    } = Et(A);
    Q(m, (N) => {
      if (b.value) {
        const z = w.value.$el, te = E.value.$el;
        requestAnimationFrame(() => {
          const ue = sa(z), W = te.getBoundingClientRect(), ge = W.x - ue.x, Oe = W.y - ue.y - (ue.height / 2 - W.height / 2), ce = W.width / 0.75, q = Math.abs(ce - ue.width) > 1 ? {
            maxWidth: Y(ce)
          } : void 0, ve = getComputedStyle(z), De = getComputedStyle(te), X = parseFloat(ve.transitionDuration) * 1e3 || 150, ye = parseFloat(De.getPropertyValue("--v-field-label-scale")), Ee = De.getPropertyValue("color");
          z.style.visibility = "visible", te.style.visibility = "hidden", Mt(z, {
            transform: `translate(${ge}px, ${Oe}px) scale(${ye})`,
            color: Ee,
            ...q
          }, {
            duration: X,
            easing: In,
            direction: N ? "normal" : "reverse"
          }).finished.then(() => {
            z.style.removeProperty("visibility"), te.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const T = x(() => ({
      isActive: m,
      isFocused: u,
      controlRef: S,
      blur: c,
      focus: l
    }));
    function I(N) {
      N.target !== document.activeElement && N.preventDefault();
    }
    return re(() => {
      var ge, Oe, ce;
      const N = e.variant === "outlined", z = !!(a["prepend-inner"] || e.prependInnerIcon), te = !!(e.clearable || a.clear) && !e.disabled, ue = !!(a["append-inner"] || e.appendInnerIcon || te), W = () => a.label ? a.label({
        ...T.value,
        label: e.label,
        props: {
          for: y.value
        }
      }) : e.label;
      return P("div", ee({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": ue,
          "v-field--center-affix": e.centerAffix ?? !k.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": z,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !W(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, U.value, s.value, o.value, f.value, v.value, e.class],
        style: [D.value, e.style],
        onClick: I
      }, n), [P("div", {
        class: "v-field__overlay"
      }, null), O(fu, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: a.loader
      }), z && P("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && O(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: L.value
      }, null), (ge = a["prepend-inner"]) == null ? void 0 : ge.call(a, T.value)]), P("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && b.value && O(wn, {
        key: "floating-label",
        ref: E,
        class: G([_.value]),
        floating: !0,
        for: y.value,
        style: ie(C.value)
      }, {
        default: () => [W()]
      }), h.value && O(wn, {
        key: "label",
        ref: w,
        for: y.value
      }, {
        default: () => [W()]
      }), ((Oe = a.default) == null ? void 0 : Oe.call(a, {
        ...T.value,
        props: {
          id: y.value,
          class: "v-field__input",
          "aria-describedby": p.value
        },
        focus: l,
        blur: c
      })) ?? P("div", {
        id: y.value,
        class: "v-field__input",
        "aria-describedby": p.value
      }, null)]), te && O(Hl, {
        key: "clear"
      }, {
        default: () => [nt(P("div", {
          class: "v-field__clearable",
          onMousedown: (q) => {
            q.preventDefault(), q.stopPropagation();
          }
        }, [O(vt, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [a.clear ? a.clear({
            ...T.value,
            props: {
              onFocus: l,
              onBlur: c,
              onClick: e["onClick:clear"],
              tabindex: -1
            }
          }) : O(d, {
            name: "clear",
            onFocus: l,
            onBlur: c,
            tabindex: -1
          }, null)]
        })]), [[vn, e.dirty]])]
      }), ue && P("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(ce = a["append-inner"]) == null ? void 0 : ce.call(a, T.value), e.appendInnerIcon && O(d, {
        key: "append-icon",
        name: "appendInner",
        color: L.value
      }, null)]), P("div", {
        class: G(["v-field__outline", _.value]),
        style: ie(C.value)
      }, [N && P(we, null, [P("div", {
        class: "v-field__outline__start"
      }, null), b.value && P("div", {
        class: "v-field__outline__notch"
      }, [O(wn, {
        ref: E,
        floating: !0,
        for: y.value
      }, {
        default: () => [W()]
      })]), P("div", {
        class: "v-field__outline__end"
      }, null)]), k.value && b.value && O(wn, {
        ref: E,
        floating: !0,
        for: y.value
      }, {
        default: () => [W()]
      })])]);
    }), {
      controlRef: S,
      fieldIconColor: L
    };
  }
}), Hc = ["color", "file", "time", "date", "datetime-local", "week", "month"], Fc = V({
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
  ...Oo(),
  ...Wo()
}, "VTextField"), qo = Z()({
  name: "VTextField",
  directives: {
    vIntersect: Nn
  },
  inheritAttrs: !1,
  props: Fc(),
  emits: {
    "click:control": (e) => !0,
    "mousedown:control": (e) => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: i,
      slots: a
    } = t;
    const r = Pe(e, "modelValue"), {
      isFocused: o,
      focus: s,
      blur: u
    } = To(e), l = x(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = x(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = x(() => ["plain", "underlined"].includes(e.variant));
    function f(S, k) {
      var A, L;
      !e.autofocus || !S || (L = (A = k[0].target) == null ? void 0 : A.focus) == null || L.call(A);
    }
    const v = $(), m = $(), h = $(), b = x(() => Hc.includes(e.type) || e.persistentPlaceholder || o.value || e.active);
    function g() {
      o.value || s(), je(() => {
        var S;
        h.value !== document.activeElement && ((S = h.value) == null || S.focus());
      });
    }
    function y(S) {
      i("mousedown:control", S), S.target !== h.value && (g(), S.preventDefault());
    }
    function p(S) {
      i("click:control", S);
    }
    function w(S, k) {
      S.stopPropagation(), g(), je(() => {
        r.value = null, k(), qr(e["onClick:clear"], S);
      });
    }
    function E(S) {
      var A;
      const k = S.target;
      if (r.value = k.value, (A = e.modelModifiers) != null && A.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const L = [k.selectionStart, k.selectionEnd];
        je(() => {
          k.selectionStart = L[0], k.selectionEnd = L[1];
        });
      }
    }
    return re(() => {
      const S = !!(a.counter || e.counter !== !1 && e.counter != null), k = !!(S || a.details), [A, L] = Qs(n), {
        modelValue: U,
        ...D
      } = Qa.filterProps(e), _ = sr.filterProps(e);
      return O(Qa, ee({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (C) => r.value = C,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, A, D, {
        centerAffix: !d.value,
        focused: o.value
      }), {
        ...a,
        default: (C) => {
          let {
            id: T,
            isDisabled: I,
            isDirty: N,
            isReadonly: z,
            isValid: te,
            reset: ue
          } = C;
          return O(sr, ee({
            ref: m,
            onMousedown: y,
            onClick: p,
            "onClick:clear": (W) => w(W, ue),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, _, {
            id: T.value,
            active: b.value || N.value,
            dirty: N.value || e.dirty,
            disabled: I.value,
            focused: o.value,
            error: te.value === !1
          }), {
            ...a,
            default: (W) => {
              let {
                props: {
                  class: ge,
                  ...Oe
                }
              } = W;
              const ce = nt(P("input", ee({
                ref: h,
                value: r.value,
                onInput: E,
                autofocus: e.autofocus,
                readonly: z.value,
                disabled: I.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: g,
                onBlur: u
              }, Oe, L), null), [[Nn, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return P(we, null, [e.prefix && P("span", {
                class: "v-text-field__prefix"
              }, [P("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), a.default ? P("div", {
                class: G(ge),
                "data-no-activator": ""
              }, [a.default(), ce]) : js(ce, {
                class: ge
              }), e.suffix && P("span", {
                class: "v-text-field__suffix"
              }, [P("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: k ? (C) => {
          var T;
          return P(we, null, [(T = a.details) == null ? void 0 : T.call(a, C), S && P(we, null, [P("span", null, null), O(Dc, {
            active: e.persistentCounter || o.value,
            value: l.value,
            max: c.value,
            disabled: e.disabled
          }, a.counter)])]);
        } : void 0
      });
    }), _a({}, v, m, h);
  }
}), $c = V({
  color: String,
  ...Wt(),
  ...he(),
  ...At(),
  ...Xt(),
  ...ga(),
  ...go(),
  ...mt(),
  ...qe(),
  ...Re()
}, "VSheet"), Uc = Z()({
  name: "VSheet",
  props: $c(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Fe(e), {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = ht(() => e.color), {
      borderClasses: o
    } = qt(e), {
      dimensionStyles: s
    } = Pt(e), {
      elevationClasses: u
    } = Yt(e), {
      locationStyles: l
    } = ma(e), {
      positionClasses: c
    } = mo(e), {
      roundedClasses: d
    } = pt(e);
    return re(() => O(e.tag, {
      class: G(["v-sheet", i.value, a.value, o.value, u.value, c.value, d.value, e.class]),
      style: ie([r.value, s.value, l.value, e.style])
    }, n)), {};
  }
}), Gc = Symbol.for("vuetify:date-options");
function jc(e, t, n) {
  const i = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), a = [t];
  for (let r = 1; r < i; r++) {
    const o = e.addDays(t, r);
    a.push(o);
  }
  return n && a.push(e.endOfDay(n)), a;
}
function zc(e, t) {
  const n = It(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return Q(t.current, (i) => {
    n.locale = e.locale[i] ?? i ?? n.locale;
  }), n;
}
function Kn() {
  const e = pe(Gc);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = da();
  return zc(e, t);
}
const Wc = Qr("v-spacer", "div", "VSpacer"), qc = V({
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
function Xc(e) {
  const t = Kn(), n = Pe(e, "modelValue", [], (v) => ft(v).map((m) => t.date(m))), i = x(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), a = Pe(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(i.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), r = Pe(e, "month", void 0, (v) => {
    const m = v != null ? Number(v) : t.getMonth(i.value), h = t.setYear(t.startOfMonth(t.date()), t.getYear(a.value));
    return t.setMonth(h, m);
  }, (v) => t.getMonth(v)), o = x(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((m) => (m + v) % 7);
  }), s = x(() => {
    const v = t.getWeekArray(r.value, e.firstDayOfWeek), m = v.flat(), h = 6 * 7;
    if (e.weeksInMonth === "static" && m.length < h) {
      const b = m[m.length - 1];
      let g = [];
      for (let y = 1; y <= h - m.length; y++)
        g.push(t.addDays(b, y)), y % 7 === 0 && (v.push(g), g = []);
    }
    return v;
  });
  function u(v, m) {
    return v.filter((h) => o.value.includes(t.toJsDate(h).getDay())).map((h, b) => {
      const g = t.toISO(h), y = !t.isSameMonth(h, r.value), p = t.isSameDay(h, t.startOfMonth(r.value)), w = t.isSameDay(h, t.endOfMonth(r.value)), E = t.isSameDay(h, r.value);
      return {
        date: h,
        formatted: t.format(h, "keyboardDate"),
        isAdjacent: y,
        isDisabled: f(h),
        isEnd: w,
        isHidden: y && !e.showAdjacentMonths,
        isSame: E,
        isSelected: n.value.some((S) => t.isSameDay(h, S)),
        isStart: p,
        isToday: t.isSameDay(h, m),
        isWeekEnd: b % 7 === 6,
        isWeekStart: b % 7 === 0,
        isoDate: g,
        localized: t.format(h, "dayOfMonth"),
        month: t.getMonth(h),
        year: t.getYear(h)
      };
    });
  }
  const l = x(() => {
    const v = t.startOfWeek(i.value, e.firstDayOfWeek), m = [];
    for (let b = 0; b <= 6; b++)
      m.push(t.addDays(v, b));
    const h = t.date();
    return u(m, h);
  }), c = x(() => {
    const v = s.value.flat(), m = t.date();
    return u(v, m);
  }), d = x(() => s.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
  function f(v) {
    if (e.disabled) return !0;
    const m = t.date(v);
    return e.min && t.isAfter(t.date(e.min), m) || e.max && t.isAfter(m, t.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((h) => t.isSameDay(t.date(h), m)) : typeof e.allowedDates == "function" ? !e.allowedDates(m) : !e.weekdays.includes(t.toJsDate(m).getDay());
  }
  return {
    displayValue: i,
    daysInMonth: c,
    daysInWeek: l,
    genDays: u,
    model: n,
    weeksInMonth: s,
    weekDays: o,
    weekNumbers: d
  };
}
const Yc = V({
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
  ...hn(qc(), ["displayValue"])
}, "VDatePickerMonth"), Zc = Z()({
  name: "VDatePickerMonth",
  props: Yc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:month": (e) => !0,
    "update:year": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = $(), {
      daysInMonth: r,
      model: o,
      weekNumbers: s
    } = Xc(e), u = Kn(), l = oe(), c = oe(), d = oe(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && o.value.length > 0 && (l.value = o.value[0], o.value.length > 1 && (c.value = o.value[o.value.length - 1]));
    const v = x(() => {
      const g = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return o.value.length >= g;
    });
    Q(r, (g, y) => {
      y && (d.value = u.isBefore(g[0].date, y[0].date));
    });
    function m(g) {
      const y = u.startOfDay(g);
      if (o.value.length === 0 ? l.value = void 0 : o.value.length === 1 && (l.value = o.value[0], c.value = void 0), !l.value)
        l.value = y, o.value = [l.value];
      else if (c.value)
        l.value = g, c.value = void 0, o.value = [l.value];
      else {
        if (u.isSameDay(y, l.value)) {
          l.value = void 0, o.value = [];
          return;
        } else u.isBefore(y, l.value) ? (c.value = u.endOfDay(l.value), l.value = y) : c.value = u.endOfDay(y);
        o.value = jc(u, l.value, c.value);
      }
    }
    function h(g) {
      const y = o.value.findIndex((p) => u.isSameDay(p, g));
      if (y === -1)
        o.value = [...o.value, g];
      else {
        const p = [...o.value];
        p.splice(y, 1), o.value = p;
      }
    }
    function b(g) {
      e.multiple === "range" ? m(g) : e.multiple ? h(g) : o.value = [g];
    }
    re(() => P("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && P("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && P("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [dt(" ")]), s.value.map((g) => P("div", {
      class: G(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [g]))]), O(ut, {
      name: f.value
    }, {
      default: () => {
        var g;
        return [P("div", {
          ref: a,
          key: (g = r.value[0].date) == null ? void 0 : g.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && u.getWeekdays(e.firstDayOfWeek).map((y) => P("div", {
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [y])), r.value.map((y, p) => {
          var E;
          const w = {
            props: {
              class: "v-date-picker-month__day-btn",
              color: y.isSelected || y.isToday ? e.color : void 0,
              disabled: y.isDisabled,
              icon: !0,
              ripple: !1,
              text: y.localized,
              variant: y.isSelected ? "flat" : y.isToday ? "outlined" : "text",
              onClick: () => b(y.date)
            },
            item: y,
            i: p
          };
          return v.value && !y.isSelected && (y.isDisabled = !0), P("div", {
            class: G(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": y.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": y.isHidden,
              "v-date-picker-month__day--selected": y.isSelected,
              "v-date-picker-month__day--week-end": y.isWeekEnd,
              "v-date-picker-month__day--week-start": y.isWeekStart
            }]),
            "data-v-date": y.isDisabled ? void 0 : y.isoDate
          }, [(e.showAdjacentMonths || !y.isAdjacent) && (((E = i.day) == null ? void 0 : E.call(i, w)) ?? O(wt, w.props, null))]);
        })])];
      }
    })]));
  }
}), Kc = V({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), Jc = Z()({
  name: "VDatePickerMonths",
  props: Kc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = Kn(), r = Pe(e, "modelValue"), o = x(() => {
      let u = a.startOfYear(a.date());
      return e.year && (u = a.setYear(u, e.year)), $r(12).map((l) => {
        const c = a.format(u, "monthShort"), d = !!(!s(l) || e.min && a.isAfter(a.startOfMonth(a.date(e.min)), u) || e.max && a.isAfter(u, a.startOfMonth(a.date(e.max))));
        return u = a.getNextMonth(u), {
          isDisabled: d,
          text: c,
          value: l
        };
      });
    });
    xt(() => {
      r.value = r.value ?? a.getMonth(a.date());
    });
    function s(u) {
      return Array.isArray(e.allowedMonths) && e.allowedMonths.length ? e.allowedMonths.includes(u) : typeof e.allowedMonths == "function" ? e.allowedMonths(u) : !0;
    }
    return re(() => P("div", {
      class: "v-date-picker-months",
      style: {
        height: Y(e.height)
      }
    }, [P("div", {
      class: "v-date-picker-months__content"
    }, [o.value.map((u, l) => {
      var f;
      const c = {
        active: r.value === l,
        color: r.value === l ? e.color : void 0,
        disabled: u.isDisabled,
        rounded: !0,
        text: u.text,
        variant: r.value === u.value ? "flat" : "text",
        onClick: () => d(l)
      };
      function d(v) {
        if (r.value === v) {
          n("update:modelValue", r.value);
          return;
        }
        r.value = v;
      }
      return ((f = i.month) == null ? void 0 : f.call(i, {
        month: u,
        i: l,
        props: c
      })) ?? O(wt, ee({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), Qc = V({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), ed = Z()({
  name: "VDatePickerYears",
  props: Qc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = Kn(), r = Pe(e, "modelValue"), o = x(() => {
      const l = a.getYear(a.date());
      let c = l - 100, d = l + 52;
      e.min && (c = a.getYear(a.date(e.min))), e.max && (d = a.getYear(a.date(e.max)));
      let f = a.startOfYear(a.date());
      return f = a.setYear(f, c), $r(d - c + 1, c).map((v) => {
        const m = a.format(f, "year");
        return f = a.setYear(f, a.getYear(f) + 1), {
          text: m,
          value: v,
          isDisabled: !u(v)
        };
      });
    });
    xt(() => {
      r.value = r.value ?? a.getYear(a.date());
    });
    const s = On();
    kt(async () => {
      var l;
      await je(), (l = s.el) == null || l.scrollIntoView({
        block: "center"
      });
    });
    function u(l) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(l) : typeof e.allowedYears == "function" ? e.allowedYears(l) : !0;
    }
    return re(() => P("div", {
      class: "v-date-picker-years",
      style: {
        height: Y(e.height)
      }
    }, [P("div", {
      class: "v-date-picker-years__content"
    }, [o.value.map((l, c) => {
      var f;
      const d = {
        ref: r.value === l.value ? s : void 0,
        active: r.value === l.value,
        color: r.value === l.value ? e.color : void 0,
        rounded: !0,
        text: l.text,
        disabled: l.isDisabled,
        variant: r.value === l.value ? "flat" : "text",
        onClick: () => {
          if (r.value === l.value) {
            n("update:modelValue", r.value);
            return;
          }
          r.value = l.value;
        }
      };
      return ((f = i.year) == null ? void 0 : f.call(i, {
        year: l,
        i: c,
        props: d
      })) ?? O(wt, ee({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), td = {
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
function nd(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return P("div", {
    class: G(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function lr(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => Jn(t));
}
function Jn(e) {
  let t = [];
  if (!e) return t;
  const n = td[e];
  if (e !== n) {
    if (e.includes(",")) return ur(e);
    if (e.includes("@")) return lr(e);
    n.includes(",") ? t = ur(n) : n.includes("@") ? t = lr(n) : n && t.push(Jn(n));
  }
  return [nd(e, t)];
}
function ur(e) {
  return e.replace(/\s/g, "").split(",").map(Jn);
}
const id = V({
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
  ...At(),
  ...Xt(),
  ...Re()
}, "VSkeletonLoader"), ad = Z()({
  name: "VSkeletonLoader",
  props: id(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = ht(() => e.color), {
      dimensionStyles: r
    } = Pt(e), {
      elevationClasses: o
    } = Yt(e), {
      themeClasses: s
    } = Fe(e), {
      t: u
    } = da(), l = x(() => Jn(ft(e.type).join(",")));
    return re(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: u(e.loadingText),
        role: "alert"
      };
      return P("div", ee({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, s.value, i.value, o.value],
        style: [a.value, c ? r.value : {}]
      }, d), [c ? l.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), rd = V({
  id: String,
  interactive: Boolean,
  text: String,
  ...hn(wa({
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
}, "VTooltip"), od = Z()({
  name: "VTooltip",
  props: rd(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Pe(e, "modelValue"), {
      scopeId: a
    } = ba(), r = jt(), o = R(() => e.id || `v-tooltip-${r}`), s = $(), u = x(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), l = x(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : i.value ? "scale-transition" : "fade-transition"), d = x(() => ee({
      "aria-describedby": o.value
    }, e.activatorProps));
    return re(() => {
      const f = Mn.filterProps(e);
      return O(Mn, ee({
        ref: s,
        class: ["v-tooltip", {
          "v-tooltip--interactive": e.interactive
        }, e.class],
        style: e.style,
        id: o.value
      }, f, {
        modelValue: i.value,
        "onUpdate:modelValue": (v) => i.value = v,
        transition: c.value,
        absolute: !0,
        location: u.value,
        origin: l.value,
        persistent: !0,
        role: "tooltip",
        activatorProps: d.value,
        _disableGlobalStack: !0
      }, a), {
        activator: n.activator,
        default: function() {
          var b;
          for (var v = arguments.length, m = new Array(v), h = 0; h < v; h++)
            m[h] = arguments[h];
          return ((b = n.default) == null ? void 0 : b.call(n, ...m)) ?? e.text;
        }
      });
    }), _a({}, s);
  }
}), sd = { class: "d-flex" }, ld = { class: "gs-alert-bar__content" }, ud = { class: "gs-alert-bar__icon" }, cd = { class: "d-flex flex-column" }, dd = ["innerHTML"], fd = ["innerHTML"], vd = /* @__PURE__ */ Se({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = x(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, a) => (H(), J("div", {
      class: G(n.value),
      role: "alert"
    }, [
      P("div", sd, [
        P("div", ld, [
          P("div", ud, [
            O(ke(Le), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          P("div", cd, [
            i.title ? (H(), J("span", {
              key: 0,
              class: "title",
              innerHTML: i.title
            }, null, 8, dd)) : Ie("", !0),
            P("span", {
              class: "message",
              innerHTML: i.message
            }, null, 8, fd)
          ])
        ])
      ])
    ], 2));
  }
}), Ue = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, a] of t)
    n[i] = a;
  return n;
}, hd = /* @__PURE__ */ Ue(vd, [["__scopeId", "data-v-5fb92636"]]), gd = {
  key: 1,
  class: "text"
}, md = /* @__PURE__ */ Se({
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
    const t = e, n = x(() => t.href ? "a" : t.tag || "button"), i = x(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), a = x(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), r = x(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (o, s) => nt((H(), _e(zn(n.value), {
      class: G(a.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: ie({ width: o.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: le(() => [
        t.icon && !t.loading ? (H(), _e(ke(Le), {
          key: 0,
          class: "icon"
        }, {
          default: le(() => [
            dt(fe(t.icon), 1)
          ]),
          _: 1
        })) : Ie("", !0),
        o.$slots.default ? (H(), J("span", gd, [
          Ge(o.$slots, "default", {}, void 0, !0)
        ])) : Ie("", !0),
        t.loading ? (H(), _e(ke(fo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Ie("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Dn, i.value]
    ]);
  }
}), pd = /* @__PURE__ */ Ue(md, [["__scopeId", "data-v-c9c252f8"]]), yd = { class: "gs-calendar__header" }, bd = { class: "gs-calendar__body" }, wd = 10, _d = 5, Sd = /* @__PURE__ */ Se({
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
    const n = e, i = t;
    function a(_, C) {
      if (!_) return;
      const T = typeof _ == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(_) : null, I = T ? new Date(+T[1], +T[2] - 1, +T[3]) : new Date(_);
      if (!Number.isNaN(I.getTime()))
        return C === "start" ? new Date(I.getFullYear(), I.getMonth(), I.getDate()) : new Date(I.getFullYear(), I.getMonth(), I.getDate(), 23, 59, 59, 999);
    }
    const r = x(() => a(n.min, "start")), o = x(() => a(n.max, "end")), s = x(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = x(() => {
      const [_] = s.value, C = s.value[s.value.length - 1];
      if (!n.range || s.value.length < 2) return s.value;
      const T = [];
      for (const I = new Date(_); I <= C; I.setDate(I.getDate() + 1))
        T.push(new Date(I.getFullYear(), I.getMonth(), I.getDate()));
      return T;
    });
    function l() {
      const _ = s.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && _ < r.value ? r.value : o.value && _ > o.value ? o.value : _;
    }
    const c = $(l().getMonth()), d = $(l().getFullYear()), f = $("days"), v = x(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), h = x(() => r.value ?? new Date(m - wd, 0, 1)), b = x(() => o.value ?? new Date(m + _d, 11, 31)), g = x(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), y = x(
      () => !o.value || new Date(d.value, c.value + 1, 1) <= o.value
    );
    function p(_, C) {
      if (!n.allowedDates) return !0;
      for (const T = new Date(_); T <= C; T.setDate(T.getDate() + 1))
        if (n.allowedDates(new Date(T))) return !0;
      return !1;
    }
    const w = (_) => p(new Date(d.value, _, 1), new Date(d.value, _ + 1, 0)), E = (_) => p(new Date(_, 0, 1), new Date(_, 11, 31));
    function S(_) {
      f.value = f.value === _ ? "days" : _;
    }
    function k(_) {
      const C = new Date(d.value, c.value + _, 1);
      c.value = C.getMonth(), d.value = C.getFullYear();
    }
    function A(_) {
      c.value = _, f.value = "days";
    }
    function L(_) {
      d.value = _, f.value = "days";
    }
    function U(_) {
      _.stopPropagation();
    }
    function D(_) {
      const C = [].concat(_).map((I) => new Date(I));
      if (!n.range) {
        C[0] && i("update:modelValue", C[0]);
        return;
      }
      const [T] = s.value;
      if (!C.length && s.value.length === 1 && T) {
        const I = new Date(T.getFullYear(), T.getMonth(), T.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [T, I]);
      } else i("update:modelValue", C);
    }
    return (_, C) => (H(), _e(Uc, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: zs(U, ["enter"])
    }, {
      default: le(() => [
        P("div", yd, [
          O(wt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: C[0] || (C[0] = (T) => S("months"))
          }, {
            default: le(() => [
              dt(fe(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          O(wt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: C[1] || (C[1] = (T) => S("years"))
          }, {
            default: le(() => [
              dt(fe(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          O(Wc),
          P("div", {
            class: G(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            O(wt, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !g.value,
              onClick: C[2] || (C[2] = (T) => k(-1))
            }, null, 8, ["disabled"]),
            O(wt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !y.value,
              onClick: C[3] || (C[3] = (T) => k(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        P("div", bd, [
          f.value === "months" ? (H(), _e(Jc, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: o.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": A
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (H(), _e(ed, {
            key: 1,
            "model-value": d.value,
            min: h.value,
            max: b.value,
            "allowed-years": E,
            color: "green",
            "onUpdate:modelValue": L
          }, null, 8, ["model-value", "min", "max"])) : (H(), _e(Zc, {
            key: 2,
            "model-value": u.value,
            month: c.value,
            year: d.value,
            min: r.value,
            max: o.value,
            multiple: _.range ? "range" : !1,
            "allowed-dates": _.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": D,
            "onUpdate:month": C[4] || (C[4] = (T) => c.value = T),
            "onUpdate:year": C[5] || (C[5] = (T) => d.value = T)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Xo = /* @__PURE__ */ Ue(Sd, [["__scopeId", "data-v-8259688d"]]), Ed = ["aria-busy"], Cd = { class: "gs-filter__title" }, xd = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], kd = { class: "gs-filter__title" }, cr = 48, Ad = /* @__PURE__ */ Se({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    date: { default: null },
    minDate: { default: void 0 },
    maxDate: { default: void 0 },
    allowedDates: { type: Function, default: void 0 },
    loading: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:date"],
  setup(e, { emit: t }) {
    const n = e, i = t;
    function a(p, w) {
      if (p.date) return c(p, w.currentTarget);
      p.value !== n.modelValue && i("update:modelValue", p.value);
    }
    const r = $(null), o = $(), s = $(null), u = x(() => n.categories.some((p) => p.date)), l = x({
      get: () => !!r.value,
      set: (p) => {
        p || (r.value = null);
      }
    });
    function c(p, w) {
      o.value = w, s.value = p.value === n.modelValue ? n.date : null, r.value = p;
    }
    Q(r, (p, w) => {
      var E, S;
      p || !w || (E = document.activeElement) != null && E.closest(".gs-filter__calendar") && ((S = o.value) == null || S.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const w = r.value;
      !w || !p || (s.value = p, !(w.date === "range" && (!Array.isArray(p) || p.length < 2)) && (i("update:date", p), w.value !== n.modelValue && i("update:modelValue", w.value), r.value = null));
    }
    const f = x(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = $(null), m = $(!1), h = $(!1);
    function b() {
      const p = v.value;
      p && (m.value = p.scrollLeft > 1, h.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function g(p) {
      var A, L;
      const w = v.value, E = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !E) return;
      const S = E.offsetLeft, k = S + E.offsetWidth;
      S < w.scrollLeft ? (A = w.scrollTo) == null || A.call(w, { left: S - cr, behavior: p }) : k > w.scrollLeft + w.clientWidth && ((L = w.scrollTo) == null || L.call(w, { left: k + cr - w.clientWidth, behavior: p }));
    }
    let y;
    return kt(() => {
      g("auto"), b(), typeof ResizeObserver < "u" && v.value && (y = new ResizeObserver(b), y.observe(v.value));
    }), Je(() => y == null ? void 0 : y.disconnect()), Q(
      () => n.modelValue,
      () => g("smooth"),
      { flush: "post" }
    ), Q(() => n.categories, b, { flush: "post" }), Q(
      () => n.loading,
      () => {
        g("auto"), b();
      },
      { flush: "post" }
    ), (p, w) => (H(), J("div", {
      ref_key: "root",
      ref: v,
      class: G([
        "gs-filter",
        `gs-filter--${p.variant}`,
        { "gs-filter--fade-start": m.value, "gs-filter--fade-end": h.value }
      ]),
      role: "group",
      "aria-busy": p.loading || void 0,
      onScrollPassive: b
    }, [
      p.loading ? (H(!0), J(we, { key: 0 }, St(f.value, (E) => (H(), J("span", {
        key: E.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Ge(p.$slots, "icon", {
          category: E,
          active: !1
        }, void 0, !0),
        P("span", Cd, fe(E.title), 1)
      ]))), 128)) : (H(!0), J(we, { key: 1 }, St(p.categories, (E) => {
        var S;
        return H(), J("button", {
          key: E.value,
          type: "button",
          class: G([
            "gs-filter__option",
            { "gs-filter__option--active": E.value === p.modelValue }
          ]),
          style: ie(
            E.activeColor ? { "--gs-filter-active-bg": E.activeColor } : void 0
          ),
          disabled: E.disabled,
          "aria-pressed": E.value === p.modelValue,
          "aria-haspopup": E.date ? "dialog" : void 0,
          "aria-expanded": E.date ? ((S = r.value) == null ? void 0 : S.value) === E.value : void 0,
          onClick: (k) => a(E, k)
        }, [
          Ge(p.$slots, "icon", {
            category: E,
            active: E.value === p.modelValue
          }, () => [
            E.date ? (H(), _e(Le, {
              key: 0,
              icon: E.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Ie("", !0)
          ], !0),
          P("span", kd, fe(E.title), 1)
        ], 14, xd);
      }), 128)),
      u.value ? (H(), _e(Sa, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": w[0] || (w[0] = (E) => l.value = E),
        target: o.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: le(() => {
          var E;
          return [
            O(Xo, {
              "model-value": s.value,
              range: ((E = r.value) == null ? void 0 : E.date) === "range",
              min: p.minDate,
              max: p.maxDate,
              "allowed-dates": p.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : Ie("", !0)
    ], 42, Ed));
  }
}), Pd = /* @__PURE__ */ Ue(Ad, [["__scopeId", "data-v-cff3e71d"]]), Td = Se({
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
}), Od = { class: "gs-tabs" }, Bd = ["disabled", "onClick"];
function Id(e, t, n, i, a, r) {
  return H(), J("div", Od, [
    (H(!0), J(we, null, St(e.tabs, (o, s) => (H(), J("button", {
      key: s,
      class: G(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (u) => e.selectTab(o)
    }, fe(o.label), 11, Bd))), 128))
  ]);
}
const Ld = /* @__PURE__ */ Ue(Td, [["render", Id], ["__scopeId", "data-v-b020e60d"]]), Nd = ["src"], Rd = /* @__PURE__ */ Se({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = x(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), i = x(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), a = x(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-black)";
        case "grey":
          return "var(--grey-scale-200)";
        case "beige":
          return "var(--ui-beige)";
        case "emerald-green":
          return "var(--ui-emerald-green)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (r, o) => (H(), J("div", {
      style: ie({
        backgroundColor: `${a.value}`,
        gap: r.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      r.icon && r.icon.startsWith("mdi") ? (H(), _e(Le, {
        key: 0,
        icon: r.icon,
        size: "16px",
        style: ie({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : r.icon && !r.icon.startsWith("mdi") ? (H(), J("img", {
        key: 1,
        src: r.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Nd)) : Ie("", !0),
      P("span", {
        style: ie({ color: n.value, fontWeight: r.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, fe(r.label), 5)
    ], 4));
  }
}), Dd = /* @__PURE__ */ Ue(Rd, [["__scopeId", "data-v-6b4861a9"]]), Vd = /* @__PURE__ */ Se({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = x(() => {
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
    return (i, a) => (H(), J("hr", {
      style: ie({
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
}), Md = /* @__PURE__ */ Ue(Vd, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Vi = 9e15, Tt = 1e9, Mi = "0123456789abcdef", Hn = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", Fn = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Hi = {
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
  minE: -9e15,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Vi,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Yo, ct, j = !0, Qn = "[DecimalError] ", Ct = Qn + "Invalid argument: ", Zo = Qn + "Precision limit exceeded", Ko = Qn + "crypto unavailable", Jo = "[object Decimal]", Te = Math.floor, be = Math.pow, Hd = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Fd = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, $d = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Qo = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Ze = 1e7, F = 7, Ud = 9007199254740991, Gd = Hn.length - 1, Fi = Fn.length - 1, B = { toStringTag: Jo };
B.absoluteValue = B.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), M(e);
};
B.ceil = function() {
  return M(new this.constructor(this), this.e + 1, 2);
};
B.clampedTo = B.clamp = function(e, t) {
  var n, i = this, a = i.constructor;
  if (e = new a(e), t = new a(t), !e.s || !t.s) return new a(NaN);
  if (e.gt(t)) throw Error(Ct + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new a(i);
};
B.comparedTo = B.cmp = function(e) {
  var t, n, i, a, r = this, o = r.d, s = (e = new r.constructor(e)).d, u = r.s, l = e.s;
  if (!o || !s)
    return !u || !l ? NaN : u !== l ? u : o === s ? 0 : !o ^ u < 0 ? 1 : -1;
  if (!o[0] || !s[0]) return o[0] ? u : s[0] ? -l : 0;
  if (u !== l) return u;
  if (r.e !== e.e) return r.e > e.e ^ u < 0 ? 1 : -1;
  for (i = o.length, a = s.length, t = 0, n = i < a ? i : a; t < n; ++t)
    if (o[t] !== s[t]) return o[t] > s[t] ^ u < 0 ? 1 : -1;
  return i === a ? 0 : i > a ^ u < 0 ? 1 : -1;
};
B.cosine = B.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + F, i.rounding = 1, n = jd(i, as(i, n)), i.precision = e, i.rounding = t, M(ct == 2 || ct == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
B.cubeRoot = B.cbrt = function() {
  var e, t, n, i, a, r, o, s, u, l, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (j = !1, r = c.s * be(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Ae(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = be(n, 1 / 3), e = Te((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(r.toString()), o = (e = d.precision) + 3; ; )
    if (s = i, u = s.times(s).times(s), l = u.plus(c), i = se(l.plus(c).times(s), l.plus(u), o + 2, 1), Ae(s.d).slice(0, o) === (n = Ae(i.d)).slice(0, o))
      if (n = n.slice(o - 3, o + 1), n == "9999" || !a && n == "4999") {
        if (!a && (M(s, e + 1, 0), s.times(s).times(s).eq(c))) {
          i = s;
          break;
        }
        o += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (M(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return j = !0, M(i, e, d.rounding, t);
};
B.decimalPlaces = B.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - Te(this.e / F)) * F, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
B.dividedBy = B.div = function(e) {
  return se(this, new this.constructor(e));
};
B.dividedToIntegerBy = B.divToInt = function(e) {
  var t = this, n = t.constructor;
  return M(se(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
B.equals = B.eq = function(e) {
  return this.cmp(e) === 0;
};
B.floor = function() {
  return M(new this.constructor(this), this.e + 1, 3);
};
B.greaterThan = B.gt = function(e) {
  return this.cmp(e) > 0;
};
B.greaterThanOrEqualTo = B.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
B.hyperbolicCosine = B.cosh = function() {
  var e, t, n, i, a, r = this, o = r.constructor, s = new o(1);
  if (!r.isFinite()) return new o(r.s ? 1 / 0 : NaN);
  if (r.isZero()) return s;
  n = o.precision, i = o.rounding, o.precision = n + Math.max(r.e, r.sd()) + 4, o.rounding = 1, a = r.d.length, a < 32 ? (e = Math.ceil(a / 3), t = (1 / ti(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = $t(o, 1, r.times(t), new o(1), !0);
  for (var u, l = e, c = new o(8); l--; )
    u = r.times(r), r = s.minus(u.times(c.minus(u.times(c))));
  return M(r, o.precision = n, o.rounding = i, !0);
};
B.hyperbolicSine = B.sinh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  if (!a.isFinite() || a.isZero()) return new r(a);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(a.e, a.sd()) + 4, r.rounding = 1, i = a.d.length, i < 3)
    a = $t(r, 2, a, a, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, a = a.times(1 / ti(5, e)), a = $t(r, 2, a, a, !0);
    for (var o, s = new r(5), u = new r(16), l = new r(20); e--; )
      o = a.times(a), a = a.times(s.plus(o.times(u.times(o).plus(l))));
  }
  return r.precision = t, r.rounding = n, M(a, t, n, !0);
};
B.hyperbolicTangent = B.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, se(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
B.inverseCosine = B.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, a = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? et(t, i, a) : new t(0) : new t(NaN) : e.isZero() ? et(t, i + 4, a).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = a, e.times(2));
};
B.inverseHyperbolicCosine = B.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, j = !1, n = n.times(n).minus(1).sqrt().plus(n), j = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
B.inverseHyperbolicSine = B.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, j = !1, n = n.times(n).plus(1).sqrt().plus(n), j = !0, i.precision = e, i.rounding = t, n.ln());
};
B.inverseHyperbolicTangent = B.atanh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isFinite() ? a.e >= 0 ? new r(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (e = r.precision, t = r.rounding, i = a.sd(), Math.max(i, e) < 2 * -a.e - 1 ? M(new r(a), e, t, !0) : (r.precision = n = i - a.e, a = se(a.plus(1), new r(1).minus(a), n + e, 1), r.precision = e + 4, r.rounding = 1, a = a.ln(), r.precision = e, r.rounding = t, a.times(0.5))) : new r(NaN);
};
B.inverseSine = B.asin = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isZero() ? new r(a) : (t = a.abs().cmp(1), n = r.precision, i = r.rounding, t !== -1 ? t === 0 ? (e = et(r, n + 4, i).times(0.5), e.s = a.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, a = a.div(new r(1).minus(a.times(a)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = i, a.times(2)));
};
B.inverseTangent = B.atan = function() {
  var e, t, n, i, a, r, o, s, u, l = this, c = l.constructor, d = c.precision, f = c.rounding;
  if (l.isFinite()) {
    if (l.isZero())
      return new c(l);
    if (l.abs().eq(1) && d + 4 <= Fi)
      return o = et(c, d + 4, f).times(0.25), o.s = l.s, o;
  } else {
    if (!l.s) return new c(NaN);
    if (d + 4 <= Fi)
      return o = et(c, d + 4, f).times(0.5), o.s = l.s, o;
  }
  for (c.precision = s = d + 10, c.rounding = 1, n = Math.min(28, s / F + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
  for (j = !1, t = Math.ceil(s / F), i = 1, u = l.times(l), o = new c(l), a = l; e !== -1; )
    if (a = a.times(u), r = o.minus(a.div(i += 2)), a = a.times(u), o = r.plus(a.div(i += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === r.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), j = !0, M(o, c.precision = d, c.rounding = f, !0);
};
B.isFinite = function() {
  return !!this.d;
};
B.isInteger = B.isInt = function() {
  return !!this.d && Te(this.e / F) > this.d.length - 2;
};
B.isNaN = function() {
  return !this.s;
};
B.isNegative = B.isNeg = function() {
  return this.s < 0;
};
B.isPositive = B.isPos = function() {
  return this.s > 0;
};
B.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
B.lessThan = B.lt = function(e) {
  return this.cmp(e) < 0;
};
B.lessThanOrEqualTo = B.lte = function(e) {
  return this.cmp(e) < 1;
};
B.logarithm = B.log = function(e) {
  var t, n, i, a, r, o, s, u, l = this, c = l.constructor, d = c.precision, f = c.rounding, v = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = l.d, l.s < 0 || !n || !n[0] || l.eq(1))
    return new c(n && !n[0] ? -1 / 0 : l.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      r = !0;
    else {
      for (a = n[0]; a % 10 === 0; ) a /= 10;
      r = a !== 1;
    }
  if (j = !1, s = d + v, o = _t(l, s), i = t ? $n(c, s + 10) : _t(e, s), u = se(o, i, s, 1), cn(u.d, a = d, f))
    do
      if (s += 10, o = _t(l, s), i = t ? $n(c, s + 10) : _t(e, s), u = se(o, i, s, 1), !r) {
        +Ae(u.d).slice(a + 1, a + 15) + 1 == 1e14 && (u = M(u, d + 1, 0));
        break;
      }
    while (cn(u.d, a += 10, f));
  return j = !0, M(u, d, f);
};
B.minus = B.sub = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d, f, v = this, m = v.constructor;
  if (e = new m(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new m(NaN) : v.d ? e.s = -e.s : e = new m(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (l = v.d, f = e.d, s = m.precision, u = m.rounding, !l[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (l[0]) e = new m(v);
    else return new m(u === 3 ? -0 : 0);
    return j ? M(e, s, u) : e;
  }
  if (n = Te(e.e / F), c = Te(v.e / F), l = l.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = l, r = -r, o = f.length) : (t = f, n = c, o = l.length), i = Math.max(Math.ceil(s / F), o) + 2, r > i && (r = i, t.length = 1), t.reverse(), i = r; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = l.length, o = f.length, d = i < o, d && (o = i), i = 0; i < o; i++)
      if (l[i] != f[i]) {
        d = l[i] < f[i];
        break;
      }
    r = 0;
  }
  for (d && (t = l, l = f, f = t, e.s = -e.s), o = l.length, i = f.length - o; i > 0; --i) l[o++] = 0;
  for (i = f.length; i > r; ) {
    if (l[--i] < f[i]) {
      for (a = i; a && l[--a] === 0; ) l[a] = Ze - 1;
      --l[a], l[i] += Ze;
    }
    l[i] -= f[i];
  }
  for (; l[--o] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (e.d = l, e.e = ei(l, n), j ? M(e, s, u) : e) : new m(u === 3 ? -0 : 0);
};
B.modulo = B.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? M(new i(n), i.precision, i.rounding) : (j = !1, i.modulo == 9 ? (t = se(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = se(n, e, 0, i.modulo, 1), t = t.times(e), j = !0, n.minus(t));
};
B.naturalExponential = B.exp = function() {
  return $i(this);
};
B.naturalLogarithm = B.ln = function() {
  return _t(this);
};
B.negated = B.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, M(e);
};
B.plus = B.add = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (l = d.d, c = e.d, s = f.precision, u = f.rounding, !l[0] || !c[0])
    return c[0] || (e = new f(d)), j ? M(e, s, u) : e;
  if (r = Te(d.e / F), i = Te(e.e / F), l = l.slice(), a = r - i, a) {
    for (a < 0 ? (n = l, a = -a, o = c.length) : (n = c, i = r, o = l.length), r = Math.ceil(s / F), o = r > o ? r + 1 : o + 1, a > o && (a = o, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (o = l.length, a = c.length, o - a < 0 && (a = o, n = c, c = l, l = n), t = 0; a; )
    t = (l[--a] = l[a] + c[a] + t) / Ze | 0, l[a] %= Ze;
  for (t && (l.unshift(t), ++i), o = l.length; l[--o] == 0; ) l.pop();
  return e.d = l, e.e = ei(l, i), j ? M(e, s, u) : e;
};
B.precision = B.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ct + e);
  return n.d ? (t = es(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
B.round = function() {
  var e = this, t = e.constructor;
  return M(new t(e), e.e + 1, t.rounding);
};
B.sine = B.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + F, i.rounding = 1, n = Wd(i, as(i, n)), i.precision = e, i.rounding = t, M(ct > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.squareRoot = B.sqrt = function() {
  var e, t, n, i, a, r, o = this, s = o.d, u = o.e, l = o.s, c = o.constructor;
  if (l !== 1 || !s || !s[0])
    return new c(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
  for (j = !1, l = Math.sqrt(+o), l == 0 || l == 1 / 0 ? (t = Ae(s), (t.length + u) % 2 == 0 && (t += "0"), l = Math.sqrt(t), u = Te((u + 1) / 2) - (u < 0 || u % 2), l == 1 / 0 ? t = "5e" + u : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(l.toString()), n = (u = c.precision) + 3; ; )
    if (r = i, i = r.plus(se(o, r, n + 2, 1)).times(0.5), Ae(r.d).slice(0, n) === (t = Ae(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !a && t == "4999") {
        if (!a && (M(r, u + 1, 0), r.times(r).eq(o))) {
          i = r;
          break;
        }
        n += 4, a = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (M(i, u + 1, 1), e = !i.times(i).eq(o));
        break;
      }
  return j = !0, M(i, u, c.rounding, e);
};
B.tangent = B.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = se(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, M(ct == 2 || ct == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.times = B.mul = function(e) {
  var t, n, i, a, r, o, s, u, l, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = Te(c.e / F) + Te(e.e / F), u = f.length, l = v.length, u < l && (r = f, f = v, v = r, o = u, u = l, l = o), r = [], o = u + l, i = o; i--; ) r.push(0);
  for (i = l; --i >= 0; ) {
    for (t = 0, a = u + i; a > i; )
      s = r[a] + v[i] * f[a - i - 1] + t, r[a--] = s % Ze | 0, t = s / Ze | 0;
    r[a] = (r[a] + t) % Ze | 0;
  }
  for (; !r[--o]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = ei(r, n), j ? M(e, d.precision, d.rounding) : e;
};
B.toBinary = function(e, t) {
  return Ea(this, 2, e, t);
};
B.toDecimalPlaces = B.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (Me(e, 0, Tt), t === void 0 ? t = i.rounding : Me(t, 0, 8), M(n, e + n.e + 1, t));
};
B.toExponential = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = it(i, !0) : (Me(e, 0, Tt), t === void 0 ? t = a.rounding : Me(t, 0, 8), i = M(new a(i), e + 1, t), n = it(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toFixed = function(e, t) {
  var n, i, a = this, r = a.constructor;
  return e === void 0 ? n = it(a) : (Me(e, 0, Tt), t === void 0 ? t = r.rounding : Me(t, 0, 8), i = M(new r(a), e + a.e + 1, t), n = it(i, !1, e + i.e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
B.toFraction = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d, f, v = this, m = v.d, h = v.constructor;
  if (!m) return new h(v);
  if (l = n = new h(1), i = u = new h(0), t = new h(i), r = t.e = es(m) - v.e - 1, o = r % F, t.d[0] = be(10, o < 0 ? F + o : o), e == null)
    e = r > 0 ? t : l;
  else {
    if (s = new h(e), !s.isInt() || s.lt(l)) throw Error(Ct + s);
    e = s.gt(t) ? r > 0 ? t : l : s;
  }
  for (j = !1, s = new h(Ae(m)), c = h.precision, h.precision = r = m.length * F * 2; d = se(s, t, 0, 1, 1), a = n.plus(d.times(i)), a.cmp(e) != 1; )
    n = i, i = a, a = l, l = u.plus(d.times(a)), u = a, a = t, t = s.minus(d.times(a)), s = a;
  return a = se(e.minus(n), i, 0, 1, 1), u = u.plus(a.times(l)), n = n.plus(a.times(i)), u.s = l.s = v.s, f = se(l, i, r, 1).minus(v).abs().cmp(se(u, n, r, 1).minus(v).abs()) < 1 ? [l, i] : [u, n], h.precision = c, j = !0, f;
};
B.toHexadecimal = B.toHex = function(e, t) {
  return Ea(this, 16, e, t);
};
B.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : Me(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (j = !1, n = se(n, e, 0, t, 1).times(e), j = !0, M(n)) : (e.s = n.s, n = e), n;
};
B.toNumber = function() {
  return +this;
};
B.toOctal = function(e, t) {
  return Ea(this, 8, e, t);
};
B.toPower = B.pow = function(e) {
  var t, n, i, a, r, o, s = this, u = s.constructor, l = +(e = new u(e));
  if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new u(be(+s, l));
  if (s = new u(s), s.eq(1)) return s;
  if (i = u.precision, r = u.rounding, e.eq(1)) return M(s, i, r);
  if (t = Te(e.e / F), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Ud)
    return a = ts(u, s, n, i), e.s < 0 ? new u(1).div(a) : M(a, i, r);
  if (o = s.s, o < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1)
      return s.s = o, s;
  }
  return n = be(+s, l), t = n == 0 || !isFinite(n) ? Te(l * (Math.log("0." + Ae(s.d)) / Math.LN10 + s.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? o / 0 : 0) : (j = !1, u.rounding = s.s = 1, n = Math.min(12, (t + "").length), a = $i(e.times(_t(s, i + n)), i), a.d && (a = M(a, i + 5, 1), cn(a.d, i, r) && (t = i + 10, a = M($i(e.times(_t(s, t + n)), t), t + 5, 1), +Ae(a.d).slice(i + 1, i + 15) + 1 == 1e14 && (a = M(a, i + 1, 0)))), a.s = o, j = !0, u.rounding = r, M(a, i, r));
};
B.toPrecision = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = it(i, i.e <= a.toExpNeg || i.e >= a.toExpPos) : (Me(e, 1, Tt), t === void 0 ? t = a.rounding : Me(t, 0, 8), i = M(new a(i), e, t), n = it(i, e <= i.e || i.e <= a.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toSignificantDigits = B.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (Me(e, 1, Tt), t === void 0 ? t = i.rounding : Me(t, 0, 8)), M(new i(n), e, t);
};
B.toString = function() {
  var e = this, t = e.constructor, n = it(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
B.truncated = B.trunc = function() {
  return M(new this.constructor(this), this.e + 1, 1);
};
B.valueOf = B.toJSON = function() {
  var e = this, t = e.constructor, n = it(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Ae(e) {
  var t, n, i, a = e.length - 1, r = "", o = e[0];
  if (a > 0) {
    for (r += o, t = 1; t < a; t++)
      i = e[t] + "", n = F - i.length, n && (r += bt(n)), r += i;
    o = e[t], i = o + "", n = F - i.length, n && (r += bt(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return r + o;
}
function Me(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ct + e);
}
function cn(e, t, n, i) {
  var a, r, o, s;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += F, a = 0) : (a = Math.ceil((t + 1) / F), t %= F), r = be(10, F - t), s = e[a] % r | 0, i == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == r || n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 100 | 0) == be(10, t - 2) - 1 || (s == r / 2 || s == 0) && (e[a + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (i || n < 4) && s == 9999 || !i && n > 3 && s == 4999) : o = ((i || n < 4) && s + 1 == r || !i && n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 1e3 | 0) == be(10, t - 3) - 1, o;
}
function Cn(e, t, n) {
  for (var i, a = [0], r, o = 0, s = e.length; o < s; ) {
    for (r = a.length; r--; ) a[r] *= t;
    for (a[0] += Mi.indexOf(e.charAt(o++)), i = 0; i < a.length; i++)
      a[i] > n - 1 && (a[i + 1] === void 0 && (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
  }
  return a.reverse();
}
function jd(e, t) {
  var n, i, a;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), a = (1 / ti(4, n)).toString()) : (n = 16, a = "2.3283064365386962890625e-10"), e.precision += n, t = $t(e, 1, t.times(a), new e(1));
  for (var r = n; r--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var se = /* @__PURE__ */ function() {
  function e(i, a, r) {
    var o, s = 0, u = i.length;
    for (i = i.slice(); u--; )
      o = i[u] * a + s, i[u] = o % r | 0, s = o / r | 0;
    return s && i.unshift(s), i;
  }
  function t(i, a, r, o) {
    var s, u;
    if (r != o)
      u = r > o ? 1 : -1;
    else
      for (s = u = 0; s < r; s++)
        if (i[s] != a[s]) {
          u = i[s] > a[s] ? 1 : -1;
          break;
        }
    return u;
  }
  function n(i, a, r, o) {
    for (var s = 0; r--; )
      i[r] -= s, s = i[r] < a[r] ? 1 : 0, i[r] = s * o + i[r] - a[r];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, a, r, o, s, u) {
    var l, c, d, f, v, m, h, b, g, y, p, w, E, S, k, A, L, U, D, _, C = i.constructor, T = i.s == a.s ? 1 : -1, I = i.d, N = a.d;
    if (!I || !I[0] || !N || !N[0])
      return new C(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !a.s || (I ? N && I[0] == N[0] : !N) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          I && I[0] == 0 || !N ? T * 0 : T / 0
        )
      );
    for (u ? (v = 1, c = i.e - a.e) : (u = Ze, v = F, c = Te(i.e / v) - Te(a.e / v)), D = N.length, L = I.length, g = new C(T), y = g.d = [], d = 0; N[d] == (I[d] || 0); d++) ;
    if (N[d] > (I[d] || 0) && c--, r == null ? (S = r = C.precision, o = C.rounding) : s ? S = r + (i.e - a.e) + 1 : S = r, S < 0)
      y.push(1), m = !0;
    else {
      if (S = S / v + 2 | 0, d = 0, D == 1) {
        for (f = 0, N = N[0], S++; (d < L || f) && S--; d++)
          k = f * u + (I[d] || 0), y[d] = k / N | 0, f = k % N | 0;
        m = f || d < L;
      } else {
        for (f = u / (N[0] + 1) | 0, f > 1 && (N = e(N, f, u), I = e(I, f, u), D = N.length, L = I.length), A = D, p = I.slice(0, D), w = p.length; w < D; ) p[w++] = 0;
        _ = N.slice(), _.unshift(0), U = N[0], N[1] >= u / 2 && ++U;
        do
          f = 0, l = t(N, p, D, w), l < 0 ? (E = p[0], D != w && (E = E * u + (p[1] || 0)), f = E / U | 0, f > 1 ? (f >= u && (f = u - 1), h = e(N, f, u), b = h.length, w = p.length, l = t(h, p, b, w), l == 1 && (f--, n(h, D < b ? _ : N, b, u))) : (f == 0 && (l = f = 1), h = N.slice()), b = h.length, b < w && h.unshift(0), n(p, h, w, u), l == -1 && (w = p.length, l = t(N, p, D, w), l < 1 && (f++, n(p, D < w ? _ : N, w, u))), w = p.length) : l === 0 && (f++, p = [0]), y[d++] = f, l && p[0] ? p[w++] = I[A] || 0 : (p = [I[A]], w = 1);
        while ((A++ < L || p[0] !== void 0) && S--);
        m = p[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (v == 1)
      g.e = c, Yo = m;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      g.e = d + c * v - 1, M(g, s ? r + g.e + 1 : r, o, m);
    }
    return g;
  };
}();
function M(e, t, n, i) {
  var a, r, o, s, u, l, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
    if (r = t - a, r < 0)
      r += F, o = t, c = d[f = 0], u = c / be(10, a - o - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / F), s = d.length, f >= s)
      if (i) {
        for (; s++ <= f; ) d.push(0);
        c = u = 0, a = 1, r %= F, o = r - F + 1;
      } else
        break e;
    else {
      for (c = s = d[f], a = 1; s >= 10; s /= 10) a++;
      r %= F, o = r - F + a, u = o < 0 ? 0 : c / be(10, a - o - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % be(10, a - o - 1)), l = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? o > 0 ? c / be(10, a - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, l ? (t -= e.e + 1, d[0] = be(10, (F - t % F) % F), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = be(10, F - r), d[f] = o > 0 ? (c / be(10, a - o) % be(10, o) | 0) * s : 0), l)
      for (; ; )
        if (f == 0) {
          for (r = 1, o = d[0]; o >= 10; o /= 10) r++;
          for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
          r != s && (e.e++, d[0] == Ze && (d[0] = 1));
          break;
        } else {
          if (d[f] += s, d[f] != Ze) break;
          d[f--] = 0, s = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return j && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function it(e, t, n) {
  if (!e.isFinite()) return is(e);
  var i, a = e.e, r = Ae(e.d), o = r.length;
  return t ? (n && (i = n - o) > 0 ? r = r.charAt(0) + "." + r.slice(1) + bt(i) : o > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : a < 0 ? (r = "0." + bt(-a - 1) + r, n && (i = n - o) > 0 && (r += bt(i))) : a >= o ? (r += bt(a + 1 - o), n && (i = n - a - 1) > 0 && (r = r + "." + bt(i))) : ((i = a + 1) < o && (r = r.slice(0, i) + "." + r.slice(i)), n && (i = n - o) > 0 && (a + 1 === o && (r += "."), r += bt(i))), r;
}
function ei(e, t) {
  var n = e[0];
  for (t *= F; n >= 10; n /= 10) t++;
  return t;
}
function $n(e, t, n) {
  if (t > Gd)
    throw j = !0, n && (e.precision = n), Error(Zo);
  return M(new e(Hn), t, 1, !0);
}
function et(e, t, n) {
  if (t > Fi) throw Error(Zo);
  return M(new e(Fn), t, n, !0);
}
function es(e) {
  var t = e.length - 1, n = t * F + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function bt(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ts(e, t, n, i) {
  var a, r = new e(1), o = Math.ceil(i / F + 4);
  for (j = !1; ; ) {
    if (n % 2 && (r = r.times(t), fr(r.d, o) && (a = !0)), n = Te(n / 2), n === 0) {
      n = r.d.length - 1, a && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), fr(t.d, o);
  }
  return j = !0, r;
}
function dr(e) {
  return e.d[e.d.length - 1] & 1;
}
function ns(e, t, n) {
  for (var i, a, r = new e(t[0]), o = 0; ++o < t.length; ) {
    if (a = new e(t[o]), !a.s) {
      r = a;
      break;
    }
    i = r.cmp(a), (i === n || i === 0 && r.s === n) && (r = a);
  }
  return r;
}
function $i(e, t) {
  var n, i, a, r, o, s, u, l = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (j = !1, u = m) : u = t, s = new f(0.03125); e.e > -2; )
    e = e.times(s), d += 5;
  for (i = Math.log(be(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = r = o = new f(1), f.precision = u; ; ) {
    if (r = M(r.times(e), u, 1), n = n.times(++c), s = o.plus(se(r, n, u, 1)), Ae(s.d).slice(0, u) === Ae(o.d).slice(0, u)) {
      for (a = d; a--; ) o = M(o.times(o), u, 1);
      if (t == null)
        if (l < 3 && cn(o.d, u - i, v, l))
          f.precision = u += 10, n = r = s = new f(1), c = 0, l++;
        else
          return M(o, f.precision = m, v, j = !0);
      else
        return f.precision = m, o;
    }
    o = s;
  }
}
function _t(e, t) {
  var n, i, a, r, o, s, u, l, c, d, f, v = 1, m = 10, h = e, b = h.d, g = h.constructor, y = g.rounding, p = g.precision;
  if (h.s < 0 || !b || !b[0] || !h.e && b[0] == 1 && b.length == 1)
    return new g(b && !b[0] ? -1 / 0 : h.s != 1 ? NaN : b ? 0 : h);
  if (t == null ? (j = !1, c = p) : c = t, g.precision = c += m, n = Ae(b), i = n.charAt(0), Math.abs(r = h.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      h = h.times(e), n = Ae(h.d), i = n.charAt(0), v++;
    r = h.e, i > 1 ? (h = new g("0." + n), r++) : h = new g(i + "." + n.slice(1));
  } else
    return l = $n(g, c + 2, p).times(r + ""), h = _t(new g(i + "." + n.slice(1)), c - m).plus(l), g.precision = p, t == null ? M(h, p, y, j = !0) : h;
  for (d = h, u = o = h = se(h.minus(1), h.plus(1), c, 1), f = M(h.times(h), c, 1), a = 3; ; ) {
    if (o = M(o.times(f), c, 1), l = u.plus(se(o, new g(a), c, 1)), Ae(l.d).slice(0, c) === Ae(u.d).slice(0, c))
      if (u = u.times(2), r !== 0 && (u = u.plus($n(g, c + 2, p).times(r + ""))), u = se(u, new g(v), c, 1), t == null)
        if (cn(u.d, c - m, y, s))
          g.precision = c += m, l = o = h = se(d.minus(1), d.plus(1), c, 1), f = M(h.times(h), c, 1), a = s = 1;
        else
          return M(u, g.precision = p, y, j = !0);
      else
        return g.precision = p, u;
    u = l, a += 2;
  }
}
function is(e) {
  return String(e.s * e.s / 0);
}
function xn(e, t) {
  var n, i, a;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (a = t.length; t.charCodeAt(a - 1) === 48; --a) ;
  if (t = t.slice(i, a), t) {
    if (a -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % F, n < 0 && (i += F), i < a) {
      for (i && e.d.push(+t.slice(0, i)), a -= F; i < a; ) e.d.push(+t.slice(i, i += F));
      t = t.slice(i), i = F - t.length;
    } else
      i -= a;
    for (; i--; ) t += "0";
    e.d.push(+t), j && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function zd(e, t) {
  var n, i, a, r, o, s, u, l, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Qo.test(t)) return xn(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Fd.test(t))
    n = 16, t = t.toLowerCase();
  else if (Hd.test(t))
    n = 2;
  else if ($d.test(t))
    n = 8;
  else
    throw Error(Ct + t);
  for (r = t.search(/p/i), r > 0 ? (u = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), o = r >= 0, i = e.constructor, o && (t = t.replace(".", ""), s = t.length, r = s - r, a = ts(i, new i(n), r, r * 2)), l = Cn(t, n, Ze), c = l.length - 1, r = c; l[r] === 0; --r) l.pop();
  return r < 0 ? new i(e.s * 0) : (e.e = ei(l, c), e.d = l, j = !1, o && (e = se(e, a, s * 4)), u && (e = e.times(Math.abs(u) < 54 ? be(2, u) : pn.pow(2, u))), j = !0, e);
}
function Wd(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : $t(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / ti(5, n)), t = $t(e, 2, t, t);
  for (var a, r = new e(5), o = new e(16), s = new e(20); n--; )
    a = t.times(t), t = t.times(r.plus(a.times(o.times(a).minus(s))));
  return t;
}
function $t(e, t, n, i, a) {
  var r, o, s, u, l = e.precision, c = Math.ceil(l / F);
  for (j = !1, u = n.times(n), s = new e(i); ; ) {
    if (o = se(s.times(u), new e(t++ * t++), l, 1), s = a ? i.plus(o) : i.minus(o), i = se(o.times(u), new e(t++ * t++), l, 1), o = s.plus(i), o.d[c] !== void 0) {
      for (r = c; o.d[r] === s.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = s, s = i, i = o, o = r;
  }
  return j = !0, o.d.length = c + 1, o;
}
function ti(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function as(e, t) {
  var n, i = t.s < 0, a = et(e, e.precision, 1), r = a.times(0.5);
  if (t = t.abs(), t.lte(r))
    return ct = i ? 4 : 1, t;
  if (n = t.divToInt(a), n.isZero())
    ct = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(a)), t.lte(r))
      return ct = dr(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    ct = dr(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(a).abs();
}
function Ea(e, t, n, i) {
  var a, r, o, s, u, l, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Me(n, 1, Tt), i === void 0 ? i = v.rounding : Me(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = is(e);
  else {
    for (c = it(e), o = c.indexOf("."), m ? (a = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : a = t, o >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - o, f.d = Cn(it(f), 10, a), f.e = f.d.length), d = Cn(c, 10, a), r = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (o < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = se(e, f, n, i, 0, a), d = e.d, r = e.e, l = Yo), o = d[n], s = a / 2, l = l || d[n + 1] !== void 0, l = i < 4 ? (o !== void 0 || l) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : o > s || o === s && (i === 4 || l || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, l)
        for (; ++d[--n] > a - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (o = 0, c = ""; o < u; o++) c += Mi.charAt(d[o]);
      if (m) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --u; u % o; u++) c += "0";
            for (d = Cn(c, a, t), u = d.length; !d[u - 1]; --u) ;
            for (o = 1, c = "1."; o < u; o++) c += Mi.charAt(d[o]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (r < 0 ? "p" : "p+") + r;
      } else if (r < 0) {
        for (; ++r; ) c = "0" + c;
        c = "0." + c;
      } else if (++r > u) for (r -= u; r--; ) c += "0";
      else r < u && (c = c.slice(0, r) + "." + c.slice(r));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function fr(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function qd(e) {
  return new this(e).abs();
}
function Xd(e) {
  return new this(e).acos();
}
function Yd(e) {
  return new this(e).acosh();
}
function Zd(e, t) {
  return new this(e).plus(t);
}
function Kd(e) {
  return new this(e).asin();
}
function Jd(e) {
  return new this(e).asinh();
}
function Qd(e) {
  return new this(e).atan();
}
function ef(e) {
  return new this(e).atanh();
}
function tf(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, a = this.rounding, r = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = et(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? et(this, i, a) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = et(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(se(e, t, r, 1)), t = et(this, r, 1), this.precision = i, this.rounding = a, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(se(e, t, r, 1)), n;
}
function nf(e) {
  return new this(e).cbrt();
}
function af(e) {
  return M(e = new this(e), e.e + 1, 2);
}
function rf(e, t, n) {
  return new this(e).clamp(t, n);
}
function of(e) {
  if (!e || typeof e != "object") throw Error(Qn + "Object expected");
  var t, n, i, a = e.defaults === !0, r = [
    "precision",
    1,
    Tt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -9e15,
    0,
    "toExpPos",
    0,
    Vi,
    "maxE",
    0,
    Vi,
    "minE",
    -9e15,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], a && (this[n] = Hi[n]), (i = e[n]) !== void 0)
      if (Te(i) === i && i >= r[t + 1] && i <= r[t + 2]) this[n] = i;
      else throw Error(Ct + n + ": " + i);
  if (n = "crypto", a && (this[n] = Hi[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Ko);
      else
        this[n] = !1;
    else
      throw Error(Ct + n + ": " + i);
  return this;
}
function sf(e) {
  return new this(e).cos();
}
function lf(e) {
  return new this(e).cosh();
}
function rs(e) {
  var t, n, i;
  function a(r) {
    var o, s, u, l = this;
    if (!(l instanceof a)) return new a(r);
    if (l.constructor = a, vr(r)) {
      l.s = r.s, j ? !r.d || r.e > a.maxE ? (l.e = NaN, l.d = null) : r.e < a.minE ? (l.e = 0, l.d = [0]) : (l.e = r.e, l.d = r.d.slice()) : (l.e = r.e, l.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (u = typeof r, u === "number") {
      if (r === 0) {
        l.s = 1 / r < 0 ? -1 : 1, l.e = 0, l.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, l.s = -1) : l.s = 1, r === ~~r && r < 1e7) {
        for (o = 0, s = r; s >= 10; s /= 10) o++;
        j ? o > a.maxE ? (l.e = NaN, l.d = null) : o < a.minE ? (l.e = 0, l.d = [0]) : (l.e = o, l.d = [r]) : (l.e = o, l.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (l.s = NaN), l.e = NaN, l.d = null;
        return;
      }
      return xn(l, r.toString());
    }
    if (u === "string")
      return (s = r.charCodeAt(0)) === 45 ? (r = r.slice(1), l.s = -1) : (s === 43 && (r = r.slice(1)), l.s = 1), Qo.test(r) ? xn(l, r) : zd(l, r);
    if (u === "bigint")
      return r < 0 ? (r = -r, l.s = -1) : l.s = 1, xn(l, r.toString());
    throw Error(Ct + r);
  }
  if (a.prototype = B, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = of, a.clone = rs, a.isDecimal = vr, a.abs = qd, a.acos = Xd, a.acosh = Yd, a.add = Zd, a.asin = Kd, a.asinh = Jd, a.atan = Qd, a.atanh = ef, a.atan2 = tf, a.cbrt = nf, a.ceil = af, a.clamp = rf, a.cos = sf, a.cosh = lf, a.div = uf, a.exp = cf, a.floor = df, a.hypot = ff, a.ln = vf, a.log = hf, a.log10 = mf, a.log2 = gf, a.max = pf, a.min = yf, a.mod = bf, a.mul = wf, a.pow = _f, a.random = Sf, a.round = Ef, a.sign = Cf, a.sin = xf, a.sinh = kf, a.sqrt = Af, a.sub = Pf, a.sum = Tf, a.tan = Of, a.tanh = Bf, a.trunc = If, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return a.config(e), a;
}
function uf(e, t) {
  return new this(e).div(t);
}
function cf(e) {
  return new this(e).exp();
}
function df(e) {
  return M(e = new this(e), e.e + 1, 3);
}
function ff() {
  var e, t, n = new this(0);
  for (j = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return j = !0, new this(1 / 0);
      n = t;
    }
  return j = !0, n.sqrt();
}
function vr(e) {
  return e instanceof pn || e && e.toStringTag === Jo || !1;
}
function vf(e) {
  return new this(e).ln();
}
function hf(e, t) {
  return new this(e).log(t);
}
function gf(e) {
  return new this(e).log(2);
}
function mf(e) {
  return new this(e).log(10);
}
function pf() {
  return ns(this, arguments, -1);
}
function yf() {
  return ns(this, arguments, 1);
}
function bf(e, t) {
  return new this(e).mod(t);
}
function wf(e, t) {
  return new this(e).mul(t);
}
function _f(e, t) {
  return new this(e).pow(t);
}
function Sf(e) {
  var t, n, i, a, r = 0, o = new this(1), s = [];
  if (e === void 0 ? e = this.precision : Me(e, 1, Tt), i = Math.ceil(e / F), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); r < i; )
        a = t[r], a >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : s[r++] = a % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); r < i; )
        a = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (s.push(a % 1e7), r += 4);
      r = i / 4;
    } else
      throw Error(Ko);
  else for (; r < i; ) s[r++] = Math.random() * 1e7 | 0;
  for (i = s[--r], e %= F, i && e && (a = be(10, F - e), s[r] = (i / a | 0) * a); s[r] === 0; r--) s.pop();
  if (r < 0)
    n = 0, s = [0];
  else {
    for (n = -1; s[0] === 0; n -= F) s.shift();
    for (i = 1, a = s[0]; a >= 10; a /= 10) i++;
    i < F && (n -= F - i);
  }
  return o.e = n, o.d = s, o;
}
function Ef(e) {
  return M(e = new this(e), e.e + 1, this.rounding);
}
function Cf(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function xf(e) {
  return new this(e).sin();
}
function kf(e) {
  return new this(e).sinh();
}
function Af(e) {
  return new this(e).sqrt();
}
function Pf(e, t) {
  return new this(e).sub(t);
}
function Tf() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (j = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return j = !0, M(n, this.precision, this.rounding);
}
function Of(e) {
  return new this(e).tan();
}
function Bf(e) {
  return new this(e).tanh();
}
function If(e) {
  return M(e = new this(e), e.e + 1, 1);
}
B[Symbol.for("nodejs.util.inspect.custom")] = B.toString;
B[Symbol.toStringTag] = "Decimal";
var pn = B.constructor = rs(Hi);
Hn = new pn(Hn);
Fn = new pn(Fn);
var Lf = Object.defineProperty, Nf = Object.defineProperties, Rf = Object.getOwnPropertyDescriptors, Un = Object.getOwnPropertySymbols, os = Object.prototype.hasOwnProperty, ss = Object.prototype.propertyIsEnumerable, hr = (e, t, n) => t in e ? Lf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Dt = (e, t) => {
  for (var n in t || (t = {}))
    os.call(t, n) && hr(e, n, t[n]);
  if (Un)
    for (var n of Un(t))
      ss.call(t, n) && hr(e, n, t[n]);
  return e;
}, Df = (e, t) => Nf(e, Rf(t)), ls = (e, t) => {
  var n = {};
  for (var i in e)
    os.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && Un)
    for (var i of Un(e))
      t.indexOf(i) < 0 && ss.call(e, i) && (n[i] = e[i]);
  return n;
}, gr;
function Vf(e, t) {
  for (var n = 0; n < t.length; n++) {
    const i = t[n];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const a in i)
        if (a !== "default" && !(a in e)) {
          const r = Object.getOwnPropertyDescriptor(i, a);
          r && Object.defineProperty(e, a, r.get ? r : {
            enumerable: !0,
            get: () => i[a]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function ni(e) {
  return !!(e && typeof e.then == "function");
}
function kn(e, t) {
  return ni(e) ? Promise.resolve(e).then(t) : t(e);
}
function hi(e, t, n) {
  function i(a) {
    const r = t(a);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const a = n();
    return ni(a) ? a.catch(i) : a;
  } catch (a) {
    i(a);
  }
}
function mr(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Mf(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function us(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function Ye(e) {
  return us(e) || [];
}
function Hf(e, t) {
  return Mf(t) ? Ye(t == null ? void 0 : t[e]) : Ye(t);
}
function Ui(e) {
  return Array.from(new Set(e));
}
function cs(e) {
  return e && e.replace(/\/+$/, "");
}
function Ff(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const $f = (e, t) => fetch(e, t);
function Uf(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const ds = (e = $f) => (t, n) => {
  let i = Uf(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function st(e) {
  let t = [];
  return Object.freeze({
    listen(n) {
      const i = (a) => {
        n(a);
      };
      return t.push(i), {
        unsubscribe() {
          t = t.filter((a) => i !== a);
        }
      };
    },
    emit(n) {
      e() && t.forEach((i) => i({ value: n }));
    }
  });
}
function Gf(e, t, n) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function r(u) {
    const l = new Set(t());
    a.forEach((c) => {
      (u === void 0 || (u == null ? void 0 : u.findIndex((f) => l.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let o = [];
  function s() {
    if (o.length === 0)
      return;
    const u = o;
    o = [], i.forEach((d) => {
      d({ value: void 0 });
    });
    let l = /* @__PURE__ */ new Set();
    u.forEach((d) => {
      d === void 0 ? l = void 0 : l !== void 0 && d.forEach((f) => l.add(f));
    });
    const c = l ? Array.from(l.keys()) : void 0;
    r(c);
  }
  return Object.freeze({
    emit(u, l) {
      e() && (o.push(u), l ? setTimeout(s, 0) : s());
    },
    listen(u) {
      return i.add(u), {
        unsubscribe: () => {
          i.delete(u);
        }
      };
    },
    listenSome(u) {
      const l = {
        fn: (d) => {
          u(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      a.add(l);
      const c = {
        unsubscribe: () => {
          a.delete(l);
        },
        subscribeNs: (d) => (Ye(d).forEach((f) => l.namespaces.add(f)), d === void 0 && l.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function jf(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const a = Object.freeze({
    onPendingLanguageChange: st(i),
    onLanguageChange: st(i),
    onLoadingChange: st(i),
    onFetchingChange: st(i),
    onInitialLoaded: st(i),
    onRunningChange: st(i),
    onCacheChange: st(i),
    onUpdate: Gf(i, e, t),
    onPermanentChange: st(i),
    onError: st(i),
    setEmitterActive(r) {
      n = r;
    },
    on: (r, o) => {
      switch (r) {
        case "pendingLanguage":
          return a.onPendingLanguageChange.listen(o);
        case "language":
          return a.onLanguageChange.listen(o);
        case "loading":
          return a.onLoadingChange.listen(o);
        case "fetching":
          return a.onFetchingChange.listen(o);
        case "initialLoad":
          return a.onInitialLoaded.listen(o);
        case "running":
          return a.onRunningChange.listen(o);
        case "cache":
          return a.onCacheChange.listen(o);
        case "update":
          return a.onUpdate.listen(o);
        case "permanentChange":
          return a.onPermanentChange.listen(o);
        case "error":
          return a.onError.listen(o);
      }
    }
  });
  return a.onInitialLoaded.listen(() => a.onUpdate.emit()), a.onLanguageChange.listen(() => a.onUpdate.emit()), a.onCacheChange.listen(({ value: r }) => a.onUpdate.emit([r.namespace], !0)), a;
}
class pr extends Error {
  constructor(t, n, i = !1) {
    const { language: a, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${a}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = a, this.namespace = r;
  }
}
class zf extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class yr extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const fs = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        fs(i).forEach((a, r) => {
          t.set(n + "." + r, a);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, nn = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, lt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Wf(e, t, n, i, a, r, o) {
  const s = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let l = {}, c = 0;
  function d(h, b, g) {
    const y = lt(h);
    u.set(y, {
      data: fs(b),
      version: g
    }), e.onCacheChange.emit(h);
  }
  async function f(h) {
    function b(p) {
      const w = new pr(h, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const g = t(h);
    if (ni(g)) {
      const p = await g.catch(b);
      if (p !== void 0)
        return p;
    }
    const y = l[lt(h)];
    if (typeof y == "function")
      try {
        return await y();
      } catch (p) {
        b(p);
      }
    else
      return y;
  }
  async function v(h, b) {
    let g;
    if (b)
      try {
        g = await n(h);
      } catch (y) {
        const p = new pr(h, y, !0);
        e.onError.emit(p), console.warn(p);
      }
    return g || (g = await f(h)), g;
  }
  const m = Object.freeze({
    addStaticData(h) {
      h && (l = Object.assign(Object.assign({}, l), h), Object.entries(h).forEach(([b, g]) => {
        if (typeof g != "function") {
          const y = nn(b), p = u.get(b);
          (!p || p.version === 0) && d(y, g, 0);
        }
      }));
    },
    invalidate() {
      s.clear(), c += 1;
    },
    addRecord(h, b) {
      d(h, b, c);
    },
    exists(h, b = !1) {
      const g = u.get(lt(h));
      return g && b ? g.version === c : !!g;
    },
    getRecord(h) {
      var b;
      return (b = u.get(lt(i(h)))) === null || b === void 0 ? void 0 : b.data;
    },
    getTranslation(h, b) {
      var g;
      return (g = u.get(lt(h))) === null || g === void 0 ? void 0 : g.data.get(b);
    },
    getTranslationNs(h, b, g) {
      var y;
      for (const p of h)
        for (const w of b) {
          const E = (y = u.get(lt({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (E != null)
            return [p];
        }
      return Ui(h);
    },
    getTranslationFallback(h, b, g) {
      var y;
      for (const p of h)
        for (const w of b) {
          const E = (y = u.get(lt({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (E != null)
            return E;
        }
    },
    changeTranslation(h, b, g) {
      var y;
      const p = (y = u.get(lt(h))) === null || y === void 0 ? void 0 : y.data;
      p == null || p.set(b, g), e.onCacheChange.emit(Object.assign(Object.assign({}, h), { key: b }));
    },
    isFetching(h) {
      if (a())
        return !0;
      if (h === void 0)
        return s.size > 0;
      const b = Ye(h);
      return !!Array.from(s.keys()).find((g) => b.includes(nn(g).namespace));
    },
    isLoading(h, b) {
      const g = Ye(b);
      return !!(a() || Array.from(s.keys()).find((y) => {
        const p = nn(y);
        return (!g.length || g.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: h
        });
      }));
    },
    async loadRecords(h, b) {
      const g = h.map((p) => {
        const w = i(p), E = lt(w), S = s.get(E);
        if (S)
          return {
            new: !1,
            promise: S,
            keyObject: w,
            cacheKey: E
          };
        const k = v(w, b) || Promise.resolve(void 0);
        return s.set(E, k), {
          new: !0,
          promise: k,
          keyObject: w,
          cacheKey: E
        };
      });
      r.notify(), o.notify();
      const y = await Promise.all(g.map((p) => p.promise));
      return g.forEach((p, w) => {
        const E = s.get(p.cacheKey) !== p.promise;
        if (p.new && !E) {
          s.delete(p.cacheKey);
          const S = y[w];
          S ? m.addRecord(p.keyObject, S) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), o.notify(), g.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([b, g]) => Object.assign(Object.assign({}, nn(b)), { data: g.data }));
    }
  });
  return m;
}
function vs(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
const qf = {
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
}, Gi = "invalid", Xf = "https://app.tolgee.io", Yf = ({ key: e }) => e, Zf = {
  defaultNs: "",
  observerOptions: qf,
  observerType: "invisible",
  onFormatError: Gi,
  apiUrl: Xf,
  fetch: ds(),
  onTranslationMissing: Yf
}, ji = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function br(e, t) {
  const n = ji(Zf, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = cs(n.apiUrl), e != null && e.fetch && (n.fetch = ds(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Kf(e, t, n, i, a, r, o, s) {
  const u = {
    ui: void 0
  }, l = {
    formatters: [],
    finalFormatter: void 0,
    observer: void 0,
    devBackend: void 0,
    backends: [],
    ui: void 0,
    languageDetector: void 0,
    languageStorage: void 0
  }, c = async ({ keysAndDefaults: _, target: C }) => {
    var T;
    const I = _.map(({ key: N, ns: z, defaultValue: te }) => ({
      key: N,
      defaultValue: te,
      fallbackNamespaces: i(z),
      namespace: a({ key: N, ns: z })[0],
      translation: r({
        key: N,
        ns: z
      })
    }));
    (T = l.ui) === null || T === void 0 || T.handleElementClick(I, C);
  }, d = (_, C) => {
    var T;
    return ((T = l.observer) === null || T === void 0 ? void 0 : T.findPositions(_, C)) || [];
  };
  function f(_) {
    const C = r({
      key: _.key,
      ns: _.ns
    });
    return D.formatTranslation(Object.assign(Object.assign({}, _), { translation: C, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function m(_) {
    l.observer = _ == null ? void 0 : _();
  }
  function h() {
    return !!l.observer;
  }
  function b(_) {
    _ && l.formatters.push(_);
  }
  function g(_) {
    l.finalFormatter = _;
  }
  function y(_) {
    u.ui = _;
  }
  function p() {
    return !!u.ui;
  }
  function w(_) {
    l.languageStorage = _;
  }
  function E(_) {
    l.languageDetector = _;
  }
  function S() {
    return hi(s.onError, (_) => new yr("Tolgee: Failed to load language", _), () => {
      var _;
      return (_ = l.languageStorage) === null || _ === void 0 ? void 0 : _.getLanguage(v());
    });
  }
  function k() {
    if (!l.languageDetector)
      return;
    const _ = n();
    return hi(s.onError, (C) => new zf("Tolgee: Failed to detect language", C), () => {
      var C;
      return (C = l.languageDetector) === null || C === void 0 ? void 0 : C.getLanguage(Object.assign({ availableLanguages: _ }, v()));
    });
  }
  function A(_) {
    _ && l.backends.push(_);
  }
  function L(_) {
    l.devBackend = _;
  }
  function U(_, C) {
    const T = Object.freeze({
      setFinalFormatter: g,
      addFormatter: b,
      setObserver: m,
      hasObserver: h,
      setUi: y,
      hasUi: p,
      setDevBackend: L,
      addBackend: A,
      setLanguageDetector: E,
      setLanguageStorage: w
    });
    C(_, T);
  }
  const D = Object.freeze({
    addPlugin: U,
    findPositions: d,
    run() {
      var _, C;
      const { apiKey: T, apiUrl: I, projectId: N, observerOptions: z, tagNewKeys: te, filterTag: ue } = t();
      l.ui = (_ = u.ui) === null || _ === void 0 ? void 0 : _.call(u, {
        apiKey: T,
        apiUrl: I,
        projectId: N,
        highlight: D.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (W) => s.onPermanentChange.emit(W),
        tagNewKeys: te,
        filterTag: ue
      }), (C = l.observer) === null || C === void 0 || C.run({
        mouseHighlight: !0,
        options: z,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var _;
      l.ui = void 0, (_ = l.observer) === null || _ === void 0 || _.stop();
    },
    getLanguageStorage() {
      return l.languageStorage;
    },
    getInitialLanguage() {
      const _ = n(), C = S();
      return kn(C, (T) => (!_ || _.includes(T)) && T ? T : k());
    },
    setStoredLanguage(_) {
      return hi(s.onError, (C) => new yr("Tolgee: Failed to store language", C), () => {
        var C;
        return (C = l.languageStorage) === null || C === void 0 ? void 0 : C.setLanguage(_, v());
      });
    },
    getDevBackend() {
      return l.devBackend;
    },
    getBackendRecord: async ({ language: _, namespace: C }) => {
      for (const T of l.backends) {
        const I = await T.getRecord(Object.assign({
          language: _,
          namespace: C
        }, v()));
        if (I !== void 0)
          return I;
      }
    },
    getBackendDevRecord: async ({ language: _, namespace: C }) => {
      var T;
      const { apiKey: I, apiUrl: N, projectId: z, filterTag: te } = t();
      return (T = l.devBackend) === null || T === void 0 ? void 0 : T.getRecord(Object.assign({
        apiKey: I,
        apiUrl: N,
        projectId: z,
        language: _,
        namespace: C,
        filterTag: te
      }, v()));
    },
    getLanguageDetector() {
      return l.languageDetector;
    },
    retranslate() {
      var _;
      (_ = l.observer) === null || _ === void 0 || _.retranslate();
    },
    highlight: (_, C) => {
      var T, I;
      return ((I = (T = l.observer) === null || T === void 0 ? void 0 : T.highlight) === null || I === void 0 ? void 0 : I.call(T, _, C)) || { unhighlight() {
      } };
    },
    unwrap(_) {
      var C;
      return l.observer ? (C = l.observer) === null || C === void 0 ? void 0 : C.unwrap(_) : { text: _, keys: [] };
    },
    wrap(_) {
      var C;
      return l.observer ? (C = l.observer) === null || C === void 0 ? void 0 : C.wrap(_) : _.translation;
    },
    hasDevBackend() {
      return !!D.getDevBackend();
    },
    formatTranslation(_) {
      var C, { formatEnabled: T } = _, I = vs(_, ["formatEnabled"]);
      const { key: N, translation: z, defaultValue: te, noWrap: ue, params: W, ns: ge, orEmpty: Oe } = I, ce = z ?? te;
      let q = "";
      z == null && (q = t().onTranslationMissing(I));
      let ve = ce ?? (Oe ? "" : q);
      const De = e(), X = T || !(!((C = l.observer) === null || C === void 0) && C.outputNotFormattable), ye = (Ee) => l.observer && !ue ? l.observer.wrap({
        key: N,
        translation: Ee,
        defaultValue: te,
        params: W,
        ns: ge
      }) : Ee;
      ve = ye(ve);
      try {
        if (ce && De && X)
          for (const Ee of l.formatters)
            ve = Ee.format({
              translation: ve,
              language: De,
              params: W
            });
        l.finalFormatter && ce && De && X && (ve = l.finalFormatter.format({
          translation: ve,
          language: De,
          params: W
        }));
      } catch (Ee) {
        console.error(Ee);
        const Xe = Ff(Ee) || Gi, rt = t().onFormatError, Ve = typeof rt;
        Ve === "string" ? ve = rt : Ve === "function" ? ve = rt(Xe, I) : ve = Gi, ve = ye(ve);
      }
      return ve;
    }
  });
  return D;
}
const wr = (e, t, n) => {
  let i = e;
  return Object.freeze({
    init(a) {
      i = a;
    },
    notify() {
      const a = t();
      i !== a && n(a), i = a;
    }
  });
};
function Jf(e, t, n) {
  let i = br(), a;
  const r = Object.freeze({
    init(o) {
      i = br(o, i);
    },
    isRunning() {
      return i.isRunning;
    },
    setRunning(o) {
      i.isRunning !== o && (i.isRunning = o, n.emit(o));
    },
    isInitialLoading() {
      return i.isInitialLoading;
    },
    setInitialLoading(o) {
      i.isInitialLoading = o;
    },
    getLanguage() {
      return i.language || i.initialOptions.language;
    },
    setLanguage(o) {
      i.language !== o && (i.language = o, e.emit(o));
    },
    getPendingLanguage() {
      return i.pendingLanguage || r.getLanguage();
    },
    setPendingLanguage(o) {
      i.pendingLanguage !== o && (i.pendingLanguage = o, t.emit(o));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, i.initialOptions), a);
    },
    addActiveNs(o) {
      Ye(o).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 ? i.activeNamespaces.set(u, l + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(o) {
      Ye(o).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 && l > 1 ? i.activeNamespaces.set(u, l - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return Ui([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...Ye(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const s = o || r.getLanguage();
      return s ? Ui([
        s,
        ...Hf(s, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return Ye(i.initialOptions.fallbackNs);
    },
    getDefaultNs(o) {
      return o === void 0 ? i.initialOptions.defaultNs : o;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const o = Object.keys(i.initialOptions.staticData).map((s) => nn(s).language);
        return Array.from(new Set(o));
      }
    },
    withDefaultNs(o) {
      return {
        namespace: o.namespace === void 0 ? r.getInitialOptions().defaultNs : o.namespace,
        language: o.language
      };
    },
    overrideCredentials(o) {
      o ? a = Object.assign(Object.assign({}, o), { apiUrl: cs(o.apiUrl) }) : a = void 0;
    }
  });
  return r;
}
function Qf(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: a, language: r } = e, o = vs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: r
  }), { params: Object.assign({}, o) });
}
const Gn = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Qf(i)), n)), n;
};
function ev({ options: e }) {
  const t = jf(u, l), n = wr(!1, () => o.isFetching(), t.onFetchingChange.emit), i = wr(!1, () => E.isLoading(), t.onLoadingChange.emit), a = Jf(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = Kf(a.getLanguage, a.getInitialOptions, a.getAvailableLanguages, c, b, g, f, t), o = Wf(t, r.getBackendRecord, r.getBackendDevRecord, a.withDefaultNs, a.isInitialLoading, n, i);
  e && v(e);
  let s;
  t.onUpdate.listen(() => {
    a.isRunning() && r.retranslate();
  });
  function u() {
    return a.getFallbackNs();
  }
  function l(S) {
    return a.getDefaultNs(S);
  }
  function c(S) {
    return [...Ye(l(S)), ...u()];
  }
  function d(S) {
    return [
      ...Ye(S ?? l()),
      ...a.getRequiredNamespaces()
    ];
  }
  function f(S, k, A) {
    const L = a.withDefaultNs(S), U = o.getTranslation(L, k);
    return o.changeTranslation(L, k, A), {
      revert() {
        o.changeTranslation(L, k, U);
      }
    };
  }
  function v(S) {
    a.init(S), o.addStaticData(a.getInitialOptions().staticData);
  }
  function m(S, k) {
    const A = a.getFallbackLangs(S), L = d(k), U = [];
    return A.forEach((D) => {
      L.forEach((_) => {
        o.exists({ language: D, namespace: _ }, !0) || U.push({ language: D, namespace: _ });
      });
    }), U;
  }
  function h(S, k) {
    const A = m(S, k);
    if (A.length)
      return kn(E.loadRecords(A), () => {
      });
  }
  function b({ key: S, ns: k }) {
    const A = a.getFallbackLangs(), L = c(k ?? void 0);
    return o.getTranslationNs(L, A, S);
  }
  function g({ key: S, ns: k, language: A }) {
    const L = c(k ?? void 0), U = a.getFallbackLangs(A);
    return o.getTranslationFallback(L, U, S);
  }
  function y() {
    const S = kn(p(), () => h());
    if (ni(S))
      return a.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(S).then(() => {
        a.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (a.getLanguage())
      return;
    const k = r.getInitialLanguage();
    return kn(k, (A) => {
      const L = A || a.getInitialOptions().defaultLanguage;
      L && a.setLanguage(L);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !a.getAvailableLanguages())
      throw new Error(mr("availableLanguages"));
    if (!a.getLanguage() && !a.getInitialOptions().defaultLanguage)
      throw new Error(mr(["defaultLanguage", "language"]));
  }
  const E = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), a), r), o), {
    init: v,
    getTranslation: g,
    changeTranslation: f,
    getTranslationNs: b,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(S) {
      a.getPendingLanguage() === S && a.getLanguage() === S || (a.setPendingLanguage(S), a.isRunning() && await h(S), S === a.getPendingLanguage() && (a.setLanguage(S), await r.setStoredLanguage(S)));
    },
    async addActiveNs(S, k) {
      k || a.addActiveNs(S), a.isRunning() && await h(void 0, S);
    },
    loadRecords(S) {
      return o.loadRecords(S, E.isDev());
    },
    async loadRecord(S) {
      return (await E.loadRecords([S]))[0];
    },
    isLoading(S) {
      return o.isLoading(a.getLanguage(), S);
    },
    isLoaded(S) {
      const k = a.getLanguage();
      if (!k)
        return !1;
      const A = a.getFallbackLangs(k), L = d(S), U = [];
      return A.forEach((D) => {
        L.forEach((_) => {
          o.exists({ language: D, namespace: _ }) || U.push({ language: D, namespace: _ });
        });
      }), U.length === 0;
    },
    t: (...S) => {
      const k = Gn(...S), A = g(k);
      return r.formatTranslation(Object.assign(Object.assign({}, k), { translation: A }));
    },
    isDev() {
      return !!(a.getInitialOptions().apiKey && a.getInitialOptions().apiUrl);
    },
    run() {
      return w(), a.isRunning() || (a.setRunning(!0), r.run(), s = y()), Promise.resolve(s);
    },
    stop() {
      a.isRunning() && (r.stop(), a.setRunning(!1));
    }
  }));
  return E;
}
function tv(e) {
  const t = ev({
    options: e
  });
  t.isDev() && t.invalidate();
  function n(a) {
    const r = t.isRunning();
    r && t.stop(), a(), t.isDev() && t.invalidate(), r && t.run();
  }
  const i = Object.freeze({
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
    overrideCredentials(a) {
      n(() => t.overrideCredentials(a));
    },
    /**
     * Add tolgee plugin after initialization.
     *
     * When called in running state, tolgee stops and runs again.
     */
    addPlugin(a) {
      a && n(() => t.addPlugin(i, a));
    },
    /**
     * Updates options after instance creation. Extends existing options,
     * so it only changes the fields, that are listed.
     *
     * When called in running state, tolgee stops and runs again.
     */
    updateOptions(a) {
      a && n(() => t.init(a));
    }
  });
  return i;
}
const nv = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = ji(e.options, n), t;
    },
    init(n) {
      const i = tv(ji(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, hs = 0, zi = 1, iv = 2;
let av = class extends Error {
  constructor(t, n, i) {
    let a, r = "";
    t === hs ? a = "Empty parameter" : t === zi ? (a = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : a = "Unexpected end", super(`Tolgee parser: ${a} at ${n} in "${i}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function _r(e) {
  return /\s/.test(e);
}
const yt = 0, Wi = 1, An = 2, gi = 3, mi = 4, rv = /* @__PURE__ */ new Set([
  An,
  Wi,
  yt
]), qi = "'", ov = /* @__PURE__ */ new Set(["{", "}", qi]), sv = (e) => /[0-9a-zA-Z_]/.test(e);
function lv(e) {
  let t = yt, n = "", i = "", a = "";
  const r = [], o = [];
  let s = 0;
  function u(f) {
    throw new av(f, s, e);
  }
  const l = () => {
    r.push(n), n = "";
  }, c = () => {
    sv(a) || u(zi), i += a;
  }, d = () => {
    i === "" && u(hs), o.push(i), i = "";
  };
  for (s = 0; s < e.length; s++)
    switch (a = e[s], t) {
      case yt:
        a === qi ? (n += a, t = Wi) : a === "{" ? (l(), t = gi) : (n += a, t = yt);
        break;
      case Wi:
        ov.has(a) ? (n = n.slice(0, -1) + a, t = An) : (n += a, t = yt);
        break;
      case An:
        a === qi ? t = yt : (n += a, t = An);
        break;
      case gi:
        a === "}" ? (d(), t = yt) : _r(a) ? i !== "" && (d(), t = mi) : (c(), t = gi);
        break;
      case mi:
        a == "}" ? t = yt : _r(a) ? t = mi : u(zi);
    }
  return rv.has(t) || u(iv), l(), [r, o];
}
function uv(e, t) {
  const [n, i] = lv(e), a = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const o = t == null ? void 0 : t[i[r - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${i[r - 1]}" in "${e}"`);
    a.push(String(o)), a.push(n[r]);
  }
  return a.join("");
}
function cv() {
  return {
    format: ({ translation: e, params: t }) => uv(e, t)
  };
}
const dv = () => (e, t) => (t.setFinalFormatter(cv()), e);
var pi = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Sr = {};
(function(e) {
  function t(g, y) {
    var p;
    return g instanceof Buffer ? p = g : p = Buffer.from(g.buffer, g.byteOffset, g.byteLength), p.toString(y);
  }
  var n = function(g) {
    return Buffer.from(g);
  };
  function i(g) {
    for (var y = 0, p = Math.min(256 * 256, g.length + 1), w = new Uint16Array(p), E = [], S = 0; ; ) {
      var k = y < g.length;
      if (!k || S >= p - 1) {
        var A = w.subarray(0, S), L = A;
        if (E.push(String.fromCharCode.apply(null, L)), !k)
          return E.join("");
        g = g.subarray(y), y = 0, S = 0;
      }
      var U = g[y++];
      if ((U & 128) === 0)
        w[S++] = U;
      else if ((U & 224) === 192) {
        var D = g[y++] & 63;
        w[S++] = (U & 31) << 6 | D;
      } else if ((U & 240) === 224) {
        var D = g[y++] & 63, _ = g[y++] & 63;
        w[S++] = (U & 31) << 12 | D << 6 | _;
      } else if ((U & 248) === 240) {
        var D = g[y++] & 63, _ = g[y++] & 63, C = g[y++] & 63, T = (U & 7) << 18 | D << 12 | _ << 6 | C;
        T > 65535 && (T -= 65536, w[S++] = T >>> 10 & 1023 | 55296, T = 56320 | T & 1023), w[S++] = T;
      }
    }
  }
  function a(g) {
    for (var y = 0, p = g.length, w = 0, E = Math.max(32, p + (p >>> 1) + 7), S = new Uint8Array(E >>> 3 << 3); y < p; ) {
      var k = g.charCodeAt(y++);
      if (k >= 55296 && k <= 56319) {
        if (y < p) {
          var A = g.charCodeAt(y);
          (A & 64512) === 56320 && (++y, k = ((k & 1023) << 10) + (A & 1023) + 65536);
        }
        if (k >= 55296 && k <= 56319)
          continue;
      }
      if (w + 4 > S.length) {
        E += 8, E *= 1 + y / g.length * 2, E = E >>> 3 << 3;
        var L = new Uint8Array(E);
        L.set(S), S = L;
      }
      if ((k & 4294967168) === 0) {
        S[w++] = k;
        continue;
      } else if ((k & 4294965248) === 0)
        S[w++] = k >>> 6 & 31 | 192;
      else if ((k & 4294901760) === 0)
        S[w++] = k >>> 12 & 15 | 224, S[w++] = k >>> 6 & 63 | 128;
      else if ((k & 4292870144) === 0)
        S[w++] = k >>> 18 & 7 | 240, S[w++] = k >>> 12 & 63 | 128, S[w++] = k >>> 6 & 63 | 128;
      else
        continue;
      S[w++] = k & 63 | 128;
    }
    return S.slice ? S.slice(0, w) : S.subarray(0, w);
  }
  var r = "Failed to ", o = function(g, y, p) {
    if (g)
      throw new Error("".concat(r).concat(y, ": the '").concat(p, "' option is unsupported."));
  }, s = typeof Buffer == "function" && Buffer.from, u = s ? n : a;
  function l() {
    this.encoding = "utf-8";
  }
  l.prototype.encode = function(g, y) {
    return o(y && y.stream, "encode", "stream"), u(g);
  };
  function c(g) {
    var y;
    try {
      var p = new Blob([g], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(p);
      var w = new XMLHttpRequest();
      return w.open("GET", y, !1), w.send(), w.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
    }
  }
  var d = !s && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = i;
  s ? v = t : d && (v = function(g) {
    try {
      return c(g);
    } catch {
      return i(g);
    }
  });
  var m = "construct 'TextDecoder'", h = "".concat(r, " ").concat(m, ": the ");
  function b(g, y) {
    o(y && y.fatal, m, "fatal"), g = g || "utf-8";
    var p;
    if (s ? p = Buffer.isEncoding(g) : p = f.indexOf(g.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(h, " encoding label provided ('").concat(g, "') is invalid."));
    this.encoding = g, this.fatal = !1, this.ignoreBOM = !1;
  }
  b.prototype.decode = function(g, y) {
    o(y && y.stream, "decode", "stream");
    var p;
    return g instanceof Uint8Array ? p = g : g.buffer instanceof ArrayBuffer ? p = new Uint8Array(g.buffer) : p = new Uint8Array(g), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || l, e.TextDecoder = e.TextDecoder || b;
})(typeof window < "u" ? window : pi);
const fv = /* @__PURE__ */ Vf({
  __proto__: null,
  default: Sr
}, [Sr]);
(gr = console.assert) == null || gr.call(console, fv);
function vv(e, t) {
  const n = (i) => {
    var a, r;
    e.includes((a = i.data) == null ? void 0 : a.type) && t((r = i.data) == null ? void 0 : r.data);
  };
  return window.addEventListener("message", n, !1), {
    unsubscribe() {
      window.removeEventListener("message", n);
    }
  };
}
function hv({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: a = 300
}) {
  let r = !1;
  const o = () => new Promise((u, l) => {
    const c = vv(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(m, a);
    function f(h) {
      clearTimeout(d), v(), u(h);
    }
    function v() {
      c.unsubscribe();
    }
    function m() {
      v(), l();
    }
  });
  return {
    cancel() {
      r = !0;
    },
    promise: (async () => {
      for (let u = 0; u < i; u++) {
        if (r)
          return new Promise(() => {
          });
        try {
          return await o();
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
function gv() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: a } = hv({
      message: "TOLGEE_READY",
      recievingMessage: ["TOLGEE_PLUGIN_READY", "TOLGEE_PLUGIN_UPDATED"],
      data: n,
      attempts: 4
    });
    return e = i, a;
  }
  return {
    update: t
  };
}
const mv = "tolgee-in-context-tools.umd.min.js", pv = "@tolgee/in-context-tools", yv = "InContextTools", bv = "https://cdn.jsdelivr.net/npm";
function wv(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (a) => n(a.error)), document.head.appendChild(i);
  });
}
let yi = null;
function _v(e) {
  return yi || (yi = wv(
    `${bv}/@tolgee/web@${e}/dist/${mv}`
  ).then(() => window[pv][yv])), yi;
}
const gs = "__tolgee_apiKey", ms = "__tolgee_apiUrl";
function Er() {
  const e = sessionStorage.getItem(gs) || void 0, t = sessionStorage.getItem(ms) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Sv() {
  sessionStorage.removeItem(gs), sessionStorage.removeItem(ms);
}
function Ev(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let ps = () => (e) => e;
const Cv = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Cv() && (ps = () => (e) => {
  const t = gv(), n = () => ({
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
  }), i = async () => {
    const r = await _v(
      "prerelease"
    );
    return (o) => {
      const s = Er();
      return o.addPlugin(r({ credentials: s })), o;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Ev(() => {
      t.update(n()).catch(Sv);
    });
  }), Er() && i().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const xv = (e, t, n, i) => {
  var a = i, { signal: r } = a, o = ls(a, ["signal"]);
  const s = new AbortController();
  return new Promise((u, l) => {
    const c = e(t, Dt({ signal: s.signal }, o));
    let d = !1;
    function f(h) {
      !d && u(h), d = !0;
    }
    function v(h) {
      !d && l(h), d = !0;
    }
    function m() {
      const h = new Error(`TIMEOUT: ${t}`);
      s.abort(h), v(h);
    }
    if (r && r.addEventListener("abort", m), n !== void 0) {
      const h = setTimeout(m, n);
      c.finally(() => clearTimeout(h));
    }
    c.catch(v).then(f);
  });
};
function Cr(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const kv = ({ namespace: e, language: t, prefix: n }) => e ? `${Cr(n)}/${e}/${t}.json` : `${Cr(n)}/${t}.json`;
function Av(e) {
  return e.json();
}
const xr = {
  prefix: "/i18n",
  getPath: kv,
  getData: Av,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function Pv(e) {
  const t = Df(Dt(Dt({}, xr), e), {
    headers: Dt(Dt({}, xr.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: a,
    headers: r,
    timeout: o,
    fallbackOnFail: s
  } = t, u = ls(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: l, language: c, fetch: d }) {
      const f = i({
        namespace: l,
        language: c,
        prefix: n
      });
      try {
        const v = await xv(d, f, o, Dt({
          headers: r
        }, u));
        if (!v.ok)
          throw new Error(`${v.url} ${v.status}`);
        return await a(v);
      } catch (v) {
        if (s)
          return;
        throw v;
      }
    }
  };
}
const Tv = (e) => (t, n) => (n.addBackend(Pv(e)), t);
function Ov() {
  return nv().use(ps());
}
const Bv = () => (e) => e;
Se({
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
    const t = pe("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = x(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const a = n.value.getRequiredRecords(e.language).map(({ namespace: r, language: o }) => r ? `${r}:${o}` : o).filter((r) => {
          var o;
          return !(!((o = e.staticData) === null || o === void 0) && o[r]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${a.map((r) => `"${r}"`).join(", ")}`);
      }
    }
    kt(() => {
      t.value.isInitialRender = !1;
    });
    const i = $(!n.value.isLoaded());
    return fn(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Vr(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const ys = (e) => {
  const t = us(e), n = pe("tolgeeContext"), i = x(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const a = $(u()), r = i.value.onNsUpdate(() => {
    a.value = u(), o.value = !i.value.isLoaded(t);
  });
  r.subscribeNs(t), i.value.addActiveNs(t), Vr(() => {
    r == null || r.unsubscribe(), i.value.removeActiveNs(t);
  });
  const o = $(!i.value.isLoaded(t)), s = (l) => {
    r.subscribeNs(l);
  };
  function u() {
    return (l) => {
      var c;
      const d = (c = l.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return s(d), i.value.t(Object.assign(Object.assign({}, l), { ns: d }));
    };
  }
  return { t: a, isLoading: o };
};
Se({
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
    const { t: e } = ys();
    return { t: e };
  },
  render() {
    const e = {};
    Object.keys(this.$slots).forEach((a) => {
      e[a] = this.$slots[a]();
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
const Iv = (e) => {
  const { t, isLoading: n } = ys(e);
  return { t: x(() => (...a) => {
    const r = Gn(...a);
    return t.value(r);
  }), isLoading: n };
}, Lv = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), a = $({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", a), i) {
      const r = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const u = Gn(...s);
        return n.t(Object.assign({}, u));
      } }), o = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const u = Gn(...s);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      a.value.tolgee = o(), Q(() => a.value.isInitialRender, (s) => {
        s || (a.value.tolgee = r());
      });
    }
    a.value.tolgee.on("cache", () => {
      a.value.tolgee = Object.freeze(Object.assign({}, a.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => a.value.tolgee.t(...r), e.config.globalProperties.$tolgee = a.value.tolgee;
  }
};
var Xi = function(e, t) {
  return Xi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (n[a] = i[a]);
  }, Xi(e, t);
};
function ii(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Xi(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var ae = function() {
  return ae = Object.assign || function(t) {
    for (var n, i = 1, a = arguments.length; i < a; i++) {
      n = arguments[i];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, ae.apply(this, arguments);
};
function Nv(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
function bi(e, t, n) {
  if (arguments.length === 2) for (var i = 0, a = t.length, r; i < a; i++)
    (r || !(i in t)) && (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function wi(e, t) {
  var n = t && t.cache ? t.cache : Fv, i = t && t.serializer ? t.serializer : Hv, a = t && t.strategy ? t.strategy : Vv;
  return a(e, {
    cache: n,
    serializer: i
  });
}
function Rv(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Dv(e, t, n, i) {
  var a = Rv(i) ? i : n(i), r = t.get(a);
  return typeof r > "u" && (r = e.call(this, i), t.set(a, r)), r;
}
function bs(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), a = n(i), r = t.get(a);
  return typeof r > "u" && (r = e.apply(this, i), t.set(a, r)), r;
}
function ws(e, t, n, i, a) {
  return n.bind(t, e, i, a);
}
function Vv(e, t) {
  var n = e.length === 1 ? Dv : bs;
  return ws(e, this, n, t.cache.create(), t.serializer);
}
function Mv(e, t) {
  return ws(e, this, bs, t.cache.create(), t.serializer);
}
var Hv = function() {
  return JSON.stringify(arguments);
};
function Ca() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
Ca.prototype.get = function(e) {
  return this.cache[e];
};
Ca.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var Fv = {
  create: function() {
    return new Ca();
  }
}, _i = {
  variadic: Mv
}, K;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(K || (K = {}));
var de;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(de || (de = {}));
var Ut;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Ut || (Ut = {}));
function kr(e) {
  return e.type === de.literal;
}
function $v(e) {
  return e.type === de.argument;
}
function _s(e) {
  return e.type === de.number;
}
function Ss(e) {
  return e.type === de.date;
}
function Es(e) {
  return e.type === de.time;
}
function Cs(e) {
  return e.type === de.select;
}
function xs(e) {
  return e.type === de.plural;
}
function Uv(e) {
  return e.type === de.pound;
}
function ks(e) {
  return e.type === de.tag;
}
function As(e) {
  return !!(e && typeof e == "object" && e.type === Ut.number);
}
function Yi(e) {
  return !!(e && typeof e == "object" && e.type === Ut.dateTime);
}
var Ps = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Gv = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function jv(e) {
  var t = {};
  return e.replace(Gv, function(n) {
    var i = n.length;
    switch (n[0]) {
      // Era
      case "G":
        t.era = i === 4 ? "long" : i === 5 ? "narrow" : "short";
        break;
      // Year
      case "y":
        t.year = i === 2 ? "2-digit" : "numeric";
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
        t.month = ["numeric", "2-digit", "short", "long", "narrow"][i - 1];
        break;
      // Week
      case "w":
      case "W":
        throw new RangeError("`w/W` (week) patterns are not supported");
      case "d":
        t.day = ["numeric", "2-digit"][i - 1];
        break;
      case "D":
      case "F":
      case "g":
        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
      // Weekday
      case "E":
        t.weekday = i === 4 ? "long" : i === 5 ? "narrow" : "short";
        break;
      case "e":
        if (i < 4)
          throw new RangeError("`e..eee` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][i - 4];
        break;
      case "c":
        if (i < 4)
          throw new RangeError("`c..ccc` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][i - 4];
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
        t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][i - 1];
        break;
      case "H":
        t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][i - 1];
        break;
      case "K":
        t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][i - 1];
        break;
      case "k":
        t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][i - 1];
        break;
      case "j":
      case "J":
      case "C":
        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
      // Minute
      case "m":
        t.minute = ["numeric", "2-digit"][i - 1];
        break;
      // Second
      case "s":
        t.second = ["numeric", "2-digit"][i - 1];
        break;
      case "S":
      case "A":
        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
      // Zone
      case "z":
        t.timeZoneName = i < 4 ? "short" : "long";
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
var zv = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Wv(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(zv).filter(function(f) {
    return f.length > 0;
  }), n = [], i = 0, a = t; i < a.length; i++) {
    var r = a[i], o = r.split("/");
    if (o.length === 0)
      throw new Error("Invalid number skeleton");
    for (var s = o[0], u = o.slice(1), l = 0, c = u; l < c.length; l++) {
      var d = c[l];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: s, options: u });
  }
  return n;
}
function qv(e) {
  return e.replace(/^(.*?)-/, "");
}
var Ar = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Ts = /^(@+)?(\+|#+)?[rs]?$/g, Xv = /(\*)(0+)|(#+)(0+)|(0+)/g, Os = /^(0+)$/;
function Pr(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Ts, function(n, i, a) {
    return typeof a != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : a === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof a == "string" ? a.length : 0)), "";
  }), t;
}
function Bs(e) {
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
function Yv(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Os.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Tr(e) {
  var t = {}, n = Bs(e);
  return n || t;
}
function Zv(e) {
  for (var t = {}, n = 0, i = e; n < i.length; n++) {
    var a = i[n];
    switch (a.stem) {
      case "percent":
      case "%":
        t.style = "percent";
        continue;
      case "%x100":
        t.style = "percent", t.scale = 100;
        continue;
      case "currency":
        t.style = "currency", t.currency = a.options[0];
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
        t.style = "unit", t.unit = qv(a.options[0]);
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
        t = ae(ae(ae({}, t), { notation: "scientific" }), a.options.reduce(function(u, l) {
          return ae(ae({}, u), Tr(l));
        }, {}));
        continue;
      case "engineering":
        t = ae(ae(ae({}, t), { notation: "engineering" }), a.options.reduce(function(u, l) {
          return ae(ae({}, u), Tr(l));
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
        t.scale = parseFloat(a.options[0]);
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
        if (a.options.length > 1)
          throw new RangeError("integer-width stems only accept a single optional option");
        a.options[0].replace(Xv, function(u, l, c, d, f, v) {
          if (l)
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
    if (Os.test(a.stem)) {
      t.minimumIntegerDigits = a.stem.length;
      continue;
    }
    if (Ar.test(a.stem)) {
      if (a.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      a.stem.replace(Ar, function(u, l, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = l.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = l.length, t.maximumFractionDigits = l.length), "";
      });
      var r = a.options[0];
      r === "w" ? t = ae(ae({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = ae(ae({}, t), Pr(r)));
      continue;
    }
    if (Ts.test(a.stem)) {
      t = ae(ae({}, t), Pr(a.stem));
      continue;
    }
    var o = Bs(a.stem);
    o && (t = ae(ae({}, t), o));
    var s = Yv(a.stem);
    s && (t = ae(ae({}, t), s));
  }
  return t;
}
var _n = {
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
function Kv(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var a = e.charAt(i);
    if (a === "j") {
      for (var r = 0; i + 1 < e.length && e.charAt(i + 1) === a; )
        r++, i++;
      var o = 1 + (r & 1), s = r < 2 ? 1 : 3 + (r >> 1), u = "a", l = Jv(t);
      for ((l == "H" || l == "k") && (s = 0); s-- > 0; )
        n += u;
      for (; o-- > 0; )
        n = l + n;
    } else a === "J" ? n += "H" : n += a;
  }
  return n;
}
function Jv(e) {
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
  var n = e.language, i;
  n !== "root" && (i = e.maximize().region);
  var a = _n[i || ""] || _n[n || ""] || _n["".concat(n, "-001")] || _n["001"];
  return a[0];
}
var Si, Qv = new RegExp("^".concat(Ps.source, "*")), eh = new RegExp("".concat(Ps.source, "*$"));
function ne(e, t) {
  return { start: e, end: t };
}
var th = !!String.prototype.startsWith && "_a".startsWith("a", 1), nh = !!String.fromCodePoint, ih = !!Object.fromEntries, ah = !!String.prototype.codePointAt, rh = !!String.prototype.trimStart, oh = !!String.prototype.trimEnd, sh = !!Number.isSafeInteger, lh = sh ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Zi = !0;
try {
  var uh = Ls("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Zi = ((Si = uh.exec("a")) === null || Si === void 0 ? void 0 : Si[0]) === "a";
} catch {
  Zi = !1;
}
var Or = th ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Ki = nh ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var i = "", a = t.length, r = 0, o; a > r; ) {
      if (o = t[r++], o > 1114111)
        throw RangeError(o + " is not a valid code point");
      i += o < 65536 ? String.fromCharCode(o) : String.fromCharCode(((o -= 65536) >> 10) + 55296, o % 1024 + 56320);
    }
    return i;
  }
), Br = (
  // native
  ih ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, a = t; i < a.length; i++) {
        var r = a[i], o = r[0], s = r[1];
        n[o] = s;
      }
      return n;
    }
  )
), Is = ah ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var i = t.length;
    if (!(n < 0 || n >= i)) {
      var a = t.charCodeAt(n), r;
      return a < 55296 || a > 56319 || n + 1 === i || (r = t.charCodeAt(n + 1)) < 56320 || r > 57343 ? a : (a - 55296 << 10) + (r - 56320) + 65536;
    }
  }
), ch = rh ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Qv, "");
  }
), dh = oh ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(eh, "");
  }
);
function Ls(e, t) {
  return new RegExp(e, t);
}
var Ji;
if (Zi) {
  var Ir = Ls("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ji = function(t, n) {
    var i;
    Ir.lastIndex = n;
    var a = Ir.exec(t);
    return (i = a[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Ji = function(t, n) {
    for (var i = []; ; ) {
      var a = Is(t, n);
      if (a === void 0 || Ns(a) || gh(a))
        break;
      i.push(a), n += a >= 65536 ? 2 : 1;
    }
    return Ki.apply(void 0, i);
  };
var fh = (
  /** @class */
  function() {
    function e(t, n) {
      n === void 0 && (n = {}), this.message = t, this.position = { offset: 0, line: 1, column: 1 }, this.ignoreTag = !!n.ignoreTag, this.locale = n.locale, this.requiresOtherClause = !!n.requiresOtherClause, this.shouldParseSkeletons = !!n.shouldParseSkeletons;
    }
    return e.prototype.parse = function() {
      if (this.offset() !== 0)
        throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, e.prototype.parseMessage = function(t, n, i) {
      for (var a = []; !this.isEOF(); ) {
        var r = this.char();
        if (r === 123) {
          var o = this.parseArgument(t, i);
          if (o.err)
            return o;
          a.push(o.val);
        } else {
          if (r === 125 && t > 0)
            break;
          if (r === 35 && (n === "plural" || n === "selectordinal")) {
            var s = this.clonePosition();
            this.bump(), a.push({
              type: de.pound,
              location: ne(s, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(K.UNMATCHED_CLOSING_TAG, ne(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && Qi(this.peek() || 0)) {
            var o = this.parseTag(t, n);
            if (o.err)
              return o;
            a.push(o.val);
          } else {
            var o = this.parseLiteral(t, n);
            if (o.err)
              return o;
            a.push(o.val);
          }
        }
      }
      return { val: a, err: null };
    }, e.prototype.parseTag = function(t, n) {
      var i = this.clonePosition();
      this.bump();
      var a = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>"))
        return {
          val: {
            type: de.literal,
            value: "<".concat(a, "/>"),
            location: ne(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var o = r.val, s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Qi(this.char()))
            return this.error(K.INVALID_TAG, ne(s, this.clonePosition()));
          var u = this.clonePosition(), l = this.parseTagName();
          return a !== l ? this.error(K.UNMATCHED_CLOSING_TAG, ne(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: de.tag,
              value: a,
              children: o,
              location: ne(i, this.clonePosition())
            },
            err: null
          } : this.error(K.INVALID_TAG, ne(s, this.clonePosition())));
        } else
          return this.error(K.UNCLOSED_TAG, ne(i, this.clonePosition()));
      } else
        return this.error(K.INVALID_TAG, ne(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && hh(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var i = this.clonePosition(), a = ""; ; ) {
        var r = this.tryParseQuote(n);
        if (r) {
          a += r;
          continue;
        }
        var o = this.tryParseUnquoted(t, n);
        if (o) {
          a += o;
          continue;
        }
        var s = this.tryParseLeftAngleBracket();
        if (s) {
          a += s;
          continue;
        }
        break;
      }
      var u = ne(i, this.clonePosition());
      return {
        val: { type: de.literal, value: a, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !vh(this.peek() || 0)) ? (this.bump(), "<") : null;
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
        var i = this.char();
        if (i === 39)
          if (this.peek() === 39)
            n.push(39), this.bump();
          else {
            this.bump();
            break;
          }
        else
          n.push(i);
        this.bump();
      }
      return Ki.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), Ki(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(K.EXPECT_ARGUMENT_CLOSING_BRACE, ne(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(K.EMPTY_ARGUMENT, ne(i, this.clonePosition()));
      var a = this.parseIdentifierIfPossible().value;
      if (!a)
        return this.error(K.MALFORMED_ARGUMENT, ne(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(K.EXPECT_ARGUMENT_CLOSING_BRACE, ne(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: de.argument,
              // value does not include the opening and closing braces.
              value: a,
              location: ne(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(K.EXPECT_ARGUMENT_CLOSING_BRACE, ne(i, this.clonePosition())) : this.parseArgumentOptions(t, n, a, i);
        default:
          return this.error(K.MALFORMED_ARGUMENT, ne(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = Ji(this.message, n), a = n + i.length;
      this.bumpTo(a);
      var r = this.clonePosition(), o = ne(t, r);
      return { value: i, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, i, a) {
      var r, o = this.clonePosition(), s = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (s) {
        case "":
          return this.error(K.EXPECT_ARGUMENT_TYPE, ne(o, u));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var l = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var c = this.clonePosition(), d = this.parseSimpleArgStyleIfPossible();
            if (d.err)
              return d;
            var f = dh(d.val);
            if (f.length === 0)
              return this.error(K.EXPECT_ARGUMENT_STYLE, ne(this.clonePosition(), this.clonePosition()));
            var v = ne(c, this.clonePosition());
            l = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var h = ne(a, this.clonePosition());
          if (l && Or(l == null ? void 0 : l.style, "::", 0)) {
            var b = ch(l.style.slice(2));
            if (s === "number") {
              var d = this.parseNumberSkeletonFromString(b, l.styleLocation);
              return d.err ? d : {
                val: { type: de.number, value: i, location: h, style: d.val },
                err: null
              };
            } else {
              if (b.length === 0)
                return this.error(K.EXPECT_DATE_TIME_SKELETON, h);
              var g = b;
              this.locale && (g = Kv(b, this.locale));
              var f = {
                type: Ut.dateTime,
                pattern: g,
                location: l.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? jv(g) : {}
              }, y = s === "date" ? de.date : de.time;
              return {
                val: { type: y, value: i, location: h, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: s === "number" ? de.number : s === "date" ? de.date : de.time,
              value: i,
              location: h,
              style: (r = l == null ? void 0 : l.style) !== null && r !== void 0 ? r : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var p = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(K.EXPECT_SELECT_ARGUMENT_OPTIONS, ne(p, ae({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), E = 0;
          if (s !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(K.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ne(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(K.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, K.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), E = d.val;
          }
          var S = this.tryParsePluralOrSelectOptions(t, s, n, w);
          if (S.err)
            return S;
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var k = ne(a, this.clonePosition());
          return s === "select" ? {
            val: {
              type: de.select,
              value: i,
              options: Br(S.val),
              location: k
            },
            err: null
          } : {
            val: {
              type: de.plural,
              value: i,
              options: Br(S.val),
              offset: E,
              pluralType: s === "plural" ? "cardinal" : "ordinal",
              location: k
            },
            err: null
          };
        }
        default:
          return this.error(K.INVALID_ARGUMENT_TYPE, ne(o, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(K.EXPECT_ARGUMENT_CLOSING_BRACE, ne(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var a = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(K.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, ne(a, this.clonePosition()));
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
      var i = [];
      try {
        i = Wv(t);
      } catch {
        return this.error(K.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Ut.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Zv(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, a) {
      for (var r, o = !1, s = [], u = /* @__PURE__ */ new Set(), l = a.value, c = a.location; ; ) {
        if (l.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(K.EXPECT_PLURAL_ARGUMENT_SELECTOR, K.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = ne(d, this.clonePosition()), l = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(l))
          return this.error(n === "select" ? K.DUPLICATE_SELECT_ARGUMENT_SELECTOR : K.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        l === "other" && (o = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? K.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : K.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, ne(this.clonePosition(), this.clonePosition()));
        var m = this.parseMessage(t + 1, n, i);
        if (m.err)
          return m;
        var h = this.tryParseArgumentClose(v);
        if (h.err)
          return h;
        s.push([
          l,
          {
            value: m.val,
            location: ne(v, this.clonePosition())
          }
        ]), u.add(l), this.bumpSpace(), r = this.parseIdentifierIfPossible(), l = r.value, c = r.location;
      }
      return s.length === 0 ? this.error(n === "select" ? K.EXPECT_SELECT_ARGUMENT_SELECTOR : K.EXPECT_PLURAL_ARGUMENT_SELECTOR, ne(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(K.MISSING_OTHER_CLAUSE, ne(this.clonePosition(), this.clonePosition())) : { val: s, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var i = 1, a = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var r = !1, o = 0; !this.isEOF(); ) {
        var s = this.char();
        if (s >= 48 && s <= 57)
          r = !0, o = o * 10 + (s - 48), this.bump();
        else
          break;
      }
      var u = ne(a, this.clonePosition());
      return r ? (o *= i, lh(o) ? { val: o, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = Is(this.message, t);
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
      if (Or(this.message, t, this.offset())) {
        for (var n = 0; n < t.length; n++)
          this.bump();
        return !0;
      }
      return !1;
    }, e.prototype.bumpUntil = function(t) {
      var n = this.offset(), i = this.message.indexOf(t, n);
      return i >= 0 ? (this.bumpTo(i), !0) : (this.bumpTo(this.message.length), !1);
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
      for (; !this.isEOF() && Ns(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function Qi(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function vh(e) {
  return Qi(e) || e === 47;
}
function hh(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function Ns(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function gh(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function ea(e) {
  e.forEach(function(t) {
    if (delete t.location, Cs(t) || xs(t))
      for (var n in t.options)
        delete t.options[n].location, ea(t.options[n].value);
    else _s(t) && As(t.style) || (Ss(t) || Es(t)) && Yi(t.style) ? delete t.style.location : ks(t) && ea(t.children);
  });
}
function mh(e, t) {
  t === void 0 && (t = {}), t = ae({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new fh(e, t).parse();
  if (n.err) {
    var i = SyntaxError(K[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || ea(n.val), n.val;
}
var Gt;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(Gt || (Gt = {}));
var ai = (
  /** @class */
  function(e) {
    ii(t, e);
    function t(n, i, a) {
      var r = e.call(this, n) || this;
      return r.code = i, r.originalMessage = a, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Lr = (
  /** @class */
  function(e) {
    ii(t, e);
    function t(n, i, a, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(a).join('", "'), '"'), Gt.INVALID_VALUE, r) || this;
    }
    return t;
  }(ai)
), ph = (
  /** @class */
  function(e) {
    ii(t, e);
    function t(n, i, a) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), Gt.INVALID_VALUE, a) || this;
    }
    return t;
  }(ai)
), yh = (
  /** @class */
  function(e) {
    ii(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), Gt.MISSING_VALUE, i) || this;
    }
    return t;
  }(ai)
), Be;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(Be || (Be = {}));
function bh(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== Be.literal || n.type !== Be.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function wh(e) {
  return typeof e == "function";
}
function Pn(e, t, n, i, a, r, o) {
  if (e.length === 1 && kr(e[0]))
    return [
      {
        type: Be.literal,
        value: e[0].value
      }
    ];
  for (var s = [], u = 0, l = e; u < l.length; u++) {
    var c = l[u];
    if (kr(c)) {
      s.push({
        type: Be.literal,
        value: c.value
      });
      continue;
    }
    if (Uv(c)) {
      typeof r == "number" && s.push({
        type: Be.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(a && d in a))
      throw new yh(d, o);
    var f = a[d];
    if ($v(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), s.push({
        type: typeof f == "string" ? Be.literal : Be.object,
        value: f
      });
      continue;
    }
    if (Ss(c)) {
      var v = typeof c.style == "string" ? i.date[c.style] : Yi(c.style) ? c.style.parsedOptions : void 0;
      s.push({
        type: Be.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Es(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : Yi(c.style) ? c.style.parsedOptions : i.time.medium;
      s.push({
        type: Be.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (_s(c)) {
      var v = typeof c.style == "string" ? i.number[c.style] : As(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), s.push({
        type: Be.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (ks(c)) {
      var m = c.children, h = c.value, b = a[h];
      if (!wh(b))
        throw new ph(h, "function", o);
      var g = Pn(m, t, n, i, a, r), y = b(g.map(function(E) {
        return E.value;
      }));
      Array.isArray(y) || (y = [y]), s.push.apply(s, y.map(function(E) {
        return {
          type: typeof E == "string" ? Be.literal : Be.object,
          value: E
        };
      }));
    }
    if (Cs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Lr(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Pn(p.value, t, n, i, a));
      continue;
    }
    if (xs(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new ai(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, Gt.MISSING_INTL_API, o);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Lr(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Pn(p.value, t, n, i, a, f - (c.offset || 0)));
      continue;
    }
  }
  return bh(s);
}
function _h(e, t) {
  return t ? ae(ae(ae({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = ae(ae({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function Sh(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = _h(e[i], t[i]), n;
  }, ae({}, e)) : e;
}
function Ei(e) {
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
function Eh(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: wi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, bi([void 0], n, !1)))();
    }, {
      cache: Ei(e.number),
      strategy: _i.variadic
    }),
    getDateTimeFormat: wi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, bi([void 0], n, !1)))();
    }, {
      cache: Ei(e.dateTime),
      strategy: _i.variadic
    }),
    getPluralRules: wi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, bi([void 0], n, !1)))();
    }, {
      cache: Ei(e.pluralRules),
      strategy: _i.variadic
    })
  };
}
var Ch = (
  /** @class */
  function() {
    function e(t, n, i, a) {
      n === void 0 && (n = e.defaultLocale);
      var r = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(u) {
        var l = r.formatToParts(u);
        if (l.length === 1)
          return l[0].value;
        var c = l.reduce(function(d, f) {
          return !d.length || f.type !== Be.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return Pn(r.ast, r.locales, r.formatters, r.formats, u, void 0, r.message);
      }, this.resolvedOptions = function() {
        var u;
        return {
          locale: ((u = r.resolvedLocale) === null || u === void 0 ? void 0 : u.toString()) || Intl.NumberFormat.supportedLocalesOf(r.locales)[0]
        };
      }, this.getAst = function() {
        return r.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var o = a || {};
        o.formatters;
        var s = Nv(o, ["formatters"]);
        this.ast = e.__parse(t, ae(ae({}, s), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = Sh(e.formats, i), this.formatters = a && a.formatters || Eh(this.formatterCache);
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
    }, e.__parse = mh, e.formats = {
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
), xh = Ch;
const kh = () => {
  const e = /* @__PURE__ */ new Map();
  function t(a) {
    try {
      return !!Intl.NumberFormat.supportedLocalesOf(a).length;
    } catch {
      return !1;
    }
  }
  function n(a) {
    if (!e.get(a)) {
      let r = String(a).replace(/[^a-zA-Z]/g, "-");
      for (; !t(r); )
        r = r.split("-").slice(0, -1).join("-") || "en";
      e.set(a, r);
    }
    return e.get(a);
  }
  return Object.freeze({ getLanguage: n, format: ({ translation: a, language: r, params: o }) => {
    const s = !Object.values(o || {}).find((l) => typeof l == "function"), u = n(r);
    return new xh(a, u, void 0, {
      ignoreTag: s
    }).format(o);
  } });
}, Ah = () => (e, t) => (t.setFinalFormatter(kh()), e), Ph = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, Th = "Set your own", Oh = {
  rules: Ph,
  set_your_own: Th
}, Bh = ["en"], Ih = [...Bh, "en-US"], Lh = {
  en: Oh
}, Rs = Ov().use(Bv()).use(dv()).use(Ah()), Nh = window.location.hostname.startsWith("deploy-preview");
Nh && Rs.use(Tv({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const We = Rs.init({
  availableLanguages: [...Ih],
  language: "en",
  staticData: Lh
}), Rh = (e) => e == null ? !0 : Number(e) >= 0 && new pn(Number(e)).modulo(0.01).toNumber() === 0, Dh = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : We.t("rules.positive_integer"), Vh = (e = 240) => (t) => (t || "").length <= e || We.t("rules.max_length", { limit: e }), Mh = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || We.t("rules.min_length", { limit: e }), Hh = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || We.t("rules.max_value", { limit: e }), Fh = (e = 0, t) => (n) => Number(n) >= e || t || We.t("rules.min_value", { limit: e }), $h = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || We.t("rules.url");
  }
  return !e || We.t("rules.required");
}, Uh = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Gh = (e) => !!e || We.t("rules.required"), jh = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || We.t("rules.email"), zh = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Wh = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || We.t("form_hint_password_complexity"), qh = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, a) => i === t && a !== n);
}, Xh = (e) => (t) => (t == null ? void 0 : t.length) >= e || We.t("rules.array_min_length", { limit: e }), Ds = Se({
  data() {
    return {
      rules: {
        arrayMinLength: Xh,
        domain: Uh,
        email: jh,
        emailName: zh,
        maxlength: Vh,
        maxTwoDecimal: Rh,
        maxValue: Hh,
        minlength: Mh,
        minValue: Fh,
        password: Wh,
        positiveInteger: Dh,
        required: Gh,
        unique: qh,
        url: $h
      }
    };
  }
}), Yh = Se({
  name: "GsInput",
  mixins: [Ds],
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
function Zh(e, t, n, i, a, r) {
  return H(), _e(qo, ee({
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
  }), Mr({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: le(() => [
        Ge(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Vs = /* @__PURE__ */ Ue(Yh, [["render", Zh], ["__scopeId", "data-v-7750213e"]]), Kh = /* @__PURE__ */ Se({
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
    const n = e, i = t, a = $(!1), r = $(null), o = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), s = x(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = o.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${o.format(new Date(c[c.length - 1]))}`;
    });
    function u(c) {
      a.value = c, r.value = null;
    }
    function l(c) {
      if (Array.isArray(c) && c.length < 2) {
        r.value = c;
        return;
      }
      i("update:modelValue", c), u(!1);
    }
    return (c, d) => (H(), _e(Sa, {
      "model-value": a.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: le(({ props: f }) => [
        O(qo, ee({ ...c.$attrs, ...f }, {
          "model-value": s.value,
          "hide-details": c.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": c.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => v || i("update:modelValue", c.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: le(() => [
        O(Xo, {
          "model-value": r.value ?? c.modelValue,
          range: c.range,
          min: c.min,
          max: c.max,
          "allowed-dates": c.allowedDates,
          "onUpdate:modelValue": l
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), Jh = { class: "gs-action-button__label" }, Qh = { class: "gs-action-button__item-content" }, eg = { class: "gs-action-button__item-text" }, tg = { class: "gs-action-button__item-title" }, ng = { class: "gs-action-button__item-description" }, ig = /* @__PURE__ */ Se({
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
    var o;
    const n = e, i = t, a = (o = Rr()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function r(s, u) {
      s.to && a && a.push(s.to), i("select", s, u);
    }
    return (s, u) => (H(), _e(ke(Sa), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: le(({ props: l }) => [
        O(ke(wt), ee(l, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: le(() => [
            O(ke(Le), { size: "20" }, {
              default: le(() => u[0] || (u[0] = [
                dt("mdi-plus")
              ])),
              _: 1
            })
          ]),
          append: le(() => [
            O(ke(Le), { size: "20" }, {
              default: le(() => u[1] || (u[1] = [
                dt("mdi-chevron-down")
              ])),
              _: 1
            })
          ]),
          default: le(() => [
            P("span", Jh, fe(n.label), 1)
          ]),
          _: 2
        }, 1040, ["class", "style", "disabled"])
      ]),
      default: le(() => [
        O(ke(lc), {
          class: "gs-action-button__menu",
          style: ie(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: le(() => [
            (H(!0), J(we, null, St(n.items, (l, c) => (H(), _e(ke(Li), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(l, c)
            }, {
              default: le(() => [
                P("div", Qh, [
                  O(ke(Le), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: le(() => [
                      dt(fe(l.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  P("div", eg, [
                    P("span", tg, fe(l.title), 1),
                    P("span", ng, fe(l.text), 1)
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
}), ag = /* @__PURE__ */ Ue(ig, [["__scopeId", "data-v-b5e0b226"]]), rg = ["aria-disabled", "aria-label"], og = /* @__PURE__ */ Se({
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
    const n = e, i = t, a = x(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), r = (o) => {
      n.disabled || i("click", o);
    };
    return (o, s) => (H(), J("div", {
      "aria-disabled": o.disabled,
      "aria-label": o.ariaLabel,
      class: G(a.value),
      style: ie({
        padding: o.padding,
        width: o.width,
        height: o.height
      }),
      role: "button",
      onClick: r
    }, [
      Ge(o.$slots, "default", {}, void 0, !0)
    ], 14, rg));
  }
}), ta = /* @__PURE__ */ Ue(og, [["__scopeId", "data-v-cc98c1b9"]]), sg = { class: "gs-tooltip" }, lg = { class: "gs-tooltip__popup" }, ug = /* @__PURE__ */ Se({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = x(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = x(() => t.placement || "top");
    return (a, r) => (H(), J("div", sg, [
      O(od, {
        class: G([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !0,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2"
      }, {
        activator: le(({ props: o }) => [
          a.$slots.activator ? Ge(a.$slots, "activator", {
            key: 0,
            props: o
          }, void 0, !0) : (H(), J("div", ee({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            O(Le, {
              icon: "mdi-information-outline",
              size: a.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: le(() => [
          P("div", lg, fe(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Ms = /* @__PURE__ */ Ue(ug, [["__scopeId", "data-v-f2322950"]]), cg = { class: "gs-preset-input" }, dg = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, fg = { class: "gs-preset-input__card-content" }, vg = { class: "gs-preset-input__card-label" }, hg = { class: "gs-preset-input__card-value" }, gg = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, mg = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, pg = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, yg = /* @__PURE__ */ Se({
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
    const { t: n } = Iv(), i = e, a = x(() => i.presets.findIndex((c) => c.value === i.modelValue)), r = $(!1);
    kt(() => {
      r.value = i.modelValue ? a.value === -1 : !1;
    });
    const o = t;
    function s(c) {
      const d = typeof c == "number" ? c : Number(c);
      o("update:model-value", d);
    }
    function u(c) {
      r.value = !1, o("update:model-value", i.presets[c].value);
    }
    function l() {
      r.value = !0, o("update:model-value", 0);
    }
    return (c, d) => (H(), J("div", cg, [
      P("div", dg, [
        (H(!0), J(we, null, St(i.presets, (f, v) => (H(), _e(ta, {
          key: f.value,
          "aria-label": f.label,
          selected: a.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => u(v)
        }, {
          default: le(() => [
            P("div", fg, [
              P("div", vg, [
                dt(fe(f.label) + " ", 1),
                f.info ? (H(), _e(Ms, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Ie("", !0)
              ]),
              P("div", hg, fe(i.prefix || "") + fe(f.value) + fe(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        O(ta, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: l
        }, {
          default: le(() => [
            P("div", gg, [
              P("div", mg, fe(ke(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (H(), J("div", pg, [
        O(Vs, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": s
        }, Mr({ _: 2 }, [
          c.prependInner ? {
            name: "prepend-inner",
            fn: le(() => [
              P("strong", null, fe(c.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Ie("", !0)
    ]));
  }
}), bg = /* @__PURE__ */ Ue(yg, [["__scopeId", "data-v-4fa71879"]]), wg = {
  key: 0,
  class: "simple-table__loading"
}, _g = { class: "simple-table__header" }, Sg = ["aria-hidden"], Eg = {
  key: 2,
  class: "simple-table__empty"
}, Cg = /* @__PURE__ */ Se({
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
    const n = e, i = t, a = x(() => ({
      "--simple-table-min-height": n.minHeight
    })), r = (o) => {
      n.rowsClickable && i("row-click", o);
    };
    return (o, s) => (H(), J("div", {
      class: G(["simple-table", { "simple-table--clickable": o.rowsClickable }]),
      style: ie(a.value)
    }, [
      o.loading ? (H(), J("div", wg, [
        (H(!0), J(we, null, St(o.skeletonRowCount, (u) => (H(), _e(ad, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : o.items.length ? (H(), J(we, { key: 1 }, [
        P("div", _g, [
          (H(!0), J(we, null, St(o.columns, (u) => (H(), J("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, fe(u.label), 9, Sg))), 128))
        ]),
        (H(!0), J(we, null, St(o.items, (u) => (H(), _e(zn(o.rowsClickable ? "button" : "div"), ee({
          key: u.key,
          class: "simple-table__row",
          ref_for: !0
        }, o.rowsClickable ? { type: "button" } : {}, {
          onClick: (l) => r(u)
        }), {
          default: le(() => [
            Ge(o.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (H(), J("div", Eg, [
        Ge(o.$slots, "empty")
      ]))
    ], 6));
  }
}), xg = {
  key: 1,
  class: "gs-layout-card__description"
}, kg = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ag = {
  key: 1,
  class: "gs-layout-card__body"
}, Pg = {
  key: 2,
  class: "gs-layout-card__footer"
}, Tg = /* @__PURE__ */ Se({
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
    const t = e, n = Ws(), i = qs(), a = x(() => [
      "gs-layout-card",
      `gs-layout-card--${t.variant}`,
      `gs-layout-card--padding-${t.padding}`,
      {
        "gs-layout-card--flush-mobile": t.flushOnMobile,
        "gs-layout-card--stretch": t.stretch,
        "gs-layout-card--gap-md": t.contentGap === "md",
        "gs-layout-card--has-footer": !!i.footer
      },
      n.class
    ]), r = x(() => {
      const o = { ...n };
      return delete o.class, o;
    });
    return (o, s) => (H(), J("section", ee({ class: a.value }, r.value), [
      o.title || o.description || o.$slots.header || o.$slots.actions ? (H(), J("header", {
        key: 0,
        class: G([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        Ge(o.$slots, "header", {}, () => [
          P("div", {
            class: G([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": o.description }
            ])
          }, [
            o.title ? (H(), _e(zn(o.titleTag), {
              key: 0,
              class: G(["gs-layout-card__title", `gs-layout-card__title--${o.titleSize}`])
            }, {
              default: le(() => [
                dt(fe(o.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Ie("", !0),
            o.description ? (H(), J("p", xg, fe(o.description), 1)) : Ie("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (H(), J("div", kg, [
          Ge(o.$slots, "actions", {}, void 0, !0)
        ])) : Ie("", !0)
      ], 2)) : Ie("", !0),
      o.$slots.default ? (H(), J("div", Ag, [
        Ge(o.$slots, "default", {}, void 0, !0)
      ])) : Ie("", !0),
      o.$slots.footer ? (H(), J("div", Pg, [
        Ge(o.$slots, "footer", {}, void 0, !0)
      ])) : Ie("", !0)
    ], 16));
  }
}), Og = /* @__PURE__ */ Ue(Tg, [["__scopeId", "data-v-184a34e0"]]), Bg = {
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
}, Ig = Xs({
  icons: {
    defaultSet: "mdi",
    aliases: tu,
    sets: {
      mdi: nu
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Bg
    }
  }
});
function Lg(e) {
  e.use(Lv, { tolgee: We }).use(Ig);
}
const Ng = {
  GsButton: pd,
  GsAlertBar: hd,
  GsFilter: Pd,
  GsTabs: Ld,
  GsTag: Dd,
  GsDivider: Md,
  GsInput: Vs,
  GsDateInput: Kh,
  RulesMixin: Ds,
  GsActionButton: ag,
  GsActionCard: ta,
  GsTooltip: Ms,
  GsPresetInput: bg,
  GsSimpleTable: Cg,
  GsLayoutCard: Og
}, Mg = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Lg(e);
    for (const [t, n] of Object.entries(Ng))
      e.component(t, n);
  }
};
export {
  ag as GsActionButton,
  ta as GsActionCard,
  hd as GsAlertBar,
  pd as GsButton,
  Kh as GsDateInput,
  Md as GsDivider,
  Pd as GsFilter,
  Vs as GsInput,
  Og as GsLayoutCard,
  bg as GsPresetInput,
  Cg as GsSimpleTable,
  Ld as GsTabs,
  Dd as GsTag,
  Ms as GsTooltip,
  Ds as RulesMixin,
  Mg as default
};
