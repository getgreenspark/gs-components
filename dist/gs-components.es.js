import { reactive as Jt, watchEffect as an, toRef as R, shallowRef as he, capitalize as uo, Fragment as we, warn as Yn, getCurrentInstance as co, inject as _e, computed as E, provide as Je, ref as W, unref as pe, defineComponent as ke, h as pn, camelize as fo, onBeforeUnmount as Qe, watch as re, readonly as ma, onScopeDispose as at, effectScope as ba, toRaw as Ee, TransitionGroup as pa, Transition as Ut, createVNode as k, mergeProps as ie, toRefs as ml, createElementVNode as C, normalizeStyle as q, normalizeClass as F, toValue as yt, isRef as Ni, onBeforeMount as rn, nextTick as Xe, withDirectives as ze, vShow as on, onMounted as Bt, useId as sn, onUpdated as bl, Text as pl, resolveDynamicComponent as Kn, toDisplayString as fe, Teleport as yl, onDeactivated as wl, cloneVNode as Sl, normalizeProps as _l, guardReactiveProps as Cl, onUnmounted as ya, createElementBlock as ne, openBlock as G, createCommentVNode as Ie, createBlock as Ge, withCtx as me, createTextVNode as Ht, renderSlot as tt, withModifiers as Xa, createSlots as wa, renderList as Mt, useAttrs as El, useSlots as kl } from "vue";
import { createVuetify as xl } from "vuetify";
function H(e, t) {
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
const se = H({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Le = typeof window < "u", Sa = Le && "IntersectionObserver" in window, Za = Le && "EyeDropper" in window;
function Ya(e, t, n) {
  Pl(e, t), t.set(e, n);
}
function Pl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ka(e, t, n) {
  return e.set(vo(e, t), n), n;
}
function ht(e, t) {
  return e.get(vo(e, t));
}
function vo(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ho(e, t, n) {
  const i = t.length - 1;
  if (i < 0) return e === void 0 ? n : e;
  for (let a = 0; a < i; a++) {
    if (e == null)
      return n;
    e = e[t[a]];
  }
  return e == null || e[t[i]] === void 0 ? n : e[t[i]];
}
function yn(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((i) => yn(e[i], t[i]));
}
function Al(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), ho(e, t.split("."), n));
}
function un(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const a = t(e, n);
    return typeof a > "u" ? n : a;
  }
  if (typeof t == "string") return Al(e, t, n);
  if (Array.isArray(t)) return ho(e, t, n);
  if (typeof t != "function") return n;
  const i = t(e, n);
  return typeof i > "u" ? n : i;
}
function Tl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, i) => t + i);
}
function X(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function Ri(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Ja(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Bl(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const Qa = Object.freeze({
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
}), Il = Object.freeze({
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
function Vt(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function go(e, t) {
  const n = {};
  for (const i of t)
    Object.prototype.hasOwnProperty.call(e, i) && (n[i] = e[i]);
  return n;
}
function er(e, t, n) {
  const i = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((o) => o instanceof RegExp ? o.test(r) : o === r) ? i[r] = e[r] : a[r] = e[r];
  return [i, a];
}
function Jn(e, t) {
  const n = {
    ...e
  };
  return t.forEach((i) => delete n[i]), n;
}
const mo = /^on[^a-z]/, bo = (e) => mo.test(e), Ll = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Ol(e) {
  const [t, n] = er(e, [mo]), i = Jn(t, Ll), [a, r] = er(n, ["class", "style", "id", /^data-/]);
  return Object.assign(a, t), Object.assign(r, i), [a, r];
}
function Pt(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function qe(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function tr(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function nr(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function Nl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const n = [];
  let i = 0;
  for (; i < e.length; )
    n.push(e.substr(i, t)), i += t;
  return n;
}
function Zt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const i = {};
  for (const a in e)
    i[a] = e[a];
  for (const a in t) {
    const r = e[a], o = t[a];
    if (Ja(r) && Ja(o)) {
      i[a] = Zt(r, o, n);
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
function po(e) {
  return e.map((t) => t.type === we ? po(t.children) : t).flat();
}
function Ft() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Ft.cache.has(e)) return Ft.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Ft.cache.set(e, t), t;
}
Ft.cache = /* @__PURE__ */ new Map();
function dn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => dn(e, n)).flat(1);
  if (t.suspense)
    return dn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => dn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return dn(e, t.component.subTree).flat(1);
  }
  return [];
}
var Wt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap();
class Rl {
  constructor(t) {
    Ya(this, Wt, []), Ya(this, Rt, 0), this.size = t;
  }
  get isFull() {
    return ht(Wt, this).length === this.size;
  }
  push(t) {
    ht(Wt, this)[ht(Rt, this)] = t, Ka(Rt, this, (ht(Rt, this) + 1) % this.size);
  }
  values() {
    return ht(Wt, this).slice(ht(Rt, this)).concat(ht(Wt, this).slice(0, ht(Rt, this)));
  }
  clear() {
    ht(Wt, this).length = 0, Ka(Rt, this, 0);
  }
}
function Vl(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function _a(e) {
  const t = Jt({});
  an(() => {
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
function Rn(e, t) {
  return e.includes(t);
}
function yo(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ze = () => [Function, Array];
function ir(e, t) {
  return t = "on" + uo(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function wo(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  if (Array.isArray(e))
    for (const a of e)
      a(...n);
  else typeof e == "function" && e(...n);
}
function Vi(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((i) => `${i}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function So(e, t, n) {
  let i, a = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    a += r, i = e[a];
  while ((!i || i.offsetParent == null || !((n == null ? void 0 : n(i)) ?? !0)) && a < e.length && a >= 0);
  return i;
}
function vn(e, t) {
  var i, a, r, o;
  const n = Vi(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((i = n[0]) == null || i.focus());
  else if (t === "first")
    (a = n[0]) == null || a.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (o = n[t]) == null || o.focus();
  else {
    const s = So(n, t);
    s ? s.focus() : vn(e, t === "next" ? "first" : "last");
  }
}
function Hl(e, t) {
  if (!(Le && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function Ml(e, t) {
  if (!Le || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Fl(e, t) {
  const n = e.clientX, i = e.clientY, a = t.getBoundingClientRect(), r = a.left, o = a.top, s = a.right, l = a.bottom;
  return n >= r && n <= s && i >= o && i <= l;
}
function Hi() {
  const e = he(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Bl(e.value)
  }), t;
}
function Dl(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
const _o = ["top", "bottom"], $l = ["start", "end", "left", "right"];
function Mi(e, t) {
  let [n, i] = e.split(" ");
  return i || (i = Rn(_o, n) ? "start" : Rn($l, n) ? "top" : "center"), {
    side: ar(n, t),
    align: ar(i, t)
  };
}
function ar(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function mi(e) {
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
function bi(e) {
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
function rr(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function or(e) {
  return Rn(_o, e.side) ? "y" : "x";
}
class lt {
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
function sr(e, t) {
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
function Co(e) {
  return Array.isArray(e) ? new lt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function Ul(e) {
  if (e === document.documentElement)
    return visualViewport ? new lt({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new lt({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new lt({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function Ca(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), i = n.transform;
  if (i) {
    let a, r, o, s, l;
    if (i.startsWith("matrix3d("))
      a = i.slice(9, -1).split(/, /), r = Number(a[0]), o = Number(a[5]), s = Number(a[12]), l = Number(a[13]);
    else if (i.startsWith("matrix("))
      a = i.slice(7, -1).split(/, /), r = Number(a[0]), o = Number(a[3]), s = Number(a[4]), l = Number(a[5]);
    else
      return new lt(t);
    const u = n.transformOrigin, c = t.x - s - (1 - r) * parseFloat(u), d = t.y - l - (1 - o) * parseFloat(u.slice(u.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, h = o ? t.height / o : e.offsetHeight + 1;
    return new lt({
      x: c,
      y: d,
      width: f,
      height: h
    });
  } else
    return new lt(t);
}
function Yt(e, t, n) {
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
const An = /* @__PURE__ */ new WeakMap();
function Gl(e, t) {
  Object.keys(t).forEach((n) => {
    if (bo(n)) {
      const i = yo(n), a = An.get(e);
      if (t[n] == null)
        a == null || a.forEach((r) => {
          const [o, s] = r;
          o === i && (e.removeEventListener(i, s), a.delete(r));
        });
      else if (!a || ![...a].some((r) => r[0] === i && r[1] === t[n])) {
        e.addEventListener(i, t[n]);
        const r = a || /* @__PURE__ */ new Set();
        r.add([i, t[n]]), An.has(e) || An.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function jl(e, t) {
  Object.keys(t).forEach((n) => {
    if (bo(n)) {
      const i = yo(n), a = An.get(e);
      a == null || a.forEach((r) => {
        const [o, s] = r;
        o === i && (e.removeEventListener(i, s), a.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const qt = 2.4, lr = 0.2126729, ur = 0.7151522, cr = 0.072175, zl = 0.55, Wl = 0.58, ql = 0.57, Xl = 0.62, Cn = 0.03, dr = 1.45, Zl = 5e-4, Yl = 1.25, Kl = 1.25, Jl = 0.078, fr = 12.82051282051282, En = 0.06, Ql = 1e-3;
function vr(e, t) {
  const n = (e.r / 255) ** qt, i = (e.g / 255) ** qt, a = (e.b / 255) ** qt, r = (t.r / 255) ** qt, o = (t.g / 255) ** qt, s = (t.b / 255) ** qt;
  let l = n * lr + i * ur + a * cr, u = r * lr + o * ur + s * cr;
  if (l <= Cn && (l += (Cn - l) ** dr), u <= Cn && (u += (Cn - u) ** dr), Math.abs(u - l) < Zl) return 0;
  let c;
  if (u > l) {
    const d = (u ** zl - l ** Wl) * Yl;
    c = d < Ql ? 0 : d < Jl ? d - d * fr * En : d - En;
  } else {
    const d = (u ** Xl - l ** ql) * Kl;
    c = d > -1e-3 ? 0 : d > -0.078 ? d - d * fr * En : d + En;
  }
  return c * 100;
}
function Dt(e) {
  Yn(`Vuetify: ${e}`);
}
function Eo(e) {
  Yn(`Vuetify error: ${e}`);
}
function eu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, Yn(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const tu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], nu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function iu(e) {
  let {
    r: t,
    g: n,
    b: i
  } = e;
  const a = [0, 0, 0], r = nu, o = tu;
  t = r(t / 255), n = r(n / 255), i = r(i / 255);
  for (let s = 0; s < 3; ++s)
    a[s] = o[s][0] * t + o[s][1] * n + o[s][2] * i;
  return a;
}
function Fi(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function au(e) {
  return Fi(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const hr = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, ru = {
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
  hsl: (e, t, n, i) => gr({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsla: (e, t, n, i) => gr({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsv: (e, t, n, i) => ut({
    h: e,
    s: t,
    v: n,
    a: i
  }),
  hsva: (e, t, n, i) => ut({
    h: e,
    s: t,
    v: n,
    a: i
  })
};
function bt(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && Dt(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && hr.test(e)) {
    const {
      groups: t
    } = e.match(hr), {
      fn: n,
      values: i
    } = t, a = i.split(/,\s*|\s*\/\s*|\s+/).map((r, o) => r.endsWith("%") || // unitless slv are %
    o > 0 && o < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return ru[n](...a);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((i) => i + i).join("") : [6, 8].includes(t.length) || Dt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Dt(`'${e}' is not a valid hex(a) color`), Po(t);
  } else if (typeof e == "object") {
    if (Vt(e, ["r", "g", "b"]))
      return e;
    if (Vt(e, ["h", "s", "l"]))
      return ut(Ea(e));
    if (Vt(e, ["h", "s", "v"]))
      return ut(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function ut(e) {
  const {
    h: t,
    s: n,
    v: i,
    a
  } = e, r = (s) => {
    const l = (s + t / 60) % 6;
    return i - i * n * Math.max(Math.min(l, 4 - l, 1), 0);
  }, o = [r(5), r(3), r(1)].map((s) => Math.round(s * 255));
  return {
    r: o[0],
    g: o[1],
    b: o[2],
    a
  };
}
function gr(e) {
  return ut(Ea(e));
}
function wn(e) {
  if (!e) return {
    h: 0,
    s: 1,
    v: 1,
    a: 1
  };
  const t = e.r / 255, n = e.g / 255, i = e.b / 255, a = Math.max(t, n, i), r = Math.min(t, n, i);
  let o = 0;
  a !== r && (a === t ? o = 60 * (0 + (n - i) / (a - r)) : a === n ? o = 60 * (2 + (i - t) / (a - r)) : a === i && (o = 60 * (4 + (t - n) / (a - r)))), o < 0 && (o = o + 360);
  const s = a === 0 ? 0 : (a - r) / a, l = [o, s, a];
  return {
    h: l[0],
    s: l[1],
    v: l[2],
    a: e.a
  };
}
function Di(e) {
  const {
    h: t,
    s: n,
    v: i,
    a
  } = e, r = i - i * n / 2, o = r === 1 || r === 0 ? 0 : (i - r) / Math.min(r, 1 - r);
  return {
    h: t,
    s: o,
    l: r,
    a
  };
}
function Ea(e) {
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
function ko(e) {
  let {
    r: t,
    g: n,
    b: i,
    a
  } = e;
  return a === void 0 ? `rgb(${t}, ${n}, ${i})` : `rgba(${t}, ${n}, ${i}, ${a})`;
}
function xo(e) {
  return ko(ut(e));
}
function kn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function ou(e) {
  let {
    r: t,
    g: n,
    b: i,
    a
  } = e;
  return `#${[kn(t), kn(n), kn(i), a !== void 0 ? kn(Math.round(a * 255)) : ""].join("")}`;
}
function Po(e) {
  e = lu(e);
  let [t, n, i, a] = Nl(e, 2).map((r) => parseInt(r, 16));
  return a = a === void 0 ? a : a / 255, {
    r: t,
    g: n,
    b: i,
    a
  };
}
function su(e) {
  const t = Po(e);
  return wn(t);
}
function Ao(e) {
  return ou(ut(e));
}
function lu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = nr(nr(e, 6), 8, "F")), e;
}
function mr(e) {
  const t = bt(e);
  return iu(t)[1];
}
function uu(e, t) {
  const n = mr(e), i = mr(t), a = Math.max(n, i), r = Math.min(n, i);
  return (a + 0.05) / (r + 0.05);
}
function cu(e) {
  const t = Math.abs(vr(bt(0), bt(e)));
  return Math.abs(vr(bt(16777215), bt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Ae(e, t) {
  const n = co();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function dt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Ae(e).type;
  return Ft((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function du(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Ae("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const Vn = Symbol.for("vuetify:defaults");
function ka() {
  const e = _e(Vn);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function Sn(e, t) {
  const n = ka(), i = W(e), a = E(() => {
    if (pe(t == null ? void 0 : t.disabled)) return n.value;
    const o = pe(t == null ? void 0 : t.scoped), s = pe(t == null ? void 0 : t.reset), l = pe(t == null ? void 0 : t.root);
    if (i.value == null && !(o || s || l)) return n.value;
    let u = Zt(i.value, {
      prev: n.value
    });
    if (o) return u;
    if (s || l) {
      const c = Number(s || 1 / 0);
      for (let d = 0; d <= c && !(!u || !("prev" in u)); d++)
        u = u.prev;
      return u && typeof l == "string" && l in u && (u = Zt(Zt(u, {
        prev: u
      }), u[l])), u;
    }
    return u.prev ? Zt(u.prev, u) : u;
  });
  return Je(Vn, a), a;
}
function fu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Ft(t)] < "u");
}
function vu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ka();
  const i = Ae("useDefaults");
  if (t = t ?? i.type.name ?? i.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const a = E(() => {
    var l;
    return (l = n.value) == null ? void 0 : l[e._as ?? t];
  }), r = new Proxy(e, {
    get(l, u) {
      var h, m, g, b;
      const c = Reflect.get(l, u);
      if (u === "class" || u === "style")
        return [(h = a.value) == null ? void 0 : h[u], c].filter((v) => v != null);
      if (fu(i.vnode, u)) return c;
      const d = (m = a.value) == null ? void 0 : m[u];
      if (d !== void 0) return d;
      const f = (b = (g = n.value) == null ? void 0 : g.global) == null ? void 0 : b[u];
      return f !== void 0 ? f : c;
    }
  }), o = he();
  an(() => {
    if (a.value) {
      const l = Object.entries(a.value).filter((u) => {
        let [c] = u;
        return c.startsWith(c[0].toUpperCase());
      });
      o.value = l.length ? Object.fromEntries(l) : void 0;
    } else
      o.value = void 0;
  });
  function s() {
    const l = du(Vn, i);
    Je(Vn, E(() => o.value ? Zt((l == null ? void 0 : l.value) ?? {}, o.value) : l == null ? void 0 : l.value));
  }
  return {
    props: r,
    provideSubDefaults: s
  };
}
function ft(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Dt("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = H(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(i) {
      return go(i, t);
    }, e.props._as = String, e.setup = function(i, a) {
      const r = ka();
      if (!r.value) return e._setup(i, a);
      const {
        props: o,
        provideSubDefaults: s
      } = vu(i, i._as ?? e.name, r), l = e._setup(o, a);
      return s(), l;
    };
  }
  return e;
}
function Q() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? ft : ke)(t);
}
function xa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return Q()({
    name: n ?? uo(fo(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...se()
    },
    setup(i, a) {
      let {
        slots: r
      } = a;
      return () => {
        var o;
        return pn(i.tag, {
          class: [e, i.class],
          style: i.style
        }, (o = r.default) == null ? void 0 : o.call(r));
      };
    }
  });
}
function To(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const Hn = "cubic-bezier(0.4, 0, 0.2, 1)", hu = "cubic-bezier(0.0, 0, 0.2, 1)", gu = "cubic-bezier(0.4, 0, 1, 1)";
function mu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? bu(e) : Pa(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function Mn(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Pa(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Pa(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function bu(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function pu(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ee(e) {
  const t = Ae("useRender");
  t.render = e;
}
function Bo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = Hi(), i = W();
  if (Le) {
    const a = new ResizeObserver((r) => {
      e == null || e(r, a), r.length && (t === "content" ? i.value = r[0].contentRect : i.value = r[0].target.getBoundingClientRect());
    });
    Qe(() => {
      a.disconnect();
    }), re(() => n.el, (r, o) => {
      o && (a.unobserve(o), i.value = void 0), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: ma(i)
  };
}
function Qt(e, t) {
  let n;
  function i() {
    n = ba(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), i();
    }) : t());
  }
  re(e, (a) => {
    a && !n ? i() : a || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), at(() => {
    n == null || n.stop();
  });
}
function Me(e, t, n) {
  let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = Ae("useProxiedModel"), o = W(e[t] !== void 0 ? e[t] : n), s = Ft(t), u = s !== t ? E(() => {
    var d, f, h, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(s)) && ((h = r.vnode.props) != null && h.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${s}`)));
  }) : E(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  Qt(() => !u.value, () => {
    re(() => e[t], (d) => {
      o.value = d;
    });
  });
  const c = E({
    get() {
      const d = e[t];
      return i(u.value ? d : o.value);
    },
    set(d) {
      const f = a(d), h = Ee(u.value ? e[t] : o.value);
      h === f || i(h) === d || (o.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : o.value
  }), c;
}
const Io = Symbol.for("vuetify:locale");
function Lo() {
  const e = _e(Io);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function vt() {
  const e = _e(Io);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const $i = Symbol.for("vuetify:theme"), Ne = H({
  theme: String
}, "theme");
function De(e) {
  Ae("provideTheme");
  const t = _e($i, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), i = R(() => t.themes.value[n.value]), a = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: i,
    themeClasses: a
  };
  return Je($i, r), r;
}
function yu() {
  Ae("useTheme");
  const e = _e($i, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const Ve = H({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), wu = H({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function We(e, t, n) {
  return Q()({
    name: e,
    props: wu({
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
              offsetTop: l,
              offsetLeft: u,
              offsetWidth: c,
              offsetHeight: d
            } = s;
            s._transitionInitialStyles = {
              position: s.style.position,
              top: s.style.top,
              left: s.style.left,
              width: s.style.width,
              height: s.style.height
            }, s.style.position = "absolute", s.style.top = `${l}px`, s.style.left = `${u}px`, s.style.width = `${c}px`, s.style.height = `${d}px`;
          }
          i.hideOnLeave && s.style.setProperty("display", "none", "important");
        },
        onAfterLeave(s) {
          if (i.leaveAbsolute && (s != null && s._transitionInitialStyles)) {
            const {
              position: l,
              top: u,
              left: c,
              width: d,
              height: f
            } = s._transitionInitialStyles;
            delete s._transitionInitialStyles, s.style.position = l || "", s.style.top = u || "", s.style.left = c || "", s.style.width = d || "", s.style.height = f || "";
          }
        }
      };
      return () => {
        const s = i.group ? pa : Ut;
        return pn(s, {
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
function Oo(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return Q()({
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
      const o = i.group ? pa : Ut;
      return () => pn(o, {
        name: i.disabled ? "" : e,
        css: !i.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...i.disabled ? {} : t
      }, r.default);
    }
  });
}
function No() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", i = fo(`offset-${n}`);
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
      const l = `${o[i]}px`;
      o.style[n] = "0", o.offsetHeight, o.style.transition = s.transition, e && o._parent && o._parent.classList.add(e), requestAnimationFrame(() => {
        o.style[n] = l;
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
const Su = H({
  target: [Object, Array]
}, "v-dialog-transition"), pi = /* @__PURE__ */ new WeakMap(), _u = Q()({
  name: "VDialogTransition",
  props: Su(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = {
      onBeforeEnter(a) {
        a.style.pointerEvents = "none", a.style.visibility = "hidden";
      },
      async onEnter(a, r) {
        var h;
        await new Promise((m) => requestAnimationFrame(m)), await new Promise((m) => requestAnimationFrame(m)), a.style.visibility = "";
        const o = pr(e.target, a), {
          x: s,
          y: l,
          sx: u,
          sy: c,
          speed: d
        } = o;
        pi.set(a, o);
        const f = Yt(a, [{
          transform: `translate(${s}px, ${l}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: hu
        });
        (h = br(a)) == null || h.forEach((m) => {
          Yt(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: Hn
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
        var h;
        await new Promise((m) => requestAnimationFrame(m));
        let o;
        !pi.has(a) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? o = pr(e.target, a) : o = pi.get(a);
        const {
          x: s,
          y: l,
          sx: u,
          sy: c,
          speed: d
        } = o;
        Yt(a, [{}, {
          transform: `translate(${s}px, ${l}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: gu
        }).finished.then(() => r()), (h = br(a)) == null || h.forEach((m) => {
          Yt(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: Hn
          });
        });
      },
      onAfterLeave(a) {
        a.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? k(Ut, ie({
      name: "dialog-transition"
    }, i, {
      css: !1
    }), n) : k(Ut, {
      name: "dialog-transition"
    }, n);
  }
});
function br(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function pr(e, t) {
  const n = Co(e), i = Ca(t), [a, r] = getComputedStyle(t).transformOrigin.split(" ").map((v) => parseFloat(v)), [o, s] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let l = n.left + n.width / 2;
  o === "left" || s === "left" ? l -= n.width / 2 : (o === "right" || s === "right") && (l += n.width / 2);
  let u = n.top + n.height / 2;
  o === "top" || s === "top" ? u -= n.height / 2 : (o === "bottom" || s === "bottom") && (u += n.height / 2);
  const c = n.width / i.width, d = n.height / i.height, f = Math.max(1, c, d), h = c / f || 0, m = d / f || 0, g = i.width * i.height / (window.innerWidth * window.innerHeight), b = g > 0.12 ? Math.min(1.5, (g - 0.12) * 10 + 1) : 1;
  return {
    x: l - (a + i.left),
    y: u - (r + i.top),
    sx: h,
    sy: m,
    speed: b
  };
}
We("fab-transition", "center center", "out-in");
We("dialog-bottom-transition");
We("dialog-top-transition");
We("fade-transition");
const Cu = We("scale-transition");
We("scroll-x-transition");
We("scroll-x-reverse-transition");
We("scroll-y-transition");
We("scroll-y-reverse-transition");
We("slide-x-transition");
We("slide-x-reverse-transition");
const Ro = We("slide-y-transition");
We("slide-y-reverse-transition");
const Eu = Oo("expand-transition", No()), ku = Oo("expand-x-transition", No("", !0)), xu = H({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), je = Q(!1)({
  name: "VDefaultsProvider",
  props: xu(),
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
    } = ml(e);
    return Sn(i, {
      reset: r,
      root: o,
      scoped: s,
      disabled: a
    }), () => {
      var l;
      return (l = n.default) == null ? void 0 : l.call(n);
    };
  }
}), St = H({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function _t(e) {
  return {
    dimensionStyles: E(() => {
      const n = {}, i = X(e.height), a = X(e.maxHeight), r = X(e.maxWidth), o = X(e.minHeight), s = X(e.minWidth), l = X(e.width);
      return i != null && (n.height = i), a != null && (n.maxHeight = a), r != null && (n.maxWidth = r), o != null && (n.minHeight = o), s != null && (n.minWidth = s), l != null && (n.width = l), n;
    })
  };
}
function Pu(e) {
  return {
    aspectStyles: E(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const Vo = H({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...se(),
  ...St()
}, "VResponsive"), yr = Q()({
  name: "VResponsive",
  props: Vo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: i
    } = Pu(e), {
      dimensionStyles: a
    } = _t(e);
    return ee(() => {
      var r;
      return C("div", {
        class: F(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: q([a.value, e.style])
      }, [C("div", {
        class: "v-responsive__sizer",
        style: q(i.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && C("div", {
        class: F(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function Aa(e) {
  return _a(() => {
    const t = yt(e), n = [], i = {};
    if (t.background)
      if (Fi(t.background)) {
        if (i.backgroundColor = t.background, !t.text && au(t.background)) {
          const a = bt(t.background);
          if (a.a == null || a.a === 1) {
            const r = cu(a);
            i.color = r, i.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (Fi(t.text) ? (i.color = t.text, i.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: i
    };
  });
}
function wt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Aa(() => ({
    text: yt(e)
  }));
  return {
    textColorClasses: t,
    textColorStyles: n
  };
}
function Ye(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Aa(() => ({
    background: yt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const rt = H({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function ot(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return {
    roundedClasses: E(() => {
      const i = Ni(e) ? e.value : e.rounded, a = Ni(e) ? e.value : e.tile, r = [];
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
const Qn = H({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), kt = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: i,
    disabled: a,
    group: r,
    ...o
  } = e, {
    component: s = r ? pa : Ut,
    ...l
  } = Ri(i) ? i : {};
  let u;
  return Ri(i) ? u = ie(l, JSON.parse(JSON.stringify({
    disabled: a,
    group: r
  })), o) : u = ie({
    name: a || !i ? "" : i
  }, o), pn(s, u, n);
};
function Au(e, t) {
  if (!Sa) return;
  const n = t.modifiers || {}, i = t.value, {
    handler: a,
    options: r
  } = typeof i == "object" ? i : {
    handler: i,
    options: {}
  }, o = new IntersectionObserver(function() {
    var d;
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], l = arguments.length > 1 ? arguments[1] : void 0;
    const u = (d = e._observe) == null ? void 0 : d[t.instance.$.uid];
    if (!u) return;
    const c = s.some((f) => f.isIntersecting);
    a && (!n.quiet || u.init) && (!n.once || c || u.init) && a(c, s, l), c && n.once ? Ho(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: o
  }, o.observe(e);
}
function Ho(e, t) {
  var i;
  const n = (i = e._observe) == null ? void 0 : i[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const Fn = {
  mounted: Au,
  unmounted: Ho
}, Tu = H({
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
  ...Vo(),
  ...se(),
  ...rt(),
  ...Qn()
}, "VImg"), Mo = Q()({
  name: "VImg",
  directives: {
    vIntersect: Fn
  },
  props: Tu(),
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
    } = Ye(() => e.color), {
      roundedClasses: o
    } = ot(e), s = Ae("VImg"), l = he(""), u = W(), c = he(e.eager ? "loading" : "idle"), d = he(), f = he(), h = E(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), m = E(() => h.value.aspect || d.value / f.value || 0);
    re(() => e.src, () => {
      g(c.value !== "idle");
    }), re(m, (_, A) => {
      !_ && A && u.value && S(u.value);
    }), rn(() => g());
    function g(_) {
      if (!(e.eager && _) && !(Sa && !_ && !e.eager)) {
        if (c.value = "loading", h.value.lazySrc) {
          const A = new Image();
          A.src = h.value.lazySrc, S(A, null);
        }
        h.value.src && Xe(() => {
          var A;
          n("loadstart", ((A = u.value) == null ? void 0 : A.currentSrc) || h.value.src), setTimeout(() => {
            var I;
            if (!s.isUnmounted)
              if ((I = u.value) != null && I.complete) {
                if (u.value.naturalWidth || v(), c.value === "error") return;
                m.value || S(u.value, null), c.value === "loading" && b();
              } else
                m.value || S(u.value), p();
          });
        });
      }
    }
    function b() {
      var _;
      s.isUnmounted || (p(), S(u.value), c.value = "loaded", n("load", ((_ = u.value) == null ? void 0 : _.currentSrc) || h.value.src));
    }
    function v() {
      var _;
      s.isUnmounted || (c.value = "error", n("error", ((_ = u.value) == null ? void 0 : _.currentSrc) || h.value.src));
    }
    function p() {
      const _ = u.value;
      _ && (l.value = _.currentSrc || _.src);
    }
    let y = -1;
    Qe(() => {
      clearTimeout(y);
    });
    function S(_) {
      let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const I = () => {
        if (clearTimeout(y), s.isUnmounted) return;
        const {
          naturalHeight: L,
          naturalWidth: N
        } = _;
        L || N ? (d.value = N, f.value = L) : !_.complete && c.value === "loading" && A != null ? y = window.setTimeout(I, A) : (_.currentSrc.endsWith(".svg") || _.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      I();
    }
    const P = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), w = () => {
      var I;
      if (!h.value.src || c.value === "idle") return null;
      const _ = C("img", {
        class: F(["v-img__img", P.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: h.value.src,
        srcset: h.value.srcset,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable,
        sizes: e.sizes,
        ref: u,
        onLoad: b,
        onError: v
      }, null), A = (I = i.sources) == null ? void 0 : I.call(i);
      return k(kt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [ze(A ? C("picture", {
          class: "v-img__picture"
        }, [A, _]) : _, [[on, c.value === "loaded"]])]
      });
    }, T = () => k(kt, {
      transition: e.transition
    }, {
      default: () => [h.value.lazySrc && c.value !== "loaded" && C("img", {
        class: F(["v-img__img", "v-img__img--preload", P.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: h.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), x = () => i.placeholder ? k(kt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !i.error) && C("div", {
        class: "v-img__placeholder"
      }, [i.placeholder()])]
    }) : null, O = () => i.error ? k(kt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && C("div", {
        class: "v-img__error"
      }, [i.error()])]
    }) : null, D = () => e.gradient ? C("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, V = he(!1);
    {
      const _ = re(m, (A) => {
        A && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            V.value = !0;
          });
        }), _());
      });
    }
    return ee(() => {
      const _ = yr.filterProps(e);
      return ze(k(yr, ie({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !V.value
        }, a.value, o.value, e.class],
        style: [{
          width: X(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, _, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(we, null, [k(w, null, null), k(T, null, null), k(D, null, null), k(x, null, null), k(O, null, null)]),
        default: i.default
      }), [[Fn, {
        handler: g,
        options: e.options
      }, null, {
        once: !0
      }]]);
    }), {
      currentSrc: l,
      image: u,
      state: c,
      naturalWidth: d,
      naturalHeight: f
    };
  }
}), Gt = H({
  border: [Boolean, Number, String]
}, "border");
function jt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return {
    borderClasses: E(() => {
      const i = e.border;
      return i === !0 || i === "" ? `${t}--border` : typeof i == "string" || i === 0 ? String(i).split(" ").map((a) => `border-${a}`) : [];
    })
  };
}
const It = H({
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
function Lt(e) {
  return {
    elevationClasses: R(() => {
      const n = Ni(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function Bu() {
  const e = he(!1);
  return Bt(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: ma(e)
  };
}
const Iu = [null, "default", "comfortable", "compact"], Ot = H({
  density: {
    type: String,
    default: "default",
    validator: (e) => Iu.includes(e)
  }
}, "density");
function zt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const Lu = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function ei(e, t) {
  return C(we, null, [e && C("span", {
    key: "overlay",
    class: F(`${t}__overlay`)
  }, null), C("span", {
    key: "underlay",
    class: F(`${t}__underlay`)
  }, null)]);
}
const ln = H({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => Lu.includes(e)
  }
}, "variant");
function ti(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  const n = R(() => {
    const {
      variant: r
    } = yt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: i,
    colorStyles: a
  } = Aa(() => {
    const {
      variant: r,
      color: o
    } = yt(e);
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
const Fo = H({
  baseColor: String,
  divided: Boolean,
  ...Gt(),
  ...se(),
  ...Ot(),
  ...It(),
  ...rt(),
  ...Ve(),
  ...Ne(),
  ...ln()
}, "VBtnGroup"), wr = Q()({
  name: "VBtnGroup",
  props: Fo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = De(e), {
      densityClasses: a
    } = zt(e), {
      borderClasses: r
    } = jt(e), {
      elevationClasses: o
    } = Lt(e), {
      roundedClasses: s
    } = ot(e);
    Sn({
      VBtn: {
        height: "auto",
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        density: R(() => e.density),
        flat: !0,
        variant: R(() => e.variant)
      }
    }), ee(() => k(e.tag, {
      class: F(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, i.value, r.value, a.value, o.value, s.value, e.class]),
      style: q(e.style)
    }, n));
  }
}), Ou = H({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), Nu = H({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function Ru(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const i = Ae("useGroupItem");
  if (!i)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const a = sn();
  Je(Symbol.for(`${t.description}:id`), a);
  const r = _e(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const o = R(() => e.value), s = E(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: a,
    value: o,
    disabled: s
  }, i), Qe(() => {
    r.unregister(a);
  });
  const l = E(() => r.isSelected(a)), u = E(() => r.items.value[0].id === a), c = E(() => r.items.value[r.items.value.length - 1].id === a), d = E(() => l.value && [r.selectedClass.value, e.selectedClass]);
  return re(l, (f) => {
    i.emit("group:selected", {
      value: f
    });
  }, {
    flush: "sync"
  }), {
    id: a,
    isSelected: l,
    isFirst: u,
    isLast: c,
    toggle: () => r.select(a, !l.value),
    select: (f) => r.select(a, f),
    selectedClass: d,
    value: o,
    disabled: s,
    group: r
  };
}
function Vu(e, t) {
  let n = !1;
  const i = Jt([]), a = Me(e, "modelValue", [], (f) => f == null ? [] : Do(i, Pt(f)), (f) => {
    const h = Mu(i, f);
    return e.multiple ? h : h[0];
  }), r = Ae("useGroup");
  function o(f, h) {
    const m = f, g = Symbol.for(`${t.description}:id`), v = dn(g, r == null ? void 0 : r.vnode).indexOf(h);
    pe(m.value) == null && (m.value = v, m.useIndexAsValue = !0), v > -1 ? i.splice(v, 0, m) : i.push(m);
  }
  function s(f) {
    if (n) return;
    l();
    const h = i.findIndex((m) => m.id === f);
    i.splice(h, 1);
  }
  function l() {
    const f = i.find((h) => !h.disabled);
    f && e.mandatory === "force" && !a.value.length && (a.value = [f.id]);
  }
  Bt(() => {
    l();
  }), Qe(() => {
    n = !0;
  }), bl(() => {
    for (let f = 0; f < i.length; f++)
      i[f].useIndexAsValue && (i[f].value = f);
  });
  function u(f, h) {
    const m = i.find((g) => g.id === f);
    if (!(h && (m != null && m.disabled)))
      if (e.multiple) {
        const g = a.value.slice(), b = g.findIndex((p) => p === f), v = ~b;
        if (h = h ?? !v, v && e.mandatory && g.length <= 1 || !v && e.max != null && g.length + 1 > e.max) return;
        b < 0 && h ? g.push(f) : b >= 0 && !h && g.splice(b, 1), a.value = g;
      } else {
        const g = a.value.includes(f);
        if (e.mandatory && g) return;
        a.value = h ?? !g ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Dt('This method is not supported when using "multiple" prop'), a.value.length) {
      const h = a.value[0], m = i.findIndex((v) => v.id === h);
      let g = (m + f) % i.length, b = i[g];
      for (; b.disabled && g !== m; )
        g = (g + f) % i.length, b = i[g];
      if (b.disabled) return;
      a.value = [i[g].id];
    } else {
      const h = i.find((m) => !m.disabled);
      h && (a.value = [h.id]);
    }
  }
  const d = {
    register: o,
    unregister: s,
    selected: a,
    select: u,
    disabled: R(() => e.disabled),
    prev: () => c(i.length - 1),
    next: () => c(1),
    isSelected: (f) => a.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => i),
    getItemIndex: (f) => Hu(i, f)
  };
  return Je(t, d), d;
}
function Hu(e, t) {
  const n = Do(e, [t]);
  return n.length ? e.findIndex((i) => i.id === n[0]) : -1;
}
function Do(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.find((o) => yn(i, o.value)), r = e[i];
    (a == null ? void 0 : a.value) != null ? n.push(a.id) : r != null && n.push(r.id);
  }), n;
}
function Mu(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.findIndex((r) => r.id === i);
    if (~a) {
      const r = e[a];
      n.push(r.value != null ? r.value : a);
    }
  }), n;
}
const $o = Symbol.for("vuetify:v-btn-toggle"), Fu = H({
  ...Fo(),
  ...Ou()
}, "VBtnToggle");
Q()({
  name: "VBtnToggle",
  props: Fu(),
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
    } = Vu(e, $o);
    return ee(() => {
      const l = wr.filterProps(e);
      return k(wr, ie({
        class: ["v-btn-toggle", e.class]
      }, l, {
        style: e.style
      }), {
        default: () => {
          var u;
          return [(u = n.default) == null ? void 0 : u.call(n, {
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
const Du = {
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
}, $u = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => pn(ju, {
    ...e,
    class: "mdi"
  })
}, Se = [String, Function, Object, Array], Uu = Symbol.for("vuetify:icons"), ni = H({
  icon: {
    type: Se
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Sr = Q()({
  name: "VComponentIcon",
  props: ni(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const i = e.icon;
      return k(e.tag, null, {
        default: () => {
          var a;
          return [e.icon ? k(i, null, null) : (a = n.default) == null ? void 0 : a.call(n)];
        }
      });
    };
  }
}), Gu = ft({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: ni(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => k(e.tag, ie(n, {
      style: null
    }), {
      default: () => [C("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((i) => Array.isArray(i) ? C("path", {
        d: i[0],
        "fill-opacity": i[1]
      }, null) : C("path", {
        d: i
      }, null)) : C("path", {
        d: e.icon
      }, null)])]
    });
  }
});
ft({
  name: "VLigatureIcon",
  props: ni(),
  setup(e) {
    return () => k(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const ju = ft({
  name: "VClassIcon",
  props: ni(),
  setup(e) {
    return () => k(e.tag, {
      class: F(e.icon)
    }, null);
  }
}), zu = (e) => {
  const t = _e(Uu);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: E(() => {
      var l;
      const i = yt(e);
      if (!i) return {
        component: Sr
      };
      let a = i;
      if (typeof a == "string" && (a = a.trim(), a.startsWith("$") && (a = (l = t.aliases) == null ? void 0 : l[a.slice(1)])), a || Dt(`Could not find aliased icon "${i}"`), Array.isArray(a))
        return {
          component: Gu,
          icon: a
        };
      if (typeof a != "string")
        return {
          component: Sr,
          icon: a
        };
      const r = Object.keys(t.sets).find((u) => typeof a == "string" && a.startsWith(`${u}:`)), o = r ? a.slice(r.length + 1) : a;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: o
      };
    })
  };
}, Wu = ["x-small", "small", "default", "large", "x-large"], ii = H({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function ai(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return _a(() => {
    const n = e.size;
    let i, a;
    return Rn(Wu, n) ? i = `${t}--size-${n}` : n && (a = {
      width: X(n),
      height: X(n)
    }), {
      sizeClasses: i,
      sizeStyles: a
    };
  });
}
const qu = H({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: Se,
  opacity: [String, Number],
  ...se(),
  ...ii(),
  ...Ve({
    tag: "i"
  }),
  ...Ne()
}, "VIcon"), Pe = Q()({
  name: "VIcon",
  props: qu(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const a = he(), {
      themeClasses: r
    } = yu(), {
      iconData: o
    } = zu(() => a.value || e.icon), {
      sizeClasses: s
    } = ai(e), {
      textColorClasses: l,
      textColorStyles: u
    } = wt(() => e.color);
    return ee(() => {
      var f, h;
      const c = (f = i.default) == null ? void 0 : f.call(i);
      c && (a.value = (h = po(c).filter((m) => m.type === pl && m.children && typeof m.children == "string")[0]) == null ? void 0 : h.children);
      const d = !!(n.onClick || n.onClickOnce);
      return k(o.value.component, {
        tag: e.tag,
        icon: o.value.icon,
        class: F(["v-icon", "notranslate", r.value, s.value, l.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: q([{
          "--v-icon-opacity": e.opacity
        }, s.value ? void 0 : {
          fontSize: X(e.size),
          height: X(e.size),
          width: X(e.size)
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
function Uo(e, t) {
  const n = W(), i = he(!1);
  if (Sa) {
    const a = new IntersectionObserver((r) => {
      i.value = !!r.find((o) => o.isIntersecting);
    }, t);
    Qe(() => {
      a.disconnect();
    }), re(n, (r, o) => {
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
const Xu = H({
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
  ...se(),
  ...ii(),
  ...Ve({
    tag: "div"
  }),
  ...Ne()
}, "VProgressCircular"), Go = Q()({
  name: "VProgressCircular",
  props: Xu(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = 20, a = 2 * Math.PI * i, r = W(), {
      themeClasses: o
    } = De(e), {
      sizeClasses: s,
      sizeStyles: l
    } = ai(e), {
      textColorClasses: u,
      textColorStyles: c
    } = wt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = wt(() => e.bgColor), {
      intersectionRef: h,
      isIntersecting: m
    } = Uo(), {
      resizeRef: g,
      contentRect: b
    } = Bo(), v = R(() => qe(parseFloat(e.modelValue), 0, 100)), p = R(() => Number(e.width)), y = R(() => l.value ? Number(e.size) : b.value ? b.value.width : Math.max(p.value, 32)), S = R(() => i / (1 - p.value / y.value) * 2), P = R(() => p.value / y.value * S.value), w = R(() => X((100 - v.value) / 100 * a));
    return an(() => {
      h.value = r.value, g.value = r.value;
    }), ee(() => k(e.tag, {
      ref: r,
      class: F(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": m.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, o.value, s.value, u.value, e.class]),
      style: q([l.value, c.value, e.style]),
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": e.indeterminate ? void 0 : v.value
    }, {
      default: () => [C("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${S.value} ${S.value}`
      }, [C("circle", {
        class: F(["v-progress-circular__underlay", d.value]),
        style: q(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": P.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": 0
      }, null), C("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": P.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": w.value
      }, null)]), n.default && C("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: v.value
      })])]
    })), {};
  }
}), _r = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, ri = H({
  location: String
}, "location");
function oi(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: i
  } = vt();
  return {
    locationStyles: E(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: o
      } = Mi(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, i.value);
      function s(u) {
        return n ? n(u) : 0;
      }
      const l = {};
      return r !== "center" && (t ? l[_r[r]] = `calc(100% - ${s(r)}px)` : l[r] = 0), o !== "center" ? t ? l[_r[o]] = `calc(100% - ${s(o)}px)` : l[o] = 0 : (r === "center" ? l.top = l.left = "50%" : l[{
        top: "left",
        bottom: "left",
        left: "top",
        right: "top"
      }[r]] = "50%", l.transform = {
        top: "translateX(-50%)",
        bottom: "translateX(-50%)",
        left: "translateY(-50%)",
        right: "translateY(-50%)",
        center: "translate(-50%, -50%)"
      }[r]), l;
    })
  };
}
const Zu = H({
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
  ...se(),
  ...ri({
    location: "top"
  }),
  ...rt(),
  ...Ve(),
  ...Ne()
}, "VProgressLinear"), Yu = Q()({
  name: "VProgressLinear",
  props: Zu(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var V;
    let {
      slots: n
    } = t;
    const i = Me(e, "modelValue"), {
      isRtl: a,
      rtlClasses: r
    } = vt(), {
      themeClasses: o
    } = De(e), {
      locationStyles: s
    } = oi(e), {
      textColorClasses: l,
      textColorStyles: u
    } = wt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = Ye(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: h
    } = Ye(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: g
    } = Ye(() => e.color), {
      roundedClasses: b
    } = ot(e), {
      intersectionRef: v,
      isIntersecting: p
    } = Uo(), y = E(() => parseFloat(e.max)), S = E(() => parseFloat(e.height)), P = E(() => qe(parseFloat(e.bufferValue) / y.value * 100, 0, 100)), w = E(() => qe(parseFloat(i.value) / y.value * 100, 0, 100)), T = E(() => a.value !== e.reverse), x = E(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), O = Le && ((V = window.matchMedia) == null ? void 0 : V.call(window, "(forced-colors: active)").matches);
    function D(_) {
      if (!v.value) return;
      const {
        left: A,
        right: I,
        width: L
      } = v.value.getBoundingClientRect(), N = T.value ? L - _.clientX + (I - L) : _.clientX - A;
      i.value = Math.round(N / L * y.value);
    }
    return ee(() => k(e.tag, {
      ref: v,
      class: F(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && p.value,
        "v-progress-linear--reverse": T.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, b.value, o.value, r.value, e.class]),
      style: q([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? X(S.value) : 0,
        "--v-progress-linear-height": X(S.value),
        ...e.absolute ? s.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(i.value), y.value),
      onClick: e.clickable && D
    }, {
      default: () => [e.stream && C("div", {
        key: "stream",
        class: F(["v-progress-linear__stream", l.value]),
        style: {
          ...u.value,
          [T.value ? "left" : "right"]: X(-S.value),
          borderTop: `${X(S.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${X(S.value / 4)})`,
          width: X(100 - P.value, "%"),
          "--v-progress-linear-stream-to": X(S.value * (T.value ? 1 : -1))
        }
      }, null), C("div", {
        class: F(["v-progress-linear__background", O ? void 0 : c.value]),
        style: q([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), C("div", {
        class: F(["v-progress-linear__buffer", O ? void 0 : f.value]),
        style: q([h.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: X(P.value, "%")
        }])
      }, null), k(Ut, {
        name: x.value
      }, {
        default: () => [e.indeterminate ? C("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((_) => C("div", {
          key: _,
          class: F(["v-progress-linear__indeterminate", _, O ? void 0 : m.value]),
          style: q(g.value)
        }, null))]) : C("div", {
          class: F(["v-progress-linear__determinate", O ? void 0 : m.value]),
          style: q([g.value, {
            width: X(w.value, "%")
          }])
        }, null)]
      }), n.default && C("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: w.value,
        buffer: P.value
      })])]
    })), {};
  }
}), Ta = H({
  loading: [Boolean, String]
}, "loader");
function Ba(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return {
    loaderClasses: R(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function jo(e, t) {
  var i;
  let {
    slots: n
  } = t;
  return C("div", {
    class: F(`${e.name}__loader`)
  }, [((i = n.default) == null ? void 0 : i.call(n, {
    color: e.color,
    isActive: e.active
  })) || k(Yu, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Ku = ["static", "relative", "fixed", "absolute", "sticky"], Ia = H({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Ku.includes(e)
    )
  }
}, "position");
function La(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Ju() {
  const e = Ae("useRoute");
  return E(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Qu() {
  var e, t;
  return (t = (e = Ae("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Oa(e, t) {
  var c, d;
  const n = Kn("RouterLink"), i = R(() => !!(e.href || e.to)), a = E(() => (i == null ? void 0 : i.value) || ir(t, "click") || ir(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = R(() => e.href);
    return {
      isLink: i,
      isClickable: a,
      href: f,
      linkProps: Jt({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), o = E(() => e.to ? r : void 0), s = Ju(), l = E(() => {
    var f, h, m;
    return o.value ? e.exact ? s.value ? ((m = o.value.isExactActive) == null ? void 0 : m.value) && yn(o.value.route.value.query, s.value.query) : ((h = o.value.isExactActive) == null ? void 0 : h.value) ?? !1 : ((f = o.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), u = E(() => {
    var f;
    return e.to ? (f = o.value) == null ? void 0 : f.route.value.href : e.href;
  });
  return {
    isLink: i,
    isClickable: a,
    isActive: l,
    route: (c = o.value) == null ? void 0 : c.route,
    navigate: (d = o.value) == null ? void 0 : d.navigate,
    href: u,
    linkProps: Jt({
      href: u,
      "aria-current": R(() => l.value ? "page" : void 0)
    })
  };
}
const Na = H({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let yi = !1;
function ec(e, t) {
  let n = !1, i, a;
  Le && (e != null && e.beforeEach) && (Xe(() => {
    window.addEventListener("popstate", r), i = e.beforeEach((o, s, l) => {
      yi ? n ? t(l) : l() : setTimeout(() => n ? t(l) : l()), yi = !0;
    }), a = e == null ? void 0 : e.afterEach(() => {
      yi = !1;
    });
  }), at(() => {
    window.removeEventListener("popstate", r), i == null || i(), a == null || a();
  }));
  function r(o) {
    var s;
    (s = o.state) != null && s.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function tc(e, t) {
  re(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && Xe(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const Ui = Symbol("rippleStop"), nc = 80;
function Cr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function Gi(e) {
  return e.constructor.name === "TouchEvent";
}
function zo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const ic = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = 0, a = 0;
  if (!zo(e)) {
    const f = t.getBoundingClientRect(), h = Gi(e) ? e.touches[e.touches.length - 1] : e;
    i = h.clientX - f.left, a = h.clientY - f.top;
  }
  let r = 0, o = 0.3;
  (d = t._ripple) != null && d.circle ? (o = 0.15, r = t.clientWidth / 2, r = n.center ? r : r + Math.sqrt((i - r) ** 2 + (a - r) ** 2) / 4) : r = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
  const s = `${(t.clientWidth - r * 2) / 2}px`, l = `${(t.clientHeight - r * 2) / 2}px`, u = n.center ? s : `${i - r}px`, c = n.center ? l : `${a - r}px`;
  return {
    radius: r,
    scale: o,
    x: u,
    y: c,
    centerX: s,
    centerY: l
  };
}, Dn = {
  /* eslint-disable max-statements */
  show(e, t) {
    var h;
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (!((h = t == null ? void 0 : t._ripple) != null && h.enabled))
      return;
    const i = document.createElement("span"), a = document.createElement("span");
    i.appendChild(a), i.className = "v-ripple__container", n.class && (i.className += ` ${n.class}`);
    const {
      radius: r,
      scale: o,
      x: s,
      y: l,
      centerX: u,
      centerY: c
    } = ic(e, t, n), d = `${r * 2}px`;
    a.className = "v-ripple__animation", a.style.width = d, a.style.height = d, t.appendChild(i);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), a.classList.add("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--visible"), Cr(a, `translate(${s}, ${l}) scale3d(${o},${o},${o})`), a.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        a.classList.remove("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--in"), Cr(a, `translate(${u}, ${c}) scale3d(1,1,1)`);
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
function Wo(e) {
  return typeof e > "u" || !!e;
}
function hn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[Ui])) {
    if (e[Ui] = !0, Gi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || zo(e), n._ripple.class && (t.class = n._ripple.class), Gi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        Dn.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var i;
        (i = n == null ? void 0 : n._ripple) != null && i.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, nc);
    } else
      Dn.show(e, n, t);
  }
}
function Er(e) {
  e[Ui] = !0;
}
function Ue(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        Ue(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), Dn.hide(t);
  }
}
function qo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let gn = !1;
function Xo(e) {
  !gn && (e.keyCode === Qa.enter || e.keyCode === Qa.space) && (gn = !0, hn(e));
}
function Zo(e) {
  gn = !1, Ue(e);
}
function Yo(e) {
  gn && (gn = !1, Ue(e));
}
function Ko(e, t, n) {
  const {
    value: i,
    modifiers: a
  } = t, r = Wo(i);
  if (r || Dn.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = a.center, e._ripple.circle = a.circle, Ri(i) && i.class && (e._ripple.class = i.class), r && !n) {
    if (a.stop) {
      e.addEventListener("touchstart", Er, {
        passive: !0
      }), e.addEventListener("mousedown", Er);
      return;
    }
    e.addEventListener("touchstart", hn, {
      passive: !0
    }), e.addEventListener("touchend", Ue, {
      passive: !0
    }), e.addEventListener("touchmove", qo, {
      passive: !0
    }), e.addEventListener("touchcancel", Ue), e.addEventListener("mousedown", hn), e.addEventListener("mouseup", Ue), e.addEventListener("mouseleave", Ue), e.addEventListener("keydown", Xo), e.addEventListener("keyup", Zo), e.addEventListener("blur", Yo), e.addEventListener("dragstart", Ue, {
      passive: !0
    });
  } else !r && n && Jo(e);
}
function Jo(e) {
  e.removeEventListener("mousedown", hn), e.removeEventListener("touchstart", hn), e.removeEventListener("touchend", Ue), e.removeEventListener("touchmove", qo), e.removeEventListener("touchcancel", Ue), e.removeEventListener("mouseup", Ue), e.removeEventListener("mouseleave", Ue), e.removeEventListener("keydown", Xo), e.removeEventListener("keyup", Zo), e.removeEventListener("dragstart", Ue), e.removeEventListener("blur", Yo);
}
function ac(e, t) {
  Ko(e, t, !1);
}
function rc(e) {
  delete e._ripple, Jo(e);
}
function oc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Wo(t.oldValue);
  Ko(e, t, n);
}
const At = {
  mounted: ac,
  unmounted: rc,
  updated: oc
}, sc = H({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: $o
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
  ...Gt(),
  ...se(),
  ...Ot(),
  ...St(),
  ...It(),
  ...Nu(),
  ...Ta(),
  ...ri(),
  ...Ia(),
  ...rt(),
  ...Na(),
  ...ii(),
  ...Ve({
    tag: "button"
  }),
  ...Ne(),
  ...ln({
    variant: "elevated"
  })
}, "VBtn"), Ra = Q()({
  name: "VBtn",
  props: sc(),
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
    } = De(e), {
      borderClasses: r
    } = jt(e), {
      densityClasses: o
    } = zt(e), {
      dimensionStyles: s
    } = _t(e), {
      elevationClasses: l
    } = Lt(e), {
      loaderClasses: u
    } = Ba(e), {
      locationStyles: c
    } = oi(e), {
      positionClasses: d
    } = La(e), {
      roundedClasses: f
    } = ot(e), {
      sizeClasses: h,
      sizeStyles: m
    } = ai(e), g = Ru(e, e.symbol, !1), b = Oa(e, n), v = E(() => {
      var V;
      return e.active !== void 0 ? e.active : b.isLink.value ? (V = b.isActive) == null ? void 0 : V.value : g == null ? void 0 : g.isSelected.value;
    }), p = R(() => v.value ? e.activeColor ?? e.color : e.color), y = E(() => {
      var _, A;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!b.isLink.value || ((_ = b.isActive) == null ? void 0 : _.value)) || !g || ((A = b.isActive) == null ? void 0 : A.value) ? p.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: S,
      colorStyles: P,
      variantClasses: w
    } = ti(y), T = E(() => (g == null ? void 0 : g.disabled.value) || e.disabled), x = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), O = E(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function D(V) {
      var _;
      T.value || b.isLink.value && (V.metaKey || V.ctrlKey || V.shiftKey || V.button !== 0 || n.target === "_blank") || ((_ = b.navigate) == null || _.call(b, V), g == null || g.toggle());
    }
    return tc(b, g == null ? void 0 : g.select), ee(() => {
      const V = b.isLink.value ? "a" : e.tag, _ = !!(e.prependIcon || i.prepend), A = !!(e.appendIcon || i.append), I = !!(e.icon && e.icon !== !0);
      return ze(k(V, ie({
        type: V === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": v.value,
          "v-btn--block": e.block,
          "v-btn--disabled": T.value,
          "v-btn--elevated": x.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, a.value, r.value, S.value, o.value, l.value, u.value, d.value, f.value, h.value, w.value, e.class],
        style: [P.value, s.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: T.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: D,
        value: O.value
      }, b.linkProps), {
        default: () => {
          var L;
          return [ei(!0, "v-btn"), !e.icon && _ && C("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [i.prepend ? k(je, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, i.prepend) : k(Pe, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), C("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!i.default && I ? k(Pe, {
            key: "content-icon",
            icon: e.icon
          }, null) : k(je, {
            key: "content-defaults",
            disabled: !I,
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
          })]), !e.icon && A && C("span", {
            key: "append",
            class: "v-btn__append"
          }, [i.append ? k(je, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, i.append) : k(Pe, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && C("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((L = i.loader) == null ? void 0 : L.call(i)) ?? k(Go, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[At, !T.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), lc = H({
  start: Boolean,
  end: Boolean,
  icon: Se,
  image: String,
  text: String,
  ...Gt(),
  ...se(),
  ...Ot(),
  ...rt(),
  ...ii(),
  ...Ve(),
  ...Ne(),
  ...ln({
    variant: "flat"
  })
}, "VAvatar"), $n = Q()({
  name: "VAvatar",
  props: lc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = De(e), {
      borderClasses: a
    } = jt(e), {
      colorClasses: r,
      colorStyles: o,
      variantClasses: s
    } = ti(e), {
      densityClasses: l
    } = zt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c,
      sizeStyles: d
    } = ai(e);
    return ee(() => k(e.tag, {
      class: F(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, i.value, a.value, r.value, l.value, u.value, c.value, s.value, e.class]),
      style: q([o.value, d.value, e.style])
    }, {
      default: () => [n.default ? k(je, {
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
      }) : e.image ? k(Mo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? k(Pe, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, ei(!1, "v-avatar")]
    })), {};
  }
}), uc = H({
  text: String,
  onClick: Ze(),
  ...se(),
  ...Ne()
}, "VLabel"), Qo = Q()({
  name: "VLabel",
  props: uc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => {
      var i;
      return C("label", {
        class: F(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: q(e.style),
        onClick: e.onClick
      }, [e.text, (i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
});
function es(e) {
  const {
    t
  } = Lo();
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
    }[a], l = e[`onClick:${a}`];
    function u(d) {
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), wo(l, new PointerEvent("click", d)));
    }
    const c = l && s ? t(`$vuetify.input.${s}`, e.label ?? "") : void 0;
    return k(Pe, ie({
      icon: e[`${a}Icon`],
      "aria-label": c,
      onClick: l,
      onKeydown: u,
      color: r
    }, o), null);
  }
  return {
    InputIcon: n
  };
}
const cc = H({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...se(),
  ...Qn({
    transition: {
      component: Ro,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), dc = Q()({
  name: "VMessages",
  props: cc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = E(() => Pt(e.messages)), {
      textColorClasses: a,
      textColorStyles: r
    } = wt(() => e.color);
    return ee(() => k(kt, {
      transition: e.transition,
      tag: "div",
      class: F(["v-messages", a.value, e.class]),
      style: q([r.value, e.style])
    }, {
      default: () => [e.active && i.value.map((o, s) => C("div", {
        class: "v-messages__message",
        key: `${s}-${i.value}`
      }, [n.message ? n.message({
        message: o
      }) : o]))]
    })), {};
  }
}), Va = H({
  focused: Boolean,
  "onUpdate:focused": Ze()
}, "focus");
function Ha(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  const n = Me(e, "focused"), i = R(() => ({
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
const fc = Symbol.for("vuetify:form");
function vc(e) {
  const t = _e(fc, null);
  return {
    ...t,
    isReadonly: E(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: E(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const hc = Symbol.for("vuetify:rules");
function gc(e) {
  const t = _e(hc, null);
  return t ? t(e) : R(e);
}
const mc = H({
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
  ...Va()
}, "validation");
function bc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : sn();
  const i = Me(e, "modelValue"), a = E(() => e.validationValue === void 0 ? i.value : e.validationValue), r = vc(e), o = gc(() => e.rules), s = W([]), l = he(!0), u = E(() => !!(Pt(i.value === "" ? null : i.value).length || Pt(a.value === "" ? null : a.value).length)), c = E(() => {
    var S;
    return (S = e.errorMessages) != null && S.length ? Pt(e.errorMessages).concat(s.value).slice(0, Math.max(0, Number(e.maxErrors))) : s.value;
  }), d = E(() => {
    var w;
    let S = (e.validateOn ?? ((w = r.validateOn) == null ? void 0 : w.value)) || "input";
    S === "lazy" && (S = "input lazy"), S === "eager" && (S = "input eager");
    const P = new Set((S == null ? void 0 : S.split(" ")) ?? []);
    return {
      input: P.has("input"),
      blur: P.has("blur") || P.has("input") || P.has("invalid-input"),
      invalidInput: P.has("invalid-input"),
      lazy: P.has("lazy"),
      eager: P.has("eager")
    };
  }), f = E(() => {
    var S;
    return e.error || (S = e.errorMessages) != null && S.length ? !1 : e.rules.length ? l.value ? s.value.length || d.value.lazy ? null : !0 : !s.value.length : !0;
  }), h = he(!1), m = E(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = Ae("validation"), b = E(() => e.name ?? pe(n));
  rn(() => {
    var S;
    (S = r.register) == null || S.call(r, {
      id: b.value,
      vm: g,
      validate: y,
      reset: v,
      resetValidation: p
    });
  }), Qe(() => {
    var S;
    (S = r.unregister) == null || S.call(r, b.value);
  }), Bt(async () => {
    var S;
    d.value.lazy || await y(!d.value.eager), (S = r.update) == null || S.call(r, b.value, f.value, c.value);
  }), Qt(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    re(a, () => {
      if (a.value != null)
        y();
      else if (e.focused) {
        const S = re(() => e.focused, (P) => {
          P || y(), S();
        });
      }
    });
  }), Qt(() => d.value.blur, () => {
    re(() => e.focused, (S) => {
      S || y();
    });
  }), re([f, c], () => {
    var S;
    (S = r.update) == null || S.call(r, b.value, f.value, c.value);
  });
  async function v() {
    i.value = null, await Xe(), await p();
  }
  async function p() {
    l.value = !0, d.value.lazy ? s.value = [] : await y(!d.value.eager);
  }
  async function y() {
    let S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const P = [];
    h.value = !0;
    for (const w of o.value) {
      if (P.length >= Number(e.maxErrors ?? 1))
        break;
      const x = await (typeof w == "function" ? w : () => w)(a.value);
      if (x !== !0) {
        if (x !== !1 && typeof x != "string") {
          console.warn(`${x} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        P.push(x || "");
      }
    }
    return s.value = P, h.value = !1, l.value = S, s.value;
  }
  return {
    errorMessages: c,
    isDirty: u,
    isDisabled: r.isDisabled,
    isReadonly: r.isReadonly,
    isPristine: l,
    isValid: f,
    isValidating: h,
    reset: v,
    resetValidation: p,
    validate: y,
    validationClasses: m
  };
}
const Ma = H({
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
  "onClick:prepend": Ze(),
  "onClick:append": Ze(),
  ...se(),
  ...Ot(),
  ...go(St(), ["maxWidth", "minWidth", "width"]),
  ...Ne(),
  ...mc()
}, "VInput"), Un = Q()({
  name: "VInput",
  props: {
    ...Ma()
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
    } = zt(e), {
      dimensionStyles: o
    } = _t(e), {
      themeClasses: s
    } = De(e), {
      rtlClasses: l
    } = vt(), {
      InputIcon: u
    } = es(e), c = sn(), d = E(() => e.id || `input-${c}`), f = E(() => `${d.value}-messages`), {
      errorMessages: h,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: v,
      isValid: p,
      isValidating: y,
      reset: S,
      resetValidation: P,
      validate: w,
      validationClasses: T
    } = bc(e, "v-input", d), x = E(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: v,
      isValid: p,
      isValidating: y,
      reset: S,
      resetValidation: P,
      validate: w
    })), O = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), D = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? O.value : e.iconColor;
    }), V = E(() => {
      var _;
      return (_ = e.errorMessages) != null && _.length || !v.value && h.value.length ? h.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ee(() => {
      var N, z, te, ge;
      const _ = !!(i.prepend || e.prependIcon), A = !!(i.append || e.appendIcon), I = V.value.length > 0, L = !e.hideDetails || e.hideDetails === "auto" && (I || !!i.details);
      return C("div", {
        class: F(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, s.value, l.value, T.value, e.class]),
        style: q([o.value, e.style])
      }, [_ && C("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(N = i.prepend) == null ? void 0 : N.call(i, x.value), e.prependIcon && k(u, {
        key: "prepend-icon",
        name: "prepend",
        color: D.value
      }, null)]), i.default && C("div", {
        class: "v-input__control"
      }, [(z = i.default) == null ? void 0 : z.call(i, x.value)]), A && C("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && k(u, {
        key: "append-icon",
        name: "append",
        color: D.value
      }, null), (te = i.append) == null ? void 0 : te.call(i, x.value)]), L && C("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [k(dc, {
        active: I,
        messages: V.value
      }, {
        message: i.message
      }), (ge = i.details) == null ? void 0 : ge.call(i, x.value)])]);
    }), {
      reset: S,
      resetValidation: P,
      validate: w,
      isValid: p,
      errorMessages: h
    };
  }
}), pc = Symbol.for("vuetify:display");
function yc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : dt();
  const n = _e(pc);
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
const ji = Symbol.for("vuetify:list");
function ts() {
  const e = _e(ji, {
    hasPrepend: he(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: he(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return Je(ji, t), e;
}
function ns() {
  return _e(ji, null);
}
const Fa = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: i,
        value: a,
        activated: r
      } = n;
      return i = Ee(i), e && !a && r.size === 1 && r.has(i) || (a ? r.add(i) : r.delete(i)), r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const o of Pt(n))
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
}, is = (e) => {
  const t = Fa(e);
  return {
    activate: (i) => {
      let {
        activated: a,
        id: r,
        ...o
      } = i;
      r = Ee(r);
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
        const s = Pt(i);
        s.length && (o = t.in(s.slice(0, 1), a, r));
      }
      return o;
    },
    out: (i, a, r) => t.out(i, a, r)
  };
}, wc = (e) => {
  const t = Fa(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = Ee(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, Sc = (e) => {
  const t = is(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: o,
        ...s
      } = i;
      return a = Ee(a), o.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, _c = {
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
}, as = {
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
}, Cc = {
  open: as.open,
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
}, Da = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r
      } = n;
      if (i = Ee(i), e && !a) {
        const o = Array.from(r.entries()).reduce((s, l) => {
          let [u, c] = l;
          return c === "on" && s.push(u), s;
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
}, rs = (e) => {
  const t = Da(e);
  return {
    select: (i) => {
      let {
        selected: a,
        id: r,
        ...o
      } = i;
      r = Ee(r);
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
}, Ec = (e) => {
  const t = Da(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = Ee(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, kc = (e) => {
  const t = rs(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: o,
        ...s
      } = i;
      return a = Ee(a), o.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: o,
        ...s
      });
    },
    in: t.in,
    out: t.out
  };
}, os = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r,
        children: o,
        parents: s
      } = n;
      i = Ee(i);
      const l = new Map(r), u = [i];
      for (; u.length; ) {
        const d = u.shift();
        r.set(Ee(d), a ? "on" : "off"), o.has(d) && u.push(...o.get(d));
      }
      let c = Ee(s.get(i));
      for (; c; ) {
        const d = o.get(c), f = d.every((m) => r.get(Ee(m)) === "on"), h = d.every((m) => !r.has(Ee(m)) || r.get(Ee(m)) === "off");
        r.set(c, f ? "on" : h ? "off" : "indeterminate"), c = Ee(s.get(c));
      }
      return e && !a && Array.from(r.entries()).reduce((f, h) => {
        let [m, g] = h;
        return g === "on" && f.push(m), f;
      }, []).length === 0 ? l : r;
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
}, xc = (e) => {
  const t = os(e);
  return {
    select: t.select,
    in: t.in,
    out: (i, a, r) => {
      const o = [];
      for (const [s, l] of i.entries())
        if (l === "on") {
          if (r.has(s)) {
            const u = r.get(s);
            if (i.get(u) === "on") continue;
          }
          o.push(s);
        }
      return o;
    }
  };
}, mn = Symbol.for("vuetify:nested"), ss = {
  id: he(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: W(/* @__PURE__ */ new Map()),
    children: W(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: W(!1),
    selectable: W(!1),
    opened: W(/* @__PURE__ */ new Set()),
    activated: W(/* @__PURE__ */ new Set()),
    selected: W(/* @__PURE__ */ new Map()),
    selectedValues: W([]),
    getPath: () => []
  }
}, Pc = H({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), Ac = (e) => {
  let t = !1;
  const n = W(/* @__PURE__ */ new Map()), i = W(/* @__PURE__ */ new Map()), a = Me(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = E(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return wc(e.mandatory);
      case "single-leaf":
        return Sc(e.mandatory);
      case "independent":
        return Fa(e.mandatory);
      case "single-independent":
      default:
        return is(e.mandatory);
    }
  }), o = E(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return kc(e.mandatory);
      case "leaf":
        return Ec(e.mandatory);
      case "independent":
        return Da(e.mandatory);
      case "single-independent":
        return rs(e.mandatory);
      case "trunk":
        return xc(e.mandatory);
      case "classic":
      default:
        return os(e.mandatory);
    }
  }), s = E(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return Cc;
      case "single":
        return _c;
      case "multiple":
      default:
        return as;
    }
  }), l = Me(e, "activated", e.activated, (m) => r.value.in(m, n.value, i.value), (m) => r.value.out(m, n.value, i.value)), u = Me(e, "selected", e.selected, (m) => o.value.in(m, n.value, i.value), (m) => o.value.out(m, n.value, i.value));
  Qe(() => {
    t = !0;
  });
  function c(m) {
    const g = [];
    let b = m;
    for (; b != null; )
      g.unshift(b), b = i.value.get(b);
    return g;
  }
  const d = Ae("nested"), f = /* @__PURE__ */ new Set(), h = {
    id: he(),
    root: {
      opened: a,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: l,
      selected: u,
      selectedValues: E(() => {
        const m = [];
        for (const [g, b] of u.value.entries())
          b === "on" && m.push(g);
        return m;
      }),
      register: (m, g, b) => {
        if (f.has(m)) {
          const v = c(m).map(String).join(" -> "), p = c(g).concat(m).map(String).join(" -> ");
          Eo(`Multiple nodes with the same ID
	${v}
	${p}`);
          return;
        } else
          f.add(m);
        g && m !== g && i.value.set(m, g), b && n.value.set(m, []), g != null && n.value.set(g, [...n.value.get(g) || [], m]);
      },
      unregister: (m) => {
        if (t) return;
        f.delete(m), n.value.delete(m);
        const g = i.value.get(m);
        if (g) {
          const b = n.value.get(g) ?? [];
          n.value.set(g, b.filter((v) => v !== m));
        }
        i.value.delete(m);
      },
      open: (m, g, b) => {
        d.emit("click:open", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const v = s.value.open({
          id: m,
          value: g,
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        v && (a.value = v);
      },
      openOnSelect: (m, g, b) => {
        const v = s.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        v && (a.value = v);
      },
      select: (m, g, b) => {
        d.emit("click:select", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const v = o.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        v && (u.value = v), h.root.openOnSelect(m, g, b);
      },
      activate: (m, g, b) => {
        if (!e.activatable)
          return h.root.select(m, !0, b);
        d.emit("click:activate", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const v = r.value.activate({
          id: m,
          value: g,
          activated: new Set(l.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        if (v.size !== l.value.size)
          l.value = v;
        else {
          for (const p of v)
            if (!l.value.has(p)) {
              l.value = v;
              return;
            }
          for (const p of l.value)
            if (!v.has(p)) {
              l.value = v;
              return;
            }
        }
      },
      children: n,
      parents: i,
      getPath: c
    }
  };
  return Je(mn, h), h.root;
}, ls = (e, t) => {
  const n = _e(mn, ss), i = Symbol("nested item"), a = E(() => yt(e) ?? i), r = {
    ...n,
    id: a,
    open: (o, s) => n.root.open(a.value, o, s),
    openOnSelect: (o, s) => n.root.openOnSelect(a.value, o, s),
    isOpen: E(() => n.root.opened.value.has(a.value)),
    parent: E(() => n.root.parents.value.get(a.value)),
    activate: (o, s) => n.root.activate(a.value, o, s),
    isActivated: E(() => n.root.activated.value.has(Ee(a.value))),
    select: (o, s) => n.root.select(a.value, o, s),
    isSelected: E(() => n.root.selected.value.get(Ee(a.value)) === "on"),
    isIndeterminate: E(() => n.root.selected.value.get(Ee(a.value)) === "indeterminate"),
    isLeaf: E(() => !n.root.children.value.get(a.value)),
    isGroupActivator: n.isGroupActivator
  };
  return rn(() => {
    !n.isGroupActivator && n.root.register(a.value, n.id.value, t);
  }), Qe(() => {
    !n.isGroupActivator && n.root.unregister(a.value);
  }), t && Je(mn, r), r;
}, Tc = () => {
  const e = _e(mn, ss);
  Je(mn, {
    ...e,
    isGroupActivator: !0
  });
}, Bc = ft({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Tc(), () => {
      var i;
      return (i = n.default) == null ? void 0 : i.call(n);
    };
  }
}), Ic = H({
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
  ...se(),
  ...Ve()
}, "VListGroup"), kr = Q()({
  name: "VListGroup",
  props: Ic(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: i,
      open: a,
      id: r
    } = ls(() => e.value, !0), o = E(() => `v-list-group--id-${String(r.value)}`), s = ns(), {
      isBooted: l
    } = Bu();
    function u(h) {
      var m;
      h.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = h.target) == null ? void 0 : m.tagName) && a(!i.value, h);
    }
    const c = E(() => ({
      onClick: u,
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
    return ee(() => k(e.tag, {
      class: F(["v-list-group", {
        "v-list-group--prepend": s == null ? void 0 : s.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": i.value
      }, e.class]),
      style: q(e.style)
    }, {
      default: () => [n.activator && k(je, {
        defaults: f.value
      }, {
        default: () => [k(Bc, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: i.value
          })]
        })]
      }), k(kt, {
        transition: {
          component: Eu
        },
        disabled: !l.value
      }, {
        default: () => {
          var h;
          return [ze(C("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": o.value
          }, [(h = n.default) == null ? void 0 : h.call(n)]), [[on, i.value]])];
        }
      })]
    })), {
      isOpen: i
    };
  }
}), Lc = H({
  opacity: [Number, String],
  ...se(),
  ...Ve()
}, "VListItemSubtitle"), Oc = Q()({
  name: "VListItemSubtitle",
  props: Lc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => k(e.tag, {
      class: F(["v-list-item-subtitle", e.class]),
      style: q([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Nc = xa("v-list-item-title"), Rc = H({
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
  onClick: Ze(),
  onClickOnce: Ze(),
  ...Gt(),
  ...se(),
  ...Ot(),
  ...St(),
  ...It(),
  ...rt(),
  ...Na(),
  ...Ve(),
  ...Ne(),
  ...ln({
    variant: "text"
  })
}, "VListItem"), zi = Q()({
  name: "VListItem",
  directives: {
    vRipple: At
  },
  props: Rc(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i,
      emit: a
    } = t;
    const r = Oa(e, n), o = E(() => e.value === void 0 ? r.href.value : e.value), {
      activate: s,
      isActivated: l,
      select: u,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: h,
      root: m,
      parent: g,
      openOnSelect: b,
      id: v
    } = ls(o, !1), p = ns(), y = E(() => {
      var Z;
      return e.active !== !1 && (e.active || ((Z = r.isActive) == null ? void 0 : Z.value) || (m.activatable.value ? l.value : d.value));
    }), S = R(() => e.link !== !1 && r.isLink.value), P = E(() => !!p && (m.selectable.value || m.activatable.value || e.value != null)), w = E(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || P.value)), T = R(() => e.rounded || e.nav), x = R(() => e.color ?? e.activeColor), O = R(() => ({
      color: y.value ? x.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    re(() => {
      var Z;
      return (Z = r.isActive) == null ? void 0 : Z.value;
    }, (Z) => {
      Z && D();
    }), rn(() => {
      var Z;
      (Z = r.isActive) != null && Z.value && D();
    });
    function D() {
      g.value != null && m.open(g.value, !0), b(!0);
    }
    const {
      themeClasses: V
    } = De(e), {
      borderClasses: _
    } = jt(e), {
      colorClasses: A,
      colorStyles: I,
      variantClasses: L
    } = ti(O), {
      densityClasses: N
    } = zt(e), {
      dimensionStyles: z
    } = _t(e), {
      elevationClasses: te
    } = Lt(e), {
      roundedClasses: ge
    } = ot(T), J = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), ve = E(() => ({
      isActive: y.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function le(Z) {
      var ce, $;
      a("click", Z), !["INPUT", "TEXTAREA"].includes((ce = Z.target) == null ? void 0 : ce.tagName) && w.value && (($ = r.navigate) == null || $.call(r, Z), !h && (m.activatable.value ? s(!l.value, Z) : (m.selectable.value || e.value != null) && u(!d.value, Z)));
    }
    function K(Z) {
      const ce = Z.target;
      ["INPUT", "TEXTAREA"].includes(ce.tagName) || (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), Z.target.dispatchEvent(new MouseEvent("click", Z)));
    }
    return ee(() => {
      const Z = S.value ? "a" : e.tag, ce = i.title || e.title != null, $ = i.subtitle || e.subtitle != null, M = !!(e.appendAvatar || e.appendIcon), de = !!(M || i.append), Ce = !!(e.prependAvatar || e.prependIcon), $e = !!(Ce || i.prepend);
      return p == null || p.updateHasPrepend($e), e.activeColor && eu("active-color", ["color", "base-color"]), ze(k(Z, ie({
        class: ["v-list-item", {
          "v-list-item--active": y.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": w.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !$e && (p == null ? void 0 : p.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && y.value
        }, V.value, _.value, A.value, N.value, te.value, J.value, ge.value, L.value, e.class],
        style: [I.value, z.value, e.style],
        tabindex: w.value ? p ? -2 : 0 : void 0,
        "aria-selected": P.value ? m.activatable.value ? l.value : m.selectable.value ? d.value : y.value : void 0,
        onClick: le,
        onKeydown: w.value && !S.value && K
      }, r.linkProps), {
        default: () => {
          var et;
          return [ei(w.value || y.value, "v-list-item"), $e && C("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [i.prepend ? k(je, {
            key: "prepend-defaults",
            disabled: !Ce,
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
              var Be;
              return [(Be = i.prepend) == null ? void 0 : Be.call(i, ve.value)];
            }
          }) : C(we, null, [e.prependAvatar && k($n, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && k(Pe, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)]), C("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [ce && k(Nc, {
            key: "title"
          }, {
            default: () => {
              var Be;
              return [((Be = i.title) == null ? void 0 : Be.call(i, {
                title: e.title
              })) ?? fe(e.title)];
            }
          }), $ && k(Oc, {
            key: "subtitle"
          }, {
            default: () => {
              var Be;
              return [((Be = i.subtitle) == null ? void 0 : Be.call(i, {
                subtitle: e.subtitle
              })) ?? fe(e.subtitle)];
            }
          }), (et = i.default) == null ? void 0 : et.call(i, ve.value)]), de && C("div", {
            key: "append",
            class: "v-list-item__append"
          }, [i.append ? k(je, {
            key: "append-defaults",
            disabled: !M,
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
              var Be;
              return [(Be = i.append) == null ? void 0 : Be.call(i, ve.value)];
            }
          }) : C(we, null, [e.appendIcon && k(Pe, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && k($n, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[At, w.value && e.ripple]]);
    }), {
      activate: s,
      isActivated: l,
      isGroupActivator: h,
      isSelected: d,
      list: p,
      select: u,
      root: m,
      id: v,
      link: r
    };
  }
}), Vc = H({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...se(),
  ...Ve()
}, "VListSubheader"), Hc = Q()({
  name: "VListSubheader",
  props: Vc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: i,
      textColorStyles: a
    } = wt(() => e.color);
    return ee(() => {
      const r = !!(n.default || e.title);
      return k(e.tag, {
        class: F(["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, i.value, e.class]),
        style: q([{
          textColorStyles: a
        }, e.style])
      }, {
        default: () => {
          var o;
          return [r && C("div", {
            class: "v-list-subheader__text"
          }, [((o = n.default) == null ? void 0 : o.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), Mc = H({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...se(),
  ...Ne()
}, "VDivider"), Fc = Q()({
  name: "VDivider",
  props: Mc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = De(e), {
      textColorClasses: r,
      textColorStyles: o
    } = wt(() => e.color), s = E(() => {
      const l = {};
      return e.length && (l[e.vertical ? "height" : "width"] = X(e.length)), e.thickness && (l[e.vertical ? "borderRightWidth" : "borderTopWidth"] = X(e.thickness)), l;
    });
    return ee(() => {
      const l = C("hr", {
        class: F([{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, a.value, r.value, e.class]),
        style: q([s.value, o.value, {
          "--v-border-opacity": e.opacity
        }, e.style]),
        "aria-orientation": !n.role || n.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${n.role || "separator"}`
      }, null);
      return i.default ? C("div", {
        class: F(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [l, C("div", {
        class: "v-divider__content"
      }, [i.default()]), l]) : l;
    }), {};
  }
}), Dc = H({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), us = Q()({
  name: "VListChildren",
  props: Dc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ts(), () => {
      var i, a;
      return ((i = n.default) == null ? void 0 : i.call(n)) ?? ((a = e.items) == null ? void 0 : a.map((r) => {
        var f, h;
        let {
          children: o,
          props: s,
          type: l,
          raw: u
        } = r;
        if (l === "divider")
          return ((f = n.divider) == null ? void 0 : f.call(n, {
            props: s
          })) ?? k(Fc, s, null);
        if (l === "subheader")
          return ((h = n.subheader) == null ? void 0 : h.call(n, {
            props: s
          })) ?? k(Hc, s, null);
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
        }, d = kr.filterProps(s);
        return o ? k(kr, ie({
          value: s == null ? void 0 : s.value
        }, d), {
          activator: (m) => {
            let {
              props: g
            } = m;
            const b = {
              ...s,
              ...g,
              value: e.returnObject ? u : s.value
            };
            return n.header ? n.header({
              props: b
            }) : k(zi, b, c);
          },
          default: () => k(us, {
            items: o,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: s
        }) : k(zi, ie(s, {
          value: e.returnObject ? u : s.value
        }), c);
      }));
    };
  }
}), $c = H({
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
function Uc(e, t) {
  const n = un(t, e.itemType, "item"), i = Dl(t) ? t : un(t, e.itemTitle), a = un(t, e.itemValue, void 0), r = un(t, e.itemChildren), o = e.itemProps === !0 ? Jn(t, ["children"]) : un(t, e.itemProps), s = {
    title: i,
    value: a,
    ...o
  };
  return {
    type: n,
    title: s.title,
    value: s.value,
    props: s,
    children: n === "item" && r ? cs(e, r) : void 0,
    raw: t
  };
}
function cs(e, t) {
  const n = [];
  for (const i of t)
    n.push(Uc(e, i));
  return n;
}
function Gc(e) {
  return {
    items: E(() => cs(e, e.items))
  };
}
const jc = H({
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
  "onClick:open": Ze(),
  "onClick:select": Ze(),
  "onUpdate:opened": Ze(),
  ...Pc({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...Gt(),
  ...se(),
  ...Ot(),
  ...St(),
  ...It(),
  itemType: {
    type: String,
    default: "type"
  },
  ...$c(),
  ...rt(),
  ...Ve(),
  ...Ne(),
  ...ln({
    variant: "text"
  })
}, "VList"), zc = Q()({
  name: "VList",
  props: jc(),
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
    } = Gc(e), {
      themeClasses: a
    } = De(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: o
    } = Ye(() => e.bgColor), {
      borderClasses: s
    } = jt(e), {
      densityClasses: l
    } = zt(e), {
      dimensionStyles: u
    } = _t(e), {
      elevationClasses: c
    } = Lt(e), {
      roundedClasses: d
    } = ot(e), {
      children: f,
      open: h,
      parents: m,
      select: g,
      getPath: b
    } = Ac(e), v = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), p = R(() => e.activeColor), y = R(() => e.baseColor), S = R(() => e.color);
    ts(), Sn({
      VListGroup: {
        activeColor: p,
        baseColor: y,
        color: S,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: p,
        baseColor: y,
        color: S,
        density: R(() => e.density),
        disabled: R(() => e.disabled),
        lines: R(() => e.lines),
        nav: R(() => e.nav),
        slim: R(() => e.slim),
        variant: R(() => e.variant)
      }
    });
    const P = he(!1), w = W();
    function T(A) {
      P.value = !0;
    }
    function x(A) {
      P.value = !1;
    }
    function O(A) {
      var I;
      !P.value && !(A.relatedTarget && ((I = w.value) != null && I.contains(A.relatedTarget))) && _();
    }
    function D(A) {
      const I = A.target;
      if (!(!w.value || ["INPUT", "TEXTAREA"].includes(I.tagName))) {
        if (A.key === "ArrowDown")
          _("next");
        else if (A.key === "ArrowUp")
          _("prev");
        else if (A.key === "Home")
          _("first");
        else if (A.key === "End")
          _("last");
        else
          return;
        A.preventDefault();
      }
    }
    function V(A) {
      P.value = !0;
    }
    function _(A) {
      if (w.value)
        return vn(w.value, A);
    }
    return ee(() => k(e.tag, {
      ref: w,
      class: F(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, a.value, r.value, s.value, l.value, c.value, v.value, d.value, e.class]),
      style: q([o.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: T,
      onFocusout: x,
      onFocus: O,
      onKeydown: D,
      onMousedown: V
    }, {
      default: () => [k(us, {
        items: i.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: h,
      select: g,
      focus: _,
      children: f,
      parents: m,
      getPath: b
    };
  }
});
function wi(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function Wc(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function xr(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: i
    } = e, a = i === "left" ? 0 : i === "center" ? t.width / 2 : i === "right" ? t.width : i, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return wi({
      x: a,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: i
    } = e, a = n === "left" ? 0 : n === "right" ? t.width : n, r = i === "top" ? 0 : i === "center" ? t.height / 2 : i === "bottom" ? t.height : i;
    return wi({
      x: a,
      y: r
    }, t);
  }
  return wi({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const ds = {
  static: Zc,
  // specific viewport position, usually centered
  connected: Kc
  // connected to a certain element
}, qc = H({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in ds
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
function Xc(e, t) {
  const n = W({}), i = W();
  Le && Qt(() => !!(t.isActive.value && e.locationStrategy), (s) => {
    var l, u;
    re(() => e.locationStrategy, s), at(() => {
      window.removeEventListener("resize", a), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", o), i.value = void 0;
    }), window.addEventListener("resize", a, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", o, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? i.value = (l = e.locationStrategy(t, e, n)) == null ? void 0 : l.updateLocation : i.value = (u = ds[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
  });
  function a(s) {
    var l;
    (l = i.value) == null || l.call(i, s);
  }
  function r(s) {
    var l;
    (l = i.value) == null || l.call(i, s);
  }
  function o(s) {
    var l;
    (l = i.value) == null || l.call(i, s);
  }
  return {
    contentStyles: n,
    updateLocation: i
  };
}
function Zc() {
}
function Yc(e, t) {
  const n = Ca(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Kc(e, t, n) {
  (Array.isArray(e.target.value) || pu(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: a,
    preferredOrigin: r
  } = _a(() => {
    const v = Mi(t.location, e.isRtl.value), p = t.origin === "overlap" ? v : t.origin === "auto" ? mi(v) : Mi(t.origin, e.isRtl.value);
    return v.side === p.side && v.align === bi(p).align ? {
      preferredAnchor: rr(v),
      preferredOrigin: rr(p)
    } : {
      preferredAnchor: v,
      preferredOrigin: p
    };
  }), [o, s, l, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((v) => E(() => {
    const p = parseFloat(t[v]);
    return isNaN(p) ? 1 / 0 : p;
  })), c = E(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const v = t.offset.split(" ").map(parseFloat);
      return v.length < 2 && v.push(0), v;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const h = new Rl(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((p) => {
      p !== f && h.clear(), requestAnimationFrame((y) => {
        f = y;
      });
    }), h.isFull) {
      const p = h.values();
      if (yn(p.at(-1), p.at(-3)))
        return;
    }
    const v = b();
    v && h.push(v.flipped);
  });
  re([e.target, e.contentEl], (v, p) => {
    let [y, S] = v, [P, w] = p;
    P && !Array.isArray(P) && m.unobserve(P), y && !Array.isArray(y) && m.observe(y), w && m.unobserve(w), S && m.observe(S);
  }, {
    immediate: !0
  }), at(() => {
    m.disconnect();
  });
  let g = new lt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function b() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = Co(e.target.value));
    const v = Yc(e.contentEl.value, e.isRtl.value), p = Mn(e.contentEl.value), y = 12;
    p.length || (p.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (v.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), v.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = p.reduce((A, I) => {
      const L = Ul(I);
      return A ? new lt({
        x: Math.max(A.left, L.left),
        y: Math.max(A.top, L.top),
        width: Math.min(A.right, L.right) - Math.max(A.left, L.left),
        height: Math.min(A.bottom, L.bottom) - Math.max(A.top, L.top)
      }) : L;
    }, void 0);
    S.x += y, S.y += y, S.width -= y * 2, S.height -= y * 2;
    let P = {
      anchor: a.value,
      origin: r.value
    };
    function w(A) {
      const I = new lt(v), L = xr(A.anchor, g), N = xr(A.origin, I);
      let {
        x: z,
        y: te
      } = Wc(L, N);
      switch (A.anchor.side) {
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
      switch (A.anchor.align) {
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
      return I.x += z, I.y += te, I.width = Math.min(I.width, l.value), I.height = Math.min(I.height, u.value), {
        overflows: sr(I, S),
        x: z,
        y: te
      };
    }
    let T = 0, x = 0;
    const O = {
      x: 0,
      y: 0
    }, D = {
      x: !1,
      y: !1
    };
    let V = -1;
    for (; ; ) {
      if (V++ > 10) {
        Eo("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: A,
        y: I,
        overflows: L
      } = w(P);
      T += A, x += I, v.x += A, v.y += I;
      {
        const N = or(P.anchor), z = L.x.before || L.x.after, te = L.y.before || L.y.after;
        let ge = !1;
        if (["x", "y"].forEach((J) => {
          if (J === "x" && z && !D.x || J === "y" && te && !D.y) {
            const ve = {
              anchor: {
                ...P.anchor
              },
              origin: {
                ...P.origin
              }
            }, le = J === "x" ? N === "y" ? bi : mi : N === "y" ? mi : bi;
            ve.anchor = le(ve.anchor), ve.origin = le(ve.origin);
            const {
              overflows: K
            } = w(ve);
            (K[J].before <= L[J].before && K[J].after <= L[J].after || K[J].before + K[J].after < (L[J].before + L[J].after) / 2) && (P = ve, ge = D[J] = !0);
          }
        }), ge) continue;
      }
      L.x.before && (T += L.x.before, v.x += L.x.before), L.x.after && (T -= L.x.after, v.x -= L.x.after), L.y.before && (x += L.y.before, v.y += L.y.before), L.y.after && (x -= L.y.after, v.y -= L.y.after);
      {
        const N = sr(v, S);
        O.x = S.width - N.x.before - N.x.after, O.y = S.height - N.y.before - N.y.after, T += N.x.before, v.x += N.x.before, x += N.y.before, v.y += N.y.before;
      }
      break;
    }
    const _ = or(P.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${P.anchor.side} ${P.anchor.align}`,
      transformOrigin: `${P.origin.side} ${P.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: X(Si(x)),
      left: e.isRtl.value ? void 0 : X(Si(T)),
      right: e.isRtl.value ? X(Si(-T)) : void 0,
      minWidth: X(_ === "y" ? Math.min(o.value, g.width) : o.value),
      maxWidth: X(Pr(qe(O.x, o.value === 1 / 0 ? 0 : o.value, l.value))),
      maxHeight: X(Pr(qe(O.y, s.value === 1 / 0 ? 0 : s.value, u.value)))
    }), {
      available: O,
      contentBox: v,
      flipped: D
    };
  }
  return re(() => [a.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => b()), Xe(() => {
    const v = b();
    if (!v) return;
    const {
      available: p,
      contentBox: y
    } = v;
    y.height > p.y && requestAnimationFrame(() => {
      b(), requestAnimationFrame(() => {
        b();
      });
    });
  }), {
    updateLocation: b
  };
}
function Si(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function Pr(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let Wi = !0;
const Gn = [];
function Jc(e) {
  !Wi || Gn.length ? (Gn.push(e), qi()) : (Wi = !1, e(), qi());
}
let Ar = -1;
function qi() {
  cancelAnimationFrame(Ar), Ar = requestAnimationFrame(() => {
    const e = Gn.shift();
    e && e(), Gn.length ? qi() : Wi = !0;
  });
}
const Tn = {
  none: null,
  close: td,
  block: nd,
  reposition: id
}, Qc = H({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Tn
  }
}, "VOverlay-scroll-strategies");
function ed(e, t) {
  if (!Le) return;
  let n;
  an(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = ba(), await new Promise((i) => setTimeout(i)), n.active && n.run(() => {
      var i;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (i = Tn[e.scrollStrategy]) == null || i.call(Tn, t, e, n);
    }));
  }), at(() => {
    n == null || n.stop();
  });
}
function td(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  fs(e.targetEl.value ?? e.contentEl.value, t);
}
function nd(e, t) {
  var o;
  const n = (o = e.root.value) == null ? void 0 : o.offsetParent, i = [.../* @__PURE__ */ new Set([...Mn(e.targetEl.value, t.contained ? n : void 0), ...Mn(e.contentEl.value, t.contained ? n : void 0)])].filter((s) => !s.classList.contains("v-overlay-scroll-blocked")), a = window.innerWidth - document.documentElement.offsetWidth, r = ((s) => Pa(s) && s)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), i.forEach((s, l) => {
    s.style.setProperty("--v-body-scroll-x", X(-s.scrollLeft)), s.style.setProperty("--v-body-scroll-y", X(-s.scrollTop)), s !== document.documentElement && s.style.setProperty("--v-scrollbar-offset", X(a)), s.classList.add("v-overlay-scroll-blocked");
  }), at(() => {
    i.forEach((s, l) => {
      const u = parseFloat(s.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(s.style.getPropertyValue("--v-body-scroll-y")), d = s.style.scrollBehavior;
      s.style.scrollBehavior = "auto", s.style.removeProperty("--v-body-scroll-x"), s.style.removeProperty("--v-body-scroll-y"), s.style.removeProperty("--v-scrollbar-offset"), s.classList.remove("v-overlay-scroll-blocked"), s.scrollLeft = -u, s.scrollTop = -c, s.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function id(e, t, n) {
  let i = !1, a = -1, r = -1;
  function o(s) {
    Jc(() => {
      var c, d;
      const l = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, s), i = (performance.now() - l) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (s) => s() : requestIdleCallback)(() => {
    n.run(() => {
      fs(e.targetEl.value ?? e.contentEl.value, (s) => {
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
function fs(e, t) {
  const n = [document, ...Mn(e)];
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
const Xi = Symbol.for("vuetify:v-menu"), ad = H({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function rd(e, t) {
  let n = () => {
  };
  function i(o) {
    n == null || n();
    const s = Number(o ? e.openDelay : e.closeDelay);
    return new Promise((l) => {
      n = Ml(s, () => {
        t == null || t(o), l(o);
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
const od = H({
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
  ...ad()
}, "VOverlay-activator");
function sd(e, t) {
  let {
    isActive: n,
    isTop: i,
    contentEl: a
  } = t;
  const r = Ae("useActivator"), o = W();
  let s = !1, l = !1, u = !0;
  const c = E(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = E(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: h
  } = rd(e, (x) => {
    x === (e.openOnHover && s || c.value && l) && !(e.openOnHover && n.value && !i.value) && (n.value !== x && (u = !0), n.value = x);
  }), m = W(), g = {
    onClick: (x) => {
      x.stopPropagation(), o.value = x.currentTarget || x.target, n.value || (m.value = [x.clientX, x.clientY]), n.value = !n.value;
    },
    onMouseenter: (x) => {
      var O;
      (O = x.sourceCapabilities) != null && O.firesTouchEvents || (s = !0, o.value = x.currentTarget || x.target, f());
    },
    onMouseleave: (x) => {
      s = !1, h();
    },
    onFocus: (x) => {
      Hl(x.target, ":focus-visible") !== !1 && (l = !0, x.stopPropagation(), o.value = x.currentTarget || x.target, f());
    },
    onBlur: (x) => {
      l = !1, x.stopPropagation(), h();
    }
  }, b = E(() => {
    const x = {};
    return d.value && (x.onClick = g.onClick), e.openOnHover && (x.onMouseenter = g.onMouseenter, x.onMouseleave = g.onMouseleave), c.value && (x.onFocus = g.onFocus, x.onBlur = g.onBlur), x;
  }), v = E(() => {
    const x = {};
    if (e.openOnHover && (x.onMouseenter = () => {
      s = !0, f();
    }, x.onMouseleave = () => {
      s = !1, h();
    }), c.value && (x.onFocusin = () => {
      l = !0, f();
    }, x.onFocusout = () => {
      l = !1, h();
    }), e.closeOnContentClick) {
      const O = _e(Xi, null);
      x.onClick = () => {
        n.value = !1, O == null || O.closeParents();
      };
    }
    return x;
  }), p = E(() => {
    const x = {};
    return e.openOnHover && (x.onMouseenter = () => {
      u && (s = !0, u = !1, f());
    }, x.onMouseleave = () => {
      s = !1, h();
    }), x;
  });
  re(i, (x) => {
    var O;
    x && (e.openOnHover && !s && (!c.value || !l) || c.value && !l && (!e.openOnHover || !s)) && !((O = a.value) != null && O.contains(document.activeElement)) && (n.value = !1);
  }), re(n, (x) => {
    x || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const y = Hi();
  an(() => {
    y.value && Xe(() => {
      o.value = y.el;
    });
  });
  const S = Hi(), P = E(() => e.target === "cursor" && m.value ? m.value : S.value ? S.el : vs(e.target, r) || o.value), w = E(() => Array.isArray(P.value) ? void 0 : P.value);
  let T;
  return re(() => !!e.activator, (x) => {
    x && Le ? (T = ba(), T.run(() => {
      ld(e, r, {
        activatorEl: o,
        activatorEvents: b
      });
    })) : T && T.stop();
  }, {
    flush: "post",
    immediate: !0
  }), at(() => {
    T == null || T.stop();
  }), {
    activatorEl: o,
    activatorRef: y,
    target: P,
    targetEl: w,
    targetRef: S,
    activatorEvents: b,
    contentEvents: v,
    scrimEvents: p
  };
}
function ld(e, t, n) {
  let {
    activatorEl: i,
    activatorEvents: a
  } = n;
  re(() => e.activator, (l, u) => {
    if (u && l !== u) {
      const c = s(u);
      c && o(c);
    }
    l && Xe(() => r());
  }, {
    immediate: !0
  }), re(() => e.activatorProps, () => {
    r();
  }), at(() => {
    o();
  });
  function r() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    l && Gl(l, ie(a.value, u));
  }
  function o() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : s(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    l && jl(l, ie(a.value, u));
  }
  function s() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = vs(l, t);
    return i.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, i.value;
  }
}
function vs(e, t) {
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
function ud() {
  if (!Le) return he(!1);
  const {
    ssr: e
  } = yc();
  if (e) {
    const t = he(!1);
    return Bt(() => {
      t.value = !0;
    }), t;
  } else
    return he(!0);
}
const cd = H({
  eager: Boolean
}, "lazy");
function dd(e, t) {
  const n = he(!1), i = R(() => n.value || e.eager || t.value);
  re(t, () => n.value = !0);
  function a() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: i,
    onAfterLeave: a
  };
}
function $a() {
  const t = Ae("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const Tr = Symbol.for("vuetify:stack"), cn = Jt([]);
function fd(e, t, n) {
  const i = Ae("useStack"), a = !n, r = _e(Tr, void 0), o = Jt({
    activeChildren: /* @__PURE__ */ new Set()
  });
  Je(Tr, o);
  const s = he(Number(yt(t)));
  Qt(e, () => {
    var d;
    const c = (d = cn.at(-1)) == null ? void 0 : d[1];
    s.value = c ? c + 10 : Number(yt(t)), a && cn.push([i.uid, s.value]), r == null || r.activeChildren.add(i.uid), at(() => {
      if (a) {
        const f = Ee(cn).findIndex((h) => h[0] === i.uid);
        cn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(i.uid);
    });
  });
  const l = he(!0);
  a && an(() => {
    var d;
    const c = ((d = cn.at(-1)) == null ? void 0 : d[0]) === i.uid;
    setTimeout(() => l.value = c);
  });
  const u = R(() => !o.activeChildren.size);
  return {
    globalTop: ma(l),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: s.value
    }))
  };
}
function vd(e) {
  return {
    teleportTarget: E(() => {
      const n = e();
      if (n === !0 || !Le) return;
      const i = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (i == null) {
        Yn(`Unable to locate target ${n}`);
        return;
      }
      let a = [...i.children].find((r) => r.matches(".v-overlay-container"));
      return a || (a = document.createElement("div"), a.className = "v-overlay-container", i.appendChild(a)), a;
    })
  };
}
function hd() {
  return !0;
}
function hs(e, t, n) {
  if (!e || gs(e, n) === !1) return !1;
  const i = To(t);
  if (typeof ShadowRoot < "u" && i instanceof ShadowRoot && i.host === e.target) return !1;
  const a = (typeof n.value == "object" && n.value.include || (() => []))();
  return a.push(t), !a.some((r) => r == null ? void 0 : r.contains(e.target));
}
function gs(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || hd)(e);
}
function gd(e, t, n) {
  const i = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && hs(e, t, n) && setTimeout(() => {
    gs(e, n) && i && i(e);
  }, 0);
}
function Br(e, t) {
  const n = To(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const Ir = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (a) => gd(a, e, t), i = (a) => {
      e._clickOutside.lastMousedownWasOutside = hs(a, e, t);
    };
    Br(e, (a) => {
      a.addEventListener("click", n, !0), a.addEventListener("mousedown", i, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: i
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (Br(e, (n) => {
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
function md(e) {
  const {
    modelValue: t,
    color: n,
    ...i
  } = e;
  return k(Ut, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && C("div", ie({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, i), null)]
  });
}
const Ua = H({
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
  ...od(),
  ...se(),
  ...St(),
  ...cd(),
  ...qc(),
  ...Qc(),
  ...Ne(),
  ...Qn()
}, "VOverlay"), jn = Q()({
  name: "VOverlay",
  directives: {
    vClickOutside: Ir
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...Ua()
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
    const r = Ae("VOverlay"), o = W(), s = W(), l = W(), u = Me(e, "modelValue"), c = E({
      get: () => u.value,
      set: (M) => {
        M && e.disabled || (u.value = M);
      }
    }), {
      themeClasses: d
    } = De(e), {
      rtlClasses: f,
      isRtl: h
    } = vt(), {
      hasContent: m,
      onAfterLeave: g
    } = dd(e, c), b = Ye(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: v,
      localTop: p,
      stackStyles: y
    } = fd(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: S,
      activatorRef: P,
      target: w,
      targetEl: T,
      targetRef: x,
      activatorEvents: O,
      contentEvents: D,
      scrimEvents: V
    } = sd(e, {
      isActive: c,
      isTop: p,
      contentEl: l
    }), {
      teleportTarget: _
    } = vd(() => {
      var Ce, $e, et;
      const M = e.attach || e.contained;
      if (M) return M;
      const de = ((Ce = S == null ? void 0 : S.value) == null ? void 0 : Ce.getRootNode()) || ((et = ($e = r.proxy) == null ? void 0 : $e.$el) == null ? void 0 : et.getRootNode());
      return de instanceof ShadowRoot ? de : !1;
    }), {
      dimensionStyles: A
    } = _t(e), I = ud(), {
      scopeId: L
    } = $a();
    re(() => e.disabled, (M) => {
      M && (c.value = !1);
    });
    const {
      contentStyles: N,
      updateLocation: z
    } = Xc(e, {
      isRtl: h,
      contentEl: l,
      target: w,
      isActive: c
    });
    ed(e, {
      root: o,
      contentEl: l,
      targetEl: T,
      isActive: c,
      updateLocation: z
    });
    function te(M) {
      a("click:outside", M), e.persistent ? Z() : c.value = !1;
    }
    function ge(M) {
      return c.value && v.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || M.target === s.value || M instanceof MouseEvent && M.shadowTarget === s.value);
    }
    Le && re(c, (M) => {
      M ? window.addEventListener("keydown", J) : window.removeEventListener("keydown", J);
    }, {
      immediate: !0
    }), Qe(() => {
      Le && window.removeEventListener("keydown", J);
    });
    function J(M) {
      var de, Ce, $e;
      M.key === "Escape" && v.value && ((de = l.value) != null && de.contains(document.activeElement) || a("keydown", M), e.persistent ? Z() : (c.value = !1, (Ce = l.value) != null && Ce.contains(document.activeElement) && (($e = S.value) == null || $e.focus())));
    }
    function ve(M) {
      M.key === "Escape" && !v.value || a("keydown", M);
    }
    const le = Qu();
    Qt(() => e.closeOnBack, () => {
      ec(le, (M) => {
        v.value && c.value ? (M(!1), e.persistent ? Z() : c.value = !1) : M();
      });
    });
    const K = W();
    re(() => c.value && (e.absolute || e.contained) && _.value == null, (M) => {
      if (M) {
        const de = mu(o.value);
        de && de !== document.scrollingElement && (K.value = de.scrollTop);
      }
    });
    function Z() {
      e.noClickAnimation || l.value && Yt(l.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: Hn
      });
    }
    function ce() {
      a("afterEnter");
    }
    function $() {
      g(), a("afterLeave");
    }
    return ee(() => {
      var M;
      return C(we, null, [(M = n.activator) == null ? void 0 : M.call(n, {
        isActive: c.value,
        targetRef: x,
        props: ie({
          ref: P
        }, O.value, e.activatorProps)
      }), I.value && m.value && k(yl, {
        disabled: !_.value,
        to: _.value
      }, {
        default: () => [C("div", ie({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [y.value, {
            "--v-overlay-opacity": e.opacity,
            top: X(K.value)
          }, e.style],
          ref: o,
          onKeydown: ve
        }, L, i), [k(md, ie({
          color: b,
          modelValue: c.value && !!e.scrim,
          ref: s
        }, V.value), null), k(kt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: w.value,
          onAfterEnter: ce,
          onAfterLeave: $
        }, {
          default: () => {
            var de;
            return [ze(C("div", ie({
              ref: l,
              class: ["v-overlay__content", e.contentClass],
              style: [A.value, N.value]
            }, D.value, e.contentProps), [(de = n.default) == null ? void 0 : de.call(n, {
              isActive: c
            })]), [[on, c.value], [Ir, {
              handler: te,
              closeConditional: ge,
              include: () => [S.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: S,
      scrimEl: s,
      target: w,
      animateClick: Z,
      contentEl: l,
      globalTop: v,
      localTop: p,
      updateLocation: z
    };
  }
}), _i = Symbol("Forwarded refs");
function Ci(e, t) {
  let n = e;
  for (; n; ) {
    const i = Reflect.getOwnPropertyDescriptor(n, t);
    if (i) return i;
    n = Object.getPrototypeOf(n);
  }
}
function Ga(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  return e[_i] = n, new Proxy(e, {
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
        for (const l of n) {
          if (!l.value) continue;
          const u = Ci(l.value, r) ?? ("_" in l.value ? Ci((s = l.value._) == null ? void 0 : s.setupState, r) : void 0);
          if (u) return u;
        }
        for (const l of n) {
          const u = l.value && l.value[_i];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Ci(d.value, r);
            if (f) return f;
            const h = d.value && d.value[_i];
            h && c.push(...h);
          }
        }
      }
    }
  });
}
const bd = H({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...Jn(Ua({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: _u
    }
  }), ["absolute"])
}, "VMenu"), ms = Q()({
  name: "VMenu",
  props: bd(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Me(e, "modelValue"), {
      scopeId: a
    } = $a(), {
      isRtl: r
    } = vt(), o = sn(), s = R(() => e.id || `v-menu-${o}`), l = W(), u = _e(Xi, null), c = he(/* @__PURE__ */ new Set());
    Je(Xi, {
      register() {
        c.value.add(o);
      },
      unregister() {
        c.value.delete(o);
      },
      closeParents(b) {
        setTimeout(() => {
          var v;
          !c.value.size && !e.persistent && (b == null || (v = l.value) != null && v.contentEl && !Fl(b, l.value.contentEl)) && (i.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), Qe(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), wl(() => i.value = !1);
    async function d(b) {
      var y, S, P;
      const v = b.relatedTarget, p = b.target;
      await Xe(), i.value && v !== p && ((y = l.value) != null && y.contentEl) && // We're the topmost menu
      ((S = l.value) != null && S.globalTop) && // It isn't the document or the menu body
      ![document, l.value.contentEl].includes(p) && // It isn't inside the menu body
      !l.value.contentEl.contains(p) && ((P = Vi(l.value.contentEl)[0]) == null || P.focus());
    }
    re(i, (b) => {
      b ? (u == null || u.register(), Le && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Le && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(b) {
      u == null || u.closeParents(b);
    }
    function h(b) {
      var v, p, y, S, P;
      if (!e.disabled)
        if (b.key === "Tab" || b.key === "Enter" && !e.closeOnContentClick) {
          if (b.key === "Enter" && (b.target instanceof HTMLTextAreaElement || b.target instanceof HTMLInputElement && b.target.closest("form"))) return;
          b.key === "Enter" && b.preventDefault(), So(Vi((v = l.value) == null ? void 0 : v.contentEl, !1), b.shiftKey ? "prev" : "next", (T) => T.tabIndex >= 0) || (i.value = !1, (y = (p = l.value) == null ? void 0 : p.activatorEl) == null || y.focus());
        } else e.submenu && b.key === (r.value ? "ArrowRight" : "ArrowLeft") && (i.value = !1, (P = (S = l.value) == null ? void 0 : S.activatorEl) == null || P.focus());
    }
    function m(b) {
      var p;
      if (e.disabled) return;
      const v = (p = l.value) == null ? void 0 : p.contentEl;
      v && i.value ? b.key === "ArrowDown" ? (b.preventDefault(), b.stopImmediatePropagation(), vn(v, "next")) : b.key === "ArrowUp" ? (b.preventDefault(), b.stopImmediatePropagation(), vn(v, "prev")) : e.submenu && (b.key === (r.value ? "ArrowRight" : "ArrowLeft") ? i.value = !1 : b.key === (r.value ? "ArrowLeft" : "ArrowRight") && (b.preventDefault(), vn(v, "first"))) : (e.submenu ? b.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(b.key)) && (i.value = !0, b.preventDefault(), setTimeout(() => setTimeout(() => m(b))));
    }
    const g = E(() => ie({
      "aria-haspopup": "menu",
      "aria-expanded": String(i.value),
      "aria-controls": s.value,
      onKeydown: m
    }, e.activatorProps));
    return ee(() => {
      const b = jn.filterProps(e);
      return k(jn, ie({
        ref: l,
        id: s.value,
        class: ["v-menu", e.class],
        style: e.style
      }, b, {
        modelValue: i.value,
        "onUpdate:modelValue": (v) => i.value = v,
        absolute: !0,
        activatorProps: g.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: h
      }, a), {
        activator: n.activator,
        default: function() {
          for (var v = arguments.length, p = new Array(v), y = 0; y < v; y++)
            p[y] = arguments[y];
          return k(je, {
            root: "VMenu"
          }, {
            default: () => {
              var S;
              return [(S = n.default) == null ? void 0 : S.call(n, ...p)];
            }
          });
        }
      });
    }), Ga({
      id: s,
      ΨopenChildren: c
    }, l);
  }
}), pd = H({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...se(),
  ...Qn({
    transition: {
      component: Ro
    }
  })
}, "VCounter"), yd = Q()({
  name: "VCounter",
  functional: !0,
  props: pd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ee(() => k(kt, {
      transition: e.transition
    }, {
      default: () => [ze(C("div", {
        class: F(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: q(e.style)
      }, [n.default ? n.default({
        counter: i.value,
        max: e.max,
        value: e.value
      }) : i.value]), [[on, e.active]])]
    })), {};
  }
}), wd = H({
  floating: Boolean,
  ...se()
}, "VFieldLabel"), xn = Q()({
  name: "VFieldLabel",
  props: wd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => k(Qo, {
      class: F(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: q(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), Sd = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], bs = H({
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
    validator: (e) => Sd.includes(e)
  },
  "onClick:clear": Ze(),
  "onClick:appendInner": Ze(),
  "onClick:prependInner": Ze(),
  ...se(),
  ...Ta(),
  ...rt(),
  ...Ne()
}, "VField"), Lr = Q()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...Va(),
    ...bs()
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
    } = De(e), {
      loaderClasses: o
    } = Ba(e), {
      focusClasses: s,
      isFocused: l,
      focus: u,
      blur: c
    } = Ha(e), {
      InputIcon: d
    } = es(e), {
      roundedClasses: f
    } = ot(e), {
      rtlClasses: h
    } = vt(), m = R(() => e.dirty || e.active), g = R(() => !!(e.label || a.label)), b = R(() => !e.singleLine && g.value), v = sn(), p = E(() => e.id || `input-${v}`), y = R(() => `${p.value}-messages`), S = W(), P = W(), w = W(), T = E(() => ["plain", "underlined"].includes(e.variant)), x = E(() => e.error || e.disabled ? void 0 : m.value && l.value ? e.color : e.baseColor), O = E(() => {
      if (!(!e.iconColor || e.glow && !l.value))
        return e.iconColor === !0 ? x.value : e.iconColor;
    }), {
      backgroundColorClasses: D,
      backgroundColorStyles: V
    } = Ye(() => e.bgColor), {
      textColorClasses: _,
      textColorStyles: A
    } = wt(x);
    re(m, (N) => {
      if (b.value) {
        const z = S.value.$el, te = P.value.$el;
        requestAnimationFrame(() => {
          const ge = Ca(z), J = te.getBoundingClientRect(), ve = J.x - ge.x, le = J.y - ge.y - (ge.height / 2 - J.height / 2), K = J.width / 0.75, Z = Math.abs(K - ge.width) > 1 ? {
            maxWidth: X(K)
          } : void 0, ce = getComputedStyle(z), $ = getComputedStyle(te), M = parseFloat(ce.transitionDuration) * 1e3 || 150, de = parseFloat($.getPropertyValue("--v-field-label-scale")), Ce = $.getPropertyValue("color");
          z.style.visibility = "visible", te.style.visibility = "hidden", Yt(z, {
            transform: `translate(${ve}px, ${le}px) scale(${de})`,
            color: Ce,
            ...Z
          }, {
            duration: M,
            easing: Hn,
            direction: N ? "normal" : "reverse"
          }).finished.then(() => {
            z.style.removeProperty("visibility"), te.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const I = E(() => ({
      isActive: m,
      isFocused: l,
      controlRef: w,
      blur: c,
      focus: u
    }));
    function L(N) {
      N.target !== document.activeElement && N.preventDefault();
    }
    return ee(() => {
      var ve, le, K;
      const N = e.variant === "outlined", z = !!(a["prepend-inner"] || e.prependInnerIcon), te = !!(e.clearable || a.clear) && !e.disabled, ge = !!(a["append-inner"] || e.appendInnerIcon || te), J = () => a.label ? a.label({
        ...I.value,
        label: e.label,
        props: {
          for: p.value
        }
      }) : e.label;
      return C("div", ie({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": ge,
          "v-field--center-affix": e.centerAffix ?? !T.value,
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
          "v-field--no-label": !J(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, D.value, s.value, o.value, f.value, h.value, e.class],
        style: [V.value, e.style],
        onClick: L
      }, n), [C("div", {
        class: "v-field__overlay"
      }, null), k(jo, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: a.loader
      }), z && C("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && k(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: O.value
      }, null), (ve = a["prepend-inner"]) == null ? void 0 : ve.call(a, I.value)]), C("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && b.value && k(xn, {
        key: "floating-label",
        ref: P,
        class: F([_.value]),
        floating: !0,
        for: p.value,
        style: q(A.value)
      }, {
        default: () => [J()]
      }), g.value && k(xn, {
        key: "label",
        ref: S,
        for: p.value
      }, {
        default: () => [J()]
      }), ((le = a.default) == null ? void 0 : le.call(a, {
        ...I.value,
        props: {
          id: p.value,
          class: "v-field__input",
          "aria-describedby": y.value
        },
        focus: u,
        blur: c
      })) ?? C("div", {
        id: p.value,
        class: "v-field__input",
        "aria-describedby": y.value
      }, null)]), te && k(ku, {
        key: "clear"
      }, {
        default: () => [ze(C("div", {
          class: "v-field__clearable",
          onMousedown: (Z) => {
            Z.preventDefault(), Z.stopPropagation();
          }
        }, [k(je, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [a.clear ? a.clear({
            ...I.value,
            props: {
              onFocus: u,
              onBlur: c,
              onClick: e["onClick:clear"],
              tabindex: -1
            }
          }) : k(d, {
            name: "clear",
            onFocus: u,
            onBlur: c,
            tabindex: -1
          }, null)]
        })]), [[on, e.dirty]])]
      }), ge && C("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(K = a["append-inner"]) == null ? void 0 : K.call(a, I.value), e.appendInnerIcon && k(d, {
        key: "append-icon",
        name: "appendInner",
        color: O.value
      }, null)]), C("div", {
        class: F(["v-field__outline", _.value]),
        style: q(A.value)
      }, [N && C(we, null, [C("div", {
        class: "v-field__outline__start"
      }, null), b.value && C("div", {
        class: "v-field__outline__notch"
      }, [k(xn, {
        ref: P,
        floating: !0,
        for: p.value
      }, {
        default: () => [J()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), T.value && b.value && k(xn, {
        ref: P,
        floating: !0,
        for: p.value
      }, {
        default: () => [J()]
      })])]);
    }), {
      controlRef: w,
      fieldIconColor: O
    };
  }
}), _d = ["color", "file", "time", "date", "datetime-local", "week", "month"], Cd = H({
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
  ...Ma(),
  ...bs()
}, "VTextField"), ps = Q()({
  name: "VTextField",
  directives: {
    vIntersect: Fn
  },
  inheritAttrs: !1,
  props: Cd(),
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
    const r = Me(e, "modelValue"), {
      isFocused: o,
      focus: s,
      blur: l
    } = Ha(e), u = E(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = E(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = E(() => ["plain", "underlined"].includes(e.variant));
    function f(w, T) {
      var x, O;
      !e.autofocus || !w || (O = (x = T[0].target) == null ? void 0 : x.focus) == null || O.call(x);
    }
    const h = W(), m = W(), g = W(), b = E(() => _d.includes(e.type) || e.persistentPlaceholder || o.value || e.active);
    function v() {
      o.value || s(), Xe(() => {
        var w;
        g.value !== document.activeElement && ((w = g.value) == null || w.focus());
      });
    }
    function p(w) {
      i("mousedown:control", w), w.target !== g.value && (v(), w.preventDefault());
    }
    function y(w) {
      i("click:control", w);
    }
    function S(w, T) {
      w.stopPropagation(), v(), Xe(() => {
        r.value = null, T(), wo(e["onClick:clear"], w);
      });
    }
    function P(w) {
      var x;
      const T = w.target;
      if (r.value = T.value, (x = e.modelModifiers) != null && x.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const O = [T.selectionStart, T.selectionEnd];
        Xe(() => {
          T.selectionStart = O[0], T.selectionEnd = O[1];
        });
      }
    }
    return ee(() => {
      const w = !!(a.counter || e.counter !== !1 && e.counter != null), T = !!(w || a.details), [x, O] = Ol(n), {
        modelValue: D,
        ...V
      } = Un.filterProps(e), _ = Lr.filterProps(e);
      return k(Un, ie({
        ref: h,
        modelValue: r.value,
        "onUpdate:modelValue": (A) => r.value = A,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, x, V, {
        centerAffix: !d.value,
        focused: o.value
      }), {
        ...a,
        default: (A) => {
          let {
            id: I,
            isDisabled: L,
            isDirty: N,
            isReadonly: z,
            isValid: te,
            reset: ge
          } = A;
          return k(Lr, ie({
            ref: m,
            onMousedown: p,
            onClick: y,
            "onClick:clear": (J) => S(J, ge),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, _, {
            id: I.value,
            active: b.value || N.value,
            dirty: N.value || e.dirty,
            disabled: L.value,
            focused: o.value,
            error: te.value === !1
          }), {
            ...a,
            default: (J) => {
              let {
                props: {
                  class: ve,
                  ...le
                }
              } = J;
              const K = ze(C("input", ie({
                ref: g,
                value: r.value,
                onInput: P,
                autofocus: e.autofocus,
                readonly: z.value,
                disabled: L.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: v,
                onBlur: l
              }, le, O), null), [[Fn, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return C(we, null, [e.prefix && C("span", {
                class: "v-text-field__prefix"
              }, [C("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), a.default ? C("div", {
                class: F(ve),
                "data-no-activator": ""
              }, [a.default(), K]) : Sl(K, {
                class: ve
              }), e.suffix && C("span", {
                class: "v-text-field__suffix"
              }, [C("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: T ? (A) => {
          var I;
          return C(we, null, [(I = a.details) == null ? void 0 : I.call(a, A), w && C(we, null, [C("span", null, null), k(yd, {
            active: e.persistentCounter || o.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, a.counter)])]);
        } : void 0
      });
    }), Ga({}, h, m, g);
  }
}), Ed = Q()({
  name: "VCardActions",
  props: se(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Sn({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ee(() => {
      var i;
      return C("div", {
        class: F(["v-card-actions", e.class]),
        style: q(e.style)
      }, [(i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
}), kd = H({
  opacity: [Number, String],
  ...se(),
  ...Ve()
}, "VCardSubtitle"), xd = Q()({
  name: "VCardSubtitle",
  props: kd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => k(e.tag, {
      class: F(["v-card-subtitle", e.class]),
      style: q([{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Pd = xa("v-card-title"), Ad = H({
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
  ...se(),
  ...Ot()
}, "VCardItem"), Td = Q()({
  name: "VCardItem",
  props: Ad(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => {
      var u;
      const i = !!(e.prependAvatar || e.prependIcon), a = !!(i || n.prepend), r = !!(e.appendAvatar || e.appendIcon), o = !!(r || n.append), s = !!(e.title != null || n.title), l = !!(e.subtitle != null || n.subtitle);
      return C("div", {
        class: F(["v-card-item", e.class]),
        style: q(e.style)
      }, [a && C("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? k(je, {
        key: "prepend-defaults",
        disabled: !i,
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
      }, n.prepend) : C(we, null, [e.prependAvatar && k($n, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && k(Pe, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), C("div", {
        class: "v-card-item__content"
      }, [s && k(Pd, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? fe(e.title)];
        }
      }), l && k(xd, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? fe(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), o && C("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? k(je, {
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
      }, n.append) : C(we, null, [e.appendIcon && k(Pe, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && k($n, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), Bd = H({
  opacity: [Number, String],
  ...se(),
  ...Ve()
}, "VCardText"), ys = Q()({
  name: "VCardText",
  props: Bd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ee(() => k(e.tag, {
      class: F(["v-card-text", e.class]),
      style: q([{
        "--v-card-text-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Id = H({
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
  ...Gt(),
  ...se(),
  ...Ot(),
  ...St(),
  ...It(),
  ...Ta(),
  ...ri(),
  ...Ia(),
  ...rt(),
  ...Na(),
  ...Ve(),
  ...Ne(),
  ...ln({
    variant: "elevated"
  })
}, "VCard"), Ld = Q()({
  name: "VCard",
  directives: {
    vRipple: At
  },
  props: Id(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = De(e), {
      borderClasses: r
    } = jt(e), {
      colorClasses: o,
      colorStyles: s,
      variantClasses: l
    } = ti(e), {
      densityClasses: u
    } = zt(e), {
      dimensionStyles: c
    } = _t(e), {
      elevationClasses: d
    } = Lt(e), {
      loaderClasses: f
    } = Ba(e), {
      locationStyles: h
    } = oi(e), {
      positionClasses: m
    } = La(e), {
      roundedClasses: g
    } = ot(e), b = Oa(e, n);
    return ee(() => {
      const v = e.link !== !1 && b.isLink.value, p = !e.disabled && e.link !== !1 && (e.link || b.isClickable.value), y = v ? "a" : e.tag, S = !!(i.title || e.title != null), P = !!(i.subtitle || e.subtitle != null), w = S || P, T = !!(i.append || e.appendAvatar || e.appendIcon), x = !!(i.prepend || e.prependAvatar || e.prependIcon), O = !!(i.image || e.image), D = w || x || T, V = !!(i.text || e.text != null);
      return ze(k(y, ie({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": p
        }, a.value, r.value, o.value, u.value, d.value, f.value, m.value, g.value, l.value, e.class],
        style: [s.value, c.value, h.value, e.style],
        onClick: p && b.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, b.linkProps), {
        default: () => {
          var _;
          return [O && C("div", {
            key: "image",
            class: "v-card__image"
          }, [i.image ? k(je, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, i.image) : k(Mo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), k(jo, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: i.loader
          }), D && k(Td, {
            key: "item",
            prependAvatar: e.prependAvatar,
            prependIcon: e.prependIcon,
            title: e.title,
            subtitle: e.subtitle,
            appendAvatar: e.appendAvatar,
            appendIcon: e.appendIcon
          }, {
            default: i.item,
            prepend: i.prepend,
            title: i.title,
            subtitle: i.subtitle,
            append: i.append
          }), V && k(ys, {
            key: "text"
          }, {
            default: () => {
              var A;
              return [((A = i.text) == null ? void 0 : A.call(i)) ?? e.text];
            }
          }), (_ = i.default) == null ? void 0 : _.call(i), i.actions && k(Ed, null, {
            default: i.actions
          }), ei(p, "v-card")];
        }
      }), [[At, p && e.ripple]]);
    }), {};
  }
}), Od = H({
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
  ...se()
}, "VColorPickerCanvas"), Nd = ft({
  name: "VColorPickerCanvas",
  props: Od(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = he(!1), a = W(), r = he(parseFloat(e.width)), o = he(parseFloat(e.height)), s = W({
      x: 0,
      y: 0
    }), l = E({
      get: () => s.value,
      set(b) {
        var y, S;
        if (!a.value) return;
        const {
          x: v,
          y: p
        } = b;
        s.value = b, n("update:color", {
          h: ((y = e.color) == null ? void 0 : y.h) ?? 0,
          s: qe(v, 0, r.value) / r.value,
          v: 1 - qe(p, 0, o.value) / o.value,
          a: ((S = e.color) == null ? void 0 : S.a) ?? 1
        });
      }
    }), u = E(() => {
      const {
        x: b,
        y: v
      } = l.value, p = parseInt(e.dotSize, 10) / 2;
      return {
        width: X(e.dotSize),
        height: X(e.dotSize),
        transform: `translate(${X(b - p)}, ${X(v - p)})`
      };
    }), {
      resizeRef: c
    } = Bo((b) => {
      var y;
      if (!((y = c.el) != null && y.offsetParent)) return;
      const {
        width: v,
        height: p
      } = b[0].contentRect;
      r.value = v, o.value = p;
    });
    function d(b, v, p) {
      const {
        left: y,
        top: S,
        width: P,
        height: w
      } = p;
      l.value = {
        x: qe(b - y, 0, P),
        y: qe(v - S, 0, w)
      };
    }
    function f(b) {
      b.type === "mousedown" && b.preventDefault(), !e.disabled && (h(b), window.addEventListener("mousemove", h), window.addEventListener("mouseup", m), window.addEventListener("touchmove", h), window.addEventListener("touchend", m));
    }
    function h(b) {
      if (e.disabled || !a.value) return;
      i.value = !0;
      const v = Vl(b);
      d(v.clientX, v.clientY, a.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", h), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", h), window.removeEventListener("touchend", m);
    }
    function g() {
      var S;
      if (!a.value) return;
      const b = a.value, v = b.getContext("2d");
      if (!v) return;
      const p = v.createLinearGradient(0, 0, b.width, 0);
      p.addColorStop(0, "hsla(0, 0%, 100%, 1)"), p.addColorStop(1, `hsla(${((S = e.color) == null ? void 0 : S.h) ?? 0}, 100%, 50%, 1)`), v.fillStyle = p, v.fillRect(0, 0, b.width, b.height);
      const y = v.createLinearGradient(0, 0, 0, b.height);
      y.addColorStop(0, "hsla(0, 0%, 0%, 0)"), y.addColorStop(1, "hsla(0, 0%, 0%, 1)"), v.fillStyle = y, v.fillRect(0, 0, b.width, b.height);
    }
    return re(() => {
      var b;
      return (b = e.color) == null ? void 0 : b.h;
    }, g, {
      immediate: !0
    }), re(() => [r.value, o.value], (b, v) => {
      g(), s.value = {
        x: l.value.x * b[0] / v[0],
        y: l.value.y * b[1] / v[1]
      };
    }, {
      flush: "post"
    }), re(() => e.color, () => {
      if (i.value) {
        i.value = !1;
        return;
      }
      s.value = e.color ? {
        x: e.color.s * r.value,
        y: (1 - e.color.v) * o.value
      } : {
        x: 0,
        y: 0
      };
    }, {
      deep: !0,
      immediate: !0
    }), Bt(() => g()), ee(() => C("div", {
      ref: c,
      class: F(["v-color-picker-canvas", e.class]),
      style: q(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [C("canvas", {
      ref: a,
      width: r.value,
      height: o.value
    }, null), e.color && C("div", {
      class: F(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: q(u.value)
    }, null)])), {};
  }
});
function Rd(e, t) {
  if (t) {
    const {
      a: n,
      ...i
    } = e;
    return i;
  }
  return e;
}
function Vd(e, t) {
  if (t == null || typeof t == "string") {
    const n = e.a !== 1;
    if (t != null && t.startsWith("rgb(")) {
      const {
        r: a,
        g: r,
        b: o,
        a: s
      } = ut(e);
      return `rgb(${a} ${r} ${o}` + (n ? ` / ${s})` : ")");
    } else if (t != null && t.startsWith("hsl(")) {
      const {
        h: a,
        s: r,
        l: o,
        a: s
      } = Di(e);
      return `hsl(${a} ${Math.round(r * 100)} ${Math.round(o * 100)}` + (n ? ` / ${s})` : ")");
    }
    const i = Ao(e);
    return e.a === 1 ? i.slice(0, 7) : i;
  }
  if (typeof t == "object") {
    let n;
    return Vt(t, ["r", "g", "b"]) ? n = ut(e) : Vt(t, ["h", "s", "l"]) ? n = Di(e) : Vt(t, ["h", "s", "v"]) && (n = e), Rd(n, !Vt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const Kt = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, Zi = {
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
  to: ut,
  from: wn
};
var lo;
const Hd = {
  ...Zi,
  inputs: (lo = Zi.inputs) == null ? void 0 : lo.slice(0, 3)
}, Yi = {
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
  to: Di,
  from: Ea
}, Md = {
  ...Yi,
  inputs: Yi.inputs.slice(0, 3)
}, ws = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: Ao,
  from: su
}, Fd = {
  ...ws,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, $t = {
  rgb: Hd,
  rgba: Zi,
  hsl: Md,
  hsla: Yi,
  hex: Fd,
  hexa: ws
}, Dd = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return C("div", {
    class: "v-color-picker-edit__input"
  }, [C("input", _l(Cl(n)), null), C("span", null, [t])]);
}, $d = H({
  color: Object,
  disabled: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys($t).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys($t),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys($t).includes(t))
  },
  ...se()
}, "VColorPickerEdit"), Ud = ft({
  name: "VColorPickerEdit",
  props: $d(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = E(() => e.modes.map((r) => ({
      ...$t[r],
      name: r
    }))), a = E(() => {
      var s;
      const r = i.value.find((l) => l.name === e.mode);
      if (!r) return [];
      const o = e.color ? r.to(e.color) : null;
      return (s = r.inputs) == null ? void 0 : s.map((l) => {
        let {
          getValue: u,
          getColor: c,
          ...d
        } = l;
        return {
          ...r.inputProps,
          ...d,
          disabled: e.disabled,
          value: o && u(o),
          onChange: (f) => {
            const h = f.target;
            h && n("update:color", r.from(c(o ?? r.to(Kt), h.value)));
          }
        };
      });
    });
    return ee(() => {
      var r;
      return C("div", {
        class: F(["v-color-picker-edit", e.class]),
        style: q(e.style)
      }, [(r = a.value) == null ? void 0 : r.map((o) => k(Dd, o, null)), i.value.length > 1 && k(Ra, {
        icon: "$unfold",
        size: "x-small",
        variant: "plain",
        onClick: () => {
          const o = i.value.findIndex((s) => s.name === e.mode);
          n("update:mode", i.value[(o + 1) % i.value.length].name);
        }
      }, null)]);
    }), {};
  }
}), ja = Symbol.for("vuetify:v-slider");
function Gd(e, t, n) {
  const i = n === "vertical", a = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return i ? r.clientY - (a.top + a.height / 2) : r.clientX - (a.left + a.width / 2);
}
function jd(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const zd = H({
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
  ...rt(),
  ...It({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), Wd = (e) => {
  const t = E(() => parseFloat(e.min)), n = E(() => parseFloat(e.max)), i = E(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), a = E(() => Math.max(tr(i.value), tr(t.value)));
  function r(o) {
    if (o = parseFloat(o), i.value <= 0) return o;
    const s = qe(o, t.value, n.value), l = t.value % i.value;
    let u = Math.round((s - l) / i.value) * i.value + l;
    return s > u && u + i.value > n.value && (u = n.value), parseFloat(Math.min(u, n.value).toFixed(a.value));
  }
  return {
    min: t,
    max: n,
    step: i,
    decimals: a,
    roundValue: r
  };
}, qd = (e) => {
  let {
    props: t,
    steps: n,
    onSliderStart: i,
    onSliderMove: a,
    onSliderEnd: r,
    getActiveThumb: o
  } = e;
  const {
    isRtl: s
  } = vt(), l = R(() => t.reverse), u = E(() => t.direction === "vertical"), c = E(() => u.value !== l.value), {
    min: d,
    max: f,
    step: h,
    decimals: m,
    roundValue: g
  } = n, b = E(() => parseInt(t.thumbSize, 10)), v = E(() => parseInt(t.tickSize, 10)), p = E(() => parseInt(t.trackSize, 10)), y = E(() => (f.value - d.value) / h.value), S = R(() => t.disabled), P = E(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), w = E(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), T = E(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), x = he(!1), O = he(0), D = W(), V = W();
  function _($) {
    var qa;
    const M = (qa = D.value) == null ? void 0 : qa.$el;
    if (!M) return;
    const de = t.direction === "vertical", Ce = de ? "top" : "left", $e = de ? "height" : "width", et = de ? "clientY" : "clientX", {
      [Ce]: Be,
      [$e]: hl
    } = M.getBoundingClientRect(), gl = jd($, et);
    let gi = qe((gl - Be - O.value) / hl) || 0;
    return (de ? c.value : c.value !== s.value) && (gi = 1 - gi), g(d.value + gi * (f.value - d.value));
  }
  const A = ($) => {
    const M = _($);
    M != null && r({
      value: M
    }), x.value = !1, O.value = 0;
  }, I = ($) => {
    const M = _($);
    V.value = o($), V.value && (x.value = !0, V.value.contains($.target) ? O.value = Gd($, V.value, t.direction) : (O.value = 0, M != null && a({
      value: M
    })), M != null && i({
      value: M
    }), Xe(() => {
      var de;
      return (de = V.value) == null ? void 0 : de.focus();
    }));
  }, L = {
    passive: !0,
    capture: !0
  };
  function N($) {
    const M = _($);
    M != null && a({
      value: M
    });
  }
  function z($) {
    $.stopPropagation(), $.preventDefault(), A($), window.removeEventListener("mousemove", N, L), window.removeEventListener("mouseup", z);
  }
  function te($) {
    var M;
    A($), window.removeEventListener("touchmove", N, L), (M = $.target) == null || M.removeEventListener("touchend", te);
  }
  function ge($) {
    var M;
    I($), window.addEventListener("touchmove", N, L), (M = $.target) == null || M.addEventListener("touchend", te, {
      passive: !1
    });
  }
  function J($) {
    $.button === 0 && ($.preventDefault(), I($), window.addEventListener("mousemove", N, L), window.addEventListener("mouseup", z, {
      passive: !1
    }));
  }
  const ve = ($) => {
    const M = ($ - d.value) / (f.value - d.value) * 100;
    return qe(isNaN(M) ? 0 : M, 0, 100);
  }, le = R(() => t.showTicks), K = E(() => le.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map(($) => ({
    value: $,
    position: ve($),
    label: $.toString()
  })) : Object.keys(t.ticks).map(($) => ({
    value: parseFloat($),
    position: ve(parseFloat($)),
    label: t.ticks[$]
  })) : y.value !== 1 / 0 ? Tl(y.value + 1).map(($) => {
    const M = d.value + $ * h.value;
    return {
      value: M,
      position: ve(M)
    };
  }) : [] : []), Z = E(() => K.value.some(($) => {
    let {
      label: M
    } = $;
    return !!M;
  })), ce = {
    activeThumbRef: V,
    color: R(() => t.color),
    decimals: m,
    disabled: S,
    direction: R(() => t.direction),
    elevation: R(() => t.elevation),
    hasLabels: Z,
    isReversed: l,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: x,
    numTicks: y,
    onSliderMousedown: J,
    onSliderTouchstart: ge,
    parsedTicks: K,
    parseMouseMove: _,
    position: ve,
    readonly: R(() => t.readonly),
    rounded: R(() => t.rounded),
    roundValue: g,
    showTicks: le,
    startOffset: O,
    step: h,
    thumbSize: b,
    thumbColor: P,
    thumbLabel: R(() => t.thumbLabel),
    ticks: R(() => t.ticks),
    tickSize: v,
    trackColor: w,
    trackContainerRef: D,
    trackFillColor: T,
    trackSize: p,
    vertical: u
  };
  return Je(ja, ce), ce;
}, Xd = H({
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
  ...se()
}, "VSliderThumb"), Zd = Q()({
  name: "VSliderThumb",
  directives: {
    vRipple: At
  },
  props: Xd(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: i
    } = t;
    const a = _e(ja), {
      isRtl: r,
      rtlClasses: o
    } = vt();
    if (!a) throw new Error("[Vuetify] v-slider-thumb must be used inside v-slider or v-range-slider");
    const {
      min: s,
      max: l,
      thumbColor: u,
      step: c,
      disabled: d,
      thumbSize: f,
      thumbLabel: h,
      direction: m,
      isReversed: g,
      vertical: b,
      readonly: v,
      elevation: p,
      mousePressed: y,
      decimals: S,
      indexFromEnd: P
    } = a, w = E(() => d.value ? void 0 : p.value), {
      elevationClasses: T
    } = Lt(w), {
      textColorClasses: x,
      textColorStyles: O
    } = wt(u), {
      pageup: D,
      pagedown: V,
      end: _,
      home: A,
      left: I,
      right: L,
      down: N,
      up: z
    } = Il, te = [D, V, _, A, I, L, N, z], ge = E(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function J(le, K) {
      if (!te.includes(le.key)) return;
      le.preventDefault();
      const Z = c.value || 0.1, ce = (l.value - s.value) / Z;
      if ([I, L, N, z].includes(le.key)) {
        const M = (b.value ? [r.value ? I : L, g.value ? N : z] : P.value !== r.value ? [I, z] : [L, z]).includes(le.key) ? 1 : -1, de = le.shiftKey ? 2 : le.ctrlKey ? 1 : 0;
        M === -1 && K === l.value && !de && !Number.isInteger(ce) ? K = K - ce % 1 * Z : K = K + M * Z * ge.value[de];
      } else if (le.key === A)
        K = s.value;
      else if (le.key === _)
        K = l.value;
      else {
        const $ = le.key === V ? 1 : -1;
        K = K - $ * Z * (ce > 100 ? ce / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, K));
    }
    function ve(le) {
      const K = J(le, e.modelValue);
      K != null && i("update:modelValue", K);
    }
    return ee(() => {
      const le = X(P.value ? 100 - e.position : e.position, "%");
      return C("div", {
        class: F(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && y.value
        }, e.class, o.value]),
        style: q([{
          "--v-slider-thumb-position": le,
          "--v-slider-thumb-size": X(f.value)
        }, e.style]),
        role: "slider",
        tabindex: d.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": s.value,
        "aria-valuemax": l.value,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!v.value,
        "aria-orientation": m.value,
        onKeydown: v.value ? void 0 : ve
      }, [C("div", {
        class: F(["v-slider-thumb__surface", x.value, T.value]),
        style: {
          ...O.value
        }
      }, null), ze(C("div", {
        class: F(["v-slider-thumb__ripple", x.value]),
        style: q(O.value)
      }, null), [[At, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), k(Cu, {
        origin: "bottom center"
      }, {
        default: () => {
          var K;
          return [ze(C("div", {
            class: "v-slider-thumb__label-container"
          }, [C("div", {
            class: F(["v-slider-thumb__label", x.value])
          }, [C("div", null, [((K = n["thumb-label"]) == null ? void 0 : K.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? S.value : 1)])])]), [[on, h.value && e.focused || h.value === "always"]])];
        }
      })]);
    }), {};
  }
}), Yd = H({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...se()
}, "VSliderTrack"), Kd = Q()({
  name: "VSliderTrack",
  props: Yd(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = _e(ja);
    if (!i) throw new Error("[Vuetify] v-slider-track must be inside v-slider or v-range-slider");
    const {
      color: a,
      parsedTicks: r,
      rounded: o,
      showTicks: s,
      tickSize: l,
      trackColor: u,
      trackFillColor: c,
      trackSize: d,
      vertical: f,
      min: h,
      max: m,
      indexFromEnd: g
    } = i, {
      roundedClasses: b
    } = ot(o), {
      backgroundColorClasses: v,
      backgroundColorStyles: p
    } = Ye(c), {
      backgroundColorClasses: y,
      backgroundColorStyles: S
    } = Ye(u), P = E(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), w = E(() => f.value ? "height" : "width"), T = E(() => ({
      [P.value]: "0%",
      [w.value]: "100%"
    })), x = E(() => e.stop - e.start), O = E(() => ({
      [P.value]: X(e.start, "%"),
      [w.value]: X(x.value, "%")
    })), D = E(() => s.value ? (f.value ? r.value.slice().reverse() : r.value).map((_, A) => {
      var L;
      const I = _.value !== h.value && _.value !== m.value ? X(_.position, "%") : void 0;
      return C("div", {
        key: _.value,
        class: F(["v-slider-track__tick", {
          "v-slider-track__tick--filled": _.position >= e.start && _.position <= e.stop,
          "v-slider-track__tick--first": _.value === h.value,
          "v-slider-track__tick--last": _.value === m.value
        }]),
        style: {
          [P.value]: I
        }
      }, [(_.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((L = n["tick-label"]) == null ? void 0 : L.call(n, {
        tick: _,
        index: A
      })) ?? _.label])]);
    }) : []);
    return ee(() => C("div", {
      class: F(["v-slider-track", b.value, e.class]),
      style: q([{
        "--v-slider-track-size": X(d.value),
        "--v-slider-tick-size": X(l.value)
      }, e.style])
    }, [C("div", {
      class: F(["v-slider-track__background", y.value, {
        "v-slider-track__background--opacity": !!a.value || !c.value
      }]),
      style: {
        ...T.value,
        ...S.value
      }
    }, null), C("div", {
      class: F(["v-slider-track__fill", v.value]),
      style: {
        ...O.value,
        ...p.value
      }
    }, null), s.value && C("div", {
      class: F(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": s.value === "always"
      }])
    }, [D.value])])), {};
  }
}), Jd = H({
  ...Va(),
  ...zd(),
  ...Ma(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), Or = Q()({
  name: "VSlider",
  props: Jd(),
  emits: {
    "update:focused": (e) => !0,
    "update:modelValue": (e) => !0,
    start: (e) => !0,
    end: (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: i
    } = t;
    const a = W(), {
      rtlClasses: r
    } = vt(), o = Wd(e), s = Me(e, "modelValue", void 0, (w) => o.roundValue(w ?? o.min.value)), {
      min: l,
      max: u,
      mousePressed: c,
      roundValue: d,
      onSliderMousedown: f,
      onSliderTouchstart: h,
      trackContainerRef: m,
      position: g,
      hasLabels: b,
      readonly: v
    } = qd({
      props: e,
      steps: o,
      onSliderStart: () => {
        i("start", s.value);
      },
      onSliderEnd: (w) => {
        let {
          value: T
        } = w;
        const x = d(T);
        s.value = x, i("end", x);
      },
      onSliderMove: (w) => {
        let {
          value: T
        } = w;
        return s.value = d(T);
      },
      getActiveThumb: () => {
        var w;
        return (w = a.value) == null ? void 0 : w.$el;
      }
    }), {
      isFocused: p,
      focus: y,
      blur: S
    } = Ha(e), P = E(() => g(s.value));
    return ee(() => {
      const w = Un.filterProps(e), T = !!(e.label || n.label || n.prepend);
      return k(Un, ie({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || b.value,
          "v-slider--focused": p.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, r.value, e.class],
        style: e.style
      }, w, {
        focused: p.value
      }), {
        ...n,
        prepend: T ? (x) => {
          var O, D;
          return C(we, null, [((O = n.label) == null ? void 0 : O.call(n, x)) ?? (e.label ? k(Qo, {
            id: x.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (D = n.prepend) == null ? void 0 : D.call(n, x)]);
        } : void 0,
        default: (x) => {
          let {
            id: O,
            messagesId: D
          } = x;
          return C("div", {
            class: "v-slider__container",
            onMousedown: v.value ? void 0 : f,
            onTouchstartPassive: v.value ? void 0 : h
          }, [C("input", {
            id: O.value,
            name: e.name || O.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: s.value
          }, null), k(Kd, {
            ref: m,
            start: 0,
            stop: P.value
          }, {
            "tick-label": n["tick-label"]
          }), k(Zd, {
            ref: a,
            "aria-describedby": D.value,
            focused: p.value,
            min: l.value,
            max: u.value,
            modelValue: s.value,
            "onUpdate:modelValue": (V) => s.value = V,
            position: P.value,
            elevation: e.elevation,
            onFocus: y,
            onBlur: S,
            ripple: e.ripple,
            name: e.name
          }, {
            "thumb-label": n["thumb-label"]
          })]);
        }
      });
    }), {};
  }
}), Qd = H({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...se()
}, "VColorPickerPreview"), ef = ft({
  name: "VColorPickerPreview",
  props: Qd(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = new AbortController();
    ya(() => i.abort());
    async function a() {
      if (!Za || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const o = await r.open({
          signal: i.signal
        }), s = wn(bt(o.sRGBHex));
        n("update:color", {
          ...e.color ?? Kt,
          ...s
        });
      } catch {
      }
    }
    return ee(() => {
      var r, o;
      return C("div", {
        class: F(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: q(e.style)
      }, [Za && C("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [k(Ra, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: a
      }, null)]), C("div", {
        class: "v-color-picker-preview__dot"
      }, [C("div", {
        style: {
          background: xo(e.color ?? Kt)
        }
      }, null)]), C("div", {
        class: "v-color-picker-preview__sliders"
      }, [k(Or, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (s) => n("update:color", {
          ...e.color ?? Kt,
          h: s
        }),
        step: 0,
        min: 0,
        max: 360,
        disabled: e.disabled,
        thumbSize: 14,
        trackSize: 8,
        trackFillColor: "white",
        hideDetails: !0
      }, null), !e.hideAlpha && k(Or, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((o = e.color) == null ? void 0 : o.a) ?? 1,
        "onUpdate:modelValue": (s) => n("update:color", {
          ...e.color ?? Kt,
          a: s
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
}), tf = {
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
}, nf = {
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
}, af = {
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
}, rf = {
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
}, of = {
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
}, sf = {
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
}, lf = {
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
}, uf = {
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
}, cf = {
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
}, df = {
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
}, ff = {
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
}, vf = {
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
}, hf = {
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
}, gf = {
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
}, mf = {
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
}, bf = {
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
}, pf = {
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
}, yf = {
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
}, wf = {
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
}, Sf = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, _f = {
  red: tf,
  pink: nf,
  purple: af,
  deepPurple: rf,
  indigo: of,
  blue: sf,
  lightBlue: lf,
  cyan: uf,
  teal: cf,
  green: df,
  lightGreen: ff,
  lime: vf,
  yellow: hf,
  amber: gf,
  orange: mf,
  deepOrange: bf,
  brown: pf,
  blueGrey: yf,
  grey: wf,
  shades: Sf
}, Cf = H({
  swatches: {
    type: Array,
    default: () => Ef(_f)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...se()
}, "VColorPickerSwatches");
function Ef(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const kf = ft({
  name: "VColorPickerSwatches",
  props: Cf(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ee(() => C("div", {
      class: F(["v-color-picker-swatches", e.class]),
      style: q([{
        maxHeight: X(e.maxHeight)
      }, e.style])
    }, [C("div", null, [e.swatches.map((i) => C("div", {
      class: "v-color-picker-swatches__swatch"
    }, [i.map((a) => {
      const r = bt(a), o = wn(r), s = ko(r);
      return C("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => o && n("update:color", o)
      }, [C("div", {
        style: {
          background: s
        }
      }, [e.color && yn(e.color, o) ? k(Pe, {
        size: "x-small",
        icon: "$success",
        color: uu(a, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), xf = xa("v-picker-title"), Ss = H({
  color: String,
  ...Gt(),
  ...se(),
  ...St(),
  ...It(),
  ...ri(),
  ...Ia(),
  ...rt(),
  ...Ve(),
  ...Ne()
}, "VSheet"), Nr = Q()({
  name: "VSheet",
  props: Ss(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = De(e), {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = Ye(() => e.color), {
      borderClasses: o
    } = jt(e), {
      dimensionStyles: s
    } = _t(e), {
      elevationClasses: l
    } = Lt(e), {
      locationStyles: u
    } = oi(e), {
      positionClasses: c
    } = La(e), {
      roundedClasses: d
    } = ot(e);
    return ee(() => k(e.tag, {
      class: F(["v-sheet", i.value, a.value, o.value, l.value, c.value, d.value, e.class]),
      style: q([r.value, s.value, u.value, e.style])
    }, n)), {};
  }
}), _s = H({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...Ss()
}, "VPicker"), Rr = Q()({
  name: "VPicker",
  props: _s(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = Ye(() => e.color);
    return ee(() => {
      const r = Nr.filterProps(e), o = !!(e.title || n.title);
      return k(Nr, ie(r, {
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
          return [!e.hideHeader && C("div", {
            key: "header",
            class: F([i.value]),
            style: q([a.value])
          }, [o && k(xf, {
            key: "picker-title"
          }, {
            default: () => {
              var l;
              return [((l = n.title) == null ? void 0 : l.call(n)) ?? e.title];
            }
          }), n.header && C("div", {
            class: "v-picker__header"
          }, [n.header()])]), C("div", {
            class: "v-picker__body"
          }, [(s = n.default) == null ? void 0 : s.call(n)]), n.actions && k(je, {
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
}), Pf = H({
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
    validator: (e) => Object.keys($t).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys($t),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys($t).includes(t))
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
  ..._s({
    hideHeader: !0
  })
}, "VColorPicker"), Af = ft({
  name: "VColorPicker",
  props: Pf(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Me(e, "mode"), a = W(null), r = Me(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = wn(bt(c));
      } catch (f) {
        return Dt(f), null;
      }
      return d;
    }, (c) => c ? Vd(c, e.modelValue) : null), o = E(() => r.value ? {
      ...r.value,
      h: a.value ?? r.value.h
    } : null), {
      rtlClasses: s
    } = vt();
    let l = !0;
    re(r, (c) => {
      if (!l) {
        l = !0;
        return;
      }
      c && (a.value = c.h);
    }, {
      immediate: !0
    });
    const u = (c) => {
      l = !1, a.value = c.h, r.value = c;
    };
    return rn(() => {
      e.modes.includes(i.value) || (i.value = e.modes[0]);
    }), Sn({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ee(() => {
      const c = Rr.filterProps(e);
      return k(Rr, ie(c, {
        class: ["v-color-picker", s.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": xo({
            ...o.value ?? Kt,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => C(we, null, [!e.hideCanvas && k(Nd, {
          key: "canvas",
          color: o.value,
          "onUpdate:color": u,
          disabled: e.disabled,
          dotSize: e.dotSize,
          width: e.width,
          height: e.canvasHeight
        }, null), (!e.hideSliders || !e.hideInputs) && C("div", {
          key: "controls",
          class: "v-color-picker__controls"
        }, [!e.hideSliders && k(ef, {
          key: "preview",
          color: o.value,
          "onUpdate:color": u,
          hideAlpha: !i.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && k(Ud, {
          key: "edit",
          modes: e.modes,
          mode: i.value,
          "onUpdate:mode": (d) => i.value = d,
          color: o.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && k(kf, {
          key: "swatches",
          color: o.value,
          "onUpdate:color": u,
          maxHeight: e.swatchesMaxHeight,
          swatches: e.swatches,
          disabled: e.disabled
        }, null)])
      });
    }), {};
  }
}), Tf = {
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
function Bf(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return C("div", {
    class: F(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function Vr(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => si(t));
}
function si(e) {
  let t = [];
  if (!e) return t;
  const n = Tf[e];
  if (e !== n) {
    if (e.includes(",")) return Hr(e);
    if (e.includes("@")) return Vr(e);
    n.includes(",") ? t = Hr(n) : n.includes("@") ? t = Vr(n) : n && t.push(si(n));
  }
  return [Bf(e, t)];
}
function Hr(e) {
  return e.replace(/\s/g, "").split(",").map(si);
}
const If = H({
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
  ...St(),
  ...It(),
  ...Ne()
}, "VSkeletonLoader"), Lf = Q()({
  name: "VSkeletonLoader",
  props: If(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = Ye(() => e.color), {
      dimensionStyles: r
    } = _t(e), {
      elevationClasses: o
    } = Lt(e), {
      themeClasses: s
    } = De(e), {
      t: l
    } = Lo(), u = E(() => si(Pt(e.type).join(",")));
    return ee(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: l(e.loadingText),
        role: "alert"
      };
      return C("div", ie({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, s.value, i.value, o.value],
        style: [a.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Of = H({
  id: String,
  interactive: Boolean,
  text: String,
  ...Jn(Ua({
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
}, "VTooltip"), Nf = Q()({
  name: "VTooltip",
  props: Of(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Me(e, "modelValue"), {
      scopeId: a
    } = $a(), r = sn(), o = R(() => e.id || `v-tooltip-${r}`), s = W(), l = E(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = E(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : i.value ? "scale-transition" : "fade-transition"), d = E(() => ie({
      "aria-describedby": o.value
    }, e.activatorProps));
    return ee(() => {
      const f = jn.filterProps(e);
      return k(jn, ie({
        ref: s,
        class: ["v-tooltip", {
          "v-tooltip--interactive": e.interactive
        }, e.class],
        style: e.style,
        id: o.value
      }, f, {
        modelValue: i.value,
        "onUpdate:modelValue": (h) => i.value = h,
        transition: c.value,
        absolute: !0,
        location: l.value,
        origin: u.value,
        persistent: !0,
        role: "tooltip",
        activatorProps: d.value,
        _disableGlobalStack: !0
      }, a), {
        activator: n.activator,
        default: function() {
          var b;
          for (var h = arguments.length, m = new Array(h), g = 0; g < h; g++)
            m[g] = arguments[g];
          return ((b = n.default) == null ? void 0 : b.call(n, ...m)) ?? e.text;
        }
      });
    }), Ga({}, s);
  }
}), Rf = { class: "d-flex" }, Vf = { class: "gs-alert-bar__content" }, Hf = { class: "gs-alert-bar__icon" }, Mf = { class: "d-flex flex-column" }, Ff = ["innerHTML"], Df = ["innerHTML"], $f = /* @__PURE__ */ ke({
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
    return (i, a) => (G(), ne("div", {
      class: F(n.value),
      role: "alert"
    }, [
      C("div", Rf, [
        C("div", Vf, [
          C("div", Hf, [
            k(pe(Pe), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", Mf, [
            i.title ? (G(), ne("span", {
              key: 0,
              class: "title",
              innerHTML: i.title
            }, null, 8, Ff)) : Ie("", !0),
            C("span", {
              class: "message",
              innerHTML: i.message
            }, null, 8, Df)
          ])
        ])
      ])
    ], 2));
  }
}), He = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, a] of t)
    n[i] = a;
  return n;
}, Uf = /* @__PURE__ */ He($f, [["__scopeId", "data-v-5fb92636"]]), Gf = {
  key: 1,
  class: "text"
}, jf = /* @__PURE__ */ ke({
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
    return (o, s) => ze((G(), Ge(Kn(n.value), {
      class: F(a.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: q({ width: o.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: me(() => [
        t.icon && !t.loading ? (G(), Ge(pe(Pe), {
          key: 0,
          class: "icon"
        }, {
          default: me(() => [
            Ht(fe(t.icon), 1)
          ]),
          _: 1
        })) : Ie("", !0),
        o.$slots.default ? (G(), ne("span", Gf, [
          tt(o.$slots, "default", {}, void 0, !0)
        ])) : Ie("", !0),
        t.loading ? (G(), Ge(pe(Go), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Ie("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [At, i.value]
    ]);
  }
}), zf = /* @__PURE__ */ He(jf, [["__scopeId", "data-v-c9c252f8"]]);
var Wf = Object.defineProperty, qf = Object.defineProperties, Xf = Object.getOwnPropertyDescriptors, zn = Object.getOwnPropertySymbols, Cs = Object.prototype.hasOwnProperty, Es = Object.prototype.propertyIsEnumerable, Mr = (e, t, n) => t in e ? Wf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Xt = (e, t) => {
  for (var n in t || (t = {}))
    Cs.call(t, n) && Mr(e, n, t[n]);
  if (zn)
    for (var n of zn(t))
      Es.call(t, n) && Mr(e, n, t[n]);
  return e;
}, Zf = (e, t) => qf(e, Xf(t)), ks = (e, t) => {
  var n = {};
  for (var i in e)
    Cs.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && zn)
    for (var i of zn(e))
      t.indexOf(i) < 0 && Es.call(e, i) && (n[i] = e[i]);
  return n;
}, Fr;
function Yf(e, t) {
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
function li(e) {
  return !!(e && typeof e.then == "function");
}
function Bn(e, t) {
  return li(e) ? Promise.resolve(e).then(t) : t(e);
}
function Ei(e, t, n) {
  function i(a) {
    const r = t(a);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const a = n();
    return li(a) ? a.catch(i) : a;
  } catch (a) {
    i(a);
  }
}
function Dr(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Kf(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function xs(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function nt(e) {
  return xs(e) || [];
}
function Jf(e, t) {
  return Kf(t) ? nt(t == null ? void 0 : t[e]) : nt(t);
}
function Ki(e) {
  return Array.from(new Set(e));
}
function Ps(e) {
  return e && e.replace(/\/+$/, "");
}
function Qf(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const ev = (e, t) => fetch(e, t);
function tv(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const As = (e = ev) => (t, n) => {
  let i = tv(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function gt(e) {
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
function nv(e, t, n) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function r(l) {
    const u = new Set(t());
    a.forEach((c) => {
      (l === void 0 || (l == null ? void 0 : l.findIndex((f) => u.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let o = [];
  function s() {
    if (o.length === 0)
      return;
    const l = o;
    o = [], i.forEach((d) => {
      d({ value: void 0 });
    });
    let u = /* @__PURE__ */ new Set();
    l.forEach((d) => {
      d === void 0 ? u = void 0 : u !== void 0 && d.forEach((f) => u.add(f));
    });
    const c = u ? Array.from(u.keys()) : void 0;
    r(c);
  }
  return Object.freeze({
    emit(l, u) {
      e() && (o.push(l), u ? setTimeout(s, 0) : s());
    },
    listen(l) {
      return i.add(l), {
        unsubscribe: () => {
          i.delete(l);
        }
      };
    },
    listenSome(l) {
      const u = {
        fn: (d) => {
          l(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      a.add(u);
      const c = {
        unsubscribe: () => {
          a.delete(u);
        },
        subscribeNs: (d) => (nt(d).forEach((f) => u.namespaces.add(f)), d === void 0 && u.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function iv(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const a = Object.freeze({
    onPendingLanguageChange: gt(i),
    onLanguageChange: gt(i),
    onLoadingChange: gt(i),
    onFetchingChange: gt(i),
    onInitialLoaded: gt(i),
    onRunningChange: gt(i),
    onCacheChange: gt(i),
    onUpdate: nv(i, e, t),
    onPermanentChange: gt(i),
    onError: gt(i),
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
class $r extends Error {
  constructor(t, n, i = !1) {
    const { language: a, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${a}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = a, this.namespace = r;
  }
}
class av extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class Ur extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Ts = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Ts(i).forEach((a, r) => {
          t.set(n + "." + r, a);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, fn = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, mt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function rv(e, t, n, i, a, r, o) {
  const s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, b, v) {
    const p = mt(g);
    l.set(p, {
      data: Ts(b),
      version: v
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function b(y) {
      const S = new $r(g, y);
      throw e.onError.emit(S), console.error(S), S;
    }
    const v = t(g);
    if (li(v)) {
      const y = await v.catch(b);
      if (y !== void 0)
        return y;
    }
    const p = u[mt(g)];
    if (typeof p == "function")
      try {
        return await p();
      } catch (y) {
        b(y);
      }
    else
      return p;
  }
  async function h(g, b) {
    let v;
    if (b)
      try {
        v = await n(g);
      } catch (p) {
        const y = new $r(g, p, !0);
        e.onError.emit(y), console.warn(y);
      }
    return v || (v = await f(g)), v;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([b, v]) => {
        if (typeof v != "function") {
          const p = fn(b), y = l.get(b);
          (!y || y.version === 0) && d(p, v, 0);
        }
      }));
    },
    invalidate() {
      s.clear(), c += 1;
    },
    addRecord(g, b) {
      d(g, b, c);
    },
    exists(g, b = !1) {
      const v = l.get(mt(g));
      return v && b ? v.version === c : !!v;
    },
    getRecord(g) {
      var b;
      return (b = l.get(mt(i(g)))) === null || b === void 0 ? void 0 : b.data;
    },
    getTranslation(g, b) {
      var v;
      return (v = l.get(mt(g))) === null || v === void 0 ? void 0 : v.data.get(b);
    },
    getTranslationNs(g, b, v) {
      var p;
      for (const y of g)
        for (const S of b) {
          const P = (p = l.get(mt({ language: S, namespace: y }))) === null || p === void 0 ? void 0 : p.data.get(v);
          if (P != null)
            return [y];
        }
      return Ki(g);
    },
    getTranslationFallback(g, b, v) {
      var p;
      for (const y of g)
        for (const S of b) {
          const P = (p = l.get(mt({ language: S, namespace: y }))) === null || p === void 0 ? void 0 : p.data.get(v);
          if (P != null)
            return P;
        }
    },
    changeTranslation(g, b, v) {
      var p;
      const y = (p = l.get(mt(g))) === null || p === void 0 ? void 0 : p.data;
      y == null || y.set(b, v), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: b }));
    },
    isFetching(g) {
      if (a())
        return !0;
      if (g === void 0)
        return s.size > 0;
      const b = nt(g);
      return !!Array.from(s.keys()).find((v) => b.includes(fn(v).namespace));
    },
    isLoading(g, b) {
      const v = nt(b);
      return !!(a() || Array.from(s.keys()).find((p) => {
        const y = fn(p);
        return (!v.length || v.includes(y.namespace)) && !m.exists({
          namespace: y.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, b) {
      const v = g.map((y) => {
        const S = i(y), P = mt(S), w = s.get(P);
        if (w)
          return {
            new: !1,
            promise: w,
            keyObject: S,
            cacheKey: P
          };
        const T = h(S, b) || Promise.resolve(void 0);
        return s.set(P, T), {
          new: !0,
          promise: T,
          keyObject: S,
          cacheKey: P
        };
      });
      r.notify(), o.notify();
      const p = await Promise.all(v.map((y) => y.promise));
      return v.forEach((y, S) => {
        const P = s.get(y.cacheKey) !== y.promise;
        if (y.new && !P) {
          s.delete(y.cacheKey);
          const w = p[S];
          w ? m.addRecord(y.keyObject, w) : m.getRecord(y.keyObject) || m.addRecord(y.keyObject, {});
        }
      }), r.notify(), o.notify(), v.map((y) => m.getRecord(y.keyObject));
    },
    getAllRecords() {
      return Array.from(l.entries()).map(([b, v]) => Object.assign(Object.assign({}, fn(b)), { data: v.data }));
    }
  });
  return m;
}
function Bs(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
const ov = {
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
}, Ji = "invalid", sv = "https://app.tolgee.io", lv = ({ key: e }) => e, uv = {
  defaultNs: "",
  observerOptions: ov,
  observerType: "invisible",
  onFormatError: Ji,
  apiUrl: sv,
  fetch: As(),
  onTranslationMissing: lv
}, Qi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function Gr(e, t) {
  const n = Qi(uv, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Ps(n.apiUrl), e != null && e.fetch && (n.fetch = As(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function cv(e, t, n, i, a, r, o, s) {
  const l = {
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
  }, c = async ({ keysAndDefaults: _, target: A }) => {
    var I;
    const L = _.map(({ key: N, ns: z, defaultValue: te }) => ({
      key: N,
      defaultValue: te,
      fallbackNamespaces: i(z),
      namespace: a({ key: N, ns: z })[0],
      translation: r({
        key: N,
        ns: z
      })
    }));
    (I = u.ui) === null || I === void 0 || I.handleElementClick(L, A);
  }, d = (_, A) => {
    var I;
    return ((I = u.observer) === null || I === void 0 ? void 0 : I.findPositions(_, A)) || [];
  };
  function f(_) {
    const A = r({
      key: _.key,
      ns: _.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, _), { translation: A, formatEnabled: !0 }));
  }
  function h() {
    return { fetch: t().fetch };
  }
  function m(_) {
    u.observer = _ == null ? void 0 : _();
  }
  function g() {
    return !!u.observer;
  }
  function b(_) {
    _ && u.formatters.push(_);
  }
  function v(_) {
    u.finalFormatter = _;
  }
  function p(_) {
    l.ui = _;
  }
  function y() {
    return !!l.ui;
  }
  function S(_) {
    u.languageStorage = _;
  }
  function P(_) {
    u.languageDetector = _;
  }
  function w() {
    return Ei(s.onError, (_) => new Ur("Tolgee: Failed to load language", _), () => {
      var _;
      return (_ = u.languageStorage) === null || _ === void 0 ? void 0 : _.getLanguage(h());
    });
  }
  function T() {
    if (!u.languageDetector)
      return;
    const _ = n();
    return Ei(s.onError, (A) => new av("Tolgee: Failed to detect language", A), () => {
      var A;
      return (A = u.languageDetector) === null || A === void 0 ? void 0 : A.getLanguage(Object.assign({ availableLanguages: _ }, h()));
    });
  }
  function x(_) {
    _ && u.backends.push(_);
  }
  function O(_) {
    u.devBackend = _;
  }
  function D(_, A) {
    const I = Object.freeze({
      setFinalFormatter: v,
      addFormatter: b,
      setObserver: m,
      hasObserver: g,
      setUi: p,
      hasUi: y,
      setDevBackend: O,
      addBackend: x,
      setLanguageDetector: P,
      setLanguageStorage: S
    });
    A(_, I);
  }
  const V = Object.freeze({
    addPlugin: D,
    findPositions: d,
    run() {
      var _, A;
      const { apiKey: I, apiUrl: L, projectId: N, observerOptions: z, tagNewKeys: te, filterTag: ge } = t();
      u.ui = (_ = l.ui) === null || _ === void 0 ? void 0 : _.call(l, {
        apiKey: I,
        apiUrl: L,
        projectId: N,
        highlight: V.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (J) => s.onPermanentChange.emit(J),
        tagNewKeys: te,
        filterTag: ge
      }), (A = u.observer) === null || A === void 0 || A.run({
        mouseHighlight: !0,
        options: z,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var _;
      u.ui = void 0, (_ = u.observer) === null || _ === void 0 || _.stop();
    },
    getLanguageStorage() {
      return u.languageStorage;
    },
    getInitialLanguage() {
      const _ = n(), A = w();
      return Bn(A, (I) => (!_ || _.includes(I)) && I ? I : T());
    },
    setStoredLanguage(_) {
      return Ei(s.onError, (A) => new Ur("Tolgee: Failed to store language", A), () => {
        var A;
        return (A = u.languageStorage) === null || A === void 0 ? void 0 : A.setLanguage(_, h());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: _, namespace: A }) => {
      for (const I of u.backends) {
        const L = await I.getRecord(Object.assign({
          language: _,
          namespace: A
        }, h()));
        if (L !== void 0)
          return L;
      }
    },
    getBackendDevRecord: async ({ language: _, namespace: A }) => {
      var I;
      const { apiKey: L, apiUrl: N, projectId: z, filterTag: te } = t();
      return (I = u.devBackend) === null || I === void 0 ? void 0 : I.getRecord(Object.assign({
        apiKey: L,
        apiUrl: N,
        projectId: z,
        language: _,
        namespace: A,
        filterTag: te
      }, h()));
    },
    getLanguageDetector() {
      return u.languageDetector;
    },
    retranslate() {
      var _;
      (_ = u.observer) === null || _ === void 0 || _.retranslate();
    },
    highlight: (_, A) => {
      var I, L;
      return ((L = (I = u.observer) === null || I === void 0 ? void 0 : I.highlight) === null || L === void 0 ? void 0 : L.call(I, _, A)) || { unhighlight() {
      } };
    },
    unwrap(_) {
      var A;
      return u.observer ? (A = u.observer) === null || A === void 0 ? void 0 : A.unwrap(_) : { text: _, keys: [] };
    },
    wrap(_) {
      var A;
      return u.observer ? (A = u.observer) === null || A === void 0 ? void 0 : A.wrap(_) : _.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(_) {
      var A, { formatEnabled: I } = _, L = Bs(_, ["formatEnabled"]);
      const { key: N, translation: z, defaultValue: te, noWrap: ge, params: J, ns: ve, orEmpty: le } = L, K = z ?? te;
      let Z = "";
      z == null && (Z = t().onTranslationMissing(L));
      let ce = K ?? (le ? "" : Z);
      const $ = e(), M = I || !(!((A = u.observer) === null || A === void 0) && A.outputNotFormattable), de = (Ce) => u.observer && !ge ? u.observer.wrap({
        key: N,
        translation: Ce,
        defaultValue: te,
        params: J,
        ns: ve
      }) : Ce;
      ce = de(ce);
      try {
        if (K && $ && M)
          for (const Ce of u.formatters)
            ce = Ce.format({
              translation: ce,
              language: $,
              params: J
            });
        u.finalFormatter && K && $ && M && (ce = u.finalFormatter.format({
          translation: ce,
          language: $,
          params: J
        }));
      } catch (Ce) {
        console.error(Ce);
        const $e = Qf(Ce) || Ji, et = t().onFormatError, Be = typeof et;
        Be === "string" ? ce = et : Be === "function" ? ce = et($e, L) : ce = Ji, ce = de(ce);
      }
      return ce;
    }
  });
  return V;
}
const jr = (e, t, n) => {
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
function dv(e, t, n) {
  let i = Gr(), a;
  const r = Object.freeze({
    init(o) {
      i = Gr(o, i);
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
      nt(o).forEach((l) => {
        const u = i.activeNamespaces.get(l);
        u !== void 0 ? i.activeNamespaces.set(l, u + 1) : i.activeNamespaces.set(l, 1);
      });
    },
    removeActiveNs(o) {
      nt(o).forEach((l) => {
        const u = i.activeNamespaces.get(l);
        u !== void 0 && u > 1 ? i.activeNamespaces.set(l, u - 1) : i.activeNamespaces.delete(l);
      });
    },
    getRequiredNamespaces() {
      return Ki([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...nt(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const s = o || r.getLanguage();
      return s ? Ki([
        s,
        ...Jf(s, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return nt(i.initialOptions.fallbackNs);
    },
    getDefaultNs(o) {
      return o === void 0 ? i.initialOptions.defaultNs : o;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const o = Object.keys(i.initialOptions.staticData).map((s) => fn(s).language);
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
      o ? a = Object.assign(Object.assign({}, o), { apiUrl: Ps(o.apiUrl) }) : a = void 0;
    }
  });
  return r;
}
function fv(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: a, language: r } = e, o = Bs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: r
  }), { params: Object.assign({}, o) });
}
const Wn = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, fv(i)), n)), n;
};
function vv({ options: e }) {
  const t = iv(l, u), n = jr(!1, () => o.isFetching(), t.onFetchingChange.emit), i = jr(!1, () => P.isLoading(), t.onLoadingChange.emit), a = dv(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = cv(a.getLanguage, a.getInitialOptions, a.getAvailableLanguages, c, b, v, f, t), o = rv(t, r.getBackendRecord, r.getBackendDevRecord, a.withDefaultNs, a.isInitialLoading, n, i);
  e && h(e);
  let s;
  t.onUpdate.listen(() => {
    a.isRunning() && r.retranslate();
  });
  function l() {
    return a.getFallbackNs();
  }
  function u(w) {
    return a.getDefaultNs(w);
  }
  function c(w) {
    return [...nt(u(w)), ...l()];
  }
  function d(w) {
    return [
      ...nt(w ?? u()),
      ...a.getRequiredNamespaces()
    ];
  }
  function f(w, T, x) {
    const O = a.withDefaultNs(w), D = o.getTranslation(O, T);
    return o.changeTranslation(O, T, x), {
      revert() {
        o.changeTranslation(O, T, D);
      }
    };
  }
  function h(w) {
    a.init(w), o.addStaticData(a.getInitialOptions().staticData);
  }
  function m(w, T) {
    const x = a.getFallbackLangs(w), O = d(T), D = [];
    return x.forEach((V) => {
      O.forEach((_) => {
        o.exists({ language: V, namespace: _ }, !0) || D.push({ language: V, namespace: _ });
      });
    }), D;
  }
  function g(w, T) {
    const x = m(w, T);
    if (x.length)
      return Bn(P.loadRecords(x), () => {
      });
  }
  function b({ key: w, ns: T }) {
    const x = a.getFallbackLangs(), O = c(T ?? void 0);
    return o.getTranslationNs(O, x, w);
  }
  function v({ key: w, ns: T, language: x }) {
    const O = c(T ?? void 0), D = a.getFallbackLangs(x);
    return o.getTranslationFallback(O, D, w);
  }
  function p() {
    const w = Bn(y(), () => g());
    if (li(w))
      return a.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(w).then(() => {
        a.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function y() {
    if (a.getLanguage())
      return;
    const T = r.getInitialLanguage();
    return Bn(T, (x) => {
      const O = x || a.getInitialOptions().defaultLanguage;
      O && a.setLanguage(O);
    });
  }
  function S() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !a.getAvailableLanguages())
      throw new Error(Dr("availableLanguages"));
    if (!a.getLanguage() && !a.getInitialOptions().defaultLanguage)
      throw new Error(Dr(["defaultLanguage", "language"]));
  }
  const P = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), a), r), o), {
    init: h,
    getTranslation: v,
    changeTranslation: f,
    getTranslationNs: b,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(w) {
      a.getPendingLanguage() === w && a.getLanguage() === w || (a.setPendingLanguage(w), a.isRunning() && await g(w), w === a.getPendingLanguage() && (a.setLanguage(w), await r.setStoredLanguage(w)));
    },
    async addActiveNs(w, T) {
      T || a.addActiveNs(w), a.isRunning() && await g(void 0, w);
    },
    loadRecords(w) {
      return o.loadRecords(w, P.isDev());
    },
    async loadRecord(w) {
      return (await P.loadRecords([w]))[0];
    },
    isLoading(w) {
      return o.isLoading(a.getLanguage(), w);
    },
    isLoaded(w) {
      const T = a.getLanguage();
      if (!T)
        return !1;
      const x = a.getFallbackLangs(T), O = d(w), D = [];
      return x.forEach((V) => {
        O.forEach((_) => {
          o.exists({ language: V, namespace: _ }) || D.push({ language: V, namespace: _ });
        });
      }), D.length === 0;
    },
    t: (...w) => {
      const T = Wn(...w), x = v(T);
      return r.formatTranslation(Object.assign(Object.assign({}, T), { translation: x }));
    },
    isDev() {
      return !!(a.getInitialOptions().apiKey && a.getInitialOptions().apiUrl);
    },
    run() {
      return S(), a.isRunning() || (a.setRunning(!0), r.run(), s = p()), Promise.resolve(s);
    },
    stop() {
      a.isRunning() && (r.stop(), a.setRunning(!1));
    }
  }));
  return P;
}
function hv(e) {
  const t = vv({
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
const gv = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Qi(e.options, n), t;
    },
    init(n) {
      const i = hv(Qi(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Is = 0, ea = 1, mv = 2;
let bv = class extends Error {
  constructor(t, n, i) {
    let a, r = "";
    t === Is ? a = "Empty parameter" : t === ea ? (a = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : a = "Unexpected end", super(`Tolgee parser: ${a} at ${n} in "${i}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function zr(e) {
  return /\s/.test(e);
}
const Ct = 0, ta = 1, In = 2, ki = 3, xi = 4, pv = /* @__PURE__ */ new Set([
  In,
  ta,
  Ct
]), na = "'", yv = /* @__PURE__ */ new Set(["{", "}", na]), wv = (e) => /[0-9a-zA-Z_]/.test(e);
function Sv(e) {
  let t = Ct, n = "", i = "", a = "";
  const r = [], o = [];
  let s = 0;
  function l(f) {
    throw new bv(f, s, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    wv(a) || l(ea), i += a;
  }, d = () => {
    i === "" && l(Is), o.push(i), i = "";
  };
  for (s = 0; s < e.length; s++)
    switch (a = e[s], t) {
      case Ct:
        a === na ? (n += a, t = ta) : a === "{" ? (u(), t = ki) : (n += a, t = Ct);
        break;
      case ta:
        yv.has(a) ? (n = n.slice(0, -1) + a, t = In) : (n += a, t = Ct);
        break;
      case In:
        a === na ? t = Ct : (n += a, t = In);
        break;
      case ki:
        a === "}" ? (d(), t = Ct) : zr(a) ? i !== "" && (d(), t = xi) : (c(), t = ki);
        break;
      case xi:
        a == "}" ? t = Ct : zr(a) ? t = xi : l(ea);
    }
  return pv.has(t) || l(mv), u(), [r, o];
}
function _v(e, t) {
  const [n, i] = Sv(e), a = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const o = t == null ? void 0 : t[i[r - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${i[r - 1]}" in "${e}"`);
    a.push(String(o)), a.push(n[r]);
  }
  return a.join("");
}
function Cv() {
  return {
    format: ({ translation: e, params: t }) => _v(e, t)
  };
}
const Ev = () => (e, t) => (t.setFinalFormatter(Cv()), e);
var Pi = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Wr = {};
(function(e) {
  function t(v, p) {
    var y;
    return v instanceof Buffer ? y = v : y = Buffer.from(v.buffer, v.byteOffset, v.byteLength), y.toString(p);
  }
  var n = function(v) {
    return Buffer.from(v);
  };
  function i(v) {
    for (var p = 0, y = Math.min(256 * 256, v.length + 1), S = new Uint16Array(y), P = [], w = 0; ; ) {
      var T = p < v.length;
      if (!T || w >= y - 1) {
        var x = S.subarray(0, w), O = x;
        if (P.push(String.fromCharCode.apply(null, O)), !T)
          return P.join("");
        v = v.subarray(p), p = 0, w = 0;
      }
      var D = v[p++];
      if ((D & 128) === 0)
        S[w++] = D;
      else if ((D & 224) === 192) {
        var V = v[p++] & 63;
        S[w++] = (D & 31) << 6 | V;
      } else if ((D & 240) === 224) {
        var V = v[p++] & 63, _ = v[p++] & 63;
        S[w++] = (D & 31) << 12 | V << 6 | _;
      } else if ((D & 248) === 240) {
        var V = v[p++] & 63, _ = v[p++] & 63, A = v[p++] & 63, I = (D & 7) << 18 | V << 12 | _ << 6 | A;
        I > 65535 && (I -= 65536, S[w++] = I >>> 10 & 1023 | 55296, I = 56320 | I & 1023), S[w++] = I;
      }
    }
  }
  function a(v) {
    for (var p = 0, y = v.length, S = 0, P = Math.max(32, y + (y >>> 1) + 7), w = new Uint8Array(P >>> 3 << 3); p < y; ) {
      var T = v.charCodeAt(p++);
      if (T >= 55296 && T <= 56319) {
        if (p < y) {
          var x = v.charCodeAt(p);
          (x & 64512) === 56320 && (++p, T = ((T & 1023) << 10) + (x & 1023) + 65536);
        }
        if (T >= 55296 && T <= 56319)
          continue;
      }
      if (S + 4 > w.length) {
        P += 8, P *= 1 + p / v.length * 2, P = P >>> 3 << 3;
        var O = new Uint8Array(P);
        O.set(w), w = O;
      }
      if ((T & 4294967168) === 0) {
        w[S++] = T;
        continue;
      } else if ((T & 4294965248) === 0)
        w[S++] = T >>> 6 & 31 | 192;
      else if ((T & 4294901760) === 0)
        w[S++] = T >>> 12 & 15 | 224, w[S++] = T >>> 6 & 63 | 128;
      else if ((T & 4292870144) === 0)
        w[S++] = T >>> 18 & 7 | 240, w[S++] = T >>> 12 & 63 | 128, w[S++] = T >>> 6 & 63 | 128;
      else
        continue;
      w[S++] = T & 63 | 128;
    }
    return w.slice ? w.slice(0, S) : w.subarray(0, S);
  }
  var r = "Failed to ", o = function(v, p, y) {
    if (v)
      throw new Error("".concat(r).concat(p, ": the '").concat(y, "' option is unsupported."));
  }, s = typeof Buffer == "function" && Buffer.from, l = s ? n : a;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(v, p) {
    return o(p && p.stream, "encode", "stream"), l(v);
  };
  function c(v) {
    var p;
    try {
      var y = new Blob([v], { type: "text/plain;charset=UTF-8" });
      p = URL.createObjectURL(y);
      var S = new XMLHttpRequest();
      return S.open("GET", p, !1), S.send(), S.responseText;
    } finally {
      p && URL.revokeObjectURL(p);
    }
  }
  var d = !s && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], h = i;
  s ? h = t : d && (h = function(v) {
    try {
      return c(v);
    } catch {
      return i(v);
    }
  });
  var m = "construct 'TextDecoder'", g = "".concat(r, " ").concat(m, ": the ");
  function b(v, p) {
    o(p && p.fatal, m, "fatal"), v = v || "utf-8";
    var y;
    if (s ? y = Buffer.isEncoding(v) : y = f.indexOf(v.toLowerCase()) !== -1, !y)
      throw new RangeError("".concat(g, " encoding label provided ('").concat(v, "') is invalid."));
    this.encoding = v, this.fatal = !1, this.ignoreBOM = !1;
  }
  b.prototype.decode = function(v, p) {
    o(p && p.stream, "decode", "stream");
    var y;
    return v instanceof Uint8Array ? y = v : v.buffer instanceof ArrayBuffer ? y = new Uint8Array(v.buffer) : y = new Uint8Array(v), h(y, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || b;
})(typeof window < "u" ? window : Pi);
const kv = /* @__PURE__ */ Yf({
  __proto__: null,
  default: Wr
}, [Wr]);
(Fr = console.assert) == null || Fr.call(console, kv);
function xv(e, t) {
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
function Pv({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: a = 300
}) {
  let r = !1;
  const o = () => new Promise((l, u) => {
    const c = xv(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(m, a);
    function f(g) {
      clearTimeout(d), h(), l(g);
    }
    function h() {
      c.unsubscribe();
    }
    function m() {
      h(), u();
    }
  });
  return {
    cancel() {
      r = !0;
    },
    promise: (async () => {
      for (let l = 0; l < i; l++) {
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
function Av() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: a } = Pv({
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
const Tv = "tolgee-in-context-tools.umd.min.js", Bv = "@tolgee/in-context-tools", Iv = "InContextTools", Lv = "https://cdn.jsdelivr.net/npm";
function Ov(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (a) => n(a.error)), document.head.appendChild(i);
  });
}
let Ai = null;
function Nv(e) {
  return Ai || (Ai = Ov(
    `${Lv}/@tolgee/web@${e}/dist/${Tv}`
  ).then(() => window[Bv][Iv])), Ai;
}
const Ls = "__tolgee_apiKey", Os = "__tolgee_apiUrl";
function qr() {
  const e = sessionStorage.getItem(Ls) || void 0, t = sessionStorage.getItem(Os) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Rv() {
  sessionStorage.removeItem(Ls), sessionStorage.removeItem(Os);
}
function Vv(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Ns = () => (e) => e;
const Hv = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Hv() && (Ns = () => (e) => {
  const t = Av(), n = () => ({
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
    const r = await Nv(
      "prerelease"
    );
    return (o) => {
      const s = qr();
      return o.addPlugin(r({ credentials: s })), o;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Vv(() => {
      t.update(n()).catch(Rv);
    });
  }), qr() && i().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const Mv = (e, t, n, i) => {
  var a = i, { signal: r } = a, o = ks(a, ["signal"]);
  const s = new AbortController();
  return new Promise((l, u) => {
    const c = e(t, Xt({ signal: s.signal }, o));
    let d = !1;
    function f(g) {
      !d && l(g), d = !0;
    }
    function h(g) {
      !d && u(g), d = !0;
    }
    function m() {
      const g = new Error(`TIMEOUT: ${t}`);
      s.abort(g), h(g);
    }
    if (r && r.addEventListener("abort", m), n !== void 0) {
      const g = setTimeout(m, n);
      c.finally(() => clearTimeout(g));
    }
    c.catch(h).then(f);
  });
};
function Xr(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const Fv = ({ namespace: e, language: t, prefix: n }) => e ? `${Xr(n)}/${e}/${t}.json` : `${Xr(n)}/${t}.json`;
function Dv(e) {
  return e.json();
}
const Zr = {
  prefix: "/i18n",
  getPath: Fv,
  getData: Dv,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function $v(e) {
  const t = Zf(Xt(Xt({}, Zr), e), {
    headers: Xt(Xt({}, Zr.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: a,
    headers: r,
    timeout: o,
    fallbackOnFail: s
  } = t, l = ks(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: u, language: c, fetch: d }) {
      const f = i({
        namespace: u,
        language: c,
        prefix: n
      });
      try {
        const h = await Mv(d, f, o, Xt({
          headers: r
        }, l));
        if (!h.ok)
          throw new Error(`${h.url} ${h.status}`);
        return await a(h);
      } catch (h) {
        if (s)
          return;
        throw h;
      }
    }
  };
}
const Uv = (e) => (t, n) => (n.addBackend($v(e)), t);
function Gv() {
  return gv().use(Ns());
}
const jv = () => (e) => e;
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
    const t = _e("tolgeeContext");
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
    Bt(() => {
      t.value.isInitialRender = !1;
    });
    const i = W(!n.value.isLoaded());
    return rn(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), ya(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Rs = (e) => {
  const t = xs(e), n = _e("tolgeeContext"), i = E(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const a = W(l()), r = i.value.onNsUpdate(() => {
    a.value = l(), o.value = !i.value.isLoaded(t);
  });
  r.subscribeNs(t), i.value.addActiveNs(t), ya(() => {
    r == null || r.unsubscribe(), i.value.removeActiveNs(t);
  });
  const o = W(!i.value.isLoaded(t)), s = (u) => {
    r.subscribeNs(u);
  };
  function l() {
    return (u) => {
      var c;
      const d = (c = u.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return s(d), i.value.t(Object.assign(Object.assign({}, u), { ns: d }));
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
    const { t: e } = Rs();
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
const ui = (e) => {
  const { t, isLoading: n } = Rs(e);
  return { t: E(() => (...a) => {
    const r = Wn(...a);
    return t.value(r);
  }), isLoading: n };
}, zv = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), a = W({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", a), i) {
      const r = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const l = Wn(...s);
        return n.t(Object.assign({}, l));
      } }), o = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...s) => {
        const l = Wn(...s);
        return n.t(Object.assign(Object.assign({}, l), { noWrap: !0 }));
      } });
      a.value.tolgee = o(), re(() => a.value.isInitialRender, (s) => {
        s || (a.value.tolgee = r());
      });
    }
    a.value.tolgee.on("cache", () => {
      a.value.tolgee = Object.freeze(Object.assign({}, a.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => a.value.tolgee.t(...r), e.config.globalProperties.$tolgee = a.value.tolgee;
  }
}, Wv = ["disabled", "aria-label"], qv = {
  key: 0,
  class: "gs-copy-button__label"
}, Xv = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, Zv = 2e3, Yv = /* @__PURE__ */ ke({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: a } = ui(), r = W(!1);
    let o;
    const s = E(() => n.disabled || n.text === ""), l = E(() => r.value ? a.value("copied") : n.label ?? a.value("copy"));
    async function u() {
      var c;
      if (!s.value) {
        try {
          if (!((c = navigator.clipboard) != null && c.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (d) {
          i("error", d);
          return;
        }
        r.value = !0, clearTimeout(o), o = setTimeout(() => r.value = !1, Zv), i("copied");
      }
    }
    return Qe(() => clearTimeout(o)), (c, d) => (G(), ne("button", {
      type: "button",
      class: F([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        { "gs-copy-button--icon-only": !n.label, "gs-copy-button--copied": r.value }
      ]),
      disabled: s.value,
      "aria-label": n.label ? void 0 : l.value,
      onClick: u
    }, [
      k(pe(Pe), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: me(() => [
          Ht(fe(r.value ? "mdi-check" : "mdi-content-copy"), 1)
        ]),
        _: 1
      }),
      n.label ? (G(), ne("span", qv, fe(l.value), 1)) : Ie("", !0),
      C("span", Xv, fe(r.value ? pe(a)("copied") : ""), 1)
    ], 10, Wv));
  }
}), Vs = /* @__PURE__ */ He(Yv, [["__scopeId", "data-v-8b524231"]]), Kv = { class: "gs-code-block__header" }, Jv = {
  key: 0,
  class: "gs-code-block__title"
}, Qv = { class: "gs-code-block__pre" }, eh = /* @__PURE__ */ ke({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = ui();
    return (i, a) => (G(), ne("div", {
      class: F(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      C("div", Kv, [
        t.title ? (G(), ne("span", Jv, fe(t.title), 1)) : Ie("", !0),
        k(Vs, {
          class: "gs-code-block__copy",
          text: t.code,
          label: pe(n)("copy"),
          size: "small",
          onCopied: a[0] || (a[0] = (r) => i.$emit("copied")),
          onError: a[1] || (a[1] = (r) => i.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      C("pre", Qv, [
        C("code", null, fe(t.code), 1)
      ])
    ], 2));
  }
}), th = /* @__PURE__ */ He(eh, [["__scopeId", "data-v-e96395c3"]]), nh = ["aria-label"], ih = {
  key: 0,
  class: "gs-color-picker-label"
}, ah = { class: "sr-only" }, rh = /* @__PURE__ */ ke({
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
    const n = e, i = t, { t: a } = ui(), r = E(() => n.placeholder ?? a.value("select_a_color")), o = E(
      () => {
        var s;
        return (s = n.colorModes) != null && s.length ? n.colorModes : ["hex"];
      }
    );
    return (s, l) => (G(), Ge(pe(ms), {
      "close-on-content-click": !1,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: me(({ props: u }) => [
        C("div", ie({
          "aria-label": `Open color picker. Current color: ${s.modelValue || "white"}`,
          class: ["gs-color-picker", { "gs-color-picker-disabled": s.disabled }],
          role: "button",
          tabindex: "0"
        }, u, {
          onClick: l[2] || (l[2] = Xa(() => {
          }, ["stop"]))
        }), [
          s.label ? (G(), ne("label", ih, fe(s.label), 1)) : Ie("", !0),
          k(pe(ps), {
            "aria-label": s.label || r.value,
            disabled: s.disabled,
            "model-value": s.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            variant: "outlined",
            "onUpdate:modelValue": l[1] || (l[1] = (c) => i("update:modelValue", c))
          }, wa({
            prepend: me(() => [
              C("div", {
                style: q({ backgroundColor: s.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, [
                C("span", ah, fe(s.modelValue || "white"), 1)
              ], 4)
            ]),
            _: 2
          }, [
            s.clearable && s.modelValue && !s.disabled ? {
              name: "append",
              fn: me(() => [
                k(pe(Pe), {
                  "aria-label": "Clear color selection",
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: l[0] || (l[0] = Xa((c) => i("update:modelValue", ""), ["stop"]))
                })
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, nh)
      ]),
      default: me(() => [
        k(pe(Ld), null, {
          default: me(() => [
            k(pe(ys), { class: "pa-0" }, {
              default: me(() => [
                k(pe(Af), {
                  "aria-label": `Color picker for ${s.label || "color selection"}`,
                  "model-value": s.modelValue,
                  modes: o.value,
                  "onUpdate:modelValue": l[3] || (l[3] = (u) => i("update:modelValue", u))
                }, null, 8, ["aria-label", "model-value", "modes"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }));
  }
}), oh = /* @__PURE__ */ He(rh, [["__scopeId", "data-v-dc71dcc5"]]), sh = ["disabled", "aria-pressed", "onClick"], lh = { class: "gs-filter__title" }, Yr = 48, uh = /* @__PURE__ */ ke({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, i = t;
    function a(d) {
      d.value !== n.modelValue && i("update:modelValue", d.value);
    }
    const r = W(null), o = W(!1), s = W(!1);
    function l() {
      const d = r.value;
      d && (o.value = d.scrollLeft > 1, s.value = d.scrollLeft + d.clientWidth < d.scrollWidth - 1);
    }
    function u(d) {
      var b, v;
      const f = r.value, h = f == null ? void 0 : f.querySelector(".gs-filter__option--active");
      if (!f || !h) return;
      const m = h.offsetLeft, g = m + h.offsetWidth;
      m < f.scrollLeft ? (b = f.scrollTo) == null || b.call(f, { left: m - Yr, behavior: d }) : g > f.scrollLeft + f.clientWidth && ((v = f.scrollTo) == null || v.call(f, { left: g + Yr - f.clientWidth, behavior: d }));
    }
    let c;
    return Bt(() => {
      u("auto"), l(), typeof ResizeObserver < "u" && r.value && (c = new ResizeObserver(l), c.observe(r.value));
    }), Qe(() => c == null ? void 0 : c.disconnect()), re(
      () => n.modelValue,
      () => u("smooth"),
      { flush: "post" }
    ), re(() => n.categories, l, { flush: "post" }), (d, f) => (G(), ne("div", {
      ref_key: "root",
      ref: r,
      class: F([
        "gs-filter",
        `gs-filter--${d.variant}`,
        { "gs-filter--fade-start": o.value, "gs-filter--fade-end": s.value }
      ]),
      role: "group",
      onScrollPassive: l
    }, [
      (G(!0), ne(we, null, Mt(d.categories, (h) => (G(), ne("button", {
        key: h.value,
        type: "button",
        class: F(["gs-filter__option", { "gs-filter__option--active": h.value === d.modelValue }]),
        style: q(h.activeColor ? { "--gs-filter-active-bg": h.activeColor } : void 0),
        disabled: h.disabled,
        "aria-pressed": h.value === d.modelValue,
        onClick: (m) => a(h)
      }, [
        tt(d.$slots, "icon", {
          category: h,
          active: h.value === d.modelValue
        }, void 0, !0),
        C("span", lh, fe(h.title), 1)
      ], 14, sh))), 128))
    ], 34));
  }
}), ch = /* @__PURE__ */ He(uh, [["__scopeId", "data-v-f0240d86"]]), dh = ke({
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
}), fh = { class: "gs-tabs" }, vh = ["disabled", "onClick"];
function hh(e, t, n, i, a, r) {
  return G(), ne("div", fh, [
    (G(!0), ne(we, null, Mt(e.tabs, (o, s) => (G(), ne("button", {
      key: s,
      class: F(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (l) => e.selectTab(o)
    }, fe(o.label), 11, vh))), 128))
  ]);
}
const gh = /* @__PURE__ */ He(dh, [["render", hh], ["__scopeId", "data-v-b020e60d"]]), mh = ["src"], bh = /* @__PURE__ */ ke({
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
    return (r, o) => (G(), ne("div", {
      style: q({
        backgroundColor: `${a.value}`,
        gap: r.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      r.icon && r.icon.startsWith("mdi") ? (G(), Ge(Pe, {
        key: 0,
        icon: r.icon,
        size: "16px",
        style: q({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : r.icon && !r.icon.startsWith("mdi") ? (G(), ne("img", {
        key: 1,
        src: r.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, mh)) : Ie("", !0),
      C("span", {
        style: q({ color: n.value, fontWeight: r.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, fe(r.label), 5)
    ], 4));
  }
}), ph = /* @__PURE__ */ He(bh, [["__scopeId", "data-v-6b4861a9"]]), yh = /* @__PURE__ */ ke({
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
    return (i, a) => (G(), ne("hr", {
      style: q({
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
}), wh = /* @__PURE__ */ He(yh, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var ia = 9e15, Nt = 1e9, aa = "0123456789abcdef", qn = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", Xn = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", ra = {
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
  maxE: ia,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Hs, pt, Y = !0, ci = "[DecimalError] ", Tt = ci + "Invalid argument: ", Ms = ci + "Precision limit exceeded", Fs = ci + "crypto unavailable", Ds = "[object Decimal]", Oe = Math.floor, xe = Math.pow, Sh = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, _h = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Ch = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, $s = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, it = 1e7, j = 7, Eh = 9007199254740991, kh = qn.length - 1, oa = Xn.length - 1, B = { toStringTag: Ds };
B.absoluteValue = B.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), U(e);
};
B.ceil = function() {
  return U(new this.constructor(this), this.e + 1, 2);
};
B.clampedTo = B.clamp = function(e, t) {
  var n, i = this, a = i.constructor;
  if (e = new a(e), t = new a(t), !e.s || !t.s) return new a(NaN);
  if (e.gt(t)) throw Error(Tt + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new a(i);
};
B.comparedTo = B.cmp = function(e) {
  var t, n, i, a, r = this, o = r.d, s = (e = new r.constructor(e)).d, l = r.s, u = e.s;
  if (!o || !s)
    return !l || !u ? NaN : l !== u ? l : o === s ? 0 : !o ^ l < 0 ? 1 : -1;
  if (!o[0] || !s[0]) return o[0] ? l : s[0] ? -u : 0;
  if (l !== u) return l;
  if (r.e !== e.e) return r.e > e.e ^ l < 0 ? 1 : -1;
  for (i = o.length, a = s.length, t = 0, n = i < a ? i : a; t < n; ++t)
    if (o[t] !== s[t]) return o[t] > s[t] ^ l < 0 ? 1 : -1;
  return i === a ? 0 : i > a ^ l < 0 ? 1 : -1;
};
B.cosine = B.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + j, i.rounding = 1, n = xh(i, Ws(i, n)), i.precision = e, i.rounding = t, U(pt == 2 || pt == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
B.cubeRoot = B.cbrt = function() {
  var e, t, n, i, a, r, o, s, l, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (Y = !1, r = c.s * xe(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Te(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = xe(n, 1 / 3), e = Oe((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(r.toString()), o = (e = d.precision) + 3; ; )
    if (s = i, l = s.times(s).times(s), u = l.plus(c), i = be(u.plus(c).times(s), u.plus(l), o + 2, 1), Te(s.d).slice(0, o) === (n = Te(i.d)).slice(0, o))
      if (n = n.slice(o - 3, o + 1), n == "9999" || !a && n == "4999") {
        if (!a && (U(s, e + 1, 0), s.times(s).times(s).eq(c))) {
          i = s;
          break;
        }
        o += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (U(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return Y = !0, U(i, e, d.rounding, t);
};
B.decimalPlaces = B.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - Oe(this.e / j)) * j, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
B.dividedBy = B.div = function(e) {
  return be(this, new this.constructor(e));
};
B.dividedToIntegerBy = B.divToInt = function(e) {
  var t = this, n = t.constructor;
  return U(be(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
B.equals = B.eq = function(e) {
  return this.cmp(e) === 0;
};
B.floor = function() {
  return U(new this.constructor(this), this.e + 1, 3);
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
  n = o.precision, i = o.rounding, o.precision = n + Math.max(r.e, r.sd()) + 4, o.rounding = 1, a = r.d.length, a < 32 ? (e = Math.ceil(a / 3), t = (1 / fi(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = en(o, 1, r.times(t), new o(1), !0);
  for (var l, u = e, c = new o(8); u--; )
    l = r.times(r), r = s.minus(l.times(c.minus(l.times(c))));
  return U(r, o.precision = n, o.rounding = i, !0);
};
B.hyperbolicSine = B.sinh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  if (!a.isFinite() || a.isZero()) return new r(a);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(a.e, a.sd()) + 4, r.rounding = 1, i = a.d.length, i < 3)
    a = en(r, 2, a, a, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, a = a.times(1 / fi(5, e)), a = en(r, 2, a, a, !0);
    for (var o, s = new r(5), l = new r(16), u = new r(20); e--; )
      o = a.times(a), a = a.times(s.plus(o.times(l.times(o).plus(u))));
  }
  return r.precision = t, r.rounding = n, U(a, t, n, !0);
};
B.hyperbolicTangent = B.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, be(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
B.inverseCosine = B.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, a = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? st(t, i, a) : new t(0) : new t(NaN) : e.isZero() ? st(t, i + 4, a).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = a, e.times(2));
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
  return a.isFinite() ? a.e >= 0 ? new r(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (e = r.precision, t = r.rounding, i = a.sd(), Math.max(i, e) < 2 * -a.e - 1 ? U(new r(a), e, t, !0) : (r.precision = n = i - a.e, a = be(a.plus(1), new r(1).minus(a), n + e, 1), r.precision = e + 4, r.rounding = 1, a = a.ln(), r.precision = e, r.rounding = t, a.times(0.5))) : new r(NaN);
};
B.inverseSine = B.asin = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isZero() ? new r(a) : (t = a.abs().cmp(1), n = r.precision, i = r.rounding, t !== -1 ? t === 0 ? (e = st(r, n + 4, i).times(0.5), e.s = a.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, a = a.div(new r(1).minus(a.times(a)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = i, a.times(2)));
};
B.inverseTangent = B.atan = function() {
  var e, t, n, i, a, r, o, s, l, u = this, c = u.constructor, d = c.precision, f = c.rounding;
  if (u.isFinite()) {
    if (u.isZero())
      return new c(u);
    if (u.abs().eq(1) && d + 4 <= oa)
      return o = st(c, d + 4, f).times(0.25), o.s = u.s, o;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= oa)
      return o = st(c, d + 4, f).times(0.5), o.s = u.s, o;
  }
  for (c.precision = s = d + 10, c.rounding = 1, n = Math.min(28, s / j + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (Y = !1, t = Math.ceil(s / j), i = 1, l = u.times(u), o = new c(u), a = u; e !== -1; )
    if (a = a.times(l), r = o.minus(a.div(i += 2)), a = a.times(l), o = r.plus(a.div(i += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === r.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), Y = !0, U(o, c.precision = d, c.rounding = f, !0);
};
B.isFinite = function() {
  return !!this.d;
};
B.isInteger = B.isInt = function() {
  return !!this.d && Oe(this.e / j) > this.d.length - 2;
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
  var t, n, i, a, r, o, s, l, u = this, c = u.constructor, d = c.precision, f = c.rounding, h = 5;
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
      for (a = n[0]; a % 10 === 0; ) a /= 10;
      r = a !== 1;
    }
  if (Y = !1, s = d + h, o = xt(u, s), i = t ? Zn(c, s + 10) : xt(e, s), l = be(o, i, s, 1), bn(l.d, a = d, f))
    do
      if (s += 10, o = xt(u, s), i = t ? Zn(c, s + 10) : xt(e, s), l = be(o, i, s, 1), !r) {
        +Te(l.d).slice(a + 1, a + 15) + 1 == 1e14 && (l = U(l, d + 1, 0));
        break;
      }
    while (bn(l.d, a += 10, f));
  return Y = !0, U(l, d, f);
};
B.minus = B.sub = function(e) {
  var t, n, i, a, r, o, s, l, u, c, d, f, h = this, m = h.constructor;
  if (e = new m(e), !h.d || !e.d)
    return !h.s || !e.s ? e = new m(NaN) : h.d ? e.s = -e.s : e = new m(e.d || h.s !== e.s ? h : NaN), e;
  if (h.s != e.s)
    return e.s = -e.s, h.plus(e);
  if (u = h.d, f = e.d, s = m.precision, l = m.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new m(h);
    else return new m(l === 3 ? -0 : 0);
    return Y ? U(e, s, l) : e;
  }
  if (n = Oe(e.e / j), c = Oe(h.e / j), u = u.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = u, r = -r, o = f.length) : (t = f, n = c, o = u.length), i = Math.max(Math.ceil(s / j), o) + 2, r > i && (r = i, t.length = 1), t.reverse(), i = r; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = u.length, o = f.length, d = i < o, d && (o = i), i = 0; i < o; i++)
      if (u[i] != f[i]) {
        d = u[i] < f[i];
        break;
      }
    r = 0;
  }
  for (d && (t = u, u = f, f = t, e.s = -e.s), o = u.length, i = f.length - o; i > 0; --i) u[o++] = 0;
  for (i = f.length; i > r; ) {
    if (u[--i] < f[i]) {
      for (a = i; a && u[--a] === 0; ) u[a] = it - 1;
      --u[a], u[i] += it;
    }
    u[i] -= f[i];
  }
  for (; u[--o] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (e.d = u, e.e = di(u, n), Y ? U(e, s, l) : e) : new m(l === 3 ? -0 : 0);
};
B.modulo = B.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? U(new i(n), i.precision, i.rounding) : (Y = !1, i.modulo == 9 ? (t = be(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = be(n, e, 0, i.modulo, 1), t = t.times(e), Y = !0, n.minus(t));
};
B.naturalExponential = B.exp = function() {
  return sa(this);
};
B.naturalLogarithm = B.ln = function() {
  return xt(this);
};
B.negated = B.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, U(e);
};
B.plus = B.add = function(e) {
  var t, n, i, a, r, o, s, l, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, s = f.precision, l = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), Y ? U(e, s, l) : e;
  if (r = Oe(d.e / j), i = Oe(e.e / j), u = u.slice(), a = r - i, a) {
    for (a < 0 ? (n = u, a = -a, o = c.length) : (n = c, i = r, o = u.length), r = Math.ceil(s / j), o = r > o ? r + 1 : o + 1, a > o && (a = o, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (o = u.length, a = c.length, o - a < 0 && (a = o, n = c, c = u, u = n), t = 0; a; )
    t = (u[--a] = u[a] + c[a] + t) / it | 0, u[a] %= it;
  for (t && (u.unshift(t), ++i), o = u.length; u[--o] == 0; ) u.pop();
  return e.d = u, e.e = di(u, i), Y ? U(e, s, l) : e;
};
B.precision = B.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Tt + e);
  return n.d ? (t = Us(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
B.round = function() {
  var e = this, t = e.constructor;
  return U(new t(e), e.e + 1, t.rounding);
};
B.sine = B.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + j, i.rounding = 1, n = Ah(i, Ws(i, n)), i.precision = e, i.rounding = t, U(pt > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.squareRoot = B.sqrt = function() {
  var e, t, n, i, a, r, o = this, s = o.d, l = o.e, u = o.s, c = o.constructor;
  if (u !== 1 || !s || !s[0])
    return new c(!u || u < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
  for (Y = !1, u = Math.sqrt(+o), u == 0 || u == 1 / 0 ? (t = Te(s), (t.length + l) % 2 == 0 && (t += "0"), u = Math.sqrt(t), l = Oe((l + 1) / 2) - (l < 0 || l % 2), u == 1 / 0 ? t = "5e" + l : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + l), i = new c(t)) : i = new c(u.toString()), n = (l = c.precision) + 3; ; )
    if (r = i, i = r.plus(be(o, r, n + 2, 1)).times(0.5), Te(r.d).slice(0, n) === (t = Te(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !a && t == "4999") {
        if (!a && (U(r, l + 1, 0), r.times(r).eq(o))) {
          i = r;
          break;
        }
        n += 4, a = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (U(i, l + 1, 1), e = !i.times(i).eq(o));
        break;
      }
  return Y = !0, U(i, l, c.rounding, e);
};
B.tangent = B.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = be(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, U(pt == 2 || pt == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
B.times = B.mul = function(e) {
  var t, n, i, a, r, o, s, l, u, c = this, d = c.constructor, f = c.d, h = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !h || !h[0])
    return new d(!e.s || f && !f[0] && !h || h && !h[0] && !f ? NaN : !f || !h ? e.s / 0 : e.s * 0);
  for (n = Oe(c.e / j) + Oe(e.e / j), l = f.length, u = h.length, l < u && (r = f, f = h, h = r, o = l, l = u, u = o), r = [], o = l + u, i = o; i--; ) r.push(0);
  for (i = u; --i >= 0; ) {
    for (t = 0, a = l + i; a > i; )
      s = r[a] + h[i] * f[a - i - 1] + t, r[a--] = s % it | 0, t = s / it | 0;
    r[a] = (r[a] + t) % it | 0;
  }
  for (; !r[--o]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = di(r, n), Y ? U(e, d.precision, d.rounding) : e;
};
B.toBinary = function(e, t) {
  return za(this, 2, e, t);
};
B.toDecimalPlaces = B.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (Fe(e, 0, Nt), t === void 0 ? t = i.rounding : Fe(t, 0, 8), U(n, e + n.e + 1, t));
};
B.toExponential = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = ct(i, !0) : (Fe(e, 0, Nt), t === void 0 ? t = a.rounding : Fe(t, 0, 8), i = U(new a(i), e + 1, t), n = ct(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toFixed = function(e, t) {
  var n, i, a = this, r = a.constructor;
  return e === void 0 ? n = ct(a) : (Fe(e, 0, Nt), t === void 0 ? t = r.rounding : Fe(t, 0, 8), i = U(new r(a), e + a.e + 1, t), n = ct(i, !1, e + i.e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
B.toFraction = function(e) {
  var t, n, i, a, r, o, s, l, u, c, d, f, h = this, m = h.d, g = h.constructor;
  if (!m) return new g(h);
  if (u = n = new g(1), i = l = new g(0), t = new g(i), r = t.e = Us(m) - h.e - 1, o = r % j, t.d[0] = xe(10, o < 0 ? j + o : o), e == null)
    e = r > 0 ? t : u;
  else {
    if (s = new g(e), !s.isInt() || s.lt(u)) throw Error(Tt + s);
    e = s.gt(t) ? r > 0 ? t : u : s;
  }
  for (Y = !1, s = new g(Te(m)), c = g.precision, g.precision = r = m.length * j * 2; d = be(s, t, 0, 1, 1), a = n.plus(d.times(i)), a.cmp(e) != 1; )
    n = i, i = a, a = u, u = l.plus(d.times(a)), l = a, a = t, t = s.minus(d.times(a)), s = a;
  return a = be(e.minus(n), i, 0, 1, 1), l = l.plus(a.times(u)), n = n.plus(a.times(i)), l.s = u.s = h.s, f = be(u, i, r, 1).minus(h).abs().cmp(be(l, n, r, 1).minus(h).abs()) < 1 ? [u, i] : [l, n], g.precision = c, Y = !0, f;
};
B.toHexadecimal = B.toHex = function(e, t) {
  return za(this, 16, e, t);
};
B.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : Fe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (Y = !1, n = be(n, e, 0, t, 1).times(e), Y = !0, U(n)) : (e.s = n.s, n = e), n;
};
B.toNumber = function() {
  return +this;
};
B.toOctal = function(e, t) {
  return za(this, 8, e, t);
};
B.toPower = B.pow = function(e) {
  var t, n, i, a, r, o, s = this, l = s.constructor, u = +(e = new l(e));
  if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new l(xe(+s, u));
  if (s = new l(s), s.eq(1)) return s;
  if (i = l.precision, r = l.rounding, e.eq(1)) return U(s, i, r);
  if (t = Oe(e.e / j), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Eh)
    return a = Gs(l, s, n, i), e.s < 0 ? new l(1).div(a) : U(a, i, r);
  if (o = s.s, o < 0) {
    if (t < e.d.length - 1) return new l(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1)
      return s.s = o, s;
  }
  return n = xe(+s, u), t = n == 0 || !isFinite(n) ? Oe(u * (Math.log("0." + Te(s.d)) / Math.LN10 + s.e + 1)) : new l(n + "").e, t > l.maxE + 1 || t < l.minE - 1 ? new l(t > 0 ? o / 0 : 0) : (Y = !1, l.rounding = s.s = 1, n = Math.min(12, (t + "").length), a = sa(e.times(xt(s, i + n)), i), a.d && (a = U(a, i + 5, 1), bn(a.d, i, r) && (t = i + 10, a = U(sa(e.times(xt(s, t + n)), t), t + 5, 1), +Te(a.d).slice(i + 1, i + 15) + 1 == 1e14 && (a = U(a, i + 1, 0)))), a.s = o, Y = !0, l.rounding = r, U(a, i, r));
};
B.toPrecision = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = ct(i, i.e <= a.toExpNeg || i.e >= a.toExpPos) : (Fe(e, 1, Nt), t === void 0 ? t = a.rounding : Fe(t, 0, 8), i = U(new a(i), e, t), n = ct(i, e <= i.e || i.e <= a.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
B.toSignificantDigits = B.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (Fe(e, 1, Nt), t === void 0 ? t = i.rounding : Fe(t, 0, 8)), U(new i(n), e, t);
};
B.toString = function() {
  var e = this, t = e.constructor, n = ct(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
B.truncated = B.trunc = function() {
  return U(new this.constructor(this), this.e + 1, 1);
};
B.valueOf = B.toJSON = function() {
  var e = this, t = e.constructor, n = ct(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Te(e) {
  var t, n, i, a = e.length - 1, r = "", o = e[0];
  if (a > 0) {
    for (r += o, t = 1; t < a; t++)
      i = e[t] + "", n = j - i.length, n && (r += Et(n)), r += i;
    o = e[t], i = o + "", n = j - i.length, n && (r += Et(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return r + o;
}
function Fe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Tt + e);
}
function bn(e, t, n, i) {
  var a, r, o, s;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += j, a = 0) : (a = Math.ceil((t + 1) / j), t %= j), r = xe(10, j - t), s = e[a] % r | 0, i == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == r || n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 100 | 0) == xe(10, t - 2) - 1 || (s == r / 2 || s == 0) && (e[a + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (i || n < 4) && s == 9999 || !i && n > 3 && s == 4999) : o = ((i || n < 4) && s + 1 == r || !i && n > 3 && s + 1 == r / 2) && (e[a + 1] / r / 1e3 | 0) == xe(10, t - 3) - 1, o;
}
function Ln(e, t, n) {
  for (var i, a = [0], r, o = 0, s = e.length; o < s; ) {
    for (r = a.length; r--; ) a[r] *= t;
    for (a[0] += aa.indexOf(e.charAt(o++)), i = 0; i < a.length; i++)
      a[i] > n - 1 && (a[i + 1] === void 0 && (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
  }
  return a.reverse();
}
function xh(e, t) {
  var n, i, a;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), a = (1 / fi(4, n)).toString()) : (n = 16, a = "2.3283064365386962890625e-10"), e.precision += n, t = en(e, 1, t.times(a), new e(1));
  for (var r = n; r--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var be = /* @__PURE__ */ function() {
  function e(i, a, r) {
    var o, s = 0, l = i.length;
    for (i = i.slice(); l--; )
      o = i[l] * a + s, i[l] = o % r | 0, s = o / r | 0;
    return s && i.unshift(s), i;
  }
  function t(i, a, r, o) {
    var s, l;
    if (r != o)
      l = r > o ? 1 : -1;
    else
      for (s = l = 0; s < r; s++)
        if (i[s] != a[s]) {
          l = i[s] > a[s] ? 1 : -1;
          break;
        }
    return l;
  }
  function n(i, a, r, o) {
    for (var s = 0; r--; )
      i[r] -= s, s = i[r] < a[r] ? 1 : 0, i[r] = s * o + i[r] - a[r];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, a, r, o, s, l) {
    var u, c, d, f, h, m, g, b, v, p, y, S, P, w, T, x, O, D, V, _, A = i.constructor, I = i.s == a.s ? 1 : -1, L = i.d, N = a.d;
    if (!L || !L[0] || !N || !N[0])
      return new A(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !a.s || (L ? N && L[0] == N[0] : !N) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          L && L[0] == 0 || !N ? I * 0 : I / 0
        )
      );
    for (l ? (h = 1, c = i.e - a.e) : (l = it, h = j, c = Oe(i.e / h) - Oe(a.e / h)), V = N.length, O = L.length, v = new A(I), p = v.d = [], d = 0; N[d] == (L[d] || 0); d++) ;
    if (N[d] > (L[d] || 0) && c--, r == null ? (w = r = A.precision, o = A.rounding) : s ? w = r + (i.e - a.e) + 1 : w = r, w < 0)
      p.push(1), m = !0;
    else {
      if (w = w / h + 2 | 0, d = 0, V == 1) {
        for (f = 0, N = N[0], w++; (d < O || f) && w--; d++)
          T = f * l + (L[d] || 0), p[d] = T / N | 0, f = T % N | 0;
        m = f || d < O;
      } else {
        for (f = l / (N[0] + 1) | 0, f > 1 && (N = e(N, f, l), L = e(L, f, l), V = N.length, O = L.length), x = V, y = L.slice(0, V), S = y.length; S < V; ) y[S++] = 0;
        _ = N.slice(), _.unshift(0), D = N[0], N[1] >= l / 2 && ++D;
        do
          f = 0, u = t(N, y, V, S), u < 0 ? (P = y[0], V != S && (P = P * l + (y[1] || 0)), f = P / D | 0, f > 1 ? (f >= l && (f = l - 1), g = e(N, f, l), b = g.length, S = y.length, u = t(g, y, b, S), u == 1 && (f--, n(g, V < b ? _ : N, b, l))) : (f == 0 && (u = f = 1), g = N.slice()), b = g.length, b < S && g.unshift(0), n(y, g, S, l), u == -1 && (S = y.length, u = t(N, y, V, S), u < 1 && (f++, n(y, V < S ? _ : N, S, l))), S = y.length) : u === 0 && (f++, y = [0]), p[d++] = f, u && y[0] ? y[S++] = L[x] || 0 : (y = [L[x]], S = 1);
        while ((x++ < O || y[0] !== void 0) && w--);
        m = y[0] !== void 0;
      }
      p[0] || p.shift();
    }
    if (h == 1)
      v.e = c, Hs = m;
    else {
      for (d = 1, f = p[0]; f >= 10; f /= 10) d++;
      v.e = d + c * h - 1, U(v, s ? r + v.e + 1 : r, o, m);
    }
    return v;
  };
}();
function U(e, t, n, i) {
  var a, r, o, s, l, u, c, d, f, h = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
    if (r = t - a, r < 0)
      r += j, o = t, c = d[f = 0], l = c / xe(10, a - o - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / j), s = d.length, f >= s)
      if (i) {
        for (; s++ <= f; ) d.push(0);
        c = l = 0, a = 1, r %= j, o = r - j + 1;
      } else
        break e;
    else {
      for (c = s = d[f], a = 1; s >= 10; s /= 10) a++;
      r %= j, o = r - j + a, l = o < 0 ? 0 : c / xe(10, a - o - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % xe(10, a - o - 1)), u = n < 4 ? (l || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? o > 0 ? c / xe(10, a - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = xe(10, (j - t % j) % j), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = xe(10, j - r), d[f] = o > 0 ? (c / xe(10, a - o) % xe(10, o) | 0) * s : 0), u)
      for (; ; )
        if (f == 0) {
          for (r = 1, o = d[0]; o >= 10; o /= 10) r++;
          for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
          r != s && (e.e++, d[0] == it && (d[0] = 1));
          break;
        } else {
          if (d[f] += s, d[f] != it) break;
          d[f--] = 0, s = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return Y && (e.e > h.maxE ? (e.d = null, e.e = NaN) : e.e < h.minE && (e.e = 0, e.d = [0])), e;
}
function ct(e, t, n) {
  if (!e.isFinite()) return zs(e);
  var i, a = e.e, r = Te(e.d), o = r.length;
  return t ? (n && (i = n - o) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Et(i) : o > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : a < 0 ? (r = "0." + Et(-a - 1) + r, n && (i = n - o) > 0 && (r += Et(i))) : a >= o ? (r += Et(a + 1 - o), n && (i = n - a - 1) > 0 && (r = r + "." + Et(i))) : ((i = a + 1) < o && (r = r.slice(0, i) + "." + r.slice(i)), n && (i = n - o) > 0 && (a + 1 === o && (r += "."), r += Et(i))), r;
}
function di(e, t) {
  var n = e[0];
  for (t *= j; n >= 10; n /= 10) t++;
  return t;
}
function Zn(e, t, n) {
  if (t > kh)
    throw Y = !0, n && (e.precision = n), Error(Ms);
  return U(new e(qn), t, 1, !0);
}
function st(e, t, n) {
  if (t > oa) throw Error(Ms);
  return U(new e(Xn), t, n, !0);
}
function Us(e) {
  var t = e.length - 1, n = t * j + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Et(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Gs(e, t, n, i) {
  var a, r = new e(1), o = Math.ceil(i / j + 4);
  for (Y = !1; ; ) {
    if (n % 2 && (r = r.times(t), Jr(r.d, o) && (a = !0)), n = Oe(n / 2), n === 0) {
      n = r.d.length - 1, a && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Jr(t.d, o);
  }
  return Y = !0, r;
}
function Kr(e) {
  return e.d[e.d.length - 1] & 1;
}
function js(e, t, n) {
  for (var i, a, r = new e(t[0]), o = 0; ++o < t.length; ) {
    if (a = new e(t[o]), !a.s) {
      r = a;
      break;
    }
    i = r.cmp(a), (i === n || i === 0 && r.s === n) && (r = a);
  }
  return r;
}
function sa(e, t) {
  var n, i, a, r, o, s, l, u = 0, c = 0, d = 0, f = e.constructor, h = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (Y = !1, l = m) : l = t, s = new f(0.03125); e.e > -2; )
    e = e.times(s), d += 5;
  for (i = Math.log(xe(2, d)) / Math.LN10 * 2 + 5 | 0, l += i, n = r = o = new f(1), f.precision = l; ; ) {
    if (r = U(r.times(e), l, 1), n = n.times(++c), s = o.plus(be(r, n, l, 1)), Te(s.d).slice(0, l) === Te(o.d).slice(0, l)) {
      for (a = d; a--; ) o = U(o.times(o), l, 1);
      if (t == null)
        if (u < 3 && bn(o.d, l - i, h, u))
          f.precision = l += 10, n = r = s = new f(1), c = 0, u++;
        else
          return U(o, f.precision = m, h, Y = !0);
      else
        return f.precision = m, o;
    }
    o = s;
  }
}
function xt(e, t) {
  var n, i, a, r, o, s, l, u, c, d, f, h = 1, m = 10, g = e, b = g.d, v = g.constructor, p = v.rounding, y = v.precision;
  if (g.s < 0 || !b || !b[0] || !g.e && b[0] == 1 && b.length == 1)
    return new v(b && !b[0] ? -1 / 0 : g.s != 1 ? NaN : b ? 0 : g);
  if (t == null ? (Y = !1, c = y) : c = t, v.precision = c += m, n = Te(b), i = n.charAt(0), Math.abs(r = g.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = Te(g.d), i = n.charAt(0), h++;
    r = g.e, i > 1 ? (g = new v("0." + n), r++) : g = new v(i + "." + n.slice(1));
  } else
    return u = Zn(v, c + 2, y).times(r + ""), g = xt(new v(i + "." + n.slice(1)), c - m).plus(u), v.precision = y, t == null ? U(g, y, p, Y = !0) : g;
  for (d = g, l = o = g = be(g.minus(1), g.plus(1), c, 1), f = U(g.times(g), c, 1), a = 3; ; ) {
    if (o = U(o.times(f), c, 1), u = l.plus(be(o, new v(a), c, 1)), Te(u.d).slice(0, c) === Te(l.d).slice(0, c))
      if (l = l.times(2), r !== 0 && (l = l.plus(Zn(v, c + 2, y).times(r + ""))), l = be(l, new v(h), c, 1), t == null)
        if (bn(l.d, c - m, p, s))
          v.precision = c += m, u = o = g = be(d.minus(1), d.plus(1), c, 1), f = U(g.times(g), c, 1), a = s = 1;
        else
          return U(l, v.precision = y, p, Y = !0);
      else
        return v.precision = y, l;
    l = u, a += 2;
  }
}
function zs(e) {
  return String(e.s * e.s / 0);
}
function On(e, t) {
  var n, i, a;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (a = t.length; t.charCodeAt(a - 1) === 48; --a) ;
  if (t = t.slice(i, a), t) {
    if (a -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % j, n < 0 && (i += j), i < a) {
      for (i && e.d.push(+t.slice(0, i)), a -= j; i < a; ) e.d.push(+t.slice(i, i += j));
      t = t.slice(i), i = j - t.length;
    } else
      i -= a;
    for (; i--; ) t += "0";
    e.d.push(+t), Y && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Ph(e, t) {
  var n, i, a, r, o, s, l, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), $s.test(t)) return On(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (_h.test(t))
    n = 16, t = t.toLowerCase();
  else if (Sh.test(t))
    n = 2;
  else if (Ch.test(t))
    n = 8;
  else
    throw Error(Tt + t);
  for (r = t.search(/p/i), r > 0 ? (l = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), o = r >= 0, i = e.constructor, o && (t = t.replace(".", ""), s = t.length, r = s - r, a = Gs(i, new i(n), r, r * 2)), u = Ln(t, n, it), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new i(e.s * 0) : (e.e = di(u, c), e.d = u, Y = !1, o && (e = be(e, a, s * 4)), l && (e = e.times(Math.abs(l) < 54 ? xe(2, l) : _n.pow(2, l))), Y = !0, e);
}
function Ah(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : en(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / fi(5, n)), t = en(e, 2, t, t);
  for (var a, r = new e(5), o = new e(16), s = new e(20); n--; )
    a = t.times(t), t = t.times(r.plus(a.times(o.times(a).minus(s))));
  return t;
}
function en(e, t, n, i, a) {
  var r, o, s, l, u = e.precision, c = Math.ceil(u / j);
  for (Y = !1, l = n.times(n), s = new e(i); ; ) {
    if (o = be(s.times(l), new e(t++ * t++), u, 1), s = a ? i.plus(o) : i.minus(o), i = be(o.times(l), new e(t++ * t++), u, 1), o = s.plus(i), o.d[c] !== void 0) {
      for (r = c; o.d[r] === s.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = s, s = i, i = o, o = r;
  }
  return Y = !0, o.d.length = c + 1, o;
}
function fi(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Ws(e, t) {
  var n, i = t.s < 0, a = st(e, e.precision, 1), r = a.times(0.5);
  if (t = t.abs(), t.lte(r))
    return pt = i ? 4 : 1, t;
  if (n = t.divToInt(a), n.isZero())
    pt = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(a)), t.lte(r))
      return pt = Kr(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    pt = Kr(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(a).abs();
}
function za(e, t, n, i) {
  var a, r, o, s, l, u, c, d, f, h = e.constructor, m = n !== void 0;
  if (m ? (Fe(n, 1, Nt), i === void 0 ? i = h.rounding : Fe(i, 0, 8)) : (n = h.precision, i = h.rounding), !e.isFinite())
    c = zs(e);
  else {
    for (c = ct(e), o = c.indexOf("."), m ? (a = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : a = t, o >= 0 && (c = c.replace(".", ""), f = new h(1), f.e = c.length - o, f.d = Ln(ct(f), 10, a), f.e = f.d.length), d = Ln(c, 10, a), r = l = d.length; d[--l] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (o < 0 ? r-- : (e = new h(e), e.d = d, e.e = r, e = be(e, f, n, i, 0, a), d = e.d, r = e.e, u = Hs), o = d[n], s = a / 2, u = u || d[n + 1] !== void 0, u = i < 4 ? (o !== void 0 || u) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : o > s || o === s && (i === 4 || u || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > a - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (l = d.length; !d[l - 1]; --l) ;
      for (o = 0, c = ""; o < l; o++) c += aa.charAt(d[o]);
      if (m) {
        if (l > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --l; l % o; l++) c += "0";
            for (d = Ln(c, a, t), l = d.length; !d[l - 1]; --l) ;
            for (o = 1, c = "1."; o < l; o++) c += aa.charAt(d[o]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (r < 0 ? "p" : "p+") + r;
      } else if (r < 0) {
        for (; ++r; ) c = "0" + c;
        c = "0." + c;
      } else if (++r > l) for (r -= l; r--; ) c += "0";
      else r < l && (c = c.slice(0, r) + "." + c.slice(r));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function Jr(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Th(e) {
  return new this(e).abs();
}
function Bh(e) {
  return new this(e).acos();
}
function Ih(e) {
  return new this(e).acosh();
}
function Lh(e, t) {
  return new this(e).plus(t);
}
function Oh(e) {
  return new this(e).asin();
}
function Nh(e) {
  return new this(e).asinh();
}
function Rh(e) {
  return new this(e).atan();
}
function Vh(e) {
  return new this(e).atanh();
}
function Hh(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, a = this.rounding, r = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = st(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? st(this, i, a) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = st(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(be(e, t, r, 1)), t = st(this, r, 1), this.precision = i, this.rounding = a, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(be(e, t, r, 1)), n;
}
function Mh(e) {
  return new this(e).cbrt();
}
function Fh(e) {
  return U(e = new this(e), e.e + 1, 2);
}
function Dh(e, t, n) {
  return new this(e).clamp(t, n);
}
function $h(e) {
  if (!e || typeof e != "object") throw Error(ci + "Object expected");
  var t, n, i, a = e.defaults === !0, r = [
    "precision",
    1,
    Nt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -9e15,
    0,
    "toExpPos",
    0,
    ia,
    "maxE",
    0,
    ia,
    "minE",
    -9e15,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], a && (this[n] = ra[n]), (i = e[n]) !== void 0)
      if (Oe(i) === i && i >= r[t + 1] && i <= r[t + 2]) this[n] = i;
      else throw Error(Tt + n + ": " + i);
  if (n = "crypto", a && (this[n] = ra[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Fs);
      else
        this[n] = !1;
    else
      throw Error(Tt + n + ": " + i);
  return this;
}
function Uh(e) {
  return new this(e).cos();
}
function Gh(e) {
  return new this(e).cosh();
}
function qs(e) {
  var t, n, i;
  function a(r) {
    var o, s, l, u = this;
    if (!(u instanceof a)) return new a(r);
    if (u.constructor = a, Qr(r)) {
      u.s = r.s, Y ? !r.d || r.e > a.maxE ? (u.e = NaN, u.d = null) : r.e < a.minE ? (u.e = 0, u.d = [0]) : (u.e = r.e, u.d = r.d.slice()) : (u.e = r.e, u.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (l = typeof r, l === "number") {
      if (r === 0) {
        u.s = 1 / r < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, u.s = -1) : u.s = 1, r === ~~r && r < 1e7) {
        for (o = 0, s = r; s >= 10; s /= 10) o++;
        Y ? o > a.maxE ? (u.e = NaN, u.d = null) : o < a.minE ? (u.e = 0, u.d = [0]) : (u.e = o, u.d = [r]) : (u.e = o, u.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return On(u, r.toString());
    }
    if (l === "string")
      return (s = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (s === 43 && (r = r.slice(1)), u.s = 1), $s.test(r) ? On(u, r) : Ph(u, r);
    if (l === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, On(u, r.toString());
    throw Error(Tt + r);
  }
  if (a.prototype = B, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = $h, a.clone = qs, a.isDecimal = Qr, a.abs = Th, a.acos = Bh, a.acosh = Ih, a.add = Lh, a.asin = Oh, a.asinh = Nh, a.atan = Rh, a.atanh = Vh, a.atan2 = Hh, a.cbrt = Mh, a.ceil = Fh, a.clamp = Dh, a.cos = Uh, a.cosh = Gh, a.div = jh, a.exp = zh, a.floor = Wh, a.hypot = qh, a.ln = Xh, a.log = Zh, a.log10 = Kh, a.log2 = Yh, a.max = Jh, a.min = Qh, a.mod = eg, a.mul = tg, a.pow = ng, a.random = ig, a.round = ag, a.sign = rg, a.sin = og, a.sinh = sg, a.sqrt = lg, a.sub = ug, a.sum = cg, a.tan = dg, a.tanh = fg, a.trunc = vg, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return a.config(e), a;
}
function jh(e, t) {
  return new this(e).div(t);
}
function zh(e) {
  return new this(e).exp();
}
function Wh(e) {
  return U(e = new this(e), e.e + 1, 3);
}
function qh() {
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
function Qr(e) {
  return e instanceof _n || e && e.toStringTag === Ds || !1;
}
function Xh(e) {
  return new this(e).ln();
}
function Zh(e, t) {
  return new this(e).log(t);
}
function Yh(e) {
  return new this(e).log(2);
}
function Kh(e) {
  return new this(e).log(10);
}
function Jh() {
  return js(this, arguments, -1);
}
function Qh() {
  return js(this, arguments, 1);
}
function eg(e, t) {
  return new this(e).mod(t);
}
function tg(e, t) {
  return new this(e).mul(t);
}
function ng(e, t) {
  return new this(e).pow(t);
}
function ig(e) {
  var t, n, i, a, r = 0, o = new this(1), s = [];
  if (e === void 0 ? e = this.precision : Fe(e, 1, Nt), i = Math.ceil(e / j), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); r < i; )
        a = t[r], a >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : s[r++] = a % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); r < i; )
        a = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (s.push(a % 1e7), r += 4);
      r = i / 4;
    } else
      throw Error(Fs);
  else for (; r < i; ) s[r++] = Math.random() * 1e7 | 0;
  for (i = s[--r], e %= j, i && e && (a = xe(10, j - e), s[r] = (i / a | 0) * a); s[r] === 0; r--) s.pop();
  if (r < 0)
    n = 0, s = [0];
  else {
    for (n = -1; s[0] === 0; n -= j) s.shift();
    for (i = 1, a = s[0]; a >= 10; a /= 10) i++;
    i < j && (n -= j - i);
  }
  return o.e = n, o.d = s, o;
}
function ag(e) {
  return U(e = new this(e), e.e + 1, this.rounding);
}
function rg(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function og(e) {
  return new this(e).sin();
}
function sg(e) {
  return new this(e).sinh();
}
function lg(e) {
  return new this(e).sqrt();
}
function ug(e, t) {
  return new this(e).sub(t);
}
function cg() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (Y = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return Y = !0, U(n, this.precision, this.rounding);
}
function dg(e) {
  return new this(e).tan();
}
function fg(e) {
  return new this(e).tanh();
}
function vg(e) {
  return U(e = new this(e), e.e + 1, 1);
}
B[Symbol.for("nodejs.util.inspect.custom")] = B.toString;
B[Symbol.toStringTag] = "Decimal";
var _n = B.constructor = qs(ra);
qn = new _n(qn);
Xn = new _n(Xn);
var la = function(e, t) {
  return la = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (n[a] = i[a]);
  }, la(e, t);
};
function vi(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  la(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var ue = function() {
  return ue = Object.assign || function(t) {
    for (var n, i = 1, a = arguments.length; i < a; i++) {
      n = arguments[i];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, ue.apply(this, arguments);
};
function hg(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
function Ti(e, t, n) {
  if (arguments.length === 2) for (var i = 0, a = t.length, r; i < a; i++)
    (r || !(i in t)) && (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function Bi(e, t) {
  var n = t && t.cache ? t.cache : wg, i = t && t.serializer ? t.serializer : yg, a = t && t.strategy ? t.strategy : bg;
  return a(e, {
    cache: n,
    serializer: i
  });
}
function gg(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function mg(e, t, n, i) {
  var a = gg(i) ? i : n(i), r = t.get(a);
  return typeof r > "u" && (r = e.call(this, i), t.set(a, r)), r;
}
function Xs(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), a = n(i), r = t.get(a);
  return typeof r > "u" && (r = e.apply(this, i), t.set(a, r)), r;
}
function Zs(e, t, n, i, a) {
  return n.bind(t, e, i, a);
}
function bg(e, t) {
  var n = e.length === 1 ? mg : Xs;
  return Zs(e, this, n, t.cache.create(), t.serializer);
}
function pg(e, t) {
  return Zs(e, this, Xs, t.cache.create(), t.serializer);
}
var yg = function() {
  return JSON.stringify(arguments);
};
function Wa() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
Wa.prototype.get = function(e) {
  return this.cache[e];
};
Wa.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var wg = {
  create: function() {
    return new Wa();
  }
}, Ii = {
  variadic: pg
}, ae;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ae || (ae = {}));
var ye;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ye || (ye = {}));
var tn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(tn || (tn = {}));
function eo(e) {
  return e.type === ye.literal;
}
function Sg(e) {
  return e.type === ye.argument;
}
function Ys(e) {
  return e.type === ye.number;
}
function Ks(e) {
  return e.type === ye.date;
}
function Js(e) {
  return e.type === ye.time;
}
function Qs(e) {
  return e.type === ye.select;
}
function el(e) {
  return e.type === ye.plural;
}
function _g(e) {
  return e.type === ye.pound;
}
function tl(e) {
  return e.type === ye.tag;
}
function nl(e) {
  return !!(e && typeof e == "object" && e.type === tn.number);
}
function ua(e) {
  return !!(e && typeof e == "object" && e.type === tn.dateTime);
}
var il = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Cg = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Eg(e) {
  var t = {};
  return e.replace(Cg, function(n) {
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
var kg = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function xg(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(kg).filter(function(f) {
    return f.length > 0;
  }), n = [], i = 0, a = t; i < a.length; i++) {
    var r = a[i], o = r.split("/");
    if (o.length === 0)
      throw new Error("Invalid number skeleton");
    for (var s = o[0], l = o.slice(1), u = 0, c = l; u < c.length; u++) {
      var d = c[u];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: s, options: l });
  }
  return n;
}
function Pg(e) {
  return e.replace(/^(.*?)-/, "");
}
var to = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, al = /^(@+)?(\+|#+)?[rs]?$/g, Ag = /(\*)(0+)|(#+)(0+)|(0+)/g, rl = /^(0+)$/;
function no(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(al, function(n, i, a) {
    return typeof a != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : a === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof a == "string" ? a.length : 0)), "";
  }), t;
}
function ol(e) {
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
function Tg(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !rl.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function io(e) {
  var t = {}, n = ol(e);
  return n || t;
}
function Bg(e) {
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
        t.style = "unit", t.unit = Pg(a.options[0]);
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
        t = ue(ue(ue({}, t), { notation: "scientific" }), a.options.reduce(function(l, u) {
          return ue(ue({}, l), io(u));
        }, {}));
        continue;
      case "engineering":
        t = ue(ue(ue({}, t), { notation: "engineering" }), a.options.reduce(function(l, u) {
          return ue(ue({}, l), io(u));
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
        a.options[0].replace(Ag, function(l, u, c, d, f, h) {
          if (u)
            t.minimumIntegerDigits = c.length;
          else {
            if (d && f)
              throw new Error("We currently do not support maximum integer digits");
            if (h)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (rl.test(a.stem)) {
      t.minimumIntegerDigits = a.stem.length;
      continue;
    }
    if (to.test(a.stem)) {
      if (a.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      a.stem.replace(to, function(l, u, c, d, f, h) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && h ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + h.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = a.options[0];
      r === "w" ? t = ue(ue({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = ue(ue({}, t), no(r)));
      continue;
    }
    if (al.test(a.stem)) {
      t = ue(ue({}, t), no(a.stem));
      continue;
    }
    var o = ol(a.stem);
    o && (t = ue(ue({}, t), o));
    var s = Tg(a.stem);
    s && (t = ue(ue({}, t), s));
  }
  return t;
}
var Pn = {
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
function Ig(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var a = e.charAt(i);
    if (a === "j") {
      for (var r = 0; i + 1 < e.length && e.charAt(i + 1) === a; )
        r++, i++;
      var o = 1 + (r & 1), s = r < 2 ? 1 : 3 + (r >> 1), l = "a", u = Lg(t);
      for ((u == "H" || u == "k") && (s = 0); s-- > 0; )
        n += l;
      for (; o-- > 0; )
        n = u + n;
    } else a === "J" ? n += "H" : n += a;
  }
  return n;
}
function Lg(e) {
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
  var a = Pn[i || ""] || Pn[n || ""] || Pn["".concat(n, "-001")] || Pn["001"];
  return a[0];
}
var Li, Og = new RegExp("^".concat(il.source, "*")), Ng = new RegExp("".concat(il.source, "*$"));
function oe(e, t) {
  return { start: e, end: t };
}
var Rg = !!String.prototype.startsWith && "_a".startsWith("a", 1), Vg = !!String.fromCodePoint, Hg = !!Object.fromEntries, Mg = !!String.prototype.codePointAt, Fg = !!String.prototype.trimStart, Dg = !!String.prototype.trimEnd, $g = !!Number.isSafeInteger, Ug = $g ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, ca = !0;
try {
  var Gg = ll("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  ca = ((Li = Gg.exec("a")) === null || Li === void 0 ? void 0 : Li[0]) === "a";
} catch {
  ca = !1;
}
var ao = Rg ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), da = Vg ? String.fromCodePoint : (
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
), ro = (
  // native
  Hg ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, a = t; i < a.length; i++) {
        var r = a[i], o = r[0], s = r[1];
        n[o] = s;
      }
      return n;
    }
  )
), sl = Mg ? (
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
), jg = Fg ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Og, "");
  }
), zg = Dg ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Ng, "");
  }
);
function ll(e, t) {
  return new RegExp(e, t);
}
var fa;
if (ca) {
  var oo = ll("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  fa = function(t, n) {
    var i;
    oo.lastIndex = n;
    var a = oo.exec(t);
    return (i = a[1]) !== null && i !== void 0 ? i : "";
  };
} else
  fa = function(t, n) {
    for (var i = []; ; ) {
      var a = sl(t, n);
      if (a === void 0 || ul(a) || Zg(a))
        break;
      i.push(a), n += a >= 65536 ? 2 : 1;
    }
    return da.apply(void 0, i);
  };
var Wg = (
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
              type: ye.pound,
              location: oe(s, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(ae.UNMATCHED_CLOSING_TAG, oe(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && va(this.peek() || 0)) {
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
            type: ye.literal,
            value: "<".concat(a, "/>"),
            location: oe(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var o = r.val, s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !va(this.char()))
            return this.error(ae.INVALID_TAG, oe(s, this.clonePosition()));
          var l = this.clonePosition(), u = this.parseTagName();
          return a !== u ? this.error(ae.UNMATCHED_CLOSING_TAG, oe(l, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ye.tag,
              value: a,
              children: o,
              location: oe(i, this.clonePosition())
            },
            err: null
          } : this.error(ae.INVALID_TAG, oe(s, this.clonePosition())));
        } else
          return this.error(ae.UNCLOSED_TAG, oe(i, this.clonePosition()));
      } else
        return this.error(ae.INVALID_TAG, oe(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && Xg(this.char()); )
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
      var l = oe(i, this.clonePosition());
      return {
        val: { type: ye.literal, value: a, location: l },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !qg(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return da.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), da(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(ae.EXPECT_ARGUMENT_CLOSING_BRACE, oe(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(ae.EMPTY_ARGUMENT, oe(i, this.clonePosition()));
      var a = this.parseIdentifierIfPossible().value;
      if (!a)
        return this.error(ae.MALFORMED_ARGUMENT, oe(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(ae.EXPECT_ARGUMENT_CLOSING_BRACE, oe(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ye.argument,
              // value does not include the opening and closing braces.
              value: a,
              location: oe(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(ae.EXPECT_ARGUMENT_CLOSING_BRACE, oe(i, this.clonePosition())) : this.parseArgumentOptions(t, n, a, i);
        default:
          return this.error(ae.MALFORMED_ARGUMENT, oe(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = fa(this.message, n), a = n + i.length;
      this.bumpTo(a);
      var r = this.clonePosition(), o = oe(t, r);
      return { value: i, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, i, a) {
      var r, o = this.clonePosition(), s = this.parseIdentifierIfPossible().value, l = this.clonePosition();
      switch (s) {
        case "":
          return this.error(ae.EXPECT_ARGUMENT_TYPE, oe(o, l));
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
            var f = zg(d.val);
            if (f.length === 0)
              return this.error(ae.EXPECT_ARGUMENT_STYLE, oe(this.clonePosition(), this.clonePosition()));
            var h = oe(c, this.clonePosition());
            u = { style: f, styleLocation: h };
          }
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var g = oe(a, this.clonePosition());
          if (u && ao(u == null ? void 0 : u.style, "::", 0)) {
            var b = jg(u.style.slice(2));
            if (s === "number") {
              var d = this.parseNumberSkeletonFromString(b, u.styleLocation);
              return d.err ? d : {
                val: { type: ye.number, value: i, location: g, style: d.val },
                err: null
              };
            } else {
              if (b.length === 0)
                return this.error(ae.EXPECT_DATE_TIME_SKELETON, g);
              var v = b;
              this.locale && (v = Ig(b, this.locale));
              var f = {
                type: tn.dateTime,
                pattern: v,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Eg(v) : {}
              }, p = s === "date" ? ye.date : ye.time;
              return {
                val: { type: p, value: i, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: s === "number" ? ye.number : s === "date" ? ye.date : ye.time,
              value: i,
              location: g,
              style: (r = u == null ? void 0 : u.style) !== null && r !== void 0 ? r : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var y = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(ae.EXPECT_SELECT_ARGUMENT_OPTIONS, oe(y, ue({}, y)));
          this.bumpSpace();
          var S = this.parseIdentifierIfPossible(), P = 0;
          if (s !== "select" && S.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ae.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, oe(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ae.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ae.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), S = this.parseIdentifierIfPossible(), P = d.val;
          }
          var w = this.tryParsePluralOrSelectOptions(t, s, n, S);
          if (w.err)
            return w;
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var T = oe(a, this.clonePosition());
          return s === "select" ? {
            val: {
              type: ye.select,
              value: i,
              options: ro(w.val),
              location: T
            },
            err: null
          } : {
            val: {
              type: ye.plural,
              value: i,
              options: ro(w.val),
              offset: P,
              pluralType: s === "plural" ? "cardinal" : "ordinal",
              location: T
            },
            err: null
          };
        }
        default:
          return this.error(ae.INVALID_ARGUMENT_TYPE, oe(o, l));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(ae.EXPECT_ARGUMENT_CLOSING_BRACE, oe(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var a = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(ae.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, oe(a, this.clonePosition()));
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
        i = xg(t);
      } catch {
        return this.error(ae.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: tn.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Bg(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, a) {
      for (var r, o = !1, s = [], l = /* @__PURE__ */ new Set(), u = a.value, c = a.location; ; ) {
        if (u.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(ae.EXPECT_PLURAL_ARGUMENT_SELECTOR, ae.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = oe(d, this.clonePosition()), u = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (l.has(u))
          return this.error(n === "select" ? ae.DUPLICATE_SELECT_ARGUMENT_SELECTOR : ae.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        u === "other" && (o = !0), this.bumpSpace();
        var h = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? ae.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : ae.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, oe(this.clonePosition(), this.clonePosition()));
        var m = this.parseMessage(t + 1, n, i);
        if (m.err)
          return m;
        var g = this.tryParseArgumentClose(h);
        if (g.err)
          return g;
        s.push([
          u,
          {
            value: m.val,
            location: oe(h, this.clonePosition())
          }
        ]), l.add(u), this.bumpSpace(), r = this.parseIdentifierIfPossible(), u = r.value, c = r.location;
      }
      return s.length === 0 ? this.error(n === "select" ? ae.EXPECT_SELECT_ARGUMENT_SELECTOR : ae.EXPECT_PLURAL_ARGUMENT_SELECTOR, oe(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(ae.MISSING_OTHER_CLAUSE, oe(this.clonePosition(), this.clonePosition())) : { val: s, err: null };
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
      var l = oe(a, this.clonePosition());
      return r ? (o *= i, Ug(o) ? { val: o, err: null } : this.error(n, l)) : this.error(t, l);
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
      var n = sl(this.message, t);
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
      if (ao(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && ul(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function va(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function qg(e) {
  return va(e) || e === 47;
}
function Xg(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function ul(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function Zg(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function ha(e) {
  e.forEach(function(t) {
    if (delete t.location, Qs(t) || el(t))
      for (var n in t.options)
        delete t.options[n].location, ha(t.options[n].value);
    else Ys(t) && nl(t.style) || (Ks(t) || Js(t)) && ua(t.style) ? delete t.style.location : tl(t) && ha(t.children);
  });
}
function Yg(e, t) {
  t === void 0 && (t = {}), t = ue({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Wg(e, t).parse();
  if (n.err) {
    var i = SyntaxError(ae[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || ha(n.val), n.val;
}
var nn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(nn || (nn = {}));
var hi = (
  /** @class */
  function(e) {
    vi(t, e);
    function t(n, i, a) {
      var r = e.call(this, n) || this;
      return r.code = i, r.originalMessage = a, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), so = (
  /** @class */
  function(e) {
    vi(t, e);
    function t(n, i, a, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(a).join('", "'), '"'), nn.INVALID_VALUE, r) || this;
    }
    return t;
  }(hi)
), Kg = (
  /** @class */
  function(e) {
    vi(t, e);
    function t(n, i, a) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), nn.INVALID_VALUE, a) || this;
    }
    return t;
  }(hi)
), Jg = (
  /** @class */
  function(e) {
    vi(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), nn.MISSING_VALUE, i) || this;
    }
    return t;
  }(hi)
), Re;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(Re || (Re = {}));
function Qg(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== Re.literal || n.type !== Re.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function em(e) {
  return typeof e == "function";
}
function Nn(e, t, n, i, a, r, o) {
  if (e.length === 1 && eo(e[0]))
    return [
      {
        type: Re.literal,
        value: e[0].value
      }
    ];
  for (var s = [], l = 0, u = e; l < u.length; l++) {
    var c = u[l];
    if (eo(c)) {
      s.push({
        type: Re.literal,
        value: c.value
      });
      continue;
    }
    if (_g(c)) {
      typeof r == "number" && s.push({
        type: Re.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(a && d in a))
      throw new Jg(d, o);
    var f = a[d];
    if (Sg(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), s.push({
        type: typeof f == "string" ? Re.literal : Re.object,
        value: f
      });
      continue;
    }
    if (Ks(c)) {
      var h = typeof c.style == "string" ? i.date[c.style] : ua(c.style) ? c.style.parsedOptions : void 0;
      s.push({
        type: Re.literal,
        value: n.getDateTimeFormat(t, h).format(f)
      });
      continue;
    }
    if (Js(c)) {
      var h = typeof c.style == "string" ? i.time[c.style] : ua(c.style) ? c.style.parsedOptions : i.time.medium;
      s.push({
        type: Re.literal,
        value: n.getDateTimeFormat(t, h).format(f)
      });
      continue;
    }
    if (Ys(c)) {
      var h = typeof c.style == "string" ? i.number[c.style] : nl(c.style) ? c.style.parsedOptions : void 0;
      h && h.scale && (f = f * (h.scale || 1)), s.push({
        type: Re.literal,
        value: n.getNumberFormat(t, h).format(f)
      });
      continue;
    }
    if (tl(c)) {
      var m = c.children, g = c.value, b = a[g];
      if (!em(b))
        throw new Kg(g, "function", o);
      var v = Nn(m, t, n, i, a, r), p = b(v.map(function(P) {
        return P.value;
      }));
      Array.isArray(p) || (p = [p]), s.push.apply(s, p.map(function(P) {
        return {
          type: typeof P == "string" ? Re.literal : Re.object,
          value: P
        };
      }));
    }
    if (Qs(c)) {
      var y = c.options[f] || c.options.other;
      if (!y)
        throw new so(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Nn(y.value, t, n, i, a));
      continue;
    }
    if (el(c)) {
      var y = c.options["=".concat(f)];
      if (!y) {
        if (!Intl.PluralRules)
          throw new hi(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, nn.MISSING_INTL_API, o);
        var S = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        y = c.options[S] || c.options.other;
      }
      if (!y)
        throw new so(c.value, f, Object.keys(c.options), o);
      s.push.apply(s, Nn(y.value, t, n, i, a, f - (c.offset || 0)));
      continue;
    }
  }
  return Qg(s);
}
function tm(e, t) {
  return t ? ue(ue(ue({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = ue(ue({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function nm(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = tm(e[i], t[i]), n;
  }, ue({}, e)) : e;
}
function Oi(e) {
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
function im(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: Bi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Ti([void 0], n, !1)))();
    }, {
      cache: Oi(e.number),
      strategy: Ii.variadic
    }),
    getDateTimeFormat: Bi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Ti([void 0], n, !1)))();
    }, {
      cache: Oi(e.dateTime),
      strategy: Ii.variadic
    }),
    getPluralRules: Bi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Ti([void 0], n, !1)))();
    }, {
      cache: Oi(e.pluralRules),
      strategy: Ii.variadic
    })
  };
}
var am = (
  /** @class */
  function() {
    function e(t, n, i, a) {
      n === void 0 && (n = e.defaultLocale);
      var r = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(l) {
        var u = r.formatToParts(l);
        if (u.length === 1)
          return u[0].value;
        var c = u.reduce(function(d, f) {
          return !d.length || f.type !== Re.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(l) {
        return Nn(r.ast, r.locales, r.formatters, r.formats, l, void 0, r.message);
      }, this.resolvedOptions = function() {
        var l;
        return {
          locale: ((l = r.resolvedLocale) === null || l === void 0 ? void 0 : l.toString()) || Intl.NumberFormat.supportedLocalesOf(r.locales)[0]
        };
      }, this.getAst = function() {
        return r.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var o = a || {};
        o.formatters;
        var s = hg(o, ["formatters"]);
        this.ast = e.__parse(t, ue(ue({}, s), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = nm(e.formats, i), this.formatters = a && a.formatters || im(this.formatterCache);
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
    }, e.__parse = Yg, e.formats = {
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
), rm = am;
const om = () => {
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
    const s = !Object.values(o || {}).find((u) => typeof u == "function"), l = n(r);
    return new rm(a, l, void 0, {
      ignoreTag: s
    }).format(o);
  } });
}, sm = () => (e, t) => (t.setFinalFormatter(om()), e), lm = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, um = "Set your own", cm = "Copy", dm = "Copied", fm = "Select a color", vm = {
  rules: lm,
  set_your_own: um,
  copy: cm,
  copied: dm,
  select_a_color: fm
}, hm = ["en"], gm = [...hm, "en-US"], mm = {
  en: vm
}, cl = Gv().use(jv()).use(Ev()).use(sm()), bm = window.location.hostname.startsWith("deploy-preview");
bm && cl.use(Uv({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const Ke = cl.init({
  availableLanguages: [...gm],
  language: "en",
  staticData: mm
}), pm = (e) => e == null ? !0 : Number(e) >= 0 && new _n(Number(e)).modulo(0.01).toNumber() === 0, ym = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : Ke.t("rules.positive_integer"), wm = (e = 240) => (t) => (t || "").length <= e || Ke.t("rules.max_length", { limit: e }), Sm = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || Ke.t("rules.min_length", { limit: e }), _m = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || Ke.t("rules.max_value", { limit: e }), Cm = (e = 0, t) => (n) => Number(n) >= e || t || Ke.t("rules.min_value", { limit: e }), Em = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || Ke.t("rules.url");
  }
  return !e || Ke.t("rules.required");
}, km = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, xm = (e) => !!e || Ke.t("rules.required"), Pm = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || Ke.t("rules.email"), Am = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Tm = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || Ke.t("form_hint_password_complexity"), Bm = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, a) => i === t && a !== n);
}, Im = (e) => (t) => (t == null ? void 0 : t.length) >= e || Ke.t("rules.array_min_length", { limit: e }), dl = ke({
  data() {
    return {
      rules: {
        arrayMinLength: Im,
        domain: km,
        email: Pm,
        emailName: Am,
        maxlength: wm,
        maxTwoDecimal: pm,
        maxValue: _m,
        minlength: Sm,
        minValue: Cm,
        password: Tm,
        positiveInteger: ym,
        required: xm,
        unique: Bm,
        url: Em
      }
    };
  }
}), Lm = ke({
  name: "GsInput",
  mixins: [dl],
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
function Om(e, t, n, i, a, r) {
  return G(), Ge(ps, ie({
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
  }), wa({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: me(() => [
        tt(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const fl = /* @__PURE__ */ He(Lm, [["render", Om], ["__scopeId", "data-v-7750213e"]]), Nm = { class: "gs-action-button__label" }, Rm = { class: "gs-action-button__item-content" }, Vm = { class: "gs-action-button__item-text" }, Hm = { class: "gs-action-button__item-title" }, Mm = { class: "gs-action-button__item-description" }, Fm = /* @__PURE__ */ ke({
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
    const n = e, i = t, a = (o = co()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function r(s, l) {
      s.to && a && a.push(s.to), i("select", s, l);
    }
    return (s, l) => (G(), Ge(pe(ms), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: me(({ props: u }) => [
        k(pe(Ra), ie(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: me(() => [
            k(pe(Pe), { size: "20" }, {
              default: me(() => l[0] || (l[0] = [
                Ht("mdi-plus")
              ])),
              _: 1
            })
          ]),
          append: me(() => [
            k(pe(Pe), { size: "20" }, {
              default: me(() => l[1] || (l[1] = [
                Ht("mdi-chevron-down")
              ])),
              _: 1
            })
          ]),
          default: me(() => [
            C("span", Nm, fe(n.label), 1)
          ]),
          _: 2
        }, 1040, ["class", "style", "disabled"])
      ]),
      default: me(() => [
        k(pe(zc), {
          class: "gs-action-button__menu",
          style: q(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: me(() => [
            (G(!0), ne(we, null, Mt(n.items, (u, c) => (G(), Ge(pe(zi), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: me(() => [
                C("div", Rm, [
                  k(pe(Pe), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: me(() => [
                      Ht(fe(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", Vm, [
                    C("span", Hm, fe(u.title), 1),
                    C("span", Mm, fe(u.text), 1)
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
}), Dm = /* @__PURE__ */ He(Fm, [["__scopeId", "data-v-b5e0b226"]]), $m = ["aria-disabled", "aria-label"], Um = /* @__PURE__ */ ke({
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
    return (o, s) => (G(), ne("div", {
      "aria-disabled": o.disabled,
      "aria-label": o.ariaLabel,
      class: F(a.value),
      style: q({
        padding: o.padding,
        width: o.width,
        height: o.height
      }),
      role: "button",
      onClick: r
    }, [
      tt(o.$slots, "default", {}, void 0, !0)
    ], 14, $m));
  }
}), ga = /* @__PURE__ */ He(Um, [["__scopeId", "data-v-cc98c1b9"]]), Gm = { class: "gs-tooltip" }, jm = { class: "gs-tooltip__popup" }, zm = /* @__PURE__ */ ke({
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
    return (a, r) => (G(), ne("div", Gm, [
      k(Nf, {
        class: F([n.value]),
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
        activator: me(({ props: o }) => [
          a.$slots.activator ? tt(a.$slots, "activator", {
            key: 0,
            props: o
          }, void 0, !0) : (G(), ne("div", ie({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            k(Pe, {
              icon: "mdi-information-outline",
              size: a.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: me(() => [
          C("div", jm, fe(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), vl = /* @__PURE__ */ He(zm, [["__scopeId", "data-v-f2322950"]]), Wm = { class: "gs-preset-input" }, qm = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Xm = { class: "gs-preset-input__card-content" }, Zm = { class: "gs-preset-input__card-label" }, Ym = { class: "gs-preset-input__card-value" }, Km = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Jm = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Qm = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, e0 = /* @__PURE__ */ ke({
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
    const { t: n } = ui(), i = e, a = E(() => i.presets.findIndex((c) => c.value === i.modelValue)), r = W(!1);
    Bt(() => {
      r.value = i.modelValue ? a.value === -1 : !1;
    });
    const o = t;
    function s(c) {
      const d = typeof c == "number" ? c : Number(c);
      o("update:model-value", d);
    }
    function l(c) {
      r.value = !1, o("update:model-value", i.presets[c].value);
    }
    function u() {
      r.value = !0, o("update:model-value", 0);
    }
    return (c, d) => (G(), ne("div", Wm, [
      C("div", qm, [
        (G(!0), ne(we, null, Mt(i.presets, (f, h) => (G(), Ge(ga, {
          key: f.value,
          "aria-label": f.label,
          selected: a.value === h && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => l(h)
        }, {
          default: me(() => [
            C("div", Xm, [
              C("div", Zm, [
                Ht(fe(f.label) + " ", 1),
                f.info ? (G(), Ge(vl, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Ie("", !0)
              ]),
              C("div", Ym, fe(i.prefix || "") + fe(f.value) + fe(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        k(ga, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: me(() => [
            C("div", Km, [
              C("div", Jm, fe(pe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (G(), ne("div", Qm, [
        k(fl, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": s
        }, wa({ _: 2 }, [
          c.prependInner ? {
            name: "prepend-inner",
            fn: me(() => [
              C("strong", null, fe(c.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Ie("", !0)
    ]));
  }
}), t0 = /* @__PURE__ */ He(e0, [["__scopeId", "data-v-4fa71879"]]), n0 = {
  key: 0,
  class: "simple-table__loading"
}, i0 = { class: "simple-table__header" }, a0 = ["aria-hidden"], r0 = {
  key: 2,
  class: "simple-table__empty"
}, o0 = /* @__PURE__ */ ke({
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
    return (o, s) => (G(), ne("div", {
      class: F(["simple-table", { "simple-table--clickable": o.rowsClickable }]),
      style: q(a.value)
    }, [
      o.loading ? (G(), ne("div", n0, [
        (G(!0), ne(we, null, Mt(o.skeletonRowCount, (l) => (G(), Ge(Lf, {
          key: l,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : o.items.length ? (G(), ne(we, { key: 1 }, [
        C("div", i0, [
          (G(!0), ne(we, null, Mt(o.columns, (l) => (G(), ne("span", {
            key: l.id,
            "aria-hidden": l.ariaHidden || void 0
          }, fe(l.label), 9, a0))), 128))
        ]),
        (G(!0), ne(we, null, Mt(o.items, (l) => (G(), Ge(Kn(o.rowsClickable ? "button" : "div"), ie({
          key: l.key,
          class: "simple-table__row",
          ref_for: !0
        }, o.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(l)
        }), {
          default: me(() => [
            tt(o.$slots, "row", { item: l })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (G(), ne("div", r0, [
        tt(o.$slots, "empty")
      ]))
    ], 6));
  }
}), s0 = {
  key: 1,
  class: "gs-layout-card__description"
}, l0 = {
  key: 0,
  class: "gs-layout-card__actions"
}, u0 = {
  key: 1,
  class: "gs-layout-card__body"
}, c0 = {
  key: 2,
  class: "gs-layout-card__footer"
}, d0 = /* @__PURE__ */ ke({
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
    const t = e, n = El(), i = kl(), a = E(() => [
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
    return (o, s) => (G(), ne("section", ie({ class: a.value }, r.value), [
      o.title || o.description || o.$slots.header || o.$slots.actions ? (G(), ne("header", {
        key: 0,
        class: F([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        tt(o.$slots, "header", {}, () => [
          C("div", {
            class: F([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": o.description }
            ])
          }, [
            o.title ? (G(), Ge(Kn(o.titleTag), {
              key: 0,
              class: F(["gs-layout-card__title", `gs-layout-card__title--${o.titleSize}`])
            }, {
              default: me(() => [
                Ht(fe(o.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Ie("", !0),
            o.description ? (G(), ne("p", s0, fe(o.description), 1)) : Ie("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (G(), ne("div", l0, [
          tt(o.$slots, "actions", {}, void 0, !0)
        ])) : Ie("", !0)
      ], 2)) : Ie("", !0),
      o.$slots.default ? (G(), ne("div", u0, [
        tt(o.$slots, "default", {}, void 0, !0)
      ])) : Ie("", !0),
      o.$slots.footer ? (G(), ne("div", c0, [
        tt(o.$slots, "footer", {}, void 0, !0)
      ])) : Ie("", !0)
    ], 16));
  }
}), f0 = /* @__PURE__ */ He(d0, [["__scopeId", "data-v-184a34e0"]]), v0 = {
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
}, h0 = xl({
  icons: {
    defaultSet: "mdi",
    aliases: Du,
    sets: {
      mdi: $u
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: v0
    }
  }
});
function g0(e) {
  e.use(zv, { tolgee: Ke }).use(h0);
}
const m0 = {
  GsButton: zf,
  GsAlertBar: Uf,
  GsFilter: ch,
  GsCopyButton: Vs,
  GsCodeBlock: th,
  GsColorPicker: oh,
  GsTabs: gh,
  GsTag: ph,
  GsDivider: wh,
  GsInput: fl,
  RulesMixin: dl,
  GsActionButton: Dm,
  GsActionCard: ga,
  GsTooltip: vl,
  GsPresetInput: t0,
  GsSimpleTable: o0,
  GsLayoutCard: f0
}, w0 = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    g0(e);
    for (const [t, n] of Object.entries(m0))
      e.component(t, n);
  }
};
export {
  Dm as GsActionButton,
  ga as GsActionCard,
  Uf as GsAlertBar,
  zf as GsButton,
  th as GsCodeBlock,
  oh as GsColorPicker,
  Vs as GsCopyButton,
  wh as GsDivider,
  ch as GsFilter,
  fl as GsInput,
  f0 as GsLayoutCard,
  t0 as GsPresetInput,
  o0 as GsSimpleTable,
  gh as GsTabs,
  ph as GsTag,
  vl as GsTooltip,
  dl as RulesMixin,
  w0 as default
};
