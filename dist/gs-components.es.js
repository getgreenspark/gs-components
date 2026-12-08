import { reactive as en, watchEffect as ft, toRef as R, Fragment as be, shallowRef as ie, capitalize as Ml, camelize as Fi, isVNode as lu, Comment as ou, unref as Ce, warn as pa, getCurrentInstance as Fl, inject as Pe, computed as _, provide as et, ref as q, defineComponent as Ae, h as Vn, onBeforeUnmount as it, watch as le, readonly as Hi, onScopeDispose as Ye, effectScope as $i, toRaw as Be, TransitionGroup as Ui, Transition as tn, createVNode as E, mergeProps as J, toRefs as su, createElementVNode as C, normalizeStyle as te, normalizeClass as j, toValue as Lt, isRef as ri, onBeforeMount as bn, nextTick as Ue, withDirectives as Ge, vShow as rn, onMounted as St, onUpdated as uu, useId as Gt, Text as cu, resolveDynamicComponent as wa, toDisplayString as ye, Teleport as du, onDeactivated as fu, cloneVNode as vu, createTextVNode as ut, normalizeProps as Hl, guardReactiveProps as $l, onUnmounted as Gi, openBlock as X, createElementBlock as ue, createCommentVNode as Re, createBlock as Te, withCtx as me, renderSlot as Ze, renderList as mt, withKeys as Sn, withModifiers as on, createSlots as Sa, useAttrs as hu, useSlots as gu } from "vue";
import { createVuetify as mu } from "vuetify";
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
}, "component"), Ve = typeof window < "u", ji = Ve && "IntersectionObserver" in window, yr = Ve && "EyeDropper" in window;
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
function ct(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((a) => ct(e[a], t[a]));
}
function bu(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Gl(e, t.split("."), n));
}
function vt(e, t, n) {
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
function ee(e) {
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
function Zt(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function ka(e, t) {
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
function Qe(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Su(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, r = new Array(i), l = 0; l < i; l++)
      r[l] = arguments[l];
    clearTimeout(n), n = setTimeout(() => e(...r), Ce(t));
  };
  return a.clear = () => {
    clearTimeout(n);
  }, a.immediate = e, a;
}
function Fe(e) {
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
function Tt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const a = {};
  for (const i in e)
    a[i] = e[i];
  for (const i in t) {
    const r = e[i], l = t[i];
    if (wr(r) && wr(l)) {
      a[i] = Tt(r, l, n);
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
function Qt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Qt.cache.has(e)) return Qt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Qt.cache.set(e, t), t;
}
Qt.cache = /* @__PURE__ */ new Map();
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
  const t = en({});
  ft(() => {
    const a = e();
    for (const i in a)
      t[i] = a[i];
  }, {
    flush: "sync"
  });
  const n = {};
  for (const a in t)
    n[a] = R(() => t[a]);
  return n;
}
function na(e, t) {
  return e.includes(t);
}
function Yl(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const qe = () => [Function, Array];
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
function aa(e) {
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
  const n = aa(e);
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
function ia(e, t) {
  if (!(Ve && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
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
  if (!Ve || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Eu(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), r = i.left, l = i.top, o = i.right, s = i.bottom;
  return n >= r && n <= o && a >= l && a <= s;
}
function ra() {
  const e = ie(), t = (n) => {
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
  return a || (a = na(eo, n) ? "start" : na(Au, n) ? "top" : "center"), {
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
function Ir(e) {
  return na(eo, e.side) ? "y" : "x";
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
function Tr(e, t) {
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
function Iu(e) {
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
function dn(e, t, n) {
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
const Yn = /* @__PURE__ */ new WeakMap();
function Tu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Wl(n)) {
      const a = Yl(n), i = Yn.get(e);
      if (t[n] == null)
        i == null || i.forEach((r) => {
          const [l, o] = r;
          l === a && (e.removeEventListener(a, o), i.delete(r));
        });
      else if (!i || ![...i].some((r) => r[0] === a && r[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const r = i || /* @__PURE__ */ new Set();
        r.add([a, t[n]]), Yn.has(e) || Yn.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Bu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Wl(n)) {
      const a = Yl(n), i = Yn.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Br = 0.2126729, Vr = 0.7151522, Or = 0.072175, Vu = 0.55, Ou = 0.58, Lu = 0.57, Nu = 0.62, jn = 0.03, Lr = 1.45, Ru = 5e-4, Du = 1.25, Mu = 1.25, Nr = 0.078, Rr = 12.82051282051282, zn = 0.06, Dr = 1e-3;
function Mr(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, r = (t.r / 255) ** un, l = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Br + a * Vr + i * Or, u = r * Br + l * Vr + o * Or;
  if (s <= jn && (s += (jn - s) ** Lr), u <= jn && (u += (jn - u) ** Lr), Math.abs(u - s) < Ru) return 0;
  let c;
  if (u > s) {
    const d = (u ** Vu - s ** Ou) * Du;
    c = d < Dr ? 0 : d < Nr ? d - d * Rr * zn : d - zn;
  } else {
    const d = (u ** Nu - s ** Lu) * Mu;
    c = d > -Dr ? 0 : d > -Nr ? d - d * Rr * zn : d + zn;
  }
  return c * 100;
}
function $t(e) {
  pa(`Vuetify: ${e}`);
}
function no(e) {
  pa(`Vuetify error: ${e}`);
}
function Fu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, pa(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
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
function Bt(e) {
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
    if (Zt(e, ["r", "g", "b"]))
      return e;
    if (Zt(e, ["h", "s", "l"]))
      return bt(Xi(e));
    if (Zt(e, ["h", "s", "v"]))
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
function On(e) {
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
function Wn(e) {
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
  return `#${[Wn(t), Wn(n), Wn(a), i !== void 0 ? Wn(Math.round(i * 255)) : ""].join("")}`;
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
  return On(t);
}
function lo(e) {
  return zu(bt(e));
}
function qu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = _r(_r(e, 6), 8, "F")), e;
}
function $r(e) {
  const t = Bt(e);
  return Uu(t)[1];
}
function Xu(e, t) {
  const n = $r(e), a = $r(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function Yu(e) {
  const t = Math.abs(Mr(Bt(0), Bt(e)));
  return Math.abs(Mr(Bt(16777215), Bt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Le(e, t) {
  const n = Fl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Le(e).type;
  return Qt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Ku(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Le("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const la = Symbol.for("vuetify:defaults");
function Yi() {
  const e = Pe(la);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ln(e, t) {
  const n = Yi(), a = q(e), i = _(() => {
    if (Ce(t == null ? void 0 : t.disabled)) return n.value;
    const l = Ce(t == null ? void 0 : t.scoped), o = Ce(t == null ? void 0 : t.reset), s = Ce(t == null ? void 0 : t.root);
    if (a.value == null && !(l || o || s)) return n.value;
    let u = Tt(a.value, {
      prev: n.value
    });
    if (l) return u;
    if (o || s) {
      const c = Number(o || 1 / 0);
      for (let d = 0; d <= c && !(!u || !("prev" in u)); d++)
        u = u.prev;
      return u && typeof s == "string" && s in u && (u = Tt(Tt(u, {
        prev: u
      }), u[s])), u;
    }
    return u.prev ? Tt(u.prev, u) : u;
  });
  return et(la, i), i;
}
function Zu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Qt(t)] < "u");
}
function Qu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Yi();
  const a = Le("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = _(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), r = new Proxy(e, {
    get(s, u) {
      var v, g, m, y;
      const c = Reflect.get(s, u);
      if (u === "class" || u === "style")
        return [(v = i.value) == null ? void 0 : v[u], c].filter((h) => h != null);
      if (Zu(a.vnode, u)) return c;
      const d = (g = i.value) == null ? void 0 : g[u];
      if (d !== void 0) return d;
      const f = (y = (m = n.value) == null ? void 0 : m.global) == null ? void 0 : y[u];
      return f !== void 0 ? f : c;
    }
  }), l = ie();
  ft(() => {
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
    const s = Ku(la, a);
    et(la, _(() => l.value ? Tt((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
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
      return ka(a, t);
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
function Q() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Ae)(t);
}
function Ca(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return Q()({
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
        return Vn(a.tag, {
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
const oa = "cubic-bezier(0.4, 0, 0.2, 1)", Ju = "cubic-bezier(0.0, 0, 0.2, 1)", ec = "cubic-bezier(0.4, 0, 1, 1)";
function so(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? tc(e) : Ki(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function sa(e, t) {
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
function ne(e) {
  const t = Le("useRender");
  t.render = e;
}
function hn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = ra(), a = q();
  if (Ve) {
    const i = new ResizeObserver((r) => {
      e == null || e(r, i), r.length && (t === "content" ? a.value = r[0].contentRect : a.value = r[0].target.getBoundingClientRect());
    });
    it(() => {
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
function nn(e, t) {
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
  }), Ye(() => {
    n == null || n.stop();
  });
}
function xe(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = Le("useProxiedModel"), l = q(e[t] !== void 0 ? e[t] : n), o = Qt(t), u = o !== t ? _(() => {
    var d, f, v, g;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(o)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (g = r.vnode.props) != null && g.hasOwnProperty(`onUpdate:${o}`)));
  }) : _(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  nn(() => !u.value, () => {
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
      const f = i(d), v = Be(u.value ? e[t] : l.value);
      v === f || a(v) === d || (l.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : l.value
  }), c;
}
const uo = Symbol.for("vuetify:locale");
function Ln() {
  const e = Pe(uo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function rt() {
  const e = Pe(uo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const ci = Symbol.for("vuetify:theme"), Ne = $({
  theme: String
}, "theme");
function ze(e) {
  Le("provideTheme");
  const t = Pe(ci, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), a = R(() => t.themes.value[n.value]), i = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return et(ci, r), r;
}
function ac() {
  Le("useTheme");
  const e = Pe(ci, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const Me = $({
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
function tt(e, t, n) {
  return Q()({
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
        const o = a.group ? Ui : tn;
        return Vn(o, {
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
    setup(a, i) {
      let {
        slots: r
      } = i;
      const l = a.group ? Ui : tn;
      return () => Vn(l, {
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
}, "v-dialog-transition"), $a = /* @__PURE__ */ new WeakMap(), vo = Q()({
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
        await new Promise((g) => requestAnimationFrame(g)), await new Promise((g) => requestAnimationFrame(g)), i.style.visibility = "";
        const l = Gr(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        $a.set(i, l);
        const f = dn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Ju
        });
        (v = Ur(i)) == null || v.forEach((g) => {
          dn(g, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: oa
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
        await new Promise((g) => requestAnimationFrame(g));
        let l;
        !$a.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Gr(e.target, i) : l = $a.get(i);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        dn(i, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: ec
        }).finished.then(() => r()), (v = Ur(i)) == null || v.forEach((g) => {
          dn(g, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: oa
          });
        });
      },
      onAfterLeave(i) {
        i.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? E(tn, J({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : E(tn, {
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
  const c = n.width / a.width, d = n.height / a.height, f = Math.max(1, c, d), v = c / f || 0, g = d / f || 0, m = a.width * a.height / (window.innerWidth * window.innerHeight), y = m > 0.12 ? Math.min(1.5, (m - 0.12) * 10 + 1) : 1;
  return {
    x: s - (i + a.left),
    y: u - (r + a.top),
    sx: v,
    sy: g,
    speed: y
  };
}
tt("fab-transition", "center center", "out-in");
tt("dialog-bottom-transition");
tt("dialog-top-transition");
const jr = tt("fade-transition"), lc = tt("scale-transition");
tt("scroll-x-transition");
tt("scroll-x-reverse-transition");
tt("scroll-y-transition");
tt("scroll-y-reverse-transition");
tt("slide-x-transition");
tt("slide-x-reverse-transition");
const ho = tt("slide-y-transition");
tt("slide-y-reverse-transition");
const oc = co("expand-transition", fo()), go = co("expand-x-transition", fo("", !0)), sc = $({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), De = Q(!1)({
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
    return ln(a, {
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
      const n = {}, a = ee(e.height), i = ee(e.maxHeight), r = ee(e.maxWidth), l = ee(e.minHeight), o = ee(e.minWidth), s = ee(e.width);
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
const mo = $({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...ce(),
  ..._t()
}, "VResponsive"), zr = Q()({
  name: "VResponsive",
  props: mo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = uc(e), {
      dimensionStyles: i
    } = xt(e);
    return ne(() => {
      var r;
      return C("div", {
        class: j(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([i.value, e.style])
      }, [C("div", {
        class: "v-responsive__sizer",
        style: te(a.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && C("div", {
        class: j(["v-responsive__content", e.contentClass])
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
          const i = Bt(t.background);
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
function Je(e) {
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
const lt = $({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function ot(e) {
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
const Nn = $({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), Vt = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: a,
    disabled: i,
    group: r,
    ...l
  } = e, {
    component: o = r ? Ui : tn,
    ...s
  } = li(a) ? a : {};
  let u;
  return li(a) ? u = J(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = J({
    name: i || !a ? "" : a
  }, l), Vn(o, u, n);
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
const ua = {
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
  ...mo(),
  ...ce(),
  ...lt(),
  ...Nn()
}, "VImg"), bo = Q()({
  name: "VImg",
  directives: {
    vIntersect: ua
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
    } = Je(() => e.color), {
      roundedClasses: l
    } = ot(e), o = Le("VImg"), s = ie(""), u = q(), c = ie(e.eager ? "loading" : "idle"), d = ie(), f = ie(), v = _(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), g = _(() => v.value.aspect || d.value / f.value || 0);
    le(() => e.src, () => {
      m(c.value !== "idle");
    }), le(g, (S, A) => {
      !S && A && u.value && w(u.value);
    }), bn(() => m());
    function m(S) {
      if (!(e.eager && S) && !(ji && !S && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const A = new Image();
          A.src = v.value.lazySrc, w(A, null);
        }
        v.value.src && Ue(() => {
          var A;
          n("loadstart", ((A = u.value) == null ? void 0 : A.currentSrc) || v.value.src), setTimeout(() => {
            var T;
            if (!o.isUnmounted)
              if ((T = u.value) != null && T.complete) {
                if (u.value.naturalWidth || h(), c.value === "error") return;
                g.value || w(u.value, null), c.value === "loading" && y();
              } else
                g.value || w(u.value), b();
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
    it(() => {
      clearTimeout(p);
    });
    function w(S) {
      let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const T = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: V,
          naturalWidth: M
        } = S;
        V || M ? (d.value = M, f.value = V) : !S.complete && c.value === "loading" && A != null ? p = window.setTimeout(T, A) : (S.currentSrc.endsWith(".svg") || S.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      T();
    }
    const x = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var T;
      if (!v.value.src || c.value === "idle") return null;
      const S = C("img", {
        class: j(["v-img__img", x.value]),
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
      }, null), A = (T = a.sources) == null ? void 0 : T.call(a);
      return E(Vt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [Ge(A ? C("picture", {
          class: "v-img__picture"
        }, [A, S]) : S, [[rn, c.value === "loaded"]])]
      });
    }, P = () => E(Vt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && C("img", {
        class: j(["v-img__img", "v-img__img--preload", x.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), I = () => a.placeholder ? E(Vt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && C("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, N = () => a.error ? E(Vt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && C("div", {
        class: "v-img__error"
      }, [a.error()])]
    }) : null, G = () => e.gradient ? C("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, F = ie(!1);
    {
      const S = le(g, (A) => {
        A && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), S());
      });
    }
    return ne(() => {
      const S = zr.filterProps(e);
      return Ge(E(zr, J({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, i.value, l.value, e.class],
        style: [{
          width: ee(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, S, {
        aspectRatio: g.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(be, null, [E(k, null, null), E(P, null, null), E(G, null, null), E(I, null, null), E(N, null, null)]),
        default: a.default
      }), [[ua, {
        handler: m,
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
    elevationClasses: R(() => {
      const n = ri(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function fc() {
  const e = ie(!1);
  return St(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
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
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const hc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Rn(e, t) {
  return C(be, null, [e && C("span", {
    key: "overlay",
    class: j(`${t}__overlay`)
  }, null), C("span", {
    key: "underlay",
    class: j(`${t}__underlay`)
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
function Dn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = R(() => {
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
  ...lt(),
  ...Me(),
  ...Ne(),
  ...qt()
}, "VBtnGroup"), Wr = Q()({
  name: "VBtnGroup",
  props: po(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = ze(e), {
      densityClasses: i
    } = Dt(e), {
      borderClasses: r
    } = Wt(e), {
      elevationClasses: l
    } = Rt(e), {
      roundedClasses: o
    } = ot(e);
    ln({
      VBtn: {
        height: "auto",
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        density: R(() => e.density),
        flat: !0,
        variant: R(() => e.variant)
      }
    }), ne(() => E(e.tag, {
      class: j(["v-btn-group", {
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
  const a = Le("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Gt();
  et(Symbol.for(`${t.description}:id`), i);
  const r = Pe(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = R(() => e.value), o = _(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: i,
    value: l,
    disabled: o
  }, a), it(() => {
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
  const a = en([]), i = xe(e, "modelValue", [], (f) => f == null ? [] : ko(a, Qe(f)), (f) => {
    const v = mc(a, f);
    return e.multiple ? v : v[0];
  }), r = Le("useGroup");
  function l(f, v) {
    const g = f, m = Symbol.for(`${t.description}:id`), h = kn(m, r == null ? void 0 : r.vnode).indexOf(v);
    Ce(g.value) == null && (g.value = h, g.useIndexAsValue = !0), h > -1 ? a.splice(h, 0, g) : a.push(g);
  }
  function o(f) {
    if (n) return;
    s();
    const v = a.findIndex((g) => g.id === f);
    a.splice(v, 1);
  }
  function s() {
    const f = a.find((v) => !v.disabled);
    f && e.mandatory === "force" && !i.value.length && (i.value = [f.id]);
  }
  St(() => {
    s();
  }), it(() => {
    n = !0;
  }), uu(() => {
    for (let f = 0; f < a.length; f++)
      a[f].useIndexAsValue && (a[f].value = f);
  });
  function u(f, v) {
    const g = a.find((m) => m.id === f);
    if (!(v && (g != null && g.disabled)))
      if (e.multiple) {
        const m = i.value.slice(), y = m.findIndex((b) => b === f), h = ~y;
        if (v = v ?? !h, h && e.mandatory && m.length <= 1 || !h && e.max != null && m.length + 1 > e.max) return;
        y < 0 && v ? m.push(f) : y >= 0 && !v && m.splice(y, 1), i.value = m;
      } else {
        const m = i.value.includes(f);
        if (e.mandatory && m) return;
        i.value = v ?? !m ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && $t('This method is not supported when using "multiple" prop'), i.value.length) {
      const v = i.value[0], g = a.findIndex((h) => h.id === v);
      let m = (g + f) % a.length, y = a[m];
      for (; y.disabled && m !== g; )
        m = (m + f) % a.length, y = a[m];
      if (y.disabled) return;
      i.value = [a[m].id];
    } else {
      const v = a.find((g) => !g.disabled);
      v && (i.value = [v.id]);
    }
  }
  const d = {
    register: l,
    unregister: o,
    selected: i,
    select: u,
    disabled: R(() => e.disabled),
    prev: () => c(a.length - 1),
    next: () => c(1),
    isSelected: (f) => i.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => a),
    getItemIndex: (f) => gc(a, f)
  };
  return et(t, d), d;
}
function gc(e, t) {
  const n = ko(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function ko(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((l) => ct(a, l.value)), r = e[a];
    (i == null ? void 0 : i.value) != null ? n.push(i.id) : r != null && n.push(r.id);
  }), n;
}
function mc(e, t) {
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
Q()({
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
    return ne(() => {
      const s = Wr.filterProps(e);
      return E(Wr, J({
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
  component: (e) => Vn(kc, {
    ...e,
    class: "mdi"
  })
}, we = [String, Function, Object, Array], wc = Symbol.for("vuetify:icons"), _a = $({
  icon: {
    type: we
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), qr = Q()({
  name: "VComponentIcon",
  props: _a(),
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
  props: _a(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => E(e.tag, J(n, {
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
  props: _a(),
  setup(e) {
    return () => E(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const kc = Ct({
  name: "VClassIcon",
  props: _a(),
  setup(e) {
    return () => E(e.tag, {
      class: j(e.icon)
    }, null);
  }
}), Cc = (e) => {
  const t = Pe(wc);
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
}, _c = ["x-small", "small", "default", "large", "x-large"], Mn = $({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Fn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return Wi(() => {
    const n = e.size;
    let a, i;
    return na(_c, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ee(n),
      height: ee(n)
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
  icon: we,
  opacity: [String, Number],
  ...ce(),
  ...Mn(),
  ...Me({
    tag: "i"
  }),
  ...Ne()
}, "VIcon"), Se = Q()({
  name: "VIcon",
  props: xc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = ie(), {
      themeClasses: r
    } = ac(), {
      iconData: l
    } = Cc(() => i.value || e.icon), {
      sizeClasses: o
    } = Fn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ne(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Xl(c).filter((g) => g.type === cu && g.children && typeof g.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return E(l.value.component, {
        tag: e.tag,
        icon: l.value.icon,
        class: j(["v-icon", "notranslate", r.value, o.value, s.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: te([{
          "--v-icon-opacity": e.opacity
        }, o.value ? void 0 : {
          fontSize: ee(e.size),
          height: ee(e.size),
          width: ee(e.size)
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
  const n = q(), a = ie(!1);
  if (ji) {
    const i = new IntersectionObserver((r) => {
      a.value = !!r.find((l) => l.isIntersecting);
    }, t);
    it(() => {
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
  ...Mn(),
  ...Me({
    tag: "div"
  }),
  ...Ne()
}, "VProgressCircular"), xo = Q()({
  name: "VProgressCircular",
  props: Ec(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, r = q(), {
      themeClasses: l
    } = ze(e), {
      sizeClasses: o,
      sizeStyles: s
    } = Fn(e), {
      textColorClasses: u,
      textColorStyles: c
    } = pt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = pt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: g
    } = _o(), {
      resizeRef: m,
      contentRect: y
    } = hn(), h = R(() => Fe(parseFloat(e.modelValue), 0, 100)), b = R(() => Number(e.width)), p = R(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), w = R(() => a / (1 - b.value / p.value) * 2), x = R(() => b.value / p.value * w.value), k = R(() => ee((100 - h.value) / 100 * i));
    return ft(() => {
      v.value = r.value, m.value = r.value;
    }), ne(() => E(e.tag, {
      ref: r,
      class: j(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": g.value,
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
        class: j(["v-progress-circular__underlay", d.value]),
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
}, xa = $({
  location: String
}, "location");
function Ea(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = rt();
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
  ...xa({
    location: "top"
  }),
  ...lt(),
  ...Me(),
  ...Ne()
}, "VProgressLinear"), Ac = Q()({
  name: "VProgressLinear",
  props: Pc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var F;
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), {
      isRtl: i,
      rtlClasses: r
    } = rt(), {
      themeClasses: l
    } = ze(e), {
      locationStyles: o
    } = Ea(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = Je(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = Je(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: g,
      backgroundColorStyles: m
    } = Je(() => e.color), {
      roundedClasses: y
    } = ot(e), {
      intersectionRef: h,
      isIntersecting: b
    } = _o(), p = _(() => parseFloat(e.max)), w = _(() => parseFloat(e.height)), x = _(() => Fe(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), k = _(() => Fe(parseFloat(a.value) / p.value * 100, 0, 100)), P = _(() => i.value !== e.reverse), I = _(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Ve && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
    function G(S) {
      if (!h.value) return;
      const {
        left: A,
        right: T,
        width: V
      } = h.value.getBoundingClientRect(), M = P.value ? V - S.clientX + (T - V) : S.clientX - A;
      a.value = Math.round(M / V * p.value);
    }
    return ne(() => E(e.tag, {
      ref: h,
      class: j(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && b.value,
        "v-progress-linear--reverse": P.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, y.value, l.value, r.value, e.class]),
      style: te([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? ee(w.value) : 0,
        "--v-progress-linear-height": ee(w.value),
        ...e.absolute ? o.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(a.value), p.value),
      onClick: e.clickable && G
    }, {
      default: () => [e.stream && C("div", {
        key: "stream",
        class: j(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [P.value ? "left" : "right"]: ee(-w.value),
          borderTop: `${ee(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ee(w.value / 4)})`,
          width: ee(100 - x.value, "%"),
          "--v-progress-linear-stream-to": ee(w.value * (P.value ? 1 : -1))
        }
      }, null), C("div", {
        class: j(["v-progress-linear__background", N ? void 0 : c.value]),
        style: te([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), C("div", {
        class: j(["v-progress-linear__buffer", N ? void 0 : f.value]),
        style: te([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: ee(x.value, "%")
        }])
      }, null), E(tn, {
        name: I.value
      }, {
        default: () => [e.indeterminate ? C("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((S) => C("div", {
          key: S,
          class: j(["v-progress-linear__indeterminate", S, N ? void 0 : g.value]),
          style: te(m.value)
        }, null))]) : C("div", {
          class: j(["v-progress-linear__determinate", N ? void 0 : g.value]),
          style: te([m.value, {
            width: ee(k.value, "%")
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
    loaderClasses: R(() => ({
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
    class: j(`${e.name}__loader`)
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
const Ic = ["static", "relative", "fixed", "absolute", "sticky"], nr = $({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Ic.includes(e)
    )
  }
}, "position");
function ar(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Tc() {
  const e = Le("useRoute");
  return _(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Bc() {
  var e, t;
  return (t = (e = Le("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Pa(e, t) {
  var c, d;
  const n = wa("RouterLink"), a = R(() => !!(e.href || e.to)), i = _(() => (a == null ? void 0 : a.value) || xr(t, "click") || xr(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = R(() => e.href);
    return {
      isLink: a,
      isClickable: i,
      href: f,
      linkProps: en({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), l = _(() => e.to ? r : void 0), o = Tc(), s = _(() => {
    var f, v, g;
    return l.value ? e.exact ? o.value ? ((g = l.value.isExactActive) == null ? void 0 : g.value) && ct(l.value.route.value.query, o.value.query) : ((v = l.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = l.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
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
    linkProps: en({
      href: u,
      "aria-current": R(() => s.value ? "page" : void 0)
    })
  };
}
const Aa = $({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Ua = !1;
function Vc(e, t) {
  let n = !1, a, i;
  Ve && (e != null && e.beforeEach) && (Ue(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      Ua ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Ua = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Ua = !1;
    });
  }), Ye(() => {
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
    e.isLink.value && n && t && Ue(() => {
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
}, ca = {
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
        ca.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Lc);
    } else
      ca.show(e, n, t);
  }
}
function Kr(e) {
  e[di] = !0;
}
function Ke(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        Ke(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), ca.hide(t);
  }
}
function Io(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let En = !1;
function To(e) {
  !En && (e.keyCode === Sr.enter || e.keyCode === Sr.space) && (En = !0, xn(e));
}
function Bo(e) {
  En = !1, Ke(e);
}
function Vo(e) {
  En && (En = !1, Ke(e));
}
function Oo(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = Ao(a);
  if (r || ca.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, li(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Kr, {
        passive: !0
      }), e.addEventListener("mousedown", Kr);
      return;
    }
    e.addEventListener("touchstart", xn, {
      passive: !0
    }), e.addEventListener("touchend", Ke, {
      passive: !0
    }), e.addEventListener("touchmove", Io, {
      passive: !0
    }), e.addEventListener("touchcancel", Ke), e.addEventListener("mousedown", xn), e.addEventListener("mouseup", Ke), e.addEventListener("mouseleave", Ke), e.addEventListener("keydown", To), e.addEventListener("keyup", Bo), e.addEventListener("blur", Vo), e.addEventListener("dragstart", Ke, {
      passive: !0
    });
  } else !r && n && Lo(e);
}
function Lo(e) {
  e.removeEventListener("mousedown", xn), e.removeEventListener("touchstart", xn), e.removeEventListener("touchend", Ke), e.removeEventListener("touchmove", Io), e.removeEventListener("touchcancel", Ke), e.removeEventListener("mouseup", Ke), e.removeEventListener("mouseleave", Ke), e.removeEventListener("keydown", To), e.removeEventListener("keyup", Bo), e.removeEventListener("dragstart", Ke), e.removeEventListener("blur", Vo);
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
const nt = {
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
  prependIcon: we,
  appendIcon: we,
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
  ...xa(),
  ...nr(),
  ...lt(),
  ...Aa(),
  ...Mn(),
  ...Me({
    tag: "button"
  }),
  ...Ne(),
  ...qt({
    variant: "elevated"
  })
}, "VBtn"), ht = Q()({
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
    } = ze(e), {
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
    } = Ea(e), {
      positionClasses: d
    } = ar(e), {
      roundedClasses: f
    } = ot(e), {
      sizeClasses: v,
      sizeStyles: g
    } = Fn(e), m = So(e, e.symbol, !1), y = Pa(e, n), h = _(() => {
      var F;
      return e.active !== void 0 ? e.active : y.isLink.value ? (F = y.isActive) == null ? void 0 : F.value : m == null ? void 0 : m.isSelected.value;
    }), b = R(() => h.value ? e.activeColor ?? e.color : e.color), p = _(() => {
      var S, A;
      return {
        color: (m == null ? void 0 : m.isSelected.value) && (!y.isLink.value || ((S = y.isActive) == null ? void 0 : S.value)) || !m || ((A = y.isActive) == null ? void 0 : A.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: x,
      variantClasses: k
    } = Dn(p), P = _(() => (m == null ? void 0 : m.disabled.value) || e.disabled), I = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = _(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function G(F) {
      var S;
      P.value || y.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((S = y.navigate) == null || S.call(y, F), m == null || m.toggle());
    }
    return Oc(y, m == null ? void 0 : m.select), ne(() => {
      const F = y.isLink.value ? "a" : e.tag, S = !!(e.prependIcon || a.prepend), A = !!(e.appendIcon || a.append), T = !!(e.icon && e.icon !== !0);
      return Ge(E(F, J({
        type: F === "a" ? void 0 : "button",
        class: ["v-btn", m == null ? void 0 : m.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": P.value,
          "v-btn--elevated": I.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, r.value, w.value, l.value, s.value, u.value, d.value, f.value, v.value, k.value, e.class],
        style: [x.value, o.value, c.value, g.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: P.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: G,
        value: N.value
      }, y.linkProps), {
        default: () => {
          var V;
          return [Rn(!0, "v-btn"), !e.icon && S && C("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? E(De, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, a.prepend) : E(Se, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), C("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && T ? E(Se, {
            key: "content-icon",
            icon: e.icon
          }, null) : E(De, {
            key: "content-defaults",
            disabled: !T,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var M;
              return [((M = a.default) == null ? void 0 : M.call(a)) ?? ye(e.text)];
            }
          })]), !e.icon && A && C("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? E(De, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, a.append) : E(Se, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && C("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((V = a.loader) == null ? void 0 : V.call(a)) ?? E(xo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[nt, !P.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: m
    };
  }
}), Hc = $({
  start: Boolean,
  end: Boolean,
  icon: we,
  image: String,
  text: String,
  ...zt(),
  ...ce(),
  ...Et(),
  ...lt(),
  ...Mn(),
  ...Me(),
  ...Ne(),
  ...qt({
    variant: "flat"
  })
}, "VAvatar"), an = Q()({
  name: "VAvatar",
  props: Hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = ze(e), {
      borderClasses: i
    } = Wt(e), {
      colorClasses: r,
      colorStyles: l,
      variantClasses: o
    } = Dn(e), {
      densityClasses: s
    } = Dt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Fn(e);
    return ne(() => E(e.tag, {
      class: j(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? E(De, {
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
      }, null) : e.icon ? E(Se, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Rn(!1, "v-avatar")]
    })), {};
  }
}), $c = $({
  text: String,
  onClick: qe(),
  ...ce(),
  ...Ne()
}, "VLabel"), ir = Q()({
  name: "VLabel",
  props: $c(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => {
      var a;
      return C("label", {
        class: j(["v-label", {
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
  falseIcon: we,
  trueIcon: we,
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
    default: ct
  },
  ...ce(),
  ...Et(),
  ...Ne()
}, "SelectionControlGroup"), Uc = $({
  ...Ro({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
Q()({
  name: "VSelectionControlGroup",
  props: Uc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), i = Gt(), r = R(() => e.id || `v-selection-control-group-${i}`), l = R(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return et(No, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ye(() => {
          o.delete(s);
        });
      }
    }), ln({
      [e.defaultsTarget]: {
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        density: R(() => e.density),
        error: R(() => e.error),
        inline: R(() => e.inline),
        modelValue: a,
        multiple: R(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)),
        name: l,
        falseIcon: R(() => e.falseIcon),
        trueIcon: R(() => e.trueIcon),
        readonly: R(() => e.readonly),
        ripple: R(() => e.ripple),
        type: R(() => e.type),
        valueComparator: R(() => e.valueComparator)
      }
    }), ne(() => {
      var s;
      return C("div", {
        class: j(["v-selection-control-group", {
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
  const t = Pe(No, void 0), {
    densityClasses: n
  } = Dt(e), a = xe(e, "modelValue"), i = _(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = _(() => e.falseValue !== void 0 ? e.falseValue : !1), l = _(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = _({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return l.value ? Qe(v).some((g) => e.valueComparator(g, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const g = v ? i.value : r.value;
      let m = g;
      l.value && (m = v ? [...Qe(a.value), g] : Qe(a.value).filter((y) => !e.valueComparator(y, i.value))), t ? t.modelValue.value = m : a.value = m;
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
  } = Je(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = _(() => o.value ? e.trueIcon : e.falseIcon);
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
const Zr = Q()({
  name: "VSelectionControl",
  directives: {
    vRipple: nt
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
    } = Gc(e), v = Gt(), g = ie(!1), m = ie(!1), y = q(), h = R(() => e.id || `input-${v}`), b = R(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(P) {
      b.value && (g.value = !0, ia(P.target, ":focus-visible") !== !1 && (m.value = !0));
    }
    function w() {
      g.value = !1, m.value = !1;
    }
    function x(P) {
      P.stopPropagation();
    }
    function k(P) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && Ue(() => i.forceUpdate()), o.value = P.target.checked;
    }
    return ne(() => {
      var F, S;
      const P = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [I, N] = ql(n), G = C("input", J({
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
      return C("div", J({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": g.value,
          "v-selection-control--focus-visible": m.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, I, {
        style: e.style
      }), [C("div", {
        class: j(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [(F = a.default) == null ? void 0 : F.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), Ge(C("div", {
        class: j(["v-selection-control__input"])
      }, [((S = a.input) == null ? void 0 : S.call(a, {
        model: o,
        textColorClasses: s,
        textColorStyles: u,
        backgroundColorClasses: c,
        backgroundColorStyles: d,
        inputNode: G,
        icon: l.value,
        props: {
          onFocus: p,
          onBlur: w,
          id: h.value
        }
      })) ?? C(be, null, [l.value && E(Se, {
        key: "icon",
        icon: l.value
      }, null), G])]), [[nt, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), P && E(ir, {
        for: h.value,
        onClick: x
      }, {
        default: () => [P]
      })]);
    }), {
      isFocused: g,
      input: y
    };
  }
}), jc = $({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: we,
    default: "$checkboxIndeterminate"
  },
  ...Do({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), zc = Q()({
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
    const a = xe(e, "indeterminate"), i = xe(e, "modelValue");
    function r(s) {
      a.value && (a.value = !1);
    }
    const l = R(() => a.value ? e.indeterminateIcon : e.falseIcon), o = R(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ne(() => {
      const s = jt(Zr.filterProps(e), ["modelValue"]);
      return E(Zr, J(s, {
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
  } = Ln();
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
    return E(Se, J({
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
  ...Nn({
    transition: {
      component: ho,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), qc = Q()({
  name: "VMessages",
  props: Wc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = _(() => Qe(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = pt(() => e.color);
    return ne(() => E(Vt, {
      transition: e.transition,
      tag: "div",
      class: j(["v-messages", i.value, e.class]),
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
  "onUpdate:focused": qe()
}, "focus");
function lr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = xe(e, "focused"), a = R(() => ({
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
  const t = Pe(Xc, null);
  return {
    ...t,
    isReadonly: _(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: _(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Yc = Symbol.for("vuetify:rules");
function Kc(e) {
  const t = Pe(Yc, null);
  return t ? t(e) : R(e);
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
  const a = xe(e, "modelValue"), i = _(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Fo(e), l = Kc(() => e.rules), o = q([]), s = ie(!0), u = _(() => !!(Qe(a.value === "" ? null : a.value).length || Qe(i.value === "" ? null : i.value).length)), c = _(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? Qe(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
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
  }), v = ie(!1), g = _(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), m = Le("validation"), y = _(() => e.name ?? Ce(n));
  bn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: y.value,
      vm: m,
      validate: p,
      reset: h,
      resetValidation: b
    });
  }), it(() => {
    var w;
    (w = r.unregister) == null || w.call(r, y.value);
  }), St(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    le(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const w = le(() => e.focused, (x) => {
          x || p(), w();
        });
      }
    });
  }), nn(() => d.value.blur, () => {
    le(() => e.focused, (w) => {
      w || p();
    });
  }), le([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  });
  async function h() {
    a.value = null, await Ue(), await b();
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
    validationClasses: g
  };
}
const or = $({
  id: String,
  appendIcon: we,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: we,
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
  "onClick:prepend": qe(),
  "onClick:append": qe(),
  ...ce(),
  ...Et(),
  ...ka(_t(), ["maxWidth", "minWidth", "width"]),
  ...Ne(),
  ...Zc()
}, "VInput"), da = Q()({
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
    } = ze(e), {
      rtlClasses: s
    } = rt(), {
      InputIcon: u
    } = Mo(e), c = Gt(), d = _(() => e.id || `input-${c}`), f = _(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: g,
      isDisabled: m,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: x,
      validate: k,
      validationClasses: P
    } = Qc(e, "v-input", d), I = _(() => ({
      id: d,
      messagesId: f,
      isDirty: g,
      isDisabled: m,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: x,
      validate: k
    })), N = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), G = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), F = _(() => {
      var S;
      return (S = e.errorMessages) != null && S.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ne(() => {
      var M, K, re, de;
      const S = !!(a.prepend || e.prependIcon), A = !!(a.append || e.appendIcon), T = F.value.length > 0, V = !e.hideDetails || e.hideDetails === "auto" && (T || !!a.details);
      return C("div", {
        class: j(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, P.value, e.class]),
        style: te([l.value, e.style])
      }, [S && C("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(M = a.prepend) == null ? void 0 : M.call(a, I.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: G.value
      }, null)]), a.default && C("div", {
        class: "v-input__control"
      }, [(K = a.default) == null ? void 0 : K.call(a, I.value)]), A && C("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: G.value
      }, null), (re = a.append) == null ? void 0 : re.call(a, I.value)]), V && C("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(qc, {
        active: T,
        messages: F.value
      }, {
        message: a.message
      }), (de = a.details) == null ? void 0 : de.call(a, I.value)])]);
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
  const n = Pe(Jc);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const a = _(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), i = R(() => t ? {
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
  const i = n ? "scrollLeft" : "scrollTop", r = Tt((a == null ? void 0 : a.options) ?? nd(), t), l = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : ur(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : ad(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = Ga(o, n, l);
  else if (c = Ga(o, n, l) - Ga(s, n, l), r.layout) {
    const g = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    g && (c -= parseInt(g, 10));
  }
  c += r.offset, c = rd(s, c, !!l, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function g(m) {
    const h = (m - f) / r.duration, b = Math.floor(d + (c - d) * u(Fe(h, 0, 1)));
    if (s[i] = b, h >= 1 && Math.abs(b - s[i]) < 10)
      return v(c);
    if (h > 2)
      return $t("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(g);
  }));
}
function id() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Pe(td), {
    isRtl: n
  } = rt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: R(() => t.rtl.value || n.value)
  };
  async function i(r, l) {
    return Qr(r, Tt(e, l), !1, a);
  }
  return i.horizontal = async (r, l) => Qr(r, Tt(e, l), !0, a), i;
}
function rd(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - l), u = 0) : (s = 0, u = i - l) : (s = 0, u = r + -o), Fe(t, s, u);
}
function ld(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const r = Pn(i, n), l = Ho(i, a, n), o = Pn(i, t), s = $o(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function od(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = Pn(a, n), r = $o(a, t), l = Pn(a, t);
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
function Pn(e, t) {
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
    type: we,
    default: "$next"
  },
  prevIcon: {
    type: we,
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
  ...Me(),
  ...Qi({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), el = Q()({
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
    } = rt(), {
      displayClasses: i,
      mobile: r
    } = sr(e), l = Ji(e, e.symbol), o = ie(!1), s = ie(0), u = ie(0), c = ie(0), d = _(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = hn(), {
      resizeRef: g,
      contentRect: m
    } = hn(), y = id(), h = _(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = _(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[0]) : -1), p = _(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Ve) {
      let O = -1;
      le(() => [l.selected.value, v.value, m.value, d.value], () => {
        cancelAnimationFrame(O), O = requestAnimationFrame(() => {
          if (v.value && m.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = m.value[L], o.value = u.value + 1 < c.value;
          }
          if (b.value >= 0 && g.el) {
            const L = g.el.children[p.value];
            x(L, e.centerActive);
          }
        });
      });
    }
    const w = ie(!1);
    function x(O, L) {
      let H = 0;
      L ? H = od({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : H = ld({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), k(H);
    }
    function k(O) {
      if (!Ve || !f.el) return;
      const L = Pn(d.value, f.el), H = Ho(d.value, a.value, f.el);
      if (!(Jr(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(O - H) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: W,
            offsetWidth: z
          } = f.el;
          O = W - z - O;
        }
        d.value ? y.horizontal(O, h.value) : y(O, h.value);
      }
    }
    function P(O) {
      const {
        scrollTop: L,
        scrollLeft: H
      } = O.target;
      s.value = d.value ? H : L;
    }
    function I(O) {
      if (w.value = !0, !(!o.value || !g.el)) {
        for (const L of O.composedPath())
          for (const H of g.el.children)
            if (H === L) {
              x(H);
              return;
            }
      }
    }
    function N(O) {
      w.value = !1;
    }
    let G = !1;
    function F(O) {
      var L;
      !G && !w.value && !(O.relatedTarget && ((L = g.el) != null && L.contains(O.relatedTarget))) && V(), G = !1;
    }
    function S() {
      G = !0;
    }
    function A(O) {
      if (!g.el) return;
      function L(H) {
        O.preventDefault(), V(H);
      }
      d.value ? O.key === "ArrowRight" ? L(a.value ? "prev" : "next") : O.key === "ArrowLeft" && L(a.value ? "next" : "prev") : O.key === "ArrowDown" ? L("next") : O.key === "ArrowUp" && L("prev"), O.key === "Home" ? L("first") : O.key === "End" && L("last");
    }
    function T(O, L) {
      if (!O) return;
      let H = O;
      do
        H = H == null ? void 0 : H[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while (H != null && H.hasAttribute("disabled"));
      return H;
    }
    function V(O) {
      if (!g.el) return;
      let L;
      if (!O)
        L = aa(g.el)[0];
      else if (O === "next") {
        if (L = T(g.el.querySelector(":focus"), O), !L) return V("first");
      } else if (O === "prev") {
        if (L = T(g.el.querySelector(":focus"), O), !L) return V("last");
      } else O === "first" ? (L = g.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "next"))) : O === "last" && (L = g.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function M(O) {
      const L = d.value && a.value ? -1 : 1, H = (O === "prev" ? -L : L) * u.value;
      let Y = s.value + H;
      if (d.value && a.value && f.el) {
        const {
          scrollWidth: W,
          offsetWidth: z
        } = f.el;
        Y += W - z;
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
    }), de = _(() => Math.abs(s.value) > 1), B = _(() => {
      if (!f.value) return !1;
      const O = Jr(d.value, f.el), L = sd(d.value, f.el);
      return O - L - Math.abs(s.value) > 1;
    });
    return ne(() => E(e.tag, {
      class: j(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": re.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: w.value || l.selected.value.length ? -1 : 0,
      onFocus: F
    }, {
      default: () => {
        var O, L, H;
        return [re.value && C("div", {
          key: "prev",
          class: j(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !de.value
          }]),
          onMousedown: S,
          onClick: () => de.value && M("prev")
        }, [((O = n.prev) == null ? void 0 : O.call(n, K.value)) ?? E(jr, null, {
          default: () => [E(Se, {
            icon: a.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), C("div", {
          key: "container",
          ref: f,
          class: "v-slide-group__container",
          onScroll: P
        }, [C("div", {
          ref: g,
          class: "v-slide-group__content",
          onFocusin: I,
          onFocusout: N,
          onKeydown: A
        }, [(L = n.default) == null ? void 0 : L.call(n, K.value)])]), re.value && C("div", {
          key: "next",
          class: j(["v-slide-group__next", {
            "v-slide-group__next--disabled": !B.value
          }]),
          onMousedown: S,
          onClick: () => B.value && M("next")
        }, [((H = n.next) == null ? void 0 : H.call(n, K.value)) ?? E(jr, null, {
          default: () => [E(Se, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: V,
      hasPrev: de,
      hasNext: B
    };
  }
}), Go = Symbol.for("vuetify:v-chip-group"), cd = $({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: ct
  },
  ...Uo(),
  ...ce(),
  ...Qi({
    selectedClass: "v-chip--selected"
  }),
  ...Me(),
  ...Ne(),
  ...qt({
    variant: "tonal"
  })
}, "VChipGroup");
Q()({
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
    } = ze(e), {
      isSelected: i,
      select: r,
      next: l,
      prev: o,
      selected: s
    } = Ji(e, Go);
    return ln({
      VChip: {
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        filter: R(() => e.filter),
        variant: R(() => e.variant)
      }
    }), ne(() => {
      const u = el.filterProps(e);
      return E(el, J(u, {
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
  appendIcon: we,
  baseColor: String,
  closable: Boolean,
  closeIcon: {
    type: we,
    default: "$delete"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  draggable: Boolean,
  filter: Boolean,
  filterIcon: {
    type: we,
    default: "$complete"
  },
  label: Boolean,
  link: {
    type: Boolean,
    default: void 0
  },
  pill: Boolean,
  prependAvatar: String,
  prependIcon: we,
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
  onClick: qe(),
  onClickOnce: qe(),
  ...zt(),
  ...ce(),
  ...Et(),
  ...Nt(),
  ...wo(),
  ...lt(),
  ...Aa(),
  ...Mn(),
  ...Me({
    tag: "span"
  }),
  ...Ne(),
  ...qt({
    variant: "tonal"
  })
}, "VChip"), fd = Q()({
  name: "VChip",
  directives: {
    vRipple: nt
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
    } = Ln(), {
      borderClasses: l
    } = Wt(e), {
      densityClasses: o
    } = Dt(e), {
      elevationClasses: s
    } = Rt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c
    } = Fn(e), {
      themeClasses: d
    } = ze(e), f = xe(e, "modelValue"), v = So(e, Go, !1), g = Pa(e, n), m = R(() => e.link !== !1 && g.isLink.value), y = _(() => !e.disabled && e.link !== !1 && (!!v || e.link || g.isClickable.value)), h = R(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(P) {
        P.preventDefault(), P.stopPropagation(), f.value = !1, a("click:close", P);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: w
    } = Dn(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function x(P) {
      var I;
      a("click", P), y.value && ((I = g.navigate) == null || I.call(g, P), v == null || v.toggle());
    }
    function k(P) {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), x(P));
    }
    return () => {
      var T;
      const P = g.isLink.value ? "a" : e.tag, I = !!(e.appendIcon || e.appendAvatar), N = !!(I || i.append), G = !!(i.close || e.closable), F = !!(i.filter || e.filter) && v, S = !!(e.prependIcon || e.prependAvatar), A = !!(S || i.prepend);
      return f.value && Ge(E(P, J({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((T = g.isActive) == null ? void 0 : T.value)
        }, d.value, l.value, b.value, o.value, s.value, u.value, c.value, w.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: x,
        onKeydown: y.value && !m.value && k
      }, g.linkProps), {
        default: () => {
          var V;
          return [Rn(y.value, "v-chip"), F && E(go, {
            key: "filter"
          }, {
            default: () => [Ge(C("div", {
              class: "v-chip__filter"
            }, [i.filter ? E(De, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, i.filter) : E(Se, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[rn, v.isSelected.value]])]
          }), A && C("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? E(De, {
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
          }, i.prepend) : C(be, null, [e.prependIcon && E(Se, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && E(an, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), C("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((V = i.default) == null ? void 0 : V.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ye(e.text)]), N && C("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? E(De, {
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
          }, i.append) : C(be, null, [e.appendIcon && E(Se, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), G && C("button", J({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [i.close ? E(De, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, i.close) : E(Se, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[nt, y.value && e.ripple, null]]);
    };
  }
}), vi = Symbol.for("vuetify:list");
function jo() {
  const e = Pe(vi, {
    hasPrepend: ie(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: ie(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return et(vi, t), e;
}
function zo() {
  return Pe(vi, null);
}
const cr = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: a,
        value: i,
        activated: r
      } = n;
      return a = Be(a), e && !i && r.size === 1 && r.has(a) || (i ? r.add(a) : r.delete(a)), r;
    },
    in: (n, a, i) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const l of Qe(n))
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
      r = Be(r);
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
        const o = Qe(a);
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
      return i = Be(i), l.has(i) ? r : t.activate({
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
      return i = Be(i), l.has(i) ? r : t.activate({
        id: i,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, gd = {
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
}, md = {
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
      if (a = Be(a), e && !i) {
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
      r = Be(r);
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
      return i = Be(i), l.has(i) ? r : t.select({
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
      return i = Be(i), l.has(i) ? r : t.select({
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
      a = Be(a);
      const s = new Map(r), u = [a];
      for (; u.length; ) {
        const d = u.shift();
        r.set(Be(d), i ? "on" : "off"), l.has(d) && u.push(...l.get(d));
      }
      let c = Be(o.get(a));
      for (; c; ) {
        const d = l.get(c), f = d.every((g) => r.get(Be(g)) === "on"), v = d.every((g) => !r.has(Be(g)) || r.get(Be(g)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Be(o.get(c));
      }
      return e && !i && Array.from(r.entries()).reduce((f, v) => {
        let [g, m] = v;
        return m === "on" && f.push(g), f;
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
}, An = Symbol.for("vuetify:nested"), Ko = {
  id: ie(),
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
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = xe(e, "opened", e.opened, (g) => new Set(g), (g) => [...g.values()]), r = _(() => {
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
        return md;
      case "single":
        return gd;
      case "multiple":
      default:
        return qo;
    }
  }), s = xe(e, "activated", e.activated, (g) => r.value.in(g, n.value, a.value), (g) => r.value.out(g, n.value, a.value)), u = xe(e, "selected", e.selected, (g) => l.value.in(g, n.value, a.value), (g) => l.value.out(g, n.value, a.value));
  it(() => {
    t = !0;
  });
  function c(g) {
    const m = [];
    let y = g;
    for (; y != null; )
      m.unshift(y), y = a.value.get(y);
    return m;
  }
  const d = Le("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: ie(),
    root: {
      opened: i,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: _(() => {
        const g = [];
        for (const [m, y] of u.value.entries())
          y === "on" && g.push(m);
        return g;
      }),
      register: (g, m, y) => {
        if (f.has(g)) {
          const h = c(g).map(String).join(" -> "), b = c(m).concat(g).map(String).join(" -> ");
          no(`Multiple nodes with the same ID
	${h}
	${b}`);
          return;
        } else
          f.add(g);
        m && g !== m && a.value.set(g, m), y && n.value.set(g, []), m != null && n.value.set(m, [...n.value.get(m) || [], g]);
      },
      unregister: (g) => {
        if (t) return;
        f.delete(g), n.value.delete(g);
        const m = a.value.get(g);
        if (m) {
          const y = n.value.get(m) ?? [];
          n.value.set(m, y.filter((h) => h !== g));
        }
        a.value.delete(g);
      },
      open: (g, m, y) => {
        d.emit("click:open", {
          id: g,
          value: m,
          path: c(g),
          event: y
        });
        const h = o.value.open({
          id: g,
          value: m,
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (i.value = h);
      },
      openOnSelect: (g, m, y) => {
        const h = o.value.select({
          id: g,
          value: m,
          selected: new Map(u.value),
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (i.value = h);
      },
      select: (g, m, y) => {
        d.emit("click:select", {
          id: g,
          value: m,
          path: c(g),
          event: y
        });
        const h = l.value.select({
          id: g,
          value: m,
          selected: new Map(u.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        h && (u.value = h), v.root.openOnSelect(g, m, y);
      },
      activate: (g, m, y) => {
        if (!e.activatable)
          return v.root.select(g, !0, y);
        d.emit("click:activate", {
          id: g,
          value: m,
          path: c(g),
          event: y
        });
        const h = r.value.activate({
          id: g,
          value: m,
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
  return et(An, v), v.root;
}, Zo = (e, t) => {
  const n = Pe(An, Ko), a = Symbol("nested item"), i = _(() => Lt(e) ?? a), r = {
    ...n,
    id: i,
    open: (l, o) => n.root.open(i.value, l, o),
    openOnSelect: (l, o) => n.root.openOnSelect(i.value, l, o),
    isOpen: _(() => n.root.opened.value.has(i.value)),
    parent: _(() => n.root.parents.value.get(i.value)),
    activate: (l, o) => n.root.activate(i.value, l, o),
    isActivated: _(() => n.root.activated.value.has(Be(i.value))),
    select: (l, o) => n.root.select(i.value, l, o),
    isSelected: _(() => n.root.selected.value.get(Be(i.value)) === "on"),
    isIndeterminate: _(() => n.root.selected.value.get(Be(i.value)) === "indeterminate"),
    isLeaf: _(() => !n.root.children.value.get(i.value)),
    isGroupActivator: n.isGroupActivator
  };
  return bn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), it(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && et(An, r), r;
}, kd = () => {
  const e = Pe(An, Ko);
  et(An, {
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
    type: we,
    default: "$collapse"
  },
  expandIcon: {
    type: we,
    default: "$expand"
  },
  prependIcon: we,
  appendIcon: we,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...ce(),
  ...Me()
}, "VListGroup"), tl = Q()({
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
      var g;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((g = v.target) == null ? void 0 : g.tagName) && i(!a.value, v);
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
    return ne(() => E(e.tag, {
      class: j(["v-list-group", {
        "v-list-group--prepend": o == null ? void 0 : o.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": a.value
      }, e.class]),
      style: te(e.style)
    }, {
      default: () => [n.activator && E(De, {
        defaults: f.value
      }, {
        default: () => [E(Cd, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: a.value
          })]
        })]
      }), E(Vt, {
        transition: {
          component: oc
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [Ge(C("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": l.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[rn, a.value]])];
        }
      })]
    })), {
      isOpen: a
    };
  }
}), xd = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VListItemSubtitle"), Ed = Q()({
  name: "VListItemSubtitle",
  props: xd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => E(e.tag, {
      class: j(["v-list-item-subtitle", e.class]),
      style: te([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Pd = Ca("v-list-item-title"), Ad = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: we,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: we,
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
  onClick: qe(),
  onClickOnce: qe(),
  ...zt(),
  ...ce(),
  ...Et(),
  ..._t(),
  ...Nt(),
  ...lt(),
  ...Aa(),
  ...Me(),
  ...Ne(),
  ...qt({
    variant: "text"
  })
}, "VListItem"), In = Q()({
  name: "VListItem",
  directives: {
    vRipple: nt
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
    const r = Pa(e, n), l = _(() => e.value === void 0 ? r.href.value : e.value), {
      activate: o,
      isActivated: s,
      select: u,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: g,
      parent: m,
      openOnSelect: y,
      id: h
    } = Zo(l, !1), b = zo(), p = _(() => {
      var Y;
      return e.active !== !1 && (e.active || ((Y = r.isActive) == null ? void 0 : Y.value) || (g.activatable.value ? s.value : d.value));
    }), w = R(() => e.link !== !1 && r.isLink.value), x = _(() => !!b && (g.selectable.value || g.activatable.value || e.value != null)), k = _(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || x.value)), P = R(() => e.rounded || e.nav), I = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: p.value ? I.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var Y;
      return (Y = r.isActive) == null ? void 0 : Y.value;
    }, (Y) => {
      Y && G();
    }), bn(() => {
      var Y;
      (Y = r.isActive) != null && Y.value && G();
    });
    function G() {
      m.value != null && g.open(m.value, !0), y(!0);
    }
    const {
      themeClasses: F
    } = ze(e), {
      borderClasses: S
    } = Wt(e), {
      colorClasses: A,
      colorStyles: T,
      variantClasses: V
    } = Dn(N), {
      densityClasses: M
    } = Dt(e), {
      dimensionStyles: K
    } = xt(e), {
      elevationClasses: re
    } = Rt(e), {
      roundedClasses: de
    } = ot(P), B = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = _(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(Y) {
      var W, z;
      i("click", Y), !["INPUT", "TEXTAREA"].includes((W = Y.target) == null ? void 0 : W.tagName) && k.value && ((z = r.navigate) == null || z.call(r, Y), !v && (g.activatable.value ? o(!s.value, Y) : (g.selectable.value || e.value != null) && u(!d.value, Y)));
    }
    function H(Y) {
      const W = Y.target;
      ["INPUT", "TEXTAREA"].includes(W.tagName) || (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), Y.target.dispatchEvent(new MouseEvent("click", Y)));
    }
    return ne(() => {
      const Y = w.value ? "a" : e.tag, W = a.title || e.title != null, z = a.subtitle || e.subtitle != null, U = !!(e.appendAvatar || e.appendIcon), se = !!(U || a.append), fe = !!(e.prependAvatar || e.prependIcon), Ie = !!(fe || a.prepend);
      return b == null || b.updateHasPrepend(Ie), e.activeColor && Fu("active-color", ["color", "base-color"]), Ge(E(Y, J({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ie && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, F.value, S.value, A.value, M.value, re.value, B.value, de.value, V.value, e.class],
        style: [T.value, K.value, e.style],
        tabindex: k.value ? b ? -2 : 0 : void 0,
        "aria-selected": x.value ? g.activatable.value ? s.value : g.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: k.value && !w.value && H
      }, r.linkProps), {
        default: () => {
          var ke;
          return [Rn(k.value || p.value, "v-list-item"), Ie && C("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? E(De, {
            key: "prepend-defaults",
            disabled: !fe,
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
              var ve;
              return [(ve = a.prepend) == null ? void 0 : ve.call(a, O.value)];
            }
          }) : C(be, null, [e.prependAvatar && E(an, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && E(Se, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)]), C("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [W && E(Pd, {
            key: "title"
          }, {
            default: () => {
              var ve;
              return [((ve = a.title) == null ? void 0 : ve.call(a, {
                title: e.title
              })) ?? ye(e.title)];
            }
          }), z && E(Ed, {
            key: "subtitle"
          }, {
            default: () => {
              var ve;
              return [((ve = a.subtitle) == null ? void 0 : ve.call(a, {
                subtitle: e.subtitle
              })) ?? ye(e.subtitle)];
            }
          }), (ke = a.default) == null ? void 0 : ke.call(a, O.value)]), se && C("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? E(De, {
            key: "append-defaults",
            disabled: !U,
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
              var ve;
              return [(ve = a.append) == null ? void 0 : ve.call(a, O.value)];
            }
          }) : C(be, null, [e.appendIcon && E(Se, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), C("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[nt, k.value && e.ripple]]);
    }), {
      activate: o,
      isActivated: s,
      isGroupActivator: v,
      isSelected: d,
      list: b,
      select: u,
      root: g,
      id: h,
      link: r
    };
  }
}), Id = $({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ce(),
  ...Me()
}, "VListSubheader"), Td = Q()({
  name: "VListSubheader",
  props: Id(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: a,
      textColorStyles: i
    } = pt(() => e.color);
    return ne(() => {
      const r = !!(n.default || e.title);
      return E(e.tag, {
        class: j(["v-list-subheader", {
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
}), Bd = $({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ce(),
  ...Ne()
}, "VDivider"), Vd = Q()({
  name: "VDivider",
  props: Bd(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = ze(e), {
      textColorClasses: r,
      textColorStyles: l
    } = pt(() => e.color), o = _(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = ee(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = ee(e.thickness)), s;
    });
    return ne(() => {
      const s = C("hr", {
        class: j([{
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
        class: j(["v-divider__wrapper", {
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
}, "VListChildren"), Qo = Q()({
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
          })) ?? E(Vd, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? E(Td, o, null);
        const c = {
          subtitle: n.subtitle ? (g) => {
            var m;
            return (m = n.subtitle) == null ? void 0 : m.call(n, {
              ...g,
              item: u
            });
          } : void 0,
          prepend: n.prepend ? (g) => {
            var m;
            return (m = n.prepend) == null ? void 0 : m.call(n, {
              ...g,
              item: u
            });
          } : void 0,
          append: n.append ? (g) => {
            var m;
            return (m = n.append) == null ? void 0 : m.call(n, {
              ...g,
              item: u
            });
          } : void 0,
          title: n.title ? (g) => {
            var m;
            return (m = n.title) == null ? void 0 : m.call(n, {
              ...g,
              item: u
            });
          } : void 0
        }, d = tl.filterProps(o);
        return l ? E(tl, J({
          value: o == null ? void 0 : o.value
        }, d), {
          activator: (g) => {
            let {
              props: m
            } = g;
            const y = {
              ...o,
              ...m,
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
        }) : E(In, J(o, {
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
  const n = vt(t, e.itemTitle, t), a = vt(t, e.itemValue, n), i = vt(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? jt(t, ["children"]) : t : void 0 : vt(t, e.itemProps), l = {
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
  const n = ka(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(hi(n, i));
  return a;
}
function Ld(e) {
  const t = _(() => es(e, e.items)), n = _(() => t.value.some((o) => o.value === null)), a = ie(/* @__PURE__ */ new Map()), i = ie([]);
  ft(() => {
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
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, g = e.valueComparator || ct, m = ka(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        y.push(hi(m, h));
        continue;
      }
      const b = s.get(h);
      if (v || !b) {
        for (const p of v ? u : c)
          if (g(h, p.value)) {
            y.push(p);
            continue e;
          }
        y.push(hi(m, h));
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
  const n = vt(t, e.itemType, "item"), a = Jl(t) ? t : vt(t, e.itemTitle), i = vt(t, e.itemValue, void 0), r = vt(t, e.itemChildren), l = e.itemProps === !0 ? jt(t, ["children"]) : vt(t, e.itemProps), o = {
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
  expandIcon: we,
  collapseIcon: we,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": qe(),
  "onClick:select": qe(),
  "onUpdate:opened": qe(),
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
  ...lt(),
  ...Me(),
  ...Ne(),
  ...qt({
    variant: "text"
  })
}, "VList"), ns = Q()({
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
    } = ze(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: l
    } = Je(() => e.bgColor), {
      borderClasses: o
    } = Wt(e), {
      densityClasses: s
    } = Dt(e), {
      dimensionStyles: u
    } = xt(e), {
      elevationClasses: c
    } = Rt(e), {
      roundedClasses: d
    } = ot(e), {
      children: f,
      open: v,
      parents: g,
      select: m,
      getPath: y
    } = Sd(e), h = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = R(() => e.activeColor), p = R(() => e.baseColor), w = R(() => e.color);
    jo(), ln({
      VListGroup: {
        activeColor: b,
        baseColor: p,
        color: w,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: b,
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
    const x = ie(!1), k = q();
    function P(A) {
      x.value = !0;
    }
    function I(A) {
      x.value = !1;
    }
    function N(A) {
      var T;
      !x.value && !(A.relatedTarget && ((T = k.value) != null && T.contains(A.relatedTarget))) && S();
    }
    function G(A) {
      const T = A.target;
      if (!(!k.value || ["INPUT", "TEXTAREA"].includes(T.tagName))) {
        if (A.key === "ArrowDown")
          S("next");
        else if (A.key === "ArrowUp")
          S("prev");
        else if (A.key === "Home")
          S("first");
        else if (A.key === "End")
          S("last");
        else
          return;
        A.preventDefault();
      }
    }
    function F(A) {
      x.value = !0;
    }
    function S(A) {
      if (k.value)
        return _n(k.value, A);
    }
    return ne(() => E(e.tag, {
      ref: k,
      class: j(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, i.value, r.value, o.value, s.value, c.value, h.value, d.value, e.class]),
      style: te([l.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: P,
      onFocusout: I,
      onFocus: N,
      onKeydown: G,
      onMousedown: F
    }, {
      default: () => [E(Qo, {
        items: a.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: m,
      focus: S,
      children: f,
      parents: g,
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
  Ve && nn(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    le(() => e.locationStrategy, o), Ye(() => {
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
  const v = new Cu(4), g = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((b) => {
      b !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const b = v.values();
      if (ct(b.at(-1), b.at(-3)))
        return;
    }
    const h = y();
    h && v.push(h.flipped);
  });
  le([e.target, e.contentEl], (h, b) => {
    let [p, w] = h, [x, k] = b;
    x && !Array.isArray(x) && g.unobserve(x), p && !Array.isArray(p) && g.observe(p), k && g.unobserve(k), w && g.observe(w);
  }, {
    immediate: !0
  }), Ye(() => {
    g.disconnect();
  });
  let m = new yt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function y() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (m = to(e.target.value));
    const h = Ud(e.contentEl.value, e.isRtl.value), b = sa(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = b.reduce((A, T) => {
      const V = Iu(T);
      return A ? new yt({
        x: Math.max(A.left, V.left),
        y: Math.max(A.top, V.top),
        width: Math.min(A.right, V.right) - Math.max(A.left, V.left),
        height: Math.min(A.bottom, V.bottom) - Math.max(A.top, V.top)
      }) : V;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let x = {
      anchor: i.value,
      origin: r.value
    };
    function k(A) {
      const T = new yt(h), V = nl(A.anchor, m), M = nl(A.origin, T);
      let {
        x: K,
        y: re
      } = Md(V, M);
      switch (A.anchor.side) {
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
      switch (A.anchor.align) {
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
      return T.x += K, T.y += re, T.width = Math.min(T.width, s.value), T.height = Math.min(T.height, u.value), {
        overflows: Tr(T, w),
        x: K,
        y: re
      };
    }
    let P = 0, I = 0;
    const N = {
      x: 0,
      y: 0
    }, G = {
      x: !1,
      y: !1
    };
    let F = -1;
    for (; ; ) {
      if (F++ > 10) {
        no("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: A,
        y: T,
        overflows: V
      } = k(x);
      P += A, I += T, h.x += A, h.y += T;
      {
        const M = Ir(x.anchor), K = V.x.before || V.x.after, re = V.y.before || V.y.after;
        let de = !1;
        if (["x", "y"].forEach((B) => {
          if (B === "x" && K && !G.x || B === "y" && re && !G.y) {
            const O = {
              anchor: {
                ...x.anchor
              },
              origin: {
                ...x.origin
              }
            }, L = B === "x" ? M === "y" ? Ha : Fa : M === "y" ? Fa : Ha;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: H
            } = k(O);
            (H[B].before <= V[B].before && H[B].after <= V[B].after || H[B].before + H[B].after < (V[B].before + V[B].after) / 2) && (x = O, de = G[B] = !0);
          }
        }), de) continue;
      }
      V.x.before && (P += V.x.before, h.x += V.x.before), V.x.after && (P -= V.x.after, h.x -= V.x.after), V.y.before && (I += V.y.before, h.y += V.y.before), V.y.after && (I -= V.y.after, h.y -= V.y.after);
      {
        const M = Tr(h, w);
        N.x = w.width - M.x.before - M.x.after, N.y = w.height - M.y.before - M.y.after, P += M.x.before, h.x += M.x.before, I += M.y.before, h.y += M.y.before;
      }
      break;
    }
    const S = Ir(x.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${x.anchor.side} ${x.anchor.align}`,
      transformOrigin: `${x.origin.side} ${x.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ee(za(I)),
      left: e.isRtl.value ? void 0 : ee(za(P)),
      right: e.isRtl.value ? ee(za(-P)) : void 0,
      minWidth: ee(S === "y" ? Math.min(l.value, m.width) : l.value),
      maxWidth: ee(al(Fe(N.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ee(al(Fe(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: h,
      flipped: G
    };
  }
  return le(() => [i.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => y()), Ue(() => {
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
let gi = !0;
const fa = [];
function jd(e) {
  !gi || fa.length ? (fa.push(e), mi()) : (gi = !1, e(), mi());
}
let il = -1;
function mi() {
  cancelAnimationFrame(il), il = requestAnimationFrame(() => {
    const e = fa.shift();
    e && e(), fa.length ? mi() : gi = !0;
  });
}
const Kn = {
  none: null,
  close: qd,
  block: Xd,
  reposition: Yd
}, zd = $({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Kn
  }
}, "VOverlay-scroll-strategies");
function Wd(e, t) {
  if (!Ve) return;
  let n;
  ft(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = $i(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = Kn[e.scrollStrategy]) == null || a.call(Kn, t, e, n);
    }));
  }), Ye(() => {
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
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...sa(e.targetEl.value, t.contained ? n : void 0), ...sa(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Ki(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ee(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ee(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ee(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ye(() => {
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
  }), Ye(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(i);
  });
}
function is(e, t) {
  const n = [document, ...sa(e)];
  n.forEach((a) => {
    a.addEventListener("scroll", t, {
      passive: !0
    });
  }), Ye(() => {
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
  const r = Le("useActivator"), l = q();
  let o = !1, s = !1, u = !0;
  const c = _(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = _(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Zd(e, (I) => {
    I === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== I && (u = !0), n.value = I);
  }), g = q(), m = {
    onClick: (I) => {
      I.stopPropagation(), l.value = I.currentTarget || I.target, n.value || (g.value = [I.clientX, I.clientY]), n.value = !n.value;
    },
    onMouseenter: (I) => {
      var N;
      (N = I.sourceCapabilities) != null && N.firesTouchEvents || (o = !0, l.value = I.currentTarget || I.target, f());
    },
    onMouseleave: (I) => {
      o = !1, v();
    },
    onFocus: (I) => {
      ia(I.target, ":focus-visible") !== !1 && (s = !0, I.stopPropagation(), l.value = I.currentTarget || I.target, f());
    },
    onBlur: (I) => {
      s = !1, I.stopPropagation(), v();
    }
  }, y = _(() => {
    const I = {};
    return d.value && (I.onClick = m.onClick), e.openOnHover && (I.onMouseenter = m.onMouseenter, I.onMouseleave = m.onMouseleave), c.value && (I.onFocus = m.onFocus, I.onBlur = m.onBlur), I;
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
      const N = Pe(yi, null);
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
      g.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = ra();
  ft(() => {
    p.value && Ue(() => {
      l.value = p.el;
    });
  });
  const w = ra(), x = _(() => e.target === "cursor" && g.value ? g.value : w.value ? w.el : rs(e.target, r) || l.value), k = _(() => Array.isArray(x.value) ? void 0 : x.value);
  let P;
  return le(() => !!e.activator, (I) => {
    I && Ve ? (P = $i(), P.run(() => {
      ef(e, r, {
        activatorEl: l,
        activatorEvents: y
      });
    })) : P && P.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ye(() => {
    P == null || P.stop();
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
    s && Ue(() => r());
  }, {
    immediate: !0
  }), le(() => e.activatorProps, () => {
    r();
  }), Ye(() => {
    l();
  });
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Tu(s, J(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Bu(s, J(i.value, u));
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
  if (!Ve) return ie(!1);
  const {
    ssr: e
  } = sr();
  if (e) {
    const t = ie(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return ie(!0);
}
const nf = $({
  eager: Boolean
}, "lazy");
function af(e, t) {
  const n = ie(!1), a = R(() => n.value || e.eager || t.value);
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
  const t = Le("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const rl = Symbol.for("vuetify:stack"), wn = en([]);
function rf(e, t, n) {
  const a = Le("useStack"), i = !n, r = Pe(rl, void 0), l = en({
    activeChildren: /* @__PURE__ */ new Set()
  });
  et(rl, l);
  const o = ie(Number(Lt(t)));
  nn(e, () => {
    var d;
    const c = (d = wn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Lt(t)), i && wn.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Ye(() => {
      if (i) {
        const f = Be(wn).findIndex((v) => v[0] === a.uid);
        wn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = ie(!0);
  i && ft(() => {
    var d;
    const c = ((d = wn.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = R(() => !l.activeChildren.size);
  return {
    globalTop: Hi(s),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: o.value
    }))
  };
}
function lf(e) {
  return {
    teleportTarget: _(() => {
      const n = e();
      if (n === !0 || !Ve) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        pa(`Unable to locate target ${n}`);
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
  return E(tn, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && C("div", J({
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
  ...Ne(),
  ...Nn()
}, "VOverlay"), va = Q()({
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
    const r = Le("VOverlay"), l = q(), o = q(), s = q(), u = xe(e, "modelValue"), c = _({
      get: () => u.value,
      set: (U) => {
        U && e.disabled || (u.value = U);
      }
    }), {
      themeClasses: d
    } = ze(e), {
      rtlClasses: f,
      isRtl: v
    } = rt(), {
      hasContent: g,
      onAfterLeave: m
    } = af(e, c), y = Je(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = rf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: x,
      target: k,
      targetEl: P,
      targetRef: I,
      activatorEvents: N,
      contentEvents: G,
      scrimEvents: F
    } = Jd(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: S
    } = lf(() => {
      var fe, Ie, ke;
      const U = e.attach || e.contained;
      if (U) return U;
      const se = ((fe = w == null ? void 0 : w.value) == null ? void 0 : fe.getRootNode()) || ((ke = (Ie = r.proxy) == null ? void 0 : Ie.$el) == null ? void 0 : ke.getRootNode());
      return se instanceof ShadowRoot ? se : !1;
    }), {
      dimensionStyles: A
    } = xt(e), T = tf(), {
      scopeId: V
    } = fr();
    le(() => e.disabled, (U) => {
      U && (c.value = !1);
    });
    const {
      contentStyles: M,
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
      targetEl: P,
      isActive: c,
      updateLocation: K
    });
    function re(U) {
      i("click:outside", U), e.persistent ? Y() : c.value = !1;
    }
    function de(U) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || U.target === o.value || U instanceof MouseEvent && U.shadowTarget === o.value);
    }
    Ve && le(c, (U) => {
      U ? window.addEventListener("keydown", B) : window.removeEventListener("keydown", B);
    }, {
      immediate: !0
    }), it(() => {
      Ve && window.removeEventListener("keydown", B);
    });
    function B(U) {
      var se, fe, Ie;
      U.key === "Escape" && h.value && ((se = s.value) != null && se.contains(document.activeElement) || i("keydown", U), e.persistent ? Y() : (c.value = !1, (fe = s.value) != null && fe.contains(document.activeElement) && ((Ie = w.value) == null || Ie.focus())));
    }
    function O(U) {
      U.key === "Escape" && !h.value || i("keydown", U);
    }
    const L = Bc();
    nn(() => e.closeOnBack, () => {
      Vc(L, (U) => {
        h.value && c.value ? (U(!1), e.persistent ? Y() : c.value = !1) : U();
      });
    });
    const H = q();
    le(() => c.value && (e.absolute || e.contained) && S.value == null, (U) => {
      if (U) {
        const se = so(l.value);
        se && se !== document.scrollingElement && (H.value = se.scrollTop);
      }
    });
    function Y() {
      e.noClickAnimation || s.value && dn(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: oa
      });
    }
    function W() {
      i("afterEnter");
    }
    function z() {
      m(), i("afterLeave");
    }
    return ne(() => {
      var U;
      return C(be, null, [(U = n.activator) == null ? void 0 : U.call(n, {
        isActive: c.value,
        targetRef: I,
        props: J({
          ref: x
        }, N.value, e.activatorProps)
      }), T.value && g.value && E(du, {
        disabled: !S.value,
        to: S.value
      }, {
        default: () => [C("div", J({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: ee(H.value)
          }, e.style],
          ref: l,
          onKeydown: O
        }, V, a), [E(uf, J({
          color: y,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, F.value), null), E(Vt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: k.value,
          onAfterEnter: W,
          onAfterLeave: z
        }, {
          default: () => {
            var se;
            return [Ge(C("div", J({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [A.value, M.value]
            }, G.value, e.contentProps), [(se = n.default) == null ? void 0 : se.call(n, {
              isActive: c
            })]), [[rn, c.value], [ol, {
              handler: re,
              closeConditional: de,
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
}, "VMenu"), Hn = Q()({
  name: "VMenu",
  props: cf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), {
      scopeId: i
    } = fr(), {
      isRtl: r
    } = rt(), l = Gt(), o = R(() => e.id || `v-menu-${l}`), s = q(), u = Pe(yi, null), c = ie(/* @__PURE__ */ new Set());
    et(yi, {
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
    }), it(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), fu(() => a.value = !1);
    async function d(y) {
      var p, w, x;
      const h = y.relatedTarget, b = y.target;
      await Ue(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((w = s.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((x = aa(s.value.contentEl)[0]) == null || x.focus());
    }
    le(a, (y) => {
      y ? (u == null || u.register(), Ve && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Ve && document.removeEventListener("focusin", d));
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
          y.key === "Enter" && y.preventDefault(), Zl(aa((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (P) => P.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (x = (w = s.value) == null ? void 0 : w.activatorEl) == null || x.focus());
    }
    function g(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), _n(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), _n(h, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), _n(h, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => g(y))));
    }
    const m = _(() => J({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: g
    }, e.activatorProps));
    return ne(() => {
      const y = va.filterProps(e);
      return E(va, J({
        ref: s,
        id: o.value,
        class: ["v-menu", e.class],
        style: e.style
      }, y, {
        modelValue: a.value,
        "onUpdate:modelValue": (h) => a.value = h,
        absolute: !0,
        activatorProps: m.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, i), {
        activator: n.activator,
        default: function() {
          for (var h = arguments.length, b = new Array(h), p = 0; p < h; p++)
            b[p] = arguments[p];
          return E(De, {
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
  ...Nn({
    transition: {
      component: ho
    }
  })
}, "VCounter"), ff = Q()({
  name: "VCounter",
  functional: !0,
  props: df(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ne(() => E(Vt, {
      transition: e.transition
    }, {
      default: () => [Ge(C("div", {
        class: j(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: te(e.style)
      }, [n.default ? n.default({
        counter: a.value,
        max: e.max,
        value: e.value
      }) : a.value]), [[rn, e.active]])]
    })), {};
  }
}), vf = $({
  floating: Boolean,
  ...ce()
}, "VFieldLabel"), qn = Q()({
  name: "VFieldLabel",
  props: vf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => E(ir, {
      class: j(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), hf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], ss = $({
  appendInnerIcon: we,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: we,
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
  prependInnerIcon: we,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => hf.includes(e)
  },
  "onClick:clear": qe(),
  "onClick:appendInner": qe(),
  "onClick:prependInner": qe(),
  ...ce(),
  ...er(),
  ...lt(),
  ...Ne()
}, "VField"), sl = Q()({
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
    } = ze(e), {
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
    } = ot(e), {
      rtlClasses: v
    } = rt(), g = R(() => e.dirty || e.active), m = R(() => !!(e.label || i.label)), y = R(() => !e.singleLine && m.value), h = Gt(), b = _(() => e.id || `input-${h}`), p = R(() => `${b.value}-messages`), w = q(), x = q(), k = q(), P = _(() => ["plain", "underlined"].includes(e.variant)), I = _(() => e.error || e.disabled ? void 0 : g.value && s.value ? e.color : e.baseColor), N = _(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? I.value : e.iconColor;
    }), {
      backgroundColorClasses: G,
      backgroundColorStyles: F
    } = Je(() => e.bgColor), {
      textColorClasses: S,
      textColorStyles: A
    } = pt(I);
    le(g, (M) => {
      if (y.value) {
        const K = w.value.$el, re = x.value.$el;
        requestAnimationFrame(() => {
          const de = qi(K), B = re.getBoundingClientRect(), O = B.x - de.x, L = B.y - de.y - (de.height / 2 - B.height / 2), H = B.width / 0.75, Y = Math.abs(H - de.width) > 1 ? {
            maxWidth: ee(H)
          } : void 0, W = getComputedStyle(K), z = getComputedStyle(re), U = parseFloat(W.transitionDuration) * 1e3 || 150, se = parseFloat(z.getPropertyValue("--v-field-label-scale")), fe = z.getPropertyValue("color");
          K.style.visibility = "visible", re.style.visibility = "hidden", dn(K, {
            transform: `translate(${O}px, ${L}px) scale(${se})`,
            color: fe,
            ...Y
          }, {
            duration: U,
            easing: oa,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            K.style.removeProperty("visibility"), re.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const T = _(() => ({
      isActive: g,
      isFocused: s,
      controlRef: k,
      blur: c,
      focus: u
    }));
    function V(M) {
      M.target !== document.activeElement && M.preventDefault();
    }
    return ne(() => {
      var O, L, H;
      const M = e.variant === "outlined", K = !!(i["prepend-inner"] || e.prependInnerIcon), re = !!(e.clearable || i.clear) && !e.disabled, de = !!(i["append-inner"] || e.appendInnerIcon || re), B = () => i.label ? i.label({
        ...T.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return C("div", J({
        class: ["v-field", {
          "v-field--active": g.value,
          "v-field--appended": de,
          "v-field--center-affix": e.centerAffix ?? !P.value,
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
        }, r.value, G.value, o.value, l.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: V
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
      }, null), (O = i["prepend-inner"]) == null ? void 0 : O.call(i, T.value)]), C("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(qn, {
        key: "floating-label",
        ref: x,
        class: j([S.value]),
        floating: !0,
        for: b.value,
        style: te(A.value)
      }, {
        default: () => [B()]
      }), m.value && E(qn, {
        key: "label",
        ref: w,
        for: b.value
      }, {
        default: () => [B()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...T.value,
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
      }, null)]), re && E(go, {
        key: "clear"
      }, {
        default: () => [Ge(C("div", {
          class: "v-field__clearable",
          onMousedown: (Y) => {
            Y.preventDefault(), Y.stopPropagation();
          }
        }, [E(De, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [i.clear ? i.clear({
            ...T.value,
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
        })]), [[rn, e.dirty]])]
      }), de && C("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(H = i["append-inner"]) == null ? void 0 : H.call(i, T.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), C("div", {
        class: j(["v-field__outline", S.value]),
        style: te(A.value)
      }, [M && C(be, null, [C("div", {
        class: "v-field__outline__start"
      }, null), y.value && C("div", {
        class: "v-field__outline__notch"
      }, [E(qn, {
        ref: x,
        floating: !0,
        for: b.value
      }, {
        default: () => [B()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), P.value && y.value && E(qn, {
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
}), gf = ["color", "file", "time", "date", "datetime-local", "week", "month"], us = $({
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
}, "VTextField"), Tn = Q()({
  name: "VTextField",
  directives: {
    vIntersect: ua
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
    const r = xe(e, "modelValue"), {
      isFocused: l,
      focus: o,
      blur: s
    } = lr(e), u = _(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = _(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = _(() => ["plain", "underlined"].includes(e.variant));
    function f(k, P) {
      var I, N;
      !e.autofocus || !k || (N = (I = P[0].target) == null ? void 0 : I.focus) == null || N.call(I);
    }
    const v = q(), g = q(), m = q(), y = _(() => gf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), Ue(() => {
        var k;
        m.value !== document.activeElement && ((k = m.value) == null || k.focus());
      });
    }
    function b(k) {
      a("mousedown:control", k), k.target !== m.value && (h(), k.preventDefault());
    }
    function p(k) {
      a("click:control", k);
    }
    function w(k, P) {
      k.stopPropagation(), h(), Ue(() => {
        r.value = null, P(), Kl(e["onClick:clear"], k);
      });
    }
    function x(k) {
      var I;
      const P = k.target;
      if (r.value = P.value, (I = e.modelModifiers) != null && I.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [P.selectionStart, P.selectionEnd];
        Ue(() => {
          P.selectionStart = N[0], P.selectionEnd = N[1];
        });
      }
    }
    return ne(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), P = !!(k || i.details), [I, N] = ql(n), {
        modelValue: G,
        ...F
      } = da.filterProps(e), S = sl.filterProps(e);
      return E(da, J({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (A) => r.value = A,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, I, F, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...i,
        default: (A) => {
          let {
            id: T,
            isDisabled: V,
            isDirty: M,
            isReadonly: K,
            isValid: re,
            reset: de
          } = A;
          return E(sl, J({
            ref: g,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (B) => w(B, de),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, S, {
            id: T.value,
            active: y.value || M.value,
            dirty: M.value || e.dirty,
            disabled: V.value,
            focused: l.value,
            error: re.value === !1
          }), {
            ...i,
            default: (B) => {
              let {
                props: {
                  class: O,
                  ...L
                }
              } = B;
              const H = Ge(C("input", J({
                ref: m,
                value: r.value,
                onInput: x,
                autofocus: e.autofocus,
                readonly: K.value,
                disabled: V.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, N), null), [[ua, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return C(be, null, [e.prefix && C("span", {
                class: "v-text-field__prefix"
              }, [C("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? C("div", {
                class: j(O),
                "data-no-activator": ""
              }, [i.default(), H]) : vu(H, {
                class: O
              }), e.suffix && C("span", {
                class: "v-text-field__suffix"
              }, [C("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: P ? (A) => {
          var T;
          return C(be, null, [(T = i.details) == null ? void 0 : T.call(i, A), k && C(be, null, [C("span", null, null), E(ff, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Ia({}, v, g, m);
  }
}), mf = $({
  renderless: Boolean,
  ...ce()
}, "VVirtualScrollItem"), yf = Q()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: mf(),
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
    } = hn(void 0, "border");
    le(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ne(() => {
      var o, s;
      return e.renderless ? C(be, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : C("div", J({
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
  const n = sr(), a = ie(0);
  ft(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = ie(0), r = ie(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), l = ie(0), o = ie(0), s = q(), u = q();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = hn();
  ft(() => {
    d.value = s.value;
  });
  const v = _(() => {
    var B;
    return s.value === document.documentElement ? n.height.value : ((B = f.value) == null ? void 0 : B.height) || parseInt(e.height) || 0;
  }), g = _(() => !!(s.value && u.value && v.value && a.value));
  let m = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = ie(0);
  let b = -1;
  function p(B) {
    return m[B] || a.value;
  }
  const w = Su(() => {
    const B = performance.now();
    y[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - B);
  }, h), x = le(g, (B) => {
    B && (x(), c = u.value.offsetTop, w.immediate(), M(), ~b && Ue(() => {
      Ve && window.requestAnimationFrame(() => {
        re(b), b = -1;
      });
    }));
  });
  Ye(() => {
    w.clear();
  });
  function k(B, O) {
    const L = m[B], H = a.value;
    a.value = H ? Math.min(a.value, O) : O, (L !== O || H !== a.value) && (m[B] = O, w());
  }
  function P(B) {
    return B = Fe(B, 0, t.value.length - 1), y[B] || 0;
  }
  function I(B) {
    return kf(y, B);
  }
  let N = 0, G = 0, F = 0;
  le(v, (B, O) => {
    O && (M(), B < O && requestAnimationFrame(() => {
      G = 0, M();
    }));
  });
  let S = -1;
  function A() {
    if (!s.value || !u.value) return;
    const B = s.value.scrollTop, O = performance.now();
    O - F > 500 ? (G = Math.sign(B - N), c = u.value.offsetTop) : G = B - N, N = B, F = O, window.clearTimeout(S), S = window.setTimeout(T, 500), M();
  }
  function T() {
    !s.value || !u.value || (G = 0, F = 0, window.clearTimeout(S), M());
  }
  let V = -1;
  function M() {
    cancelAnimationFrame(V), V = requestAnimationFrame(K);
  }
  function K() {
    if (!s.value || !v.value) return;
    const B = N - c, O = Math.sign(G), L = Math.max(0, B - Xa), H = Fe(I(L), 0, t.value.length), Y = B + v.value + Xa, W = Fe(I(Y) + 1, H + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== bf || H < i.value) && (O !== pf || W > r.value)
    ) {
      const z = P(i.value) - P(H), U = P(W) - P(r.value);
      Math.max(z, U) > Xa ? (i.value = H, r.value = W) : (H <= 0 && (i.value = H), W >= t.value.length && (r.value = W));
    }
    l.value = P(i.value), o.value = P(t.value.length) - P(r.value);
  }
  function re(B) {
    const O = P(B);
    !s.value || B && !O ? b = B : s.value.scrollTop = O;
  }
  const de = _(() => t.value.slice(i.value, r.value).map((B, O) => {
    const L = O + i.value;
    return {
      raw: B,
      index: L,
      key: vt(B, e.itemKey, L)
    };
  }));
  return le(t, () => {
    m = Array.from({
      length: t.value.length
    }), y = Array.from({
      length: t.value.length
    }), w.immediate(), M();
  }, {
    deep: 1
  }), {
    calculateVisibleItems: M,
    containerRef: s,
    markerRef: u,
    computedItems: de,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: re,
    handleScroll: A,
    handleScrollend: T,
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
}, "VVirtualScroll"), _f = Q()({
  name: "VVirtualScroll",
  props: Cf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Le("VVirtualScroll"), {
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
      computedItems: g
    } = Sf(e, R(() => e.items));
    return nn(() => e.renderless, () => {
      function m() {
        var b, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        l.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((b = l.value) == null || b[h]("scroll", s, {
          passive: !0
        }), (p = l.value) == null || p[h]("scrollend", u));
      }
      St(() => {
        l.value = so(a.vnode.el, !0), m(!0);
      }), Ye(m);
    }), ne(() => {
      const m = g.value.map((y) => E(yf, {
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
          paddingTop: ee(f.value)
        }
      }, null), m, C("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: ee(v.value)
        }
      }, null)]) : C("div", {
        ref: l,
        class: j(["v-virtual-scroll", e.class]),
        onScrollPassive: s,
        onScrollend: u,
        style: te([i.value, e.style])
      }, [C("div", {
        ref: o,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: ee(f.value),
          paddingBottom: ee(v.value)
        }
      }, [m])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function xf(e, t) {
  const n = ie(!1);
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
    type: we,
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
  ...Nn({
    transition: {
      component: vo
    }
  })
}, "VSelect"), Af = Q()({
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
    } = Ln(), i = q(), r = q(), l = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Ld(e), c = xe(e, "modelValue", [], (B) => s(B === null ? [null] : Qe(B)), (B) => {
      const O = u(B);
      return e.multiple ? O : O[0] ?? null;
    }), d = _(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Fo(e), v = _(() => c.value.map((B) => B.value)), g = ie(!1);
    let m = "", y = -1, h;
    const b = _(() => e.hideSelected ? o.value.filter((B) => !c.value.some((O) => (e.valueComparator || ct)(O, B))) : o.value), p = _(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), w = xe(e, "menu"), x = _({
      get: () => w.value,
      set: (B) => {
        var O;
        w.value && !B && ((O = r.value) != null && O.ΨopenChildren.size) || B && p.value || (w.value = B);
      }
    }), k = R(() => x.value ? e.closeText : e.openText), P = _(() => {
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
    function G(B) {
      e.openOnClear && (x.value = !0);
    }
    function F() {
      p.value || (x.value = !x.value);
    }
    function S(B) {
      Er(B) && A(B);
    }
    function A(B) {
      var fe, Ie, ke;
      if (!B.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) && B.preventDefault(), ["Enter", "ArrowDown", " "].includes(B.key) && (x.value = !0), ["Escape", "Tab"].includes(B.key) && (x.value = !1), B.key === "Home" ? (fe = I.value) == null || fe.focus("first") : B.key === "End" && ((Ie = I.value) == null || Ie.focus("last"));
      const O = 1e3;
      if (!Er(B)) return;
      const L = performance.now();
      L - h > O && (m = "", y = -1), m += B.key.toLowerCase(), h = L;
      const H = b.value;
      function Y() {
        let ve = W();
        return ve || m.at(-1) === m.at(-2) && (m = m.slice(0, -1), ve = W(), ve) || (y = -1, ve = W(), ve) ? ve : (m = B.key.toLowerCase(), W());
      }
      function W() {
        for (let ve = y + 1; ve < H.length; ve++) {
          const Yt = H[ve];
          if (Yt.title.toLowerCase().startsWith(m))
            return [Yt, ve];
        }
      }
      const z = Y();
      if (!z) return;
      const [U, se] = z;
      y = se, (ke = I.value) == null || ke.focus(se), e.multiple || (c.value = [U]);
    }
    function T(B) {
      let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!B.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((Y) => (e.valueComparator || ct)(Y.value, B.value)), H = O ?? !~L;
          if (~L) {
            const Y = H ? [...c.value, B] : [...c.value];
            Y.splice(L, 1), c.value = Y;
          } else H && (c.value = [...c.value, B]);
        } else {
          const L = O !== !1;
          c.value = L ? [B] : [], Ue(() => {
            x.value = !1;
          });
        }
    }
    function V(B) {
      var O;
      (O = I.value) != null && O.$el.contains(B.relatedTarget) || (x.value = !1);
    }
    function M() {
      var B;
      e.eager && ((B = l.value) == null || B.calculateVisibleItems());
    }
    function K() {
      var B;
      g.value && ((B = i.value) == null || B.focus());
    }
    function re(B) {
      g.value = !0;
    }
    function de(B) {
      if (B == null) c.value = [];
      else if (ia(i.value, ":autofill") || ia(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === B);
        O && T(O);
      } else i.value && (i.value.value = "");
    }
    return le(x, () => {
      if (!e.hideSelected && x.value && c.value.length) {
        const B = b.value.findIndex((O) => c.value.some((L) => (e.valueComparator || ct)(L.value, O.value)));
        Ve && window.requestAnimationFrame(() => {
          var O;
          B >= 0 && ((O = l.value) == null || O.scrollToIndex(B));
        });
      }
    }), le(() => e.items, (B, O) => {
      x.value || g.value && !O.length && B.length && (x.value = !0);
    }), ne(() => {
      const B = !!(e.chips || n.chip), O = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, H = Tn.filterProps(e), Y = L || !g.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Tn, J({
        ref: i
      }, H, {
        modelValue: c.value.map((W) => W.props.value).join(", "),
        "onUpdate:modelValue": de,
        focused: g.value,
        "onUpdate:focused": (W) => g.value = W,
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
        "onClick:clear": G,
        "onMousedown:control": F,
        onBlur: V,
        onKeydown: A,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...n,
        default: () => C(be, null, [E(Hn, J({
          ref: r,
          modelValue: x.value,
          "onUpdate:modelValue": (W) => x.value = W,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: M,
          onAfterLeave: K
        }, P.value), {
          default: () => [O && E(ns, J({
            ref: I,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (W) => W.preventDefault(),
            onKeydown: S,
            onFocusin: re,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, N, e.listProps), {
            default: () => {
              var W, z, U;
              return [(W = n["prepend-item"]) == null ? void 0 : W.call(n), !b.value.length && !e.hideNoData && (((z = n["no-data"]) == null ? void 0 : z.call(n)) ?? E(In, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(_f, {
                ref: l,
                renderless: !0,
                items: b.value,
                itemKey: "value"
              }, {
                default: (se) => {
                  var Un;
                  let {
                    item: fe,
                    index: Ie,
                    itemRef: ke
                  } = se;
                  const ve = Pu(fe.props), Yt = J(fe.props, {
                    ref: ke,
                    key: fe.value,
                    onClick: () => T(fe, null)
                  });
                  return ((Un = n.item) == null ? void 0 : Un.call(n, {
                    item: fe,
                    index: Ie,
                    props: Yt
                  })) ?? E(In, J(Yt, {
                    role: "option"
                  }), {
                    prepend: (pn) => {
                      let {
                        isSelected: Gn
                      } = pn;
                      return C(be, null, [e.multiple && !e.hideSelected ? E(zc, {
                        key: fe.value,
                        modelValue: Gn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, ve.prependAvatar && E(an, {
                        image: ve.prependAvatar
                      }, null), ve.prependIcon && E(Se, {
                        icon: ve.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (U = n["append-item"]) == null ? void 0 : U.call(n)];
            }
          })]
        }), c.value.map((W, z) => {
          function U(ke) {
            ke.stopPropagation(), ke.preventDefault(), T(W, !1);
          }
          const se = {
            "onClick:close": U,
            onKeydown(ke) {
              ke.key !== "Enter" && ke.key !== " " || (ke.preventDefault(), ke.stopPropagation(), U(ke));
            },
            onMousedown(ke) {
              ke.preventDefault(), ke.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, fe = B ? !!n.chip : !!n.selection, Ie = fe ? Ql(B ? n.chip({
            item: W,
            index: z,
            props: se
          }) : n.selection({
            item: W,
            index: z
          })) : void 0;
          if (!(fe && !Ie))
            return C("div", {
              key: W.value,
              class: "v-select__selection"
            }, [B ? n.chip ? E(De, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: W.title
                }
              }
            }, {
              default: () => [Ie]
            }) : E(fd, J({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: W.title,
              disabled: W.props.disabled
            }, se), null) : Ie ?? C("span", {
              class: "v-select__selection-text"
            }, [W.title, e.multiple && z < c.value.length - 1 && C("span", {
              class: "v-select__selection-comma"
            }, [ut(",")])])]);
        })]),
        "append-inner": function() {
          var se, fe;
          for (var W = arguments.length, z = new Array(W), U = 0; U < W; U++)
            z[U] = arguments[U];
          return C(be, null, [(se = n["append-inner"]) == null ? void 0 : se.call(n, ...z), e.menuIcon ? E(Se, {
            class: "v-select__menu-icon",
            color: (fe = i.value) == null ? void 0 : fe.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Ia({
      isFocused: g,
      menu: x,
      select: T
    }, i);
  }
}), If = Q()({
  name: "VCardActions",
  props: ce(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ln({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ne(() => {
      var a;
      return C("div", {
        class: j(["v-card-actions", e.class]),
        style: te(e.style)
      }, [(a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), Tf = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VCardSubtitle"), Bf = Q()({
  name: "VCardSubtitle",
  props: Tf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => E(e.tag, {
      class: j(["v-card-subtitle", e.class]),
      style: te([{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Vf = Ca("v-card-title"), Of = $({
  appendAvatar: String,
  appendIcon: we,
  prependAvatar: String,
  prependIcon: we,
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
}, "VCardItem"), Lf = Q()({
  name: "VCardItem",
  props: Of(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return C("div", {
        class: j(["v-card-item", e.class]),
        style: te(e.style)
      }, [i && C("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? E(De, {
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
      }, n.prepend) : C(be, null, [e.prependAvatar && E(an, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && E(Se, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), C("div", {
        class: "v-card-item__content"
      }, [o && E(Vf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ye(e.title)];
        }
      }), s && E(Bf, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ye(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && C("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? E(De, {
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
      }, n.append) : C(be, null, [e.appendIcon && E(Se, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && E(an, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), Nf = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VCardText"), cs = Q()({
  name: "VCardText",
  props: Nf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => E(e.tag, {
      class: j(["v-card-text", e.class]),
      style: te([{
        "--v-card-text-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Rf = $({
  appendAvatar: String,
  appendIcon: we,
  disabled: Boolean,
  flat: Boolean,
  hover: Boolean,
  image: String,
  link: {
    type: Boolean,
    default: void 0
  },
  prependAvatar: String,
  prependIcon: we,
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
  ...xa(),
  ...nr(),
  ...lt(),
  ...Aa(),
  ...Me(),
  ...Ne(),
  ...qt({
    variant: "elevated"
  })
}, "VCard"), Df = Q()({
  name: "VCard",
  directives: {
    vRipple: nt
  },
  props: Rf(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = ze(e), {
      borderClasses: r
    } = Wt(e), {
      colorClasses: l,
      colorStyles: o,
      variantClasses: s
    } = Dn(e), {
      densityClasses: u
    } = Dt(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Rt(e), {
      loaderClasses: f
    } = tr(e), {
      locationStyles: v
    } = Ea(e), {
      positionClasses: g
    } = ar(e), {
      roundedClasses: m
    } = ot(e), y = Pa(e, n);
    return ne(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, w = !!(a.title || e.title != null), x = !!(a.subtitle || e.subtitle != null), k = w || x, P = !!(a.append || e.appendAvatar || e.appendIcon), I = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), G = k || I || P, F = !!(a.text || e.text != null);
      return Ge(E(p, J({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": b
        }, i.value, r.value, l.value, u.value, d.value, f.value, g.value, m.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: b && y.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, y.linkProps), {
        default: () => {
          var S;
          return [N && C("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? E(De, {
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
          }), G && E(Lf, {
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
          }), F && E(cs, {
            key: "text"
          }, {
            default: () => {
              var A;
              return [((A = a.text) == null ? void 0 : A.call(a)) ?? e.text];
            }
          }), (S = a.default) == null ? void 0 : S.call(a), a.actions && E(If, null, {
            default: a.actions
          }), Rn(b, "v-card")];
        }
      }), [[nt, b && e.ripple]]);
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
    const a = ie(!1), i = q(), r = ie(parseFloat(e.width)), l = ie(parseFloat(e.height)), o = q({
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
          s: Fe(h, 0, r.value) / r.value,
          v: 1 - Fe(b, 0, l.value) / l.value,
          a: ((w = e.color) == null ? void 0 : w.a) ?? 1
        });
      }
    }), u = _(() => {
      const {
        x: y,
        y: h
      } = s.value, b = parseInt(e.dotSize, 10) / 2;
      return {
        width: ee(e.dotSize),
        height: ee(e.dotSize),
        transform: `translate(${ee(y - b)}, ${ee(h - b)})`
      };
    }), {
      resizeRef: c
    } = hn((y) => {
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
        x: Fe(y - p, 0, x),
        y: Fe(h - w, 0, k)
      };
    }
    function f(y) {
      y.type === "mousedown" && y.preventDefault(), !e.disabled && (v(y), window.addEventListener("mousemove", v), window.addEventListener("mouseup", g), window.addEventListener("touchmove", v), window.addEventListener("touchend", g));
    }
    function v(y) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const h = _u(y);
      d(h.clientX, h.clientY, i.value.getBoundingClientRect());
    }
    function g() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", g), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", g);
    }
    function m() {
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
    }, m, {
      immediate: !0
    }), le(() => [r.value, l.value], (y, h) => {
      m(), o.value = {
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
    }), St(() => m()), ne(() => C("div", {
      ref: c,
      class: j(["v-color-picker-canvas", e.class]),
      style: te(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [C("canvas", {
      ref: i,
      width: r.value,
      height: l.value
    }, null), e.color && C("div", {
      class: j(["v-color-picker-canvas__dot", {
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
    return Zt(t, ["r", "g", "b"]) ? n = bt(e) : Zt(t, ["h", "s", "l"]) ? n = ui(e) : Zt(t, ["h", "s", "v"]) && (n = e), Hf(n, !Zt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const fn = {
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
  from: On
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
}, Jt = {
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
    validator: (e) => Object.keys(Jt).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(Jt),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(Jt).includes(t))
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
      ...Jt[r],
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
            v && n("update:color", r.from(c(l ?? r.to(fn), v.value)));
          }
        };
      });
    });
    return ne(() => {
      var r;
      return C("div", {
        class: j(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(r = i.value) == null ? void 0 : r.map((l) => E(zf, l, null)), a.value.length > 1 && E(ht, {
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
  ...lt(),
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
    const o = Fe(l, t.value, n.value), s = t.value % a.value;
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
  } = rt(), s = R(() => t.reverse), u = _(() => t.direction === "vertical"), c = _(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: g,
    roundValue: m
  } = n, y = _(() => parseInt(t.thumbSize, 10)), h = _(() => parseInt(t.tickSize, 10)), b = _(() => parseInt(t.trackSize, 10)), p = _(() => (f.value - d.value) / v.value), w = R(() => t.disabled), x = _(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = _(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), P = _(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), I = ie(!1), N = ie(0), G = q(), F = q();
  function S(z) {
    var Gn;
    const U = (Gn = G.value) == null ? void 0 : Gn.$el;
    if (!U) return;
    const se = t.direction === "vertical", fe = se ? "top" : "left", Ie = se ? "height" : "width", ke = se ? "clientY" : "clientX", {
      [fe]: ve,
      [Ie]: Yt
    } = U.getBoundingClientRect(), Un = Yf(z, ke);
    let pn = Fe((Un - ve - N.value) / Yt) || 0;
    return (se ? c.value : c.value !== o.value) && (pn = 1 - pn), m(d.value + pn * (f.value - d.value));
  }
  const A = (z) => {
    const U = S(z);
    U != null && r({
      value: U
    }), I.value = !1, N.value = 0;
  }, T = (z) => {
    const U = S(z);
    F.value = l(z), F.value && (I.value = !0, F.value.contains(z.target) ? N.value = Xf(z, F.value, t.direction) : (N.value = 0, U != null && i({
      value: U
    })), U != null && a({
      value: U
    }), Ue(() => {
      var se;
      return (se = F.value) == null ? void 0 : se.focus();
    }));
  }, V = {
    passive: !0,
    capture: !0
  };
  function M(z) {
    const U = S(z);
    U != null && i({
      value: U
    });
  }
  function K(z) {
    z.stopPropagation(), z.preventDefault(), A(z), window.removeEventListener("mousemove", M, V), window.removeEventListener("mouseup", K);
  }
  function re(z) {
    var U;
    A(z), window.removeEventListener("touchmove", M, V), (U = z.target) == null || U.removeEventListener("touchend", re);
  }
  function de(z) {
    var U;
    T(z), window.addEventListener("touchmove", M, V), (U = z.target) == null || U.addEventListener("touchend", re, {
      passive: !1
    });
  }
  function B(z) {
    z.button === 0 && (z.preventDefault(), T(z), window.addEventListener("mousemove", M, V), window.addEventListener("mouseup", K, {
      passive: !1
    }));
  }
  const O = (z) => {
    const U = (z - d.value) / (f.value - d.value) * 100;
    return Fe(isNaN(U) ? 0 : U, 0, 100);
  }, L = R(() => t.showTicks), H = _(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((z) => ({
    value: z,
    position: O(z),
    label: z.toString()
  })) : Object.keys(t.ticks).map((z) => ({
    value: parseFloat(z),
    position: O(parseFloat(z)),
    label: t.ticks[z]
  })) : p.value !== 1 / 0 ? zi(p.value + 1).map((z) => {
    const U = d.value + z * v.value;
    return {
      value: U,
      position: O(U)
    };
  }) : [] : []), Y = _(() => H.value.some((z) => {
    let {
      label: U
    } = z;
    return !!U;
  })), W = {
    activeThumbRef: F,
    color: R(() => t.color),
    decimals: g,
    disabled: w,
    direction: R(() => t.direction),
    elevation: R(() => t.elevation),
    hasLabels: Y,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: I,
    numTicks: p,
    onSliderMousedown: B,
    onSliderTouchstart: de,
    parsedTicks: H,
    parseMouseMove: S,
    position: O,
    readonly: R(() => t.readonly),
    rounded: R(() => t.rounded),
    roundValue: m,
    showTicks: L,
    startOffset: N,
    step: v,
    thumbSize: y,
    thumbColor: x,
    thumbLabel: R(() => t.thumbLabel),
    ticks: R(() => t.ticks),
    tickSize: h,
    trackColor: k,
    trackContainerRef: G,
    trackFillColor: P,
    trackSize: b,
    vertical: u
  };
  return et(hr, W), W;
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
}, "VSliderThumb"), ev = Q()({
  name: "VSliderThumb",
  directives: {
    vRipple: nt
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
    const i = Pe(hr), {
      isRtl: r,
      rtlClasses: l
    } = rt();
    if (!i) throw new Error("[Vuetify] v-slider-thumb must be used inside v-slider or v-range-slider");
    const {
      min: o,
      max: s,
      thumbColor: u,
      step: c,
      disabled: d,
      thumbSize: f,
      thumbLabel: v,
      direction: g,
      isReversed: m,
      vertical: y,
      readonly: h,
      elevation: b,
      mousePressed: p,
      decimals: w,
      indexFromEnd: x
    } = i, k = _(() => d.value ? void 0 : b.value), {
      elevationClasses: P
    } = Rt(k), {
      textColorClasses: I,
      textColorStyles: N
    } = pt(u), {
      pageup: G,
      pagedown: F,
      end: S,
      home: A,
      left: T,
      right: V,
      down: M,
      up: K
    } = pu, re = [G, F, S, A, T, V, M, K], de = _(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function B(L, H) {
      if (!re.includes(L.key)) return;
      L.preventDefault();
      const Y = c.value || 0.1, W = (s.value - o.value) / Y;
      if ([T, V, M, K].includes(L.key)) {
        const U = (y.value ? [r.value ? T : V, m.value ? M : K] : x.value !== r.value ? [T, K] : [V, K]).includes(L.key) ? 1 : -1, se = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        U === -1 && H === s.value && !se && !Number.isInteger(W) ? H = H - W % 1 * Y : H = H + U * Y * de.value[se];
      } else if (L.key === A)
        H = o.value;
      else if (L.key === S)
        H = s.value;
      else {
        const z = L.key === F ? 1 : -1;
        H = H - z * Y * (W > 100 ? W / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, H));
    }
    function O(L) {
      const H = B(L, e.modelValue);
      H != null && a("update:modelValue", H);
    }
    return ne(() => {
      const L = ee(x.value ? 100 - e.position : e.position, "%");
      return C("div", {
        class: j(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && p.value
        }, e.class, l.value]),
        style: te([{
          "--v-slider-thumb-position": L,
          "--v-slider-thumb-size": ee(f.value)
        }, e.style]),
        role: "slider",
        tabindex: d.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": o.value,
        "aria-valuemax": s.value,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!h.value,
        "aria-orientation": g.value,
        onKeydown: h.value ? void 0 : O
      }, [C("div", {
        class: j(["v-slider-thumb__surface", I.value, P.value]),
        style: {
          ...N.value
        }
      }, null), Ge(C("div", {
        class: j(["v-slider-thumb__ripple", I.value]),
        style: te(N.value)
      }, null), [[nt, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(lc, {
        origin: "bottom center"
      }, {
        default: () => {
          var H;
          return [Ge(C("div", {
            class: "v-slider-thumb__label-container"
          }, [C("div", {
            class: j(["v-slider-thumb__label", I.value])
          }, [C("div", null, [((H = n["thumb-label"]) == null ? void 0 : H.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? w.value : 1)])])]), [[rn, v.value && e.focused || v.value === "always"]])];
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
}, "VSliderTrack"), nv = Q()({
  name: "VSliderTrack",
  props: tv(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Pe(hr);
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
      max: g,
      indexFromEnd: m
    } = a, {
      roundedClasses: y
    } = ot(l), {
      backgroundColorClasses: h,
      backgroundColorStyles: b
    } = Je(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: w
    } = Je(u), x = _(() => `inset-${f.value ? "block" : "inline"}-${m.value ? "end" : "start"}`), k = _(() => f.value ? "height" : "width"), P = _(() => ({
      [x.value]: "0%",
      [k.value]: "100%"
    })), I = _(() => e.stop - e.start), N = _(() => ({
      [x.value]: ee(e.start, "%"),
      [k.value]: ee(I.value, "%")
    })), G = _(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((S, A) => {
      var V;
      const T = S.value !== v.value && S.value !== g.value ? ee(S.position, "%") : void 0;
      return C("div", {
        key: S.value,
        class: j(["v-slider-track__tick", {
          "v-slider-track__tick--filled": S.position >= e.start && S.position <= e.stop,
          "v-slider-track__tick--first": S.value === v.value,
          "v-slider-track__tick--last": S.value === g.value
        }]),
        style: {
          [x.value]: T
        }
      }, [(S.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((V = n["tick-label"]) == null ? void 0 : V.call(n, {
        tick: S,
        index: A
      })) ?? S.label])]);
    }) : []);
    return ne(() => C("div", {
      class: j(["v-slider-track", y.value, e.class]),
      style: te([{
        "--v-slider-track-size": ee(d.value),
        "--v-slider-tick-size": ee(s.value)
      }, e.style])
    }, [C("div", {
      class: j(["v-slider-track__background", p.value, {
        "v-slider-track__background--opacity": !!i.value || !c.value
      }]),
      style: {
        ...P.value,
        ...w.value
      }
    }, null), C("div", {
      class: j(["v-slider-track__fill", h.value]),
      style: {
        ...N.value,
        ...b.value
      }
    }, null), o.value && C("div", {
      class: j(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [G.value])])), {};
  }
}), av = $({
  ...rr(),
  ...Kf(),
  ...or(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), ul = Q()({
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
    } = rt(), l = Zf(e), o = xe(e, "modelValue", void 0, (k) => l.roundValue(k ?? l.min.value)), {
      min: s,
      max: u,
      mousePressed: c,
      roundValue: d,
      onSliderMousedown: f,
      onSliderTouchstart: v,
      trackContainerRef: g,
      position: m,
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
          value: P
        } = k;
        const I = d(P);
        o.value = I, a("end", I);
      },
      onSliderMove: (k) => {
        let {
          value: P
        } = k;
        return o.value = d(P);
      },
      getActiveThumb: () => {
        var k;
        return (k = i.value) == null ? void 0 : k.$el;
      }
    }), {
      isFocused: b,
      focus: p,
      blur: w
    } = lr(e), x = _(() => m(o.value));
    return ne(() => {
      const k = da.filterProps(e), P = !!(e.label || n.label || n.prepend);
      return E(da, J({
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
        prepend: P ? (I) => {
          var N, G;
          return C(be, null, [((N = n.label) == null ? void 0 : N.call(n, I)) ?? (e.label ? E(ir, {
            id: I.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (G = n.prepend) == null ? void 0 : G.call(n, I)]);
        } : void 0,
        default: (I) => {
          let {
            id: N,
            messagesId: G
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
            ref: g,
            start: 0,
            stop: x.value
          }, {
            "tick-label": n["tick-label"]
          }), E(ev, {
            ref: i,
            "aria-describedby": G.value,
            focused: b.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (F) => o.value = F,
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
        }), o = On(Bt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? fn,
          ...o
        });
      } catch {
      }
    }
    return ne(() => {
      var r, l;
      return C("div", {
        class: j(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [yr && C("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [E(ht, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: i
      }, null)]), C("div", {
        class: "v-color-picker-preview__dot"
      }, [C("div", {
        style: {
          background: io(e.color ?? fn)
        }
      }, null)]), C("div", {
        class: "v-color-picker-preview__sliders"
      }, [E(ul, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? fn,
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
          ...e.color ?? fn,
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
}, gv = {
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
}, mv = {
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
  green: gv,
  lightGreen: mv,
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
const Iv = Ct({
  name: "VColorPickerSwatches",
  props: Pv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ne(() => C("div", {
      class: j(["v-color-picker-swatches", e.class]),
      style: te([{
        maxHeight: ee(e.maxHeight)
      }, e.style])
    }, [C("div", null, [e.swatches.map((a) => C("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((i) => {
      const r = Bt(i), l = On(r), o = ao(r);
      return C("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [C("div", {
        style: {
          background: o
        }
      }, [e.color && ct(e.color, l) ? E(Se, {
        size: "x-small",
        icon: "$success",
        color: Xu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Tv = Ca("v-picker-title"), fs = $({
  color: String,
  ...zt(),
  ...ce(),
  ..._t(),
  ...Nt(),
  ...xa(),
  ...nr(),
  ...lt(),
  ...Me(),
  ...Ne()
}, "VSheet"), wi = Q()({
  name: "VSheet",
  props: fs(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = ze(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: r
    } = Je(() => e.color), {
      borderClasses: l
    } = Wt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Rt(e), {
      locationStyles: u
    } = Ea(e), {
      positionClasses: c
    } = ar(e), {
      roundedClasses: d
    } = ot(e);
    return ne(() => E(e.tag, {
      class: j(["v-sheet", a.value, i.value, l.value, s.value, c.value, d.value, e.class]),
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
}, "VPicker"), cl = Q()({
  name: "VPicker",
  props: vs(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = Je(() => e.color);
    return ne(() => {
      const r = wi.filterProps(e), l = !!(e.title || n.title);
      return E(wi, J(r, {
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
            class: j([a.value]),
            style: te([i.value])
          }, [l && E(Tv, {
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(De, {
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
}), Bv = Symbol.for("vuetify:date-options");
function Vv(e, t, n) {
  const a = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), i = [t];
  for (let r = 1; r < a; r++) {
    const l = e.addDays(t, r);
    i.push(l);
  }
  return n && i.push(e.endOfDay(n)), i;
}
function Ov(e, t) {
  const n = en(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return le(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Ta() {
  const e = Pe(Bv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Ln();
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
    validator: (e) => Object.keys(Jt).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(Jt),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(Jt).includes(t))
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
    const a = xe(e, "mode"), i = q(null), r = xe(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = On(Bt(c));
      } catch (f) {
        return $t(f), null;
      }
      return d;
    }, (c) => c ? $f(c, e.modelValue) : null), l = _(() => r.value ? {
      ...r.value,
      h: i.value ?? r.value.h
    } : null), {
      rtlClasses: o
    } = rt();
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
    return bn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), ln({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ne(() => {
      const c = cl.filterProps(e);
      return E(cl, J(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": io({
            ...l.value ?? fn,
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
        }, null)]), e.showSwatches && E(Iv, {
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
}), Rv = Ca("v-spacer", "div", "VSpacer"), Dv = $({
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
  const t = Ta(), n = xe(e, "modelValue", [], (v) => Qe(v).map((g) => t.date(g))), a = _(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = xe(e, "year", void 0, (v) => {
    const g = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), g));
  }, (v) => t.getYear(v)), r = xe(e, "month", void 0, (v) => {
    const g = v != null ? Number(v) : t.getMonth(a.value), m = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(m, g);
  }, (v) => t.getMonth(v)), l = _(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((g) => (g + v) % 7);
  }), o = _(() => {
    const v = t.getWeekArray(r.value, e.firstDayOfWeek), g = v.flat(), m = 6 * 7;
    if (e.weeksInMonth === "static" && g.length < m) {
      const y = g[g.length - 1];
      let h = [];
      for (let b = 1; b <= m - g.length; b++)
        h.push(t.addDays(y, b)), b % 7 === 0 && (v.push(h), h = []);
    }
    return v;
  });
  function s(v, g) {
    return v.filter((m) => l.value.includes(t.toJsDate(m).getDay())).map((m, y) => {
      const h = t.toISO(m), b = !t.isSameMonth(m, r.value), p = t.isSameDay(m, t.startOfMonth(r.value)), w = t.isSameDay(m, t.endOfMonth(r.value)), x = t.isSameDay(m, r.value);
      return {
        date: m,
        formatted: t.format(m, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(m),
        isEnd: w,
        isHidden: b && !e.showAdjacentMonths,
        isSame: x,
        isSelected: n.value.some((k) => t.isSameDay(m, k)),
        isStart: p,
        isToday: t.isSameDay(m, g),
        isWeekEnd: y % 7 === 6,
        isWeekStart: y % 7 === 0,
        isoDate: h,
        localized: t.format(m, "dayOfMonth"),
        month: t.getMonth(m),
        year: t.getYear(m)
      };
    });
  }
  const u = _(() => {
    const v = t.startOfWeek(a.value, e.firstDayOfWeek), g = [];
    for (let y = 0; y <= 6; y++)
      g.push(t.addDays(v, y));
    const m = t.date();
    return s(g, m);
  }), c = _(() => {
    const v = o.value.flat(), g = t.date();
    return s(v, g);
  }), d = _(() => o.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
  function f(v) {
    if (e.disabled) return !0;
    const g = t.date(v);
    return e.min && t.isAfter(t.date(e.min), g) || e.max && t.isAfter(g, t.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((m) => t.isSameDay(t.date(m), g)) : typeof e.allowedDates == "function" ? !e.allowedDates(g) : !e.weekdays.includes(t.toJsDate(g).getDay());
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
}, "VDatePickerMonth"), Hv = Q()({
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
    } = Mv(e), s = Ta(), u = ie(), c = ie(), d = ie(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && l.value.length > 0 && (u.value = l.value[0], l.value.length > 1 && (c.value = l.value[l.value.length - 1]));
    const v = _(() => {
      const h = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return l.value.length >= h;
    });
    le(r, (h, b) => {
      b && (d.value = s.isBefore(h[0].date, b[0].date));
    });
    function g(h) {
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
        l.value = Vv(s, u.value, c.value);
      }
    }
    function m(h) {
      const b = l.value.findIndex((p) => s.isSameDay(p, h));
      if (b === -1)
        l.value = [...l.value, h];
      else {
        const p = [...l.value];
        p.splice(b, 1), l.value = p;
      }
    }
    function y(h) {
      e.multiple === "range" ? g(h) : e.multiple ? m(h) : l.value = [h];
    }
    ne(() => C("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && C("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && C("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [ut(" ")]), o.value.map((h) => C("div", {
      class: j(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [h]))]), E(Vt, {
      name: f.value
    }, {
      default: () => {
        var h;
        return [C("div", {
          ref: i,
          key: (h = r.value[0].date) == null ? void 0 : h.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((b) => C("div", {
          class: j(["v-date-picker-month__day", "v-date-picker-month__weekday"])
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
            class: j(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": b.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": b.isHidden,
              "v-date-picker-month__day--selected": b.isSelected,
              "v-date-picker-month__day--week-end": b.isWeekEnd,
              "v-date-picker-month__day--week-start": b.isWeekStart
            }]),
            "data-v-date": b.isDisabled ? void 0 : b.isoDate
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((x = a.day) == null ? void 0 : x.call(a, w)) ?? E(ht, w.props, null))]);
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
}, "VDatePickerMonths"), Uv = Q()({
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
    const i = Ta(), r = xe(e, "modelValue"), l = _(() => {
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
    ft(() => {
      r.value = r.value ?? i.getMonth(i.date());
    });
    function o(s) {
      return Array.isArray(e.allowedMonths) && e.allowedMonths.length ? e.allowedMonths.includes(s) : typeof e.allowedMonths == "function" ? e.allowedMonths(s) : !0;
    }
    return ne(() => C("div", {
      class: "v-date-picker-months",
      style: {
        height: ee(e.height)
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
      })) ?? E(ht, J({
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
}, "VDatePickerYears"), jv = Q()({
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
    const i = Ta(), r = xe(e, "modelValue"), l = _(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), zi(d - c + 1, c).map((v) => {
        const g = i.format(f, "year");
        return f = i.setYear(f, i.getYear(f) + 1), {
          text: g,
          value: v,
          isDisabled: !s(v)
        };
      });
    });
    ft(() => {
      r.value = r.value ?? i.getYear(i.date());
    });
    const o = ra();
    St(async () => {
      var u;
      await Ue(), (u = o.el) == null || u.scrollIntoView({
        block: "center"
      });
    });
    function s(u) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(u) : typeof e.allowedYears == "function" ? e.allowedYears(u) : !0;
    }
    return ne(() => C("div", {
      class: "v-date-picker-years",
      style: {
        height: ee(e.height)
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
      })) ?? E(ht, J({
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
    class: j(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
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
  ...Ne()
}, "VSkeletonLoader"), Xv = Q()({
  name: "VSkeletonLoader",
  props: qv(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = Je(() => e.color), {
      dimensionStyles: r
    } = xt(e), {
      elevationClasses: l
    } = Rt(e), {
      themeClasses: o
    } = ze(e), {
      t: s
    } = Ln(), u = _(() => Ba(Qe(e.type).join(",")));
    return ne(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return C("div", J({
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
}, "VTooltip"), Kv = Q()({
  name: "VTooltip",
  props: Yv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), {
      scopeId: i
    } = fr(), r = Gt(), l = R(() => e.id || `v-tooltip-${r}`), o = q(), s = _(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = _(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = _(() => J({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ne(() => {
      const f = va.filterProps(e);
      return E(va, J({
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
          for (var v = arguments.length, g = new Array(v), m = 0; m < v; m++)
            g[m] = arguments[m];
          return ((y = n.default) == null ? void 0 : y.call(n, ...g)) ?? e.text;
        }
      });
    }), Ia({}, o);
  }
}), Zv = { class: "d-flex" }, Qv = { class: "gs-alert-bar__content" }, Jv = { class: "gs-alert-bar__icon" }, eh = { class: "d-flex flex-column" }, th = ["innerHTML"], nh = ["innerHTML"], ah = /* @__PURE__ */ Ae({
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
    return (a, i) => (X(), ue("div", {
      class: j(n.value),
      role: "alert"
    }, [
      C("div", Zv, [
        C("div", Qv, [
          C("div", Jv, [
            E(Ce(Se), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", eh, [
            e.title ? (X(), ue("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, th)) : Re("", !0),
            C("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, nh)
          ])
        ])
      ])
    ], 2));
  }
}), $e = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, i] of t)
    n[a] = i;
  return n;
}, ih = /* @__PURE__ */ $e(ah, [["__scopeId", "data-v-5fb92636"]]), rh = {
  key: 1,
  class: "text"
}, lh = /* @__PURE__ */ Ae({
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
    return (l, o) => Ge((X(), Te(wa(n.value), {
      class: j(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: me(() => [
        t.icon && !t.loading ? (X(), Te(Ce(Se), {
          key: 0,
          class: "icon"
        }, {
          default: me(() => [
            ut(ye(t.icon), 1)
          ]),
          _: 1
        })) : Re("", !0),
        l.$slots.default ? (X(), ue("span", rh, [
          Ze(l.$slots, "default", {}, void 0, !0)
        ])) : Re("", !0),
        t.loading ? (X(), Te(Ce(xo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Re("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [nt, a.value]
    ]);
  }
}), oh = /* @__PURE__ */ $e(lh, [["__scopeId", "data-v-c9c252f8"]]);
var sh = Object.defineProperty, uh = Object.defineProperties, ch = Object.getOwnPropertyDescriptors, ha = Object.getOwnPropertySymbols, hs = Object.prototype.hasOwnProperty, gs = Object.prototype.propertyIsEnumerable, vl = (e, t, n) => t in e ? sh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    hs.call(t, n) && vl(e, n, t[n]);
  if (ha)
    for (var n of ha(t))
      gs.call(t, n) && vl(e, n, t[n]);
  return e;
}, dh = (e, t) => uh(e, ch(t)), ms = (e, t) => {
  var n = {};
  for (var a in e)
    hs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ha)
    for (var a of ha(e))
      t.indexOf(a) < 0 && gs.call(e, a) && (n[a] = e[a]);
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
function Va(e) {
  return !!(e && typeof e.then == "function");
}
function Zn(e, t) {
  return Va(e) ? Promise.resolve(e).then(t) : t(e);
}
function Ya(e, t, n) {
  function a(i) {
    const r = t(i);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const i = n();
    return Va(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function gl(e) {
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
function st(e) {
  return ys(e) || [];
}
function hh(e, t) {
  return vh(t) ? st(t == null ? void 0 : t[e]) : st(t);
}
function Si(e) {
  return Array.from(new Set(e));
}
function bs(e) {
  return e && e.replace(/\/+$/, "");
}
function gh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const mh = (e, t) => fetch(e, t);
function yh(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const ps = (e = mh) => (t, n) => {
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
        subscribeNs: (d) => (st(d).forEach((f) => u.namespaces.add(f)), d === void 0 && u.namespaces.add(n()), c)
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
class ml extends Error {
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
}, It = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Sh(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(m, y, h) {
    const b = It(m);
    s.set(b, {
      data: ws(y),
      version: h
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function y(p) {
      const w = new ml(m, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const h = t(m);
    if (Va(h)) {
      const p = await h.catch(y);
      if (p !== void 0)
        return p;
    }
    const b = u[It(m)];
    if (typeof b == "function")
      try {
        return await b();
      } catch (p) {
        y(p);
      }
    else
      return b;
  }
  async function v(m, y) {
    let h;
    if (y)
      try {
        h = await n(m);
      } catch (b) {
        const p = new ml(m, b, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(m)), h;
  }
  const g = Object.freeze({
    addStaticData(m) {
      m && (u = Object.assign(Object.assign({}, u), m), Object.entries(m).forEach(([y, h]) => {
        if (typeof h != "function") {
          const b = Cn(y), p = s.get(y);
          (!p || p.version === 0) && d(b, h, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(m, y) {
      d(m, y, c);
    },
    exists(m, y = !1) {
      const h = s.get(It(m));
      return h && y ? h.version === c : !!h;
    },
    getRecord(m) {
      var y;
      return (y = s.get(It(a(m)))) === null || y === void 0 ? void 0 : y.data;
    },
    getTranslation(m, y) {
      var h;
      return (h = s.get(It(m))) === null || h === void 0 ? void 0 : h.data.get(y);
    },
    getTranslationNs(m, y, h) {
      var b;
      for (const p of m)
        for (const w of y) {
          const x = (b = s.get(It({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (x != null)
            return [p];
        }
      return Si(m);
    },
    getTranslationFallback(m, y, h) {
      var b;
      for (const p of m)
        for (const w of y) {
          const x = (b = s.get(It({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (x != null)
            return x;
        }
    },
    changeTranslation(m, y, h) {
      var b;
      const p = (b = s.get(It(m))) === null || b === void 0 ? void 0 : b.data;
      p == null || p.set(y, h), e.onCacheChange.emit(Object.assign(Object.assign({}, m), { key: y }));
    },
    isFetching(m) {
      if (i())
        return !0;
      if (m === void 0)
        return o.size > 0;
      const y = st(m);
      return !!Array.from(o.keys()).find((h) => y.includes(Cn(h).namespace));
    },
    isLoading(m, y) {
      const h = st(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = Cn(b);
        return (!h.length || h.includes(p.namespace)) && !g.exists({
          namespace: p.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, y) {
      const h = m.map((p) => {
        const w = a(p), x = It(w), k = o.get(x);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: w,
            cacheKey: x
          };
        const P = v(w, y) || Promise.resolve(void 0);
        return o.set(x, P), {
          new: !0,
          promise: P,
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
          k ? g.addRecord(p.keyObject, k) : g.getRecord(p.keyObject) || g.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => g.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, Cn(y)), { data: h.data }));
    }
  });
  return g;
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
  }, c = async ({ keysAndDefaults: S, target: A }) => {
    var T;
    const V = S.map(({ key: M, ns: K, defaultValue: re }) => ({
      key: M,
      defaultValue: re,
      fallbackNamespaces: a(K),
      namespace: i({ key: M, ns: K })[0],
      translation: r({
        key: M,
        ns: K
      })
    }));
    (T = u.ui) === null || T === void 0 || T.handleElementClick(V, A);
  }, d = (S, A) => {
    var T;
    return ((T = u.observer) === null || T === void 0 ? void 0 : T.findPositions(S, A)) || [];
  };
  function f(S) {
    const A = r({
      key: S.key,
      ns: S.ns
    });
    return F.formatTranslation(Object.assign(Object.assign({}, S), { translation: A, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function g(S) {
    u.observer = S == null ? void 0 : S();
  }
  function m() {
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
  function P() {
    if (!u.languageDetector)
      return;
    const S = n();
    return Ya(o.onError, (A) => new wh("Tolgee: Failed to detect language", A), () => {
      var A;
      return (A = u.languageDetector) === null || A === void 0 ? void 0 : A.getLanguage(Object.assign({ availableLanguages: S }, v()));
    });
  }
  function I(S) {
    S && u.backends.push(S);
  }
  function N(S) {
    u.devBackend = S;
  }
  function G(S, A) {
    const T = Object.freeze({
      setFinalFormatter: h,
      addFormatter: y,
      setObserver: g,
      hasObserver: m,
      setUi: b,
      hasUi: p,
      setDevBackend: N,
      addBackend: I,
      setLanguageDetector: x,
      setLanguageStorage: w
    });
    A(S, T);
  }
  const F = Object.freeze({
    addPlugin: G,
    findPositions: d,
    run() {
      var S, A;
      const { apiKey: T, apiUrl: V, projectId: M, observerOptions: K, tagNewKeys: re, filterTag: de } = t();
      u.ui = (S = s.ui) === null || S === void 0 ? void 0 : S.call(s, {
        apiKey: T,
        apiUrl: V,
        projectId: M,
        highlight: F.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (B) => o.onPermanentChange.emit(B),
        tagNewKeys: re,
        filterTag: de
      }), (A = u.observer) === null || A === void 0 || A.run({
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
      const S = n(), A = k();
      return Zn(A, (T) => (!S || S.includes(T)) && T ? T : P());
    },
    setStoredLanguage(S) {
      return Ya(o.onError, (A) => new yl("Tolgee: Failed to store language", A), () => {
        var A;
        return (A = u.languageStorage) === null || A === void 0 ? void 0 : A.setLanguage(S, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: S, namespace: A }) => {
      for (const T of u.backends) {
        const V = await T.getRecord(Object.assign({
          language: S,
          namespace: A
        }, v()));
        if (V !== void 0)
          return V;
      }
    },
    getBackendDevRecord: async ({ language: S, namespace: A }) => {
      var T;
      const { apiKey: V, apiUrl: M, projectId: K, filterTag: re } = t();
      return (T = u.devBackend) === null || T === void 0 ? void 0 : T.getRecord(Object.assign({
        apiKey: V,
        apiUrl: M,
        projectId: K,
        language: S,
        namespace: A,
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
    highlight: (S, A) => {
      var T, V;
      return ((V = (T = u.observer) === null || T === void 0 ? void 0 : T.highlight) === null || V === void 0 ? void 0 : V.call(T, S, A)) || { unhighlight() {
      } };
    },
    unwrap(S) {
      var A;
      return u.observer ? (A = u.observer) === null || A === void 0 ? void 0 : A.unwrap(S) : { text: S, keys: [] };
    },
    wrap(S) {
      var A;
      return u.observer ? (A = u.observer) === null || A === void 0 ? void 0 : A.wrap(S) : S.translation;
    },
    hasDevBackend() {
      return !!F.getDevBackend();
    },
    formatTranslation(S) {
      var A, { formatEnabled: T } = S, V = Ss(S, ["formatEnabled"]);
      const { key: M, translation: K, defaultValue: re, noWrap: de, params: B, ns: O, orEmpty: L } = V, H = K ?? re;
      let Y = "";
      K == null && (Y = t().onTranslationMissing(V));
      let W = H ?? (L ? "" : Y);
      const z = e(), U = T || !(!((A = u.observer) === null || A === void 0) && A.outputNotFormattable), se = (fe) => u.observer && !de ? u.observer.wrap({
        key: M,
        translation: fe,
        defaultValue: re,
        params: B,
        ns: O
      }) : fe;
      W = se(W);
      try {
        if (H && z && U)
          for (const fe of u.formatters)
            W = fe.format({
              translation: W,
              language: z,
              params: B
            });
        u.finalFormatter && H && z && U && (W = u.finalFormatter.format({
          translation: W,
          language: z,
          params: B
        }));
      } catch (fe) {
        console.error(fe);
        const Ie = gh(fe) || ki, ke = t().onFormatError, ve = typeof ke;
        ve === "string" ? W = ke : ve === "function" ? W = ke(Ie, V) : W = ki, W = se(W);
      }
      return W;
    }
  });
  return F;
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
      st(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 ? a.activeNamespaces.set(s, u + 1) : a.activeNamespaces.set(s, 1);
      });
    },
    removeActiveNs(l) {
      st(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 && u > 1 ? a.activeNamespaces.set(s, u - 1) : a.activeNamespaces.delete(s);
      });
    },
    getRequiredNamespaces() {
      return Si([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...st(a.initialOptions.fallbackNs),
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
      return st(a.initialOptions.fallbackNs);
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
const ga = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Ah(a)), n)), n;
};
function Ih({ options: e }) {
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
    return [...st(u(k)), ...s()];
  }
  function d(k) {
    return [
      ...st(k ?? u()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(k, P, I) {
    const N = i.withDefaultNs(k), G = l.getTranslation(N, P);
    return l.changeTranslation(N, P, I), {
      revert() {
        l.changeTranslation(N, P, G);
      }
    };
  }
  function v(k) {
    i.init(k), l.addStaticData(i.getInitialOptions().staticData);
  }
  function g(k, P) {
    const I = i.getFallbackLangs(k), N = d(P), G = [];
    return I.forEach((F) => {
      N.forEach((S) => {
        l.exists({ language: F, namespace: S }, !0) || G.push({ language: F, namespace: S });
      });
    }), G;
  }
  function m(k, P) {
    const I = g(k, P);
    if (I.length)
      return Zn(x.loadRecords(I), () => {
      });
  }
  function y({ key: k, ns: P }) {
    const I = i.getFallbackLangs(), N = c(P ?? void 0);
    return l.getTranslationNs(N, I, k);
  }
  function h({ key: k, ns: P, language: I }) {
    const N = c(P ?? void 0), G = i.getFallbackLangs(I);
    return l.getTranslationFallback(N, G, k);
  }
  function b() {
    const k = Zn(p(), () => m());
    if (Va(k))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(k).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const P = r.getInitialLanguage();
    return Zn(P, (I) => {
      const N = I || i.getInitialOptions().defaultLanguage;
      N && i.setLanguage(N);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(gl("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(gl(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
    init: v,
    getTranslation: h,
    changeTranslation: f,
    getTranslationNs: y,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: g,
    async changeLanguage(k) {
      i.getPendingLanguage() === k && i.getLanguage() === k || (i.setPendingLanguage(k), i.isRunning() && await m(k), k === i.getPendingLanguage() && (i.setLanguage(k), await r.setStoredLanguage(k)));
    },
    async addActiveNs(k, P) {
      P || i.addActiveNs(k), i.isRunning() && await m(void 0, k);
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
      const P = i.getLanguage();
      if (!P)
        return !1;
      const I = i.getFallbackLangs(P), N = d(k), G = [];
      return I.forEach((F) => {
        N.forEach((S) => {
          l.exists({ language: F, namespace: S }) || G.push({ language: F, namespace: S });
        });
      }), G.length === 0;
    },
    t: (...k) => {
      const P = ga(...k), I = h(P);
      return r.formatTranslation(Object.assign(Object.assign({}, P), { translation: I }));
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
function Th(e) {
  const t = Ih({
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
const Bh = () => {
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
      const a = Th(Ci(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, ks = 0, _i = 1, Vh = 2;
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
const Mt = 0, xi = 1, Qn = 2, Ka = 3, Za = 4, Lh = /* @__PURE__ */ new Set([
  Qn,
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
        Nh.has(i) ? (n = n.slice(0, -1) + i, t = Qn) : (n += i, t = Mt);
        break;
      case Qn:
        i === Ei ? t = Mt : (n += i, t = Qn);
        break;
      case Ka:
        i === "}" ? (d(), t = Mt) : wl(i) ? a !== "" && (d(), t = Za) : (c(), t = Ka);
        break;
      case Za:
        i == "}" ? t = Mt : wl(i) ? t = Za : s(_i);
    }
  return Lh.has(t) || s(Vh), u(), [r, l];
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
      var P = b < h.length;
      if (!P || k >= p - 1) {
        var I = w.subarray(0, k), N = I;
        if (x.push(String.fromCharCode.apply(null, N)), !P)
          return x.join("");
        h = h.subarray(b), b = 0, k = 0;
      }
      var G = h[b++];
      if ((G & 128) === 0)
        w[k++] = G;
      else if ((G & 224) === 192) {
        var F = h[b++] & 63;
        w[k++] = (G & 31) << 6 | F;
      } else if ((G & 240) === 224) {
        var F = h[b++] & 63, S = h[b++] & 63;
        w[k++] = (G & 31) << 12 | F << 6 | S;
      } else if ((G & 248) === 240) {
        var F = h[b++] & 63, S = h[b++] & 63, A = h[b++] & 63, T = (G & 7) << 18 | F << 12 | S << 6 | A;
        T > 65535 && (T -= 65536, w[k++] = T >>> 10 & 1023 | 55296, T = 56320 | T & 1023), w[k++] = T;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, w = 0, x = Math.max(32, p + (p >>> 1) + 7), k = new Uint8Array(x >>> 3 << 3); b < p; ) {
      var P = h.charCodeAt(b++);
      if (P >= 55296 && P <= 56319) {
        if (b < p) {
          var I = h.charCodeAt(b);
          (I & 64512) === 56320 && (++b, P = ((P & 1023) << 10) + (I & 1023) + 65536);
        }
        if (P >= 55296 && P <= 56319)
          continue;
      }
      if (w + 4 > k.length) {
        x += 8, x *= 1 + b / h.length * 2, x = x >>> 3 << 3;
        var N = new Uint8Array(x);
        N.set(k), k = N;
      }
      if ((P & 4294967168) === 0) {
        k[w++] = P;
        continue;
      } else if ((P & 4294965248) === 0)
        k[w++] = P >>> 6 & 31 | 192;
      else if ((P & 4294901760) === 0)
        k[w++] = P >>> 12 & 15 | 224, k[w++] = P >>> 6 & 63 | 128;
      else if ((P & 4292870144) === 0)
        k[w++] = P >>> 18 & 7 | 240, k[w++] = P >>> 12 & 63 | 128, k[w++] = P >>> 6 & 63 | 128;
      else
        continue;
      k[w++] = P & 63 | 128;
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
  var g = "construct 'TextDecoder'", m = "".concat(r, " ").concat(g, ": the ");
  function y(h, b) {
    l(b && b.fatal, g, "fatal"), h = h || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(h) : p = f.indexOf(h.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(h, "') is invalid."));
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
    const d = setTimeout(g, i);
    function f(m) {
      clearTimeout(d), v(), s(m);
    }
    function v() {
      c.unsubscribe();
    }
    function g() {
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
const eg = (e, t, n, a) => {
  var i = a, { signal: r } = i, l = ms(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, cn({ signal: o.signal }, l));
    let d = !1;
    function f(m) {
      !d && s(m), d = !0;
    }
    function v(m) {
      !d && u(m), d = !0;
    }
    function g() {
      const m = new Error(`TIMEOUT: ${t}`);
      o.abort(m), v(m);
    }
    if (r && r.addEventListener("abort", g), n !== void 0) {
      const m = setTimeout(g, n);
      c.finally(() => clearTimeout(m));
    }
    c.catch(v).then(f);
  });
};
function Cl(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const tg = ({ namespace: e, language: t, prefix: n }) => e ? `${Cl(n)}/${e}/${t}.json` : `${Cl(n)}/${t}.json`;
function ng(e) {
  return e.json();
}
const _l = {
  prefix: "/i18n",
  getPath: tg,
  getData: ng,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ag(e) {
  const t = dh(cn(cn({}, _l), e), {
    headers: cn(cn({}, _l.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: a,
    getData: i,
    headers: r,
    timeout: l,
    fallbackOnFail: o
  } = t, s = ms(t, [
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
        const v = await eg(d, f, l, cn({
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
const ig = (e) => (t, n) => (n.addBackend(ag(e)), t);
function rg() {
  return Bh().use(xs());
}
const lg = () => (e) => e;
Ae({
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
    const t = Pe("tolgeeContext");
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
    return bn(() => {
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
  const t = ys(e), n = Pe("tolgeeContext"), a = _(() => n.value.tolgee);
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
Ae({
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
const Oa = (e) => {
  const { t, isLoading: n } = Es(e);
  return { t: _(() => (...i) => {
    const r = ga(...i);
    return t.value(r);
  }), isLoading: n };
}, og = {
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
        const s = ga(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ga(...o);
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
}, sg = ["disabled", "aria-label"], ug = {
  key: 0,
  class: "gs-copy-button__label"
}, cg = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, dg = 2e3, fg = /* @__PURE__ */ Ae({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Oa(), r = q("idle");
    let l, o = !1;
    const s = _(() => n.disabled || n.text === ""), u = _(() => !n.label), c = _(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = _(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[r.value]
    );
    function f(g) {
      r.value = g, clearTimeout(l), l = setTimeout(() => r.value = "idle", dg);
    }
    async function v() {
      var g;
      if (!s.value) {
        try {
          if (!((g = navigator.clipboard) != null && g.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (m) {
          if (o) return;
          f("failed"), a("error", m);
          return;
        }
        o || (f("copied"), a("copied"));
      }
    }
    return it(() => {
      o = !0, clearTimeout(l);
    }), (g, m) => (X(), ue("button", {
      type: "button",
      class: j([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${r.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: s.value,
      "aria-label": u.value ? Ce(i)("copy") : void 0,
      onClick: v
    }, [
      E(Ce(Se), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: me(() => [
          ut(ye(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? Re("", !0) : (X(), ue("span", ug, [
        (X(!0), ue(be, null, mt(c.value, (y, h) => (X(), ue("span", {
          key: h,
          class: j([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === r.value }
          ])
        }, ye(y), 3))), 128))
      ])),
      C("span", cg, ye(r.value === "idle" ? "" : c.value[r.value]), 1)
    ], 10, sg));
  }
}), Ps = /* @__PURE__ */ $e(fg, [["__scopeId", "data-v-cca9e044"]]), vg = { class: "gs-code-block__header" }, hg = {
  key: 0,
  class: "gs-code-block__title"
}, gg = { class: "gs-code-block__pre" }, mg = /* @__PURE__ */ Ae({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Oa();
    return (a, i) => (X(), ue("div", {
      class: j(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      C("div", vg, [
        t.title ? (X(), ue("span", hg, ye(t.title), 1)) : Re("", !0),
        E(Ps, {
          class: "gs-code-block__copy",
          text: t.code,
          label: Ce(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      C("pre", gg, [
        C("code", null, ye(t.code), 1)
      ])
    ], 2));
  }
}), yg = /* @__PURE__ */ $e(mg, [["__scopeId", "data-v-0e5a9a88"]]), bg = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], pg = {
  key: 0,
  class: "gs-color-picker-label"
}, wg = /* @__PURE__ */ Ae({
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
    const n = e, a = t, { t: i } = Oa(), r = _(() => n.placeholder ?? i.value("select_a_color")), l = _(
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
    return (f, v) => (X(), Te(Ce(Hn), {
      modelValue: u.value,
      "onUpdate:modelValue": v[3] || (v[3] = (g) => u.value = g),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: me(({ props: g }) => [
        C("div", J({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, g, {
          onClick: v[1] || (v[1] = on(() => {
          }, ["stop"])),
          onKeydown: [
            Sn(on(c, ["prevent"]), ["enter"]),
            Sn(on(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (X(), ue("label", pg, ye(e.label), 1)) : Re("", !0),
          E(Ce(Tn), {
            "aria-label": e.label || r.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (m) => a("update:modelValue", m))
          }, Sa({
            prepend: me(() => [
              C("div", {
                style: te({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: me(() => [
                E(Ce(Se), {
                  "aria-label": Ce(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: on(d, ["stop"]),
                  onKeydown: [
                    Sn(on(d, ["prevent", "stop"]), ["enter"]),
                    Sn(on(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, bg)
      ]),
      default: me(() => [
        E(Ce(Df), null, {
          default: me(() => [
            E(Ce(cs), { class: "pa-0" }, {
              default: me(() => [
                E(Ce(Nv), {
                  "aria-label": s.value,
                  "model-value": e.modelValue,
                  modes: l.value,
                  "onUpdate:modelValue": v[2] || (v[2] = (g) => a("update:modelValue", g))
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
}), Sg = /* @__PURE__ */ $e(wg, [["__scopeId", "data-v-3fb49d05"]]), kg = { class: "gs-calendar__header" }, Cg = { class: "gs-calendar__body" }, _g = 10, xg = 5, Eg = /* @__PURE__ */ Ae({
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
    function i(S, A) {
      if (!S) return;
      const T = typeof S == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(S) : null, V = T ? new Date(+T[1], +T[2] - 1, +T[3]) : new Date(S);
      if (!Number.isNaN(V.getTime()))
        return A === "start" ? new Date(V.getFullYear(), V.getMonth(), V.getDate()) : new Date(V.getFullYear(), V.getMonth(), V.getDate(), 23, 59, 59, 999);
    }
    const r = _(() => i(n.min, "start")), l = _(() => i(n.max, "end")), o = _(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = _(() => {
      const [S] = o.value, A = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const T = [];
      for (const V = new Date(S); V <= A; V.setDate(V.getDate() + 1))
        T.push(new Date(V.getFullYear(), V.getMonth(), V.getDate()));
      return T;
    });
    function u() {
      const S = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && S < r.value ? r.value : l.value && S > l.value ? l.value : S;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = _(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), g = (/* @__PURE__ */ new Date()).getFullYear(), m = _(() => r.value ?? new Date(g - _g, 0, 1)), y = _(() => l.value ?? new Date(g + xg, 11, 31)), h = _(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), b = _(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function p(S, A) {
      if (!n.allowedDates) return !0;
      for (const T = new Date(S); T <= A; T.setDate(T.getDate() + 1))
        if (n.allowedDates(new Date(T))) return !0;
      return !1;
    }
    const w = (S) => p(new Date(d.value, S, 1), new Date(d.value, S + 1, 0)), x = (S) => p(new Date(S, 0, 1), new Date(S, 11, 31));
    function k(S) {
      f.value = f.value === S ? "days" : S;
    }
    function P(S) {
      const A = new Date(d.value, c.value + S, 1);
      c.value = A.getMonth(), d.value = A.getFullYear();
    }
    function I(S) {
      c.value = S, f.value = "days";
    }
    function N(S) {
      d.value = S, f.value = "days";
    }
    function G(S) {
      S.stopPropagation();
    }
    function F(S) {
      const A = [].concat(S).map((V) => new Date(V));
      if (!n.range) {
        A[0] && a("update:modelValue", A[0]);
        return;
      }
      const [T] = o.value;
      if (!A.length && o.value.length === 1 && T) {
        const V = new Date(T.getFullYear(), T.getMonth(), T.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [T, V]);
      } else a("update:modelValue", A);
    }
    return (S, A) => (X(), Te(wi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Sn(G, ["enter"])
    }, {
      default: me(() => [
        C("div", kg, [
          E(ht, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: A[0] || (A[0] = (T) => k("months"))
          }, {
            default: me(() => [
              ut(ye(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(ht, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: A[1] || (A[1] = (T) => k("years"))
          }, {
            default: me(() => [
              ut(ye(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(Rv),
          C("div", {
            class: j(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            E(ht, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !h.value,
              onClick: A[2] || (A[2] = (T) => P(-1))
            }, null, 8, ["disabled"]),
            E(ht, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: A[3] || (A[3] = (T) => P(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        C("div", Cg, [
          f.value === "months" ? (X(), Te(Uv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": I
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (X(), Te(jv, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: y.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (X(), Te(Hv, {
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
            "onUpdate:modelValue": F,
            "onUpdate:month": A[4] || (A[4] = (T) => c.value = T),
            "onUpdate:year": A[5] || (A[5] = (T) => d.value = T)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), As = /* @__PURE__ */ $e(Eg, [["__scopeId", "data-v-8259688d"]]), Pg = ["aria-busy"], Ag = { class: "gs-filter__title" }, Ig = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Tg = { class: "gs-filter__title" }, xl = 48, Bg = /* @__PURE__ */ Ae({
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
    ), v = q(null), g = q(!1), m = q(!1);
    function y() {
      const p = v.value;
      p && (g.value = p.scrollLeft > 1, m.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function h(p) {
      var I, N;
      const w = v.value, x = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !x) return;
      const k = x.offsetLeft, P = k + x.offsetWidth;
      k < w.scrollLeft ? (I = w.scrollTo) == null || I.call(w, { left: k - xl, behavior: p }) : P > w.scrollLeft + w.clientWidth && ((N = w.scrollTo) == null || N.call(w, { left: P + xl - w.clientWidth, behavior: p }));
    }
    let b;
    return St(() => {
      h("auto"), y(), typeof ResizeObserver < "u" && v.value && (b = new ResizeObserver(y), b.observe(v.value));
    }), it(() => b == null ? void 0 : b.disconnect()), le(
      () => n.modelValue,
      () => h("smooth"),
      { flush: "post" }
    ), le(() => n.categories, y, { flush: "post" }), le(
      () => n.loading,
      () => {
        h("auto"), y();
      },
      { flush: "post" }
    ), (p, w) => (X(), ue("div", {
      ref_key: "root",
      ref: v,
      class: j([
        "gs-filter",
        `gs-filter--${e.variant}`,
        { "gs-filter--fade-start": g.value, "gs-filter--fade-end": m.value }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: y
    }, [
      e.loading ? (X(!0), ue(be, { key: 0 }, mt(f.value, (x) => (X(), ue("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Ze(p.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        C("span", Ag, ye(x.title), 1)
      ]))), 128)) : (X(!0), ue(be, { key: 1 }, mt(e.categories, (x) => {
        var k;
        return X(), ue("button", {
          key: x.value,
          type: "button",
          class: j([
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
          onClick: (P) => i(x, P)
        }, [
          Ze(p.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (X(), Te(Se, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Re("", !0)
          ], !0),
          C("span", Tg, ye(x.title), 1)
        ], 14, Ig);
      }), 128)),
      s.value ? (X(), Te(Hn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": w[0] || (w[0] = (x) => u.value = x),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: me(() => {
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
      }, 8, ["modelValue", "target"])) : Re("", !0)
    ], 42, Pg));
  }
}), Vg = /* @__PURE__ */ $e(Bg, [["__scopeId", "data-v-cff3e71d"]]), Og = Ae({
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
}), Lg = { class: "gs-tabs" }, Ng = ["disabled", "onClick"];
function Rg(e, t, n, a, i, r) {
  return X(), ue("div", Lg, [
    (X(!0), ue(be, null, mt(e.tabs, (l, o) => (X(), ue("button", {
      key: o,
      class: j(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ye(l.label), 11, Ng))), 128))
  ]);
}
const Dg = /* @__PURE__ */ $e(Og, [["render", Rg], ["__scopeId", "data-v-b020e60d"]]), Mg = ["src"], Fg = /* @__PURE__ */ Ae({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = _(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), a = _(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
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
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (r, l) => (X(), ue("div", {
      style: te({
        backgroundColor: `${i.value}`,
        gap: e.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      e.icon && e.icon.startsWith("mdi") ? (X(), Te(Se, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (X(), ue("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Mg)) : Re("", !0),
      C("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ye(e.label), 5)
    ], 4));
  }
}), Hg = /* @__PURE__ */ $e(Fg, [["__scopeId", "data-v-6b4861a9"]]), $g = /* @__PURE__ */ Ae({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (X(), Te(Af, J({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), Sa({ _: 2 }, [
      mt(t.$slots, (a, i) => ({
        name: i,
        fn: me((r) => [
          Ze(t.$slots, i, Hl($l(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ug = /* @__PURE__ */ $e($g, [["__scopeId", "data-v-8b972813"]]), Gg = /* @__PURE__ */ Ae({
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
    return (a, i) => (X(), ue("hr", {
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
}), jg = /* @__PURE__ */ $e(Gg, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var vn = 9e15, Xt = 1e9, Pi = "0123456789abcdef", ma = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ya = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ai = {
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
  minE: -vn,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: vn,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Is, Ot, oe = !0, La = "[DecimalError] ", Ut = La + "Invalid argument: ", Ts = La + "Precision limit exceeded", Bs = La + "crypto unavailable", Vs = "[object Decimal]", je = Math.floor, Oe = Math.pow, zg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Wg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, qg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Os = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, dt = 1e7, ae = 7, Xg = 9007199254740991, Yg = ma.length - 1, Ii = ya.length - 1, D = { toStringTag: Vs };
D.absoluteValue = D.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), Z(e);
};
D.ceil = function() {
  return Z(new this.constructor(this), this.e + 1, 2);
};
D.clampedTo = D.clamp = function(e, t) {
  var n, a = this, i = a.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(Ut + t);
  return n = a.cmp(e), n < 0 ? e : a.cmp(t) > 0 ? t : new i(a);
};
D.comparedTo = D.cmp = function(e) {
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
D.cosine = D.cos = function() {
  var e, t, n = this, a = n.constructor;
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ae, a.rounding = 1, n = Kg(a, Ms(a, n)), a.precision = e, a.rounding = t, Z(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
D.cubeRoot = D.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (oe = !1, r = c.s * Oe(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = He(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Oe(n, 1 / 3), e = je((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = _e(u.plus(c).times(o), u.plus(s), l + 2, 1), He(o.d).slice(0, l) === (n = He(a.d)).slice(0, l))
      if (n = n.slice(l - 3, l + 1), n == "9999" || !i && n == "4999") {
        if (!i && (Z(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        l += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (Z(a, e + 1, 1), t = !a.times(a).times(a).eq(c));
        break;
      }
  return oe = !0, Z(a, e, d.rounding, t);
};
D.decimalPlaces = D.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - je(this.e / ae)) * ae, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
D.dividedBy = D.div = function(e) {
  return _e(this, new this.constructor(e));
};
D.dividedToIntegerBy = D.divToInt = function(e) {
  var t = this, n = t.constructor;
  return Z(_e(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
D.equals = D.eq = function(e) {
  return this.cmp(e) === 0;
};
D.floor = function() {
  return Z(new this.constructor(this), this.e + 1, 3);
};
D.greaterThan = D.gt = function(e) {
  return this.cmp(e) > 0;
};
D.greaterThanOrEqualTo = D.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
D.hyperbolicCosine = D.cosh = function() {
  var e, t, n, a, i, r = this, l = r.constructor, o = new l(1);
  if (!r.isFinite()) return new l(r.s ? 1 / 0 : NaN);
  if (r.isZero()) return o;
  n = l.precision, a = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, i = r.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ra(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = gn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return Z(r, l.precision = n, l.rounding = a, !0);
};
D.hyperbolicSine = D.sinh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  if (!i.isFinite() || i.isZero()) return new r(i);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(i.e, i.sd()) + 4, r.rounding = 1, a = i.d.length, a < 3)
    i = gn(r, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ra(5, e)), i = gn(r, 2, i, i, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = i.times(i), i = i.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, Z(i, t, n, !0);
};
D.hyperbolicTangent = D.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, _e(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
};
D.inverseCosine = D.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), a = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? gt(t, a, i) : new t(0) : new t(NaN) : e.isZero() ? gt(t, a + 4, i).times(0.5) : (t.precision = a + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = a, t.rounding = i, e.times(2));
};
D.inverseHyperbolicCosine = D.acosh = function() {
  var e, t, n = this, a = n.constructor;
  return n.lte(1) ? new a(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, a.rounding = 1, oe = !1, n = n.times(n).minus(1).sqrt().plus(n), oe = !0, a.precision = e, a.rounding = t, n.ln()) : new a(n);
};
D.inverseHyperbolicSine = D.asinh = function() {
  var e, t, n = this, a = n.constructor;
  return !n.isFinite() || n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, a.rounding = 1, oe = !1, n = n.times(n).plus(1).sqrt().plus(n), oe = !0, a.precision = e, a.rounding = t, n.ln());
};
D.inverseHyperbolicTangent = D.atanh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? Z(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = _e(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
};
D.inverseSine = D.asin = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isZero() ? new r(i) : (t = i.abs().cmp(1), n = r.precision, a = r.rounding, t !== -1 ? t === 0 ? (e = gt(r, n + 4, a).times(0.5), e.s = i.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, i = i.div(new r(1).minus(i.times(i)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = a, i.times(2)));
};
D.inverseTangent = D.atan = function() {
  var e, t, n, a, i, r, l, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding;
  if (u.isFinite()) {
    if (u.isZero())
      return new c(u);
    if (u.abs().eq(1) && d + 4 <= Ii)
      return l = gt(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Ii)
      return l = gt(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ae + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (oe = !1, t = Math.ceil(o / ae), a = 1, s = u.times(u), l = new c(u), i = u; e !== -1; )
    if (i = i.times(s), r = l.minus(i.div(a += 2)), i = i.times(s), l = r.plus(i.div(a += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), oe = !0, Z(l, c.precision = d, c.rounding = f, !0);
};
D.isFinite = function() {
  return !!this.d;
};
D.isInteger = D.isInt = function() {
  return !!this.d && je(this.e / ae) > this.d.length - 2;
};
D.isNaN = function() {
  return !this.s;
};
D.isNegative = D.isNeg = function() {
  return this.s < 0;
};
D.isPositive = D.isPos = function() {
  return this.s > 0;
};
D.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
D.lessThan = D.lt = function(e) {
  return this.cmp(e) < 0;
};
D.lessThanOrEqualTo = D.lte = function(e) {
  return this.cmp(e) < 1;
};
D.logarithm = D.log = function(e) {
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
  if (oe = !1, o = d + v, l = Ht(u, o), a = t ? ba(c, o + 10) : Ht(e, o), s = _e(l, a, o, 1), Bn(s.d, i = d, f))
    do
      if (o += 10, l = Ht(u, o), a = t ? ba(c, o + 10) : Ht(e, o), s = _e(l, a, o, 1), !r) {
        +He(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = Z(s, d + 1, 0));
        break;
      }
    while (Bn(s.d, i += 10, f));
  return oe = !0, Z(s, d, f);
};
D.minus = D.sub = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, g = v.constructor;
  if (e = new g(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new g(NaN) : v.d ? e.s = -e.s : e = new g(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (u = v.d, f = e.d, o = g.precision, s = g.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new g(v);
    else return new g(s === 3 ? -0 : 0);
    return oe ? Z(e, o, s) : e;
  }
  if (n = je(e.e / ae), c = je(v.e / ae), u = u.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = u, r = -r, l = f.length) : (t = f, n = c, l = u.length), a = Math.max(Math.ceil(o / ae), l) + 2, r > a && (r = a, t.length = 1), t.reverse(), a = r; a--; ) t.push(0);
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
      for (i = a; i && u[--i] === 0; ) u[i] = dt - 1;
      --u[i], u[a] += dt;
    }
    u[a] -= f[a];
  }
  for (; u[--l] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (e.d = u, e.e = Na(u, n), oe ? Z(e, o, s) : e) : new g(s === 3 ? -0 : 0);
};
D.modulo = D.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? Z(new a(n), a.precision, a.rounding) : (oe = !1, a.modulo == 9 ? (t = _e(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = _e(n, e, 0, a.modulo, 1), t = t.times(e), oe = !0, n.minus(t));
};
D.naturalExponential = D.exp = function() {
  return Ti(this);
};
D.naturalLogarithm = D.ln = function() {
  return Ht(this);
};
D.negated = D.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, Z(e);
};
D.plus = D.add = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), oe ? Z(e, o, s) : e;
  if (r = je(d.e / ae), a = je(e.e / ae), u = u.slice(), i = r - a, i) {
    for (i < 0 ? (n = u, i = -i, l = c.length) : (n = c, a = r, l = u.length), r = Math.ceil(o / ae), l = r > l ? r + 1 : l + 1, i > l && (i = l, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, i = c.length, l - i < 0 && (i = l, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / dt | 0, u[i] %= dt;
  for (t && (u.unshift(t), ++a), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Na(u, a), oe ? Z(e, o, s) : e;
};
D.precision = D.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ut + e);
  return n.d ? (t = Ls(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
D.round = function() {
  var e = this, t = e.constructor;
  return Z(new t(e), e.e + 1, t.rounding);
};
D.sine = D.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ae, a.rounding = 1, n = Qg(a, Ms(a, n)), a.precision = e, a.rounding = t, Z(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.squareRoot = D.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (oe = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = He(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = je((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(_e(l, r, n + 2, 1)).times(0.5), He(r.d).slice(0, n) === (t = He(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (Z(r, s + 1, 0), r.times(r).eq(l))) {
          a = r;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (Z(a, s + 1, 1), e = !a.times(a).eq(l));
        break;
      }
  return oe = !0, Z(a, s, c.rounding, e);
};
D.tangent = D.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = _e(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, Z(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.times = D.mul = function(e) {
  var t, n, a, i, r, l, o, s, u, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = je(c.e / ae) + je(e.e / ae), s = f.length, u = v.length, s < u && (r = f, f = v, v = r, l = s, s = u, u = l), r = [], l = s + u, a = l; a--; ) r.push(0);
  for (a = u; --a >= 0; ) {
    for (t = 0, i = s + a; i > a; )
      o = r[i] + v[a] * f[i - a - 1] + t, r[i--] = o % dt | 0, t = o / dt | 0;
    r[i] = (r[i] + t) % dt | 0;
  }
  for (; !r[--l]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = Na(r, n), oe ? Z(e, d.precision, d.rounding) : e;
};
D.toBinary = function(e, t) {
  return gr(this, 2, e, t);
};
D.toDecimalPlaces = D.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Xe(e, 0, Xt), t === void 0 ? t = a.rounding : Xe(t, 0, 8), Z(n, e + n.e + 1, t));
};
D.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Xe(e, 0, Xt), t === void 0 ? t = i.rounding : Xe(t, 0, 8), a = Z(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = wt(i) : (Xe(e, 0, Xt), t === void 0 ? t = r.rounding : Xe(t, 0, 8), a = Z(new r(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
D.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, g = v.d, m = v.constructor;
  if (!g) return new m(v);
  if (u = n = new m(1), a = s = new m(0), t = new m(a), r = t.e = Ls(g) - v.e - 1, l = r % ae, t.d[0] = Oe(10, l < 0 ? ae + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new m(e), !o.isInt() || o.lt(u)) throw Error(Ut + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (oe = !1, o = new m(He(g)), c = m.precision, m.precision = r = g.length * ae * 2; d = _e(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = _e(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = _e(u, a, r, 1).minus(v).abs().cmp(_e(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], m.precision = c, oe = !0, f;
};
D.toHexadecimal = D.toHex = function(e, t) {
  return gr(this, 16, e, t);
};
D.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Xe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (oe = !1, n = _e(n, e, 0, t, 1).times(e), oe = !0, Z(n)) : (e.s = n.s, n = e), n;
};
D.toNumber = function() {
  return +this;
};
D.toOctal = function(e, t) {
  return gr(this, 8, e, t);
};
D.toPower = D.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Oe(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return Z(o, a, r);
  if (t = je(e.e / ae), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Xg)
    return i = Ns(s, o, n, a), e.s < 0 ? new s(1).div(i) : Z(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Oe(+o, u), t = n == 0 || !isFinite(n) ? je(u * (Math.log("0." + He(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (oe = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Ti(e.times(Ht(o, a + n)), a), i.d && (i = Z(i, a + 5, 1), Bn(i.d, a, r) && (t = a + 10, i = Z(Ti(e.times(Ht(o, t + n)), t), t + 5, 1), +He(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = Z(i, a + 1, 0)))), i.s = l, oe = !0, s.rounding = r, Z(i, a, r));
};
D.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Xe(e, 1, Xt), t === void 0 ? t = i.rounding : Xe(t, 0, 8), a = Z(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toSignificantDigits = D.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Xe(e, 1, Xt), t === void 0 ? t = a.rounding : Xe(t, 0, 8)), Z(new a(n), e, t);
};
D.toString = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
D.truncated = D.trunc = function() {
  return Z(new this.constructor(this), this.e + 1, 1);
};
D.valueOf = D.toJSON = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function He(e) {
  var t, n, a, i = e.length - 1, r = "", l = e[0];
  if (i > 0) {
    for (r += l, t = 1; t < i; t++)
      a = e[t] + "", n = ae - a.length, n && (r += Ft(n)), r += a;
    l = e[t], a = l + "", n = ae - a.length, n && (r += Ft(n));
  } else if (l === 0)
    return "0";
  for (; l % 10 === 0; ) l /= 10;
  return r + l;
}
function Xe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ut + e);
}
function Bn(e, t, n, a) {
  var i, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += ae, i = 0) : (i = Math.ceil((t + 1) / ae), t %= ae), r = Oe(10, ae - t), o = e[i] % r | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 100 | 0) == Oe(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[i + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : l = ((a || n < 4) && o + 1 == r || !a && n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 1e3 | 0) == Oe(10, t - 3) - 1, l;
}
function Jn(e, t, n) {
  for (var a, i = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = i.length; r--; ) i[r] *= t;
    for (i[0] += Pi.indexOf(e.charAt(l++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Kg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ra(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = gn(e, 1, t.times(i), new e(1));
  for (var r = n; r--; ) {
    var l = t.times(t);
    t = l.times(l).minus(l).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var _e = /* @__PURE__ */ function() {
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
    var u, c, d, f, v, g, m, y, h, b, p, w, x, k, P, I, N, G, F, S, A = a.constructor, T = a.s == i.s ? 1 : -1, V = a.d, M = i.d;
    if (!V || !V[0] || !M || !M[0])
      return new A(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (V ? M && V[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          V && V[0] == 0 || !M ? T * 0 : T / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = dt, v = ae, c = je(a.e / v) - je(i.e / v)), F = M.length, N = V.length, h = new A(T), b = h.d = [], d = 0; M[d] == (V[d] || 0); d++) ;
    if (M[d] > (V[d] || 0) && c--, r == null ? (k = r = A.precision, l = A.rounding) : o ? k = r + (a.e - i.e) + 1 : k = r, k < 0)
      b.push(1), g = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], k++; (d < N || f) && k--; d++)
          P = f * s + (V[d] || 0), b[d] = P / M | 0, f = P % M | 0;
        g = f || d < N;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), V = e(V, f, s), F = M.length, N = V.length), I = F, p = V.slice(0, F), w = p.length; w < F; ) p[w++] = 0;
        S = M.slice(), S.unshift(0), G = M[0], M[1] >= s / 2 && ++G;
        do
          f = 0, u = t(M, p, F, w), u < 0 ? (x = p[0], F != w && (x = x * s + (p[1] || 0)), f = x / G | 0, f > 1 ? (f >= s && (f = s - 1), m = e(M, f, s), y = m.length, w = p.length, u = t(m, p, y, w), u == 1 && (f--, n(m, F < y ? S : M, y, s))) : (f == 0 && (u = f = 1), m = M.slice()), y = m.length, y < w && m.unshift(0), n(p, m, w, s), u == -1 && (w = p.length, u = t(M, p, F, w), u < 1 && (f++, n(p, F < w ? S : M, w, s))), w = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[w++] = V[I] || 0 : (p = [V[I]], w = 1);
        while ((I++ < N || p[0] !== void 0) && k--);
        g = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Is = g;
    else {
      for (d = 1, f = b[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, Z(h, o ? r + h.e + 1 : r, l, g);
    }
    return h;
  };
}();
function Z(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (r = t - i, r < 0)
      r += ae, l = t, c = d[f = 0], s = c / Oe(10, i - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / ae), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, r %= ae, l = r - ae + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      r %= ae, l = r - ae + i, s = l < 0 ? 0 : c / Oe(10, i - l - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % Oe(10, i - l - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / Oe(10, i - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Oe(10, (ae - t % ae) % ae), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Oe(10, ae - r), d[f] = l > 0 ? (c / Oe(10, i - l) % Oe(10, l) | 0) * o : 0), u)
      for (; ; )
        if (f == 0) {
          for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
          for (l = d[0] += o, o = 1; l >= 10; l /= 10) o++;
          r != o && (e.e++, d[0] == dt && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != dt) break;
          d[f--] = 0, o = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return oe && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function wt(e, t, n) {
  if (!e.isFinite()) return Ds(e);
  var a, i = e.e, r = He(e.d), l = r.length;
  return t ? (n && (a = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Ft(a) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (r = "0." + Ft(-i - 1) + r, n && (a = n - l) > 0 && (r += Ft(a))) : i >= l ? (r += Ft(i + 1 - l), n && (a = n - i - 1) > 0 && (r = r + "." + Ft(a))) : ((a = i + 1) < l && (r = r.slice(0, a) + "." + r.slice(a)), n && (a = n - l) > 0 && (i + 1 === l && (r += "."), r += Ft(a))), r;
}
function Na(e, t) {
  var n = e[0];
  for (t *= ae; n >= 10; n /= 10) t++;
  return t;
}
function ba(e, t, n) {
  if (t > Yg)
    throw oe = !0, n && (e.precision = n), Error(Ts);
  return Z(new e(ma), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Ii) throw Error(Ts);
  return Z(new e(ya), t, n, !0);
}
function Ls(e) {
  var t = e.length - 1, n = t * ae + 1;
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
  var i, r = new e(1), l = Math.ceil(a / ae + 4);
  for (oe = !1; ; ) {
    if (n % 2 && (r = r.times(t), Pl(r.d, l) && (i = !0)), n = je(n / 2), n === 0) {
      n = r.d.length - 1, i && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Pl(t.d, l);
  }
  return oe = !0, r;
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
function Ti(e, t) {
  var n, a, i, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, g = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (oe = !1, s = g) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(Oe(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = Z(r.times(e), s, 1), n = n.times(++c), o = l.plus(_e(r, n, s, 1)), He(o.d).slice(0, s) === He(l.d).slice(0, s)) {
      for (i = d; i--; ) l = Z(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && Bn(l.d, s - a, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return Z(l, f.precision = g, v, oe = !0);
      else
        return f.precision = g, l;
    }
    l = o;
  }
}
function Ht(e, t) {
  var n, a, i, r, l, o, s, u, c, d, f, v = 1, g = 10, m = e, y = m.d, h = m.constructor, b = h.rounding, p = h.precision;
  if (m.s < 0 || !y || !y[0] || !m.e && y[0] == 1 && y.length == 1)
    return new h(y && !y[0] ? -1 / 0 : m.s != 1 ? NaN : y ? 0 : m);
  if (t == null ? (oe = !1, c = p) : c = t, h.precision = c += g, n = He(y), a = n.charAt(0), Math.abs(r = m.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = He(m.d), a = n.charAt(0), v++;
    r = m.e, a > 1 ? (m = new h("0." + n), r++) : m = new h(a + "." + n.slice(1));
  } else
    return u = ba(h, c + 2, p).times(r + ""), m = Ht(new h(a + "." + n.slice(1)), c - g).plus(u), h.precision = p, t == null ? Z(m, p, b, oe = !0) : m;
  for (d = m, s = l = m = _e(m.minus(1), m.plus(1), c, 1), f = Z(m.times(m), c, 1), i = 3; ; ) {
    if (l = Z(l.times(f), c, 1), u = s.plus(_e(l, new h(i), c, 1)), He(u.d).slice(0, c) === He(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(ba(h, c + 2, p).times(r + ""))), s = _e(s, new h(v), c, 1), t == null)
        if (Bn(s.d, c - g, b, o))
          h.precision = c += g, u = l = m = _e(d.minus(1), d.plus(1), c, 1), f = Z(m.times(m), c, 1), i = o = 1;
        else
          return Z(s, h.precision = p, b, oe = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Ds(e) {
  return String(e.s * e.s / 0);
}
function ea(e, t) {
  var n, a, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (a = t.search(/e/i)) > 0 ? (n < 0 && (n = a), n += +t.slice(a + 1), t = t.substring(0, a)) : n < 0 && (n = t.length), a = 0; t.charCodeAt(a) === 48; a++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(a, i), t) {
    if (i -= a, e.e = n = n - a - 1, e.d = [], a = (n + 1) % ae, n < 0 && (a += ae), a < i) {
      for (a && e.d.push(+t.slice(0, a)), i -= ae; a < i; ) e.d.push(+t.slice(a, a += ae));
      t = t.slice(a), a = ae - t.length;
    } else
      a -= i;
    for (; a--; ) t += "0";
    e.d.push(+t), oe && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Zg(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Os.test(t)) return ea(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Wg.test(t))
    n = 16, t = t.toLowerCase();
  else if (zg.test(t))
    n = 2;
  else if (qg.test(t))
    n = 8;
  else
    throw Error(Ut + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Ns(a, new a(n), r, r * 2)), u = Jn(t, n, dt), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Na(u, c), e.d = u, oe = !1, l && (e = _e(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Oe(2, s) : $n.pow(2, s))), oe = !0, e);
}
function Qg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : gn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ra(5, n)), t = gn(e, 2, t, t);
  for (var i, r = new e(5), l = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(r.plus(i.times(l.times(i).minus(o))));
  return t;
}
function gn(e, t, n, a, i) {
  var r, l, o, s, u = e.precision, c = Math.ceil(u / ae);
  for (oe = !1, s = n.times(n), o = new e(a); ; ) {
    if (l = _e(o.times(s), new e(t++ * t++), u, 1), o = i ? a.plus(l) : a.minus(l), a = _e(l.times(s), new e(t++ * t++), u, 1), l = o.plus(a), l.d[c] !== void 0) {
      for (r = c; l.d[r] === o.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = o, o = a, a = l, l = r;
  }
  return oe = !0, l.d.length = c + 1, l;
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
function gr(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor, g = n !== void 0;
  if (g ? (Xe(n, 1, Xt), a === void 0 ? a = v.rounding : Xe(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Ds(e);
  else {
    for (c = wt(e), l = c.indexOf("."), g ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = Jn(wt(f), 10, i), f.e = f.d.length), d = Jn(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = g ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = _e(e, f, n, a, 0, i), d = e.d, r = e.e, u = Is), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += Pi.charAt(d[l]);
      if (g) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = Jn(c, i, t), s = d.length; !d[s - 1]; --s) ;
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
function Jg(e) {
  return new this(e).abs();
}
function em(e) {
  return new this(e).acos();
}
function tm(e) {
  return new this(e).acosh();
}
function nm(e, t) {
  return new this(e).plus(t);
}
function am(e) {
  return new this(e).asin();
}
function im(e) {
  return new this(e).asinh();
}
function rm(e) {
  return new this(e).atan();
}
function lm(e) {
  return new this(e).atanh();
}
function om(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, r = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(_e(e, t, r, 1)), t = gt(this, r, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(_e(e, t, r, 1)), n;
}
function sm(e) {
  return new this(e).cbrt();
}
function um(e) {
  return Z(e = new this(e), e.e + 1, 2);
}
function cm(e, t, n) {
  return new this(e).clamp(t, n);
}
function dm(e) {
  if (!e || typeof e != "object") throw Error(La + "Object expected");
  var t, n, a, i = e.defaults === !0, r = [
    "precision",
    1,
    Xt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -vn,
    0,
    "toExpPos",
    0,
    vn,
    "maxE",
    0,
    vn,
    "minE",
    -vn,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], i && (this[n] = Ai[n]), (a = e[n]) !== void 0)
      if (je(a) === a && a >= r[t + 1] && a <= r[t + 2]) this[n] = a;
      else throw Error(Ut + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ai[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Bs);
      else
        this[n] = !1;
    else
      throw Error(Ut + n + ": " + a);
  return this;
}
function fm(e) {
  return new this(e).cos();
}
function vm(e) {
  return new this(e).cosh();
}
function Fs(e) {
  var t, n, a;
  function i(r) {
    var l, o, s, u = this;
    if (!(u instanceof i)) return new i(r);
    if (u.constructor = i, Al(r)) {
      u.s = r.s, oe ? !r.d || r.e > i.maxE ? (u.e = NaN, u.d = null) : r.e < i.minE ? (u.e = 0, u.d = [0]) : (u.e = r.e, u.d = r.d.slice()) : (u.e = r.e, u.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (s = typeof r, s === "number") {
      if (r === 0) {
        u.s = 1 / r < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, u.s = -1) : u.s = 1, r === ~~r && r < 1e7) {
        for (l = 0, o = r; o >= 10; o /= 10) l++;
        oe ? l > i.maxE ? (u.e = NaN, u.d = null) : l < i.minE ? (u.e = 0, u.d = [0]) : (u.e = l, u.d = [r]) : (u.e = l, u.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return ea(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), Os.test(r) ? ea(u, r) : Zg(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, ea(u, r.toString());
    throw Error(Ut + r);
  }
  if (i.prototype = D, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = dm, i.clone = Fs, i.isDecimal = Al, i.abs = Jg, i.acos = em, i.acosh = tm, i.add = nm, i.asin = am, i.asinh = im, i.atan = rm, i.atanh = lm, i.atan2 = om, i.cbrt = sm, i.ceil = um, i.clamp = cm, i.cos = fm, i.cosh = vm, i.div = hm, i.exp = gm, i.floor = mm, i.hypot = ym, i.ln = bm, i.log = pm, i.log10 = Sm, i.log2 = wm, i.max = km, i.min = Cm, i.mod = _m, i.mul = xm, i.pow = Em, i.random = Pm, i.round = Am, i.sign = Im, i.sin = Tm, i.sinh = Bm, i.sqrt = Vm, i.sub = Om, i.sum = Lm, i.tan = Nm, i.tanh = Rm, i.trunc = Dm, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function hm(e, t) {
  return new this(e).div(t);
}
function gm(e) {
  return new this(e).exp();
}
function mm(e) {
  return Z(e = new this(e), e.e + 1, 3);
}
function ym() {
  var e, t, n = new this(0);
  for (oe = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return oe = !0, new this(1 / 0);
      n = t;
    }
  return oe = !0, n.sqrt();
}
function Al(e) {
  return e instanceof $n || e && e.toStringTag === Vs || !1;
}
function bm(e) {
  return new this(e).ln();
}
function pm(e, t) {
  return new this(e).log(t);
}
function wm(e) {
  return new this(e).log(2);
}
function Sm(e) {
  return new this(e).log(10);
}
function km() {
  return Rs(this, arguments, -1);
}
function Cm() {
  return Rs(this, arguments, 1);
}
function _m(e, t) {
  return new this(e).mod(t);
}
function xm(e, t) {
  return new this(e).mul(t);
}
function Em(e, t) {
  return new this(e).pow(t);
}
function Pm(e) {
  var t, n, a, i, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Xe(e, 1, Xt), a = Math.ceil(e / ae), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); r < a; )
        i = t[r], i >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : o[r++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); r < a; )
        i = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (o.push(i % 1e7), r += 4);
      r = a / 4;
    } else
      throw Error(Bs);
  else for (; r < a; ) o[r++] = Math.random() * 1e7 | 0;
  for (a = o[--r], e %= ae, a && e && (i = Oe(10, ae - e), o[r] = (a / i | 0) * i); o[r] === 0; r--) o.pop();
  if (r < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ae) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < ae && (n -= ae - a);
  }
  return l.e = n, l.d = o, l;
}
function Am(e) {
  return Z(e = new this(e), e.e + 1, this.rounding);
}
function Im(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Tm(e) {
  return new this(e).sin();
}
function Bm(e) {
  return new this(e).sinh();
}
function Vm(e) {
  return new this(e).sqrt();
}
function Om(e, t) {
  return new this(e).sub(t);
}
function Lm() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (oe = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return oe = !0, Z(n, this.precision, this.rounding);
}
function Nm(e) {
  return new this(e).tan();
}
function Rm(e) {
  return new this(e).tanh();
}
function Dm(e) {
  return Z(e = new this(e), e.e + 1, 1);
}
D[Symbol.for("nodejs.util.inspect.custom")] = D.toString;
D[Symbol.toStringTag] = "Decimal";
var $n = D.constructor = Fs(Ai);
ma = new $n(ma);
ya = new $n(ya);
var Bi = function(e, t) {
  return Bi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Bi(e, t);
};
function Da(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Bi(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var pe = function() {
  return pe = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, pe.apply(this, arguments);
};
function Mm(e, t) {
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
  var n = t && t.cache ? t.cache : jm, a = t && t.serializer ? t.serializer : Gm, i = t && t.strategy ? t.strategy : $m;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function Fm(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Hm(e, t, n, a) {
  var i = Fm(a) ? a : n(a), r = t.get(i);
  return typeof r > "u" && (r = e.call(this, a), t.set(i, r)), r;
}
function Hs(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function $s(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function $m(e, t) {
  var n = e.length === 1 ? Hm : Hs;
  return $s(e, this, n, t.cache.create(), t.serializer);
}
function Um(e, t) {
  return $s(e, this, Hs, t.cache.create(), t.serializer);
}
var Gm = function() {
  return JSON.stringify(arguments);
};
function mr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
mr.prototype.get = function(e) {
  return this.cache[e];
};
mr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var jm = {
  create: function() {
    return new mr();
  }
}, ni = {
  variadic: Um
}, he;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(he || (he = {}));
var Ee;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ee || (Ee = {}));
var mn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(mn || (mn = {}));
function Il(e) {
  return e.type === Ee.literal;
}
function zm(e) {
  return e.type === Ee.argument;
}
function Us(e) {
  return e.type === Ee.number;
}
function Gs(e) {
  return e.type === Ee.date;
}
function js(e) {
  return e.type === Ee.time;
}
function zs(e) {
  return e.type === Ee.select;
}
function Ws(e) {
  return e.type === Ee.plural;
}
function Wm(e) {
  return e.type === Ee.pound;
}
function qs(e) {
  return e.type === Ee.tag;
}
function Xs(e) {
  return !!(e && typeof e == "object" && e.type === mn.number);
}
function Vi(e) {
  return !!(e && typeof e == "object" && e.type === mn.dateTime);
}
var Ys = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, qm = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Xm(e) {
  var t = {};
  return e.replace(qm, function(n) {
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
var Ym = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Km(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Ym).filter(function(f) {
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
function Zm(e) {
  return e.replace(/^(.*?)-/, "");
}
var Tl = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Ks = /^(@+)?(\+|#+)?[rs]?$/g, Qm = /(\*)(0+)|(#+)(0+)|(0+)/g, Zs = /^(0+)$/;
function Bl(e) {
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
function Jm(e) {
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
function Vl(e) {
  var t = {}, n = Qs(e);
  return n || t;
}
function e0(e) {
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
        t.style = "unit", t.unit = Zm(i.options[0]);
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
        t = pe(pe(pe({}, t), { notation: "scientific" }), i.options.reduce(function(s, u) {
          return pe(pe({}, s), Vl(u));
        }, {}));
        continue;
      case "engineering":
        t = pe(pe(pe({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return pe(pe({}, s), Vl(u));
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
        i.options[0].replace(Qm, function(s, u, c, d, f, v) {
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
    if (Tl.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Tl, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = i.options[0];
      r === "w" ? t = pe(pe({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = pe(pe({}, t), Bl(r)));
      continue;
    }
    if (Ks.test(i.stem)) {
      t = pe(pe({}, t), Bl(i.stem));
      continue;
    }
    var l = Qs(i.stem);
    l && (t = pe(pe({}, t), l));
    var o = Jm(i.stem);
    o && (t = pe(pe({}, t), o));
  }
  return t;
}
var Xn = {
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
function t0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var r = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        r++, a++;
      var l = 1 + (r & 1), o = r < 2 ? 1 : 3 + (r >> 1), s = "a", u = n0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; l-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function n0(e) {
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
  var i = Xn[a || ""] || Xn[n || ""] || Xn["".concat(n, "-001")] || Xn["001"];
  return i[0];
}
var ai, a0 = new RegExp("^".concat(Ys.source, "*")), i0 = new RegExp("".concat(Ys.source, "*$"));
function ge(e, t) {
  return { start: e, end: t };
}
var r0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), l0 = !!String.fromCodePoint, o0 = !!Object.fromEntries, s0 = !!String.prototype.codePointAt, u0 = !!String.prototype.trimStart, c0 = !!String.prototype.trimEnd, d0 = !!Number.isSafeInteger, f0 = d0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Oi = !0;
try {
  var v0 = eu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Oi = ((ai = v0.exec("a")) === null || ai === void 0 ? void 0 : ai[0]) === "a";
} catch {
  Oi = !1;
}
var Ol = r0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Li = l0 ? String.fromCodePoint : (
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
  o0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var r = i[a], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), Js = s0 ? (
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
), h0 = u0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(a0, "");
  }
), g0 = c0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(i0, "");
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
      if (i === void 0 || tu(i) || p0(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Li.apply(void 0, a);
  };
var m0 = (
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
              type: Ee.pound,
              location: ge(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(he.UNMATCHED_CLOSING_TAG, ge(this.clonePosition(), this.clonePosition()));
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
            type: Ee.literal,
            value: "<".concat(i, "/>"),
            location: ge(a, this.clonePosition())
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
            return this.error(he.INVALID_TAG, ge(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(he.UNMATCHED_CLOSING_TAG, ge(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ee.tag,
              value: i,
              children: l,
              location: ge(a, this.clonePosition())
            },
            err: null
          } : this.error(he.INVALID_TAG, ge(o, this.clonePosition())));
        } else
          return this.error(he.UNCLOSED_TAG, ge(a, this.clonePosition()));
      } else
        return this.error(he.INVALID_TAG, ge(a, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && b0(this.char()); )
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
      var s = ge(a, this.clonePosition());
      return {
        val: { type: Ee.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !y0(this.peek() || 0)) ? (this.bump(), "<") : null;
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
        return this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(a, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(he.EMPTY_ARGUMENT, ge(a, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(he.MALFORMED_ARGUMENT, ge(a, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(a, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Ee.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: ge(a, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(a, this.clonePosition())) : this.parseArgumentOptions(t, n, i, a);
        default:
          return this.error(he.MALFORMED_ARGUMENT, ge(a, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), a = Ni(this.message, n), i = n + a.length;
      this.bumpTo(i);
      var r = this.clonePosition(), l = ge(t, r);
      return { value: a, location: l };
    }, e.prototype.parseArgumentOptions = function(t, n, a, i) {
      var r, l = this.clonePosition(), o = this.parseIdentifierIfPossible().value, s = this.clonePosition();
      switch (o) {
        case "":
          return this.error(he.EXPECT_ARGUMENT_TYPE, ge(l, s));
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
            var f = g0(d.val);
            if (f.length === 0)
              return this.error(he.EXPECT_ARGUMENT_STYLE, ge(this.clonePosition(), this.clonePosition()));
            var v = ge(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var g = this.tryParseArgumentClose(i);
          if (g.err)
            return g;
          var m = ge(i, this.clonePosition());
          if (u && Ol(u == null ? void 0 : u.style, "::", 0)) {
            var y = h0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Ee.number, value: a, location: m, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(he.EXPECT_DATE_TIME_SKELETON, m);
              var h = y;
              this.locale && (h = t0(y, this.locale));
              var f = {
                type: mn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Xm(h) : {}
              }, b = o === "date" ? Ee.date : Ee.time;
              return {
                val: { type: b, value: a, location: m, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ee.number : o === "date" ? Ee.date : Ee.time,
              value: a,
              location: m,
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
            return this.error(he.EXPECT_SELECT_ARGUMENT_OPTIONS, ge(p, pe({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), x = 0;
          if (o !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, he.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), x = d.val;
          }
          var k = this.tryParsePluralOrSelectOptions(t, o, n, w);
          if (k.err)
            return k;
          var g = this.tryParseArgumentClose(i);
          if (g.err)
            return g;
          var P = ge(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ee.select,
              value: a,
              options: Ll(k.val),
              location: P
            },
            err: null
          } : {
            val: {
              type: Ee.plural,
              value: a,
              options: Ll(k.val),
              offset: x,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: P
            },
            err: null
          };
        }
        default:
          return this.error(he.INVALID_ARGUMENT_TYPE, ge(l, s));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var a = this.char();
        switch (a) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(he.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, ge(i, this.clonePosition()));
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
        a = Km(t);
      } catch {
        return this.error(he.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: mn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? e0(a) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, a, i) {
      for (var r, l = !1, o = [], s = /* @__PURE__ */ new Set(), u = i.value, c = i.location; ; ) {
        if (u.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(he.EXPECT_PLURAL_ARGUMENT_SELECTOR, he.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = ge(d, this.clonePosition()), u = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (s.has(u))
          return this.error(n === "select" ? he.DUPLICATE_SELECT_ARGUMENT_SELECTOR : he.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        u === "other" && (l = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? he.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : he.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, ge(this.clonePosition(), this.clonePosition()));
        var g = this.parseMessage(t + 1, n, a);
        if (g.err)
          return g;
        var m = this.tryParseArgumentClose(v);
        if (m.err)
          return m;
        o.push([
          u,
          {
            value: g.val,
            location: ge(v, this.clonePosition())
          }
        ]), s.add(u), this.bumpSpace(), r = this.parseIdentifierIfPossible(), u = r.value, c = r.location;
      }
      return o.length === 0 ? this.error(n === "select" ? he.EXPECT_SELECT_ARGUMENT_SELECTOR : he.EXPECT_PLURAL_ARGUMENT_SELECTOR, ge(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !l ? this.error(he.MISSING_OTHER_CLAUSE, ge(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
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
      var s = ge(i, this.clonePosition());
      return r ? (l *= a, f0(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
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
function y0(e) {
  return Ri(e) || e === 47;
}
function b0(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function tu(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function p0(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Di(e) {
  e.forEach(function(t) {
    if (delete t.location, zs(t) || Ws(t))
      for (var n in t.options)
        delete t.options[n].location, Di(t.options[n].value);
    else Us(t) && Xs(t.style) || (Gs(t) || js(t)) && Vi(t.style) ? delete t.style.location : qs(t) && Di(t.children);
  });
}
function w0(e, t) {
  t === void 0 && (t = {}), t = pe({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new m0(e, t).parse();
  if (n.err) {
    var a = SyntaxError(he[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Di(n.val), n.val;
}
var yn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(yn || (yn = {}));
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
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), yn.INVALID_VALUE, r) || this;
    }
    return t;
  }(Ma)
), S0 = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), yn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Ma)
), k0 = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), yn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Ma)
), We;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(We || (We = {}));
function C0(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== We.literal || n.type !== We.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function _0(e) {
  return typeof e == "function";
}
function ta(e, t, n, a, i, r, l) {
  if (e.length === 1 && Il(e[0]))
    return [
      {
        type: We.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Il(c)) {
      o.push({
        type: We.literal,
        value: c.value
      });
      continue;
    }
    if (Wm(c)) {
      typeof r == "number" && o.push({
        type: We.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new k0(d, l);
    var f = i[d];
    if (zm(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? We.literal : We.object,
        value: f
      });
      continue;
    }
    if (Gs(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Vi(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: We.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (js(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Vi(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: We.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Us(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : Xs(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: We.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (qs(c)) {
      var g = c.children, m = c.value, y = i[m];
      if (!_0(y))
        throw new S0(m, "function", l);
      var h = ta(g, t, n, a, i, r), b = y(h.map(function(x) {
        return x.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(x) {
        return {
          type: typeof x == "string" ? We.literal : We.object,
          value: x
        };
      }));
    }
    if (zs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ta(p.value, t, n, a, i));
      continue;
    }
    if (Ws(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Ma(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, yn.MISSING_INTL_API, l);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ta(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return C0(o);
}
function x0(e, t) {
  return t ? pe(pe(pe({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = pe(pe({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function E0(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = x0(e[a], t[a]), n;
  }, pe({}, e)) : e;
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
function P0(e) {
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
var A0 = (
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
          return !d.length || f.type !== We.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(s) {
        return ta(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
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
        var o = Mm(l, ["formatters"]);
        this.ast = e.__parse(t, pe(pe({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = E0(e.formats, a), this.formatters = i && i.formatters || P0(this.formatterCache);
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
    }, e.__parse = w0, e.formats = {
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
), I0 = A0;
const T0 = () => {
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
    return new I0(i, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, B0 = () => (e, t) => (t.setFinalFormatter(T0()), e), V0 = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, O0 = "Set your own", L0 = "Copy", N0 = "Copied", R0 = "Copy failed", D0 = "Select a color", M0 = "Color picker", F0 = "Color picker for {label}", H0 = "Open color picker. Current color: {color}", $0 = "Open color picker. No color selected", U0 = "Clear color selection", G0 = {
  rules: V0,
  set_your_own: O0,
  copy: L0,
  copied: N0,
  copy_failed: R0,
  select_a_color: D0,
  color_picker: M0,
  color_picker_for: F0,
  color_picker_open: H0,
  color_picker_open_empty: $0,
  clear_color: U0
}, j0 = ["en"], z0 = [...j0, "en-US"], W0 = {
  en: G0
}, nu = rg().use(lg()).use(Hh()).use(B0()), q0 = window.location.hostname.startsWith("deploy-preview");
q0 && nu.use(ig({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const at = nu.init({
  availableLanguages: [...z0],
  language: "en",
  staticData: W0
}), X0 = (e) => e == null ? !0 : Number(e) >= 0 && new $n(Number(e)).modulo(0.01).toNumber() === 0, Y0 = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : at.t("rules.positive_integer"), K0 = (e = 240) => (t) => (t || "").length <= e || at.t("rules.max_length", { limit: e }), Z0 = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || at.t("rules.min_length", { limit: e }), Q0 = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || at.t("rules.max_value", { limit: e }), J0 = (e = 0, t) => (n) => Number(n) >= e || t || at.t("rules.min_value", { limit: e }), ey = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || at.t("rules.url");
  }
  return !e || at.t("rules.required");
}, ty = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, ny = (e) => !!e || at.t("rules.required"), ay = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || at.t("rules.email"), iy = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, ry = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || at.t("form_hint_password_complexity"), ly = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, oy = (e) => (t) => (t == null ? void 0 : t.length) >= e || at.t("rules.array_min_length", { limit: e }), au = Ae({
  data() {
    return {
      rules: {
        arrayMinLength: oy,
        domain: ty,
        email: ay,
        emailName: iy,
        maxlength: K0,
        maxTwoDecimal: X0,
        maxValue: Q0,
        minlength: Z0,
        minValue: J0,
        password: ry,
        positiveInteger: Y0,
        required: ny,
        unique: ly,
        url: ey
      }
    };
  }
}), sy = Ae({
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
function uy(e, t, n, a, i, r) {
  return X(), Te(Tn, J({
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
  }), Sa({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: me(() => [
        Ze(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const iu = /* @__PURE__ */ $e(sy, [["render", uy], ["__scopeId", "data-v-7750213e"]]), cy = /* @__PURE__ */ Ae({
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
    return (c, d) => (X(), Te(Hn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: me(({ props: f }) => [
        E(Tn, J({ ...c.$attrs, ...f }, {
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
      default: me(() => [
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
}), dy = { class: "gs-action-button__label" }, fy = { class: "gs-action-button__item-content" }, vy = { class: "gs-action-button__item-text" }, hy = { class: "gs-action-button__item-title" }, gy = { class: "gs-action-button__item-description" }, my = /* @__PURE__ */ Ae({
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
    return (o, s) => (X(), Te(Ce(Hn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: me(({ props: u }) => [
        E(Ce(ht), J(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: me(() => [
            E(Ce(Se), { size: "20" }, {
              default: me(() => [...s[0] || (s[0] = [
                ut("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: me(() => [
            E(Ce(Se), { size: "20" }, {
              default: me(() => [...s[1] || (s[1] = [
                ut("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: me(() => [
            C("span", dy, ye(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: me(() => [
        E(Ce(ns), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: me(() => [
            (X(!0), ue(be, null, mt(n.items, (u, c) => (X(), Te(Ce(In), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: me(() => [
                C("div", fy, [
                  E(Ce(Se), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: me(() => [
                      ut(ye(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", vy, [
                    C("span", hy, ye(u.title), 1),
                    C("span", gy, ye(u.text), 1)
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
}), yy = /* @__PURE__ */ $e(my, [["__scopeId", "data-v-b5e0b226"]]), by = ["aria-disabled", "aria-label"], py = /* @__PURE__ */ Ae({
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
    return (l, o) => (X(), ue("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: j(i.value),
      style: te({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: r
    }, [
      Ze(l.$slots, "default", {}, void 0, !0)
    ], 14, by));
  }
}), Mi = /* @__PURE__ */ $e(py, [["__scopeId", "data-v-cc98c1b9"]]), wy = { class: "gs-tooltip" }, Sy = { class: "gs-tooltip__popup" }, ky = /* @__PURE__ */ Ae({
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
    return (i, r) => (X(), ue("div", wy, [
      E(Kv, {
        class: j([n.value]),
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
        activator: me(({ props: l }) => [
          i.$slots.activator ? Ze(i.$slots, "activator", { props: l }, void 0, !0, 0) : (X(), ue("div", J({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            E(Se, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: me(() => [
          C("div", Sy, ye(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), ru = /* @__PURE__ */ $e(ky, [["__scopeId", "data-v-f2322950"]]), Cy = { class: "gs-preset-input" }, _y = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, xy = { class: "gs-preset-input__card-content" }, Ey = { class: "gs-preset-input__card-label" }, Py = { class: "gs-preset-input__card-value" }, Ay = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Iy = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Ty = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, By = /* @__PURE__ */ Ae({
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
    const { t: n } = Oa(), a = e, i = _(() => a.presets.findIndex((c) => c.value === a.modelValue)), r = q(!1);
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
    return (c, d) => (X(), ue("div", Cy, [
      C("div", _y, [
        (X(!0), ue(be, null, mt(a.presets, (f, v) => (X(), Te(Mi, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (g) => s(v)
        }, {
          default: me(() => [
            C("div", xy, [
              C("div", Ey, [
                ut(ye(f.label) + " ", 1),
                f.info ? (X(), Te(ru, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Re("", !0)
              ]),
              C("div", Py, ye(a.prefix || "") + ye(f.value) + ye(a.postfix || ""), 1)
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
          default: me(() => [
            C("div", Ay, [
              C("div", Iy, ye(Ce(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (X(), ue("div", Ty, [
        E(iu, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, Sa({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: me(() => [
              C("strong", null, ye(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Re("", !0)
    ]));
  }
}), Vy = /* @__PURE__ */ $e(By, [["__scopeId", "data-v-4fa71879"]]), Oy = {
  key: 0,
  class: "simple-table__loading"
}, Ly = { class: "simple-table__header" }, Ny = ["aria-hidden"], Ry = {
  key: 2,
  class: "simple-table__empty"
}, Dy = /* @__PURE__ */ Ae({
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
    return (l, o) => (X(), ue("div", {
      class: j(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (X(), ue("div", Oy, [
        (X(!0), ue(be, null, mt(e.skeletonRowCount, (s) => (X(), Te(Xv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (X(), ue(be, { key: 1 }, [
        C("div", Ly, [
          (X(!0), ue(be, null, mt(e.columns, (s) => (X(), ue("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ye(s.label), 9, Ny))), 128))
        ]),
        (X(!0), ue(be, null, mt(e.items, (s) => (X(), Te(wa(e.rowsClickable ? "button" : "div"), J({
          key: s.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: me(() => [
            Ze(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (X(), ue("div", Ry, [
        Ze(l.$slots, "empty")
      ]))
    ], 6));
  }
}), My = {
  key: 1,
  class: "gs-layout-card__description"
}, Fy = {
  key: 0,
  class: "gs-layout-card__actions"
}, Hy = {
  key: 1,
  class: "gs-layout-card__body"
}, $y = {
  key: 2,
  class: "gs-layout-card__footer"
}, Uy = /* @__PURE__ */ Ae({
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
    const t = e, n = hu(), a = gu(), i = _(() => [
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
    return (l, o) => (X(), ue("section", J({ class: i.value }, r.value), [
      e.title || e.description || l.$slots.header || l.$slots.actions ? (X(), ue("header", {
        key: 0,
        class: j([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        Ze(l.$slots, "header", {}, () => [
          C("div", {
            class: j([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (X(), Te(wa(e.titleTag), {
              key: 0,
              class: j(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: me(() => [
                ut(ye(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Re("", !0),
            e.description ? (X(), ue("p", My, ye(e.description), 1)) : Re("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (X(), ue("div", Fy, [
          Ze(l.$slots, "actions", {}, void 0, !0)
        ])) : Re("", !0)
      ], 2)) : Re("", !0),
      l.$slots.default ? (X(), ue("div", Hy, [
        Ze(l.$slots, "default", {}, void 0, !0)
      ])) : Re("", !0),
      l.$slots.footer ? (X(), ue("div", $y, [
        Ze(l.$slots, "footer", {}, void 0, !0)
      ])) : Re("", !0)
    ], 16));
  }
}), Gy = /* @__PURE__ */ $e(Uy, [["__scopeId", "data-v-184a34e0"]]), jy = {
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
}, zy = mu({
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
      greenspark: jy
    }
  }
});
function Wy(e) {
  e.use(og, { tolgee: at }).use(zy);
}
const qy = {
  GsButton: oh,
  GsAlertBar: ih,
  GsFilter: Vg,
  GsCopyButton: Ps,
  GsCodeBlock: yg,
  GsColorPicker: Sg,
  GsTabs: Dg,
  GsTag: Hg,
  GsSelect: Ug,
  GsDivider: jg,
  GsInput: iu,
  GsDateInput: cy,
  RulesMixin: au,
  GsActionButton: yy,
  GsActionCard: Mi,
  GsTooltip: ru,
  GsPresetInput: Vy,
  GsSimpleTable: Dy,
  GsLayoutCard: Gy
}, Zy = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Wy(e);
    for (const [t, n] of Object.entries(qy))
      e.component(t, n);
  }
};
export {
  yy as GsActionButton,
  Mi as GsActionCard,
  ih as GsAlertBar,
  oh as GsButton,
  yg as GsCodeBlock,
  Sg as GsColorPicker,
  Ps as GsCopyButton,
  cy as GsDateInput,
  jg as GsDivider,
  Vg as GsFilter,
  iu as GsInput,
  Gy as GsLayoutCard,
  Vy as GsPresetInput,
  Ug as GsSelect,
  Dy as GsSimpleTable,
  Dg as GsTabs,
  Hg as GsTag,
  ru as GsTooltip,
  au as RulesMixin,
  Zy as default
};
