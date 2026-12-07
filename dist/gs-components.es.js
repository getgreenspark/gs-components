import { reactive as Rt, watchEffect as yt, toRef as R, shallowRef as le, capitalize as qr, Fragment as me, warn as Xn, getCurrentInstance as Xr, inject as Se, computed as E, provide as nt, ref as G, unref as xe, defineComponent as ke, h as gn, camelize as Yr, onBeforeUnmount as it, watch as ae, readonly as sa, onScopeDispose as at, effectScope as la, toRaw as ge, TransitionGroup as ua, Transition as Dt, createVNode as T, mergeProps as q, toRefs as rl, createElementVNode as P, normalizeStyle as te, normalizeClass as $, toValue as mt, isRef as Pi, onBeforeMount as mn, nextTick as je, withDirectives as lt, vShow as yn, onMounted as kt, useId as Xt, onUpdated as ol, Text as sl, resolveDynamicComponent as Yn, toDisplayString as be, Teleport as ll, onDeactivated as ul, cloneVNode as cl, createTextVNode as It, createElementBlock as oe, openBlock as W, createCommentVNode as Be, createBlock as Le, withCtx as pe, renderSlot as Ke, renderList as Bt, onUnmounted as Zr, createSlots as Kr, useAttrs as dl, useSlots as fl } from "vue";
import { createVuetify as vl } from "vuetify";
function D(e, t) {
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
const he = D({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Re = typeof window < "u", ca = Re && "IntersectionObserver" in window;
function Oa(e, t, n) {
  hl(e, t), t.set(e, n);
}
function hl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ia(e, t, n) {
  return e.set(Jr(e, t), n), n;
}
function ft(e, t) {
  return e.get(Jr(e, t));
}
function Jr(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Qr(e, t, n) {
  const i = t.length - 1;
  if (i < 0) return e === void 0 ? n : e;
  for (let a = 0; a < i; a++) {
    if (e == null)
      return n;
    e = e[t[a]];
  }
  return e == null || e[t[i]] === void 0 ? n : e[t[i]];
}
function pn(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((i) => pn(e[i], t[i]));
}
function gl(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Qr(e, t.split("."), n));
}
function nn(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const a = t(e, n);
    return typeof a > "u" ? n : a;
  }
  if (typeof t == "string") return gl(e, t, n);
  if (Array.isArray(t)) return Qr(e, t, n);
  if (typeof t != "function") return n;
  const i = t(e, n);
  return typeof i > "u" ? n : i;
}
function eo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, i) => t + i);
}
function Q(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function Ai(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Ba(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function ml(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const La = Object.freeze({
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
function li(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function to(e, t) {
  const n = {};
  for (const i of t)
    Object.prototype.hasOwnProperty.call(e, i) && (n[i] = e[i]);
  return n;
}
function Na(e, t, n) {
  const i = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((o) => o instanceof RegExp ? o.test(r) : o === r) ? i[r] = e[r] : a[r] = e[r];
  return [i, a];
}
function We(e, t) {
  const n = {
    ...e
  };
  return t.forEach((i) => delete n[i]), n;
}
const no = /^on[^a-z]/, io = (e) => no.test(e), yl = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function pl(e) {
  const [t, n] = Na(e, [no]), i = We(t, yl), [a, r] = Na(n, ["class", "style", "id", /^data-/]);
  return Object.assign(a, t), Object.assign(r, i), [a, r];
}
function Fe(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function un(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function Ra(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function bl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const n = [];
  let i = 0;
  for (; i < e.length; )
    n.push(e.substr(i, t)), i += t;
  return n;
}
function Ut() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const i = {};
  for (const a in e)
    i[a] = e[a];
  for (const a in t) {
    const r = e[a], o = t[a];
    if (Ba(r) && Ba(o)) {
      i[a] = Ut(r, o, n);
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
function ao(e) {
  return e.map((t) => t.type === me ? ao(t.children) : t).flat();
}
function Lt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Lt.cache.has(e)) return Lt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Lt.cache.set(e, t), t;
}
Lt.cache = /* @__PURE__ */ new Map();
function rn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => rn(e, n)).flat(1);
  if (t.suspense)
    return rn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => rn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return rn(e, t.component.subTree).flat(1);
  }
  return [];
}
var Ht = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap();
class wl {
  constructor(t) {
    Oa(this, Ht, []), Oa(this, Ot, 0), this.size = t;
  }
  get isFull() {
    return ft(Ht, this).length === this.size;
  }
  push(t) {
    ft(Ht, this)[ft(Ot, this)] = t, Ia(Ot, this, (ft(Ot, this) + 1) % this.size);
  }
  values() {
    return ft(Ht, this).slice(ft(Ot, this)).concat(ft(Ht, this).slice(0, ft(Ot, this)));
  }
  clear() {
    ft(Ht, this).length = 0, Ia(Ot, this, 0);
  }
}
function da(e) {
  const t = Rt({});
  yt(() => {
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
function Ln(e, t) {
  return e.includes(t);
}
function ro(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const $e = () => [Function, Array];
function Da(e, t) {
  return t = "on" + qr(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function oo(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  if (Array.isArray(e))
    for (const a of e)
      a(...n);
  else typeof e == "function" && e(...n);
}
function Ti(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((i) => `${i}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function so(e, t, n) {
  let i, a = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    a += r, i = e[a];
  while ((!i || i.offsetParent == null || !((n == null ? void 0 : n(i)) ?? !0)) && a < e.length && a >= 0);
  return i;
}
function ln(e, t) {
  var i, a, r, o;
  const n = Ti(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((i = n[0]) == null || i.focus());
  else if (t === "first")
    (a = n[0]) == null || a.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (o = n[t]) == null || o.focus();
  else {
    const s = so(n, t);
    s ? s.focus() : ln(e, t === "next" ? "first" : "last");
  }
}
function Sl(e, t) {
  if (!(Re && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function _l(e, t) {
  if (!Re || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Cl(e, t) {
  const n = e.clientX, i = e.clientY, a = t.getBoundingClientRect(), r = a.left, o = a.top, s = a.right, u = a.bottom;
  return n >= r && n <= s && i >= o && i <= u;
}
function Nn() {
  const e = le(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => ml(e.value)
  }), t;
}
function El(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
const lo = ["top", "bottom"], xl = ["start", "end", "left", "right"];
function Oi(e, t) {
  let [n, i] = e.split(" ");
  return i || (i = Ln(lo, n) ? "start" : Ln(xl, n) ? "top" : "center"), {
    side: Va(n, t),
    align: Va(i, t)
  };
}
function Va(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function ui(e) {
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
function ci(e) {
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
function Ma(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Ha(e) {
  return Ln(lo, e.side) ? "y" : "x";
}
class st {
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
function Fa(e, t) {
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
function uo(e) {
  return Array.isArray(e) ? new st({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function kl(e) {
  if (e === document.documentElement)
    return visualViewport ? new st({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new st({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new st({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function fa(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), i = n.transform;
  if (i) {
    let a, r, o, s, u;
    if (i.startsWith("matrix3d("))
      a = i.slice(9, -1).split(/, /), r = Number(a[0]), o = Number(a[5]), s = Number(a[12]), u = Number(a[13]);
    else if (i.startsWith("matrix("))
      a = i.slice(7, -1).split(/, /), r = Number(a[0]), o = Number(a[3]), s = Number(a[4]), u = Number(a[5]);
    else
      return new st(t);
    const l = n.transformOrigin, c = t.x - s - (1 - r) * parseFloat(l), d = t.y - u - (1 - o) * parseFloat(l.slice(l.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, v = o ? t.height / o : e.offsetHeight + 1;
    return new st({
      x: c,
      y: d,
      width: f,
      height: v
    });
  } else
    return new st(t);
}
function Gt(e, t, n) {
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
const kn = /* @__PURE__ */ new WeakMap();
function Pl(e, t) {
  Object.keys(t).forEach((n) => {
    if (io(n)) {
      const i = ro(n), a = kn.get(e);
      if (t[n] == null)
        a == null || a.forEach((r) => {
          const [o, s] = r;
          o === i && (e.removeEventListener(i, s), a.delete(r));
        });
      else if (!a || ![...a].some((r) => r[0] === i && r[1] === t[n])) {
        e.addEventListener(i, t[n]);
        const r = a || /* @__PURE__ */ new Set();
        r.add([i, t[n]]), kn.has(e) || kn.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Al(e, t) {
  Object.keys(t).forEach((n) => {
    if (io(n)) {
      const i = ro(n), a = kn.get(e);
      a == null || a.forEach((r) => {
        const [o, s] = r;
        o === i && (e.removeEventListener(i, s), a.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const Ft = 2.4, $a = 0.2126729, Ua = 0.7151522, Ga = 0.072175, Tl = 0.55, Ol = 0.58, Il = 0.57, Bl = 0.62, _n = 0.03, ja = 1.45, Ll = 5e-4, Nl = 1.25, Rl = 1.25, Dl = 0.078, za = 12.82051282051282, Cn = 0.06, Vl = 1e-3;
function Wa(e, t) {
  const n = (e.r / 255) ** Ft, i = (e.g / 255) ** Ft, a = (e.b / 255) ** Ft, r = (t.r / 255) ** Ft, o = (t.g / 255) ** Ft, s = (t.b / 255) ** Ft;
  let u = n * $a + i * Ua + a * Ga, l = r * $a + o * Ua + s * Ga;
  if (u <= _n && (u += (_n - u) ** ja), l <= _n && (l += (_n - l) ** ja), Math.abs(l - u) < Ll) return 0;
  let c;
  if (l > u) {
    const d = (l ** Tl - u ** Ol) * Nl;
    c = d < Vl ? 0 : d < Dl ? d - d * za * Cn : d - Cn;
  } else {
    const d = (l ** Bl - u ** Il) * Rl;
    c = d > -1e-3 ? 0 : d > -0.078 ? d - d * za * Cn : d + Cn;
  }
  return c * 100;
}
function Nt(e) {
  Xn(`Vuetify: ${e}`);
}
function co(e) {
  Xn(`Vuetify error: ${e}`);
}
function Ml(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, Xn(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
function Ii(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Hl(e) {
  return Ii(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const qa = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, Fl = {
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
  hsl: (e, t, n, i) => Xa({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsla: (e, t, n, i) => Xa({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsv: (e, t, n, i) => cn({
    h: e,
    s: t,
    v: n,
    a: i
  }),
  hsva: (e, t, n, i) => cn({
    h: e,
    s: t,
    v: n,
    a: i
  })
};
function on(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && Nt(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && qa.test(e)) {
    const {
      groups: t
    } = e.match(qa), {
      fn: n,
      values: i
    } = t, a = i.split(/,\s*|\s*\/\s*|\s+/).map((r, o) => r.endsWith("%") || // unitless slv are %
    o > 0 && o < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return Fl[n](...a);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((i) => i + i).join("") : [6, 8].includes(t.length) || Nt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Nt(`'${e}' is not a valid hex(a) color`), $l(t);
  } else if (typeof e == "object") {
    if (li(e, ["r", "g", "b"]))
      return e;
    if (li(e, ["h", "s", "l"]))
      return cn(fo(e));
    if (li(e, ["h", "s", "v"]))
      return cn(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function cn(e) {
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
function Xa(e) {
  return cn(fo(e));
}
function fo(e) {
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
function $l(e) {
  e = Ul(e);
  let [t, n, i, a] = bl(e, 2).map((r) => parseInt(r, 16));
  return a = a === void 0 ? a : a / 255, {
    r: t,
    g: n,
    b: i,
    a
  };
}
function Ul(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = Ra(Ra(e, 6), 8, "F")), e;
}
function Gl(e) {
  const t = Math.abs(Wa(on(0), on(e)));
  return Math.abs(Wa(on(16777215), on(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Pe(e, t) {
  const n = Xr();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function ct() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Pe(e).type;
  return Lt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function jl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Pe("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const Rn = Symbol.for("vuetify:defaults");
function va() {
  const e = Se(Rn);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ha(e, t) {
  const n = va(), i = G(e), a = E(() => {
    if (xe(t == null ? void 0 : t.disabled)) return n.value;
    const o = xe(t == null ? void 0 : t.scoped), s = xe(t == null ? void 0 : t.reset), u = xe(t == null ? void 0 : t.root);
    if (i.value == null && !(o || s || u)) return n.value;
    let l = Ut(i.value, {
      prev: n.value
    });
    if (o) return l;
    if (s || u) {
      const c = Number(s || 1 / 0);
      for (let d = 0; d <= c && !(!l || !("prev" in l)); d++)
        l = l.prev;
      return l && typeof u == "string" && u in l && (l = Ut(Ut(l, {
        prev: l
      }), l[u])), l;
    }
    return l.prev ? Ut(l.prev, l) : l;
  });
  return nt(Rn, a), a;
}
function zl(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Lt(t)] < "u");
}
function Wl() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : va();
  const i = Pe("useDefaults");
  if (t = t ?? i.type.name ?? i.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const a = E(() => {
    var u;
    return (u = n.value) == null ? void 0 : u[e._as ?? t];
  }), r = new Proxy(e, {
    get(u, l) {
      var v, g, h, b;
      const c = Reflect.get(u, l);
      if (l === "class" || l === "style")
        return [(v = a.value) == null ? void 0 : v[l], c].filter((m) => m != null);
      if (zl(i.vnode, l)) return c;
      const d = (g = a.value) == null ? void 0 : g[l];
      if (d !== void 0) return d;
      const f = (b = (h = n.value) == null ? void 0 : h.global) == null ? void 0 : b[l];
      return f !== void 0 ? f : c;
    }
  }), o = le();
  yt(() => {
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
    const u = jl(Rn, i);
    nt(Rn, E(() => o.value ? Ut((u == null ? void 0 : u.value) ?? {}, o.value) : u == null ? void 0 : u.value));
  }
  return {
    props: r,
    provideSubDefaults: s
  };
}
function bn(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Nt("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = D(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(i) {
      return to(i, t);
    }, e.props._as = String, e.setup = function(i, a) {
      const r = va();
      if (!r.value) return e._setup(i, a);
      const {
        props: o,
        provideSubDefaults: s
      } = Wl(i, i._as ?? e.name, r), u = e._setup(o, a);
      return s(), u;
    };
  }
  return e;
}
function Z() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? bn : ke)(t);
}
function ga(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return Z()({
    name: n ?? qr(Yr(e.replace(/__/g, "-"))),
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
        return gn(i.tag, {
          class: [e, i.class],
          style: i.style
        }, (o = r.default) == null ? void 0 : o.call(r));
      };
    }
  });
}
function vo(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const Dn = "cubic-bezier(0.4, 0, 0.2, 1)", ql = "cubic-bezier(0.0, 0, 0.2, 1)", Xl = "cubic-bezier(0.4, 0, 1, 1)";
function Yl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? Zl(e) : ma(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function Vn(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (ma(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function ma(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function Zl(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function Kl(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ne(e) {
  const t = Pe("useRender");
  t.render = e;
}
function Jl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = Nn(), i = G();
  if (Re) {
    const a = new ResizeObserver((r) => {
      r.length && (t === "content" ? i.value = r[0].contentRect : i.value = r[0].target.getBoundingClientRect());
    });
    it(() => {
      a.disconnect();
    }), ae(() => n.el, (r, o) => {
      o && (a.unobserve(o), i.value = void 0), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: sa(i)
  };
}
function jt(e, t) {
  let n;
  function i() {
    n = la(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), i();
    }) : t());
  }
  ae(e, (a) => {
    a && !n ? i() : a || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), at(() => {
    n == null || n.stop();
  });
}
function we(e, t, n) {
  let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = Pe("useProxiedModel"), o = G(e[t] !== void 0 ? e[t] : n), s = Lt(t), l = s !== t ? E(() => {
    var d, f, v, g;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(s)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (g = r.vnode.props) != null && g.hasOwnProperty(`onUpdate:${s}`)));
  }) : E(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  jt(() => !l.value, () => {
    ae(() => e[t], (d) => {
      o.value = d;
    });
  });
  const c = E({
    get() {
      const d = e[t];
      return i(l.value ? d : o.value);
    },
    set(d) {
      const f = a(d), v = ge(l.value ? e[t] : o.value);
      v === f || i(v) === d || (o.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => l.value ? e[t] : o.value
  }), c;
}
const ho = Symbol.for("vuetify:locale");
function Yt() {
  const e = Se(ho);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function Vt() {
  const e = Se(ho);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const Bi = Symbol.for("vuetify:theme"), De = D({
  theme: String
}, "theme");
function Ue(e) {
  Pe("provideTheme");
  const t = Se(Bi, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), i = R(() => t.themes.value[n.value]), a = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: i,
    themeClasses: a
  };
  return nt(Bi, r), r;
}
function Ql() {
  Pe("useTheme");
  const e = Se(Bi, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const Xe = D({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), eu = D({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function Ge(e, t, n) {
  return Z()({
    name: e,
    props: eu({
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
        const s = i.group ? ua : Dt;
        return gn(s, {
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
function go(e, t) {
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
      const o = i.group ? ua : Dt;
      return () => gn(o, {
        name: i.disabled ? "" : e,
        css: !i.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...i.disabled ? {} : t
      }, r.default);
    }
  });
}
function mo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", i = Yr(`offset-${n}`);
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
const tu = D({
  target: [Object, Array]
}, "v-dialog-transition"), di = /* @__PURE__ */ new WeakMap(), nu = Z()({
  name: "VDialogTransition",
  props: tu(),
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
        await new Promise((g) => requestAnimationFrame(g)), await new Promise((g) => requestAnimationFrame(g)), a.style.visibility = "";
        const o = Za(e.target, a), {
          x: s,
          y: u,
          sx: l,
          sy: c,
          speed: d
        } = o;
        di.set(a, o);
        const f = Gt(a, [{
          transform: `translate(${s}px, ${u}px) scale(${l}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: ql
        });
        (v = Ya(a)) == null || v.forEach((g) => {
          Gt(g, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: Dn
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
        await new Promise((g) => requestAnimationFrame(g));
        let o;
        !di.has(a) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? o = Za(e.target, a) : o = di.get(a);
        const {
          x: s,
          y: u,
          sx: l,
          sy: c,
          speed: d
        } = o;
        Gt(a, [{}, {
          transform: `translate(${s}px, ${u}px) scale(${l}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: Xl
        }).finished.then(() => r()), (v = Ya(a)) == null || v.forEach((g) => {
          Gt(g, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: Dn
          });
        });
      },
      onAfterLeave(a) {
        a.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? T(Dt, q({
      name: "dialog-transition"
    }, i, {
      css: !1
    }), n) : T(Dt, {
      name: "dialog-transition"
    }, n);
  }
});
function Ya(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function Za(e, t) {
  const n = uo(e), i = fa(t), [a, r] = getComputedStyle(t).transformOrigin.split(" ").map((m) => parseFloat(m)), [o, s] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let u = n.left + n.width / 2;
  o === "left" || s === "left" ? u -= n.width / 2 : (o === "right" || s === "right") && (u += n.width / 2);
  let l = n.top + n.height / 2;
  o === "top" || s === "top" ? l -= n.height / 2 : (o === "bottom" || s === "bottom") && (l += n.height / 2);
  const c = n.width / i.width, d = n.height / i.height, f = Math.max(1, c, d), v = c / f || 0, g = d / f || 0, h = i.width * i.height / (window.innerWidth * window.innerHeight), b = h > 0.12 ? Math.min(1.5, (h - 0.12) * 10 + 1) : 1;
  return {
    x: u - (a + i.left),
    y: l - (r + i.top),
    sx: v,
    sy: g,
    speed: b
  };
}
Ge("fab-transition", "center center", "out-in");
Ge("dialog-bottom-transition");
Ge("dialog-top-transition");
const iu = Ge("fade-transition");
Ge("scale-transition");
Ge("scroll-x-transition");
Ge("scroll-x-reverse-transition");
Ge("scroll-y-transition");
Ge("scroll-y-reverse-transition");
Ge("slide-x-transition");
Ge("slide-x-reverse-transition");
const yo = Ge("slide-y-transition");
Ge("slide-y-reverse-transition");
const au = go("expand-transition", mo()), ru = go("expand-x-transition", mo("", !0)), ou = D({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), ze = Z(!1)({
  name: "VDefaultsProvider",
  props: ou(),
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
    } = rl(e);
    return ha(i, {
      reset: r,
      root: o,
      scoped: s,
      disabled: a
    }), () => {
      var u;
      return (u = n.default) == null ? void 0 : u.call(n);
    };
  }
}), Pt = D({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function At(e) {
  return {
    dimensionStyles: E(() => {
      const n = {}, i = Q(e.height), a = Q(e.maxHeight), r = Q(e.maxWidth), o = Q(e.minHeight), s = Q(e.minWidth), u = Q(e.width);
      return i != null && (n.height = i), a != null && (n.maxHeight = a), r != null && (n.maxWidth = r), o != null && (n.minHeight = o), s != null && (n.minWidth = s), u != null && (n.width = u), n;
    })
  };
}
function su(e) {
  return {
    aspectStyles: E(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const po = D({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...he(),
  ...Pt()
}, "VResponsive"), Ka = Z()({
  name: "VResponsive",
  props: po(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: i
    } = su(e), {
      dimensionStyles: a
    } = At(e);
    return ne(() => {
      var r;
      return P("div", {
        class: $(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([a.value, e.style])
      }, [P("div", {
        class: "v-responsive__sizer",
        style: te(i.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && P("div", {
        class: $(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function ya(e) {
  return da(() => {
    const t = mt(e), n = [], i = {};
    if (t.background)
      if (Ii(t.background)) {
        if (i.backgroundColor = t.background, !t.text && Hl(t.background)) {
          const a = on(t.background);
          if (a.a == null || a.a === 1) {
            const r = Gl(a);
            i.color = r, i.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (Ii(t.text) ? (i.color = t.text, i.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: i
    };
  });
}
function Et(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = ya(() => ({
    text: mt(e)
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
  } = ya(() => ({
    background: mt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const pt = D({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function bt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return {
    roundedClasses: E(() => {
      const i = Pi(e) ? e.value : e.rounded, a = Pi(e) ? e.value : e.tile, r = [];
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
const Zn = D({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), rt = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: i,
    disabled: a,
    group: r,
    ...o
  } = e, {
    component: s = r ? ua : Dt,
    ...u
  } = Ai(i) ? i : {};
  let l;
  return Ai(i) ? l = q(u, JSON.parse(JSON.stringify({
    disabled: a,
    group: r
  })), o) : l = q({
    name: a || !i ? "" : i
  }, o), gn(s, l, n);
};
function lu(e, t) {
  if (!ca) return;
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
    a && (!n.quiet || l.init) && (!n.once || c || l.init) && a(c, s, u), c && n.once ? bo(e, t) : l.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: o
  }, o.observe(e);
}
function bo(e, t) {
  var i;
  const n = (i = e._observe) == null ? void 0 : i[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const Mn = {
  mounted: lu,
  unmounted: bo
}, uu = D({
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
  ...po(),
  ...he(),
  ...pt(),
  ...Zn()
}, "VImg"), cu = Z()({
  name: "VImg",
  directives: {
    vIntersect: Mn
  },
  props: uu(),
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
    } = et(() => e.color), {
      roundedClasses: o
    } = bt(e), s = Pe("VImg"), u = le(""), l = G(), c = le(e.eager ? "loading" : "idle"), d = le(), f = le(), v = E(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), g = E(() => v.value.aspect || d.value / f.value || 0);
    ae(() => e.src, () => {
      h(c.value !== "idle");
    }), ae(g, (C, A) => {
      !C && A && l.value && w(l.value);
    }), mn(() => h());
    function h(C) {
      if (!(e.eager && C) && !(ca && !C && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const A = new Image();
          A.src = v.value.lazySrc, w(A, null);
        }
        v.value.src && je(() => {
          var A;
          n("loadstart", ((A = l.value) == null ? void 0 : A.currentSrc) || v.value.src), setTimeout(() => {
            var x;
            if (!s.isUnmounted)
              if ((x = l.value) != null && x.complete) {
                if (l.value.naturalWidth || m(), c.value === "error") return;
                g.value || w(l.value, null), c.value === "loading" && b();
              } else
                g.value || w(l.value), y();
          });
        });
      }
    }
    function b() {
      var C;
      s.isUnmounted || (y(), w(l.value), c.value = "loaded", n("load", ((C = l.value) == null ? void 0 : C.currentSrc) || v.value.src));
    }
    function m() {
      var C;
      s.isUnmounted || (c.value = "error", n("error", ((C = l.value) == null ? void 0 : C.currentSrc) || v.value.src));
    }
    function y() {
      const C = l.value;
      C && (u.value = C.currentSrc || C.src);
    }
    let p = -1;
    it(() => {
      clearTimeout(p);
    });
    function w(C) {
      let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const x = () => {
        if (clearTimeout(p), s.isUnmounted) return;
        const {
          naturalHeight: _,
          naturalWidth: L
        } = C;
        _ || L ? (d.value = L, f.value = _) : !C.complete && c.value === "loading" && A != null ? p = window.setTimeout(x, A) : (C.currentSrc.endsWith(".svg") || C.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      x();
    }
    const k = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), S = () => {
      var x;
      if (!v.value.src || c.value === "idle") return null;
      const C = P("img", {
        class: $(["v-img__img", k.value]),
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
        onError: m
      }, null), A = (x = i.sources) == null ? void 0 : x.call(i);
      return T(rt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [lt(A ? P("picture", {
          class: "v-img__picture"
        }, [A, C]) : C, [[yn, c.value === "loaded"]])]
      });
    }, I = () => T(rt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && P("img", {
        class: $(["v-img__img", "v-img__img--preload", k.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), O = () => i.placeholder ? T(rt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !i.error) && P("div", {
        class: "v-img__placeholder"
      }, [i.placeholder()])]
    }) : null, N = () => i.error ? T(rt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && P("div", {
        class: "v-img__error"
      }, [i.error()])]
    }) : null, F = () => e.gradient ? P("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, V = le(!1);
    {
      const C = ae(g, (A) => {
        A && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            V.value = !0;
          });
        }), C());
      });
    }
    return ne(() => {
      const C = Ka.filterProps(e);
      return lt(T(Ka, q({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !V.value
        }, a.value, o.value, e.class],
        style: [{
          width: Q(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, C, {
        aspectRatio: g.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => P(me, null, [T(S, null, null), T(I, null, null), T(F, null, null), T(O, null, null), T(N, null, null)]),
        default: i.default
      }), [[Mn, {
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
}), Zt = D({
  border: [Boolean, Number, String]
}, "border");
function Kt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return {
    borderClasses: E(() => {
      const i = e.border;
      return i === !0 || i === "" ? `${t}--border` : typeof i == "string" || i === 0 ? String(i).split(" ").map((a) => `border-${a}`) : [];
    })
  };
}
const Jt = D({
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
function Qt(e) {
  return {
    elevationClasses: R(() => {
      const n = Pi(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function du() {
  const e = le(!1);
  return kt(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: sa(e)
  };
}
const fu = [null, "default", "comfortable", "compact"], en = D({
  density: {
    type: String,
    default: "default",
    validator: (e) => fu.includes(e)
  }
}, "density");
function tn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const vu = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function pa(e, t) {
  return P(me, null, [e && P("span", {
    key: "overlay",
    class: $(`${t}__overlay`)
  }, null), P("span", {
    key: "underlay",
    class: $(`${t}__underlay`)
  }, null)]);
}
const wn = D({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => vu.includes(e)
  }
}, "variant");
function ba(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  const n = R(() => {
    const {
      variant: r
    } = mt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: i,
    colorStyles: a
  } = ya(() => {
    const {
      variant: r,
      color: o
    } = mt(e);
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
const wo = D({
  baseColor: String,
  divided: Boolean,
  ...Zt(),
  ...he(),
  ...en(),
  ...Jt(),
  ...pt(),
  ...Xe(),
  ...De(),
  ...wn()
}, "VBtnGroup"), Ja = Z()({
  name: "VBtnGroup",
  props: wo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      densityClasses: a
    } = tn(e), {
      borderClasses: r
    } = Kt(e), {
      elevationClasses: o
    } = Qt(e), {
      roundedClasses: s
    } = bt(e);
    ha({
      VBtn: {
        height: "auto",
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        density: R(() => e.density),
        flat: !0,
        variant: R(() => e.variant)
      }
    }), ne(() => T(e.tag, {
      class: $(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, i.value, r.value, a.value, o.value, s.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), hu = D({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), gu = D({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function mu(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const i = Pe("useGroupItem");
  if (!i)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const a = Xt();
  nt(Symbol.for(`${t.description}:id`), a);
  const r = Se(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const o = R(() => e.value), s = E(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: a,
    value: o,
    disabled: s
  }, i), it(() => {
    r.unregister(a);
  });
  const u = E(() => r.isSelected(a)), l = E(() => r.items.value[0].id === a), c = E(() => r.items.value[r.items.value.length - 1].id === a), d = E(() => u.value && [r.selectedClass.value, e.selectedClass]);
  return ae(u, (f) => {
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
function yu(e, t) {
  let n = !1;
  const i = Rt([]), a = we(e, "modelValue", [], (f) => f == null ? [] : So(i, Fe(f)), (f) => {
    const v = bu(i, f);
    return e.multiple ? v : v[0];
  }), r = Pe("useGroup");
  function o(f, v) {
    const g = f, h = Symbol.for(`${t.description}:id`), m = rn(h, r == null ? void 0 : r.vnode).indexOf(v);
    xe(g.value) == null && (g.value = m, g.useIndexAsValue = !0), m > -1 ? i.splice(m, 0, g) : i.push(g);
  }
  function s(f) {
    if (n) return;
    u();
    const v = i.findIndex((g) => g.id === f);
    i.splice(v, 1);
  }
  function u() {
    const f = i.find((v) => !v.disabled);
    f && e.mandatory === "force" && !a.value.length && (a.value = [f.id]);
  }
  kt(() => {
    u();
  }), it(() => {
    n = !0;
  }), ol(() => {
    for (let f = 0; f < i.length; f++)
      i[f].useIndexAsValue && (i[f].value = f);
  });
  function l(f, v) {
    const g = i.find((h) => h.id === f);
    if (!(v && (g != null && g.disabled)))
      if (e.multiple) {
        const h = a.value.slice(), b = h.findIndex((y) => y === f), m = ~b;
        if (v = v ?? !m, m && e.mandatory && h.length <= 1 || !m && e.max != null && h.length + 1 > e.max) return;
        b < 0 && v ? h.push(f) : b >= 0 && !v && h.splice(b, 1), a.value = h;
      } else {
        const h = a.value.includes(f);
        if (e.mandatory && h) return;
        a.value = v ?? !h ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Nt('This method is not supported when using "multiple" prop'), a.value.length) {
      const v = a.value[0], g = i.findIndex((m) => m.id === v);
      let h = (g + f) % i.length, b = i[h];
      for (; b.disabled && h !== g; )
        h = (h + f) % i.length, b = i[h];
      if (b.disabled) return;
      a.value = [i[h].id];
    } else {
      const v = i.find((g) => !g.disabled);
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
    getItemIndex: (f) => pu(i, f)
  };
  return nt(t, d), d;
}
function pu(e, t) {
  const n = So(e, [t]);
  return n.length ? e.findIndex((i) => i.id === n[0]) : -1;
}
function So(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.find((o) => pn(i, o.value)), r = e[i];
    (a == null ? void 0 : a.value) != null ? n.push(a.id) : r != null && n.push(r.id);
  }), n;
}
function bu(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.findIndex((r) => r.id === i);
    if (~a) {
      const r = e[a];
      n.push(r.value != null ? r.value : a);
    }
  }), n;
}
const _o = Symbol.for("vuetify:v-btn-toggle"), wu = D({
  ...wo(),
  ...hu()
}, "VBtnToggle");
Z()({
  name: "VBtnToggle",
  props: wu(),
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
    } = yu(e, _o);
    return ne(() => {
      const u = Ja.filterProps(e);
      return T(Ja, q({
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
const Su = {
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
}, _u = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => gn(xu, {
    ...e,
    class: "mdi"
  })
}, ye = [String, Function, Object, Array], Cu = Symbol.for("vuetify:icons"), Kn = D({
  icon: {
    type: ye
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Qa = Z()({
  name: "VComponentIcon",
  props: Kn(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const i = e.icon;
      return T(e.tag, null, {
        default: () => {
          var a;
          return [e.icon ? T(i, null, null) : (a = n.default) == null ? void 0 : a.call(n)];
        }
      });
    };
  }
}), Eu = bn({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Kn(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => T(e.tag, q(n, {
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
bn({
  name: "VLigatureIcon",
  props: Kn(),
  setup(e) {
    return () => T(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const xu = bn({
  name: "VClassIcon",
  props: Kn(),
  setup(e) {
    return () => T(e.tag, {
      class: $(e.icon)
    }, null);
  }
}), ku = (e) => {
  const t = Se(Cu);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: E(() => {
      var u;
      const i = mt(e);
      if (!i) return {
        component: Qa
      };
      let a = i;
      if (typeof a == "string" && (a = a.trim(), a.startsWith("$") && (a = (u = t.aliases) == null ? void 0 : u[a.slice(1)])), a || Nt(`Could not find aliased icon "${i}"`), Array.isArray(a))
        return {
          component: Eu,
          icon: a
        };
      if (typeof a != "string")
        return {
          component: Qa,
          icon: a
        };
      const r = Object.keys(t.sets).find((l) => typeof a == "string" && a.startsWith(`${l}:`)), o = r ? a.slice(r.length + 1) : a;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: o
      };
    })
  };
}, Pu = ["x-small", "small", "default", "large", "x-large"], Jn = D({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Qn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return da(() => {
    const n = e.size;
    let i, a;
    return Ln(Pu, n) ? i = `${t}--size-${n}` : n && (a = {
      width: Q(n),
      height: Q(n)
    }), {
      sizeClasses: i,
      sizeStyles: a
    };
  });
}
const Au = D({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: ye,
  opacity: [String, Number],
  ...he(),
  ...Jn(),
  ...Xe({
    tag: "i"
  }),
  ...De()
}, "VIcon"), Ne = Z()({
  name: "VIcon",
  props: Au(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const a = le(), {
      themeClasses: r
    } = Ql(), {
      iconData: o
    } = ku(() => a.value || e.icon), {
      sizeClasses: s
    } = Qn(e), {
      textColorClasses: u,
      textColorStyles: l
    } = Et(() => e.color);
    return ne(() => {
      var f, v;
      const c = (f = i.default) == null ? void 0 : f.call(i);
      c && (a.value = (v = ao(c).filter((g) => g.type === sl && g.children && typeof g.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return T(o.value.component, {
        tag: e.tag,
        icon: o.value.icon,
        class: $(["v-icon", "notranslate", r.value, s.value, u.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: te([{
          "--v-icon-opacity": e.opacity
        }, s.value ? void 0 : {
          fontSize: Q(e.size),
          height: Q(e.size),
          width: Q(e.size)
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
function Co(e, t) {
  const n = G(), i = le(!1);
  if (ca) {
    const a = new IntersectionObserver((r) => {
      i.value = !!r.find((o) => o.isIntersecting);
    }, t);
    it(() => {
      a.disconnect();
    }), ae(n, (r, o) => {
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
const Tu = D({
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
  ...Jn(),
  ...Xe({
    tag: "div"
  }),
  ...De()
}, "VProgressCircular"), Eo = Z()({
  name: "VProgressCircular",
  props: Tu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = 20, a = 2 * Math.PI * i, r = G(), {
      themeClasses: o
    } = Ue(e), {
      sizeClasses: s,
      sizeStyles: u
    } = Qn(e), {
      textColorClasses: l,
      textColorStyles: c
    } = Et(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = Et(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: g
    } = Co(), {
      resizeRef: h,
      contentRect: b
    } = Jl(), m = R(() => un(parseFloat(e.modelValue), 0, 100)), y = R(() => Number(e.width)), p = R(() => u.value ? Number(e.size) : b.value ? b.value.width : Math.max(y.value, 32)), w = R(() => i / (1 - y.value / p.value) * 2), k = R(() => y.value / p.value * w.value), S = R(() => Q((100 - m.value) / 100 * a));
    return yt(() => {
      v.value = r.value, h.value = r.value;
    }), ne(() => T(e.tag, {
      ref: r,
      class: $(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": g.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, o.value, s.value, l.value, e.class]),
      style: te([u.value, c.value, e.style]),
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": e.indeterminate ? void 0 : m.value
    }, {
      default: () => [P("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${w.value} ${w.value}`
      }, [P("circle", {
        class: $(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": k.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": 0
      }, null), P("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": k.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": S.value
      }, null)]), n.default && P("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: m.value
      })])]
    })), {};
  }
}), er = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, wa = D({
  location: String
}, "location");
function Sa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: i
  } = Vt();
  return {
    locationStyles: E(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: o
      } = Oi(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, i.value);
      function s(l) {
        return n ? n(l) : 0;
      }
      const u = {};
      return r !== "center" && (t ? u[er[r]] = `calc(100% - ${s(r)}px)` : u[r] = 0), o !== "center" ? t ? u[er[o]] = `calc(100% - ${s(o)}px)` : u[o] = 0 : (r === "center" ? u.top = u.left = "50%" : u[{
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
const Ou = D({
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
  ...wa({
    location: "top"
  }),
  ...pt(),
  ...Xe(),
  ...De()
}, "VProgressLinear"), Iu = Z()({
  name: "VProgressLinear",
  props: Ou(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var V;
    let {
      slots: n
    } = t;
    const i = we(e, "modelValue"), {
      isRtl: a,
      rtlClasses: r
    } = Vt(), {
      themeClasses: o
    } = Ue(e), {
      locationStyles: s
    } = Sa(e), {
      textColorClasses: u,
      textColorStyles: l
    } = Et(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = et(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = et(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: g,
      backgroundColorStyles: h
    } = et(() => e.color), {
      roundedClasses: b
    } = bt(e), {
      intersectionRef: m,
      isIntersecting: y
    } = Co(), p = E(() => parseFloat(e.max)), w = E(() => parseFloat(e.height)), k = E(() => un(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), S = E(() => un(parseFloat(i.value) / p.value * 100, 0, 100)), I = E(() => a.value !== e.reverse), O = E(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Re && ((V = window.matchMedia) == null ? void 0 : V.call(window, "(forced-colors: active)").matches);
    function F(C) {
      if (!m.value) return;
      const {
        left: A,
        right: x,
        width: _
      } = m.value.getBoundingClientRect(), L = I.value ? _ - C.clientX + (x - _) : C.clientX - A;
      i.value = Math.round(L / _ * p.value);
    }
    return ne(() => T(e.tag, {
      ref: m,
      class: $(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && y.value,
        "v-progress-linear--reverse": I.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, b.value, o.value, r.value, e.class]),
      style: te([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? Q(w.value) : 0,
        "--v-progress-linear-height": Q(w.value),
        ...e.absolute ? s.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(i.value), p.value),
      onClick: e.clickable && F
    }, {
      default: () => [e.stream && P("div", {
        key: "stream",
        class: $(["v-progress-linear__stream", u.value]),
        style: {
          ...l.value,
          [I.value ? "left" : "right"]: Q(-w.value),
          borderTop: `${Q(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${Q(w.value / 4)})`,
          width: Q(100 - k.value, "%"),
          "--v-progress-linear-stream-to": Q(w.value * (I.value ? 1 : -1))
        }
      }, null), P("div", {
        class: $(["v-progress-linear__background", N ? void 0 : c.value]),
        style: te([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), P("div", {
        class: $(["v-progress-linear__buffer", N ? void 0 : f.value]),
        style: te([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: Q(k.value, "%")
        }])
      }, null), T(Dt, {
        name: O.value
      }, {
        default: () => [e.indeterminate ? P("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((C) => P("div", {
          key: C,
          class: $(["v-progress-linear__indeterminate", C, N ? void 0 : g.value]),
          style: te(h.value)
        }, null))]) : P("div", {
          class: $(["v-progress-linear__determinate", N ? void 0 : g.value]),
          style: te([h.value, {
            width: Q(S.value, "%")
          }])
        }, null)]
      }), n.default && P("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: S.value,
        buffer: k.value
      })])]
    })), {};
  }
}), xo = D({
  loading: [Boolean, String]
}, "loader");
function ko(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return {
    loaderClasses: R(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Bu(e, t) {
  var i;
  let {
    slots: n
  } = t;
  return P("div", {
    class: $(`${e.name}__loader`)
  }, [((i = n.default) == null ? void 0 : i.call(n, {
    color: e.color,
    isActive: e.active
  })) || T(Iu, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Lu = ["static", "relative", "fixed", "absolute", "sticky"], Po = D({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Lu.includes(e)
    )
  }
}, "position");
function Ao(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Nu() {
  const e = Pe("useRoute");
  return E(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Ru() {
  var e, t;
  return (t = (e = Pe("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function To(e, t) {
  var c, d;
  const n = Yn("RouterLink"), i = R(() => !!(e.href || e.to)), a = E(() => (i == null ? void 0 : i.value) || Da(t, "click") || Da(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = R(() => e.href);
    return {
      isLink: i,
      isClickable: a,
      href: f,
      linkProps: Rt({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), o = E(() => e.to ? r : void 0), s = Nu(), u = E(() => {
    var f, v, g;
    return o.value ? e.exact ? s.value ? ((g = o.value.isExactActive) == null ? void 0 : g.value) && pn(o.value.route.value.query, s.value.query) : ((v = o.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = o.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), l = E(() => {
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
    linkProps: Rt({
      href: l,
      "aria-current": R(() => u.value ? "page" : void 0)
    })
  };
}
const Oo = D({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let fi = !1;
function Du(e, t) {
  let n = !1, i, a;
  Re && (e != null && e.beforeEach) && (je(() => {
    window.addEventListener("popstate", r), i = e.beforeEach((o, s, u) => {
      fi ? n ? t(u) : u() : setTimeout(() => n ? t(u) : u()), fi = !0;
    }), a = e == null ? void 0 : e.afterEach(() => {
      fi = !1;
    });
  }), at(() => {
    window.removeEventListener("popstate", r), i == null || i(), a == null || a();
  }));
  function r(o) {
    var s;
    (s = o.state) != null && s.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Vu(e, t) {
  ae(() => {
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
const Li = Symbol("rippleStop"), Mu = 80;
function tr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function Ni(e) {
  return e.constructor.name === "TouchEvent";
}
function Io(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Hu = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = 0, a = 0;
  if (!Io(e)) {
    const f = t.getBoundingClientRect(), v = Ni(e) ? e.touches[e.touches.length - 1] : e;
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
}, Hn = {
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
    } = Hu(e, t, n), d = `${r * 2}px`;
    a.className = "v-ripple__animation", a.style.width = d, a.style.height = d, t.appendChild(i);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), a.classList.add("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--visible"), tr(a, `translate(${s}, ${u}) scale3d(${o},${o},${o})`), a.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        a.classList.remove("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--in"), tr(a, `translate(${l}, ${c}) scale3d(1,1,1)`);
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
function Bo(e) {
  return typeof e > "u" || !!e;
}
function dn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[Li])) {
    if (e[Li] = !0, Ni(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Io(e), n._ripple.class && (t.class = n._ripple.class), Ni(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        Hn.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var i;
        (i = n == null ? void 0 : n._ripple) != null && i.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Mu);
    } else
      Hn.show(e, n, t);
  }
}
function nr(e) {
  e[Li] = !0;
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
    }), Hn.hide(t);
  }
}
function Lo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let fn = !1;
function No(e) {
  !fn && (e.keyCode === La.enter || e.keyCode === La.space) && (fn = !0, dn(e));
}
function Ro(e) {
  fn = !1, He(e);
}
function Do(e) {
  fn && (fn = !1, He(e));
}
function Vo(e, t, n) {
  const {
    value: i,
    modifiers: a
  } = t, r = Bo(i);
  if (r || Hn.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = a.center, e._ripple.circle = a.circle, Ai(i) && i.class && (e._ripple.class = i.class), r && !n) {
    if (a.stop) {
      e.addEventListener("touchstart", nr, {
        passive: !0
      }), e.addEventListener("mousedown", nr);
      return;
    }
    e.addEventListener("touchstart", dn, {
      passive: !0
    }), e.addEventListener("touchend", He, {
      passive: !0
    }), e.addEventListener("touchmove", Lo, {
      passive: !0
    }), e.addEventListener("touchcancel", He), e.addEventListener("mousedown", dn), e.addEventListener("mouseup", He), e.addEventListener("mouseleave", He), e.addEventListener("keydown", No), e.addEventListener("keyup", Ro), e.addEventListener("blur", Do), e.addEventListener("dragstart", He, {
      passive: !0
    });
  } else !r && n && Mo(e);
}
function Mo(e) {
  e.removeEventListener("mousedown", dn), e.removeEventListener("touchstart", dn), e.removeEventListener("touchend", He), e.removeEventListener("touchmove", Lo), e.removeEventListener("touchcancel", He), e.removeEventListener("mouseup", He), e.removeEventListener("mouseleave", He), e.removeEventListener("keydown", No), e.removeEventListener("keyup", Ro), e.removeEventListener("dragstart", He), e.removeEventListener("blur", Do);
}
function Fu(e, t) {
  Vo(e, t, !1);
}
function $u(e) {
  delete e._ripple, Mo(e);
}
function Uu(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Bo(t.oldValue);
  Vo(e, t, n);
}
const Fn = {
  mounted: Fu,
  unmounted: $u,
  updated: Uu
}, Gu = D({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: _o
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: ye,
  appendIcon: ye,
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
  ...Zt(),
  ...he(),
  ...en(),
  ...Pt(),
  ...Jt(),
  ...gu(),
  ...xo(),
  ...wa(),
  ...Po(),
  ...pt(),
  ...Oo(),
  ...Jn(),
  ...Xe({
    tag: "button"
  }),
  ...De(),
  ...wn({
    variant: "elevated"
  })
}, "VBtn"), Je = Z()({
  name: "VBtn",
  props: Gu(),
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
    } = Ue(e), {
      borderClasses: r
    } = Kt(e), {
      densityClasses: o
    } = tn(e), {
      dimensionStyles: s
    } = At(e), {
      elevationClasses: u
    } = Qt(e), {
      loaderClasses: l
    } = ko(e), {
      locationStyles: c
    } = Sa(e), {
      positionClasses: d
    } = Ao(e), {
      roundedClasses: f
    } = bt(e), {
      sizeClasses: v,
      sizeStyles: g
    } = Qn(e), h = mu(e, e.symbol, !1), b = To(e, n), m = E(() => {
      var V;
      return e.active !== void 0 ? e.active : b.isLink.value ? (V = b.isActive) == null ? void 0 : V.value : h == null ? void 0 : h.isSelected.value;
    }), y = R(() => m.value ? e.activeColor ?? e.color : e.color), p = E(() => {
      var C, A;
      return {
        color: (h == null ? void 0 : h.isSelected.value) && (!b.isLink.value || ((C = b.isActive) == null ? void 0 : C.value)) || !h || ((A = b.isActive) == null ? void 0 : A.value) ? y.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: k,
      variantClasses: S
    } = ba(p), I = E(() => (h == null ? void 0 : h.disabled.value) || e.disabled), O = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = E(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function F(V) {
      var C;
      I.value || b.isLink.value && (V.metaKey || V.ctrlKey || V.shiftKey || V.button !== 0 || n.target === "_blank") || ((C = b.navigate) == null || C.call(b, V), h == null || h.toggle());
    }
    return Vu(b, h == null ? void 0 : h.select), ne(() => {
      const V = b.isLink.value ? "a" : e.tag, C = !!(e.prependIcon || i.prepend), A = !!(e.appendIcon || i.append), x = !!(e.icon && e.icon !== !0);
      return lt(T(V, q({
        type: V === "a" ? void 0 : "button",
        class: ["v-btn", h == null ? void 0 : h.selectedClass.value, {
          "v-btn--active": m.value,
          "v-btn--block": e.block,
          "v-btn--disabled": I.value,
          "v-btn--elevated": O.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, a.value, r.value, w.value, o.value, u.value, l.value, d.value, f.value, v.value, S.value, e.class],
        style: [k.value, s.value, c.value, g.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: I.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: F,
        value: N.value
      }, b.linkProps), {
        default: () => {
          var _;
          return [pa(!0, "v-btn"), !e.icon && C && P("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [i.prepend ? T(ze, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, i.prepend) : T(Ne, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), P("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!i.default && x ? T(Ne, {
            key: "content-icon",
            icon: e.icon
          }, null) : T(ze, {
            key: "content-defaults",
            disabled: !x,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var L;
              return [((L = i.default) == null ? void 0 : L.call(i)) ?? be(e.text)];
            }
          })]), !e.icon && A && P("span", {
            key: "append",
            class: "v-btn__append"
          }, [i.append ? T(ze, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, i.append) : T(Ne, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && P("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((_ = i.loader) == null ? void 0 : _.call(i)) ?? T(Eo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[Fn, !I.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: h
    };
  }
}), ju = D({
  start: Boolean,
  end: Boolean,
  icon: ye,
  image: String,
  text: String,
  ...Zt(),
  ...he(),
  ...en(),
  ...pt(),
  ...Jn(),
  ...Xe(),
  ...De(),
  ...wn({
    variant: "flat"
  })
}, "VAvatar"), ir = Z()({
  name: "VAvatar",
  props: ju(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      borderClasses: a
    } = Kt(e), {
      colorClasses: r,
      colorStyles: o,
      variantClasses: s
    } = ba(e), {
      densityClasses: u
    } = tn(e), {
      roundedClasses: l
    } = bt(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Qn(e);
    return ne(() => T(e.tag, {
      class: $(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, i.value, a.value, r.value, u.value, l.value, c.value, s.value, e.class]),
      style: te([o.value, d.value, e.style])
    }, {
      default: () => [n.default ? T(ze, {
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
      }) : e.image ? T(cu, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? T(Ne, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, pa(!1, "v-avatar")]
    })), {};
  }
}), zu = D({
  text: String,
  onClick: $e(),
  ...he(),
  ...De()
}, "VLabel"), Wu = Z()({
  name: "VLabel",
  props: zu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => {
      var i;
      return P("label", {
        class: $(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: te(e.style),
        onClick: e.onClick
      }, [e.text, (i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
});
function Ho(e) {
  const {
    t
  } = Yt();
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), oo(u, new PointerEvent("click", d)));
    }
    const c = u && s ? t(`$vuetify.input.${s}`, e.label ?? "") : void 0;
    return T(Ne, q({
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
const qu = D({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...he(),
  ...Zn({
    transition: {
      component: yo,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Xu = Z()({
  name: "VMessages",
  props: qu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = E(() => Fe(e.messages)), {
      textColorClasses: a,
      textColorStyles: r
    } = Et(() => e.color);
    return ne(() => T(rt, {
      transition: e.transition,
      tag: "div",
      class: $(["v-messages", a.value, e.class]),
      style: te([r.value, e.style])
    }, {
      default: () => [e.active && i.value.map((o, s) => P("div", {
        class: "v-messages__message",
        key: `${s}-${i.value}`
      }, [n.message ? n.message({
        message: o
      }) : o]))]
    })), {};
  }
}), _a = D({
  focused: Boolean,
  "onUpdate:focused": $e()
}, "focus");
function Fo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  const n = we(e, "focused"), i = R(() => ({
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
const Yu = Symbol.for("vuetify:form");
function Zu(e) {
  const t = Se(Yu, null);
  return {
    ...t,
    isReadonly: E(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: E(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Ku = Symbol.for("vuetify:rules");
function Ju(e) {
  const t = Se(Ku, null);
  return t ? t(e) : R(e);
}
const Qu = D({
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
  ..._a()
}, "validation");
function ec(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Xt();
  const i = we(e, "modelValue"), a = E(() => e.validationValue === void 0 ? i.value : e.validationValue), r = Zu(e), o = Ju(() => e.rules), s = G([]), u = le(!0), l = E(() => !!(Fe(i.value === "" ? null : i.value).length || Fe(a.value === "" ? null : a.value).length)), c = E(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? Fe(e.errorMessages).concat(s.value).slice(0, Math.max(0, Number(e.maxErrors))) : s.value;
  }), d = E(() => {
    var S;
    let w = (e.validateOn ?? ((S = r.validateOn) == null ? void 0 : S.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const k = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: k.has("input"),
      blur: k.has("blur") || k.has("input") || k.has("invalid-input"),
      invalidInput: k.has("invalid-input"),
      lazy: k.has("lazy"),
      eager: k.has("eager")
    };
  }), f = E(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? u.value ? s.value.length || d.value.lazy ? null : !0 : !s.value.length : !0;
  }), v = le(!1), g = E(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: l.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), h = Pe("validation"), b = E(() => e.name ?? xe(n));
  mn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: b.value,
      vm: h,
      validate: p,
      reset: m,
      resetValidation: y
    });
  }), it(() => {
    var w;
    (w = r.unregister) == null || w.call(r, b.value);
  }), kt(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  }), jt(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    ae(a, () => {
      if (a.value != null)
        p();
      else if (e.focused) {
        const w = ae(() => e.focused, (k) => {
          k || p(), w();
        });
      }
    });
  }), jt(() => d.value.blur, () => {
    ae(() => e.focused, (w) => {
      w || p();
    });
  }), ae([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  });
  async function m() {
    i.value = null, await je(), await y();
  }
  async function y() {
    u.value = !0, d.value.lazy ? s.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const k = [];
    v.value = !0;
    for (const S of o.value) {
      if (k.length >= Number(e.maxErrors ?? 1))
        break;
      const O = await (typeof S == "function" ? S : () => S)(a.value);
      if (O !== !0) {
        if (O !== !1 && typeof O != "string") {
          console.warn(`${O} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        k.push(O || "");
      }
    }
    return s.value = k, v.value = !1, u.value = w, s.value;
  }
  return {
    errorMessages: c,
    isDirty: l,
    isDisabled: r.isDisabled,
    isReadonly: r.isReadonly,
    isPristine: u,
    isValid: f,
    isValidating: v,
    reset: m,
    resetValidation: y,
    validate: p,
    validationClasses: g
  };
}
const $o = D({
  id: String,
  appendIcon: ye,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: ye,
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
  "onClick:prepend": $e(),
  "onClick:append": $e(),
  ...he(),
  ...en(),
  ...to(Pt(), ["maxWidth", "minWidth", "width"]),
  ...De(),
  ...Qu()
}, "VInput"), ar = Z()({
  name: "VInput",
  props: {
    ...$o()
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
    } = tn(e), {
      dimensionStyles: o
    } = At(e), {
      themeClasses: s
    } = Ue(e), {
      rtlClasses: u
    } = Vt(), {
      InputIcon: l
    } = Ho(e), c = Xt(), d = E(() => e.id || `input-${c}`), f = E(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: g,
      isDisabled: h,
      isReadonly: b,
      isPristine: m,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: k,
      validate: S,
      validationClasses: I
    } = ec(e, "v-input", d), O = E(() => ({
      id: d,
      messagesId: f,
      isDirty: g,
      isDisabled: h,
      isReadonly: b,
      isPristine: m,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: k,
      validate: S
    })), N = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), F = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), V = E(() => {
      var C;
      return (C = e.errorMessages) != null && C.length || !m.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ne(() => {
      var L, M, z, J;
      const C = !!(i.prepend || e.prependIcon), A = !!(i.append || e.appendIcon), x = V.value.length > 0, _ = !e.hideDetails || e.hideDetails === "auto" && (x || !!i.details);
      return P("div", {
        class: $(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, s.value, u.value, I.value, e.class]),
        style: te([o.value, e.style])
      }, [C && P("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(L = i.prepend) == null ? void 0 : L.call(i, O.value), e.prependIcon && T(l, {
        key: "prepend-icon",
        name: "prepend",
        color: F.value
      }, null)]), i.default && P("div", {
        class: "v-input__control"
      }, [(M = i.default) == null ? void 0 : M.call(i, O.value)]), A && P("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && T(l, {
        key: "append-icon",
        name: "append",
        color: F.value
      }, null), (z = i.append) == null ? void 0 : z.call(i, O.value)]), _ && P("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [T(Xu, {
        active: x,
        messages: V.value
      }, {
        message: i.message
      }), (J = i.details) == null ? void 0 : J.call(i, O.value)])]);
    }), {
      reset: w,
      resetValidation: k,
      validate: S,
      isValid: y,
      errorMessages: v
    };
  }
}), tc = Symbol.for("vuetify:display"), nc = D({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function Uo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ct();
  const n = Se(tc);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const i = E(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), a = R(() => t ? {
    [`${t}--mobile`]: i.value
  } : {});
  return {
    ...n,
    displayClasses: a,
    mobile: i
  };
}
const Ri = Symbol.for("vuetify:list");
function Go() {
  const e = Se(Ri, {
    hasPrepend: le(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: le(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return nt(Ri, t), e;
}
function jo() {
  return Se(Ri, null);
}
const Ca = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: i,
        value: a,
        activated: r
      } = n;
      return i = ge(i), e && !a && r.size === 1 && r.has(i) || (a ? r.add(i) : r.delete(i)), r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const o of Fe(n))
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
}, zo = (e) => {
  const t = Ca(e);
  return {
    activate: (i) => {
      let {
        activated: a,
        id: r,
        ...o
      } = i;
      r = ge(r);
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
        const s = Fe(i);
        s.length && (o = t.in(s.slice(0, 1), a, r));
      }
      return o;
    },
    out: (i, a, r) => t.out(i, a, r)
  };
}, ic = (e) => {
  const t = Ca(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = ge(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, ac = (e) => {
  const t = zo(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = ge(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, rc = {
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
}, Wo = {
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
}, oc = {
  open: Wo.open,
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
}, Ea = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r
      } = n;
      if (i = ge(i), e && !a) {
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
}, qo = (e) => {
  const t = Ea(e);
  return {
    select: (i) => {
      let {
        selected: a,
        id: r,
        ...o
      } = i;
      r = ge(r);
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
}, sc = (e) => {
  const t = Ea(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = ge(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, lc = (e) => {
  const t = qo(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = ge(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Xo = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r,
        children: o,
        parents: s
      } = n;
      i = ge(i);
      const u = new Map(r), l = [i];
      for (; l.length; ) {
        const d = l.shift();
        r.set(ge(d), a ? "on" : "off"), o.has(d) && l.push(...o.get(d));
      }
      let c = ge(s.get(i));
      for (; c; ) {
        const d = o.get(c), f = d.every((g) => r.get(ge(g)) === "on"), v = d.every((g) => !r.has(ge(g)) || r.get(ge(g)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = ge(s.get(c));
      }
      return e && !a && Array.from(r.entries()).reduce((f, v) => {
        let [g, h] = v;
        return h === "on" && f.push(g), f;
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
}, uc = (e) => {
  const t = Xo(e);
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
}, vn = Symbol.for("vuetify:nested"), Yo = {
  id: le(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: G(/* @__PURE__ */ new Map()),
    children: G(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: G(!1),
    selectable: G(!1),
    opened: G(/* @__PURE__ */ new Set()),
    activated: G(/* @__PURE__ */ new Set()),
    selected: G(/* @__PURE__ */ new Map()),
    selectedValues: G([]),
    getPath: () => []
  }
}, cc = D({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), dc = (e) => {
  let t = !1;
  const n = G(/* @__PURE__ */ new Map()), i = G(/* @__PURE__ */ new Map()), a = we(e, "opened", e.opened, (g) => new Set(g), (g) => [...g.values()]), r = E(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return ic(e.mandatory);
      case "single-leaf":
        return ac(e.mandatory);
      case "independent":
        return Ca(e.mandatory);
      case "single-independent":
      default:
        return zo(e.mandatory);
    }
  }), o = E(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return lc(e.mandatory);
      case "leaf":
        return sc(e.mandatory);
      case "independent":
        return Ea(e.mandatory);
      case "single-independent":
        return qo(e.mandatory);
      case "trunk":
        return uc(e.mandatory);
      case "classic":
      default:
        return Xo(e.mandatory);
    }
  }), s = E(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return oc;
      case "single":
        return rc;
      case "multiple":
      default:
        return Wo;
    }
  }), u = we(e, "activated", e.activated, (g) => r.value.in(g, n.value, i.value), (g) => r.value.out(g, n.value, i.value)), l = we(e, "selected", e.selected, (g) => o.value.in(g, n.value, i.value), (g) => o.value.out(g, n.value, i.value));
  it(() => {
    t = !0;
  });
  function c(g) {
    const h = [];
    let b = g;
    for (; b != null; )
      h.unshift(b), b = i.value.get(b);
    return h;
  }
  const d = Pe("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: le(),
    root: {
      opened: a,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: u,
      selected: l,
      selectedValues: E(() => {
        const g = [];
        for (const [h, b] of l.value.entries())
          b === "on" && g.push(h);
        return g;
      }),
      register: (g, h, b) => {
        if (f.has(g)) {
          const m = c(g).map(String).join(" -> "), y = c(h).concat(g).map(String).join(" -> ");
          co(`Multiple nodes with the same ID
	${m}
	${y}`);
          return;
        } else
          f.add(g);
        h && g !== h && i.value.set(g, h), b && n.value.set(g, []), h != null && n.value.set(h, [...n.value.get(h) || [], g]);
      },
      unregister: (g) => {
        if (t) return;
        f.delete(g), n.value.delete(g);
        const h = i.value.get(g);
        if (h) {
          const b = n.value.get(h) ?? [];
          n.value.set(h, b.filter((m) => m !== g));
        }
        i.value.delete(g);
      },
      open: (g, h, b) => {
        d.emit("click:open", {
          id: g,
          value: h,
          path: c(g),
          event: b
        });
        const m = s.value.open({
          id: g,
          value: h,
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        m && (a.value = m);
      },
      openOnSelect: (g, h, b) => {
        const m = s.value.select({
          id: g,
          value: h,
          selected: new Map(l.value),
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        m && (a.value = m);
      },
      select: (g, h, b) => {
        d.emit("click:select", {
          id: g,
          value: h,
          path: c(g),
          event: b
        });
        const m = o.value.select({
          id: g,
          value: h,
          selected: new Map(l.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        m && (l.value = m), v.root.openOnSelect(g, h, b);
      },
      activate: (g, h, b) => {
        if (!e.activatable)
          return v.root.select(g, !0, b);
        d.emit("click:activate", {
          id: g,
          value: h,
          path: c(g),
          event: b
        });
        const m = r.value.activate({
          id: g,
          value: h,
          activated: new Set(u.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        if (m.size !== u.value.size)
          u.value = m;
        else {
          for (const y of m)
            if (!u.value.has(y)) {
              u.value = m;
              return;
            }
          for (const y of u.value)
            if (!m.has(y)) {
              u.value = m;
              return;
            }
        }
      },
      children: n,
      parents: i,
      getPath: c
    }
  };
  return nt(vn, v), v.root;
}, Zo = (e, t) => {
  const n = Se(vn, Yo), i = Symbol("nested item"), a = E(() => mt(e) ?? i), r = {
    ...n,
    id: a,
    open: (o, s) => n.root.open(a.value, o, s),
    openOnSelect: (o, s) => n.root.openOnSelect(a.value, o, s),
    isOpen: E(() => n.root.opened.value.has(a.value)),
    parent: E(() => n.root.parents.value.get(a.value)),
    activate: (o, s) => n.root.activate(a.value, o, s),
    isActivated: E(() => n.root.activated.value.has(ge(a.value))),
    select: (o, s) => n.root.select(a.value, o, s),
    isSelected: E(() => n.root.selected.value.get(ge(a.value)) === "on"),
    isIndeterminate: E(() => n.root.selected.value.get(ge(a.value)) === "indeterminate"),
    isLeaf: E(() => !n.root.children.value.get(a.value)),
    isGroupActivator: n.isGroupActivator
  };
  return mn(() => {
    !n.isGroupActivator && n.root.register(a.value, n.id.value, t);
  }), it(() => {
    !n.isGroupActivator && n.root.unregister(a.value);
  }), t && nt(vn, r), r;
}, fc = () => {
  const e = Se(vn, Yo);
  nt(vn, {
    ...e,
    isGroupActivator: !0
  });
}, vc = bn({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return fc(), () => {
      var i;
      return (i = n.default) == null ? void 0 : i.call(n);
    };
  }
}), hc = D({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: ye,
    default: "$collapse"
  },
  expandIcon: {
    type: ye,
    default: "$expand"
  },
  prependIcon: ye,
  appendIcon: ye,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...he(),
  ...Xe()
}, "VListGroup"), rr = Z()({
  name: "VListGroup",
  props: hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: i,
      open: a,
      id: r
    } = Zo(() => e.value, !0), o = E(() => `v-list-group--id-${String(r.value)}`), s = jo(), {
      isBooted: u
    } = du();
    function l(v) {
      var g;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((g = v.target) == null ? void 0 : g.tagName) && a(!i.value, v);
    }
    const c = E(() => ({
      onClick: l,
      class: "v-list-group__header",
      id: o.value
    })), d = E(() => i.value ? e.collapseIcon : e.expandIcon), f = E(() => ({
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
    return ne(() => T(e.tag, {
      class: $(["v-list-group", {
        "v-list-group--prepend": s == null ? void 0 : s.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": i.value
      }, e.class]),
      style: te(e.style)
    }, {
      default: () => [n.activator && T(ze, {
        defaults: f.value
      }, {
        default: () => [T(vc, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: i.value
          })]
        })]
      }), T(rt, {
        transition: {
          component: au
        },
        disabled: !u.value
      }, {
        default: () => {
          var v;
          return [lt(P("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": o.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[yn, i.value]])];
        }
      })]
    })), {
      isOpen: i
    };
  }
}), gc = D({
  opacity: [Number, String],
  ...he(),
  ...Xe()
}, "VListItemSubtitle"), mc = Z()({
  name: "VListItemSubtitle",
  props: gc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => T(e.tag, {
      class: $(["v-list-item-subtitle", e.class]),
      style: te([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), yc = ga("v-list-item-title"), pc = D({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: ye,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: ye,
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
  onClick: $e(),
  onClickOnce: $e(),
  ...Zt(),
  ...he(),
  ...en(),
  ...Pt(),
  ...Jt(),
  ...pt(),
  ...Oo(),
  ...Xe(),
  ...De(),
  ...wn({
    variant: "text"
  })
}, "VListItem"), Di = Z()({
  name: "VListItem",
  directives: {
    vRipple: Fn
  },
  props: pc(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i,
      emit: a
    } = t;
    const r = To(e, n), o = E(() => e.value === void 0 ? r.href.value : e.value), {
      activate: s,
      isActivated: u,
      select: l,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: g,
      parent: h,
      openOnSelect: b,
      id: m
    } = Zo(o, !1), y = jo(), p = E(() => {
      var K;
      return e.active !== !1 && (e.active || ((K = r.isActive) == null ? void 0 : K.value) || (g.activatable.value ? u.value : d.value));
    }), w = R(() => e.link !== !1 && r.isLink.value), k = E(() => !!y && (g.selectable.value || g.activatable.value || e.value != null)), S = E(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || k.value)), I = R(() => e.rounded || e.nav), O = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: p.value ? O.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    ae(() => {
      var K;
      return (K = r.isActive) == null ? void 0 : K.value;
    }, (K) => {
      K && F();
    }), mn(() => {
      var K;
      (K = r.isActive) != null && K.value && F();
    });
    function F() {
      h.value != null && g.open(h.value, !0), b(!0);
    }
    const {
      themeClasses: V
    } = Ue(e), {
      borderClasses: C
    } = Kt(e), {
      colorClasses: A,
      colorStyles: x,
      variantClasses: _
    } = ba(N), {
      densityClasses: L
    } = tn(e), {
      dimensionStyles: M
    } = At(e), {
      elevationClasses: z
    } = Qt(e), {
      roundedClasses: J
    } = bt(I), j = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), X = E(() => ({
      isActive: p.value,
      select: l,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function Ae(K) {
      var de, fe;
      a("click", K), !["INPUT", "TEXTAREA"].includes((de = K.target) == null ? void 0 : de.tagName) && S.value && ((fe = r.navigate) == null || fe.call(r, K), !v && (g.activatable.value ? s(!u.value, K) : (g.selectable.value || e.value != null) && l(!d.value, K)));
    }
    function ce(K) {
      const de = K.target;
      ["INPUT", "TEXTAREA"].includes(de.tagName) || (K.key === "Enter" || K.key === " ") && (K.preventDefault(), K.target.dispatchEvent(new MouseEvent("click", K)));
    }
    return ne(() => {
      const K = w.value ? "a" : e.tag, de = i.title || e.title != null, fe = i.subtitle || e.subtitle != null, ee = !!(e.appendAvatar || e.appendIcon), _e = !!(ee || i.append), Ee = !!(e.prependAvatar || e.prependIcon), Ze = !!(Ee || i.prepend);
      return y == null || y.updateHasPrepend(Ze), e.activeColor && Ml("active-color", ["color", "base-color"]), lt(T(K, q({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": S.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ze && (y == null ? void 0 : y.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, V.value, C.value, A.value, L.value, z.value, j.value, J.value, _.value, e.class],
        style: [x.value, M.value, e.style],
        tabindex: S.value ? y ? -2 : 0 : void 0,
        "aria-selected": k.value ? g.activatable.value ? u.value : g.selectable.value ? d.value : p.value : void 0,
        onClick: Ae,
        onKeydown: S.value && !w.value && ce
      }, r.linkProps), {
        default: () => {
          var dt;
          return [pa(S.value || p.value, "v-list-item"), Ze && P("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [i.prepend ? T(ze, {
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
              return [(Ve = i.prepend) == null ? void 0 : Ve.call(i, X.value)];
            }
          }) : P(me, null, [e.prependAvatar && T(ir, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && T(Ne, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), P("div", {
            class: "v-list-item__spacer"
          }, null)]), P("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [de && T(yc, {
            key: "title"
          }, {
            default: () => {
              var Ve;
              return [((Ve = i.title) == null ? void 0 : Ve.call(i, {
                title: e.title
              })) ?? be(e.title)];
            }
          }), fe && T(mc, {
            key: "subtitle"
          }, {
            default: () => {
              var Ve;
              return [((Ve = i.subtitle) == null ? void 0 : Ve.call(i, {
                subtitle: e.subtitle
              })) ?? be(e.subtitle)];
            }
          }), (dt = i.default) == null ? void 0 : dt.call(i, X.value)]), _e && P("div", {
            key: "append",
            class: "v-list-item__append"
          }, [i.append ? T(ze, {
            key: "append-defaults",
            disabled: !ee,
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
              return [(Ve = i.append) == null ? void 0 : Ve.call(i, X.value)];
            }
          }) : P(me, null, [e.appendIcon && T(Ne, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && T(ir, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), P("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[Fn, S.value && e.ripple]]);
    }), {
      activate: s,
      isActivated: u,
      isGroupActivator: v,
      isSelected: d,
      list: y,
      select: l,
      root: g,
      id: m,
      link: r
    };
  }
}), bc = D({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...he(),
  ...Xe()
}, "VListSubheader"), wc = Z()({
  name: "VListSubheader",
  props: bc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: i,
      textColorStyles: a
    } = Et(() => e.color);
    return ne(() => {
      const r = !!(n.default || e.title);
      return T(e.tag, {
        class: $(["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, i.value, e.class]),
        style: te([{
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
}), Sc = D({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...he(),
  ...De()
}, "VDivider"), _c = Z()({
  name: "VDivider",
  props: Sc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = Ue(e), {
      textColorClasses: r,
      textColorStyles: o
    } = Et(() => e.color), s = E(() => {
      const u = {};
      return e.length && (u[e.vertical ? "height" : "width"] = Q(e.length)), e.thickness && (u[e.vertical ? "borderRightWidth" : "borderTopWidth"] = Q(e.thickness)), u;
    });
    return ne(() => {
      const u = P("hr", {
        class: $([{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, a.value, r.value, e.class]),
        style: te([s.value, o.value, {
          "--v-border-opacity": e.opacity
        }, e.style]),
        "aria-orientation": !n.role || n.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${n.role || "separator"}`
      }, null);
      return i.default ? P("div", {
        class: $(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [u, P("div", {
        class: "v-divider__content"
      }, [i.default()]), u]) : u;
    }), {};
  }
}), Cc = D({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), Ko = Z()({
  name: "VListChildren",
  props: Cc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Go(), () => {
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
          })) ?? T(_c, s, null);
        if (u === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: s
          })) ?? T(wc, s, null);
        const c = {
          subtitle: n.subtitle ? (g) => {
            var h;
            return (h = n.subtitle) == null ? void 0 : h.call(n, {
              ...g,
              item: l
            });
          } : void 0,
          prepend: n.prepend ? (g) => {
            var h;
            return (h = n.prepend) == null ? void 0 : h.call(n, {
              ...g,
              item: l
            });
          } : void 0,
          append: n.append ? (g) => {
            var h;
            return (h = n.append) == null ? void 0 : h.call(n, {
              ...g,
              item: l
            });
          } : void 0,
          title: n.title ? (g) => {
            var h;
            return (h = n.title) == null ? void 0 : h.call(n, {
              ...g,
              item: l
            });
          } : void 0
        }, d = rr.filterProps(s);
        return o ? T(rr, q({
          value: s == null ? void 0 : s.value
        }, d), {
          activator: (g) => {
            let {
              props: h
            } = g;
            const b = {
              ...s,
              ...h,
              value: e.returnObject ? l : s.value
            };
            return n.header ? n.header({
              props: b
            }) : T(Di, b, c);
          },
          default: () => T(Ko, {
            items: o,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: s
        }) : T(Di, q(s, {
          value: e.returnObject ? l : s.value
        }), c);
      }));
    };
  }
}), Ec = D({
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
function xc(e, t) {
  const n = nn(t, e.itemType, "item"), i = El(t) ? t : nn(t, e.itemTitle), a = nn(t, e.itemValue, void 0), r = nn(t, e.itemChildren), o = e.itemProps === !0 ? We(t, ["children"]) : nn(t, e.itemProps), s = {
    title: i,
    value: a,
    ...o
  };
  return {
    type: n,
    title: s.title,
    value: s.value,
    props: s,
    children: n === "item" && r ? Jo(e, r) : void 0,
    raw: t
  };
}
function Jo(e, t) {
  const n = [];
  for (const i of t)
    n.push(xc(e, i));
  return n;
}
function kc(e) {
  return {
    items: E(() => Jo(e, e.items))
  };
}
const Pc = D({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: ye,
  collapseIcon: ye,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": $e(),
  "onClick:select": $e(),
  "onUpdate:opened": $e(),
  ...cc({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...Zt(),
  ...he(),
  ...en(),
  ...Pt(),
  ...Jt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...Ec(),
  ...pt(),
  ...Xe(),
  ...De(),
  ...wn({
    variant: "text"
  })
}, "VList"), Ac = Z()({
  name: "VList",
  props: Pc(),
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
    } = kc(e), {
      themeClasses: a
    } = Ue(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: o
    } = et(() => e.bgColor), {
      borderClasses: s
    } = Kt(e), {
      densityClasses: u
    } = tn(e), {
      dimensionStyles: l
    } = At(e), {
      elevationClasses: c
    } = Qt(e), {
      roundedClasses: d
    } = bt(e), {
      children: f,
      open: v,
      parents: g,
      select: h,
      getPath: b
    } = dc(e), m = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), y = R(() => e.activeColor), p = R(() => e.baseColor), w = R(() => e.color);
    Go(), ha({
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
    const k = le(!1), S = G();
    function I(A) {
      k.value = !0;
    }
    function O(A) {
      k.value = !1;
    }
    function N(A) {
      var x;
      !k.value && !(A.relatedTarget && ((x = S.value) != null && x.contains(A.relatedTarget))) && C();
    }
    function F(A) {
      const x = A.target;
      if (!(!S.value || ["INPUT", "TEXTAREA"].includes(x.tagName))) {
        if (A.key === "ArrowDown")
          C("next");
        else if (A.key === "ArrowUp")
          C("prev");
        else if (A.key === "Home")
          C("first");
        else if (A.key === "End")
          C("last");
        else
          return;
        A.preventDefault();
      }
    }
    function V(A) {
      k.value = !0;
    }
    function C(A) {
      if (S.value)
        return ln(S.value, A);
    }
    return ne(() => T(e.tag, {
      ref: S,
      class: $(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, a.value, r.value, s.value, u.value, c.value, m.value, d.value, e.class]),
      style: te([o.value, l.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: I,
      onFocusout: O,
      onFocus: N,
      onKeydown: F,
      onMousedown: V
    }, {
      default: () => [T(Ko, {
        items: i.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: h,
      focus: C,
      children: f,
      parents: g,
      getPath: b
    };
  }
});
function vi(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function Tc(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function or(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: i
    } = e, a = i === "left" ? 0 : i === "center" ? t.width / 2 : i === "right" ? t.width : i, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return vi({
      x: a,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: i
    } = e, a = n === "left" ? 0 : n === "right" ? t.width : n, r = i === "top" ? 0 : i === "center" ? t.height / 2 : i === "bottom" ? t.height : i;
    return vi({
      x: a,
      y: r
    }, t);
  }
  return vi({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const Qo = {
  static: Bc,
  // specific viewport position, usually centered
  connected: Nc
  // connected to a certain element
}, Oc = D({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in Qo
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
function Ic(e, t) {
  const n = G({}), i = G();
  Re && jt(() => !!(t.isActive.value && e.locationStrategy), (s) => {
    var u, l;
    ae(() => e.locationStrategy, s), at(() => {
      window.removeEventListener("resize", a), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", o), i.value = void 0;
    }), window.addEventListener("resize", a, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", o, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? i.value = (u = e.locationStrategy(t, e, n)) == null ? void 0 : u.updateLocation : i.value = (l = Qo[e.locationStrategy](t, e, n)) == null ? void 0 : l.updateLocation;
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
function Bc() {
}
function Lc(e, t) {
  const n = fa(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Nc(e, t, n) {
  (Array.isArray(e.target.value) || Kl(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: a,
    preferredOrigin: r
  } = da(() => {
    const m = Oi(t.location, e.isRtl.value), y = t.origin === "overlap" ? m : t.origin === "auto" ? ui(m) : Oi(t.origin, e.isRtl.value);
    return m.side === y.side && m.align === ci(y).align ? {
      preferredAnchor: Ma(m),
      preferredOrigin: Ma(y)
    } : {
      preferredAnchor: m,
      preferredOrigin: y
    };
  }), [o, s, u, l] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((m) => E(() => {
    const y = parseFloat(t[m]);
    return isNaN(y) ? 1 / 0 : y;
  })), c = E(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const m = t.offset.split(" ").map(parseFloat);
      return m.length < 2 && m.push(0), m;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const v = new wl(4), g = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((y) => {
      y !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const y = v.values();
      if (pn(y.at(-1), y.at(-3)))
        return;
    }
    const m = b();
    m && v.push(m.flipped);
  });
  ae([e.target, e.contentEl], (m, y) => {
    let [p, w] = m, [k, S] = y;
    k && !Array.isArray(k) && g.unobserve(k), p && !Array.isArray(p) && g.observe(p), S && g.unobserve(S), w && g.observe(w);
  }, {
    immediate: !0
  }), at(() => {
    g.disconnect();
  });
  let h = new st({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function b() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (h = uo(e.target.value));
    const m = Lc(e.contentEl.value, e.isRtl.value), y = Vn(e.contentEl.value), p = 12;
    y.length || (y.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (m.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), m.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = y.reduce((A, x) => {
      const _ = kl(x);
      return A ? new st({
        x: Math.max(A.left, _.left),
        y: Math.max(A.top, _.top),
        width: Math.min(A.right, _.right) - Math.max(A.left, _.left),
        height: Math.min(A.bottom, _.bottom) - Math.max(A.top, _.top)
      }) : _;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let k = {
      anchor: a.value,
      origin: r.value
    };
    function S(A) {
      const x = new st(m), _ = or(A.anchor, h), L = or(A.origin, x);
      let {
        x: M,
        y: z
      } = Tc(_, L);
      switch (A.anchor.side) {
        case "top":
          z -= c.value[0];
          break;
        case "bottom":
          z += c.value[0];
          break;
        case "left":
          M -= c.value[0];
          break;
        case "right":
          M += c.value[0];
          break;
      }
      switch (A.anchor.align) {
        case "top":
          z -= c.value[1];
          break;
        case "bottom":
          z += c.value[1];
          break;
        case "left":
          M -= c.value[1];
          break;
        case "right":
          M += c.value[1];
          break;
      }
      return x.x += M, x.y += z, x.width = Math.min(x.width, u.value), x.height = Math.min(x.height, l.value), {
        overflows: Fa(x, w),
        x: M,
        y: z
      };
    }
    let I = 0, O = 0;
    const N = {
      x: 0,
      y: 0
    }, F = {
      x: !1,
      y: !1
    };
    let V = -1;
    for (; ; ) {
      if (V++ > 10) {
        co("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: A,
        y: x,
        overflows: _
      } = S(k);
      I += A, O += x, m.x += A, m.y += x;
      {
        const L = Ha(k.anchor), M = _.x.before || _.x.after, z = _.y.before || _.y.after;
        let J = !1;
        if (["x", "y"].forEach((j) => {
          if (j === "x" && M && !F.x || j === "y" && z && !F.y) {
            const X = {
              anchor: {
                ...k.anchor
              },
              origin: {
                ...k.origin
              }
            }, Ae = j === "x" ? L === "y" ? ci : ui : L === "y" ? ui : ci;
            X.anchor = Ae(X.anchor), X.origin = Ae(X.origin);
            const {
              overflows: ce
            } = S(X);
            (ce[j].before <= _[j].before && ce[j].after <= _[j].after || ce[j].before + ce[j].after < (_[j].before + _[j].after) / 2) && (k = X, J = F[j] = !0);
          }
        }), J) continue;
      }
      _.x.before && (I += _.x.before, m.x += _.x.before), _.x.after && (I -= _.x.after, m.x -= _.x.after), _.y.before && (O += _.y.before, m.y += _.y.before), _.y.after && (O -= _.y.after, m.y -= _.y.after);
      {
        const L = Fa(m, w);
        N.x = w.width - L.x.before - L.x.after, N.y = w.height - L.y.before - L.y.after, I += L.x.before, m.x += L.x.before, O += L.y.before, m.y += L.y.before;
      }
      break;
    }
    const C = Ha(k.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${k.anchor.side} ${k.anchor.align}`,
      transformOrigin: `${k.origin.side} ${k.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: Q(hi(O)),
      left: e.isRtl.value ? void 0 : Q(hi(I)),
      right: e.isRtl.value ? Q(hi(-I)) : void 0,
      minWidth: Q(C === "y" ? Math.min(o.value, h.width) : o.value),
      maxWidth: Q(sr(un(N.x, o.value === 1 / 0 ? 0 : o.value, u.value))),
      maxHeight: Q(sr(un(N.y, s.value === 1 / 0 ? 0 : s.value, l.value)))
    }), {
      available: N,
      contentBox: m,
      flipped: F
    };
  }
  return ae(() => [a.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => b()), je(() => {
    const m = b();
    if (!m) return;
    const {
      available: y,
      contentBox: p
    } = m;
    p.height > y.y && requestAnimationFrame(() => {
      b(), requestAnimationFrame(() => {
        b();
      });
    });
  }), {
    updateLocation: b
  };
}
function hi(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function sr(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let Vi = !0;
const $n = [];
function Rc(e) {
  !Vi || $n.length ? ($n.push(e), Mi()) : (Vi = !1, e(), Mi());
}
let lr = -1;
function Mi() {
  cancelAnimationFrame(lr), lr = requestAnimationFrame(() => {
    const e = $n.shift();
    e && e(), $n.length ? Mi() : Vi = !0;
  });
}
const Pn = {
  none: null,
  close: Mc,
  block: Hc,
  reposition: Fc
}, Dc = D({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Pn
  }
}, "VOverlay-scroll-strategies");
function Vc(e, t) {
  if (!Re) return;
  let n;
  yt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = la(), await new Promise((i) => setTimeout(i)), n.active && n.run(() => {
      var i;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (i = Pn[e.scrollStrategy]) == null || i.call(Pn, t, e, n);
    }));
  }), at(() => {
    n == null || n.stop();
  });
}
function Mc(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  es(e.targetEl.value ?? e.contentEl.value, t);
}
function Hc(e, t) {
  var o;
  const n = (o = e.root.value) == null ? void 0 : o.offsetParent, i = [.../* @__PURE__ */ new Set([...Vn(e.targetEl.value, t.contained ? n : void 0), ...Vn(e.contentEl.value, t.contained ? n : void 0)])].filter((s) => !s.classList.contains("v-overlay-scroll-blocked")), a = window.innerWidth - document.documentElement.offsetWidth, r = ((s) => ma(s) && s)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), i.forEach((s, u) => {
    s.style.setProperty("--v-body-scroll-x", Q(-s.scrollLeft)), s.style.setProperty("--v-body-scroll-y", Q(-s.scrollTop)), s !== document.documentElement && s.style.setProperty("--v-scrollbar-offset", Q(a)), s.classList.add("v-overlay-scroll-blocked");
  }), at(() => {
    i.forEach((s, u) => {
      const l = parseFloat(s.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(s.style.getPropertyValue("--v-body-scroll-y")), d = s.style.scrollBehavior;
      s.style.scrollBehavior = "auto", s.style.removeProperty("--v-body-scroll-x"), s.style.removeProperty("--v-body-scroll-y"), s.style.removeProperty("--v-scrollbar-offset"), s.classList.remove("v-overlay-scroll-blocked"), s.scrollLeft = -l, s.scrollTop = -c, s.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Fc(e, t, n) {
  let i = !1, a = -1, r = -1;
  function o(s) {
    Rc(() => {
      var c, d;
      const u = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, s), i = (performance.now() - u) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (s) => s() : requestIdleCallback)(() => {
    n.run(() => {
      es(e.targetEl.value ?? e.contentEl.value, (s) => {
        i ? (cancelAnimationFrame(a), a = requestAnimationFrame(() => {
          a = requestAnimationFrame(() => {
            o(s);
          });
        })) : o(s);
      });
    });
  }), at(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(a);
  });
}
function es(e, t) {
  const n = [document, ...Vn(e)];
  n.forEach((i) => {
    i.addEventListener("scroll", t, {
      passive: !0
    });
  }), at(() => {
    n.forEach((i) => {
      i.removeEventListener("scroll", t);
    });
  });
}
const Hi = Symbol.for("vuetify:v-menu"), $c = D({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Uc(e, t) {
  let n = () => {
  };
  function i(o) {
    n == null || n();
    const s = Number(o ? e.openDelay : e.closeDelay);
    return new Promise((u) => {
      n = _l(s, () => {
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
const Gc = D({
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
  ...$c()
}, "VOverlay-activator");
function jc(e, t) {
  let {
    isActive: n,
    isTop: i,
    contentEl: a
  } = t;
  const r = Pe("useActivator"), o = G();
  let s = !1, u = !1, l = !0;
  const c = E(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = E(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Uc(e, (O) => {
    O === (e.openOnHover && s || c.value && u) && !(e.openOnHover && n.value && !i.value) && (n.value !== O && (l = !0), n.value = O);
  }), g = G(), h = {
    onClick: (O) => {
      O.stopPropagation(), o.value = O.currentTarget || O.target, n.value || (g.value = [O.clientX, O.clientY]), n.value = !n.value;
    },
    onMouseenter: (O) => {
      var N;
      (N = O.sourceCapabilities) != null && N.firesTouchEvents || (s = !0, o.value = O.currentTarget || O.target, f());
    },
    onMouseleave: (O) => {
      s = !1, v();
    },
    onFocus: (O) => {
      Sl(O.target, ":focus-visible") !== !1 && (u = !0, O.stopPropagation(), o.value = O.currentTarget || O.target, f());
    },
    onBlur: (O) => {
      u = !1, O.stopPropagation(), v();
    }
  }, b = E(() => {
    const O = {};
    return d.value && (O.onClick = h.onClick), e.openOnHover && (O.onMouseenter = h.onMouseenter, O.onMouseleave = h.onMouseleave), c.value && (O.onFocus = h.onFocus, O.onBlur = h.onBlur), O;
  }), m = E(() => {
    const O = {};
    if (e.openOnHover && (O.onMouseenter = () => {
      s = !0, f();
    }, O.onMouseleave = () => {
      s = !1, v();
    }), c.value && (O.onFocusin = () => {
      u = !0, f();
    }, O.onFocusout = () => {
      u = !1, v();
    }), e.closeOnContentClick) {
      const N = Se(Hi, null);
      O.onClick = () => {
        n.value = !1, N == null || N.closeParents();
      };
    }
    return O;
  }), y = E(() => {
    const O = {};
    return e.openOnHover && (O.onMouseenter = () => {
      l && (s = !0, l = !1, f());
    }, O.onMouseleave = () => {
      s = !1, v();
    }), O;
  });
  ae(i, (O) => {
    var N;
    O && (e.openOnHover && !s && (!c.value || !u) || c.value && !u && (!e.openOnHover || !s)) && !((N = a.value) != null && N.contains(document.activeElement)) && (n.value = !1);
  }), ae(n, (O) => {
    O || setTimeout(() => {
      g.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = Nn();
  yt(() => {
    p.value && je(() => {
      o.value = p.el;
    });
  });
  const w = Nn(), k = E(() => e.target === "cursor" && g.value ? g.value : w.value ? w.el : ts(e.target, r) || o.value), S = E(() => Array.isArray(k.value) ? void 0 : k.value);
  let I;
  return ae(() => !!e.activator, (O) => {
    O && Re ? (I = la(), I.run(() => {
      zc(e, r, {
        activatorEl: o,
        activatorEvents: b
      });
    })) : I && I.stop();
  }, {
    flush: "post",
    immediate: !0
  }), at(() => {
    I == null || I.stop();
  }), {
    activatorEl: o,
    activatorRef: p,
    target: k,
    targetEl: S,
    targetRef: w,
    activatorEvents: b,
    contentEvents: m,
    scrimEvents: y
  };
}
function zc(e, t, n) {
  let {
    activatorEl: i,
    activatorEvents: a
  } = n;
  ae(() => e.activator, (u, l) => {
    if (l && u !== l) {
      const c = s(l);
      c && o(c);
    }
    u && je(() => r());
  }, {
    immediate: !0
  }), ae(() => e.activatorProps, () => {
    r();
  }), at(() => {
    o();
  });
  function r() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    u && Pl(u, q(a.value, l));
  }
  function o() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    u && Al(u, q(a.value, l));
  }
  function s() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const l = ts(u, t);
    return i.value = (l == null ? void 0 : l.nodeType) === Node.ELEMENT_NODE ? l : void 0, i.value;
  }
}
function ts(e, t) {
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
function Wc() {
  if (!Re) return le(!1);
  const {
    ssr: e
  } = Uo();
  if (e) {
    const t = le(!1);
    return kt(() => {
      t.value = !0;
    }), t;
  } else
    return le(!0);
}
const qc = D({
  eager: Boolean
}, "lazy");
function Xc(e, t) {
  const n = le(!1), i = R(() => n.value || e.eager || t.value);
  ae(t, () => n.value = !0);
  function a() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: i,
    onAfterLeave: a
  };
}
function xa() {
  const t = Pe("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const ur = Symbol.for("vuetify:stack"), an = Rt([]);
function Yc(e, t, n) {
  const i = Pe("useStack"), a = !n, r = Se(ur, void 0), o = Rt({
    activeChildren: /* @__PURE__ */ new Set()
  });
  nt(ur, o);
  const s = le(Number(mt(t)));
  jt(e, () => {
    var d;
    const c = (d = an.at(-1)) == null ? void 0 : d[1];
    s.value = c ? c + 10 : Number(mt(t)), a && an.push([i.uid, s.value]), r == null || r.activeChildren.add(i.uid), at(() => {
      if (a) {
        const f = ge(an).findIndex((v) => v[0] === i.uid);
        an.splice(f, 1);
      }
      r == null || r.activeChildren.delete(i.uid);
    });
  });
  const u = le(!0);
  a && yt(() => {
    var d;
    const c = ((d = an.at(-1)) == null ? void 0 : d[0]) === i.uid;
    setTimeout(() => u.value = c);
  });
  const l = R(() => !o.activeChildren.size);
  return {
    globalTop: sa(u),
    localTop: l,
    stackStyles: R(() => ({
      zIndex: s.value
    }))
  };
}
function Zc(e) {
  return {
    teleportTarget: E(() => {
      const n = e();
      if (n === !0 || !Re) return;
      const i = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (i == null) {
        Xn(`Unable to locate target ${n}`);
        return;
      }
      let a = [...i.children].find((r) => r.matches(".v-overlay-container"));
      return a || (a = document.createElement("div"), a.className = "v-overlay-container", i.appendChild(a)), a;
    })
  };
}
function Kc() {
  return !0;
}
function ns(e, t, n) {
  if (!e || is(e, n) === !1) return !1;
  const i = vo(t);
  if (typeof ShadowRoot < "u" && i instanceof ShadowRoot && i.host === e.target) return !1;
  const a = (typeof n.value == "object" && n.value.include || (() => []))();
  return a.push(t), !a.some((r) => r == null ? void 0 : r.contains(e.target));
}
function is(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || Kc)(e);
}
function Jc(e, t, n) {
  const i = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && ns(e, t, n) && setTimeout(() => {
    is(e, n) && i && i(e);
  }, 0);
}
function cr(e, t) {
  const n = vo(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const dr = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (a) => Jc(a, e, t), i = (a) => {
      e._clickOutside.lastMousedownWasOutside = ns(a, e, t);
    };
    cr(e, (a) => {
      a.addEventListener("click", n, !0), a.addEventListener("mousedown", i, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: i
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (cr(e, (n) => {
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
function Qc(e) {
  const {
    modelValue: t,
    color: n,
    ...i
  } = e;
  return T(Dt, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && P("div", q({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, i), null)]
  });
}
const ka = D({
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
  ...Gc(),
  ...he(),
  ...Pt(),
  ...qc(),
  ...Oc(),
  ...Dc(),
  ...De(),
  ...Zn()
}, "VOverlay"), Un = Z()({
  name: "VOverlay",
  directives: {
    vClickOutside: dr
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...ka()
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
    const r = Pe("VOverlay"), o = G(), s = G(), u = G(), l = we(e, "modelValue"), c = E({
      get: () => l.value,
      set: (ee) => {
        ee && e.disabled || (l.value = ee);
      }
    }), {
      themeClasses: d
    } = Ue(e), {
      rtlClasses: f,
      isRtl: v
    } = Vt(), {
      hasContent: g,
      onAfterLeave: h
    } = Xc(e, c), b = et(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: m,
      localTop: y,
      stackStyles: p
    } = Yc(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: k,
      target: S,
      targetEl: I,
      targetRef: O,
      activatorEvents: N,
      contentEvents: F,
      scrimEvents: V
    } = jc(e, {
      isActive: c,
      isTop: y,
      contentEl: u
    }), {
      teleportTarget: C
    } = Zc(() => {
      var Ee, Ze, dt;
      const ee = e.attach || e.contained;
      if (ee) return ee;
      const _e = ((Ee = w == null ? void 0 : w.value) == null ? void 0 : Ee.getRootNode()) || ((dt = (Ze = r.proxy) == null ? void 0 : Ze.$el) == null ? void 0 : dt.getRootNode());
      return _e instanceof ShadowRoot ? _e : !1;
    }), {
      dimensionStyles: A
    } = At(e), x = Wc(), {
      scopeId: _
    } = xa();
    ae(() => e.disabled, (ee) => {
      ee && (c.value = !1);
    });
    const {
      contentStyles: L,
      updateLocation: M
    } = Ic(e, {
      isRtl: v,
      contentEl: u,
      target: S,
      isActive: c
    });
    Vc(e, {
      root: o,
      contentEl: u,
      targetEl: I,
      isActive: c,
      updateLocation: M
    });
    function z(ee) {
      a("click:outside", ee), e.persistent ? K() : c.value = !1;
    }
    function J(ee) {
      return c.value && m.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || ee.target === s.value || ee instanceof MouseEvent && ee.shadowTarget === s.value);
    }
    Re && ae(c, (ee) => {
      ee ? window.addEventListener("keydown", j) : window.removeEventListener("keydown", j);
    }, {
      immediate: !0
    }), it(() => {
      Re && window.removeEventListener("keydown", j);
    });
    function j(ee) {
      var _e, Ee, Ze;
      ee.key === "Escape" && m.value && ((_e = u.value) != null && _e.contains(document.activeElement) || a("keydown", ee), e.persistent ? K() : (c.value = !1, (Ee = u.value) != null && Ee.contains(document.activeElement) && ((Ze = w.value) == null || Ze.focus())));
    }
    function X(ee) {
      ee.key === "Escape" && !m.value || a("keydown", ee);
    }
    const Ae = Ru();
    jt(() => e.closeOnBack, () => {
      Du(Ae, (ee) => {
        m.value && c.value ? (ee(!1), e.persistent ? K() : c.value = !1) : ee();
      });
    });
    const ce = G();
    ae(() => c.value && (e.absolute || e.contained) && C.value == null, (ee) => {
      if (ee) {
        const _e = Yl(o.value);
        _e && _e !== document.scrollingElement && (ce.value = _e.scrollTop);
      }
    });
    function K() {
      e.noClickAnimation || u.value && Gt(u.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: Dn
      });
    }
    function de() {
      a("afterEnter");
    }
    function fe() {
      h(), a("afterLeave");
    }
    return ne(() => {
      var ee;
      return P(me, null, [(ee = n.activator) == null ? void 0 : ee.call(n, {
        isActive: c.value,
        targetRef: O,
        props: q({
          ref: k
        }, N.value, e.activatorProps)
      }), x.value && g.value && T(ll, {
        disabled: !C.value,
        to: C.value
      }, {
        default: () => [P("div", q({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: Q(ce.value)
          }, e.style],
          ref: o,
          onKeydown: X
        }, _, i), [T(Qc, q({
          color: b,
          modelValue: c.value && !!e.scrim,
          ref: s
        }, V.value), null), T(rt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: S.value,
          onAfterEnter: de,
          onAfterLeave: fe
        }, {
          default: () => {
            var _e;
            return [lt(P("div", q({
              ref: u,
              class: ["v-overlay__content", e.contentClass],
              style: [A.value, L.value]
            }, F.value, e.contentProps), [(_e = n.default) == null ? void 0 : _e.call(n, {
              isActive: c
            })]), [[yn, c.value], [dr, {
              handler: z,
              closeConditional: J,
              include: () => [w.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: w,
      scrimEl: s,
      target: S,
      animateClick: K,
      contentEl: u,
      globalTop: m,
      localTop: y,
      updateLocation: M
    };
  }
}), gi = Symbol("Forwarded refs");
function mi(e, t) {
  let n = e;
  for (; n; ) {
    const i = Reflect.getOwnPropertyDescriptor(n, t);
    if (i) return i;
    n = Object.getPrototypeOf(n);
  }
}
function ei(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  return e[gi] = n, new Proxy(e, {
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
          const l = mi(u.value, r) ?? ("_" in u.value ? mi((s = u.value._) == null ? void 0 : s.setupState, r) : void 0);
          if (l) return l;
        }
        for (const u of n) {
          const l = u.value && u.value[gi];
          if (!l) continue;
          const c = l.slice();
          for (; c.length; ) {
            const d = c.shift(), f = mi(d.value, r);
            if (f) return f;
            const v = d.value && d.value[gi];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const ed = D({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...We(ka({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: nu
    }
  }), ["absolute"])
}, "VMenu"), Pa = Z()({
  name: "VMenu",
  props: ed(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = we(e, "modelValue"), {
      scopeId: a
    } = xa(), {
      isRtl: r
    } = Vt(), o = Xt(), s = R(() => e.id || `v-menu-${o}`), u = G(), l = Se(Hi, null), c = le(/* @__PURE__ */ new Set());
    nt(Hi, {
      register() {
        c.value.add(o);
      },
      unregister() {
        c.value.delete(o);
      },
      closeParents(b) {
        setTimeout(() => {
          var m;
          !c.value.size && !e.persistent && (b == null || (m = u.value) != null && m.contentEl && !Cl(b, u.value.contentEl)) && (i.value = !1, l == null || l.closeParents());
        }, 40);
      }
    }), it(() => {
      l == null || l.unregister(), document.removeEventListener("focusin", d);
    }), ul(() => i.value = !1);
    async function d(b) {
      var p, w, k;
      const m = b.relatedTarget, y = b.target;
      await je(), i.value && m !== y && ((p = u.value) != null && p.contentEl) && // We're the topmost menu
      ((w = u.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, u.value.contentEl].includes(y) && // It isn't inside the menu body
      !u.value.contentEl.contains(y) && ((k = Ti(u.value.contentEl)[0]) == null || k.focus());
    }
    ae(i, (b) => {
      b ? (l == null || l.register(), Re && document.addEventListener("focusin", d, {
        once: !0
      })) : (l == null || l.unregister(), Re && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(b) {
      l == null || l.closeParents(b);
    }
    function v(b) {
      var m, y, p, w, k;
      if (!e.disabled)
        if (b.key === "Tab" || b.key === "Enter" && !e.closeOnContentClick) {
          if (b.key === "Enter" && (b.target instanceof HTMLTextAreaElement || b.target instanceof HTMLInputElement && b.target.closest("form"))) return;
          b.key === "Enter" && b.preventDefault(), so(Ti((m = u.value) == null ? void 0 : m.contentEl, !1), b.shiftKey ? "prev" : "next", (I) => I.tabIndex >= 0) || (i.value = !1, (p = (y = u.value) == null ? void 0 : y.activatorEl) == null || p.focus());
        } else e.submenu && b.key === (r.value ? "ArrowRight" : "ArrowLeft") && (i.value = !1, (k = (w = u.value) == null ? void 0 : w.activatorEl) == null || k.focus());
    }
    function g(b) {
      var y;
      if (e.disabled) return;
      const m = (y = u.value) == null ? void 0 : y.contentEl;
      m && i.value ? b.key === "ArrowDown" ? (b.preventDefault(), b.stopImmediatePropagation(), ln(m, "next")) : b.key === "ArrowUp" ? (b.preventDefault(), b.stopImmediatePropagation(), ln(m, "prev")) : e.submenu && (b.key === (r.value ? "ArrowRight" : "ArrowLeft") ? i.value = !1 : b.key === (r.value ? "ArrowLeft" : "ArrowRight") && (b.preventDefault(), ln(m, "first"))) : (e.submenu ? b.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(b.key)) && (i.value = !0, b.preventDefault(), setTimeout(() => setTimeout(() => g(b))));
    }
    const h = E(() => q({
      "aria-haspopup": "menu",
      "aria-expanded": String(i.value),
      "aria-controls": s.value,
      onKeydown: g
    }, e.activatorProps));
    return ne(() => {
      const b = Un.filterProps(e);
      return T(Un, q({
        ref: u,
        id: s.value,
        class: ["v-menu", e.class],
        style: e.style
      }, b, {
        modelValue: i.value,
        "onUpdate:modelValue": (m) => i.value = m,
        absolute: !0,
        activatorProps: h.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, a), {
        activator: n.activator,
        default: function() {
          for (var m = arguments.length, y = new Array(m), p = 0; p < m; p++)
            y[p] = arguments[p];
          return T(ze, {
            root: "VMenu"
          }, {
            default: () => {
              var w;
              return [(w = n.default) == null ? void 0 : w.call(n, ...y)];
            }
          });
        }
      });
    }), ei({
      id: s,
      ΨopenChildren: c
    }, u);
  }
}), td = D({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...he(),
  ...Zn({
    transition: {
      component: yo
    }
  })
}, "VCounter"), nd = Z()({
  name: "VCounter",
  functional: !0,
  props: td(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ne(() => T(rt, {
      transition: e.transition
    }, {
      default: () => [lt(P("div", {
        class: $(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: te(e.style)
      }, [n.default ? n.default({
        counter: i.value,
        max: e.max,
        value: e.value
      }) : i.value]), [[yn, e.active]])]
    })), {};
  }
}), id = D({
  floating: Boolean,
  ...he()
}, "VFieldLabel"), En = Z()({
  name: "VFieldLabel",
  props: id(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => T(Wu, {
      class: $(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), ad = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], as = D({
  appendInnerIcon: ye,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: ye,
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
  prependInnerIcon: ye,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => ad.includes(e)
  },
  "onClick:clear": $e(),
  "onClick:appendInner": $e(),
  "onClick:prependInner": $e(),
  ...he(),
  ...xo(),
  ...pt(),
  ...De()
}, "VField"), fr = Z()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ..._a(),
    ...as()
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
    } = Ue(e), {
      loaderClasses: o
    } = ko(e), {
      focusClasses: s,
      isFocused: u,
      focus: l,
      blur: c
    } = Fo(e), {
      InputIcon: d
    } = Ho(e), {
      roundedClasses: f
    } = bt(e), {
      rtlClasses: v
    } = Vt(), g = R(() => e.dirty || e.active), h = R(() => !!(e.label || a.label)), b = R(() => !e.singleLine && h.value), m = Xt(), y = E(() => e.id || `input-${m}`), p = R(() => `${y.value}-messages`), w = G(), k = G(), S = G(), I = E(() => ["plain", "underlined"].includes(e.variant)), O = E(() => e.error || e.disabled ? void 0 : g.value && u.value ? e.color : e.baseColor), N = E(() => {
      if (!(!e.iconColor || e.glow && !u.value))
        return e.iconColor === !0 ? O.value : e.iconColor;
    }), {
      backgroundColorClasses: F,
      backgroundColorStyles: V
    } = et(() => e.bgColor), {
      textColorClasses: C,
      textColorStyles: A
    } = Et(O);
    ae(g, (L) => {
      if (b.value) {
        const M = w.value.$el, z = k.value.$el;
        requestAnimationFrame(() => {
          const J = fa(M), j = z.getBoundingClientRect(), X = j.x - J.x, Ae = j.y - J.y - (J.height / 2 - j.height / 2), ce = j.width / 0.75, K = Math.abs(ce - J.width) > 1 ? {
            maxWidth: Q(ce)
          } : void 0, de = getComputedStyle(M), fe = getComputedStyle(z), ee = parseFloat(de.transitionDuration) * 1e3 || 150, _e = parseFloat(fe.getPropertyValue("--v-field-label-scale")), Ee = fe.getPropertyValue("color");
          M.style.visibility = "visible", z.style.visibility = "hidden", Gt(M, {
            transform: `translate(${X}px, ${Ae}px) scale(${_e})`,
            color: Ee,
            ...K
          }, {
            duration: ee,
            easing: Dn,
            direction: L ? "normal" : "reverse"
          }).finished.then(() => {
            M.style.removeProperty("visibility"), z.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const x = E(() => ({
      isActive: g,
      isFocused: u,
      controlRef: S,
      blur: c,
      focus: l
    }));
    function _(L) {
      L.target !== document.activeElement && L.preventDefault();
    }
    return ne(() => {
      var X, Ae, ce;
      const L = e.variant === "outlined", M = !!(a["prepend-inner"] || e.prependInnerIcon), z = !!(e.clearable || a.clear) && !e.disabled, J = !!(a["append-inner"] || e.appendInnerIcon || z), j = () => a.label ? a.label({
        ...x.value,
        label: e.label,
        props: {
          for: y.value
        }
      }) : e.label;
      return P("div", q({
        class: ["v-field", {
          "v-field--active": g.value,
          "v-field--appended": J,
          "v-field--center-affix": e.centerAffix ?? !I.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": M,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !j(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, F.value, s.value, o.value, f.value, v.value, e.class],
        style: [V.value, e.style],
        onClick: _
      }, n), [P("div", {
        class: "v-field__overlay"
      }, null), T(Bu, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: a.loader
      }), M && P("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && T(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: N.value
      }, null), (X = a["prepend-inner"]) == null ? void 0 : X.call(a, x.value)]), P("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && b.value && T(En, {
        key: "floating-label",
        ref: k,
        class: $([C.value]),
        floating: !0,
        for: y.value,
        style: te(A.value)
      }, {
        default: () => [j()]
      }), h.value && T(En, {
        key: "label",
        ref: w,
        for: y.value
      }, {
        default: () => [j()]
      }), ((Ae = a.default) == null ? void 0 : Ae.call(a, {
        ...x.value,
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
      }, null)]), z && T(ru, {
        key: "clear"
      }, {
        default: () => [lt(P("div", {
          class: "v-field__clearable",
          onMousedown: (K) => {
            K.preventDefault(), K.stopPropagation();
          }
        }, [T(ze, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [a.clear ? a.clear({
            ...x.value,
            props: {
              onFocus: l,
              onBlur: c,
              onClick: e["onClick:clear"],
              tabindex: -1
            }
          }) : T(d, {
            name: "clear",
            onFocus: l,
            onBlur: c,
            tabindex: -1
          }, null)]
        })]), [[yn, e.dirty]])]
      }), J && P("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(ce = a["append-inner"]) == null ? void 0 : ce.call(a, x.value), e.appendInnerIcon && T(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), P("div", {
        class: $(["v-field__outline", C.value]),
        style: te(A.value)
      }, [L && P(me, null, [P("div", {
        class: "v-field__outline__start"
      }, null), b.value && P("div", {
        class: "v-field__outline__notch"
      }, [T(En, {
        ref: k,
        floating: !0,
        for: y.value
      }, {
        default: () => [j()]
      })]), P("div", {
        class: "v-field__outline__end"
      }, null)]), I.value && b.value && T(En, {
        ref: k,
        floating: !0,
        for: y.value
      }, {
        default: () => [j()]
      })])]);
    }), {
      controlRef: S,
      fieldIconColor: N
    };
  }
}), rd = ["color", "file", "time", "date", "datetime-local", "week", "month"], rs = D({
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
  ...$o(),
  ...as()
}, "VTextField"), Fi = Z()({
  name: "VTextField",
  directives: {
    vIntersect: Mn
  },
  inheritAttrs: !1,
  props: rs(),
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
    const r = we(e, "modelValue"), {
      isFocused: o,
      focus: s,
      blur: u
    } = Fo(e), l = E(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = E(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = E(() => ["plain", "underlined"].includes(e.variant));
    function f(S, I) {
      var O, N;
      !e.autofocus || !S || (N = (O = I[0].target) == null ? void 0 : O.focus) == null || N.call(O);
    }
    const v = G(), g = G(), h = G(), b = E(() => rd.includes(e.type) || e.persistentPlaceholder || o.value || e.active);
    function m() {
      o.value || s(), je(() => {
        var S;
        h.value !== document.activeElement && ((S = h.value) == null || S.focus());
      });
    }
    function y(S) {
      i("mousedown:control", S), S.target !== h.value && (m(), S.preventDefault());
    }
    function p(S) {
      i("click:control", S);
    }
    function w(S, I) {
      S.stopPropagation(), m(), je(() => {
        r.value = null, I(), oo(e["onClick:clear"], S);
      });
    }
    function k(S) {
      var O;
      const I = S.target;
      if (r.value = I.value, (O = e.modelModifiers) != null && O.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [I.selectionStart, I.selectionEnd];
        je(() => {
          I.selectionStart = N[0], I.selectionEnd = N[1];
        });
      }
    }
    return ne(() => {
      const S = !!(a.counter || e.counter !== !1 && e.counter != null), I = !!(S || a.details), [O, N] = pl(n), {
        modelValue: F,
        ...V
      } = ar.filterProps(e), C = fr.filterProps(e);
      return T(ar, q({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (A) => r.value = A,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, O, V, {
        centerAffix: !d.value,
        focused: o.value
      }), {
        ...a,
        default: (A) => {
          let {
            id: x,
            isDisabled: _,
            isDirty: L,
            isReadonly: M,
            isValid: z,
            reset: J
          } = A;
          return T(fr, q({
            ref: g,
            onMousedown: y,
            onClick: p,
            "onClick:clear": (j) => w(j, J),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, C, {
            id: x.value,
            active: b.value || L.value,
            dirty: L.value || e.dirty,
            disabled: _.value,
            focused: o.value,
            error: z.value === !1
          }), {
            ...a,
            default: (j) => {
              let {
                props: {
                  class: X,
                  ...Ae
                }
              } = j;
              const ce = lt(P("input", q({
                ref: h,
                value: r.value,
                onInput: k,
                autofocus: e.autofocus,
                readonly: M.value,
                disabled: _.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: m,
                onBlur: u
              }, Ae, N), null), [[Mn, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return P(me, null, [e.prefix && P("span", {
                class: "v-text-field__prefix"
              }, [P("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), a.default ? P("div", {
                class: $(X),
                "data-no-activator": ""
              }, [a.default(), ce]) : cl(ce, {
                class: X
              }), e.suffix && P("span", {
                class: "v-text-field__suffix"
              }, [P("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: I ? (A) => {
          var x;
          return P(me, null, [(x = a.details) == null ? void 0 : x.call(a, A), S && P(me, null, [P("span", null, null), T(nd, {
            active: e.persistentCounter || o.value,
            value: l.value,
            max: c.value,
            disabled: e.disabled
          }, a.counter)])]);
        } : void 0
      });
    }), ei({}, v, g, h);
  }
}), od = ga("v-picker-title"), os = D({
  color: String,
  ...Zt(),
  ...he(),
  ...Pt(),
  ...Jt(),
  ...wa(),
  ...Po(),
  ...pt(),
  ...Xe(),
  ...De()
}, "VSheet"), vr = Z()({
  name: "VSheet",
  props: os(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = et(() => e.color), {
      borderClasses: o
    } = Kt(e), {
      dimensionStyles: s
    } = At(e), {
      elevationClasses: u
    } = Qt(e), {
      locationStyles: l
    } = Sa(e), {
      positionClasses: c
    } = Ao(e), {
      roundedClasses: d
    } = bt(e);
    return ne(() => T(e.tag, {
      class: $(["v-sheet", i.value, a.value, o.value, u.value, c.value, d.value, e.class]),
      style: te([r.value, s.value, l.value, e.style])
    }, n)), {};
  }
}), ss = D({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...os()
}, "VPicker"), hr = Z()({
  name: "VPicker",
  props: ss(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = et(() => e.color);
    return ne(() => {
      const r = vr.filterProps(e), o = !!(e.title || n.title);
      return T(vr, q(r, {
        color: e.bgColor,
        class: ["v-picker", {
          "v-picker--divided": e.divided,
          "v-picker--landscape": e.landscape,
          "v-picker--with-actions": !!n.actions
        }, e.class],
        style: e.style
      }), {
        default: () => {
          var s;
          return [!e.hideHeader && P("div", {
            key: "header",
            class: $([i.value]),
            style: te([a.value])
          }, [o && T(od, {
            key: "picker-title"
          }, {
            default: () => {
              var u;
              return [((u = n.title) == null ? void 0 : u.call(n)) ?? e.title];
            }
          }), n.header && P("div", {
            class: "v-picker__header"
          }, [n.header()])]), P("div", {
            class: "v-picker__body"
          }, [(s = n.default) == null ? void 0 : s.call(n)]), n.actions && T(ze, {
            defaults: {
              VBtn: {
                slim: !0,
                variant: "text"
              }
            }
          }, {
            default: () => [P("div", {
              class: "v-picker__actions"
            }, [n.actions()])]
          })];
        }
      });
    }), {};
  }
}), sd = Symbol.for("vuetify:date-options");
function ls(e, t, n) {
  const i = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), a = [t];
  for (let r = 1; r < i; r++) {
    const o = e.addDays(t, r);
    a.push(o);
  }
  return n && a.push(e.endOfDay(n)), a;
}
function ld(e, t) {
  const n = Rt(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return ae(t.current, (i) => {
    n.locale = e.locale[i] ?? i ?? n.locale;
  }), n;
}
function Mt() {
  const e = Se(sd);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Yt();
  return ld(e, t);
}
const us = D({
  modelValue: null,
  color: String,
  cancelText: {
    type: String,
    default: "$vuetify.confirmEdit.cancel"
  },
  okText: {
    type: String,
    default: "$vuetify.confirmEdit.ok"
  },
  disabled: {
    type: [Boolean, Array],
    default: void 0
  },
  hideActions: Boolean
}, "VConfirmEdit"), gr = Z()({
  name: "VConfirmEdit",
  props: us(),
  emits: {
    cancel: () => !0,
    save: (e) => !0,
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = we(e, "modelValue"), r = G();
    yt(() => {
      r.value = structuredClone(ge(a.value));
    });
    const {
      t: o
    } = Yt(), s = E(() => pn(a.value, r.value));
    function u(h) {
      return typeof e.disabled == "boolean" ? e.disabled : Array.isArray(e.disabled) ? e.disabled.includes(h) : s.value;
    }
    const l = E(() => u("save")), c = E(() => u("cancel"));
    function d() {
      a.value = r.value, n("save", r.value);
    }
    function f() {
      r.value = structuredClone(ge(a.value)), n("cancel");
    }
    function v(h) {
      return P(me, null, [T(Je, q({
        disabled: c.value,
        variant: "text",
        color: e.color,
        onClick: f,
        text: o(e.cancelText)
      }, h), null), T(Je, q({
        disabled: l.value,
        variant: "text",
        color: e.color,
        onClick: d,
        text: o(e.okText)
      }, h), null)]);
    }
    let g = !1;
    return ne(() => {
      var h;
      return P(me, null, [(h = i.default) == null ? void 0 : h.call(i, {
        model: r,
        save: d,
        cancel: f,
        isPristine: s.value,
        get actions() {
          return g = !0, v;
        }
      }), !e.hideActions && !g && v()]);
    }), {
      save: d,
      cancel: f,
      isPristine: s
    };
  }
}), ud = ga("v-spacer", "div", "VSpacer"), cs = D({
  active: {
    type: [String, Array],
    default: void 0
  },
  controlHeight: [Number, String],
  disabled: {
    type: [Boolean, String, Array],
    default: null
  },
  nextIcon: {
    type: ye,
    default: "$next"
  },
  prevIcon: {
    type: ye,
    default: "$prev"
  },
  modeIcon: {
    type: ye,
    default: "$subgroup"
  },
  text: String,
  viewMode: {
    type: String,
    default: "month"
  }
}, "VDatePickerControls"), mr = Z()({
  name: "VDatePickerControls",
  props: cs(),
  emits: {
    "click:year": () => !0,
    "click:month": () => !0,
    "click:prev": () => !0,
    "click:next": () => !0,
    "click:text": () => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = E(() => Array.isArray(e.disabled) ? e.disabled.includes("text") : !!e.disabled), a = E(() => Array.isArray(e.disabled) ? e.disabled.includes("mode") : !!e.disabled), r = E(() => Array.isArray(e.disabled) ? e.disabled.includes("prev") : !!e.disabled), o = E(() => Array.isArray(e.disabled) ? e.disabled.includes("next") : !!e.disabled);
    function s() {
      n("click:prev");
    }
    function u() {
      n("click:next");
    }
    function l() {
      n("click:year");
    }
    function c() {
      n("click:month");
    }
    return ne(() => P("div", {
      class: $(["v-date-picker-controls"]),
      style: {
        "--v-date-picker-controls-height": Q(e.controlHeight)
      }
    }, [T(Je, {
      class: "v-date-picker-controls__month-btn",
      "data-testid": "month-btn",
      disabled: i.value,
      text: e.text,
      variant: "text",
      rounded: !0,
      onClick: c
    }, null), T(Je, {
      class: "v-date-picker-controls__mode-btn",
      "data-testid": "year-btn",
      disabled: a.value,
      density: "comfortable",
      icon: e.modeIcon,
      variant: "text",
      onClick: l
    }, null), T(ud, null, null), P("div", {
      class: "v-date-picker-controls__month"
    }, [T(Je, {
      "data-testid": "prev-month",
      disabled: r.value,
      density: "comfortable",
      icon: e.prevIcon,
      variant: "text",
      onClick: s
    }, null), T(Je, {
      "data-testid": "next-month",
      disabled: o.value,
      icon: e.nextIcon,
      density: "comfortable",
      variant: "text",
      onClick: u
    }, null)])])), {};
  }
}), cd = D({
  appendIcon: ye,
  color: String,
  header: String,
  transition: String,
  onClick: $e()
}, "VDatePickerHeader"), yr = Z()({
  name: "VDatePickerHeader",
  props: cd(),
  emits: {
    click: () => !0,
    "click:append": () => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = et(() => e.color);
    function o() {
      n("click");
    }
    function s() {
      n("click:append");
    }
    return ne(() => {
      const u = !!(i.default || e.header), l = !!(i.append || e.appendIcon);
      return P("div", {
        class: $(["v-date-picker-header", {
          "v-date-picker-header--clickable": !!e.onClick
        }, a.value]),
        style: te(r.value),
        onClick: o
      }, [i.prepend && P("div", {
        key: "prepend",
        class: "v-date-picker-header__prepend"
      }, [i.prepend()]), u && T(rt, {
        key: "content",
        name: e.transition
      }, {
        default: () => {
          var c;
          return [P("div", {
            key: e.header,
            class: "v-date-picker-header__content"
          }, [((c = i.default) == null ? void 0 : c.call(i)) ?? e.header])];
        }
      }), l && P("div", {
        class: "v-date-picker-header__append"
      }, [i.append ? T(ze, {
        key: "append-defaults",
        disabled: !e.appendIcon,
        defaults: {
          VBtn: {
            icon: e.appendIcon,
            variant: "text"
          }
        }
      }, {
        default: () => {
          var c;
          return [(c = i.append) == null ? void 0 : c.call(i)];
        }
      }) : T(Je, {
        key: "append-btn",
        icon: e.appendIcon,
        variant: "text",
        onClick: s
      }, null)])]);
    }), {};
  }
}), dd = D({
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
function fd(e) {
  const t = Mt(), n = we(e, "modelValue", [], (v) => Fe(v).map((g) => t.date(g))), i = E(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), a = we(e, "year", void 0, (v) => {
    const g = v != null ? Number(v) : t.getYear(i.value);
    return t.startOfYear(t.setYear(t.date(), g));
  }, (v) => t.getYear(v)), r = we(e, "month", void 0, (v) => {
    const g = v != null ? Number(v) : t.getMonth(i.value), h = t.setYear(t.startOfMonth(t.date()), t.getYear(a.value));
    return t.setMonth(h, g);
  }, (v) => t.getMonth(v)), o = E(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((g) => (g + v) % 7);
  }), s = E(() => {
    const v = t.getWeekArray(r.value, e.firstDayOfWeek), g = v.flat(), h = 6 * 7;
    if (e.weeksInMonth === "static" && g.length < h) {
      const b = g[g.length - 1];
      let m = [];
      for (let y = 1; y <= h - g.length; y++)
        m.push(t.addDays(b, y)), y % 7 === 0 && (v.push(m), m = []);
    }
    return v;
  });
  function u(v, g) {
    return v.filter((h) => o.value.includes(t.toJsDate(h).getDay())).map((h, b) => {
      const m = t.toISO(h), y = !t.isSameMonth(h, r.value), p = t.isSameDay(h, t.startOfMonth(r.value)), w = t.isSameDay(h, t.endOfMonth(r.value)), k = t.isSameDay(h, r.value);
      return {
        date: h,
        formatted: t.format(h, "keyboardDate"),
        isAdjacent: y,
        isDisabled: f(h),
        isEnd: w,
        isHidden: y && !e.showAdjacentMonths,
        isSame: k,
        isSelected: n.value.some((S) => t.isSameDay(h, S)),
        isStart: p,
        isToday: t.isSameDay(h, g),
        isWeekEnd: b % 7 === 6,
        isWeekStart: b % 7 === 0,
        isoDate: m,
        localized: t.format(h, "dayOfMonth"),
        month: t.getMonth(h),
        year: t.getYear(h)
      };
    });
  }
  const l = E(() => {
    const v = t.startOfWeek(i.value, e.firstDayOfWeek), g = [];
    for (let b = 0; b <= 6; b++)
      g.push(t.addDays(v, b));
    const h = t.date();
    return u(g, h);
  }), c = E(() => {
    const v = s.value.flat(), g = t.date();
    return u(v, g);
  }), d = E(() => s.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
  function f(v) {
    if (e.disabled) return !0;
    const g = t.date(v);
    return e.min && t.isAfter(t.date(e.min), g) || e.max && t.isAfter(g, t.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((h) => t.isSameDay(t.date(h), g)) : typeof e.allowedDates == "function" ? !e.allowedDates(g) : !e.weekdays.includes(t.toJsDate(g).getDay());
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
const ds = D({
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
  ...We(dd(), ["displayValue"])
}, "VDatePickerMonth"), pr = Z()({
  name: "VDatePickerMonth",
  props: ds(),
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
    const a = G(), {
      daysInMonth: r,
      model: o,
      weekNumbers: s
    } = fd(e), u = Mt(), l = le(), c = le(), d = le(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && o.value.length > 0 && (l.value = o.value[0], o.value.length > 1 && (c.value = o.value[o.value.length - 1]));
    const v = E(() => {
      const m = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return o.value.length >= m;
    });
    ae(r, (m, y) => {
      y && (d.value = u.isBefore(m[0].date, y[0].date));
    });
    function g(m) {
      const y = u.startOfDay(m);
      if (o.value.length === 0 ? l.value = void 0 : o.value.length === 1 && (l.value = o.value[0], c.value = void 0), !l.value)
        l.value = y, o.value = [l.value];
      else if (c.value)
        l.value = m, c.value = void 0, o.value = [l.value];
      else {
        if (u.isSameDay(y, l.value)) {
          l.value = void 0, o.value = [];
          return;
        } else u.isBefore(y, l.value) ? (c.value = u.endOfDay(l.value), l.value = y) : c.value = u.endOfDay(y);
        o.value = ls(u, l.value, c.value);
      }
    }
    function h(m) {
      const y = o.value.findIndex((p) => u.isSameDay(p, m));
      if (y === -1)
        o.value = [...o.value, m];
      else {
        const p = [...o.value];
        p.splice(y, 1), o.value = p;
      }
    }
    function b(m) {
      e.multiple === "range" ? g(m) : e.multiple ? h(m) : o.value = [m];
    }
    ne(() => P("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && P("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && P("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [It(" ")]), s.value.map((m) => P("div", {
      class: $(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [m]))]), T(rt, {
      name: f.value
    }, {
      default: () => {
        var m;
        return [P("div", {
          ref: a,
          key: (m = r.value[0].date) == null ? void 0 : m.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && u.getWeekdays(e.firstDayOfWeek).map((y) => P("div", {
          class: $(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [y])), r.value.map((y, p) => {
          var k;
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
            class: $(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": y.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": y.isHidden,
              "v-date-picker-month__day--selected": y.isSelected,
              "v-date-picker-month__day--week-end": y.isWeekEnd,
              "v-date-picker-month__day--week-start": y.isWeekStart
            }]),
            "data-v-date": y.isDisabled ? void 0 : y.isoDate
          }, [(e.showAdjacentMonths || !y.isAdjacent) && (((k = i.day) == null ? void 0 : k.call(i, w)) ?? T(Je, w.props, null))]);
        })])];
      }
    })]));
  }
}), fs = D({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), br = Z()({
  name: "VDatePickerMonths",
  props: fs(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = Mt(), r = we(e, "modelValue"), o = E(() => {
      let u = a.startOfYear(a.date());
      return e.year && (u = a.setYear(u, e.year)), eo(12).map((l) => {
        const c = a.format(u, "monthShort"), d = !!(!s(l) || e.min && a.isAfter(a.startOfMonth(a.date(e.min)), u) || e.max && a.isAfter(u, a.startOfMonth(a.date(e.max))));
        return u = a.getNextMonth(u), {
          isDisabled: d,
          text: c,
          value: l
        };
      });
    });
    yt(() => {
      r.value = r.value ?? a.getMonth(a.date());
    });
    function s(u) {
      return Array.isArray(e.allowedMonths) && e.allowedMonths.length ? e.allowedMonths.includes(u) : typeof e.allowedMonths == "function" ? e.allowedMonths(u) : !0;
    }
    return ne(() => P("div", {
      class: "v-date-picker-months",
      style: {
        height: Q(e.height)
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
      })) ?? T(Je, q({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), vs = D({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), wr = Z()({
  name: "VDatePickerYears",
  props: vs(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = Mt(), r = we(e, "modelValue"), o = E(() => {
      const l = a.getYear(a.date());
      let c = l - 100, d = l + 52;
      e.min && (c = a.getYear(a.date(e.min))), e.max && (d = a.getYear(a.date(e.max)));
      let f = a.startOfYear(a.date());
      return f = a.setYear(f, c), eo(d - c + 1, c).map((v) => {
        const g = a.format(f, "year");
        return f = a.setYear(f, a.getYear(f) + 1), {
          text: g,
          value: v,
          isDisabled: !u(v)
        };
      });
    });
    yt(() => {
      r.value = r.value ?? a.getYear(a.date());
    });
    const s = Nn();
    kt(async () => {
      var l;
      await je(), (l = s.el) == null || l.scrollIntoView({
        block: "center"
      });
    });
    function u(l) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(l) : typeof e.allowedYears == "function" ? e.allowedYears(l) : !0;
    }
    return ne(() => P("div", {
      class: "v-date-picker-years",
      style: {
        height: Q(e.height)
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
      })) ?? T(Je, q({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), hs = D({
  // TODO: implement in v3.5
  // calendarIcon: {
  //   type: String,
  //   default: '$calendar',
  // },
  // keyboardIcon: {
  //   type: String,
  //   default: '$edit',
  // },
  // inputMode: {
  //   type: String as PropType<'calendar' | 'keyboard'>,
  //   default: 'calendar',
  // },
  // inputText: {
  //   type: String,
  //   default: '$vuetify.datePicker.input.placeholder',
  // },
  // inputPlaceholder: {
  //   type: String,
  //   default: 'dd/mm/yyyy',
  // },
  header: {
    type: String,
    default: "$vuetify.datePicker.header"
  },
  headerColor: String,
  ...cs(),
  ...ds({
    weeksInMonth: "static"
  }),
  ...We(fs(), ["modelValue"]),
  ...We(vs(), ["modelValue"]),
  ...ss({
    title: "$vuetify.datePicker.title"
  }),
  modelValue: null
}, "VDatePicker"), $i = Z()({
  name: "VDatePicker",
  props: hs(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:month": (e) => !0,
    "update:year": (e) => !0,
    // 'update:inputMode': (date: any) => true,
    "update:viewMode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const a = Mt(), {
      t: r
    } = Yt(), {
      rtlClasses: o
    } = Vt(), s = we(e, "modelValue", void 0, (x) => Fe(x).map((_) => a.date(_)), (x) => e.multiple ? x : x[0]), u = we(e, "viewMode"), l = E(() => {
      const x = a.date(e.min);
      return e.min && a.isValid(x) ? x : null;
    }), c = E(() => {
      const x = a.date(e.max);
      return e.max && a.isValid(x) ? x : null;
    }), d = E(() => {
      var L;
      const x = a.date();
      let _ = x;
      return (L = s.value) != null && L[0] ? _ = a.date(s.value[0]) : l.value && a.isBefore(x, l.value) ? _ = l.value : c.value && a.isAfter(x, c.value) && (_ = c.value), _ && a.isValid(_) ? _ : x;
    }), f = R(() => e.headerColor ?? e.color), v = G(Number(e.month ?? a.getMonth(a.startOfMonth(d.value)))), g = G(Number(e.year ?? a.getYear(a.startOfYear(a.setMonth(d.value, v.value))))), h = le(!1), b = E(() => e.multiple && s.value.length > 1 ? r("$vuetify.datePicker.itemsSelected", s.value.length) : s.value[0] && a.isValid(s.value[0]) ? a.format(a.date(s.value[0]), "normalDateWithWeekday") : r(e.header)), m = E(() => {
      let x = a.date();
      return x = a.setDate(x, 1), x = a.setMonth(x, v.value), x = a.setYear(x, g.value), a.format(x, "monthAndYear");
    }), y = R(() => `date-picker-header${h.value ? "-reverse" : ""}-transition`), p = E(() => {
      if (e.disabled) return !0;
      const x = [];
      if (u.value !== "month")
        x.push("prev", "next");
      else {
        let _ = a.date();
        if (_ = a.startOfMonth(_), _ = a.setMonth(_, v.value), _ = a.setYear(_, g.value), l.value) {
          const L = a.addDays(a.startOfMonth(_), -1);
          a.isAfter(l.value, L) && x.push("prev");
        }
        if (c.value) {
          const L = a.addDays(a.endOfMonth(_), 1);
          a.isAfter(L, c.value) && x.push("next");
        }
      }
      return x;
    });
    function w(x, _) {
      const L = e.allowedDates;
      if (typeof L != "function") return !0;
      const M = a.getDiff(_, x, "days");
      for (let z = 0; z < M; z++)
        if (L(a.addDays(x, z))) return !0;
      return !1;
    }
    function k(x) {
      if (typeof e.allowedDates == "function") {
        const _ = a.parseISO(`${x}-01-01`);
        return w(_, a.endOfYear(_));
      }
      if (Array.isArray(e.allowedDates) && e.allowedDates.length) {
        for (const _ of e.allowedDates)
          if (a.getYear(a.date(_)) === x) return !0;
        return !1;
      }
      return !0;
    }
    function S(x) {
      if (typeof e.allowedDates == "function") {
        const _ = a.parseISO(`${g.value}-${x + 1}-01`);
        return w(_, a.endOfMonth(_));
      }
      if (Array.isArray(e.allowedDates) && e.allowedDates.length) {
        for (const _ of e.allowedDates)
          if (a.getYear(a.date(_)) === g.value && a.getMonth(a.date(_)) === x) return !0;
        return !1;
      }
      return !0;
    }
    function I() {
      v.value < 11 ? v.value++ : (g.value++, v.value = 0, A(g.value)), C(v.value);
    }
    function O() {
      v.value > 0 ? v.value-- : (g.value--, v.value = 11, A(g.value)), C(v.value);
    }
    function N() {
      u.value = "month";
    }
    function F() {
      u.value = u.value === "months" ? "month" : "months";
    }
    function V() {
      u.value = u.value === "year" ? "month" : "year";
    }
    function C(x) {
      u.value === "months" && F(), n("update:month", x);
    }
    function A(x) {
      u.value === "year" && V(), n("update:year", x);
    }
    return ae(s, (x, _) => {
      const L = Fe(_), M = Fe(x);
      if (!M.length) return;
      const z = a.date(L[L.length - 1]), J = a.date(M[M.length - 1]), j = a.getMonth(J), X = a.getYear(J);
      j !== v.value && (v.value = j, C(v.value)), X !== g.value && (g.value = X, A(g.value)), h.value = a.isBefore(z, J);
    }), ne(() => {
      const x = hr.filterProps(e), _ = mr.filterProps(e), L = yr.filterProps(e), M = pr.filterProps(e), z = We(br.filterProps(e), ["modelValue"]), J = We(wr.filterProps(e), ["modelValue"]), j = {
        color: f.value,
        header: b.value,
        transition: y.value
      };
      return T(hr, q(x, {
        color: f.value,
        class: ["v-date-picker", `v-date-picker--${u.value}`, {
          "v-date-picker--show-week": e.showWeek
        }, o.value, e.class],
        style: e.style
      }), {
        title: () => {
          var X;
          return ((X = i.title) == null ? void 0 : X.call(i)) ?? P("div", {
            class: "v-date-picker__title"
          }, [r(e.title)]);
        },
        header: () => i.header ? T(ze, {
          defaults: {
            VDatePickerHeader: {
              ...j
            }
          }
        }, {
          default: () => {
            var X;
            return [(X = i.header) == null ? void 0 : X.call(i, j)];
          }
        }) : T(yr, q({
          key: "header"
        }, L, j, {
          onClick: u.value !== "month" ? N : void 0
        }), {
          ...i,
          default: void 0
        }),
        default: () => P(me, null, [T(mr, q(_, {
          disabled: p.value,
          text: m.value,
          "onClick:next": I,
          "onClick:prev": O,
          "onClick:month": F,
          "onClick:year": V
        }), null), T(iu, {
          hideOnLeave: !0
        }, {
          default: () => [u.value === "months" ? T(br, q({
            key: "date-picker-months"
          }, z, {
            modelValue: v.value,
            "onUpdate:modelValue": [(X) => v.value = X, C],
            min: l.value,
            max: c.value,
            year: g.value,
            allowedMonths: S
          }), null) : u.value === "year" ? T(wr, q({
            key: "date-picker-years"
          }, J, {
            modelValue: g.value,
            "onUpdate:modelValue": [(X) => g.value = X, A],
            min: l.value,
            max: c.value,
            allowedYears: k
          }), null) : T(pr, q({
            key: "date-picker-month"
          }, M, {
            modelValue: s.value,
            "onUpdate:modelValue": (X) => s.value = X,
            month: v.value,
            "onUpdate:month": [(X) => v.value = X, C],
            year: g.value,
            "onUpdate:year": [(X) => g.value = X, A],
            min: l.value,
            max: c.value
          }), null)]
        })]),
        actions: i.actions
      });
    }), {};
  }
}), vd = {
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
function hd(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return P("div", {
    class: $(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function Sr(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => ti(t));
}
function ti(e) {
  let t = [];
  if (!e) return t;
  const n = vd[e];
  if (e !== n) {
    if (e.includes(",")) return _r(e);
    if (e.includes("@")) return Sr(e);
    n.includes(",") ? t = _r(n) : n.includes("@") ? t = Sr(n) : n && t.push(ti(n));
  }
  return [hd(e, t)];
}
function _r(e) {
  return e.replace(/\s/g, "").split(",").map(ti);
}
const gd = D({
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
  ...Pt(),
  ...Jt(),
  ...De()
}, "VSkeletonLoader"), md = Z()({
  name: "VSkeletonLoader",
  props: gd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = et(() => e.color), {
      dimensionStyles: r
    } = At(e), {
      elevationClasses: o
    } = Qt(e), {
      themeClasses: s
    } = Ue(e), {
      t: u
    } = Yt(), l = E(() => ti(Fe(e.type).join(",")));
    return ne(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: u(e.loadingText),
        role: "alert"
      };
      return P("div", q({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, s.value, i.value, o.value],
        style: [a.value, c ? r.value : {}]
      }, d), [c ? l.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), yd = D({
  id: String,
  interactive: Boolean,
  text: String,
  ...We(ka({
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
}, "VTooltip"), pd = Z()({
  name: "VTooltip",
  props: yd(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = we(e, "modelValue"), {
      scopeId: a
    } = xa(), r = Xt(), o = R(() => e.id || `v-tooltip-${r}`), s = G(), u = E(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), l = E(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : i.value ? "scale-transition" : "fade-transition"), d = E(() => q({
      "aria-describedby": o.value
    }, e.activatorProps));
    return ne(() => {
      const f = Un.filterProps(e);
      return T(Un, q({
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
          for (var v = arguments.length, g = new Array(v), h = 0; h < v; h++)
            g[h] = arguments[h];
          return ((b = n.default) == null ? void 0 : b.call(n, ...g)) ?? e.text;
        }
      });
    }), ei({}, s);
  }
}), bd = { class: "d-flex" }, wd = { class: "gs-alert-bar__content" }, Sd = { class: "gs-alert-bar__icon" }, _d = { class: "d-flex flex-column" }, Cd = ["innerHTML"], Ed = ["innerHTML"], xd = /* @__PURE__ */ ke({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = E(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, a) => (W(), oe("div", {
      class: $(n.value),
      role: "alert"
    }, [
      P("div", bd, [
        P("div", wd, [
          P("div", Sd, [
            T(xe(Ne), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          P("div", _d, [
            i.title ? (W(), oe("span", {
              key: 0,
              class: "title",
              innerHTML: i.title
            }, null, 8, Cd)) : Be("", !0),
            P("span", {
              class: "message",
              innerHTML: i.message
            }, null, 8, Ed)
          ])
        ])
      ])
    ], 2));
  }
}), Ye = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, a] of t)
    n[i] = a;
  return n;
}, kd = /* @__PURE__ */ Ye(xd, [["__scopeId", "data-v-5fb92636"]]), Pd = {
  key: 1,
  class: "text"
}, Ad = /* @__PURE__ */ ke({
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
    const t = e, n = E(() => t.href ? "a" : t.tag || "button"), i = E(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), a = E(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), r = E(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (o, s) => lt((W(), Le(Yn(n.value), {
      class: $(a.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: o.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: pe(() => [
        t.icon && !t.loading ? (W(), Le(xe(Ne), {
          key: 0,
          class: "icon"
        }, {
          default: pe(() => [
            It(be(t.icon), 1)
          ]),
          _: 1
        })) : Be("", !0),
        o.$slots.default ? (W(), oe("span", Pd, [
          Ke(o.$slots, "default", {}, void 0, !0)
        ])) : Be("", !0),
        t.loading ? (W(), Le(xe(Eo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Be("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Fn, i.value]
    ]);
  }
}), Td = /* @__PURE__ */ Ye(Ad, [["__scopeId", "data-v-c9c252f8"]]), Od = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Id = { class: "gs-filter__title" }, Cr = 48, Bd = /* @__PURE__ */ ke({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    date: { default: null },
    allowedDates: { type: Function, default: void 0 }
  },
  emits: ["update:modelValue", "update:date"],
  setup(e, { emit: t }) {
    const n = e, i = t;
    function a(y, p) {
      if (y.date) return c(y, p.currentTarget);
      y.value !== n.modelValue && i("update:modelValue", y.value);
    }
    const r = G(null), o = G(), s = G(null), u = E(() => n.categories.some((y) => y.date)), l = E({
      get: () => !!r.value,
      set: (y) => {
        y || (r.value = null);
      }
    });
    function c(y, p) {
      o.value = p, s.value = y.value === n.modelValue ? n.date : null, r.value = y;
    }
    function d(y) {
      const p = r.value;
      !p || !y || (s.value = y, !(p.date === "range" && (!Array.isArray(y) || y.length < 2)) && (i("update:date", y), p.value !== n.modelValue && i("update:modelValue", p.value), r.value = null));
    }
    const f = G(null), v = G(!1), g = G(!1);
    function h() {
      const y = f.value;
      y && (v.value = y.scrollLeft > 1, g.value = y.scrollLeft + y.clientWidth < y.scrollWidth - 1);
    }
    function b(y) {
      var I, O;
      const p = f.value, w = p == null ? void 0 : p.querySelector(".gs-filter__option--active");
      if (!p || !w) return;
      const k = w.offsetLeft, S = k + w.offsetWidth;
      k < p.scrollLeft ? (I = p.scrollTo) == null || I.call(p, { left: k - Cr, behavior: y }) : S > p.scrollLeft + p.clientWidth && ((O = p.scrollTo) == null || O.call(p, { left: S + Cr - p.clientWidth, behavior: y }));
    }
    let m;
    return kt(() => {
      b("auto"), h(), typeof ResizeObserver < "u" && f.value && (m = new ResizeObserver(h), m.observe(f.value));
    }), it(() => m == null ? void 0 : m.disconnect()), ae(
      () => n.modelValue,
      () => b("smooth"),
      { flush: "post" }
    ), ae(() => n.categories, h, { flush: "post" }), (y, p) => (W(), oe("div", {
      ref_key: "root",
      ref: f,
      class: $([
        "gs-filter",
        `gs-filter--${y.variant}`,
        { "gs-filter--fade-start": v.value, "gs-filter--fade-end": g.value }
      ]),
      role: "group",
      onScrollPassive: h
    }, [
      (W(!0), oe(me, null, Bt(y.categories, (w) => {
        var k;
        return W(), oe("button", {
          key: w.value,
          type: "button",
          class: $(["gs-filter__option", { "gs-filter__option--active": w.value === y.modelValue }]),
          style: te(w.activeColor ? { "--gs-filter-active-bg": w.activeColor } : void 0),
          disabled: w.disabled,
          "aria-pressed": w.value === y.modelValue,
          "aria-haspopup": w.date ? "dialog" : void 0,
          "aria-expanded": w.date ? ((k = r.value) == null ? void 0 : k.value) === w.value : void 0,
          onClick: (S) => a(w, S)
        }, [
          Ke(y.$slots, "icon", {
            category: w,
            active: w.value === y.modelValue
          }, () => [
            w.date ? (W(), Le(Ne, {
              key: 0,
              icon: w.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Be("", !0)
          ], !0),
          P("span", Id, be(w.title), 1)
        ], 14, Od);
      }), 128)),
      u.value ? (W(), Le(Pa, {
        key: 0,
        modelValue: l.value,
        "onUpdate:modelValue": p[0] || (p[0] = (w) => l.value = w),
        target: o.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: pe(() => {
          var w;
          return [
            T($i, {
              "model-value": s.value,
              multiple: ((w = r.value) == null ? void 0 : w.date) === "range" ? "range" : !1,
              "allowed-dates": y.allowedDates,
              color: "green",
              "hide-header": "",
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "multiple", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : Be("", !0)
    ], 34));
  }
}), Ld = /* @__PURE__ */ Ye(Bd, [["__scopeId", "data-v-0ec400ea"]]), Nd = ke({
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
}), Rd = { class: "gs-tabs" }, Dd = ["disabled", "onClick"];
function Vd(e, t, n, i, a, r) {
  return W(), oe("div", Rd, [
    (W(!0), oe(me, null, Bt(e.tabs, (o, s) => (W(), oe("button", {
      key: s,
      class: $(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (u) => e.selectTab(o)
    }, be(o.label), 11, Dd))), 128))
  ]);
}
const Md = /* @__PURE__ */ Ye(Nd, [["render", Vd], ["__scopeId", "data-v-b020e60d"]]), Hd = ["src"], Fd = /* @__PURE__ */ ke({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = E(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), i = E(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), a = E(() => {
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
    return (r, o) => (W(), oe("div", {
      style: te({
        backgroundColor: `${a.value}`,
        gap: r.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      r.icon && r.icon.startsWith("mdi") ? (W(), Le(Ne, {
        key: 0,
        icon: r.icon,
        size: "16px",
        style: te({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : r.icon && !r.icon.startsWith("mdi") ? (W(), oe("img", {
        key: 1,
        src: r.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Hd)) : Be("", !0),
      P("span", {
        style: te({ color: n.value, fontWeight: r.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, be(r.label), 5)
    ], 4));
  }
}), $d = /* @__PURE__ */ Ye(Fd, [["__scopeId", "data-v-6b4861a9"]]), Ud = /* @__PURE__ */ ke({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = E(() => {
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
    return (i, a) => (W(), oe("hr", {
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
}), Gd = /* @__PURE__ */ Ye(Ud, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Ui = 9e15, Tt = 1e9, Gi = "0123456789abcdef", Gn = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", jn = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", ji = {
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
  maxE: Ui,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, gs, gt, Y = !0, ni = "[DecimalError] ", xt = ni + "Invalid argument: ", ms = ni + "Precision limit exceeded", ys = ni + "crypto unavailable", ps = "[object Decimal]", Oe = Math.floor, Ce = Math.pow, jd = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, zd = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Wd = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, bs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, tt = 1e7, U = 7, qd = 9007199254740991, Xd = Gn.length - 1, zi = jn.length - 1, B = { toStringTag: ps };
B.absoluteValue = B.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), H(e);
};
B.ceil = function() {
  return H(new this.constructor(this), this.e + 1, 2);
};
B.clampedTo = B.clamp = function(e, t) {
  var n, i = this, a = i.constructor;
  if (e = new a(e), t = new a(t), !e.s || !t.s) return new a(NaN);
  if (e.gt(t)) throw Error(xt + t);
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
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + U, i.rounding = 1, n = Yd(i, Es(i, n)), i.precision = e, i.rounding = t, H(gt == 2 || gt == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
B.cubeRoot = B.cbrt = function() {
  var e, t, n, i, a, r, o, s, u, l, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (Y = !1, r = c.s * Ce(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Te(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Ce(n, 1 / 3), e = Oe((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(r.toString()), o = (e = d.precision) + 3; ; )
    if (s = i, u = s.times(s).times(s), l = u.plus(c), i = ue(l.plus(c).times(s), l.plus(u), o + 2, 1), Te(s.d).slice(0, o) === (n = Te(i.d)).slice(0, o))
      if (n = n.slice(o - 3, o + 1), n == "9999" || !a && n == "4999") {
        if (!a && (H(s, e + 1, 0), s.times(s).times(s).eq(c))) {
          i = s;
          break;
        }
        o += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (H(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return Y = !0, H(i, e, d.rounding, t);
};
B.decimalPlaces = B.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - Oe(this.e / U)) * U, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
B.dividedBy = B.div = function(e) {
  return ue(this, new this.constructor(e));
};
B.dividedToIntegerBy = B.divToInt = function(e) {
  var t = this, n = t.constructor;
  return H(ue(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
B.equals = B.eq = function(e) {
  return this.cmp(e) === 0;
};
B.floor = function() {
  return H(new this.constructor(this), this.e + 1, 3);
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
  n = o.precision, i = o.rounding, o.precision = n + Math.max(r.e, r.sd()) + 4, o.rounding = 1, a = r.d.length, a < 32 ? (e = Math.ceil(a / 3), t = (1 / ai(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = zt(o, 1, r.times(t), new o(1), !0);
  for (var u, l = e, c = new o(8); l--; )
    u = r.times(r), r = s.minus(u.times(c.minus(u.times(c))));
  return H(r, o.precision = n, o.rounding = i, !0);
};
B.hyperbolicSine = B.sinh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  if (!a.isFinite() || a.isZero()) return new r(a);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(a.e, a.sd()) + 4, r.rounding = 1, i = a.d.length, i < 3)
    a = zt(r, 2, a, a, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, a = a.times(1 / ai(5, e)), a = zt(r, 2, a, a, !0);
    for (var o, s = new r(5), u = new r(16), l = new r(20); e--; )
      o = a.times(a), a = a.times(s.plus(o.times(u.times(o).plus(l))));
  }
  return r.precision = t, r.rounding = n, H(a, t, n, !0);
};
B.hyperbolicTangent = B.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, ue(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
B.inverseCosine = B.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, a = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ot(t, i, a) : new t(0) : new t(NaN) : e.isZero() ? ot(t, i + 4, a).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = a, e.times(2));
};
B.inverseHyperbolicCosine = B.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, Y = !1, n = n.times(n).minus(1).sqrt().plus(n), Y = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
B.inverseHyperbolicSine = B.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, Y = !1, n = n.times(n).plus(1).sqrt().plus(n), Y = !0, i.precision = e, i.rounding = t, n.ln());
};
B.inverseHyperbolicTangent = B.atanh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isFinite() ? a.e >= 0 ? new r(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (e = r.precision, t = r.rounding, i = a.sd(), Math.max(i, e) < 2 * -a.e - 1 ? H(new r(a), e, t, !0) : (r.precision = n = i - a.e, a = ue(a.plus(1), new r(1).minus(a), n + e, 1), r.precision = e + 4, r.rounding = 1, a = a.ln(), r.precision = e, r.rounding = t, a.times(0.5))) : new r(NaN);
};
B.inverseSine = B.asin = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isZero() ? new r(a) : (t = a.abs().cmp(1), n = r.precision, i = r.rounding, t !== -1 ? t === 0 ? (e = ot(r, n + 4, i).times(0.5), e.s = a.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, a = a.div(new r(1).minus(a.times(a)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = i, a.times(2)));
};
B.inverseTangent = B.atan = function() {
  var e, t, n, i, a, r, o, s, u, l = this, c = l.constructor, d = c.precision, f = c.rounding;
  if (l.isFinite()) {
    if (l.isZero())
      return new c(l);
    if (l.abs().eq(1) && d + 4 <= zi)
      return o = ot(c, d + 4, f).times(0.25), o.s = l.s, o;
  } else {
    if (!l.s) return new c(NaN);
    if (d + 4 <= zi)
      return o = ot(c, d + 4, f).times(0.5), o.s = l.s, o;
  }
  for (c.precision = s = d + 10, c.rounding = 1, n = Math.min(28, s / U + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
  for (Y = !1, t = Math.ceil(s / U), i = 1, u = l.times(l), o = new c(l), a = l; e !== -1; )
    if (a = a.times(u), r = o.minus(a.div(i += 2)), a = a.times(u), o = r.plus(a.div(i += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === r.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), Y = !0, H(o, c.precision = d, c.rounding = f, !0);
};
B.isFinite = function() {
  return !!this.d;
};
B.isInteger = B.isInt = function() {
  return !!this.d && Oe(this.e / U) > this.d.length - 2;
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
  if (Y = !1, s = d + v, o = _t(l, s), i = t ? zn(c, s + 10) : _t(e, s), u = ue(o, i, s, 1), hn(u.d, a = d, f))
    do
      if (s += 10, o = _t(l, s), i = t ? zn(c, s + 10) : _t(e, s), u = ue(o, i, s, 1), !r) {
        +Te(u.d).slice(a + 1, a + 15) + 1 == 1e14 && (u = H(u, d + 1, 0));
        break;
      }
    while (hn(u.d, a += 10, f));
  return Y = !0, H(u, d, f);
};
B.minus = B.sub = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d, f, v = this, g = v.constructor;
  if (e = new g(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new g(NaN) : v.d ? e.s = -e.s : e = new g(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (l = v.d, f = e.d, s = g.precision, u = g.rounding, !l[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (l[0]) e = new g(v);
    else return new g(u === 3 ? -0 : 0);
    return Y ? H(e, s, u) : e;
  }
  if (n = Oe(e.e / U), c = Oe(v.e / U), l = l.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = l, r = -r, o = f.length) : (t = f, n = c, o = l.length), i = Math.max(Math.ceil(s / U), o) + 2, r > i && (r = i, t.length = 1), t.reverse(), i = r; i--; ) t.push(0);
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
      for (a = i; a && l[--a] === 0; ) l[a] = tt - 1;
      --l[a], l[i] += tt;
    }
    l[i] -= f[i];
  }
  for (; l[--o] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (e.d = l, e.e = ii(l, n), Y ? H(e, s, u) : e) : new g(u === 3 ? -0 : 0);
};
B.modulo = B.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? H(new i(n), i.precision, i.rounding) : (Y = !1, i.modulo == 9 ? (t = ue(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = ue(n, e, 0, i.modulo, 1), t = t.times(e), Y = !0, n.minus(t));
};
B.naturalExponential = B.exp = function() {
  return Wi(this);
};
B.naturalLogarithm = B.ln = function() {
  return _t(this);
};
B.negated = B.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, H(e);
};
B.plus = B.add = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (l = d.d, c = e.d, s = f.precision, u = f.rounding, !l[0] || !c[0])
    return c[0] || (e = new f(d)), Y ? H(e, s, u) : e;
  if (r = Oe(d.e / U), i = Oe(e.e / U), l = l.slice(), a = r - i, a) {
    for (a < 0 ? (n = l, a = -a, o = c.length) : (n = c, i = r, o = l.length), r = Math.ceil(s / U), o = r > o ? r + 1 : o + 1, a > o && (a = o, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (o = l.length, a = c.length, o - a < 0 && (a = o, n = c, c = l, l = n), t = 0; a; )
    t = (l[--a] = l[a] + c[a] + t) / tt | 0, l[a] %= tt;
  for (t && (l.unshift(t), ++i), o = l.length; l[--o] == 0; ) l.pop();
  return e.d = l, e.e = ii(l, i), Y ? H(e, s, u) : e;
};
B.precision = B.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(xt + e);
  return n.d ? (t = ws(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
B.round = function() {
  var e = this, t = e.constructor;
  return H(new t(e), e.e + 1, t.rounding);
};
B.sine = B.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + U, i.rounding = 1, n = Kd(i, Es(i, n)), i.precision = e, i.rounding = t, H(gt > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.squareRoot = B.sqrt = function() {
  var e, t, n, i, a, r, o = this, s = o.d, u = o.e, l = o.s, c = o.constructor;
  if (l !== 1 || !s || !s[0])
    return new c(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
  for (Y = !1, l = Math.sqrt(+o), l == 0 || l == 1 / 0 ? (t = Te(s), (t.length + u) % 2 == 0 && (t += "0"), l = Math.sqrt(t), u = Oe((u + 1) / 2) - (u < 0 || u % 2), l == 1 / 0 ? t = "5e" + u : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(l.toString()), n = (u = c.precision) + 3; ; )
    if (r = i, i = r.plus(ue(o, r, n + 2, 1)).times(0.5), Te(r.d).slice(0, n) === (t = Te(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !a && t == "4999") {
        if (!a && (H(r, u + 1, 0), r.times(r).eq(o))) {
          i = r;
          break;
        }
        n += 4, a = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (H(i, u + 1, 1), e = !i.times(i).eq(o));
        break;
      }
  return Y = !0, H(i, u, c.rounding, e);
};
B.tangent = B.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = ue(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, H(gt == 2 || gt == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.times = B.mul = function(e) {
  var t, n, i, a, r, o, s, u, l, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = Oe(c.e / U) + Oe(e.e / U), u = f.length, l = v.length, u < l && (r = f, f = v, v = r, o = u, u = l, l = o), r = [], o = u + l, i = o; i--; ) r.push(0);
  for (i = l; --i >= 0; ) {
    for (t = 0, a = u + i; a > i; )
      s = r[a] + v[i] * f[a - i - 1] + t, r[a--] = s % tt | 0, t = s / tt | 0;
    r[a] = (r[a] + t) % tt | 0;
  }
  for (; !r[--o]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = ii(r, n), Y ? H(e, d.precision, d.rounding) : e;
};
B.toBinary = function(e, t) {
  return Aa(this, 2, e, t);
};
B.toDecimalPlaces = B.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (Me(e, 0, Tt), t === void 0 ? t = i.rounding : Me(t, 0, 8), H(n, e + n.e + 1, t));
};
B.toExponential = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = ut(i, !0) : (Me(e, 0, Tt), t === void 0 ? t = a.rounding : Me(t, 0, 8), i = H(new a(i), e + 1, t), n = ut(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toFixed = function(e, t) {
  var n, i, a = this, r = a.constructor;
  return e === void 0 ? n = ut(a) : (Me(e, 0, Tt), t === void 0 ? t = r.rounding : Me(t, 0, 8), i = H(new r(a), e + a.e + 1, t), n = ut(i, !1, e + i.e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
B.toFraction = function(e) {
  var t, n, i, a, r, o, s, u, l, c, d, f, v = this, g = v.d, h = v.constructor;
  if (!g) return new h(v);
  if (l = n = new h(1), i = u = new h(0), t = new h(i), r = t.e = ws(g) - v.e - 1, o = r % U, t.d[0] = Ce(10, o < 0 ? U + o : o), e == null)
    e = r > 0 ? t : l;
  else {
    if (s = new h(e), !s.isInt() || s.lt(l)) throw Error(xt + s);
    e = s.gt(t) ? r > 0 ? t : l : s;
  }
  for (Y = !1, s = new h(Te(g)), c = h.precision, h.precision = r = g.length * U * 2; d = ue(s, t, 0, 1, 1), a = n.plus(d.times(i)), a.cmp(e) != 1; )
    n = i, i = a, a = l, l = u.plus(d.times(a)), u = a, a = t, t = s.minus(d.times(a)), s = a;
  return a = ue(e.minus(n), i, 0, 1, 1), u = u.plus(a.times(l)), n = n.plus(a.times(i)), u.s = l.s = v.s, f = ue(l, i, r, 1).minus(v).abs().cmp(ue(u, n, r, 1).minus(v).abs()) < 1 ? [l, i] : [u, n], h.precision = c, Y = !0, f;
};
B.toHexadecimal = B.toHex = function(e, t) {
  return Aa(this, 16, e, t);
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
  return e.d[0] ? (Y = !1, n = ue(n, e, 0, t, 1).times(e), Y = !0, H(n)) : (e.s = n.s, n = e), n;
};
B.toNumber = function() {
  return +this;
};
B.toOctal = function(e, t) {
  return Aa(this, 8, e, t);
};
B.toPower = B.pow = function(e) {
  var t, n, i, a, r, o, s = this, u = s.constructor, l = +(e = new u(e));
  if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new u(Ce(+s, l));
  if (s = new u(s), s.eq(1)) return s;
  if (i = u.precision, r = u.rounding, e.eq(1)) return H(s, i, r);
  if (t = Oe(e.e / U), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= qd)
    return a = Ss(u, s, n, i), e.s < 0 ? new u(1).div(a) : H(a, i, r);
  if (o = s.s, o < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1)
      return s.s = o, s;
  }
  return n = Ce(+s, l), t = n == 0 || !isFinite(n) ? Oe(l * (Math.log("0." + Te(s.d)) / Math.LN10 + s.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? o / 0 : 0) : (Y = !1, u.rounding = s.s = 1, n = Math.min(12, (t + "").length), a = Wi(e.times(_t(s, i + n)), i), a.d && (a = H(a, i + 5, 1), hn(a.d, i, r) && (t = i + 10, a = H(Wi(e.times(_t(s, t + n)), t), t + 5, 1), +Te(a.d).slice(i + 1, i + 15) + 1 == 1e14 && (a = H(a, i + 1, 0)))), a.s = o, Y = !0, u.rounding = r, H(a, i, r));
};
B.toPrecision = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = ut(i, i.e <= a.toExpNeg || i.e >= a.toExpPos) : (Me(e, 1, Tt), t === void 0 ? t = a.rounding : Me(t, 0, 8), i = H(new a(i), e, t), n = ut(i, e <= i.e || i.e <= a.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toSignificantDigits = B.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (Me(e, 1, Tt), t === void 0 ? t = i.rounding : Me(t, 0, 8)), H(new i(n), e, t);
};
B.toString = function() {
  var e = this, t = e.constructor, n = ut(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
B.truncated = B.trunc = function() {
  return H(new this.constructor(this), this.e + 1, 1);
};
B.valueOf = B.toJSON = function() {
  var e = this, t = e.constructor, n = ut(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Te(e) {
  var t, n, i, a = e.length - 1, r = "", o = e[0];
  if (a > 0) {
    for (r += o, t = 1; t < a; t++)
      i = e[t] + "", n = U - i.length, n && (r += St(n)), r += i;
    o = e[t], i = o + "", n = U - i.length, n && (r += St(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return r + o;
}
function Me(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(xt + e);
}
function hn(e, t, n, i) {
  var a, r, o, s;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += U, a = 0) : (a = Math.ceil((t + 1) / U), t %= U), r = Ce(10, U - t), s = e[a] % r | 0, i == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == r || n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 100 | 0) == Ce(10, t - 2) - 1 || (s == r / 2 || s == 0) && (e[a + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (i || n < 4) && s == 9999 || !i && n > 3 && s == 4999) : o = ((i || n < 4) && s + 1 == r || !i && n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 1e3 | 0) == Ce(10, t - 3) - 1, o;
}
function An(e, t, n) {
  for (var i, a = [0], r, o = 0, s = e.length; o < s; ) {
    for (r = a.length; r--; ) a[r] *= t;
    for (a[0] += Gi.indexOf(e.charAt(o++)), i = 0; i < a.length; i++)
      a[i] > n - 1 && (a[i + 1] === void 0 && (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
  }
  return a.reverse();
}
function Yd(e, t) {
  var n, i, a;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), a = (1 / ai(4, n)).toString()) : (n = 16, a = "2.3283064365386962890625e-10"), e.precision += n, t = zt(e, 1, t.times(a), new e(1));
  for (var r = n; r--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var ue = /* @__PURE__ */ function() {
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
    var l, c, d, f, v, g, h, b, m, y, p, w, k, S, I, O, N, F, V, C, A = i.constructor, x = i.s == a.s ? 1 : -1, _ = i.d, L = a.d;
    if (!_ || !_[0] || !L || !L[0])
      return new A(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !a.s || (_ ? L && _[0] == L[0] : !L) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          _ && _[0] == 0 || !L ? x * 0 : x / 0
        )
      );
    for (u ? (v = 1, c = i.e - a.e) : (u = tt, v = U, c = Oe(i.e / v) - Oe(a.e / v)), V = L.length, N = _.length, m = new A(x), y = m.d = [], d = 0; L[d] == (_[d] || 0); d++) ;
    if (L[d] > (_[d] || 0) && c--, r == null ? (S = r = A.precision, o = A.rounding) : s ? S = r + (i.e - a.e) + 1 : S = r, S < 0)
      y.push(1), g = !0;
    else {
      if (S = S / v + 2 | 0, d = 0, V == 1) {
        for (f = 0, L = L[0], S++; (d < N || f) && S--; d++)
          I = f * u + (_[d] || 0), y[d] = I / L | 0, f = I % L | 0;
        g = f || d < N;
      } else {
        for (f = u / (L[0] + 1) | 0, f > 1 && (L = e(L, f, u), _ = e(_, f, u), V = L.length, N = _.length), O = V, p = _.slice(0, V), w = p.length; w < V; ) p[w++] = 0;
        C = L.slice(), C.unshift(0), F = L[0], L[1] >= u / 2 && ++F;
        do
          f = 0, l = t(L, p, V, w), l < 0 ? (k = p[0], V != w && (k = k * u + (p[1] || 0)), f = k / F | 0, f > 1 ? (f >= u && (f = u - 1), h = e(L, f, u), b = h.length, w = p.length, l = t(h, p, b, w), l == 1 && (f--, n(h, V < b ? C : L, b, u))) : (f == 0 && (l = f = 1), h = L.slice()), b = h.length, b < w && h.unshift(0), n(p, h, w, u), l == -1 && (w = p.length, l = t(L, p, V, w), l < 1 && (f++, n(p, V < w ? C : L, w, u))), w = p.length) : l === 0 && (f++, p = [0]), y[d++] = f, l && p[0] ? p[w++] = _[O] || 0 : (p = [_[O]], w = 1);
        while ((O++ < N || p[0] !== void 0) && S--);
        g = p[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (v == 1)
      m.e = c, gs = g;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      m.e = d + c * v - 1, H(m, s ? r + m.e + 1 : r, o, g);
    }
    return m;
  };
}();
function H(e, t, n, i) {
  var a, r, o, s, u, l, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
    if (r = t - a, r < 0)
      r += U, o = t, c = d[f = 0], u = c / Ce(10, a - o - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / U), s = d.length, f >= s)
      if (i) {
        for (; s++ <= f; ) d.push(0);
        c = u = 0, a = 1, r %= U, o = r - U + 1;
      } else
        break e;
    else {
      for (c = s = d[f], a = 1; s >= 10; s /= 10) a++;
      r %= U, o = r - U + a, u = o < 0 ? 0 : c / Ce(10, a - o - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % Ce(10, a - o - 1)), l = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? o > 0 ? c / Ce(10, a - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, l ? (t -= e.e + 1, d[0] = Ce(10, (U - t % U) % U), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = Ce(10, U - r), d[f] = o > 0 ? (c / Ce(10, a - o) % Ce(10, o) | 0) * s : 0), l)
      for (; ; )
        if (f == 0) {
          for (r = 1, o = d[0]; o >= 10; o /= 10) r++;
          for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
          r != s && (e.e++, d[0] == tt && (d[0] = 1));
          break;
        } else {
          if (d[f] += s, d[f] != tt) break;
          d[f--] = 0, s = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return Y && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function ut(e, t, n) {
  if (!e.isFinite()) return Cs(e);
  var i, a = e.e, r = Te(e.d), o = r.length;
  return t ? (n && (i = n - o) > 0 ? r = r.charAt(0) + "." + r.slice(1) + St(i) : o > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : a < 0 ? (r = "0." + St(-a - 1) + r, n && (i = n - o) > 0 && (r += St(i))) : a >= o ? (r += St(a + 1 - o), n && (i = n - a - 1) > 0 && (r = r + "." + St(i))) : ((i = a + 1) < o && (r = r.slice(0, i) + "." + r.slice(i)), n && (i = n - o) > 0 && (a + 1 === o && (r += "."), r += St(i))), r;
}
function ii(e, t) {
  var n = e[0];
  for (t *= U; n >= 10; n /= 10) t++;
  return t;
}
function zn(e, t, n) {
  if (t > Xd)
    throw Y = !0, n && (e.precision = n), Error(ms);
  return H(new e(Gn), t, 1, !0);
}
function ot(e, t, n) {
  if (t > zi) throw Error(ms);
  return H(new e(jn), t, n, !0);
}
function ws(e) {
  var t = e.length - 1, n = t * U + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function St(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Ss(e, t, n, i) {
  var a, r = new e(1), o = Math.ceil(i / U + 4);
  for (Y = !1; ; ) {
    if (n % 2 && (r = r.times(t), xr(r.d, o) && (a = !0)), n = Oe(n / 2), n === 0) {
      n = r.d.length - 1, a && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), xr(t.d, o);
  }
  return Y = !0, r;
}
function Er(e) {
  return e.d[e.d.length - 1] & 1;
}
function _s(e, t, n) {
  for (var i, a, r = new e(t[0]), o = 0; ++o < t.length; ) {
    if (a = new e(t[o]), !a.s) {
      r = a;
      break;
    }
    i = r.cmp(a), (i === n || i === 0 && r.s === n) && (r = a);
  }
  return r;
}
function Wi(e, t) {
  var n, i, a, r, o, s, u, l = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, g = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (Y = !1, u = g) : u = t, s = new f(0.03125); e.e > -2; )
    e = e.times(s), d += 5;
  for (i = Math.log(Ce(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = r = o = new f(1), f.precision = u; ; ) {
    if (r = H(r.times(e), u, 1), n = n.times(++c), s = o.plus(ue(r, n, u, 1)), Te(s.d).slice(0, u) === Te(o.d).slice(0, u)) {
      for (a = d; a--; ) o = H(o.times(o), u, 1);
      if (t == null)
        if (l < 3 && hn(o.d, u - i, v, l))
          f.precision = u += 10, n = r = s = new f(1), c = 0, l++;
        else
          return H(o, f.precision = g, v, Y = !0);
      else
        return f.precision = g, o;
    }
    o = s;
  }
}
function _t(e, t) {
  var n, i, a, r, o, s, u, l, c, d, f, v = 1, g = 10, h = e, b = h.d, m = h.constructor, y = m.rounding, p = m.precision;
  if (h.s < 0 || !b || !b[0] || !h.e && b[0] == 1 && b.length == 1)
    return new m(b && !b[0] ? -1 / 0 : h.s != 1 ? NaN : b ? 0 : h);
  if (t == null ? (Y = !1, c = p) : c = t, m.precision = c += g, n = Te(b), i = n.charAt(0), Math.abs(r = h.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      h = h.times(e), n = Te(h.d), i = n.charAt(0), v++;
    r = h.e, i > 1 ? (h = new m("0." + n), r++) : h = new m(i + "." + n.slice(1));
  } else
    return l = zn(m, c + 2, p).times(r + ""), h = _t(new m(i + "." + n.slice(1)), c - g).plus(l), m.precision = p, t == null ? H(h, p, y, Y = !0) : h;
  for (d = h, u = o = h = ue(h.minus(1), h.plus(1), c, 1), f = H(h.times(h), c, 1), a = 3; ; ) {
    if (o = H(o.times(f), c, 1), l = u.plus(ue(o, new m(a), c, 1)), Te(l.d).slice(0, c) === Te(u.d).slice(0, c))
      if (u = u.times(2), r !== 0 && (u = u.plus(zn(m, c + 2, p).times(r + ""))), u = ue(u, new m(v), c, 1), t == null)
        if (hn(u.d, c - g, y, s))
          m.precision = c += g, l = o = h = ue(d.minus(1), d.plus(1), c, 1), f = H(h.times(h), c, 1), a = s = 1;
        else
          return H(u, m.precision = p, y, Y = !0);
      else
        return m.precision = p, u;
    u = l, a += 2;
  }
}
function Cs(e) {
  return String(e.s * e.s / 0);
}
function Tn(e, t) {
  var n, i, a;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (a = t.length; t.charCodeAt(a - 1) === 48; --a) ;
  if (t = t.slice(i, a), t) {
    if (a -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % U, n < 0 && (i += U), i < a) {
      for (i && e.d.push(+t.slice(0, i)), a -= U; i < a; ) e.d.push(+t.slice(i, i += U));
      t = t.slice(i), i = U - t.length;
    } else
      i -= a;
    for (; i--; ) t += "0";
    e.d.push(+t), Y && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Zd(e, t) {
  var n, i, a, r, o, s, u, l, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), bs.test(t)) return Tn(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (zd.test(t))
    n = 16, t = t.toLowerCase();
  else if (jd.test(t))
    n = 2;
  else if (Wd.test(t))
    n = 8;
  else
    throw Error(xt + t);
  for (r = t.search(/p/i), r > 0 ? (u = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), o = r >= 0, i = e.constructor, o && (t = t.replace(".", ""), s = t.length, r = s - r, a = Ss(i, new i(n), r, r * 2)), l = An(t, n, tt), c = l.length - 1, r = c; l[r] === 0; --r) l.pop();
  return r < 0 ? new i(e.s * 0) : (e.e = ii(l, c), e.d = l, Y = !1, o && (e = ue(e, a, s * 4)), u && (e = e.times(Math.abs(u) < 54 ? Ce(2, u) : Sn.pow(2, u))), Y = !0, e);
}
function Kd(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : zt(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / ai(5, n)), t = zt(e, 2, t, t);
  for (var a, r = new e(5), o = new e(16), s = new e(20); n--; )
    a = t.times(t), t = t.times(r.plus(a.times(o.times(a).minus(s))));
  return t;
}
function zt(e, t, n, i, a) {
  var r, o, s, u, l = e.precision, c = Math.ceil(l / U);
  for (Y = !1, u = n.times(n), s = new e(i); ; ) {
    if (o = ue(s.times(u), new e(t++ * t++), l, 1), s = a ? i.plus(o) : i.minus(o), i = ue(o.times(u), new e(t++ * t++), l, 1), o = s.plus(i), o.d[c] !== void 0) {
      for (r = c; o.d[r] === s.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = s, s = i, i = o, o = r;
  }
  return Y = !0, o.d.length = c + 1, o;
}
function ai(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Es(e, t) {
  var n, i = t.s < 0, a = ot(e, e.precision, 1), r = a.times(0.5);
  if (t = t.abs(), t.lte(r))
    return gt = i ? 4 : 1, t;
  if (n = t.divToInt(a), n.isZero())
    gt = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(a)), t.lte(r))
      return gt = Er(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    gt = Er(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(a).abs();
}
function Aa(e, t, n, i) {
  var a, r, o, s, u, l, c, d, f, v = e.constructor, g = n !== void 0;
  if (g ? (Me(n, 1, Tt), i === void 0 ? i = v.rounding : Me(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = Cs(e);
  else {
    for (c = ut(e), o = c.indexOf("."), g ? (a = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : a = t, o >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - o, f.d = An(ut(f), 10, a), f.e = f.d.length), d = An(c, 10, a), r = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = g ? "0p+0" : "0";
    else {
      if (o < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = ue(e, f, n, i, 0, a), d = e.d, r = e.e, l = gs), o = d[n], s = a / 2, l = l || d[n + 1] !== void 0, l = i < 4 ? (o !== void 0 || l) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : o > s || o === s && (i === 4 || l || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, l)
        for (; ++d[--n] > a - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (o = 0, c = ""; o < u; o++) c += Gi.charAt(d[o]);
      if (g) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --u; u % o; u++) c += "0";
            for (d = An(c, a, t), u = d.length; !d[u - 1]; --u) ;
            for (o = 1, c = "1."; o < u; o++) c += Gi.charAt(d[o]);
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
function xr(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Jd(e) {
  return new this(e).abs();
}
function Qd(e) {
  return new this(e).acos();
}
function ef(e) {
  return new this(e).acosh();
}
function tf(e, t) {
  return new this(e).plus(t);
}
function nf(e) {
  return new this(e).asin();
}
function af(e) {
  return new this(e).asinh();
}
function rf(e) {
  return new this(e).atan();
}
function of(e) {
  return new this(e).atanh();
}
function sf(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, a = this.rounding, r = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ot(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ot(this, i, a) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ot(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(ue(e, t, r, 1)), t = ot(this, r, 1), this.precision = i, this.rounding = a, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(ue(e, t, r, 1)), n;
}
function lf(e) {
  return new this(e).cbrt();
}
function uf(e) {
  return H(e = new this(e), e.e + 1, 2);
}
function cf(e, t, n) {
  return new this(e).clamp(t, n);
}
function df(e) {
  if (!e || typeof e != "object") throw Error(ni + "Object expected");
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
    Ui,
    "maxE",
    0,
    Ui,
    "minE",
    -9e15,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], a && (this[n] = ji[n]), (i = e[n]) !== void 0)
      if (Oe(i) === i && i >= r[t + 1] && i <= r[t + 2]) this[n] = i;
      else throw Error(xt + n + ": " + i);
  if (n = "crypto", a && (this[n] = ji[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(ys);
      else
        this[n] = !1;
    else
      throw Error(xt + n + ": " + i);
  return this;
}
function ff(e) {
  return new this(e).cos();
}
function vf(e) {
  return new this(e).cosh();
}
function xs(e) {
  var t, n, i;
  function a(r) {
    var o, s, u, l = this;
    if (!(l instanceof a)) return new a(r);
    if (l.constructor = a, kr(r)) {
      l.s = r.s, Y ? !r.d || r.e > a.maxE ? (l.e = NaN, l.d = null) : r.e < a.minE ? (l.e = 0, l.d = [0]) : (l.e = r.e, l.d = r.d.slice()) : (l.e = r.e, l.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (u = typeof r, u === "number") {
      if (r === 0) {
        l.s = 1 / r < 0 ? -1 : 1, l.e = 0, l.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, l.s = -1) : l.s = 1, r === ~~r && r < 1e7) {
        for (o = 0, s = r; s >= 10; s /= 10) o++;
        Y ? o > a.maxE ? (l.e = NaN, l.d = null) : o < a.minE ? (l.e = 0, l.d = [0]) : (l.e = o, l.d = [r]) : (l.e = o, l.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (l.s = NaN), l.e = NaN, l.d = null;
        return;
      }
      return Tn(l, r.toString());
    }
    if (u === "string")
      return (s = r.charCodeAt(0)) === 45 ? (r = r.slice(1), l.s = -1) : (s === 43 && (r = r.slice(1)), l.s = 1), bs.test(r) ? Tn(l, r) : Zd(l, r);
    if (u === "bigint")
      return r < 0 ? (r = -r, l.s = -1) : l.s = 1, Tn(l, r.toString());
    throw Error(xt + r);
  }
  if (a.prototype = B, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = df, a.clone = xs, a.isDecimal = kr, a.abs = Jd, a.acos = Qd, a.acosh = ef, a.add = tf, a.asin = nf, a.asinh = af, a.atan = rf, a.atanh = of, a.atan2 = sf, a.cbrt = lf, a.ceil = uf, a.clamp = cf, a.cos = ff, a.cosh = vf, a.div = hf, a.exp = gf, a.floor = mf, a.hypot = yf, a.ln = pf, a.log = bf, a.log10 = Sf, a.log2 = wf, a.max = _f, a.min = Cf, a.mod = Ef, a.mul = xf, a.pow = kf, a.random = Pf, a.round = Af, a.sign = Tf, a.sin = Of, a.sinh = If, a.sqrt = Bf, a.sub = Lf, a.sum = Nf, a.tan = Rf, a.tanh = Df, a.trunc = Vf, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return a.config(e), a;
}
function hf(e, t) {
  return new this(e).div(t);
}
function gf(e) {
  return new this(e).exp();
}
function mf(e) {
  return H(e = new this(e), e.e + 1, 3);
}
function yf() {
  var e, t, n = new this(0);
  for (Y = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return Y = !0, new this(1 / 0);
      n = t;
    }
  return Y = !0, n.sqrt();
}
function kr(e) {
  return e instanceof Sn || e && e.toStringTag === ps || !1;
}
function pf(e) {
  return new this(e).ln();
}
function bf(e, t) {
  return new this(e).log(t);
}
function wf(e) {
  return new this(e).log(2);
}
function Sf(e) {
  return new this(e).log(10);
}
function _f() {
  return _s(this, arguments, -1);
}
function Cf() {
  return _s(this, arguments, 1);
}
function Ef(e, t) {
  return new this(e).mod(t);
}
function xf(e, t) {
  return new this(e).mul(t);
}
function kf(e, t) {
  return new this(e).pow(t);
}
function Pf(e) {
  var t, n, i, a, r = 0, o = new this(1), s = [];
  if (e === void 0 ? e = this.precision : Me(e, 1, Tt), i = Math.ceil(e / U), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); r < i; )
        a = t[r], a >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : s[r++] = a % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); r < i; )
        a = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (s.push(a % 1e7), r += 4);
      r = i / 4;
    } else
      throw Error(ys);
  else for (; r < i; ) s[r++] = Math.random() * 1e7 | 0;
  for (i = s[--r], e %= U, i && e && (a = Ce(10, U - e), s[r] = (i / a | 0) * a); s[r] === 0; r--) s.pop();
  if (r < 0)
    n = 0, s = [0];
  else {
    for (n = -1; s[0] === 0; n -= U) s.shift();
    for (i = 1, a = s[0]; a >= 10; a /= 10) i++;
    i < U && (n -= U - i);
  }
  return o.e = n, o.d = s, o;
}
function Af(e) {
  return H(e = new this(e), e.e + 1, this.rounding);
}
function Tf(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Of(e) {
  return new this(e).sin();
}
function If(e) {
  return new this(e).sinh();
}
function Bf(e) {
  return new this(e).sqrt();
}
function Lf(e, t) {
  return new this(e).sub(t);
}
function Nf() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (Y = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return Y = !0, H(n, this.precision, this.rounding);
}
function Rf(e) {
  return new this(e).tan();
}
function Df(e) {
  return new this(e).tanh();
}
function Vf(e) {
  return H(e = new this(e), e.e + 1, 1);
}
B[Symbol.for("nodejs.util.inspect.custom")] = B.toString;
B[Symbol.toStringTag] = "Decimal";
var Sn = B.constructor = xs(ji);
Gn = new Sn(Gn);
jn = new Sn(jn);
var Mf = Object.defineProperty, Hf = Object.defineProperties, Ff = Object.getOwnPropertyDescriptors, Wn = Object.getOwnPropertySymbols, ks = Object.prototype.hasOwnProperty, Ps = Object.prototype.propertyIsEnumerable, Pr = (e, t, n) => t in e ? Mf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, $t = (e, t) => {
  for (var n in t || (t = {}))
    ks.call(t, n) && Pr(e, n, t[n]);
  if (Wn)
    for (var n of Wn(t))
      Ps.call(t, n) && Pr(e, n, t[n]);
  return e;
}, $f = (e, t) => Hf(e, Ff(t)), As = (e, t) => {
  var n = {};
  for (var i in e)
    ks.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && Wn)
    for (var i of Wn(e))
      t.indexOf(i) < 0 && Ps.call(e, i) && (n[i] = e[i]);
  return n;
}, Ar;
function Uf(e, t) {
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
function ri(e) {
  return !!(e && typeof e.then == "function");
}
function On(e, t) {
  return ri(e) ? Promise.resolve(e).then(t) : t(e);
}
function yi(e, t, n) {
  function i(a) {
    const r = t(a);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const a = n();
    return ri(a) ? a.catch(i) : a;
  } catch (a) {
    i(a);
  }
}
function Tr(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Gf(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Ts(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function Qe(e) {
  return Ts(e) || [];
}
function jf(e, t) {
  return Gf(t) ? Qe(t == null ? void 0 : t[e]) : Qe(t);
}
function qi(e) {
  return Array.from(new Set(e));
}
function Os(e) {
  return e && e.replace(/\/+$/, "");
}
function zf(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Wf = (e, t) => fetch(e, t);
function qf(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Is = (e = Wf) => (t, n) => {
  let i = qf(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function vt(e) {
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
function Xf(e, t, n) {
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
        subscribeNs: (d) => (Qe(d).forEach((f) => l.namespaces.add(f)), d === void 0 && l.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function Yf(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const a = Object.freeze({
    onPendingLanguageChange: vt(i),
    onLanguageChange: vt(i),
    onLoadingChange: vt(i),
    onFetchingChange: vt(i),
    onInitialLoaded: vt(i),
    onRunningChange: vt(i),
    onCacheChange: vt(i),
    onUpdate: Xf(i, e, t),
    onPermanentChange: vt(i),
    onError: vt(i),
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
class Or extends Error {
  constructor(t, n, i = !1) {
    const { language: a, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${a}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = a, this.namespace = r;
  }
}
class Zf extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class Ir extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Bs = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Bs(i).forEach((a, r) => {
          t.set(n + "." + r, a);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, sn = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, ht = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Kf(e, t, n, i, a, r, o) {
  const s = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let l = {}, c = 0;
  function d(h, b, m) {
    const y = ht(h);
    u.set(y, {
      data: Bs(b),
      version: m
    }), e.onCacheChange.emit(h);
  }
  async function f(h) {
    function b(p) {
      const w = new Or(h, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const m = t(h);
    if (ri(m)) {
      const p = await m.catch(b);
      if (p !== void 0)
        return p;
    }
    const y = l[ht(h)];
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
    let m;
    if (b)
      try {
        m = await n(h);
      } catch (y) {
        const p = new Or(h, y, !0);
        e.onError.emit(p), console.warn(p);
      }
    return m || (m = await f(h)), m;
  }
  const g = Object.freeze({
    addStaticData(h) {
      h && (l = Object.assign(Object.assign({}, l), h), Object.entries(h).forEach(([b, m]) => {
        if (typeof m != "function") {
          const y = sn(b), p = u.get(b);
          (!p || p.version === 0) && d(y, m, 0);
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
      const m = u.get(ht(h));
      return m && b ? m.version === c : !!m;
    },
    getRecord(h) {
      var b;
      return (b = u.get(ht(i(h)))) === null || b === void 0 ? void 0 : b.data;
    },
    getTranslation(h, b) {
      var m;
      return (m = u.get(ht(h))) === null || m === void 0 ? void 0 : m.data.get(b);
    },
    getTranslationNs(h, b, m) {
      var y;
      for (const p of h)
        for (const w of b) {
          const k = (y = u.get(ht({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(m);
          if (k != null)
            return [p];
        }
      return qi(h);
    },
    getTranslationFallback(h, b, m) {
      var y;
      for (const p of h)
        for (const w of b) {
          const k = (y = u.get(ht({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(m);
          if (k != null)
            return k;
        }
    },
    changeTranslation(h, b, m) {
      var y;
      const p = (y = u.get(ht(h))) === null || y === void 0 ? void 0 : y.data;
      p == null || p.set(b, m), e.onCacheChange.emit(Object.assign(Object.assign({}, h), { key: b }));
    },
    isFetching(h) {
      if (a())
        return !0;
      if (h === void 0)
        return s.size > 0;
      const b = Qe(h);
      return !!Array.from(s.keys()).find((m) => b.includes(sn(m).namespace));
    },
    isLoading(h, b) {
      const m = Qe(b);
      return !!(a() || Array.from(s.keys()).find((y) => {
        const p = sn(y);
        return (!m.length || m.includes(p.namespace)) && !g.exists({
          namespace: p.namespace,
          language: h
        });
      }));
    },
    async loadRecords(h, b) {
      const m = h.map((p) => {
        const w = i(p), k = ht(w), S = s.get(k);
        if (S)
          return {
            new: !1,
            promise: S,
            keyObject: w,
            cacheKey: k
          };
        const I = v(w, b) || Promise.resolve(void 0);
        return s.set(k, I), {
          new: !0,
          promise: I,
          keyObject: w,
          cacheKey: k
        };
      });
      r.notify(), o.notify();
      const y = await Promise.all(m.map((p) => p.promise));
      return m.forEach((p, w) => {
        const k = s.get(p.cacheKey) !== p.promise;
        if (p.new && !k) {
          s.delete(p.cacheKey);
          const S = y[w];
          S ? g.addRecord(p.keyObject, S) : g.getRecord(p.keyObject) || g.addRecord(p.keyObject, {});
        }
      }), r.notify(), o.notify(), m.map((p) => g.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([b, m]) => Object.assign(Object.assign({}, sn(b)), { data: m.data }));
    }
  });
  return g;
}
function Ls(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
const Jf = {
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
}, Xi = "invalid", Qf = "https://app.tolgee.io", ev = ({ key: e }) => e, tv = {
  defaultNs: "",
  observerOptions: Jf,
  observerType: "invisible",
  onFormatError: Xi,
  apiUrl: Qf,
  fetch: Is(),
  onTranslationMissing: ev
}, Yi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function Br(e, t) {
  const n = Yi(tv, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Os(n.apiUrl), e != null && e.fetch && (n.fetch = Is(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function nv(e, t, n, i, a, r, o, s) {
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
  }, c = async ({ keysAndDefaults: C, target: A }) => {
    var x;
    const _ = C.map(({ key: L, ns: M, defaultValue: z }) => ({
      key: L,
      defaultValue: z,
      fallbackNamespaces: i(M),
      namespace: a({ key: L, ns: M })[0],
      translation: r({
        key: L,
        ns: M
      })
    }));
    (x = l.ui) === null || x === void 0 || x.handleElementClick(_, A);
  }, d = (C, A) => {
    var x;
    return ((x = l.observer) === null || x === void 0 ? void 0 : x.findPositions(C, A)) || [];
  };
  function f(C) {
    const A = r({
      key: C.key,
      ns: C.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, C), { translation: A, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function g(C) {
    l.observer = C == null ? void 0 : C();
  }
  function h() {
    return !!l.observer;
  }
  function b(C) {
    C && l.formatters.push(C);
  }
  function m(C) {
    l.finalFormatter = C;
  }
  function y(C) {
    u.ui = C;
  }
  function p() {
    return !!u.ui;
  }
  function w(C) {
    l.languageStorage = C;
  }
  function k(C) {
    l.languageDetector = C;
  }
  function S() {
    return yi(s.onError, (C) => new Ir("Tolgee: Failed to load language", C), () => {
      var C;
      return (C = l.languageStorage) === null || C === void 0 ? void 0 : C.getLanguage(v());
    });
  }
  function I() {
    if (!l.languageDetector)
      return;
    const C = n();
    return yi(s.onError, (A) => new Zf("Tolgee: Failed to detect language", A), () => {
      var A;
      return (A = l.languageDetector) === null || A === void 0 ? void 0 : A.getLanguage(Object.assign({ availableLanguages: C }, v()));
    });
  }
  function O(C) {
    C && l.backends.push(C);
  }
  function N(C) {
    l.devBackend = C;
  }
  function F(C, A) {
    const x = Object.freeze({
      setFinalFormatter: m,
      addFormatter: b,
      setObserver: g,
      hasObserver: h,
      setUi: y,
      hasUi: p,
      setDevBackend: N,
      addBackend: O,
      setLanguageDetector: k,
      setLanguageStorage: w
    });
    A(C, x);
  }
  const V = Object.freeze({
    addPlugin: F,
    findPositions: d,
    run() {
      var C, A;
      const { apiKey: x, apiUrl: _, projectId: L, observerOptions: M, tagNewKeys: z, filterTag: J } = t();
      l.ui = (C = u.ui) === null || C === void 0 ? void 0 : C.call(u, {
        apiKey: x,
        apiUrl: _,
        projectId: L,
        highlight: V.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (j) => s.onPermanentChange.emit(j),
        tagNewKeys: z,
        filterTag: J
      }), (A = l.observer) === null || A === void 0 || A.run({
        mouseHighlight: !0,
        options: M,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var C;
      l.ui = void 0, (C = l.observer) === null || C === void 0 || C.stop();
    },
    getLanguageStorage() {
      return l.languageStorage;
    },
    getInitialLanguage() {
      const C = n(), A = S();
      return On(A, (x) => (!C || C.includes(x)) && x ? x : I());
    },
    setStoredLanguage(C) {
      return yi(s.onError, (A) => new Ir("Tolgee: Failed to store language", A), () => {
        var A;
        return (A = l.languageStorage) === null || A === void 0 ? void 0 : A.setLanguage(C, v());
      });
    },
    getDevBackend() {
      return l.devBackend;
    },
    getBackendRecord: async ({ language: C, namespace: A }) => {
      for (const x of l.backends) {
        const _ = await x.getRecord(Object.assign({
          language: C,
          namespace: A
        }, v()));
        if (_ !== void 0)
          return _;
      }
    },
    getBackendDevRecord: async ({ language: C, namespace: A }) => {
      var x;
      const { apiKey: _, apiUrl: L, projectId: M, filterTag: z } = t();
      return (x = l.devBackend) === null || x === void 0 ? void 0 : x.getRecord(Object.assign({
        apiKey: _,
        apiUrl: L,
        projectId: M,
        language: C,
        namespace: A,
        filterTag: z
      }, v()));
    },
    getLanguageDetector() {
      return l.languageDetector;
    },
    retranslate() {
      var C;
      (C = l.observer) === null || C === void 0 || C.retranslate();
    },
    highlight: (C, A) => {
      var x, _;
      return ((_ = (x = l.observer) === null || x === void 0 ? void 0 : x.highlight) === null || _ === void 0 ? void 0 : _.call(x, C, A)) || { unhighlight() {
      } };
    },
    unwrap(C) {
      var A;
      return l.observer ? (A = l.observer) === null || A === void 0 ? void 0 : A.unwrap(C) : { text: C, keys: [] };
    },
    wrap(C) {
      var A;
      return l.observer ? (A = l.observer) === null || A === void 0 ? void 0 : A.wrap(C) : C.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(C) {
      var A, { formatEnabled: x } = C, _ = Ls(C, ["formatEnabled"]);
      const { key: L, translation: M, defaultValue: z, noWrap: J, params: j, ns: X, orEmpty: Ae } = _, ce = M ?? z;
      let K = "";
      M == null && (K = t().onTranslationMissing(_));
      let de = ce ?? (Ae ? "" : K);
      const fe = e(), ee = x || !(!((A = l.observer) === null || A === void 0) && A.outputNotFormattable), _e = (Ee) => l.observer && !J ? l.observer.wrap({
        key: L,
        translation: Ee,
        defaultValue: z,
        params: j,
        ns: X
      }) : Ee;
      de = _e(de);
      try {
        if (ce && fe && ee)
          for (const Ee of l.formatters)
            de = Ee.format({
              translation: de,
              language: fe,
              params: j
            });
        l.finalFormatter && ce && fe && ee && (de = l.finalFormatter.format({
          translation: de,
          language: fe,
          params: j
        }));
      } catch (Ee) {
        console.error(Ee);
        const Ze = zf(Ee) || Xi, dt = t().onFormatError, Ve = typeof dt;
        Ve === "string" ? de = dt : Ve === "function" ? de = dt(Ze, _) : de = Xi, de = _e(de);
      }
      return de;
    }
  });
  return V;
}
const Lr = (e, t, n) => {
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
function iv(e, t, n) {
  let i = Br(), a;
  const r = Object.freeze({
    init(o) {
      i = Br(o, i);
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
      Qe(o).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 ? i.activeNamespaces.set(u, l + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(o) {
      Qe(o).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 && l > 1 ? i.activeNamespaces.set(u, l - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return qi([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...Qe(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const s = o || r.getLanguage();
      return s ? qi([
        s,
        ...jf(s, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return Qe(i.initialOptions.fallbackNs);
    },
    getDefaultNs(o) {
      return o === void 0 ? i.initialOptions.defaultNs : o;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const o = Object.keys(i.initialOptions.staticData).map((s) => sn(s).language);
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
      o ? a = Object.assign(Object.assign({}, o), { apiUrl: Os(o.apiUrl) }) : a = void 0;
    }
  });
  return r;
}
function av(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: a, language: r } = e, o = Ls(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: r
  }), { params: Object.assign({}, o) });
}
const qn = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, av(i)), n)), n;
};
function rv({ options: e }) {
  const t = Yf(u, l), n = Lr(!1, () => o.isFetching(), t.onFetchingChange.emit), i = Lr(!1, () => k.isLoading(), t.onLoadingChange.emit), a = iv(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = nv(a.getLanguage, a.getInitialOptions, a.getAvailableLanguages, c, b, m, f, t), o = Kf(t, r.getBackendRecord, r.getBackendDevRecord, a.withDefaultNs, a.isInitialLoading, n, i);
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
    return [...Qe(l(S)), ...u()];
  }
  function d(S) {
    return [
      ...Qe(S ?? l()),
      ...a.getRequiredNamespaces()
    ];
  }
  function f(S, I, O) {
    const N = a.withDefaultNs(S), F = o.getTranslation(N, I);
    return o.changeTranslation(N, I, O), {
      revert() {
        o.changeTranslation(N, I, F);
      }
    };
  }
  function v(S) {
    a.init(S), o.addStaticData(a.getInitialOptions().staticData);
  }
  function g(S, I) {
    const O = a.getFallbackLangs(S), N = d(I), F = [];
    return O.forEach((V) => {
      N.forEach((C) => {
        o.exists({ language: V, namespace: C }, !0) || F.push({ language: V, namespace: C });
      });
    }), F;
  }
  function h(S, I) {
    const O = g(S, I);
    if (O.length)
      return On(k.loadRecords(O), () => {
      });
  }
  function b({ key: S, ns: I }) {
    const O = a.getFallbackLangs(), N = c(I ?? void 0);
    return o.getTranslationNs(N, O, S);
  }
  function m({ key: S, ns: I, language: O }) {
    const N = c(I ?? void 0), F = a.getFallbackLangs(O);
    return o.getTranslationFallback(N, F, S);
  }
  function y() {
    const S = On(p(), () => h());
    if (ri(S))
      return a.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(S).then(() => {
        a.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (a.getLanguage())
      return;
    const I = r.getInitialLanguage();
    return On(I, (O) => {
      const N = O || a.getInitialOptions().defaultLanguage;
      N && a.setLanguage(N);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !a.getAvailableLanguages())
      throw new Error(Tr("availableLanguages"));
    if (!a.getLanguage() && !a.getInitialOptions().defaultLanguage)
      throw new Error(Tr(["defaultLanguage", "language"]));
  }
  const k = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), a), r), o), {
    init: v,
    getTranslation: m,
    changeTranslation: f,
    getTranslationNs: b,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: g,
    async changeLanguage(S) {
      a.getPendingLanguage() === S && a.getLanguage() === S || (a.setPendingLanguage(S), a.isRunning() && await h(S), S === a.getPendingLanguage() && (a.setLanguage(S), await r.setStoredLanguage(S)));
    },
    async addActiveNs(S, I) {
      I || a.addActiveNs(S), a.isRunning() && await h(void 0, S);
    },
    loadRecords(S) {
      return o.loadRecords(S, k.isDev());
    },
    async loadRecord(S) {
      return (await k.loadRecords([S]))[0];
    },
    isLoading(S) {
      return o.isLoading(a.getLanguage(), S);
    },
    isLoaded(S) {
      const I = a.getLanguage();
      if (!I)
        return !1;
      const O = a.getFallbackLangs(I), N = d(S), F = [];
      return O.forEach((V) => {
        N.forEach((C) => {
          o.exists({ language: V, namespace: C }) || F.push({ language: V, namespace: C });
        });
      }), F.length === 0;
    },
    t: (...S) => {
      const I = qn(...S), O = m(I);
      return r.formatTranslation(Object.assign(Object.assign({}, I), { translation: O }));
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
  return k;
}
function ov(e) {
  const t = rv({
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
const sv = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Yi(e.options, n), t;
    },
    init(n) {
      const i = ov(Yi(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Ns = 0, Zi = 1, lv = 2;
let uv = class extends Error {
  constructor(t, n, i) {
    let a, r = "";
    t === Ns ? a = "Empty parameter" : t === Zi ? (a = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : a = "Unexpected end", super(`Tolgee parser: ${a} at ${n} in "${i}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function Nr(e) {
  return /\s/.test(e);
}
const wt = 0, Ki = 1, In = 2, pi = 3, bi = 4, cv = /* @__PURE__ */ new Set([
  In,
  Ki,
  wt
]), Ji = "'", dv = /* @__PURE__ */ new Set(["{", "}", Ji]), fv = (e) => /[0-9a-zA-Z_]/.test(e);
function vv(e) {
  let t = wt, n = "", i = "", a = "";
  const r = [], o = [];
  let s = 0;
  function u(f) {
    throw new uv(f, s, e);
  }
  const l = () => {
    r.push(n), n = "";
  }, c = () => {
    fv(a) || u(Zi), i += a;
  }, d = () => {
    i === "" && u(Ns), o.push(i), i = "";
  };
  for (s = 0; s < e.length; s++)
    switch (a = e[s], t) {
      case wt:
        a === Ji ? (n += a, t = Ki) : a === "{" ? (l(), t = pi) : (n += a, t = wt);
        break;
      case Ki:
        dv.has(a) ? (n = n.slice(0, -1) + a, t = In) : (n += a, t = wt);
        break;
      case In:
        a === Ji ? t = wt : (n += a, t = In);
        break;
      case pi:
        a === "}" ? (d(), t = wt) : Nr(a) ? i !== "" && (d(), t = bi) : (c(), t = pi);
        break;
      case bi:
        a == "}" ? t = wt : Nr(a) ? t = bi : u(Zi);
    }
  return cv.has(t) || u(lv), l(), [r, o];
}
function hv(e, t) {
  const [n, i] = vv(e), a = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const o = t == null ? void 0 : t[i[r - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${i[r - 1]}" in "${e}"`);
    a.push(String(o)), a.push(n[r]);
  }
  return a.join("");
}
function gv() {
  return {
    format: ({ translation: e, params: t }) => hv(e, t)
  };
}
const mv = () => (e, t) => (t.setFinalFormatter(gv()), e);
var wi = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Rr = {};
(function(e) {
  function t(m, y) {
    var p;
    return m instanceof Buffer ? p = m : p = Buffer.from(m.buffer, m.byteOffset, m.byteLength), p.toString(y);
  }
  var n = function(m) {
    return Buffer.from(m);
  };
  function i(m) {
    for (var y = 0, p = Math.min(256 * 256, m.length + 1), w = new Uint16Array(p), k = [], S = 0; ; ) {
      var I = y < m.length;
      if (!I || S >= p - 1) {
        var O = w.subarray(0, S), N = O;
        if (k.push(String.fromCharCode.apply(null, N)), !I)
          return k.join("");
        m = m.subarray(y), y = 0, S = 0;
      }
      var F = m[y++];
      if ((F & 128) === 0)
        w[S++] = F;
      else if ((F & 224) === 192) {
        var V = m[y++] & 63;
        w[S++] = (F & 31) << 6 | V;
      } else if ((F & 240) === 224) {
        var V = m[y++] & 63, C = m[y++] & 63;
        w[S++] = (F & 31) << 12 | V << 6 | C;
      } else if ((F & 248) === 240) {
        var V = m[y++] & 63, C = m[y++] & 63, A = m[y++] & 63, x = (F & 7) << 18 | V << 12 | C << 6 | A;
        x > 65535 && (x -= 65536, w[S++] = x >>> 10 & 1023 | 55296, x = 56320 | x & 1023), w[S++] = x;
      }
    }
  }
  function a(m) {
    for (var y = 0, p = m.length, w = 0, k = Math.max(32, p + (p >>> 1) + 7), S = new Uint8Array(k >>> 3 << 3); y < p; ) {
      var I = m.charCodeAt(y++);
      if (I >= 55296 && I <= 56319) {
        if (y < p) {
          var O = m.charCodeAt(y);
          (O & 64512) === 56320 && (++y, I = ((I & 1023) << 10) + (O & 1023) + 65536);
        }
        if (I >= 55296 && I <= 56319)
          continue;
      }
      if (w + 4 > S.length) {
        k += 8, k *= 1 + y / m.length * 2, k = k >>> 3 << 3;
        var N = new Uint8Array(k);
        N.set(S), S = N;
      }
      if ((I & 4294967168) === 0) {
        S[w++] = I;
        continue;
      } else if ((I & 4294965248) === 0)
        S[w++] = I >>> 6 & 31 | 192;
      else if ((I & 4294901760) === 0)
        S[w++] = I >>> 12 & 15 | 224, S[w++] = I >>> 6 & 63 | 128;
      else if ((I & 4292870144) === 0)
        S[w++] = I >>> 18 & 7 | 240, S[w++] = I >>> 12 & 63 | 128, S[w++] = I >>> 6 & 63 | 128;
      else
        continue;
      S[w++] = I & 63 | 128;
    }
    return S.slice ? S.slice(0, w) : S.subarray(0, w);
  }
  var r = "Failed to ", o = function(m, y, p) {
    if (m)
      throw new Error("".concat(r).concat(y, ": the '").concat(p, "' option is unsupported."));
  }, s = typeof Buffer == "function" && Buffer.from, u = s ? n : a;
  function l() {
    this.encoding = "utf-8";
  }
  l.prototype.encode = function(m, y) {
    return o(y && y.stream, "encode", "stream"), u(m);
  };
  function c(m) {
    var y;
    try {
      var p = new Blob([m], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(p);
      var w = new XMLHttpRequest();
      return w.open("GET", y, !1), w.send(), w.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
    }
  }
  var d = !s && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = i;
  s ? v = t : d && (v = function(m) {
    try {
      return c(m);
    } catch {
      return i(m);
    }
  });
  var g = "construct 'TextDecoder'", h = "".concat(r, " ").concat(g, ": the ");
  function b(m, y) {
    o(y && y.fatal, g, "fatal"), m = m || "utf-8";
    var p;
    if (s ? p = Buffer.isEncoding(m) : p = f.indexOf(m.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(h, " encoding label provided ('").concat(m, "') is invalid."));
    this.encoding = m, this.fatal = !1, this.ignoreBOM = !1;
  }
  b.prototype.decode = function(m, y) {
    o(y && y.stream, "decode", "stream");
    var p;
    return m instanceof Uint8Array ? p = m : m.buffer instanceof ArrayBuffer ? p = new Uint8Array(m.buffer) : p = new Uint8Array(m), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || l, e.TextDecoder = e.TextDecoder || b;
})(typeof window < "u" ? window : wi);
const yv = /* @__PURE__ */ Uf({
  __proto__: null,
  default: Rr
}, [Rr]);
(Ar = console.assert) == null || Ar.call(console, yv);
function pv(e, t) {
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
function bv({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: a = 300
}) {
  let r = !1;
  const o = () => new Promise((u, l) => {
    const c = pv(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(g, a);
    function f(h) {
      clearTimeout(d), v(), u(h);
    }
    function v() {
      c.unsubscribe();
    }
    function g() {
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
function wv() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: a } = bv({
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
const Sv = "tolgee-in-context-tools.umd.min.js", _v = "@tolgee/in-context-tools", Cv = "InContextTools", Ev = "https://cdn.jsdelivr.net/npm";
function xv(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (a) => n(a.error)), document.head.appendChild(i);
  });
}
let Si = null;
function kv(e) {
  return Si || (Si = xv(
    `${Ev}/@tolgee/web@${e}/dist/${Sv}`
  ).then(() => window[_v][Cv])), Si;
}
const Rs = "__tolgee_apiKey", Ds = "__tolgee_apiUrl";
function Dr() {
  const e = sessionStorage.getItem(Rs) || void 0, t = sessionStorage.getItem(Ds) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Pv() {
  sessionStorage.removeItem(Rs), sessionStorage.removeItem(Ds);
}
function Av(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Vs = () => (e) => e;
const Tv = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Tv() && (Vs = () => (e) => {
  const t = wv(), n = () => ({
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
    const r = await kv(
      "prerelease"
    );
    return (o) => {
      const s = Dr();
      return o.addPlugin(r({ credentials: s })), o;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Av(() => {
      t.update(n()).catch(Pv);
    });
  }), Dr() && i().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const Ov = (e, t, n, i) => {
  var a = i, { signal: r } = a, o = As(a, ["signal"]);
  const s = new AbortController();
  return new Promise((u, l) => {
    const c = e(t, $t({ signal: s.signal }, o));
    let d = !1;
    function f(h) {
      !d && u(h), d = !0;
    }
    function v(h) {
      !d && l(h), d = !0;
    }
    function g() {
      const h = new Error(`TIMEOUT: ${t}`);
      s.abort(h), v(h);
    }
    if (r && r.addEventListener("abort", g), n !== void 0) {
      const h = setTimeout(g, n);
      c.finally(() => clearTimeout(h));
    }
    c.catch(v).then(f);
  });
};
function Vr(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const Iv = ({ namespace: e, language: t, prefix: n }) => e ? `${Vr(n)}/${e}/${t}.json` : `${Vr(n)}/${t}.json`;
function Bv(e) {
  return e.json();
}
const Mr = {
  prefix: "/i18n",
  getPath: Iv,
  getData: Bv,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function Lv(e) {
  const t = $f($t($t({}, Mr), e), {
    headers: $t($t({}, Mr.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: a,
    headers: r,
    timeout: o,
    fallbackOnFail: s
  } = t, u = As(t, [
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
        const v = await Ov(d, f, o, $t({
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
const Nv = (e) => (t, n) => (n.addBackend(Lv(e)), t);
function Rv() {
  return sv().use(Vs());
}
const Dv = () => (e) => e;
ke({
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
    const t = Se("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = E(() => t.value.tolgee);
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
    const i = G(!n.value.isLoaded());
    return mn(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Zr(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Ms = (e) => {
  const t = Ts(e), n = Se("tolgeeContext"), i = E(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const a = G(u()), r = i.value.onNsUpdate(() => {
    a.value = u(), o.value = !i.value.isLoaded(t);
  });
  r.subscribeNs(t), i.value.addActiveNs(t), Zr(() => {
    r == null || r.unsubscribe(), i.value.removeActiveNs(t);
  });
  const o = G(!i.value.isLoaded(t)), s = (l) => {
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
ke({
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
    const { t: e } = Ms();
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
const Vv = (e) => {
  const { t, isLoading: n } = Ms(e);
  return { t: E(() => (...a) => {
    const r = qn(...a);
    return t.value(r);
  }), isLoading: n };
}, Mv = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), a = G({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", a), i) {
      const r = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const u = qn(...s);
        return n.t(Object.assign({}, u));
      } }), o = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const u = qn(...s);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      a.value.tolgee = o(), ae(() => a.value.isInitialRender, (s) => {
        s || (a.value.tolgee = r());
      });
    }
    a.value.tolgee.on("cache", () => {
      a.value.tolgee = Object.freeze(Object.assign({}, a.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => a.value.tolgee.t(...r), e.config.globalProperties.$tolgee = a.value.tolgee;
  }
};
var Qi = function(e, t) {
  return Qi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (n[a] = i[a]);
  }, Qi(e, t);
};
function oi(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Qi(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var se = function() {
  return se = Object.assign || function(t) {
    for (var n, i = 1, a = arguments.length; i < a; i++) {
      n = arguments[i];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, se.apply(this, arguments);
};
function Hv(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
function _i(e, t, n) {
  if (arguments.length === 2) for (var i = 0, a = t.length, r; i < a; i++)
    (r || !(i in t)) && (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function Ci(e, t) {
  var n = t && t.cache ? t.cache : zv, i = t && t.serializer ? t.serializer : jv, a = t && t.strategy ? t.strategy : Uv;
  return a(e, {
    cache: n,
    serializer: i
  });
}
function Fv(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function $v(e, t, n, i) {
  var a = Fv(i) ? i : n(i), r = t.get(a);
  return typeof r > "u" && (r = e.call(this, i), t.set(a, r)), r;
}
function Hs(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), a = n(i), r = t.get(a);
  return typeof r > "u" && (r = e.apply(this, i), t.set(a, r)), r;
}
function Fs(e, t, n, i, a) {
  return n.bind(t, e, i, a);
}
function Uv(e, t) {
  var n = e.length === 1 ? $v : Hs;
  return Fs(e, this, n, t.cache.create(), t.serializer);
}
function Gv(e, t) {
  return Fs(e, this, Hs, t.cache.create(), t.serializer);
}
var jv = function() {
  return JSON.stringify(arguments);
};
function Ta() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
Ta.prototype.get = function(e) {
  return this.cache[e];
};
Ta.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var zv = {
  create: function() {
    return new Ta();
  }
}, Ei = {
  variadic: Gv
}, ie;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ie || (ie = {}));
var ve;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ve || (ve = {}));
var Wt;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Wt || (Wt = {}));
function Hr(e) {
  return e.type === ve.literal;
}
function Wv(e) {
  return e.type === ve.argument;
}
function $s(e) {
  return e.type === ve.number;
}
function Us(e) {
  return e.type === ve.date;
}
function Gs(e) {
  return e.type === ve.time;
}
function js(e) {
  return e.type === ve.select;
}
function zs(e) {
  return e.type === ve.plural;
}
function qv(e) {
  return e.type === ve.pound;
}
function Ws(e) {
  return e.type === ve.tag;
}
function qs(e) {
  return !!(e && typeof e == "object" && e.type === Wt.number);
}
function ea(e) {
  return !!(e && typeof e == "object" && e.type === Wt.dateTime);
}
var Xs = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Xv = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Yv(e) {
  var t = {};
  return e.replace(Xv, function(n) {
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
var Zv = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Kv(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Zv).filter(function(f) {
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
function Jv(e) {
  return e.replace(/^(.*?)-/, "");
}
var Fr = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Ys = /^(@+)?(\+|#+)?[rs]?$/g, Qv = /(\*)(0+)|(#+)(0+)|(0+)/g, Zs = /^(0+)$/;
function $r(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Ys, function(n, i, a) {
    return typeof a != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : a === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof a == "string" ? a.length : 0)), "";
  }), t;
}
function Ks(e) {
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
function eh(e) {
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
function Ur(e) {
  var t = {}, n = Ks(e);
  return n || t;
}
function th(e) {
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
        t.style = "unit", t.unit = Jv(a.options[0]);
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
        t = se(se(se({}, t), { notation: "scientific" }), a.options.reduce(function(u, l) {
          return se(se({}, u), Ur(l));
        }, {}));
        continue;
      case "engineering":
        t = se(se(se({}, t), { notation: "engineering" }), a.options.reduce(function(u, l) {
          return se(se({}, u), Ur(l));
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
        a.options[0].replace(Qv, function(u, l, c, d, f, v) {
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
    if (Zs.test(a.stem)) {
      t.minimumIntegerDigits = a.stem.length;
      continue;
    }
    if (Fr.test(a.stem)) {
      if (a.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      a.stem.replace(Fr, function(u, l, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = l.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = l.length, t.maximumFractionDigits = l.length), "";
      });
      var r = a.options[0];
      r === "w" ? t = se(se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = se(se({}, t), $r(r)));
      continue;
    }
    if (Ys.test(a.stem)) {
      t = se(se({}, t), $r(a.stem));
      continue;
    }
    var o = Ks(a.stem);
    o && (t = se(se({}, t), o));
    var s = eh(a.stem);
    s && (t = se(se({}, t), s));
  }
  return t;
}
var xn = {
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
function nh(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var a = e.charAt(i);
    if (a === "j") {
      for (var r = 0; i + 1 < e.length && e.charAt(i + 1) === a; )
        r++, i++;
      var o = 1 + (r & 1), s = r < 2 ? 1 : 3 + (r >> 1), u = "a", l = ih(t);
      for ((l == "H" || l == "k") && (s = 0); s-- > 0; )
        n += u;
      for (; o-- > 0; )
        n = l + n;
    } else a === "J" ? n += "H" : n += a;
  }
  return n;
}
function ih(e) {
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
  var a = xn[i || ""] || xn[n || ""] || xn["".concat(n, "-001")] || xn["001"];
  return a[0];
}
var xi, ah = new RegExp("^".concat(Xs.source, "*")), rh = new RegExp("".concat(Xs.source, "*$"));
function re(e, t) {
  return { start: e, end: t };
}
var oh = !!String.prototype.startsWith && "_a".startsWith("a", 1), sh = !!String.fromCodePoint, lh = !!Object.fromEntries, uh = !!String.prototype.codePointAt, ch = !!String.prototype.trimStart, dh = !!String.prototype.trimEnd, fh = !!Number.isSafeInteger, vh = fh ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, ta = !0;
try {
  var hh = Qs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  ta = ((xi = hh.exec("a")) === null || xi === void 0 ? void 0 : xi[0]) === "a";
} catch {
  ta = !1;
}
var Gr = oh ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), na = sh ? String.fromCodePoint : (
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
), jr = (
  // native
  lh ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, a = t; i < a.length; i++) {
        var r = a[i], o = r[0], s = r[1];
        n[o] = s;
      }
      return n;
    }
  )
), Js = uh ? (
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
), gh = ch ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(ah, "");
  }
), mh = dh ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(rh, "");
  }
);
function Qs(e, t) {
  return new RegExp(e, t);
}
var ia;
if (ta) {
  var zr = Qs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  ia = function(t, n) {
    var i;
    zr.lastIndex = n;
    var a = zr.exec(t);
    return (i = a[1]) !== null && i !== void 0 ? i : "";
  };
} else
  ia = function(t, n) {
    for (var i = []; ; ) {
      var a = Js(t, n);
      if (a === void 0 || el(a) || wh(a))
        break;
      i.push(a), n += a >= 65536 ? 2 : 1;
    }
    return na.apply(void 0, i);
  };
var yh = (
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
              type: ve.pound,
              location: re(s, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(ie.UNMATCHED_CLOSING_TAG, re(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && aa(this.peek() || 0)) {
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
            type: ve.literal,
            value: "<".concat(a, "/>"),
            location: re(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var o = r.val, s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !aa(this.char()))
            return this.error(ie.INVALID_TAG, re(s, this.clonePosition()));
          var u = this.clonePosition(), l = this.parseTagName();
          return a !== l ? this.error(ie.UNMATCHED_CLOSING_TAG, re(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ve.tag,
              value: a,
              children: o,
              location: re(i, this.clonePosition())
            },
            err: null
          } : this.error(ie.INVALID_TAG, re(s, this.clonePosition())));
        } else
          return this.error(ie.UNCLOSED_TAG, re(i, this.clonePosition()));
      } else
        return this.error(ie.INVALID_TAG, re(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && bh(this.char()); )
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
      var u = re(i, this.clonePosition());
      return {
        val: { type: ve.literal, value: a, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ph(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return na.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), na(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(ie.EXPECT_ARGUMENT_CLOSING_BRACE, re(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(ie.EMPTY_ARGUMENT, re(i, this.clonePosition()));
      var a = this.parseIdentifierIfPossible().value;
      if (!a)
        return this.error(ie.MALFORMED_ARGUMENT, re(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(ie.EXPECT_ARGUMENT_CLOSING_BRACE, re(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ve.argument,
              // value does not include the opening and closing braces.
              value: a,
              location: re(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(ie.EXPECT_ARGUMENT_CLOSING_BRACE, re(i, this.clonePosition())) : this.parseArgumentOptions(t, n, a, i);
        default:
          return this.error(ie.MALFORMED_ARGUMENT, re(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = ia(this.message, n), a = n + i.length;
      this.bumpTo(a);
      var r = this.clonePosition(), o = re(t, r);
      return { value: i, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, i, a) {
      var r, o = this.clonePosition(), s = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (s) {
        case "":
          return this.error(ie.EXPECT_ARGUMENT_TYPE, re(o, u));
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
            var f = mh(d.val);
            if (f.length === 0)
              return this.error(ie.EXPECT_ARGUMENT_STYLE, re(this.clonePosition(), this.clonePosition()));
            var v = re(c, this.clonePosition());
            l = { style: f, styleLocation: v };
          }
          var g = this.tryParseArgumentClose(a);
          if (g.err)
            return g;
          var h = re(a, this.clonePosition());
          if (l && Gr(l == null ? void 0 : l.style, "::", 0)) {
            var b = gh(l.style.slice(2));
            if (s === "number") {
              var d = this.parseNumberSkeletonFromString(b, l.styleLocation);
              return d.err ? d : {
                val: { type: ve.number, value: i, location: h, style: d.val },
                err: null
              };
            } else {
              if (b.length === 0)
                return this.error(ie.EXPECT_DATE_TIME_SKELETON, h);
              var m = b;
              this.locale && (m = nh(b, this.locale));
              var f = {
                type: Wt.dateTime,
                pattern: m,
                location: l.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Yv(m) : {}
              }, y = s === "date" ? ve.date : ve.time;
              return {
                val: { type: y, value: i, location: h, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: s === "number" ? ve.number : s === "date" ? ve.date : ve.time,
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
            return this.error(ie.EXPECT_SELECT_ARGUMENT_OPTIONS, re(p, se({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), k = 0;
          if (s !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ie.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, re(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ie.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ie.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), k = d.val;
          }
          var S = this.tryParsePluralOrSelectOptions(t, s, n, w);
          if (S.err)
            return S;
          var g = this.tryParseArgumentClose(a);
          if (g.err)
            return g;
          var I = re(a, this.clonePosition());
          return s === "select" ? {
            val: {
              type: ve.select,
              value: i,
              options: jr(S.val),
              location: I
            },
            err: null
          } : {
            val: {
              type: ve.plural,
              value: i,
              options: jr(S.val),
              offset: k,
              pluralType: s === "plural" ? "cardinal" : "ordinal",
              location: I
            },
            err: null
          };
        }
        default:
          return this.error(ie.INVALID_ARGUMENT_TYPE, re(o, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(ie.EXPECT_ARGUMENT_CLOSING_BRACE, re(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var a = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(ie.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, re(a, this.clonePosition()));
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
        i = Kv(t);
      } catch {
        return this.error(ie.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Wt.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? th(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, a) {
      for (var r, o = !1, s = [], u = /* @__PURE__ */ new Set(), l = a.value, c = a.location; ; ) {
        if (l.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(ie.EXPECT_PLURAL_ARGUMENT_SELECTOR, ie.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = re(d, this.clonePosition()), l = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(l))
          return this.error(n === "select" ? ie.DUPLICATE_SELECT_ARGUMENT_SELECTOR : ie.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        l === "other" && (o = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? ie.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : ie.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, re(this.clonePosition(), this.clonePosition()));
        var g = this.parseMessage(t + 1, n, i);
        if (g.err)
          return g;
        var h = this.tryParseArgumentClose(v);
        if (h.err)
          return h;
        s.push([
          l,
          {
            value: g.val,
            location: re(v, this.clonePosition())
          }
        ]), u.add(l), this.bumpSpace(), r = this.parseIdentifierIfPossible(), l = r.value, c = r.location;
      }
      return s.length === 0 ? this.error(n === "select" ? ie.EXPECT_SELECT_ARGUMENT_SELECTOR : ie.EXPECT_PLURAL_ARGUMENT_SELECTOR, re(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(ie.MISSING_OTHER_CLAUSE, re(this.clonePosition(), this.clonePosition())) : { val: s, err: null };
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
      var u = re(a, this.clonePosition());
      return r ? (o *= i, vh(o) ? { val: o, err: null } : this.error(n, u)) : this.error(t, u);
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
      if (Gr(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && el(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function aa(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function ph(e) {
  return aa(e) || e === 47;
}
function bh(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function el(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function wh(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function ra(e) {
  e.forEach(function(t) {
    if (delete t.location, js(t) || zs(t))
      for (var n in t.options)
        delete t.options[n].location, ra(t.options[n].value);
    else $s(t) && qs(t.style) || (Us(t) || Gs(t)) && ea(t.style) ? delete t.style.location : Ws(t) && ra(t.children);
  });
}
function Sh(e, t) {
  t === void 0 && (t = {}), t = se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new yh(e, t).parse();
  if (n.err) {
    var i = SyntaxError(ie[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || ra(n.val), n.val;
}
var qt;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(qt || (qt = {}));
var si = (
  /** @class */
  function(e) {
    oi(t, e);
    function t(n, i, a) {
      var r = e.call(this, n) || this;
      return r.code = i, r.originalMessage = a, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Wr = (
  /** @class */
  function(e) {
    oi(t, e);
    function t(n, i, a, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(a).join('", "'), '"'), qt.INVALID_VALUE, r) || this;
    }
    return t;
  }(si)
), _h = (
  /** @class */
  function(e) {
    oi(t, e);
    function t(n, i, a) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), qt.INVALID_VALUE, a) || this;
    }
    return t;
  }(si)
), Ch = (
  /** @class */
  function(e) {
    oi(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), qt.MISSING_VALUE, i) || this;
    }
    return t;
  }(si)
), Ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(Ie || (Ie = {}));
function Eh(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== Ie.literal || n.type !== Ie.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function xh(e) {
  return typeof e == "function";
}
function Bn(e, t, n, i, a, r, o) {
  if (e.length === 1 && Hr(e[0]))
    return [
      {
        type: Ie.literal,
        value: e[0].value
      }
    ];
  for (var s = [], u = 0, l = e; u < l.length; u++) {
    var c = l[u];
    if (Hr(c)) {
      s.push({
        type: Ie.literal,
        value: c.value
      });
      continue;
    }
    if (qv(c)) {
      typeof r == "number" && s.push({
        type: Ie.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(a && d in a))
      throw new Ch(d, o);
    var f = a[d];
    if (Wv(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), s.push({
        type: typeof f == "string" ? Ie.literal : Ie.object,
        value: f
      });
      continue;
    }
    if (Us(c)) {
      var v = typeof c.style == "string" ? i.date[c.style] : ea(c.style) ? c.style.parsedOptions : void 0;
      s.push({
        type: Ie.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Gs(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : ea(c.style) ? c.style.parsedOptions : i.time.medium;
      s.push({
        type: Ie.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if ($s(c)) {
      var v = typeof c.style == "string" ? i.number[c.style] : qs(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), s.push({
        type: Ie.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (Ws(c)) {
      var g = c.children, h = c.value, b = a[h];
      if (!xh(b))
        throw new _h(h, "function", o);
      var m = Bn(g, t, n, i, a, r), y = b(m.map(function(k) {
        return k.value;
      }));
      Array.isArray(y) || (y = [y]), s.push.apply(s, y.map(function(k) {
        return {
          type: typeof k == "string" ? Ie.literal : Ie.object,
          value: k
        };
      }));
    }
    if (js(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Wr(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Bn(p.value, t, n, i, a));
      continue;
    }
    if (zs(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new si(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, qt.MISSING_INTL_API, o);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Wr(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Bn(p.value, t, n, i, a, f - (c.offset || 0)));
      continue;
    }
  }
  return Eh(s);
}
function kh(e, t) {
  return t ? se(se(se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = se(se({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function Ph(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = kh(e[i], t[i]), n;
  }, se({}, e)) : e;
}
function ki(e) {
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
function Ah(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: Ci(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, _i([void 0], n, !1)))();
    }, {
      cache: ki(e.number),
      strategy: Ei.variadic
    }),
    getDateTimeFormat: Ci(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, _i([void 0], n, !1)))();
    }, {
      cache: ki(e.dateTime),
      strategy: Ei.variadic
    }),
    getPluralRules: Ci(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, _i([void 0], n, !1)))();
    }, {
      cache: ki(e.pluralRules),
      strategy: Ei.variadic
    })
  };
}
var Th = (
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
          return !d.length || f.type !== Ie.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return Bn(r.ast, r.locales, r.formatters, r.formats, u, void 0, r.message);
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
        var s = Hv(o, ["formatters"]);
        this.ast = e.__parse(t, se(se({}, s), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = Ph(e.formats, i), this.formatters = a && a.formatters || Ah(this.formatterCache);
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
    }, e.__parse = Sh, e.formats = {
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
), Oh = Th;
const Ih = () => {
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
    return new Oh(a, u, void 0, {
      ignoreTag: s
    }).format(o);
  } });
}, Bh = () => (e, t) => (t.setFinalFormatter(Ih()), e), Lh = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, Nh = "Set your own", Rh = {
  rules: Lh,
  set_your_own: Nh
}, Dh = ["en"], Vh = [...Dh, "en-US"], Mh = {
  en: Rh
}, tl = Rv().use(Dv()).use(mv()).use(Bh()), Hh = window.location.hostname.startsWith("deploy-preview");
Hh && tl.use(Nv({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const qe = tl.init({
  availableLanguages: [...Vh],
  language: "en",
  staticData: Mh
}), Fh = (e) => e == null ? !0 : Number(e) >= 0 && new Sn(Number(e)).modulo(0.01).toNumber() === 0, $h = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : qe.t("rules.positive_integer"), Uh = (e = 240) => (t) => (t || "").length <= e || qe.t("rules.max_length", { limit: e }), Gh = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || qe.t("rules.min_length", { limit: e }), jh = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || qe.t("rules.max_value", { limit: e }), zh = (e = 0, t) => (n) => Number(n) >= e || t || qe.t("rules.min_value", { limit: e }), Wh = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || qe.t("rules.url");
  }
  return !e || qe.t("rules.required");
}, qh = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Xh = (e) => !!e || qe.t("rules.required"), Yh = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || qe.t("rules.email"), Zh = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Kh = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || qe.t("form_hint_password_complexity"), Jh = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, a) => i === t && a !== n);
}, Qh = (e) => (t) => (t == null ? void 0 : t.length) >= e || qe.t("rules.array_min_length", { limit: e }), nl = ke({
  data() {
    return {
      rules: {
        arrayMinLength: Qh,
        domain: qh,
        email: Yh,
        emailName: Zh,
        maxlength: Uh,
        maxTwoDecimal: Fh,
        maxValue: jh,
        minlength: Gh,
        minValue: zh,
        password: Kh,
        positiveInteger: $h,
        required: Xh,
        unique: Jh,
        url: Wh
      }
    };
  }
}), eg = ke({
  name: "GsInput",
  mixins: [nl],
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
function tg(e, t, n, i, a, r) {
  return W(), Le(Fi, q({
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
  }), Kr({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: pe(() => [
        Ke(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const il = /* @__PURE__ */ Ye(eg, [["render", tg], ["__scopeId", "data-v-7750213e"]]);
class Ct {
  constructor(t, n) {
    this.order = t, this.separator = n;
  }
  get format() {
    return this.order.split("").map((t) => `${t}${t}`).join(this.separator).replace("yy", "yyyy");
  }
  static canBeParsed(t) {
    if (typeof t != "string") return !1;
    const n = t.toLowerCase();
    return ["y", "m", "d"].every((i) => n.includes(i)) && ["/", "-", "."].some((i) => t.includes(i));
  }
  static parse(t) {
    if (!Ct.canBeParsed(t))
      throw new Error(`[${t}] cannot be parsed into date format specification`);
    const n = t.toLowerCase().split("").filter((a, r, o) => "dmy".includes(a) && o.indexOf(a) === r).join(""), i = ["/", "-", "."].find((a) => t.includes(a));
    return new Ct(n, i);
  }
}
const ng = D({
  inputFormat: {
    type: String,
    validator: (e) => !e || Ct.canBeParsed(e)
  }
}, "date-format");
function ig(e, t) {
  const n = Mt();
  function i() {
    const u = t.value ?? "en-US", l = Intl.DateTimeFormat(u, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(n.toJsDate(n.parseISO("1999-12-07"))).replace(/(07)|(٠٧)|(٢٩)|(۱۶)|(০৭)/, "dd").replace(/(12)|(١٢)|(٠٨)|(۰۹)|(১২)/, "mm").replace(/(1999)|(2542)|(١٩٩٩)|(١٤٢٠)|(۱۳۷۸)|(১৯৯৯)/, "yyyy").replace(/[^ymd\-/.]/g, "").replace(/\.$/, "");
    return Ct.canBeParsed(l) ? l : (Nt(`Date format inferred from locale [${u}] is invalid: [${l}]`), "mm/dd/yyyy");
  }
  const a = R(() => Ct.canBeParsed(e.inputFormat) ? Ct.parse(e.inputFormat) : Ct.parse(i()));
  function r(u) {
    function l(y) {
      const p = y.trim().split(a.value.separator);
      return {
        y: Number(p[a.value.order.indexOf("y")]),
        m: Number(p[a.value.order.indexOf("m")]),
        d: Number(p[a.value.order.indexOf("d")])
      };
    }
    function c(y) {
      const {
        y: p,
        m: w,
        d: k
      } = y;
      return !p || !w || !k || w < 1 || w > 12 || k < 1 || k > 31 ? null : {
        year: d(p),
        month: w,
        day: k
      };
    }
    function d(y) {
      const p = n.getYear(n.date());
      if (y > 100 || p % 100 >= 50)
        return y;
      const w = ~~(p / 100) * 100;
      return y < 50 ? w + y : w - 100 + y;
    }
    const f = l(u), v = c(f);
    if (!v) return null;
    const {
      year: g,
      month: h,
      day: b
    } = v, m = (y) => String(y).padStart(2, "0");
    return n.parseISO(`${g}-${m(h)}-${m(b)}`);
  }
  function o(u) {
    return !!r(u);
  }
  function s(u) {
    const l = n.toISO(u).split("-");
    return a.value.order.split("").map((c) => l["ymd".indexOf(c)]).join(a.value.separator);
  }
  return {
    isValid: o,
    parseDate: r,
    formatDate: s,
    parserFormat: R(() => a.value.format)
  };
}
const ag = D({
  displayFormat: [Function, String],
  location: {
    type: String,
    default: "bottom start"
  },
  menu: Boolean,
  updateOn: {
    type: Array,
    default: () => ["blur", "enter"]
  },
  ...ng(),
  ...nc({
    mobile: null
  }),
  ..._a(),
  ...us({
    hideActions: !0
  }),
  ...rs({
    prependIcon: "$calendar"
  }),
  ...We(hs({
    hideHeader: !0,
    showAdjacentMonths: !0
  }), ["active", "location", "rounded"])
}, "VDateInput"), rg = Z()({
  name: "VDateInput",
  props: ag(),
  emits: {
    save: (e) => !0,
    cancel: () => !0,
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    "update:menu": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: i
    } = t;
    const {
      t: a,
      current: r
    } = Yt(), o = Mt(), {
      isValid: s,
      parseDate: u,
      formatDate: l,
      parserFormat: c
    } = ig(e, r), {
      mobile: d
    } = Uo(e), f = () => e.multiple ? [] : null, v = we(e, "modelValue", f(), (_) => Array.isArray(_) ? _.map((L) => o.toJsDate(L)) : _ && o.toJsDate(_), (_) => Array.isArray(_) ? _.map((L) => o.date(L)) : _ && o.date(_)), g = we(e, "menu"), h = le(!1), b = le(e.focused), m = G(), y = G(["save"]);
    function p(_) {
      return typeof e.displayFormat == "function" ? e.displayFormat(_) : e.displayFormat ? o.format(_, e.displayFormat ?? "keyboardDate") : l(_);
    }
    const w = E(() => {
      const _ = Fe(v.value);
      if (!_.length) return null;
      if (e.multiple === !0)
        return a("$vuetify.datePicker.itemsSelected", _.length);
      if (e.multiple === "range") {
        const L = _[0], M = _[_.length - 1];
        return !o.isValid(L) || !o.isValid(M) ? "" : `${p(o.date(L))} - ${p(o.date(M))}`;
      }
      return o.isValid(v.value) ? p(o.date(v.value)) : "";
    }), k = E(() => {
      if (d.value)
        return h.value ? "text" : "none";
    }), S = E(() => !e.disabled && !e.readonly), I = E(() => e.updateOn.length ? !(d.value && h.value) && e.readonly : !0);
    ae(g, (_) => {
      _ || (h.value = !1, y.value = ["save"]);
    });
    function O(_) {
      _.key === "Enter" && ((!g.value || !b.value) && (g.value = !0), e.updateOn.includes("enter") && x(_.target));
    }
    function N(_) {
      _.preventDefault(), _.stopPropagation(), g.value && d.value ? h.value = !0 : g.value = !0;
    }
    function F() {
      n("cancel"), g.value = !1, h.value = !1;
    }
    function V(_) {
      n("save", _), g.value = !1;
    }
    function C(_) {
      _ == null && (v.value = f());
    }
    function A(_) {
      e.updateOn.includes("blur") && x(_.target), d.value && h.value && !b.value && (g.value = !1, h.value = !1);
    }
    function x(_) {
      let {
        value: L
      } = _;
      if (!L.trim())
        v.value = f();
      else if (!e.multiple)
        s(L) && (v.value = u(L));
      else {
        const M = L.trim().split(/\D+-\D+|[^\d\-/.]+/);
        if (M.every(s))
          if (e.multiple === "range") {
            const [z, J] = M.map(u).toSorted((j, X) => o.isAfter(j, X) ? 1 : -1);
            v.value = ls(o, z, J);
          } else
            v.value = M.map(u);
      }
    }
    return ne(() => {
      const _ = gr.filterProps(e), L = $i.filterProps(We(e, ["active", "location", "rounded"])), M = Fi.filterProps(We(e, ["placeholder"]));
      return T(Fi, q({
        ref: m
      }, M, {
        class: e.class,
        style: e.style,
        modelValue: w.value,
        inputmode: k.value,
        placeholder: e.placeholder ?? c.value,
        readonly: I.value,
        onKeydown: S.value ? O : void 0,
        focused: g.value || b.value,
        onBlur: A,
        validationValue: v.value,
        "onClick:control": S.value ? N : void 0,
        "onClick:prepend": S.value ? N : void 0,
        "onUpdate:modelValue": C,
        "onUpdate:focused": (z) => b.value = z
      }), {
        ...i,
        default: () => {
          var z;
          return P(me, null, [T(Pa, {
            modelValue: g.value,
            "onUpdate:modelValue": (J) => g.value = J,
            activator: "parent",
            "min-width": "0",
            eager: b.value,
            location: e.location,
            closeOnContentClick: !1,
            openOnClick: !1
          }, {
            default: () => [T(gr, q(_, {
              modelValue: v.value,
              "onUpdate:modelValue": (J) => v.value = J,
              disabled: y.value,
              onSave: V,
              onCancel: F
            }), {
              default: (J) => {
                let {
                  actions: j,
                  model: X,
                  save: Ae,
                  cancel: ce,
                  isPristine: K
                } = J;
                function de(fe) {
                  e.hideActions ? (v.value = fe, e.multiple || (g.value = !1)) : X.value = fe, n("save", fe), y.value = [];
                }
                return T($i, q(L, {
                  modelValue: e.hideActions ? v.value : X.value,
                  "onUpdate:modelValue": (fe) => de(fe),
                  onMousedown: (fe) => fe.preventDefault()
                }), {
                  actions: e.hideActions ? void 0 : () => {
                    var fe;
                    return ((fe = i.actions) == null ? void 0 : fe.call(i, {
                      save: Ae,
                      cancel: ce,
                      isPristine: K
                    })) ?? j();
                  }
                });
              }
            })]
          }), (z = i.default) == null ? void 0 : z.call(i)]);
        }
      });
    }), ei({}, m);
  }
}), og = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "GsDateInput",
  props: {
    modelValue: { default: null },
    range: { type: Boolean, default: !1 },
    hideDetails: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t, i = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), a = (r) => i.format(new Date(r));
    return (r, o) => (W(), Le(xe(rg), q(r.$attrs, {
      "model-value": r.modelValue,
      multiple: r.range ? "range" : !1,
      "display-format": a,
      "hide-details": r.hideDetails,
      class: "gs-date-input",
      color: "green",
      "prepend-icon": "",
      "prepend-inner-icon": r.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
      variant: "outlined",
      "onUpdate:modelValue": o[0] || (o[0] = (s) => n("update:modelValue", s))
    }), null, 16, ["model-value", "multiple", "hide-details", "prepend-inner-icon"]));
  }
}), sg = { class: "gs-action-button__label" }, lg = { class: "gs-action-button__item-content" }, ug = { class: "gs-action-button__item-text" }, cg = { class: "gs-action-button__item-title" }, dg = { class: "gs-action-button__item-description" }, fg = /* @__PURE__ */ ke({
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
    const n = e, i = t, a = (o = Xr()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function r(s, u) {
      s.to && a && a.push(s.to), i("select", s, u);
    }
    return (s, u) => (W(), Le(xe(Pa), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: pe(({ props: l }) => [
        T(xe(Je), q(l, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: pe(() => [
            T(xe(Ne), { size: "20" }, {
              default: pe(() => u[0] || (u[0] = [
                It("mdi-plus")
              ])),
              _: 1
            })
          ]),
          append: pe(() => [
            T(xe(Ne), { size: "20" }, {
              default: pe(() => u[1] || (u[1] = [
                It("mdi-chevron-down")
              ])),
              _: 1
            })
          ]),
          default: pe(() => [
            P("span", sg, be(n.label), 1)
          ]),
          _: 2
        }, 1040, ["class", "style", "disabled"])
      ]),
      default: pe(() => [
        T(xe(Ac), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: pe(() => [
            (W(!0), oe(me, null, Bt(n.items, (l, c) => (W(), Le(xe(Di), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(l, c)
            }, {
              default: pe(() => [
                P("div", lg, [
                  T(xe(Ne), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: pe(() => [
                      It(be(l.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  P("div", ug, [
                    P("span", cg, be(l.title), 1),
                    P("span", dg, be(l.text), 1)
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
}), vg = /* @__PURE__ */ Ye(fg, [["__scopeId", "data-v-b5e0b226"]]), hg = ["aria-disabled", "aria-label"], gg = /* @__PURE__ */ ke({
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
    const n = e, i = t, a = E(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), r = (o) => {
      n.disabled || i("click", o);
    };
    return (o, s) => (W(), oe("div", {
      "aria-disabled": o.disabled,
      "aria-label": o.ariaLabel,
      class: $(a.value),
      style: te({
        padding: o.padding,
        width: o.width,
        height: o.height
      }),
      role: "button",
      onClick: r
    }, [
      Ke(o.$slots, "default", {}, void 0, !0)
    ], 14, hg));
  }
}), oa = /* @__PURE__ */ Ye(gg, [["__scopeId", "data-v-cc98c1b9"]]), mg = { class: "gs-tooltip" }, yg = { class: "gs-tooltip__popup" }, pg = /* @__PURE__ */ ke({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = E(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = E(() => t.placement || "top");
    return (a, r) => (W(), oe("div", mg, [
      T(pd, {
        class: $([n.value]),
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
        activator: pe(({ props: o }) => [
          a.$slots.activator ? Ke(a.$slots, "activator", {
            key: 0,
            props: o
          }, void 0, !0) : (W(), oe("div", q({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            T(Ne, {
              icon: "mdi-information-outline",
              size: a.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: pe(() => [
          P("div", yg, be(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), al = /* @__PURE__ */ Ye(pg, [["__scopeId", "data-v-f2322950"]]), bg = { class: "gs-preset-input" }, wg = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Sg = { class: "gs-preset-input__card-content" }, _g = { class: "gs-preset-input__card-label" }, Cg = { class: "gs-preset-input__card-value" }, Eg = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, xg = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, kg = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Pg = /* @__PURE__ */ ke({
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
    const { t: n } = Vv(), i = e, a = E(() => i.presets.findIndex((c) => c.value === i.modelValue)), r = G(!1);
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
    return (c, d) => (W(), oe("div", bg, [
      P("div", wg, [
        (W(!0), oe(me, null, Bt(i.presets, (f, v) => (W(), Le(oa, {
          key: f.value,
          "aria-label": f.label,
          selected: a.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (g) => u(v)
        }, {
          default: pe(() => [
            P("div", Sg, [
              P("div", _g, [
                It(be(f.label) + " ", 1),
                f.info ? (W(), Le(al, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Be("", !0)
              ]),
              P("div", Cg, be(i.prefix || "") + be(f.value) + be(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        T(oa, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: l
        }, {
          default: pe(() => [
            P("div", Eg, [
              P("div", xg, be(xe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (W(), oe("div", kg, [
        T(il, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": s
        }, Kr({ _: 2 }, [
          c.prependInner ? {
            name: "prepend-inner",
            fn: pe(() => [
              P("strong", null, be(c.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Be("", !0)
    ]));
  }
}), Ag = /* @__PURE__ */ Ye(Pg, [["__scopeId", "data-v-4fa71879"]]), Tg = {
  key: 0,
  class: "simple-table__loading"
}, Og = { class: "simple-table__header" }, Ig = ["aria-hidden"], Bg = {
  key: 2,
  class: "simple-table__empty"
}, Lg = /* @__PURE__ */ ke({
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
    const n = e, i = t, a = E(() => ({
      "--simple-table-min-height": n.minHeight
    })), r = (o) => {
      n.rowsClickable && i("row-click", o);
    };
    return (o, s) => (W(), oe("div", {
      class: $(["simple-table", { "simple-table--clickable": o.rowsClickable }]),
      style: te(a.value)
    }, [
      o.loading ? (W(), oe("div", Tg, [
        (W(!0), oe(me, null, Bt(o.skeletonRowCount, (u) => (W(), Le(md, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : o.items.length ? (W(), oe(me, { key: 1 }, [
        P("div", Og, [
          (W(!0), oe(me, null, Bt(o.columns, (u) => (W(), oe("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, be(u.label), 9, Ig))), 128))
        ]),
        (W(!0), oe(me, null, Bt(o.items, (u) => (W(), Le(Yn(o.rowsClickable ? "button" : "div"), q({
          key: u.key,
          class: "simple-table__row",
          ref_for: !0
        }, o.rowsClickable ? { type: "button" } : {}, {
          onClick: (l) => r(u)
        }), {
          default: pe(() => [
            Ke(o.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (W(), oe("div", Bg, [
        Ke(o.$slots, "empty")
      ]))
    ], 6));
  }
}), Ng = {
  key: 1,
  class: "gs-layout-card__description"
}, Rg = {
  key: 0,
  class: "gs-layout-card__actions"
}, Dg = {
  key: 1,
  class: "gs-layout-card__body"
}, Vg = {
  key: 2,
  class: "gs-layout-card__footer"
}, Mg = /* @__PURE__ */ ke({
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
    const t = e, n = dl(), i = fl(), a = E(() => [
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
    ]), r = E(() => {
      const o = { ...n };
      return delete o.class, o;
    });
    return (o, s) => (W(), oe("section", q({ class: a.value }, r.value), [
      o.title || o.description || o.$slots.header || o.$slots.actions ? (W(), oe("header", {
        key: 0,
        class: $([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        Ke(o.$slots, "header", {}, () => [
          P("div", {
            class: $([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": o.description }
            ])
          }, [
            o.title ? (W(), Le(Yn(o.titleTag), {
              key: 0,
              class: $(["gs-layout-card__title", `gs-layout-card__title--${o.titleSize}`])
            }, {
              default: pe(() => [
                It(be(o.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Be("", !0),
            o.description ? (W(), oe("p", Ng, be(o.description), 1)) : Be("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (W(), oe("div", Rg, [
          Ke(o.$slots, "actions", {}, void 0, !0)
        ])) : Be("", !0)
      ], 2)) : Be("", !0),
      o.$slots.default ? (W(), oe("div", Dg, [
        Ke(o.$slots, "default", {}, void 0, !0)
      ])) : Be("", !0),
      o.$slots.footer ? (W(), oe("div", Vg, [
        Ke(o.$slots, "footer", {}, void 0, !0)
      ])) : Be("", !0)
    ], 16));
  }
}), Hg = /* @__PURE__ */ Ye(Mg, [["__scopeId", "data-v-184a34e0"]]), Fg = {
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
}, $g = vl({
  icons: {
    defaultSet: "mdi",
    aliases: Su,
    sets: {
      mdi: _u
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Fg
    }
  }
});
function Ug(e) {
  e.use(Mv, { tolgee: qe }).use($g);
}
const Gg = {
  GsButton: Td,
  GsAlertBar: kd,
  GsFilter: Ld,
  GsTabs: Md,
  GsTag: $d,
  GsDivider: Gd,
  GsInput: il,
  GsDateInput: og,
  RulesMixin: nl,
  GsActionButton: vg,
  GsActionCard: oa,
  GsTooltip: al,
  GsPresetInput: Ag,
  GsSimpleTable: Lg,
  GsLayoutCard: Hg
}, qg = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Ug(e);
    for (const [t, n] of Object.entries(Gg))
      e.component(t, n);
  }
};
export {
  vg as GsActionButton,
  oa as GsActionCard,
  kd as GsAlertBar,
  Td as GsButton,
  og as GsDateInput,
  Gd as GsDivider,
  Ld as GsFilter,
  il as GsInput,
  Hg as GsLayoutCard,
  Ag as GsPresetInput,
  Lg as GsSimpleTable,
  Md as GsTabs,
  $d as GsTag,
  al as GsTooltip,
  nl as RulesMixin,
  qg as default
};
