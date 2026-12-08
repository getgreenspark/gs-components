import { shallowRef as ie, reactive as en, watchEffect as ft, toRef as D, capitalize as Nl, Fragment as pe, camelize as Di, isVNode as iu, Comment as ru, unref as ke, warn as ma, getCurrentInstance as Rl, inject as Pe, computed as x, provide as et, ref as q, defineComponent as Ae, h as In, onBeforeUnmount as it, watch as le, readonly as Mi, onScopeDispose as Ye, effectScope as Fi, toRaw as Be, TransitionGroup as Hi, Transition as tn, createVNode as E, mergeProps as J, toRefs as lu, createElementVNode as _, normalizeStyle as te, normalizeClass as j, toValue as Lt, isRef as ni, onBeforeMount as mn, nextTick as Ue, withDirectives as Ge, vShow as rn, onMounted as wt, useId as Gt, onUpdated as ou, Text as su, resolveDynamicComponent as ya, toDisplayString as ye, Teleport as uu, onDeactivated as cu, cloneVNode as du, createTextVNode as ut, normalizeProps as Dl, guardReactiveProps as Ml, onUnmounted as $i, createElementBlock as ue, openBlock as X, createCommentVNode as Oe, createBlock as Te, withCtx as me, renderSlot as Ke, withModifiers as gr, createSlots as ba, renderList as Vt, useSlots as Fl, useAttrs as fu } from "vue";
import { createVuetify as vu } from "vuetify";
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
}, "component"), Ve = typeof window < "u", Ui = Ve && "IntersectionObserver" in window, mr = Ve && "EyeDropper" in window;
function yr(e, t, n) {
  hu(e, t), t.set(e, n);
}
function hu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function br(e, t, n) {
  return e.set(Hl(e, t), n), n;
}
function Et(e, t) {
  return e.get(Hl(e, t));
}
function Hl(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function $l(e, t, n) {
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
function gu(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), $l(e, t.split("."), n));
}
function vt(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const i = t(e, n);
    return typeof i > "u" ? n : i;
  }
  if (typeof t == "string") return gu(e, t, n);
  if (Array.isArray(t)) return $l(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function Gi(e) {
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
function ai(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function pr(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Ul(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const wr = Object.freeze({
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
}), mu = Object.freeze({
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
function Kt(e, t) {
  return t.every((n) => e.hasOwnProperty(n));
}
function pa(e, t) {
  const n = {};
  for (const a of t)
    Object.prototype.hasOwnProperty.call(e, a) && (n[a] = e[a]);
  return n;
}
function Sr(e, t, n) {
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
const Gl = /^on[^a-z]/, jl = (e) => Gl.test(e), yu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function zl(e) {
  const [t, n] = Sr(e, [Gl]), a = jt(t, yu), [i, r] = Sr(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(r, a), [i, r];
}
function Qe(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function bu(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, r = new Array(i), l = 0; l < i; l++)
      r[l] = arguments[l];
    clearTimeout(n), n = setTimeout(() => e(...r), ke(t));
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
function kr(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function pu(e) {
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
    if (pr(r) && pr(l)) {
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
function Wl(e) {
  return e.map((t) => t.type === pe ? Wl(t.children) : t).flat();
}
function Qt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Qt.cache.has(e)) return Qt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Qt.cache.set(e, t), t;
}
Qt.cache = /* @__PURE__ */ new Map();
function pn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => pn(e, n)).flat(1);
  if (t.suspense)
    return pn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => pn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return pn(e, t.component.subTree).flat(1);
  }
  return [];
}
var on = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap();
class wu {
  constructor(t) {
    yr(this, on, []), yr(this, Zt, 0), this.size = t;
  }
  get isFull() {
    return Et(on, this).length === this.size;
  }
  push(t) {
    Et(on, this)[Et(Zt, this)] = t, br(Zt, this, (Et(Zt, this) + 1) % this.size);
  }
  values() {
    return Et(on, this).slice(Et(Zt, this)).concat(Et(on, this).slice(0, Et(Zt, this)));
  }
  clear() {
    Et(on, this).length = 0, br(Zt, this, 0);
  }
}
function Su(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function ji(e) {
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
    n[a] = D(() => t[a]);
  return n;
}
function Jn(e, t) {
  return e.includes(t);
}
function ql(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const qe = () => [Function, Array];
function _r(e, t) {
  return t = "on" + Nl(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Xl(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const i of e)
      i(...n);
  else typeof e == "function" && e(...n);
}
function ea(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function Yl(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    i += r, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function Sn(e, t) {
  var a, i, r, l;
  const n = ea(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (l = n[t]) == null || l.focus();
  else {
    const o = Yl(n, t);
    o ? o.focus() : Sn(e, t === "next" ? "first" : "last");
  }
}
function ta(e, t) {
  if (!(Ve && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function Zl(e) {
  return e.some((t) => iu(t) ? t.type === ru ? !1 : t.type !== pe || Zl(t.children) : !0) ? e : null;
}
function Cu(e, t) {
  if (!Ve || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function ku(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), r = i.left, l = i.top, o = i.right, s = i.bottom;
  return n >= r && n <= o && a >= l && a <= s;
}
function na() {
  const e = ie(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Ul(e.value)
  }), t;
}
function xr(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function Kl(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function _u(e) {
  const t = {};
  for (const n in e)
    t[Di(n)] = e[n];
  return t;
}
const Ql = ["top", "bottom"], xu = ["start", "end", "left", "right"];
function ii(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = Jn(Ql, n) ? "start" : Jn(xu, n) ? "top" : "center"), {
    side: Er(n, t),
    align: Er(a, t)
  };
}
function Er(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function Ra(e) {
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
function Da(e) {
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
function Pr(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Ar(e) {
  return Jn(Ql, e.side) ? "y" : "x";
}
class mt {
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
function Jl(e) {
  return Array.isArray(e) ? new mt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function Eu(e) {
  if (e === document.documentElement)
    return visualViewport ? new mt({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new mt({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new mt({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function zi(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), a = n.transform;
  if (a) {
    let i, r, l, o, s;
    if (a.startsWith("matrix3d("))
      i = a.slice(9, -1).split(/, /), r = Number(i[0]), l = Number(i[5]), o = Number(i[12]), s = Number(i[13]);
    else if (a.startsWith("matrix("))
      i = a.slice(7, -1).split(/, /), r = Number(i[0]), l = Number(i[3]), o = Number(i[4]), s = Number(i[5]);
    else
      return new mt(t);
    const u = n.transformOrigin, c = t.x - o - (1 - r) * parseFloat(u), d = t.y - s - (1 - l) * parseFloat(u.slice(u.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, v = l ? t.height / l : e.offsetHeight + 1;
    return new mt({
      x: c,
      y: d,
      width: f,
      height: v
    });
  } else
    return new mt(t);
}
function cn(e, t, n) {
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
const Wn = /* @__PURE__ */ new WeakMap();
function Pu(e, t) {
  Object.keys(t).forEach((n) => {
    if (jl(n)) {
      const a = ql(n), i = Wn.get(e);
      if (t[n] == null)
        i == null || i.forEach((r) => {
          const [l, o] = r;
          l === a && (e.removeEventListener(a, o), i.delete(r));
        });
      else if (!i || ![...i].some((r) => r[0] === a && r[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const r = i || /* @__PURE__ */ new Set();
        r.add([a, t[n]]), Wn.has(e) || Wn.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Au(e, t) {
  Object.keys(t).forEach((n) => {
    if (jl(n)) {
      const a = ql(n), i = Wn.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const sn = 2.4, Tr = 0.2126729, Br = 0.7151522, Or = 0.072175, Iu = 0.55, Tu = 0.58, Bu = 0.57, Ou = 0.62, $n = 0.03, Vr = 1.45, Vu = 5e-4, Lu = 1.25, Nu = 1.25, Ru = 0.078, Lr = 12.82051282051282, Un = 0.06, Du = 1e-3;
function Nr(e, t) {
  const n = (e.r / 255) ** sn, a = (e.g / 255) ** sn, i = (e.b / 255) ** sn, r = (t.r / 255) ** sn, l = (t.g / 255) ** sn, o = (t.b / 255) ** sn;
  let s = n * Tr + a * Br + i * Or, u = r * Tr + l * Br + o * Or;
  if (s <= $n && (s += ($n - s) ** Vr), u <= $n && (u += ($n - u) ** Vr), Math.abs(u - s) < Vu) return 0;
  let c;
  if (u > s) {
    const d = (u ** Iu - s ** Tu) * Lu;
    c = d < Du ? 0 : d < Ru ? d - d * Lr * Un : d - Un;
  } else {
    const d = (u ** Ou - s ** Bu) * Nu;
    c = d > -1e-3 ? 0 : d > -0.078 ? d - d * Lr * Un : d + Un;
  }
  return c * 100;
}
function $t(e) {
  ma(`Vuetify: ${e}`);
}
function eo(e) {
  ma(`Vuetify error: ${e}`);
}
function Mu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, ma(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Fu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], Hu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function $u(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], r = Hu, l = Fu;
  t = r(t / 255), n = r(n / 255), a = r(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = l[o][0] * t + l[o][1] * n + l[o][2] * a;
  return i;
}
function ri(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Uu(e) {
  return ri(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Rr = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, Gu = {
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
  hsl: (e, t, n, a) => Dr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => Dr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsv: (e, t, n, a) => yt({
    h: e,
    s: t,
    v: n,
    a
  }),
  hsva: (e, t, n, a) => yt({
    h: e,
    s: t,
    v: n,
    a
  })
};
function Tt(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && $t(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Rr.test(e)) {
    const {
      groups: t
    } = e.match(Rr), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((r, l) => r.endsWith("%") || // unitless slv are %
    l > 0 && l < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return Gu[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || $t(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && $t(`'${e}' is not a valid hex(a) color`), ao(t);
  } else if (typeof e == "object") {
    if (Kt(e, ["r", "g", "b"]))
      return e;
    if (Kt(e, ["h", "s", "l"]))
      return yt(Wi(e));
    if (Kt(e, ["h", "s", "v"]))
      return yt(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function yt(e) {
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
function Dr(e) {
  return yt(Wi(e));
}
function Tn(e) {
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
function li(e) {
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
function Wi(e) {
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
function to(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function no(e) {
  return to(yt(e));
}
function Gn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function ju(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return `#${[Gn(t), Gn(n), Gn(a), i !== void 0 ? Gn(Math.round(i * 255)) : ""].join("")}`;
}
function ao(e) {
  e = Wu(e);
  let [t, n, a, i] = pu(e, 2).map((r) => parseInt(r, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function zu(e) {
  const t = ao(e);
  return Tn(t);
}
function io(e) {
  return ju(yt(e));
}
function Wu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = kr(kr(e, 6), 8, "F")), e;
}
function Mr(e) {
  const t = Tt(e);
  return $u(t)[1];
}
function qu(e, t) {
  const n = Mr(e), a = Mr(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function Xu(e) {
  const t = Math.abs(Nr(Tt(0), Tt(e)));
  return Math.abs(Nr(Tt(16777215), Tt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Ne(e, t) {
  const n = Rl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function St() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Ne(e).type;
  return Qt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Yu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Ne("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const aa = Symbol.for("vuetify:defaults");
function qi() {
  const e = Pe(aa);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ln(e, t) {
  const n = qi(), a = q(e), i = x(() => {
    if (ke(t == null ? void 0 : t.disabled)) return n.value;
    const l = ke(t == null ? void 0 : t.scoped), o = ke(t == null ? void 0 : t.reset), s = ke(t == null ? void 0 : t.root);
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
  return et(aa, i), i;
}
function Zu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Qt(t)] < "u");
}
function Ku() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : qi();
  const a = Ne("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = x(() => {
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
    const s = Yu(aa, a);
    et(aa, x(() => l.value ? It((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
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
      return pa(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const r = qi();
      if (!r.value) return e._setup(a, i);
      const {
        props: l,
        provideSubDefaults: o
      } = Ku(a, a._as ?? e.name, r), s = e._setup(l, i);
      return o(), s;
    };
  }
  return e;
}
function Q() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Ae)(t);
}
function wa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return Q()({
    name: n ?? Nl(Di(e.replace(/__/g, "-"))),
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
        return In(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (l = r.default) == null ? void 0 : l.call(r));
      };
    }
  });
}
function ro(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const ia = "cubic-bezier(0.4, 0, 0.2, 1)", Qu = "cubic-bezier(0.0, 0, 0.2, 1)", Ju = "cubic-bezier(0.4, 0, 1, 1)";
function lo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? ec(e) : Xi(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function ra(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Xi(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Xi(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function ec(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function tc(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ne(e) {
  const t = Ne("useRender");
  t.render = e;
}
function fn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = na(), a = q();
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
    contentRect: Mi(a)
  };
}
function nn(e, t) {
  let n;
  function a() {
    n = Fi(), n.run(() => t.length ? t(() => {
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
  const r = Ne("useProxiedModel"), l = q(e[t] !== void 0 ? e[t] : n), o = Qt(t), u = o !== t ? x(() => {
    var d, f, v, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(o)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${o}`)));
  }) : x(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  nn(() => !u.value, () => {
    le(() => e[t], (d) => {
      l.value = d;
    });
  });
  const c = x({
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
const oo = Symbol.for("vuetify:locale");
function Bn() {
  const e = Pe(oo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function rt() {
  const e = Pe(oo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const oi = Symbol.for("vuetify:theme"), Re = $({
  theme: String
}, "theme");
function ze(e) {
  Ne("provideTheme");
  const t = Pe(oi, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = D(() => e.theme ?? t.name.value), a = D(() => t.themes.value[n.value]), i = D(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return et(oi, r), r;
}
function nc() {
  Ne("useTheme");
  const e = Pe(oi, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const Me = $({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), ac = $({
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
    props: ac({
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
        const o = a.group ? Hi : tn;
        return In(o, {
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
function so(e, t) {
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
      const l = a.group ? Hi : tn;
      return () => In(l, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, r.default);
    }
  });
}
function uo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = Di(`offset-${n}`);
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
const ic = $({
  target: [Object, Array]
}, "v-dialog-transition"), Ma = /* @__PURE__ */ new WeakMap(), co = Q()({
  name: "VDialogTransition",
  props: ic(),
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
        const l = Hr(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        Ma.set(i, l);
        const f = cn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Qu
        });
        (v = Fr(i)) == null || v.forEach((m) => {
          cn(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: ia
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
        !Ma.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Hr(e.target, i) : l = Ma.get(i);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        cn(i, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: Ju
        }).finished.then(() => r()), (v = Fr(i)) == null || v.forEach((m) => {
          cn(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: ia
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
function Fr(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function Hr(e, t) {
  const n = Jl(e), a = zi(t), [i, r] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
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
tt("fab-transition", "center center", "out-in");
tt("dialog-bottom-transition");
tt("dialog-top-transition");
const $r = tt("fade-transition"), rc = tt("scale-transition");
tt("scroll-x-transition");
tt("scroll-x-reverse-transition");
tt("scroll-y-transition");
tt("scroll-y-reverse-transition");
tt("slide-x-transition");
tt("slide-x-reverse-transition");
const fo = tt("slide-y-transition");
tt("slide-y-reverse-transition");
const lc = so("expand-transition", uo()), vo = so("expand-x-transition", uo("", !0)), oc = $({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), De = Q(!1)({
  name: "VDefaultsProvider",
  props: oc(),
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
    } = lu(e);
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
}), kt = $({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function _t(e) {
  return {
    dimensionStyles: x(() => {
      const n = {}, a = ee(e.height), i = ee(e.maxHeight), r = ee(e.maxWidth), l = ee(e.minHeight), o = ee(e.minWidth), s = ee(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), r != null && (n.maxWidth = r), l != null && (n.minHeight = l), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function sc(e) {
  return {
    aspectStyles: x(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const ho = $({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...ce(),
  ...kt()
}, "VResponsive"), Ur = Q()({
  name: "VResponsive",
  props: ho(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = sc(e), {
      dimensionStyles: i
    } = _t(e);
    return ne(() => {
      var r;
      return _("div", {
        class: j(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([i.value, e.style])
      }, [_("div", {
        class: "v-responsive__sizer",
        style: te(a.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && _("div", {
        class: j(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function Yi(e) {
  return ji(() => {
    const t = Lt(e), n = [], a = {};
    if (t.background)
      if (ri(t.background)) {
        if (a.backgroundColor = t.background, !t.text && Uu(t.background)) {
          const i = Tt(t.background);
          if (i.a == null || i.a === 1) {
            const r = Xu(i);
            a.color = r, a.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (ri(t.text) ? (a.color = t.text, a.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: a
    };
  });
}
function bt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Yi(() => ({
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
  } = Yi(() => ({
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
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return {
    roundedClasses: x(() => {
      const a = ni(e) ? e.value : e.rounded, i = ni(e) ? e.value : e.tile, r = [];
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
const On = $({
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
    component: o = r ? Hi : tn,
    ...s
  } = ai(a) ? a : {};
  let u;
  return ai(a) ? u = J(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = J({
    name: i || !a ? "" : a
  }, l), In(o, u, n);
};
function uc(e, t) {
  if (!Ui) return;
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
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? go(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: l
  }, l.observe(e);
}
function go(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const la = {
  mounted: uc,
  unmounted: go
}, cc = $({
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
  ...ho(),
  ...ce(),
  ...lt(),
  ...On()
}, "VImg"), mo = Q()({
  name: "VImg",
  directives: {
    vIntersect: la
  },
  props: cc(),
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
    } = ot(e), o = Ne("VImg"), s = ie(""), u = q(), c = ie(e.eager ? "loading" : "idle"), d = ie(), f = ie(), v = x(() => e.src && typeof e.src == "object" ? {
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
    le(() => e.src, () => {
      g(c.value !== "idle");
    }), le(m, (S, I) => {
      !S && I && u.value && w(u.value);
    }), mn(() => g());
    function g(S) {
      if (!(e.eager && S) && !(Ui && !S && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const I = new Image();
          I.src = v.value.lazySrc, w(I, null);
        }
        v.value.src && Ue(() => {
          var I;
          n("loadstart", ((I = u.value) == null ? void 0 : I.currentSrc) || v.value.src), setTimeout(() => {
            var B;
            if (!o.isUnmounted)
              if ((B = u.value) != null && B.complete) {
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
    it(() => {
      clearTimeout(p);
    });
    function w(S) {
      let I = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const B = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: N,
          naturalWidth: F
        } = S;
        N || F ? (d.value = F, f.value = N) : !S.complete && c.value === "loading" && I != null ? p = window.setTimeout(B, I) : (S.currentSrc.endsWith(".svg") || S.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      B();
    }
    const k = D(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), C = () => {
      var B;
      if (!v.value.src || c.value === "idle") return null;
      const S = _("img", {
        class: j(["v-img__img", k.value]),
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
      }, null), I = (B = a.sources) == null ? void 0 : B.call(a);
      return E(Bt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [Ge(I ? _("picture", {
          class: "v-img__picture"
        }, [I, S]) : S, [[rn, c.value === "loaded"]])]
      });
    }, P = () => E(Bt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && _("img", {
        class: j(["v-img__img", "v-img__img--preload", k.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), A = () => a.placeholder ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && _("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, R = () => a.error ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && _("div", {
        class: "v-img__error"
      }, [a.error()])]
    }) : null, G = () => e.gradient ? _("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, V = ie(!1);
    {
      const S = le(m, (I) => {
        I && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            V.value = !0;
          });
        }), S());
      });
    }
    return ne(() => {
      const S = Ur.filterProps(e);
      return Ge(E(Ur, J({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !V.value
        }, i.value, l.value, e.class],
        style: [{
          width: ee(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, S, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => _(pe, null, [E(C, null, null), E(P, null, null), E(G, null, null), E(A, null, null), E(R, null, null)]),
        default: a.default
      }), [[la, {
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
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return {
    borderClasses: x(() => {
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
      const n = ni(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function dc() {
  const e = ie(!1);
  return wt(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: D(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: Mi(e)
  };
}
const fc = [null, "default", "comfortable", "compact"], xt = $({
  density: {
    type: String,
    default: "default",
    validator: (e) => fc.includes(e)
  }
}, "density");
function Dt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return {
    densityClasses: D(() => `${t}--density-${e.density}`)
  };
}
const vc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Vn(e, t) {
  return _(pe, null, [e && _("span", {
    key: "overlay",
    class: j(`${t}__overlay`)
  }, null), _("span", {
    key: "underlay",
    class: j(`${t}__underlay`)
  }, null)]);
}
const qt = $({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => vc.includes(e)
  }
}, "variant");
function Ln(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  const n = D(() => {
    const {
      variant: r
    } = Lt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = Yi(() => {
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
const yo = $({
  baseColor: String,
  divided: Boolean,
  ...zt(),
  ...ce(),
  ...xt(),
  ...Nt(),
  ...lt(),
  ...Me(),
  ...Re(),
  ...qt()
}, "VBtnGroup"), Gr = Q()({
  name: "VBtnGroup",
  props: yo(),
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
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        density: D(() => e.density),
        flat: !0,
        variant: D(() => e.variant)
      }
    }), ne(() => E(e.tag, {
      class: j(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, a.value, r.value, i.value, l.value, o.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), Zi = $({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), bo = $({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function po(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = Ne("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Gt();
  et(Symbol.for(`${t.description}:id`), i);
  const r = Pe(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = D(() => e.value), o = x(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: i,
    value: l,
    disabled: o
  }, a), it(() => {
    r.unregister(i);
  });
  const s = x(() => r.isSelected(i)), u = x(() => r.items.value[0].id === i), c = x(() => r.items.value[r.items.value.length - 1].id === i), d = x(() => s.value && [r.selectedClass.value, e.selectedClass]);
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
function Ki(e, t) {
  let n = !1;
  const a = en([]), i = xe(e, "modelValue", [], (f) => f == null ? [] : wo(a, Qe(f)), (f) => {
    const v = gc(a, f);
    return e.multiple ? v : v[0];
  }), r = Ne("useGroup");
  function l(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = pn(g, r == null ? void 0 : r.vnode).indexOf(v);
    ke(m.value) == null && (m.value = h, m.useIndexAsValue = !0), h > -1 ? a.splice(h, 0, m) : a.push(m);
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
  wt(() => {
    s();
  }), it(() => {
    n = !0;
  }), ou(() => {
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
    getItemIndex: (f) => hc(a, f)
  };
  return et(t, d), d;
}
function hc(e, t) {
  const n = wo(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function wo(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((l) => ct(a, l.value)), r = e[a];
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
const So = Symbol.for("vuetify:v-btn-toggle"), mc = $({
  ...yo(),
  ...Zi()
}, "VBtnToggle");
Q()({
  name: "VBtnToggle",
  props: mc(),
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
    } = Ki(e, So);
    return ne(() => {
      const s = Gr.filterProps(e);
      return E(Gr, J({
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
const yc = {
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
}, bc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => In(Sc, {
    ...e,
    class: "mdi"
  })
}, we = [String, Function, Object, Array], pc = Symbol.for("vuetify:icons"), Sa = $({
  icon: {
    type: we
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), jr = Q()({
  name: "VComponentIcon",
  props: Sa(),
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
}), wc = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Sa(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => E(e.tag, J(n, {
      style: null
    }), {
      default: () => [_("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((a) => Array.isArray(a) ? _("path", {
        d: a[0],
        "fill-opacity": a[1]
      }, null) : _("path", {
        d: a
      }, null)) : _("path", {
        d: e.icon
      }, null)])]
    });
  }
});
Ct({
  name: "VLigatureIcon",
  props: Sa(),
  setup(e) {
    return () => E(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const Sc = Ct({
  name: "VClassIcon",
  props: Sa(),
  setup(e) {
    return () => E(e.tag, {
      class: j(e.icon)
    }, null);
  }
}), Cc = (e) => {
  const t = Pe(pc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: x(() => {
      var s;
      const a = Lt(e);
      if (!a) return {
        component: jr
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || $t(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: wc,
          icon: i
        };
      if (typeof i != "string")
        return {
          component: jr,
          icon: i
        };
      const r = Object.keys(t.sets).find((u) => typeof i == "string" && i.startsWith(`${u}:`)), l = r ? i.slice(r.length + 1) : i;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: l
      };
    })
  };
}, kc = ["x-small", "small", "default", "large", "x-large"], Nn = $({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Rn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return ji(() => {
    const n = e.size;
    let a, i;
    return Jn(kc, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ee(n),
      height: ee(n)
    }), {
      sizeClasses: a,
      sizeStyles: i
    };
  });
}
const _c = $({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: we,
  opacity: [String, Number],
  ...ce(),
  ...Nn(),
  ...Me({
    tag: "i"
  }),
  ...Re()
}, "VIcon"), Se = Q()({
  name: "VIcon",
  props: _c(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = ie(), {
      themeClasses: r
    } = nc(), {
      iconData: l
    } = Cc(() => i.value || e.icon), {
      sizeClasses: o
    } = Rn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = bt(() => e.color);
    return ne(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Wl(c).filter((m) => m.type === su && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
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
function Co(e, t) {
  const n = q(), a = ie(!1);
  if (Ui) {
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
const xc = $({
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
  ...Nn(),
  ...Me({
    tag: "div"
  }),
  ...Re()
}, "VProgressCircular"), ko = Q()({
  name: "VProgressCircular",
  props: xc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, r = q(), {
      themeClasses: l
    } = ze(e), {
      sizeClasses: o,
      sizeStyles: s
    } = Rn(e), {
      textColorClasses: u,
      textColorStyles: c
    } = bt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = bt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = Co(), {
      resizeRef: g,
      contentRect: y
    } = fn(), h = D(() => Fe(parseFloat(e.modelValue), 0, 100)), b = D(() => Number(e.width)), p = D(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), w = D(() => a / (1 - b.value / p.value) * 2), k = D(() => b.value / p.value * w.value), C = D(() => ee((100 - h.value) / 100 * i));
    return ft(() => {
      v.value = r.value, g.value = r.value;
    }), ne(() => E(e.tag, {
      ref: r,
      class: j(["v-progress-circular", {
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
      default: () => [_("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${w.value} ${w.value}`
      }, [_("circle", {
        class: j(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": k.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": 0
      }, null), _("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": k.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": C.value
      }, null)]), n.default && _("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: h.value
      })])]
    })), {};
  }
}), zr = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Ca = $({
  location: String
}, "location");
function ka(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = rt();
  return {
    locationStyles: x(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: l
      } = ii(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return r !== "center" && (t ? s[zr[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0), l !== "center" ? t ? s[zr[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0 : (r === "center" ? s.top = s.left = "50%" : s[{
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
const Ec = $({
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
  ...Ca({
    location: "top"
  }),
  ...lt(),
  ...Me(),
  ...Re()
}, "VProgressLinear"), Pc = Q()({
  name: "VProgressLinear",
  props: Ec(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var V;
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
    } = ka(e), {
      textColorClasses: s,
      textColorStyles: u
    } = bt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = Je(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = Je(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: g
    } = Je(() => e.color), {
      roundedClasses: y
    } = ot(e), {
      intersectionRef: h,
      isIntersecting: b
    } = Co(), p = x(() => parseFloat(e.max)), w = x(() => parseFloat(e.height)), k = x(() => Fe(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), C = x(() => Fe(parseFloat(a.value) / p.value * 100, 0, 100)), P = x(() => i.value !== e.reverse), A = x(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), R = Ve && ((V = window.matchMedia) == null ? void 0 : V.call(window, "(forced-colors: active)").matches);
    function G(S) {
      if (!h.value) return;
      const {
        left: I,
        right: B,
        width: N
      } = h.value.getBoundingClientRect(), F = P.value ? N - S.clientX + (B - N) : S.clientX - I;
      a.value = Math.round(F / N * p.value);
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
      default: () => [e.stream && _("div", {
        key: "stream",
        class: j(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [P.value ? "left" : "right"]: ee(-w.value),
          borderTop: `${ee(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ee(w.value / 4)})`,
          width: ee(100 - k.value, "%"),
          "--v-progress-linear-stream-to": ee(w.value * (P.value ? 1 : -1))
        }
      }, null), _("div", {
        class: j(["v-progress-linear__background", R ? void 0 : c.value]),
        style: te([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), _("div", {
        class: j(["v-progress-linear__buffer", R ? void 0 : f.value]),
        style: te([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: ee(k.value, "%")
        }])
      }, null), E(tn, {
        name: A.value
      }, {
        default: () => [e.indeterminate ? _("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((S) => _("div", {
          key: S,
          class: j(["v-progress-linear__indeterminate", S, R ? void 0 : m.value]),
          style: te(g.value)
        }, null))]) : _("div", {
          class: j(["v-progress-linear__determinate", R ? void 0 : m.value]),
          style: te([g.value, {
            width: ee(C.value, "%")
          }])
        }, null)]
      }), n.default && _("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: C.value,
        buffer: k.value
      })])]
    })), {};
  }
}), Qi = $({
  loading: [Boolean, String]
}, "loader");
function Ji(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return {
    loaderClasses: D(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function _o(e, t) {
  var a;
  let {
    slots: n
  } = t;
  return _("div", {
    class: j(`${e.name}__loader`)
  }, [((a = n.default) == null ? void 0 : a.call(n, {
    color: e.color,
    isActive: e.active
  })) || E(Pc, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Ac = ["static", "relative", "fixed", "absolute", "sticky"], er = $({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Ac.includes(e)
    )
  }
}, "position");
function tr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  return {
    positionClasses: D(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Ic() {
  const e = Ne("useRoute");
  return x(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Tc() {
  var e, t;
  return (t = (e = Ne("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function _a(e, t) {
  var c, d;
  const n = ya("RouterLink"), a = D(() => !!(e.href || e.to)), i = x(() => (a == null ? void 0 : a.value) || _r(t, "click") || _r(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = D(() => e.href);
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
    to: D(() => e.to || ""),
    replace: D(() => e.replace)
  }), l = x(() => e.to ? r : void 0), o = Ic(), s = x(() => {
    var f, v, m;
    return l.value ? e.exact ? o.value ? ((m = l.value.isExactActive) == null ? void 0 : m.value) && ct(l.value.route.value.query, o.value.query) : ((v = l.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = l.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), u = x(() => {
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
      "aria-current": D(() => s.value ? "page" : void 0)
    })
  };
}
const xa = $({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Fa = !1;
function Bc(e, t) {
  let n = !1, a, i;
  Ve && (e != null && e.beforeEach) && (Ue(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      Fa ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Fa = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Fa = !1;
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
const si = Symbol("rippleStop"), Vc = 80;
function Wr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function ui(e) {
  return e.constructor.name === "TouchEvent";
}
function xo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Lc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!xo(e)) {
    const f = t.getBoundingClientRect(), v = ui(e) ? e.touches[e.touches.length - 1] : e;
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
}, oa = {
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
    } = Lc(e, t, n), d = `${r * 2}px`;
    i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(a);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), Wr(i, `translate(${o}, ${s}) scale3d(${l},${l},${l})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), Wr(i, `translate(${u}, ${c}) scale3d(1,1,1)`);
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
function Eo(e) {
  return typeof e > "u" || !!e;
}
function Cn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[si])) {
    if (e[si] = !0, ui(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || xo(e), n._ripple.class && (t.class = n._ripple.class), ui(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        oa.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Vc);
    } else
      oa.show(e, n, t);
  }
}
function qr(e) {
  e[si] = !0;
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
    }), oa.hide(t);
  }
}
function Po(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let kn = !1;
function Ao(e) {
  !kn && (e.keyCode === wr.enter || e.keyCode === wr.space) && (kn = !0, Cn(e));
}
function Io(e) {
  kn = !1, Ze(e);
}
function To(e) {
  kn && (kn = !1, Ze(e));
}
function Bo(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = Eo(a);
  if (r || oa.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, ai(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", qr, {
        passive: !0
      }), e.addEventListener("mousedown", qr);
      return;
    }
    e.addEventListener("touchstart", Cn, {
      passive: !0
    }), e.addEventListener("touchend", Ze, {
      passive: !0
    }), e.addEventListener("touchmove", Po, {
      passive: !0
    }), e.addEventListener("touchcancel", Ze), e.addEventListener("mousedown", Cn), e.addEventListener("mouseup", Ze), e.addEventListener("mouseleave", Ze), e.addEventListener("keydown", Ao), e.addEventListener("keyup", Io), e.addEventListener("blur", To), e.addEventListener("dragstart", Ze, {
      passive: !0
    });
  } else !r && n && Oo(e);
}
function Oo(e) {
  e.removeEventListener("mousedown", Cn), e.removeEventListener("touchstart", Cn), e.removeEventListener("touchend", Ze), e.removeEventListener("touchmove", Po), e.removeEventListener("touchcancel", Ze), e.removeEventListener("mouseup", Ze), e.removeEventListener("mouseleave", Ze), e.removeEventListener("keydown", Ao), e.removeEventListener("keyup", Io), e.removeEventListener("dragstart", Ze), e.removeEventListener("blur", To);
}
function Nc(e, t) {
  Bo(e, t, !1);
}
function Rc(e) {
  delete e._ripple, Oo(e);
}
function Dc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Eo(t.oldValue);
  Bo(e, t, n);
}
const nt = {
  mounted: Nc,
  unmounted: Rc,
  updated: Dc
}, Mc = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: So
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
  ...xt(),
  ...kt(),
  ...Nt(),
  ...bo(),
  ...Qi(),
  ...Ca(),
  ...er(),
  ...lt(),
  ...xa(),
  ...Nn(),
  ...Me({
    tag: "button"
  }),
  ...Re(),
  ...qt({
    variant: "elevated"
  })
}, "VBtn"), ht = Q()({
  name: "VBtn",
  props: Mc(),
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
    } = _t(e), {
      elevationClasses: s
    } = Rt(e), {
      loaderClasses: u
    } = Ji(e), {
      locationStyles: c
    } = ka(e), {
      positionClasses: d
    } = tr(e), {
      roundedClasses: f
    } = ot(e), {
      sizeClasses: v,
      sizeStyles: m
    } = Rn(e), g = po(e, e.symbol, !1), y = _a(e, n), h = x(() => {
      var V;
      return e.active !== void 0 ? e.active : y.isLink.value ? (V = y.isActive) == null ? void 0 : V.value : g == null ? void 0 : g.isSelected.value;
    }), b = D(() => h.value ? e.activeColor ?? e.color : e.color), p = x(() => {
      var S, I;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!y.isLink.value || ((S = y.isActive) == null ? void 0 : S.value)) || !g || ((I = y.isActive) == null ? void 0 : I.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: k,
      variantClasses: C
    } = Ln(p), P = x(() => (g == null ? void 0 : g.disabled.value) || e.disabled), A = D(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), R = x(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function G(V) {
      var S;
      P.value || y.isLink.value && (V.metaKey || V.ctrlKey || V.shiftKey || V.button !== 0 || n.target === "_blank") || ((S = y.navigate) == null || S.call(y, V), g == null || g.toggle());
    }
    return Oc(y, g == null ? void 0 : g.select), ne(() => {
      const V = y.isLink.value ? "a" : e.tag, S = !!(e.prependIcon || a.prepend), I = !!(e.appendIcon || a.append), B = !!(e.icon && e.icon !== !0);
      return Ge(E(V, J({
        type: V === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": P.value,
          "v-btn--elevated": A.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, r.value, w.value, l.value, s.value, u.value, d.value, f.value, v.value, C.value, e.class],
        style: [k.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: P.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: G,
        value: R.value
      }, y.linkProps), {
        default: () => {
          var N;
          return [Vn(!0, "v-btn"), !e.icon && S && _("span", {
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
          }, null)]), _("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && B ? E(Se, {
            key: "content-icon",
            icon: e.icon
          }, null) : E(De, {
            key: "content-defaults",
            disabled: !B,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var F;
              return [((F = a.default) == null ? void 0 : F.call(a)) ?? ye(e.text)];
            }
          })]), !e.icon && I && _("span", {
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
          }, null)]), !!e.loading && _("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((N = a.loader) == null ? void 0 : N.call(a)) ?? E(ko, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[nt, !P.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), Fc = $({
  start: Boolean,
  end: Boolean,
  icon: we,
  image: String,
  text: String,
  ...zt(),
  ...ce(),
  ...xt(),
  ...lt(),
  ...Nn(),
  ...Me(),
  ...Re(),
  ...qt({
    variant: "flat"
  })
}, "VAvatar"), an = Q()({
  name: "VAvatar",
  props: Fc(),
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
    } = Ln(e), {
      densityClasses: s
    } = Dt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Rn(e);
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
      }) : e.image ? E(mo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? E(Se, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Vn(!1, "v-avatar")]
    })), {};
  }
}), Hc = $({
  text: String,
  onClick: qe(),
  ...ce(),
  ...Re()
}, "VLabel"), nr = Q()({
  name: "VLabel",
  props: Hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => {
      var a;
      return _("label", {
        class: j(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: te(e.style),
        onClick: e.onClick
      }, [e.text, (a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), Vo = Symbol.for("vuetify:selection-control-group"), Lo = $({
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
  ...xt(),
  ...Re()
}, "SelectionControlGroup"), $c = $({
  ...Lo({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
Q()({
  name: "VSelectionControlGroup",
  props: $c(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), i = Gt(), r = D(() => e.id || `v-selection-control-group-${i}`), l = D(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return et(Vo, {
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
    }), ne(() => {
      var s;
      return _("div", {
        class: j(["v-selection-control-group", {
          "v-selection-control-group--inline": e.inline
        }, e.class]),
        style: te(e.style),
        role: e.type === "radio" ? "radiogroup" : void 0
      }, [(s = n.default) == null ? void 0 : s.call(n)]);
    }), {};
  }
});
const No = $({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...ce(),
  ...Lo()
}, "VSelectionControl");
function Uc(e) {
  const t = Pe(Vo, void 0), {
    densityClasses: n
  } = Dt(e), a = xe(e, "modelValue"), i = x(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = x(() => e.falseValue !== void 0 ? e.falseValue : !1), l = x(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = x({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return l.value ? Qe(v).some((m) => e.valueComparator(m, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const m = v ? i.value : r.value;
      let g = m;
      l.value && (g = v ? [...Qe(a.value), m] : Qe(a.value).filter((y) => !e.valueComparator(y, i.value))), t ? t.modelValue.value = g : a.value = g;
    }
  }), {
    textColorClasses: s,
    textColorStyles: u
  } = bt(() => {
    if (!(e.error || e.disabled))
      return o.value ? e.color : e.baseColor;
  }), {
    backgroundColorClasses: c,
    backgroundColorStyles: d
  } = Je(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = x(() => o.value ? e.trueIcon : e.falseIcon);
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
const Xr = Q()({
  name: "VSelectionControl",
  directives: {
    vRipple: nt
  },
  inheritAttrs: !1,
  props: No(),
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
    } = Uc(e), v = Gt(), m = ie(!1), g = ie(!1), y = q(), h = D(() => e.id || `input-${v}`), b = D(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(P) {
      b.value && (m.value = !0, ta(P.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function w() {
      m.value = !1, g.value = !1;
    }
    function k(P) {
      P.stopPropagation();
    }
    function C(P) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && Ue(() => i.forceUpdate()), o.value = P.target.checked;
    }
    return ne(() => {
      var V, S;
      const P = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [A, R] = zl(n), G = _("input", J({
        ref: y,
        checked: o.value,
        disabled: !!e.disabled,
        id: h.value,
        onBlur: w,
        onFocus: p,
        onInput: C,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: f.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? o.value : void 0
      }, R), null);
      return _("div", J({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": m.value,
          "v-selection-control--focus-visible": g.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, A, {
        style: e.style
      }), [_("div", {
        class: j(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [(V = a.default) == null ? void 0 : V.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), Ge(_("div", {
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
      })) ?? _(pe, null, [l.value && E(Se, {
        key: "icon",
        icon: l.value
      }, null), G])]), [[nt, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), P && E(nr, {
        for: h.value,
        onClick: k
      }, {
        default: () => [P]
      })]);
    }), {
      isFocused: m,
      input: y
    };
  }
}), Gc = $({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: we,
    default: "$checkboxIndeterminate"
  },
  ...No({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), jc = Q()({
  name: "VCheckboxBtn",
  props: Gc(),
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
    const l = D(() => a.value ? e.indeterminateIcon : e.falseIcon), o = D(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ne(() => {
      const s = jt(Xr.filterProps(e), ["modelValue"]);
      return E(Xr, J(s, {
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
function Ro(e) {
  const {
    t
  } = Bn();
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), Xl(s, new PointerEvent("click", d)));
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
const zc = $({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...ce(),
  ...On({
    transition: {
      component: fo,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Wc = Q()({
  name: "VMessages",
  props: zc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = x(() => Qe(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = bt(() => e.color);
    return ne(() => E(Bt, {
      transition: e.transition,
      tag: "div",
      class: j(["v-messages", i.value, e.class]),
      style: te([r.value, e.style])
    }, {
      default: () => [e.active && a.value.map((l, o) => _("div", {
        class: "v-messages__message",
        key: `${o}-${a.value}`
      }, [n.message ? n.message({
        message: l
      }) : l]))]
    })), {};
  }
}), ar = $({
  focused: Boolean,
  "onUpdate:focused": qe()
}, "focus");
function ir(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  const n = xe(e, "focused"), a = D(() => ({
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
const qc = Symbol.for("vuetify:form");
function Do(e) {
  const t = Pe(qc, null);
  return {
    ...t,
    isReadonly: x(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: x(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Xc = Symbol.for("vuetify:rules");
function Yc(e) {
  const t = Pe(Xc, null);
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
  ...ar()
}, "validation");
function Kc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Gt();
  const a = xe(e, "modelValue"), i = x(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Do(e), l = Yc(() => e.rules), o = q([]), s = ie(!0), u = x(() => !!(Qe(a.value === "" ? null : a.value).length || Qe(i.value === "" ? null : i.value).length)), c = x(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? Qe(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = x(() => {
    var C;
    let w = (e.validateOn ?? ((C = r.validateOn) == null ? void 0 : C.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const k = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: k.has("input"),
      blur: k.has("blur") || k.has("input") || k.has("invalid-input"),
      invalidInput: k.has("invalid-input"),
      lazy: k.has("lazy"),
      eager: k.has("eager")
    };
  }), f = x(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = ie(!1), m = x(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = Ne("validation"), y = x(() => e.name ?? ke(n));
  mn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: y.value,
      vm: g,
      validate: p,
      reset: h,
      resetValidation: b
    });
  }), it(() => {
    var w;
    (w = r.unregister) == null || w.call(r, y.value);
  }), wt(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    le(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const w = le(() => e.focused, (k) => {
          k || p(), w();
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
    const k = [];
    v.value = !0;
    for (const C of l.value) {
      if (k.length >= Number(e.maxErrors ?? 1))
        break;
      const A = await (typeof C == "function" ? C : () => C)(i.value);
      if (A !== !0) {
        if (A !== !1 && typeof A != "string") {
          console.warn(`${A} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        k.push(A || "");
      }
    }
    return o.value = k, v.value = !1, s.value = w, o.value;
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
const rr = $({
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
  ...xt(),
  ...pa(kt(), ["maxWidth", "minWidth", "width"]),
  ...Re(),
  ...Zc()
}, "VInput"), sa = Q()({
  name: "VInput",
  props: {
    ...rr()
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
    } = _t(e), {
      themeClasses: o
    } = ze(e), {
      rtlClasses: s
    } = rt(), {
      InputIcon: u
    } = Ro(e), c = Gt(), d = x(() => e.id || `input-${c}`), f = x(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: k,
      validate: C,
      validationClasses: P
    } = Kc(e, "v-input", d), A = x(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: w,
      resetValidation: k,
      validate: C
    })), R = D(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), G = D(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? R.value : e.iconColor;
    }), V = x(() => {
      var S;
      return (S = e.errorMessages) != null && S.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ne(() => {
      var F, Z, re, de;
      const S = !!(a.prepend || e.prependIcon), I = !!(a.append || e.appendIcon), B = V.value.length > 0, N = !e.hideDetails || e.hideDetails === "auto" && (B || !!a.details);
      return _("div", {
        class: j(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, P.value, e.class]),
        style: te([l.value, e.style])
      }, [S && _("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(F = a.prepend) == null ? void 0 : F.call(a, A.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: G.value
      }, null)]), a.default && _("div", {
        class: "v-input__control"
      }, [(Z = a.default) == null ? void 0 : Z.call(a, A.value)]), I && _("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: G.value
      }, null), (re = a.append) == null ? void 0 : re.call(a, A.value)]), N && _("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(Wc, {
        active: B,
        messages: V.value
      }, {
        message: a.message
      }), (de = a.details) == null ? void 0 : de.call(a, A.value)])]);
    }), {
      reset: w,
      resetValidation: k,
      validate: C,
      isValid: b,
      errorMessages: v
    };
  }
}), Qc = Symbol.for("vuetify:display"), Jc = $({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function lr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : St();
  const n = Pe(Qc);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const a = x(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), i = D(() => t ? {
    [`${t}--mobile`]: a.value
  } : {});
  return {
    ...n,
    displayClasses: i,
    mobile: a
  };
}
const ed = Symbol.for("vuetify:goto");
function td() {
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
function nd(e) {
  return or(e) ?? (document.scrollingElement || document.body);
}
function or(e) {
  return typeof e == "string" ? document.querySelector(e) : Ul(e);
}
function Ha(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = or(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function Yr(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", r = It((a == null ? void 0 : a.options) ?? td(), t), l = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : or(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : nd(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = Ha(o, n, l);
  else if (c = Ha(o, n, l) - Ha(s, n, l), r.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += r.offset, c = id(s, c, !!l, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(g) {
    const h = (g - f) / r.duration, b = Math.floor(d + (c - d) * u(Fe(h, 0, 1)));
    if (s[i] = b, h >= 1 && Math.abs(b - s[i]) < 10)
      return v(c);
    if (h > 2)
      return $t("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function ad() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Pe(ed), {
    isRtl: n
  } = rt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: D(() => t.rtl.value || n.value)
  };
  async function i(r, l) {
    return Yr(r, It(e, l), !1, a);
  }
  return i.horizontal = async (r, l) => Yr(r, It(e, l), !0, a), i;
}
function id(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - l), u = 0) : (s = 0, u = i - l) : (s = 0, u = r + -o), Fe(t, s, u);
}
function rd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const r = _n(i, n), l = Mo(i, a, n), o = _n(i, t), s = Fo(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function ld(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = _n(a, n), r = Fo(a, t), l = _n(a, t);
  return r - i / 2 + l / 2;
}
function Zr(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function od(e, t) {
  const n = e ? "clientWidth" : "clientHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Mo(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: i,
    scrollWidth: r
  } = n;
  return e ? t ? r - i + a : a : n.scrollTop;
}
function _n(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Fo(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const sd = Symbol.for("vuetify:v-slide-group"), Ho = $({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: sd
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
  ...Jc({
    mobile: null
  }),
  ...Me(),
  ...Zi({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), Kr = Q()({
  name: "VSlideGroup",
  props: Ho(),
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
    } = lr(e), l = Ki(e, e.symbol), o = ie(!1), s = ie(0), u = ie(0), c = ie(0), d = x(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = fn(), {
      resizeRef: m,
      contentRect: g
    } = fn(), y = ad(), h = x(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[0]) : -1), p = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Ve) {
      let O = -1;
      le(() => [l.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(O), O = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (b.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            k(L, e.centerActive);
          }
        });
      });
    }
    const w = ie(!1);
    function k(O, L) {
      let H = 0;
      L ? H = ld({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : H = rd({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), C(H);
    }
    function C(O) {
      if (!Ve || !f.el) return;
      const L = _n(d.value, f.el), H = Mo(d.value, a.value, f.el);
      if (!(Zr(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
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
    function A(O) {
      if (w.value = !0, !(!o.value || !m.el)) {
        for (const L of O.composedPath())
          for (const H of m.el.children)
            if (H === L) {
              k(H);
              return;
            }
      }
    }
    function R(O) {
      w.value = !1;
    }
    let G = !1;
    function V(O) {
      var L;
      !G && !w.value && !(O.relatedTarget && ((L = m.el) != null && L.contains(O.relatedTarget))) && N(), G = !1;
    }
    function S() {
      G = !0;
    }
    function I(O) {
      if (!m.el) return;
      function L(H) {
        O.preventDefault(), N(H);
      }
      d.value ? O.key === "ArrowRight" ? L(a.value ? "prev" : "next") : O.key === "ArrowLeft" && L(a.value ? "next" : "prev") : O.key === "ArrowDown" ? L("next") : O.key === "ArrowUp" && L("prev"), O.key === "Home" ? L("first") : O.key === "End" && L("last");
    }
    function B(O, L) {
      if (!O) return;
      let H = O;
      do
        H = H == null ? void 0 : H[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while (H != null && H.hasAttribute("disabled"));
      return H;
    }
    function N(O) {
      if (!m.el) return;
      let L;
      if (!O)
        L = ea(m.el)[0];
      else if (O === "next") {
        if (L = B(m.el.querySelector(":focus"), O), !L) return N("first");
      } else if (O === "prev") {
        if (L = B(m.el.querySelector(":focus"), O), !L) return N("last");
      } else O === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = B(L, "next"))) : O === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = B(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function F(O) {
      const L = d.value && a.value ? -1 : 1, H = (O === "prev" ? -L : L) * u.value;
      let Y = s.value + H;
      if (d.value && a.value && f.el) {
        const {
          scrollWidth: W,
          offsetWidth: z
        } = f.el;
        Y += W - z;
      }
      C(Y);
    }
    const Z = x(() => ({
      next: l.next,
      prev: l.prev,
      select: l.select,
      isSelected: l.isSelected
    })), re = x(() => {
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
    }), de = x(() => Math.abs(s.value) > 1), T = x(() => {
      if (!f.value) return !1;
      const O = Zr(d.value, f.el), L = od(d.value, f.el);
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
      onFocus: V
    }, {
      default: () => {
        var O, L, H;
        return [re.value && _("div", {
          key: "prev",
          class: j(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !de.value
          }]),
          onMousedown: S,
          onClick: () => de.value && F("prev")
        }, [((O = n.prev) == null ? void 0 : O.call(n, Z.value)) ?? E($r, null, {
          default: () => [E(Se, {
            icon: a.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), _("div", {
          key: "container",
          ref: f,
          class: "v-slide-group__container",
          onScroll: P
        }, [_("div", {
          ref: m,
          class: "v-slide-group__content",
          onFocusin: A,
          onFocusout: R,
          onKeydown: I
        }, [(L = n.default) == null ? void 0 : L.call(n, Z.value)])]), re.value && _("div", {
          key: "next",
          class: j(["v-slide-group__next", {
            "v-slide-group__next--disabled": !T.value
          }]),
          onMousedown: S,
          onClick: () => T.value && F("next")
        }, [((H = n.next) == null ? void 0 : H.call(n, Z.value)) ?? E($r, null, {
          default: () => [E(Se, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: F,
      scrollOffset: s,
      focus: N,
      hasPrev: de,
      hasNext: T
    };
  }
}), $o = Symbol.for("vuetify:v-chip-group"), ud = $({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: ct
  },
  ...Ho(),
  ...ce(),
  ...Zi({
    selectedClass: "v-chip--selected"
  }),
  ...Me(),
  ...Re(),
  ...qt({
    variant: "tonal"
  })
}, "VChipGroup");
Q()({
  name: "VChipGroup",
  props: ud(),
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
    } = Ki(e, $o);
    return ln({
      VChip: {
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        disabled: D(() => e.disabled),
        filter: D(() => e.filter),
        variant: D(() => e.variant)
      }
    }), ne(() => {
      const u = Kr.filterProps(e);
      return E(Kr, J(u, {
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
const cd = $({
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
  ...xt(),
  ...Nt(),
  ...bo(),
  ...lt(),
  ...xa(),
  ...Nn(),
  ...Me({
    tag: "span"
  }),
  ...Re(),
  ...qt({
    variant: "tonal"
  })
}, "VChip"), dd = Q()({
  name: "VChip",
  directives: {
    vRipple: nt
  },
  props: cd(),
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
    } = Bn(), {
      borderClasses: l
    } = Wt(e), {
      densityClasses: o
    } = Dt(e), {
      elevationClasses: s
    } = Rt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c
    } = Rn(e), {
      themeClasses: d
    } = ze(e), f = xe(e, "modelValue"), v = po(e, $o, !1), m = _a(e, n), g = D(() => e.link !== !1 && m.isLink.value), y = x(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = D(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(P) {
        P.preventDefault(), P.stopPropagation(), f.value = !1, a("click:close", P);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: w
    } = Ln(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function k(P) {
      var A;
      a("click", P), y.value && ((A = m.navigate) == null || A.call(m, P), v == null || v.toggle());
    }
    function C(P) {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), k(P));
    }
    return () => {
      var B;
      const P = m.isLink.value ? "a" : e.tag, A = !!(e.appendIcon || e.appendAvatar), R = !!(A || i.append), G = !!(i.close || e.closable), V = !!(i.filter || e.filter) && v, S = !!(e.prependIcon || e.prependAvatar), I = !!(S || i.prepend);
      return f.value && Ge(E(P, J({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": V,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((B = m.isActive) == null ? void 0 : B.value)
        }, d.value, l.value, b.value, o.value, s.value, u.value, c.value, w.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: k,
        onKeydown: y.value && !g.value && C
      }, m.linkProps), {
        default: () => {
          var N;
          return [Vn(y.value, "v-chip"), V && E(vo, {
            key: "filter"
          }, {
            default: () => [Ge(_("div", {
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
          }), I && _("div", {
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
          }, i.prepend) : _(pe, null, [e.prependIcon && E(Se, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && E(an, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), _("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((N = i.default) == null ? void 0 : N.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ye(e.text)]), R && _("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? E(De, {
            key: "append-defaults",
            disabled: !A,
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
          }, i.append) : _(pe, null, [e.appendIcon && E(Se, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), G && _("button", J({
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
}), ci = Symbol.for("vuetify:list");
function Uo() {
  const e = Pe(ci, {
    hasPrepend: ie(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: ie(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return et(ci, t), e;
}
function Go() {
  return Pe(ci, null);
}
const sr = (e) => {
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
}, jo = (e) => {
  const t = sr(e);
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
}, fd = (e) => {
  const t = sr(e);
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
}, vd = (e) => {
  const t = jo(e);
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
}, hd = {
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
}, zo = {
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
  open: zo.open,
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
}, ur = (e) => {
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
}, Wo = (e) => {
  const t = ur(e);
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
}, md = (e) => {
  const t = ur(e);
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
}, yd = (e) => {
  const t = Wo(e);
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
}, qo = (e) => {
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
        const d = l.get(c), f = d.every((m) => r.get(Be(m)) === "on"), v = d.every((m) => !r.has(Be(m)) || r.get(Be(m)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Be(o.get(c));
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
}, bd = (e) => {
  const t = qo(e);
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
}, xn = Symbol.for("vuetify:nested"), Xo = {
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
}, pd = $({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), wd = (e) => {
  let t = !1;
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = xe(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = x(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return fd(e.mandatory);
      case "single-leaf":
        return vd(e.mandatory);
      case "independent":
        return sr(e.mandatory);
      case "single-independent":
      default:
        return jo(e.mandatory);
    }
  }), l = x(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return yd(e.mandatory);
      case "leaf":
        return md(e.mandatory);
      case "independent":
        return ur(e.mandatory);
      case "single-independent":
        return Wo(e.mandatory);
      case "trunk":
        return bd(e.mandatory);
      case "classic":
      default:
        return qo(e.mandatory);
    }
  }), o = x(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return gd;
      case "single":
        return hd;
      case "multiple":
      default:
        return zo;
    }
  }), s = xe(e, "activated", e.activated, (m) => r.value.in(m, n.value, a.value), (m) => r.value.out(m, n.value, a.value)), u = xe(e, "selected", e.selected, (m) => l.value.in(m, n.value, a.value), (m) => l.value.out(m, n.value, a.value));
  it(() => {
    t = !0;
  });
  function c(m) {
    const g = [];
    let y = m;
    for (; y != null; )
      g.unshift(y), y = a.value.get(y);
    return g;
  }
  const d = Ne("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: ie(),
    root: {
      opened: i,
      activatable: D(() => e.activatable),
      selectable: D(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: x(() => {
        const m = [];
        for (const [g, y] of u.value.entries())
          y === "on" && m.push(g);
        return m;
      }),
      register: (m, g, y) => {
        if (f.has(m)) {
          const h = c(m).map(String).join(" -> "), b = c(g).concat(m).map(String).join(" -> ");
          eo(`Multiple nodes with the same ID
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
  return et(xn, v), v.root;
}, Yo = (e, t) => {
  const n = Pe(xn, Xo), a = Symbol("nested item"), i = x(() => Lt(e) ?? a), r = {
    ...n,
    id: i,
    open: (l, o) => n.root.open(i.value, l, o),
    openOnSelect: (l, o) => n.root.openOnSelect(i.value, l, o),
    isOpen: x(() => n.root.opened.value.has(i.value)),
    parent: x(() => n.root.parents.value.get(i.value)),
    activate: (l, o) => n.root.activate(i.value, l, o),
    isActivated: x(() => n.root.activated.value.has(Be(i.value))),
    select: (l, o) => n.root.select(i.value, l, o),
    isSelected: x(() => n.root.selected.value.get(Be(i.value)) === "on"),
    isIndeterminate: x(() => n.root.selected.value.get(Be(i.value)) === "indeterminate"),
    isLeaf: x(() => !n.root.children.value.get(i.value)),
    isGroupActivator: n.isGroupActivator
  };
  return mn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), it(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && et(xn, r), r;
}, Sd = () => {
  const e = Pe(xn, Xo);
  et(xn, {
    ...e,
    isGroupActivator: !0
  });
}, Cd = Ct({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Sd(), () => {
      var a;
      return (a = n.default) == null ? void 0 : a.call(n);
    };
  }
}), kd = $({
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
}, "VListGroup"), Qr = Q()({
  name: "VListGroup",
  props: kd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: a,
      open: i,
      id: r
    } = Yo(() => e.value, !0), l = x(() => `v-list-group--id-${String(r.value)}`), o = Go(), {
      isBooted: s
    } = dc();
    function u(v) {
      var m;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = v.target) == null ? void 0 : m.tagName) && i(!a.value, v);
    }
    const c = x(() => ({
      onClick: u,
      class: "v-list-group__header",
      id: l.value
    })), d = x(() => a.value ? e.collapseIcon : e.expandIcon), f = x(() => ({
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
      }), E(Bt, {
        transition: {
          component: lc
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [Ge(_("div", {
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
}), _d = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VListItemSubtitle"), xd = Q()({
  name: "VListItemSubtitle",
  props: _d(),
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
}), Ed = wa("v-list-item-title"), Pd = $({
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
  ...xt(),
  ...kt(),
  ...Nt(),
  ...lt(),
  ...xa(),
  ...Me(),
  ...Re(),
  ...qt({
    variant: "text"
  })
}, "VListItem"), En = Q()({
  name: "VListItem",
  directives: {
    vRipple: nt
  },
  props: Pd(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const r = _a(e, n), l = x(() => e.value === void 0 ? r.href.value : e.value), {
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
    } = Yo(l, !1), b = Go(), p = x(() => {
      var Y;
      return e.active !== !1 && (e.active || ((Y = r.isActive) == null ? void 0 : Y.value) || (m.activatable.value ? s.value : d.value));
    }), w = D(() => e.link !== !1 && r.isLink.value), k = x(() => !!b && (m.selectable.value || m.activatable.value || e.value != null)), C = x(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || k.value)), P = D(() => e.rounded || e.nav), A = D(() => e.color ?? e.activeColor), R = D(() => ({
      color: p.value ? A.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var Y;
      return (Y = r.isActive) == null ? void 0 : Y.value;
    }, (Y) => {
      Y && G();
    }), mn(() => {
      var Y;
      (Y = r.isActive) != null && Y.value && G();
    });
    function G() {
      g.value != null && m.open(g.value, !0), y(!0);
    }
    const {
      themeClasses: V
    } = ze(e), {
      borderClasses: S
    } = Wt(e), {
      colorClasses: I,
      colorStyles: B,
      variantClasses: N
    } = Ln(R), {
      densityClasses: F
    } = Dt(e), {
      dimensionStyles: Z
    } = _t(e), {
      elevationClasses: re
    } = Rt(e), {
      roundedClasses: de
    } = ot(P), T = D(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = x(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(Y) {
      var W, z;
      i("click", Y), !["INPUT", "TEXTAREA"].includes((W = Y.target) == null ? void 0 : W.tagName) && C.value && ((z = r.navigate) == null || z.call(r, Y), !v && (m.activatable.value ? o(!s.value, Y) : (m.selectable.value || e.value != null) && u(!d.value, Y)));
    }
    function H(Y) {
      const W = Y.target;
      ["INPUT", "TEXTAREA"].includes(W.tagName) || (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), Y.target.dispatchEvent(new MouseEvent("click", Y)));
    }
    return ne(() => {
      const Y = w.value ? "a" : e.tag, W = a.title || e.title != null, z = a.subtitle || e.subtitle != null, U = !!(e.appendAvatar || e.appendIcon), se = !!(U || a.append), fe = !!(e.prependAvatar || e.prependIcon), Ie = !!(fe || a.prepend);
      return b == null || b.updateHasPrepend(Ie), e.activeColor && Mu("active-color", ["color", "base-color"]), Ge(E(Y, J({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": C.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ie && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, V.value, S.value, I.value, F.value, re.value, T.value, de.value, N.value, e.class],
        style: [B.value, Z.value, e.style],
        tabindex: C.value ? b ? -2 : 0 : void 0,
        "aria-selected": k.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: C.value && !w.value && H
      }, r.linkProps), {
        default: () => {
          var Ce;
          return [Vn(C.value || p.value, "v-list-item"), Ie && _("div", {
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
          }) : _(pe, null, [e.prependAvatar && E(an, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && E(Se, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)]), _("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [W && E(Ed, {
            key: "title"
          }, {
            default: () => {
              var ve;
              return [((ve = a.title) == null ? void 0 : ve.call(a, {
                title: e.title
              })) ?? ye(e.title)];
            }
          }), z && E(xd, {
            key: "subtitle"
          }, {
            default: () => {
              var ve;
              return [((ve = a.subtitle) == null ? void 0 : ve.call(a, {
                subtitle: e.subtitle
              })) ?? ye(e.subtitle)];
            }
          }), (Ce = a.default) == null ? void 0 : Ce.call(a, O.value)]), se && _("div", {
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
          }) : _(pe, null, [e.appendIcon && E(Se, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[nt, C.value && e.ripple]]);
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
}), Ad = $({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ce(),
  ...Me()
}, "VListSubheader"), Id = Q()({
  name: "VListSubheader",
  props: Ad(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: a,
      textColorStyles: i
    } = bt(() => e.color);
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
          return [r && _("div", {
            class: "v-list-subheader__text"
          }, [((l = n.default) == null ? void 0 : l.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), Td = $({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ce(),
  ...Re()
}, "VDivider"), Bd = Q()({
  name: "VDivider",
  props: Td(),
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
    } = bt(() => e.color), o = x(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = ee(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = ee(e.thickness)), s;
    });
    return ne(() => {
      const s = _("hr", {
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
      return a.default ? _("div", {
        class: j(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [s, _("div", {
        class: "v-divider__content"
      }, [a.default()]), s]) : s;
    }), {};
  }
}), Od = $({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), Zo = Q()({
  name: "VListChildren",
  props: Od(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Uo(), () => {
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
        }, d = Qr.filterProps(o);
        return l ? E(Qr, J({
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
            }) : E(En, y, c);
          },
          default: () => E(Zo, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(En, J(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), Ko = $({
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
function di(e, t) {
  const n = vt(t, e.itemTitle, t), a = vt(t, e.itemValue, n), i = vt(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? jt(t, ["children"]) : t : void 0 : vt(t, e.itemProps), l = {
    title: n,
    value: a,
    ...r
  };
  return {
    title: String(l.title ?? ""),
    value: l.value,
    props: l,
    children: Array.isArray(i) ? Qo(e, i) : void 0,
    raw: t
  };
}
function Qo(e, t) {
  const n = pa(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(di(n, i));
  return a;
}
function Vd(e) {
  const t = x(() => Qo(e, e.items)), n = x(() => t.value.some((o) => o.value === null)), a = ie(/* @__PURE__ */ new Map()), i = ie([]);
  ft(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (Kl(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function r(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || ct, g = pa(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        y.push(di(g, h));
        continue;
      }
      const b = s.get(h);
      if (v || !b) {
        for (const p of v ? u : c)
          if (m(h, p.value)) {
            y.push(p);
            continue e;
          }
        y.push(di(g, h));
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
function Ld(e, t) {
  const n = vt(t, e.itemType, "item"), a = Kl(t) ? t : vt(t, e.itemTitle), i = vt(t, e.itemValue, void 0), r = vt(t, e.itemChildren), l = e.itemProps === !0 ? jt(t, ["children"]) : vt(t, e.itemProps), o = {
    title: a,
    value: i,
    ...l
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && r ? Jo(e, r) : void 0,
    raw: t
  };
}
function Jo(e, t) {
  const n = [];
  for (const a of t)
    n.push(Ld(e, a));
  return n;
}
function Nd(e) {
  return {
    items: x(() => Jo(e, e.items))
  };
}
const Rd = $({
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
  ...pd({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...zt(),
  ...ce(),
  ...xt(),
  ...kt(),
  ...Nt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...Ko(),
  ...lt(),
  ...Me(),
  ...Re(),
  ...qt({
    variant: "text"
  })
}, "VList"), es = Q()({
  name: "VList",
  props: Rd(),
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
    } = Nd(e), {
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
    } = _t(e), {
      elevationClasses: c
    } = Rt(e), {
      roundedClasses: d
    } = ot(e), {
      children: f,
      open: v,
      parents: m,
      select: g,
      getPath: y
    } = wd(e), h = D(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = D(() => e.activeColor), p = D(() => e.baseColor), w = D(() => e.color);
    Uo(), ln({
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
    const k = ie(!1), C = q();
    function P(I) {
      k.value = !0;
    }
    function A(I) {
      k.value = !1;
    }
    function R(I) {
      var B;
      !k.value && !(I.relatedTarget && ((B = C.value) != null && B.contains(I.relatedTarget))) && S();
    }
    function G(I) {
      const B = I.target;
      if (!(!C.value || ["INPUT", "TEXTAREA"].includes(B.tagName))) {
        if (I.key === "ArrowDown")
          S("next");
        else if (I.key === "ArrowUp")
          S("prev");
        else if (I.key === "Home")
          S("first");
        else if (I.key === "End")
          S("last");
        else
          return;
        I.preventDefault();
      }
    }
    function V(I) {
      k.value = !0;
    }
    function S(I) {
      if (C.value)
        return Sn(C.value, I);
    }
    return ne(() => E(e.tag, {
      ref: C,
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
      onFocusout: A,
      onFocus: R,
      onKeydown: G,
      onMousedown: V
    }, {
      default: () => [E(Zo, {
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
function $a(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function Dd(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function Jr(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: a
    } = e, i = a === "left" ? 0 : a === "center" ? t.width / 2 : a === "right" ? t.width : a, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return $a({
      x: i,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, r = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return $a({
      x: i,
      y: r
    }, t);
  }
  return $a({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const ts = {
  static: Hd,
  // specific viewport position, usually centered
  connected: Ud
  // connected to a certain element
}, Md = $({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in ts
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
function Fd(e, t) {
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
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = ts[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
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
function Hd() {
}
function $d(e, t) {
  const n = zi(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Ud(e, t, n) {
  (Array.isArray(e.target.value) || tc(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: i,
    preferredOrigin: r
  } = ji(() => {
    const h = ii(t.location, e.isRtl.value), b = t.origin === "overlap" ? h : t.origin === "auto" ? Ra(h) : ii(t.origin, e.isRtl.value);
    return h.side === b.side && h.align === Da(b).align ? {
      preferredAnchor: Pr(h),
      preferredOrigin: Pr(b)
    } : {
      preferredAnchor: h,
      preferredOrigin: b
    };
  }), [l, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((h) => x(() => {
    const b = parseFloat(t[h]);
    return isNaN(b) ? 1 / 0 : b;
  })), c = x(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const h = t.offset.split(" ").map(parseFloat);
      return h.length < 2 && h.push(0), h;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const v = new wu(4), m = new ResizeObserver(() => {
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
    let [p, w] = h, [k, C] = b;
    k && !Array.isArray(k) && m.unobserve(k), p && !Array.isArray(p) && m.observe(p), C && m.unobserve(C), w && m.observe(w);
  }, {
    immediate: !0
  }), Ye(() => {
    m.disconnect();
  });
  let g = new mt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function y() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = Jl(e.target.value));
    const h = $d(e.contentEl.value, e.isRtl.value), b = ra(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = b.reduce((I, B) => {
      const N = Eu(B);
      return I ? new mt({
        x: Math.max(I.left, N.left),
        y: Math.max(I.top, N.top),
        width: Math.min(I.right, N.right) - Math.max(I.left, N.left),
        height: Math.min(I.bottom, N.bottom) - Math.max(I.top, N.top)
      }) : N;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let k = {
      anchor: i.value,
      origin: r.value
    };
    function C(I) {
      const B = new mt(h), N = Jr(I.anchor, g), F = Jr(I.origin, B);
      let {
        x: Z,
        y: re
      } = Dd(N, F);
      switch (I.anchor.side) {
        case "top":
          re -= c.value[0];
          break;
        case "bottom":
          re += c.value[0];
          break;
        case "left":
          Z -= c.value[0];
          break;
        case "right":
          Z += c.value[0];
          break;
      }
      switch (I.anchor.align) {
        case "top":
          re -= c.value[1];
          break;
        case "bottom":
          re += c.value[1];
          break;
        case "left":
          Z -= c.value[1];
          break;
        case "right":
          Z += c.value[1];
          break;
      }
      return B.x += Z, B.y += re, B.width = Math.min(B.width, s.value), B.height = Math.min(B.height, u.value), {
        overflows: Ir(B, w),
        x: Z,
        y: re
      };
    }
    let P = 0, A = 0;
    const R = {
      x: 0,
      y: 0
    }, G = {
      x: !1,
      y: !1
    };
    let V = -1;
    for (; ; ) {
      if (V++ > 10) {
        eo("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: I,
        y: B,
        overflows: N
      } = C(k);
      P += I, A += B, h.x += I, h.y += B;
      {
        const F = Ar(k.anchor), Z = N.x.before || N.x.after, re = N.y.before || N.y.after;
        let de = !1;
        if (["x", "y"].forEach((T) => {
          if (T === "x" && Z && !G.x || T === "y" && re && !G.y) {
            const O = {
              anchor: {
                ...k.anchor
              },
              origin: {
                ...k.origin
              }
            }, L = T === "x" ? F === "y" ? Da : Ra : F === "y" ? Ra : Da;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: H
            } = C(O);
            (H[T].before <= N[T].before && H[T].after <= N[T].after || H[T].before + H[T].after < (N[T].before + N[T].after) / 2) && (k = O, de = G[T] = !0);
          }
        }), de) continue;
      }
      N.x.before && (P += N.x.before, h.x += N.x.before), N.x.after && (P -= N.x.after, h.x -= N.x.after), N.y.before && (A += N.y.before, h.y += N.y.before), N.y.after && (A -= N.y.after, h.y -= N.y.after);
      {
        const F = Ir(h, w);
        R.x = w.width - F.x.before - F.x.after, R.y = w.height - F.y.before - F.y.after, P += F.x.before, h.x += F.x.before, A += F.y.before, h.y += F.y.before;
      }
      break;
    }
    const S = Ar(k.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${k.anchor.side} ${k.anchor.align}`,
      transformOrigin: `${k.origin.side} ${k.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ee(Ua(A)),
      left: e.isRtl.value ? void 0 : ee(Ua(P)),
      right: e.isRtl.value ? ee(Ua(-P)) : void 0,
      minWidth: ee(S === "y" ? Math.min(l.value, g.width) : l.value),
      maxWidth: ee(el(Fe(R.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ee(el(Fe(R.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: R,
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
function Ua(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function el(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let fi = !0;
const ua = [];
function Gd(e) {
  !fi || ua.length ? (ua.push(e), vi()) : (fi = !1, e(), vi());
}
let tl = -1;
function vi() {
  cancelAnimationFrame(tl), tl = requestAnimationFrame(() => {
    const e = ua.shift();
    e && e(), ua.length ? vi() : fi = !0;
  });
}
const qn = {
  none: null,
  close: Wd,
  block: qd,
  reposition: Xd
}, jd = $({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in qn
  }
}, "VOverlay-scroll-strategies");
function zd(e, t) {
  if (!Ve) return;
  let n;
  ft(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Fi(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = qn[e.scrollStrategy]) == null || a.call(qn, t, e, n);
    }));
  }), Ye(() => {
    n == null || n.stop();
  });
}
function Wd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  ns(e.targetEl.value ?? e.contentEl.value, t);
}
function qd(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...ra(e.targetEl.value, t.contained ? n : void 0), ...ra(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Xi(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ee(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ee(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ee(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ye(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Xd(e, t, n) {
  let a = !1, i = -1, r = -1;
  function l(o) {
    Gd(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      ns(e.targetEl.value ?? e.contentEl.value, (o) => {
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
function ns(e, t) {
  const n = [document, ...ra(e)];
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
const hi = Symbol.for("vuetify:v-menu"), Yd = $({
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
      n = Cu(o, () => {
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
const Kd = $({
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
  ...Yd()
}, "VOverlay-activator");
function Qd(e, t) {
  let {
    isActive: n,
    isTop: a,
    contentEl: i
  } = t;
  const r = Ne("useActivator"), l = q();
  let o = !1, s = !1, u = !0;
  const c = x(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = x(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Zd(e, (A) => {
    A === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== A && (u = !0), n.value = A);
  }), m = q(), g = {
    onClick: (A) => {
      A.stopPropagation(), l.value = A.currentTarget || A.target, n.value || (m.value = [A.clientX, A.clientY]), n.value = !n.value;
    },
    onMouseenter: (A) => {
      var R;
      (R = A.sourceCapabilities) != null && R.firesTouchEvents || (o = !0, l.value = A.currentTarget || A.target, f());
    },
    onMouseleave: (A) => {
      o = !1, v();
    },
    onFocus: (A) => {
      ta(A.target, ":focus-visible") !== !1 && (s = !0, A.stopPropagation(), l.value = A.currentTarget || A.target, f());
    },
    onBlur: (A) => {
      s = !1, A.stopPropagation(), v();
    }
  }, y = x(() => {
    const A = {};
    return d.value && (A.onClick = g.onClick), e.openOnHover && (A.onMouseenter = g.onMouseenter, A.onMouseleave = g.onMouseleave), c.value && (A.onFocus = g.onFocus, A.onBlur = g.onBlur), A;
  }), h = x(() => {
    const A = {};
    if (e.openOnHover && (A.onMouseenter = () => {
      o = !0, f();
    }, A.onMouseleave = () => {
      o = !1, v();
    }), c.value && (A.onFocusin = () => {
      s = !0, f();
    }, A.onFocusout = () => {
      s = !1, v();
    }), e.closeOnContentClick) {
      const R = Pe(hi, null);
      A.onClick = () => {
        n.value = !1, R == null || R.closeParents();
      };
    }
    return A;
  }), b = x(() => {
    const A = {};
    return e.openOnHover && (A.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, A.onMouseleave = () => {
      o = !1, v();
    }), A;
  });
  le(a, (A) => {
    var R;
    A && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((R = i.value) != null && R.contains(document.activeElement)) && (n.value = !1);
  }), le(n, (A) => {
    A || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = na();
  ft(() => {
    p.value && Ue(() => {
      l.value = p.el;
    });
  });
  const w = na(), k = x(() => e.target === "cursor" && m.value ? m.value : w.value ? w.el : as(e.target, r) || l.value), C = x(() => Array.isArray(k.value) ? void 0 : k.value);
  let P;
  return le(() => !!e.activator, (A) => {
    A && Ve ? (P = Fi(), P.run(() => {
      Jd(e, r, {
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
    target: k,
    targetEl: C,
    targetRef: w,
    activatorEvents: y,
    contentEvents: h,
    scrimEvents: b
  };
}
function Jd(e, t, n) {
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
    s && Pu(s, J(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Au(s, J(i.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = as(s, t);
    return a.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, a.value;
  }
}
function as(e, t) {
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
function ef() {
  if (!Ve) return ie(!1);
  const {
    ssr: e
  } = lr();
  if (e) {
    const t = ie(!1);
    return wt(() => {
      t.value = !0;
    }), t;
  } else
    return ie(!0);
}
const tf = $({
  eager: Boolean
}, "lazy");
function nf(e, t) {
  const n = ie(!1), a = D(() => n.value || e.eager || t.value);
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
function cr() {
  const t = Ne("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const nl = Symbol.for("vuetify:stack"), bn = en([]);
function af(e, t, n) {
  const a = Ne("useStack"), i = !n, r = Pe(nl, void 0), l = en({
    activeChildren: /* @__PURE__ */ new Set()
  });
  et(nl, l);
  const o = ie(Number(Lt(t)));
  nn(e, () => {
    var d;
    const c = (d = bn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Lt(t)), i && bn.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Ye(() => {
      if (i) {
        const f = Be(bn).findIndex((v) => v[0] === a.uid);
        bn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = ie(!0);
  i && ft(() => {
    var d;
    const c = ((d = bn.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = D(() => !l.activeChildren.size);
  return {
    globalTop: Mi(s),
    localTop: u,
    stackStyles: D(() => ({
      zIndex: o.value
    }))
  };
}
function rf(e) {
  return {
    teleportTarget: x(() => {
      const n = e();
      if (n === !0 || !Ve) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        ma(`Unable to locate target ${n}`);
        return;
      }
      let i = [...a.children].find((r) => r.matches(".v-overlay-container"));
      return i || (i = document.createElement("div"), i.className = "v-overlay-container", a.appendChild(i)), i;
    })
  };
}
function lf() {
  return !0;
}
function is(e, t, n) {
  if (!e || rs(e, n) === !1) return !1;
  const a = ro(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((r) => r == null ? void 0 : r.contains(e.target));
}
function rs(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || lf)(e);
}
function of(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && is(e, t, n) && setTimeout(() => {
    rs(e, n) && a && a(e);
  }, 0);
}
function al(e, t) {
  const n = ro(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const il = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => of(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = is(i, e, t);
    };
    al(e, (i) => {
      i.addEventListener("click", n, !0), i.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: a
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (al(e, (n) => {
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
function sf(e) {
  const {
    modelValue: t,
    color: n,
    ...a
  } = e;
  return E(tn, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && _("div", J({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const dr = $({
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
  ...Kd(),
  ...ce(),
  ...kt(),
  ...tf(),
  ...Md(),
  ...jd(),
  ...Re(),
  ...On()
}, "VOverlay"), ca = Q()({
  name: "VOverlay",
  directives: {
    vClickOutside: il
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...dr()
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
    const r = Ne("VOverlay"), l = q(), o = q(), s = q(), u = xe(e, "modelValue"), c = x({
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
      hasContent: m,
      onAfterLeave: g
    } = nf(e, c), y = Je(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = af(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: k,
      target: C,
      targetEl: P,
      targetRef: A,
      activatorEvents: R,
      contentEvents: G,
      scrimEvents: V
    } = Qd(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: S
    } = rf(() => {
      var fe, Ie, Ce;
      const U = e.attach || e.contained;
      if (U) return U;
      const se = ((fe = w == null ? void 0 : w.value) == null ? void 0 : fe.getRootNode()) || ((Ce = (Ie = r.proxy) == null ? void 0 : Ie.$el) == null ? void 0 : Ce.getRootNode());
      return se instanceof ShadowRoot ? se : !1;
    }), {
      dimensionStyles: I
    } = _t(e), B = ef(), {
      scopeId: N
    } = cr();
    le(() => e.disabled, (U) => {
      U && (c.value = !1);
    });
    const {
      contentStyles: F,
      updateLocation: Z
    } = Fd(e, {
      isRtl: v,
      contentEl: s,
      target: C,
      isActive: c
    });
    zd(e, {
      root: l,
      contentEl: s,
      targetEl: P,
      isActive: c,
      updateLocation: Z
    });
    function re(U) {
      i("click:outside", U), e.persistent ? Y() : c.value = !1;
    }
    function de(U) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || U.target === o.value || U instanceof MouseEvent && U.shadowTarget === o.value);
    }
    Ve && le(c, (U) => {
      U ? window.addEventListener("keydown", T) : window.removeEventListener("keydown", T);
    }, {
      immediate: !0
    }), it(() => {
      Ve && window.removeEventListener("keydown", T);
    });
    function T(U) {
      var se, fe, Ie;
      U.key === "Escape" && h.value && ((se = s.value) != null && se.contains(document.activeElement) || i("keydown", U), e.persistent ? Y() : (c.value = !1, (fe = s.value) != null && fe.contains(document.activeElement) && ((Ie = w.value) == null || Ie.focus())));
    }
    function O(U) {
      U.key === "Escape" && !h.value || i("keydown", U);
    }
    const L = Tc();
    nn(() => e.closeOnBack, () => {
      Bc(L, (U) => {
        h.value && c.value ? (U(!1), e.persistent ? Y() : c.value = !1) : U();
      });
    });
    const H = q();
    le(() => c.value && (e.absolute || e.contained) && S.value == null, (U) => {
      if (U) {
        const se = lo(l.value);
        se && se !== document.scrollingElement && (H.value = se.scrollTop);
      }
    });
    function Y() {
      e.noClickAnimation || s.value && cn(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: ia
      });
    }
    function W() {
      i("afterEnter");
    }
    function z() {
      g(), i("afterLeave");
    }
    return ne(() => {
      var U;
      return _(pe, null, [(U = n.activator) == null ? void 0 : U.call(n, {
        isActive: c.value,
        targetRef: A,
        props: J({
          ref: k
        }, R.value, e.activatorProps)
      }), B.value && m.value && E(uu, {
        disabled: !S.value,
        to: S.value
      }, {
        default: () => [_("div", J({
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
        }, N, a), [E(sf, J({
          color: y,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, V.value), null), E(Bt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: C.value,
          onAfterEnter: W,
          onAfterLeave: z
        }, {
          default: () => {
            var se;
            return [Ge(_("div", J({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [I.value, F.value]
            }, G.value, e.contentProps), [(se = n.default) == null ? void 0 : se.call(n, {
              isActive: c
            })]), [[rn, c.value], [il, {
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
      target: C,
      animateClick: Y,
      contentEl: s,
      globalTop: h,
      localTop: b,
      updateLocation: Z
    };
  }
}), Ga = Symbol("Forwarded refs");
function ja(e, t) {
  let n = e;
  for (; n; ) {
    const a = Reflect.getOwnPropertyDescriptor(n, t);
    if (a) return a;
    n = Object.getPrototypeOf(n);
  }
}
function Ea(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[Ga] = n, new Proxy(e, {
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
          const u = ja(s.value, r) ?? ("_" in s.value ? ja((o = s.value._) == null ? void 0 : o.setupState, r) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Ga];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = ja(d.value, r);
            if (f) return f;
            const v = d.value && d.value[Ga];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const uf = $({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...jt(dr({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: co
    }
  }), ["absolute"])
}, "VMenu"), Dn = Q()({
  name: "VMenu",
  props: uf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), {
      scopeId: i
    } = cr(), {
      isRtl: r
    } = rt(), l = Gt(), o = D(() => e.id || `v-menu-${l}`), s = q(), u = Pe(hi, null), c = ie(/* @__PURE__ */ new Set());
    et(hi, {
      register() {
        c.value.add(l);
      },
      unregister() {
        c.value.delete(l);
      },
      closeParents(y) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (y == null || (h = s.value) != null && h.contentEl && !ku(y, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), it(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), cu(() => a.value = !1);
    async function d(y) {
      var p, w, k;
      const h = y.relatedTarget, b = y.target;
      await Ue(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((w = s.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((k = ea(s.value.contentEl)[0]) == null || k.focus());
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
      var h, b, p, w, k;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), Yl(ea((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (P) => P.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (k = (w = s.value) == null ? void 0 : w.activatorEl) == null || k.focus());
    }
    function m(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), Sn(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), Sn(h, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), Sn(h, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => m(y))));
    }
    const g = x(() => J({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ne(() => {
      const y = ca.filterProps(e);
      return E(ca, J({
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
    }), Ea({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), cf = $({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...ce(),
  ...On({
    transition: {
      component: fo
    }
  })
}, "VCounter"), df = Q()({
  name: "VCounter",
  functional: !0,
  props: cf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = D(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ne(() => E(Bt, {
      transition: e.transition
    }, {
      default: () => [Ge(_("div", {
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
}), ff = $({
  floating: Boolean,
  ...ce()
}, "VFieldLabel"), jn = Q()({
  name: "VFieldLabel",
  props: ff(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => E(nr, {
      class: j(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), vf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], ls = $({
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
    validator: (e) => vf.includes(e)
  },
  "onClick:clear": qe(),
  "onClick:appendInner": qe(),
  "onClick:prependInner": qe(),
  ...ce(),
  ...Qi(),
  ...lt(),
  ...Re()
}, "VField"), rl = Q()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...ar(),
    ...ls()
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
    } = Ji(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = ir(e), {
      InputIcon: d
    } = Ro(e), {
      roundedClasses: f
    } = ot(e), {
      rtlClasses: v
    } = rt(), m = D(() => e.dirty || e.active), g = D(() => !!(e.label || i.label)), y = D(() => !e.singleLine && g.value), h = Gt(), b = x(() => e.id || `input-${h}`), p = D(() => `${b.value}-messages`), w = q(), k = q(), C = q(), P = x(() => ["plain", "underlined"].includes(e.variant)), A = x(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), R = x(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? A.value : e.iconColor;
    }), {
      backgroundColorClasses: G,
      backgroundColorStyles: V
    } = Je(() => e.bgColor), {
      textColorClasses: S,
      textColorStyles: I
    } = bt(A);
    le(m, (F) => {
      if (y.value) {
        const Z = w.value.$el, re = k.value.$el;
        requestAnimationFrame(() => {
          const de = zi(Z), T = re.getBoundingClientRect(), O = T.x - de.x, L = T.y - de.y - (de.height / 2 - T.height / 2), H = T.width / 0.75, Y = Math.abs(H - de.width) > 1 ? {
            maxWidth: ee(H)
          } : void 0, W = getComputedStyle(Z), z = getComputedStyle(re), U = parseFloat(W.transitionDuration) * 1e3 || 150, se = parseFloat(z.getPropertyValue("--v-field-label-scale")), fe = z.getPropertyValue("color");
          Z.style.visibility = "visible", re.style.visibility = "hidden", cn(Z, {
            transform: `translate(${O}px, ${L}px) scale(${se})`,
            color: fe,
            ...Y
          }, {
            duration: U,
            easing: ia,
            direction: F ? "normal" : "reverse"
          }).finished.then(() => {
            Z.style.removeProperty("visibility"), re.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const B = x(() => ({
      isActive: m,
      isFocused: s,
      controlRef: C,
      blur: c,
      focus: u
    }));
    function N(F) {
      F.target !== document.activeElement && F.preventDefault();
    }
    return ne(() => {
      var O, L, H;
      const F = e.variant === "outlined", Z = !!(i["prepend-inner"] || e.prependInnerIcon), re = !!(e.clearable || i.clear) && !e.disabled, de = !!(i["append-inner"] || e.appendInnerIcon || re), T = () => i.label ? i.label({
        ...B.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return _("div", J({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": de,
          "v-field--center-affix": e.centerAffix ?? !P.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": Z,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !T(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, G.value, o.value, l.value, f.value, v.value, e.class],
        style: [V.value, e.style],
        onClick: N
      }, n), [_("div", {
        class: "v-field__overlay"
      }, null), E(_o, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: i.loader
      }), Z && _("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && E(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: R.value
      }, null), (O = i["prepend-inner"]) == null ? void 0 : O.call(i, B.value)]), _("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(jn, {
        key: "floating-label",
        ref: k,
        class: j([S.value]),
        floating: !0,
        for: b.value,
        style: te(I.value)
      }, {
        default: () => [T()]
      }), g.value && E(jn, {
        key: "label",
        ref: w,
        for: b.value
      }, {
        default: () => [T()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...B.value,
        props: {
          id: b.value,
          class: "v-field__input",
          "aria-describedby": p.value
        },
        focus: u,
        blur: c
      })) ?? _("div", {
        id: b.value,
        class: "v-field__input",
        "aria-describedby": p.value
      }, null)]), re && E(vo, {
        key: "clear"
      }, {
        default: () => [Ge(_("div", {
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
            ...B.value,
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
      }), de && _("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(H = i["append-inner"]) == null ? void 0 : H.call(i, B.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: R.value
      }, null)]), _("div", {
        class: j(["v-field__outline", S.value]),
        style: te(I.value)
      }, [F && _(pe, null, [_("div", {
        class: "v-field__outline__start"
      }, null), y.value && _("div", {
        class: "v-field__outline__notch"
      }, [E(jn, {
        ref: k,
        floating: !0,
        for: b.value
      }, {
        default: () => [T()]
      })]), _("div", {
        class: "v-field__outline__end"
      }, null)]), P.value && y.value && E(jn, {
        ref: k,
        floating: !0,
        for: b.value
      }, {
        default: () => [T()]
      })])]);
    }), {
      controlRef: C,
      fieldIconColor: R
    };
  }
}), hf = ["color", "file", "time", "date", "datetime-local", "week", "month"], os = $({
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
  ...rr(),
  ...ls()
}, "VTextField"), Pn = Q()({
  name: "VTextField",
  directives: {
    vIntersect: la
  },
  inheritAttrs: !1,
  props: os(),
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
    } = ir(e), u = x(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = x(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = x(() => ["plain", "underlined"].includes(e.variant));
    function f(C, P) {
      var A, R;
      !e.autofocus || !C || (R = (A = P[0].target) == null ? void 0 : A.focus) == null || R.call(A);
    }
    const v = q(), m = q(), g = q(), y = x(() => hf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), Ue(() => {
        var C;
        g.value !== document.activeElement && ((C = g.value) == null || C.focus());
      });
    }
    function b(C) {
      a("mousedown:control", C), C.target !== g.value && (h(), C.preventDefault());
    }
    function p(C) {
      a("click:control", C);
    }
    function w(C, P) {
      C.stopPropagation(), h(), Ue(() => {
        r.value = null, P(), Xl(e["onClick:clear"], C);
      });
    }
    function k(C) {
      var A;
      const P = C.target;
      if (r.value = P.value, (A = e.modelModifiers) != null && A.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const R = [P.selectionStart, P.selectionEnd];
        Ue(() => {
          P.selectionStart = R[0], P.selectionEnd = R[1];
        });
      }
    }
    return ne(() => {
      const C = !!(i.counter || e.counter !== !1 && e.counter != null), P = !!(C || i.details), [A, R] = zl(n), {
        modelValue: G,
        ...V
      } = sa.filterProps(e), S = rl.filterProps(e);
      return E(sa, J({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (I) => r.value = I,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, A, V, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...i,
        default: (I) => {
          let {
            id: B,
            isDisabled: N,
            isDirty: F,
            isReadonly: Z,
            isValid: re,
            reset: de
          } = I;
          return E(rl, J({
            ref: m,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (T) => w(T, de),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, S, {
            id: B.value,
            active: y.value || F.value,
            dirty: F.value || e.dirty,
            disabled: N.value,
            focused: l.value,
            error: re.value === !1
          }), {
            ...i,
            default: (T) => {
              let {
                props: {
                  class: O,
                  ...L
                }
              } = T;
              const H = Ge(_("input", J({
                ref: g,
                value: r.value,
                onInput: k,
                autofocus: e.autofocus,
                readonly: Z.value,
                disabled: N.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, R), null), [[la, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return _(pe, null, [e.prefix && _("span", {
                class: "v-text-field__prefix"
              }, [_("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? _("div", {
                class: j(O),
                "data-no-activator": ""
              }, [i.default(), H]) : du(H, {
                class: O
              }), e.suffix && _("span", {
                class: "v-text-field__suffix"
              }, [_("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: P ? (I) => {
          var B;
          return _(pe, null, [(B = i.details) == null ? void 0 : B.call(i, I), C && _(pe, null, [_("span", null, null), E(df, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Ea({}, v, m, g);
  }
}), gf = $({
  renderless: Boolean,
  ...ce()
}, "VVirtualScrollItem"), mf = Q()({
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
    } = fn(void 0, "border");
    le(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ne(() => {
      var o, s;
      return e.renderless ? _(pe, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : _("div", J({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), yf = -1, bf = 1, za = 100, pf = $({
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
function wf(e, t) {
  const n = lr(), a = ie(0);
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
  } = fn();
  ft(() => {
    d.value = s.value;
  });
  const v = x(() => {
    var T;
    return s.value === document.documentElement ? n.height.value : ((T = f.value) == null ? void 0 : T.height) || parseInt(e.height) || 0;
  }), m = x(() => !!(s.value && u.value && v.value && a.value));
  let g = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = ie(0);
  let b = -1;
  function p(T) {
    return g[T] || a.value;
  }
  const w = bu(() => {
    const T = performance.now();
    y[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - T);
  }, h), k = le(m, (T) => {
    T && (k(), c = u.value.offsetTop, w.immediate(), F(), ~b && Ue(() => {
      Ve && window.requestAnimationFrame(() => {
        re(b), b = -1;
      });
    }));
  });
  Ye(() => {
    w.clear();
  });
  function C(T, O) {
    const L = g[T], H = a.value;
    a.value = H ? Math.min(a.value, O) : O, (L !== O || H !== a.value) && (g[T] = O, w());
  }
  function P(T) {
    return T = Fe(T, 0, t.value.length - 1), y[T] || 0;
  }
  function A(T) {
    return Sf(y, T);
  }
  let R = 0, G = 0, V = 0;
  le(v, (T, O) => {
    O && (F(), T < O && requestAnimationFrame(() => {
      G = 0, F();
    }));
  });
  let S = -1;
  function I() {
    if (!s.value || !u.value) return;
    const T = s.value.scrollTop, O = performance.now();
    O - V > 500 ? (G = Math.sign(T - R), c = u.value.offsetTop) : G = T - R, R = T, V = O, window.clearTimeout(S), S = window.setTimeout(B, 500), F();
  }
  function B() {
    !s.value || !u.value || (G = 0, V = 0, window.clearTimeout(S), F());
  }
  let N = -1;
  function F() {
    cancelAnimationFrame(N), N = requestAnimationFrame(Z);
  }
  function Z() {
    if (!s.value || !v.value) return;
    const T = R - c, O = Math.sign(G), L = Math.max(0, T - za), H = Fe(A(L), 0, t.value.length), Y = T + v.value + za, W = Fe(A(Y) + 1, H + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== yf || H < i.value) && (O !== bf || W > r.value)
    ) {
      const z = P(i.value) - P(H), U = P(W) - P(r.value);
      Math.max(z, U) > za ? (i.value = H, r.value = W) : (H <= 0 && (i.value = H), W >= t.value.length && (r.value = W));
    }
    l.value = P(i.value), o.value = P(t.value.length) - P(r.value);
  }
  function re(T) {
    const O = P(T);
    !s.value || T && !O ? b = T : s.value.scrollTop = O;
  }
  const de = x(() => t.value.slice(i.value, r.value).map((T, O) => {
    const L = O + i.value;
    return {
      raw: T,
      index: L,
      key: vt(T, e.itemKey, L)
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
    computedItems: de,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: re,
    handleScroll: I,
    handleScrollend: B,
    handleItemResize: C
  };
}
function Sf(e, t) {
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
  ...pf(),
  ...ce(),
  ...kt()
}, "VVirtualScroll"), kf = Q()({
  name: "VVirtualScroll",
  props: Cf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ne("VVirtualScroll"), {
      dimensionStyles: i
    } = _t(e), {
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
    } = wf(e, D(() => e.items));
    return nn(() => e.renderless, () => {
      function g() {
        var b, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        l.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((b = l.value) == null || b[h]("scroll", s, {
          passive: !0
        }), (p = l.value) == null || p[h]("scrollend", u));
      }
      wt(() => {
        l.value = lo(a.vnode.el, !0), g(!0);
      }), Ye(g);
    }), ne(() => {
      const g = m.value.map((y) => E(mf, {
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
      return e.renderless ? _(pe, null, [_("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: ee(f.value)
        }
      }, null), g, _("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: ee(v.value)
        }
      }, null)]) : _("div", {
        ref: l,
        class: j(["v-virtual-scroll", e.class]),
        onScrollPassive: s,
        onScrollend: u,
        style: te([i.value, e.style])
      }, [_("div", {
        ref: o,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: ee(f.value),
          paddingBottom: ee(v.value)
        }
      }, [g])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function _f(e, t) {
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
const xf = $({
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
  ...Ko({
    itemChildren: !1
  })
}, "Select"), Ef = $({
  ...xf(),
  ...jt(os({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...On({
    transition: {
      component: co
    }
  })
}, "VSelect"), Pf = Q()({
  name: "VSelect",
  props: Ef(),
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
    } = Bn(), i = q(), r = q(), l = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Vd(e), c = xe(e, "modelValue", [], (T) => s(T === null ? [null] : Qe(T)), (T) => {
      const O = u(T);
      return e.multiple ? O : O[0] ?? null;
    }), d = x(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Do(e), v = x(() => c.value.map((T) => T.value)), m = ie(!1);
    let g = "", y = -1, h;
    const b = x(() => e.hideSelected ? o.value.filter((T) => !c.value.some((O) => (e.valueComparator || ct)(O, T))) : o.value), p = x(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), w = xe(e, "menu"), k = x({
      get: () => w.value,
      set: (T) => {
        var O;
        w.value && !T && ((O = r.value) != null && O.ΨopenChildren.size) || T && p.value || (w.value = T);
      }
    }), C = D(() => k.value ? e.closeText : e.openText), P = x(() => {
      var T;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((T = e.menuProps) == null ? void 0 : T.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), A = q(), R = _f(A, i);
    function G(T) {
      e.openOnClear && (k.value = !0);
    }
    function V() {
      p.value || (k.value = !k.value);
    }
    function S(T) {
      xr(T) && I(T);
    }
    function I(T) {
      var fe, Ie, Ce;
      if (!T.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(T.key) && T.preventDefault(), ["Enter", "ArrowDown", " "].includes(T.key) && (k.value = !0), ["Escape", "Tab"].includes(T.key) && (k.value = !1), T.key === "Home" ? (fe = A.value) == null || fe.focus("first") : T.key === "End" && ((Ie = A.value) == null || Ie.focus("last"));
      const O = 1e3;
      if (!xr(T)) return;
      const L = performance.now();
      L - h > O && (g = "", y = -1), g += T.key.toLowerCase(), h = L;
      const H = b.value;
      function Y() {
        let ve = W();
        return ve || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), ve = W(), ve) || (y = -1, ve = W(), ve) ? ve : (g = T.key.toLowerCase(), W());
      }
      function W() {
        for (let ve = y + 1; ve < H.length; ve++) {
          const Yt = H[ve];
          if (Yt.title.toLowerCase().startsWith(g))
            return [Yt, ve];
        }
      }
      const z = Y();
      if (!z) return;
      const [U, se] = z;
      y = se, (Ce = A.value) == null || Ce.focus(se), e.multiple || (c.value = [U]);
    }
    function B(T) {
      let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!T.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((Y) => (e.valueComparator || ct)(Y.value, T.value)), H = O ?? !~L;
          if (~L) {
            const Y = H ? [...c.value, T] : [...c.value];
            Y.splice(L, 1), c.value = Y;
          } else H && (c.value = [...c.value, T]);
        } else {
          const L = O !== !1;
          c.value = L ? [T] : [], Ue(() => {
            k.value = !1;
          });
        }
    }
    function N(T) {
      var O;
      (O = A.value) != null && O.$el.contains(T.relatedTarget) || (k.value = !1);
    }
    function F() {
      var T;
      e.eager && ((T = l.value) == null || T.calculateVisibleItems());
    }
    function Z() {
      var T;
      m.value && ((T = i.value) == null || T.focus());
    }
    function re(T) {
      m.value = !0;
    }
    function de(T) {
      if (T == null) c.value = [];
      else if (ta(i.value, ":autofill") || ta(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === T);
        O && B(O);
      } else i.value && (i.value.value = "");
    }
    return le(k, () => {
      if (!e.hideSelected && k.value && c.value.length) {
        const T = b.value.findIndex((O) => c.value.some((L) => (e.valueComparator || ct)(L.value, O.value)));
        Ve && window.requestAnimationFrame(() => {
          var O;
          T >= 0 && ((O = l.value) == null || O.scrollToIndex(T));
        });
      }
    }), le(() => e.items, (T, O) => {
      k.value || m.value && !O.length && T.length && (k.value = !0);
    }), ne(() => {
      const T = !!(e.chips || n.chip), O = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, H = Pn.filterProps(e), Y = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Pn, J({
        ref: i
      }, H, {
        modelValue: c.value.map((W) => W.props.value).join(", "),
        "onUpdate:modelValue": de,
        focused: m.value,
        "onUpdate:focused": (W) => m.value = W,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": k.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": c.value.length,
          "v-select--selection-slot": !!n.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: Y,
        "onClick:clear": G,
        "onMousedown:control": V,
        onBlur: N,
        onKeydown: I,
        "aria-label": a(C.value),
        title: a(C.value)
      }), {
        ...n,
        default: () => _(pe, null, [E(Dn, J({
          ref: r,
          modelValue: k.value,
          "onUpdate:modelValue": (W) => k.value = W,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: F,
          onAfterLeave: Z
        }, P.value), {
          default: () => [O && E(es, J({
            ref: A,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (W) => W.preventDefault(),
            onKeydown: S,
            onFocusin: re,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, R, e.listProps), {
            default: () => {
              var W, z, U;
              return [(W = n["prepend-item"]) == null ? void 0 : W.call(n), !b.value.length && !e.hideNoData && (((z = n["no-data"]) == null ? void 0 : z.call(n)) ?? E(En, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(kf, {
                ref: l,
                renderless: !0,
                items: b.value,
                itemKey: "value"
              }, {
                default: (se) => {
                  var Fn;
                  let {
                    item: fe,
                    index: Ie,
                    itemRef: Ce
                  } = se;
                  const ve = _u(fe.props), Yt = J(fe.props, {
                    ref: Ce,
                    key: fe.value,
                    onClick: () => B(fe, null)
                  });
                  return ((Fn = n.item) == null ? void 0 : Fn.call(n, {
                    item: fe,
                    index: Ie,
                    props: Yt
                  })) ?? E(En, J(Yt, {
                    role: "option"
                  }), {
                    prepend: (yn) => {
                      let {
                        isSelected: Hn
                      } = yn;
                      return _(pe, null, [e.multiple && !e.hideSelected ? E(jc, {
                        key: fe.value,
                        modelValue: Hn,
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
          function U(Ce) {
            Ce.stopPropagation(), Ce.preventDefault(), B(W, !1);
          }
          const se = {
            "onClick:close": U,
            onKeydown(Ce) {
              Ce.key !== "Enter" && Ce.key !== " " || (Ce.preventDefault(), Ce.stopPropagation(), U(Ce));
            },
            onMousedown(Ce) {
              Ce.preventDefault(), Ce.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, fe = T ? !!n.chip : !!n.selection, Ie = fe ? Zl(T ? n.chip({
            item: W,
            index: z,
            props: se
          }) : n.selection({
            item: W,
            index: z
          })) : void 0;
          if (!(fe && !Ie))
            return _("div", {
              key: W.value,
              class: "v-select__selection"
            }, [T ? n.chip ? E(De, {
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
            }) : E(dd, J({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: W.title,
              disabled: W.props.disabled
            }, se), null) : Ie ?? _("span", {
              class: "v-select__selection-text"
            }, [W.title, e.multiple && z < c.value.length - 1 && _("span", {
              class: "v-select__selection-comma"
            }, [ut(",")])])]);
        })]),
        "append-inner": function() {
          var se, fe;
          for (var W = arguments.length, z = new Array(W), U = 0; U < W; U++)
            z[U] = arguments[U];
          return _(pe, null, [(se = n["append-inner"]) == null ? void 0 : se.call(n, ...z), e.menuIcon ? E(Se, {
            class: "v-select__menu-icon",
            color: (fe = i.value) == null ? void 0 : fe.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Ea({
      isFocused: m,
      menu: k,
      select: B
    }, i);
  }
}), Af = Q()({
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
      return _("div", {
        class: j(["v-card-actions", e.class]),
        style: te(e.style)
      }, [(a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), If = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VCardSubtitle"), Tf = Q()({
  name: "VCardSubtitle",
  props: If(),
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
}), Bf = wa("v-card-title"), Of = $({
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
  ...xt()
}, "VCardItem"), Vf = Q()({
  name: "VCardItem",
  props: Of(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ne(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return _("div", {
        class: j(["v-card-item", e.class]),
        style: te(e.style)
      }, [i && _("div", {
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
      }, n.prepend) : _(pe, null, [e.prependAvatar && E(an, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && E(Se, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), _("div", {
        class: "v-card-item__content"
      }, [o && E(Bf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ye(e.title)];
        }
      }), s && E(Tf, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ye(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && _("div", {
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
      }, n.append) : _(pe, null, [e.appendIcon && E(Se, {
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
}), Lf = $({
  opacity: [Number, String],
  ...ce(),
  ...Me()
}, "VCardText"), ss = Q()({
  name: "VCardText",
  props: Lf(),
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
}), Nf = $({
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
  ...xt(),
  ...kt(),
  ...Nt(),
  ...Qi(),
  ...Ca(),
  ...er(),
  ...lt(),
  ...xa(),
  ...Me(),
  ...Re(),
  ...qt({
    variant: "elevated"
  })
}, "VCard"), Rf = Q()({
  name: "VCard",
  directives: {
    vRipple: nt
  },
  props: Nf(),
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
    } = Ln(e), {
      densityClasses: u
    } = Dt(e), {
      dimensionStyles: c
    } = _t(e), {
      elevationClasses: d
    } = Rt(e), {
      loaderClasses: f
    } = Ji(e), {
      locationStyles: v
    } = ka(e), {
      positionClasses: m
    } = tr(e), {
      roundedClasses: g
    } = ot(e), y = _a(e, n);
    return ne(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, w = !!(a.title || e.title != null), k = !!(a.subtitle || e.subtitle != null), C = w || k, P = !!(a.append || e.appendAvatar || e.appendIcon), A = !!(a.prepend || e.prependAvatar || e.prependIcon), R = !!(a.image || e.image), G = C || A || P, V = !!(a.text || e.text != null);
      return Ge(E(p, J({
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
          return [R && _("div", {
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
          }, a.image) : E(mo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), E(_o, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), G && E(Vf, {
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
          }), V && E(ss, {
            key: "text"
          }, {
            default: () => {
              var I;
              return [((I = a.text) == null ? void 0 : I.call(a)) ?? e.text];
            }
          }), (S = a.default) == null ? void 0 : S.call(a), a.actions && E(Af, null, {
            default: a.actions
          }), Vn(b, "v-card")];
        }
      }), [[nt, b && e.ripple]]);
    }), {};
  }
}), Df = $({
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
}, "VColorPickerCanvas"), Mf = Ct({
  name: "VColorPickerCanvas",
  props: Df(),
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
    }), s = x({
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
    }), u = x(() => {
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
    } = fn((y) => {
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
        width: k,
        height: C
      } = b;
      s.value = {
        x: Fe(y - p, 0, k),
        y: Fe(h - w, 0, C)
      };
    }
    function f(y) {
      y.type === "mousedown" && y.preventDefault(), !e.disabled && (v(y), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(y) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const h = Su(y);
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
    }), wt(() => g()), ne(() => _("div", {
      ref: c,
      class: j(["v-color-picker-canvas", e.class]),
      style: te(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [_("canvas", {
      ref: i,
      width: r.value,
      height: l.value
    }, null), e.color && _("div", {
      class: j(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: te(u.value)
    }, null)])), {};
  }
});
function Ff(e, t) {
  if (t) {
    const {
      a: n,
      ...a
    } = e;
    return a;
  }
  return e;
}
function Hf(e, t) {
  if (t == null || typeof t == "string") {
    const n = e.a !== 1;
    if (t != null && t.startsWith("rgb(")) {
      const {
        r: i,
        g: r,
        b: l,
        a: o
      } = yt(e);
      return `rgb(${i} ${r} ${l}` + (n ? ` / ${o})` : ")");
    } else if (t != null && t.startsWith("hsl(")) {
      const {
        h: i,
        s: r,
        l,
        a: o
      } = li(e);
      return `hsl(${i} ${Math.round(r * 100)} ${Math.round(l * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = io(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Kt(t, ["r", "g", "b"]) ? n = yt(e) : Kt(t, ["h", "s", "l"]) ? n = li(e) : Kt(t, ["h", "s", "v"]) && (n = e), Ff(n, !Kt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const dn = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, gi = {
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
  to: yt,
  from: Tn
};
var Ll;
const $f = {
  ...gi,
  inputs: (Ll = gi.inputs) == null ? void 0 : Ll.slice(0, 3)
}, mi = {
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
  to: li,
  from: Wi
}, Uf = {
  ...mi,
  inputs: mi.inputs.slice(0, 3)
}, us = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: io,
  from: zu
}, Gf = {
  ...us,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, Jt = {
  rgb: $f,
  rgba: gi,
  hsl: Uf,
  hsla: mi,
  hex: Gf,
  hexa: us
}, jf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return _("div", {
    class: "v-color-picker-edit__input"
  }, [_("input", Dl(Ml(n)), null), _("span", null, [t])]);
}, zf = $({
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
}, "VColorPickerEdit"), Wf = Ct({
  name: "VColorPickerEdit",
  props: zf(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = x(() => e.modes.map((r) => ({
      ...Jt[r],
      name: r
    }))), i = x(() => {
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
            v && n("update:color", r.from(c(l ?? r.to(dn), v.value)));
          }
        };
      });
    });
    return ne(() => {
      var r;
      return _("div", {
        class: j(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(r = i.value) == null ? void 0 : r.map((l) => E(jf, l, null)), a.value.length > 1 && E(ht, {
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
}), fr = Symbol.for("vuetify:v-slider");
function qf(e, t, n) {
  const a = n === "vertical", i = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return a ? r.clientY - (i.top + i.height / 2) : r.clientX - (i.left + i.width / 2);
}
function Xf(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const Yf = $({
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
  const t = x(() => parseFloat(e.min)), n = x(() => parseFloat(e.max)), a = x(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = x(() => Math.max(Cr(a.value), Cr(t.value)));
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
}, Kf = (e) => {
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
  } = rt(), s = D(() => t.reverse), u = x(() => t.direction === "vertical"), c = x(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, y = x(() => parseInt(t.thumbSize, 10)), h = x(() => parseInt(t.tickSize, 10)), b = x(() => parseInt(t.trackSize, 10)), p = x(() => (f.value - d.value) / v.value), w = D(() => t.disabled), k = x(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), C = x(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), P = x(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), A = ie(!1), R = ie(0), G = q(), V = q();
  function S(z) {
    var Hn;
    const U = (Hn = G.value) == null ? void 0 : Hn.$el;
    if (!U) return;
    const se = t.direction === "vertical", fe = se ? "top" : "left", Ie = se ? "height" : "width", Ce = se ? "clientY" : "clientX", {
      [fe]: ve,
      [Ie]: Yt
    } = U.getBoundingClientRect(), Fn = Xf(z, Ce);
    let yn = Fe((Fn - ve - R.value) / Yt) || 0;
    return (se ? c.value : c.value !== o.value) && (yn = 1 - yn), g(d.value + yn * (f.value - d.value));
  }
  const I = (z) => {
    const U = S(z);
    U != null && r({
      value: U
    }), A.value = !1, R.value = 0;
  }, B = (z) => {
    const U = S(z);
    V.value = l(z), V.value && (A.value = !0, V.value.contains(z.target) ? R.value = qf(z, V.value, t.direction) : (R.value = 0, U != null && i({
      value: U
    })), U != null && a({
      value: U
    }), Ue(() => {
      var se;
      return (se = V.value) == null ? void 0 : se.focus();
    }));
  }, N = {
    passive: !0,
    capture: !0
  };
  function F(z) {
    const U = S(z);
    U != null && i({
      value: U
    });
  }
  function Z(z) {
    z.stopPropagation(), z.preventDefault(), I(z), window.removeEventListener("mousemove", F, N), window.removeEventListener("mouseup", Z);
  }
  function re(z) {
    var U;
    I(z), window.removeEventListener("touchmove", F, N), (U = z.target) == null || U.removeEventListener("touchend", re);
  }
  function de(z) {
    var U;
    B(z), window.addEventListener("touchmove", F, N), (U = z.target) == null || U.addEventListener("touchend", re, {
      passive: !1
    });
  }
  function T(z) {
    z.button === 0 && (z.preventDefault(), B(z), window.addEventListener("mousemove", F, N), window.addEventListener("mouseup", Z, {
      passive: !1
    }));
  }
  const O = (z) => {
    const U = (z - d.value) / (f.value - d.value) * 100;
    return Fe(isNaN(U) ? 0 : U, 0, 100);
  }, L = D(() => t.showTicks), H = x(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((z) => ({
    value: z,
    position: O(z),
    label: z.toString()
  })) : Object.keys(t.ticks).map((z) => ({
    value: parseFloat(z),
    position: O(parseFloat(z)),
    label: t.ticks[z]
  })) : p.value !== 1 / 0 ? Gi(p.value + 1).map((z) => {
    const U = d.value + z * v.value;
    return {
      value: U,
      position: O(U)
    };
  }) : [] : []), Y = x(() => H.value.some((z) => {
    let {
      label: U
    } = z;
    return !!U;
  })), W = {
    activeThumbRef: V,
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
    mousePressed: A,
    numTicks: p,
    onSliderMousedown: T,
    onSliderTouchstart: de,
    parsedTicks: H,
    parseMouseMove: S,
    position: O,
    readonly: D(() => t.readonly),
    rounded: D(() => t.rounded),
    roundValue: g,
    showTicks: L,
    startOffset: R,
    step: v,
    thumbSize: y,
    thumbColor: k,
    thumbLabel: D(() => t.thumbLabel),
    ticks: D(() => t.ticks),
    tickSize: h,
    trackColor: C,
    trackContainerRef: G,
    trackFillColor: P,
    trackSize: b,
    vertical: u
  };
  return et(fr, W), W;
}, Qf = $({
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
}, "VSliderThumb"), Jf = Q()({
  name: "VSliderThumb",
  directives: {
    vRipple: nt
  },
  props: Qf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = Pe(fr), {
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
      direction: m,
      isReversed: g,
      vertical: y,
      readonly: h,
      elevation: b,
      mousePressed: p,
      decimals: w,
      indexFromEnd: k
    } = i, C = x(() => d.value ? void 0 : b.value), {
      elevationClasses: P
    } = Rt(C), {
      textColorClasses: A,
      textColorStyles: R
    } = bt(u), {
      pageup: G,
      pagedown: V,
      end: S,
      home: I,
      left: B,
      right: N,
      down: F,
      up: Z
    } = mu, re = [G, V, S, I, B, N, F, Z], de = x(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function T(L, H) {
      if (!re.includes(L.key)) return;
      L.preventDefault();
      const Y = c.value || 0.1, W = (s.value - o.value) / Y;
      if ([B, N, F, Z].includes(L.key)) {
        const U = (y.value ? [r.value ? B : N, g.value ? F : Z] : k.value !== r.value ? [B, Z] : [N, Z]).includes(L.key) ? 1 : -1, se = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        U === -1 && H === s.value && !se && !Number.isInteger(W) ? H = H - W % 1 * Y : H = H + U * Y * de.value[se];
      } else if (L.key === I)
        H = o.value;
      else if (L.key === S)
        H = s.value;
      else {
        const z = L.key === V ? 1 : -1;
        H = H - z * Y * (W > 100 ? W / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, H));
    }
    function O(L) {
      const H = T(L, e.modelValue);
      H != null && a("update:modelValue", H);
    }
    return ne(() => {
      const L = ee(k.value ? 100 - e.position : e.position, "%");
      return _("div", {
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
        "aria-orientation": m.value,
        onKeydown: h.value ? void 0 : O
      }, [_("div", {
        class: j(["v-slider-thumb__surface", A.value, P.value]),
        style: {
          ...R.value
        }
      }, null), Ge(_("div", {
        class: j(["v-slider-thumb__ripple", A.value]),
        style: te(R.value)
      }, null), [[nt, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(rc, {
        origin: "bottom center"
      }, {
        default: () => {
          var H;
          return [Ge(_("div", {
            class: "v-slider-thumb__label-container"
          }, [_("div", {
            class: j(["v-slider-thumb__label", A.value])
          }, [_("div", null, [((H = n["thumb-label"]) == null ? void 0 : H.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? w.value : 1)])])]), [[rn, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), ev = $({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...ce()
}, "VSliderTrack"), tv = Q()({
  name: "VSliderTrack",
  props: ev(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Pe(fr);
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
    } = ot(l), {
      backgroundColorClasses: h,
      backgroundColorStyles: b
    } = Je(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: w
    } = Je(u), k = x(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), C = x(() => f.value ? "height" : "width"), P = x(() => ({
      [k.value]: "0%",
      [C.value]: "100%"
    })), A = x(() => e.stop - e.start), R = x(() => ({
      [k.value]: ee(e.start, "%"),
      [C.value]: ee(A.value, "%")
    })), G = x(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((S, I) => {
      var N;
      const B = S.value !== v.value && S.value !== m.value ? ee(S.position, "%") : void 0;
      return _("div", {
        key: S.value,
        class: j(["v-slider-track__tick", {
          "v-slider-track__tick--filled": S.position >= e.start && S.position <= e.stop,
          "v-slider-track__tick--first": S.value === v.value,
          "v-slider-track__tick--last": S.value === m.value
        }]),
        style: {
          [k.value]: B
        }
      }, [(S.label || n["tick-label"]) && _("div", {
        class: "v-slider-track__tick-label"
      }, [((N = n["tick-label"]) == null ? void 0 : N.call(n, {
        tick: S,
        index: I
      })) ?? S.label])]);
    }) : []);
    return ne(() => _("div", {
      class: j(["v-slider-track", y.value, e.class]),
      style: te([{
        "--v-slider-track-size": ee(d.value),
        "--v-slider-tick-size": ee(s.value)
      }, e.style])
    }, [_("div", {
      class: j(["v-slider-track__background", p.value, {
        "v-slider-track__background--opacity": !!i.value || !c.value
      }]),
      style: {
        ...P.value,
        ...w.value
      }
    }, null), _("div", {
      class: j(["v-slider-track__fill", h.value]),
      style: {
        ...R.value,
        ...b.value
      }
    }, null), o.value && _("div", {
      class: j(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [G.value])])), {};
  }
}), nv = $({
  ...ar(),
  ...Yf(),
  ...rr(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), ll = Q()({
  name: "VSlider",
  props: nv(),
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
    } = rt(), l = Zf(e), o = xe(e, "modelValue", void 0, (C) => l.roundValue(C ?? l.min.value)), {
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
    } = Kf({
      props: e,
      steps: l,
      onSliderStart: () => {
        a("start", o.value);
      },
      onSliderEnd: (C) => {
        let {
          value: P
        } = C;
        const A = d(P);
        o.value = A, a("end", A);
      },
      onSliderMove: (C) => {
        let {
          value: P
        } = C;
        return o.value = d(P);
      },
      getActiveThumb: () => {
        var C;
        return (C = i.value) == null ? void 0 : C.$el;
      }
    }), {
      isFocused: b,
      focus: p,
      blur: w
    } = ir(e), k = x(() => g(o.value));
    return ne(() => {
      const C = sa.filterProps(e), P = !!(e.label || n.label || n.prepend);
      return E(sa, J({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || y.value,
          "v-slider--focused": b.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, r.value, e.class],
        style: e.style
      }, C, {
        focused: b.value
      }), {
        ...n,
        prepend: P ? (A) => {
          var R, G;
          return _(pe, null, [((R = n.label) == null ? void 0 : R.call(n, A)) ?? (e.label ? E(nr, {
            id: A.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (G = n.prepend) == null ? void 0 : G.call(n, A)]);
        } : void 0,
        default: (A) => {
          let {
            id: R,
            messagesId: G
          } = A;
          return _("div", {
            class: "v-slider__container",
            onMousedown: h.value ? void 0 : f,
            onTouchstartPassive: h.value ? void 0 : v
          }, [_("input", {
            id: R.value,
            name: e.name || R.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: o.value
          }, null), E(tv, {
            ref: m,
            start: 0,
            stop: k.value
          }, {
            "tick-label": n["tick-label"]
          }), E(Jf, {
            ref: i,
            "aria-describedby": G.value,
            focused: b.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (V) => o.value = V,
            position: k.value,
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
}), av = $({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...ce()
}, "VColorPickerPreview"), iv = Ct({
  name: "VColorPickerPreview",
  props: av(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = new AbortController();
    $i(() => a.abort());
    async function i() {
      if (!mr || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const l = await r.open({
          signal: a.signal
        }), o = Tn(Tt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? dn,
          ...o
        });
      } catch {
      }
    }
    return ne(() => {
      var r, l;
      return _("div", {
        class: j(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [mr && _("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [E(ht, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: i
      }, null)]), _("div", {
        class: "v-color-picker-preview__dot"
      }, [_("div", {
        style: {
          background: no(e.color ?? dn)
        }
      }, null)]), _("div", {
        class: "v-color-picker-preview__sliders"
      }, [E(ll, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? dn,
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
      }, null), !e.hideAlpha && E(ll, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((l = e.color) == null ? void 0 : l.a) ?? 1,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? dn,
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
}), rv = {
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
}, lv = {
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
}, ov = {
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
}, sv = {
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
}, uv = {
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
}, cv = {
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
}, dv = {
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
}, fv = {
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
}, vv = {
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
}, hv = {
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
}, mv = {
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
}, yv = {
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
}, bv = {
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
}, pv = {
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
}, wv = {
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
}, Sv = {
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
}, kv = {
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
}, _v = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, xv = {
  red: rv,
  pink: lv,
  purple: ov,
  deepPurple: sv,
  indigo: uv,
  blue: cv,
  lightBlue: dv,
  cyan: fv,
  teal: vv,
  green: hv,
  lightGreen: gv,
  lime: mv,
  yellow: yv,
  amber: bv,
  orange: pv,
  deepOrange: wv,
  brown: Sv,
  blueGrey: Cv,
  grey: kv,
  shades: _v
}, Ev = $({
  swatches: {
    type: Array,
    default: () => Pv(xv)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...ce()
}, "VColorPickerSwatches");
function Pv(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Av = Ct({
  name: "VColorPickerSwatches",
  props: Ev(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ne(() => _("div", {
      class: j(["v-color-picker-swatches", e.class]),
      style: te([{
        maxHeight: ee(e.maxHeight)
      }, e.style])
    }, [_("div", null, [e.swatches.map((a) => _("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((i) => {
      const r = Tt(i), l = Tn(r), o = to(r);
      return _("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [_("div", {
        style: {
          background: o
        }
      }, [e.color && ct(e.color, l) ? E(Se, {
        size: "x-small",
        icon: "$success",
        color: qu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Iv = wa("v-picker-title"), cs = $({
  color: String,
  ...zt(),
  ...ce(),
  ...kt(),
  ...Nt(),
  ...Ca(),
  ...er(),
  ...lt(),
  ...Me(),
  ...Re()
}, "VSheet"), yi = Q()({
  name: "VSheet",
  props: cs(),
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
    } = _t(e), {
      elevationClasses: s
    } = Rt(e), {
      locationStyles: u
    } = ka(e), {
      positionClasses: c
    } = tr(e), {
      roundedClasses: d
    } = ot(e);
    return ne(() => E(e.tag, {
      class: j(["v-sheet", a.value, i.value, l.value, s.value, c.value, d.value, e.class]),
      style: te([r.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), ds = $({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...cs()
}, "VPicker"), ol = Q()({
  name: "VPicker",
  props: ds(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = Je(() => e.color);
    return ne(() => {
      const r = yi.filterProps(e), l = !!(e.title || n.title);
      return E(yi, J(r, {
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
          return [!e.hideHeader && _("div", {
            key: "header",
            class: j([a.value]),
            style: te([i.value])
          }, [l && E(Iv, {
            key: "picker-title"
          }, {
            default: () => {
              var s;
              return [((s = n.title) == null ? void 0 : s.call(n)) ?? e.title];
            }
          }), n.header && _("div", {
            class: "v-picker__header"
          }, [n.header()])]), _("div", {
            class: "v-picker__body"
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(De, {
            defaults: {
              VBtn: {
                slim: !0,
                variant: "text"
              }
            }
          }, {
            default: () => [_("div", {
              class: "v-picker__actions"
            }, [n.actions()])]
          })];
        }
      });
    }), {};
  }
}), Tv = Symbol.for("vuetify:date-options");
function Bv(e, t, n) {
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
function Pa() {
  const e = Pe(Tv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Bn();
  return Ov(e, t);
}
const Vv = $({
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
  ...ds({
    hideHeader: !0
  })
}, "VColorPicker"), Lv = Ct({
  name: "VColorPicker",
  props: Vv(),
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
        d = Tn(Tt(c));
      } catch (f) {
        return $t(f), null;
      }
      return d;
    }, (c) => c ? Hf(c, e.modelValue) : null), l = x(() => r.value ? {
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
    return mn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), ln({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ne(() => {
      const c = ol.filterProps(e);
      return E(ol, J(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": no({
            ...l.value ?? dn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => _(pe, null, [!e.hideCanvas && E(Mf, {
          key: "canvas",
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled,
          dotSize: e.dotSize,
          width: e.width,
          height: e.canvasHeight
        }, null), (!e.hideSliders || !e.hideInputs) && _("div", {
          key: "controls",
          class: "v-color-picker__controls"
        }, [!e.hideSliders && E(iv, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !a.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && E(Wf, {
          key: "edit",
          modes: e.modes,
          mode: a.value,
          "onUpdate:mode": (d) => a.value = d,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && E(Av, {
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
}), Nv = wa("v-spacer", "div", "VSpacer"), Rv = $({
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
function Dv(e) {
  const t = Pa(), n = xe(e, "modelValue", [], (v) => Qe(v).map((m) => t.date(m))), a = x(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = xe(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), r = xe(e, "month", void 0, (v) => {
    const m = v != null ? Number(v) : t.getMonth(a.value), g = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(g, m);
  }, (v) => t.getMonth(v)), l = x(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((m) => (m + v) % 7);
  }), o = x(() => {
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
      const h = t.toISO(g), b = !t.isSameMonth(g, r.value), p = t.isSameDay(g, t.startOfMonth(r.value)), w = t.isSameDay(g, t.endOfMonth(r.value)), k = t.isSameDay(g, r.value);
      return {
        date: g,
        formatted: t.format(g, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(g),
        isEnd: w,
        isHidden: b && !e.showAdjacentMonths,
        isSame: k,
        isSelected: n.value.some((C) => t.isSameDay(g, C)),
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
  const u = x(() => {
    const v = t.startOfWeek(a.value, e.firstDayOfWeek), m = [];
    for (let y = 0; y <= 6; y++)
      m.push(t.addDays(v, y));
    const g = t.date();
    return s(m, g);
  }), c = x(() => {
    const v = o.value.flat(), m = t.date();
    return s(v, m);
  }), d = x(() => o.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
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
const Mv = $({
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
  ...jt(Rv(), ["displayValue"])
}, "VDatePickerMonth"), Fv = Q()({
  name: "VDatePickerMonth",
  props: Mv(),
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
    } = Dv(e), s = Pa(), u = ie(), c = ie(), d = ie(!1), f = D(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && l.value.length > 0 && (u.value = l.value[0], l.value.length > 1 && (c.value = l.value[l.value.length - 1]));
    const v = x(() => {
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
    ne(() => _("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && _("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && _("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [ut(" ")]), o.value.map((h) => _("div", {
      class: j(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [h]))]), E(Bt, {
      name: f.value
    }, {
      default: () => {
        var h;
        return [_("div", {
          ref: i,
          key: (h = r.value[0].date) == null ? void 0 : h.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((b) => _("div", {
          class: j(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [b])), r.value.map((b, p) => {
          var k;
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
          return v.value && !b.isSelected && (b.isDisabled = !0), _("div", {
            class: j(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": b.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": b.isHidden,
              "v-date-picker-month__day--selected": b.isSelected,
              "v-date-picker-month__day--week-end": b.isWeekEnd,
              "v-date-picker-month__day--week-start": b.isWeekStart
            }]),
            "data-v-date": b.isDisabled ? void 0 : b.isoDate
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((k = a.day) == null ? void 0 : k.call(a, w)) ?? E(ht, w.props, null))]);
        })])];
      }
    })]));
  }
}), Hv = $({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), $v = Q()({
  name: "VDatePickerMonths",
  props: Hv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Pa(), r = xe(e, "modelValue"), l = x(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), Gi(12).map((u) => {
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
    return ne(() => _("div", {
      class: "v-date-picker-months",
      style: {
        height: ee(e.height)
      }
    }, [_("div", {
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
}), Uv = $({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), Gv = Q()({
  name: "VDatePickerYears",
  props: Uv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Pa(), r = xe(e, "modelValue"), l = x(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), Gi(d - c + 1, c).map((v) => {
        const m = i.format(f, "year");
        return f = i.setYear(f, i.getYear(f) + 1), {
          text: m,
          value: v,
          isDisabled: !s(v)
        };
      });
    });
    ft(() => {
      r.value = r.value ?? i.getYear(i.date());
    });
    const o = na();
    wt(async () => {
      var u;
      await Ue(), (u = o.el) == null || u.scrollIntoView({
        block: "center"
      });
    });
    function s(u) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(u) : typeof e.allowedYears == "function" ? e.allowedYears(u) : !0;
    }
    return ne(() => _("div", {
      class: "v-date-picker-years",
      style: {
        height: ee(e.height)
      }
    }, [_("div", {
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
}), jv = {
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
function zv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return _("div", {
    class: j(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function sl(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => Aa(t));
}
function Aa(e) {
  let t = [];
  if (!e) return t;
  const n = jv[e];
  if (e !== n) {
    if (e.includes(",")) return ul(e);
    if (e.includes("@")) return sl(e);
    n.includes(",") ? t = ul(n) : n.includes("@") ? t = sl(n) : n && t.push(Aa(n));
  }
  return [zv(e, t)];
}
function ul(e) {
  return e.replace(/\s/g, "").split(",").map(Aa);
}
const Wv = $({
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
  ...kt(),
  ...Nt(),
  ...Re()
}, "VSkeletonLoader"), qv = Q()({
  name: "VSkeletonLoader",
  props: Wv(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = Je(() => e.color), {
      dimensionStyles: r
    } = _t(e), {
      elevationClasses: l
    } = Rt(e), {
      themeClasses: o
    } = ze(e), {
      t: s
    } = Bn(), u = x(() => Aa(Qe(e.type).join(",")));
    return ne(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return _("div", J({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, a.value, l.value],
        style: [i.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Xv = $({
  id: String,
  interactive: Boolean,
  text: String,
  ...jt(dr({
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
}, "VTooltip"), Yv = Q()({
  name: "VTooltip",
  props: Xv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = xe(e, "modelValue"), {
      scopeId: i
    } = cr(), r = Gt(), l = D(() => e.id || `v-tooltip-${r}`), o = q(), s = x(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = x(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = D(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = x(() => J({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ne(() => {
      const f = ca.filterProps(e);
      return E(ca, J({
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
    }), Ea({}, o);
  }
}), Zv = { class: "d-flex" }, Kv = { class: "gs-alert-bar__content" }, Qv = { class: "gs-alert-bar__icon" }, Jv = { class: "d-flex flex-column" }, eh = ["innerHTML"], th = ["innerHTML"], nh = /* @__PURE__ */ Ae({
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
    return (a, i) => (X(), ue("div", {
      class: j(n.value),
      role: "alert"
    }, [
      _("div", Zv, [
        _("div", Kv, [
          _("div", Qv, [
            E(ke(Se), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          _("div", Jv, [
            a.title ? (X(), ue("span", {
              key: 0,
              class: "title",
              innerHTML: a.title
            }, null, 8, eh)) : Oe("", !0),
            _("span", {
              class: "message",
              innerHTML: a.message
            }, null, 8, th)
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
}, ah = /* @__PURE__ */ $e(nh, [["__scopeId", "data-v-5fb92636"]]), ih = {
  key: 1,
  class: "text"
}, rh = /* @__PURE__ */ Ae({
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
    const t = e, n = x(() => t.href ? "a" : t.tag || "button"), a = x(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), i = x(() => [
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
    return (l, o) => Ge((X(), Te(ya(n.value), {
      class: j(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: l.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: me(() => [
        t.icon && !t.loading ? (X(), Te(ke(Se), {
          key: 0,
          class: "icon"
        }, {
          default: me(() => [
            ut(ye(t.icon), 1)
          ]),
          _: 1
        })) : Oe("", !0),
        l.$slots.default ? (X(), ue("span", ih, [
          Ke(l.$slots, "default", {}, void 0, !0)
        ])) : Oe("", !0),
        t.loading ? (X(), Te(ke(ko), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Oe("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [nt, a.value]
    ]);
  }
}), lh = /* @__PURE__ */ $e(rh, [["__scopeId", "data-v-c9c252f8"]]);
var oh = Object.defineProperty, sh = Object.defineProperties, uh = Object.getOwnPropertyDescriptors, da = Object.getOwnPropertySymbols, fs = Object.prototype.hasOwnProperty, vs = Object.prototype.propertyIsEnumerable, cl = (e, t, n) => t in e ? oh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, un = (e, t) => {
  for (var n in t || (t = {}))
    fs.call(t, n) && cl(e, n, t[n]);
  if (da)
    for (var n of da(t))
      vs.call(t, n) && cl(e, n, t[n]);
  return e;
}, ch = (e, t) => sh(e, uh(t)), hs = (e, t) => {
  var n = {};
  for (var a in e)
    fs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && da)
    for (var a of da(e))
      t.indexOf(a) < 0 && vs.call(e, a) && (n[a] = e[a]);
  return n;
}, dl;
function dh(e, t) {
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
function Ia(e) {
  return !!(e && typeof e.then == "function");
}
function Xn(e, t) {
  return Ia(e) ? Promise.resolve(e).then(t) : t(e);
}
function Wa(e, t, n) {
  function a(i) {
    const r = t(i);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const i = n();
    return Ia(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function fl(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function fh(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function gs(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function st(e) {
  return gs(e) || [];
}
function vh(e, t) {
  return fh(t) ? st(t == null ? void 0 : t[e]) : st(t);
}
function bi(e) {
  return Array.from(new Set(e));
}
function ms(e) {
  return e && e.replace(/\/+$/, "");
}
function hh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const gh = (e, t) => fetch(e, t);
function mh(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const ys = (e = gh) => (t, n) => {
  let a = mh(n == null ? void 0 : n.headers);
  return a["x-api-key"] && (a = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, a)), e(t, Object.assign(Object.assign({}, n), { headers: a }));
};
function Pt(e) {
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
function yh(e, t, n) {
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
function bh(e, t) {
  let n = !0;
  function a() {
    return n;
  }
  const i = Object.freeze({
    onPendingLanguageChange: Pt(a),
    onLanguageChange: Pt(a),
    onLoadingChange: Pt(a),
    onFetchingChange: Pt(a),
    onInitialLoaded: Pt(a),
    onRunningChange: Pt(a),
    onCacheChange: Pt(a),
    onUpdate: yh(a, e, t),
    onPermanentChange: Pt(a),
    onError: Pt(a),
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
class vl extends Error {
  constructor(t, n, a = !1) {
    const { language: i, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = a, this.name = "RecordFetchError", this.language = i, this.namespace = r;
  }
}
class ph extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class hl extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const bs = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        bs(a).forEach((i, r) => {
          t.set(n + "." + r, i);
        });
        return;
      }
      t.set(n, a);
    }
  }), t;
}, wn = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, At = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function wh(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, y, h) {
    const b = At(g);
    s.set(b, {
      data: bs(y),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function y(p) {
      const w = new vl(g, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const h = t(g);
    if (Ia(h)) {
      const p = await h.catch(y);
      if (p !== void 0)
        return p;
    }
    const b = u[At(g)];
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
        const p = new vl(g, b, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(g)), h;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([y, h]) => {
        if (typeof h != "function") {
          const b = wn(y), p = s.get(y);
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
      const h = s.get(At(g));
      return h && y ? h.version === c : !!h;
    },
    getRecord(g) {
      var y;
      return (y = s.get(At(a(g)))) === null || y === void 0 ? void 0 : y.data;
    },
    getTranslation(g, y) {
      var h;
      return (h = s.get(At(g))) === null || h === void 0 ? void 0 : h.data.get(y);
    },
    getTranslationNs(g, y, h) {
      var b;
      for (const p of g)
        for (const w of y) {
          const k = (b = s.get(At({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (k != null)
            return [p];
        }
      return bi(g);
    },
    getTranslationFallback(g, y, h) {
      var b;
      for (const p of g)
        for (const w of y) {
          const k = (b = s.get(At({ language: w, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (k != null)
            return k;
        }
    },
    changeTranslation(g, y, h) {
      var b;
      const p = (b = s.get(At(g))) === null || b === void 0 ? void 0 : b.data;
      p == null || p.set(y, h), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: y }));
    },
    isFetching(g) {
      if (i())
        return !0;
      if (g === void 0)
        return o.size > 0;
      const y = st(g);
      return !!Array.from(o.keys()).find((h) => y.includes(wn(h).namespace));
    },
    isLoading(g, y) {
      const h = st(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = wn(b);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, y) {
      const h = g.map((p) => {
        const w = a(p), k = At(w), C = o.get(k);
        if (C)
          return {
            new: !1,
            promise: C,
            keyObject: w,
            cacheKey: k
          };
        const P = v(w, y) || Promise.resolve(void 0);
        return o.set(k, P), {
          new: !0,
          promise: P,
          keyObject: w,
          cacheKey: k
        };
      });
      r.notify(), l.notify();
      const b = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, w) => {
        const k = o.get(p.cacheKey) !== p.promise;
        if (p.new && !k) {
          o.delete(p.cacheKey);
          const C = b[w];
          C ? m.addRecord(p.keyObject, C) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, wn(y)), { data: h.data }));
    }
  });
  return m;
}
function ps(e, t) {
  var n = {};
  for (var a in e)
    Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
const Sh = {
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
}, pi = "invalid", Ch = "https://app.tolgee.io", kh = ({ key: e }) => e, _h = {
  defaultNs: "",
  observerOptions: Sh,
  observerType: "invisible",
  onFormatError: pi,
  apiUrl: Ch,
  fetch: ys(),
  onTranslationMissing: kh
}, wi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function gl(e, t) {
  const n = wi(_h, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = ms(n.apiUrl), e != null && e.fetch && (n.fetch = ys(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function xh(e, t, n, a, i, r, l, o) {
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
  }, c = async ({ keysAndDefaults: S, target: I }) => {
    var B;
    const N = S.map(({ key: F, ns: Z, defaultValue: re }) => ({
      key: F,
      defaultValue: re,
      fallbackNamespaces: a(Z),
      namespace: i({ key: F, ns: Z })[0],
      translation: r({
        key: F,
        ns: Z
      })
    }));
    (B = u.ui) === null || B === void 0 || B.handleElementClick(N, I);
  }, d = (S, I) => {
    var B;
    return ((B = u.observer) === null || B === void 0 ? void 0 : B.findPositions(S, I)) || [];
  };
  function f(S) {
    const I = r({
      key: S.key,
      ns: S.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, S), { translation: I, formatEnabled: !0 }));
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
  function k(S) {
    u.languageDetector = S;
  }
  function C() {
    return Wa(o.onError, (S) => new hl("Tolgee: Failed to load language", S), () => {
      var S;
      return (S = u.languageStorage) === null || S === void 0 ? void 0 : S.getLanguage(v());
    });
  }
  function P() {
    if (!u.languageDetector)
      return;
    const S = n();
    return Wa(o.onError, (I) => new ph("Tolgee: Failed to detect language", I), () => {
      var I;
      return (I = u.languageDetector) === null || I === void 0 ? void 0 : I.getLanguage(Object.assign({ availableLanguages: S }, v()));
    });
  }
  function A(S) {
    S && u.backends.push(S);
  }
  function R(S) {
    u.devBackend = S;
  }
  function G(S, I) {
    const B = Object.freeze({
      setFinalFormatter: h,
      addFormatter: y,
      setObserver: m,
      hasObserver: g,
      setUi: b,
      hasUi: p,
      setDevBackend: R,
      addBackend: A,
      setLanguageDetector: k,
      setLanguageStorage: w
    });
    I(S, B);
  }
  const V = Object.freeze({
    addPlugin: G,
    findPositions: d,
    run() {
      var S, I;
      const { apiKey: B, apiUrl: N, projectId: F, observerOptions: Z, tagNewKeys: re, filterTag: de } = t();
      u.ui = (S = s.ui) === null || S === void 0 ? void 0 : S.call(s, {
        apiKey: B,
        apiUrl: N,
        projectId: F,
        highlight: V.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (T) => o.onPermanentChange.emit(T),
        tagNewKeys: re,
        filterTag: de
      }), (I = u.observer) === null || I === void 0 || I.run({
        mouseHighlight: !0,
        options: Z,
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
      const S = n(), I = C();
      return Xn(I, (B) => (!S || S.includes(B)) && B ? B : P());
    },
    setStoredLanguage(S) {
      return Wa(o.onError, (I) => new hl("Tolgee: Failed to store language", I), () => {
        var I;
        return (I = u.languageStorage) === null || I === void 0 ? void 0 : I.setLanguage(S, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: S, namespace: I }) => {
      for (const B of u.backends) {
        const N = await B.getRecord(Object.assign({
          language: S,
          namespace: I
        }, v()));
        if (N !== void 0)
          return N;
      }
    },
    getBackendDevRecord: async ({ language: S, namespace: I }) => {
      var B;
      const { apiKey: N, apiUrl: F, projectId: Z, filterTag: re } = t();
      return (B = u.devBackend) === null || B === void 0 ? void 0 : B.getRecord(Object.assign({
        apiKey: N,
        apiUrl: F,
        projectId: Z,
        language: S,
        namespace: I,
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
    highlight: (S, I) => {
      var B, N;
      return ((N = (B = u.observer) === null || B === void 0 ? void 0 : B.highlight) === null || N === void 0 ? void 0 : N.call(B, S, I)) || { unhighlight() {
      } };
    },
    unwrap(S) {
      var I;
      return u.observer ? (I = u.observer) === null || I === void 0 ? void 0 : I.unwrap(S) : { text: S, keys: [] };
    },
    wrap(S) {
      var I;
      return u.observer ? (I = u.observer) === null || I === void 0 ? void 0 : I.wrap(S) : S.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(S) {
      var I, { formatEnabled: B } = S, N = ps(S, ["formatEnabled"]);
      const { key: F, translation: Z, defaultValue: re, noWrap: de, params: T, ns: O, orEmpty: L } = N, H = Z ?? re;
      let Y = "";
      Z == null && (Y = t().onTranslationMissing(N));
      let W = H ?? (L ? "" : Y);
      const z = e(), U = B || !(!((I = u.observer) === null || I === void 0) && I.outputNotFormattable), se = (fe) => u.observer && !de ? u.observer.wrap({
        key: F,
        translation: fe,
        defaultValue: re,
        params: T,
        ns: O
      }) : fe;
      W = se(W);
      try {
        if (H && z && U)
          for (const fe of u.formatters)
            W = fe.format({
              translation: W,
              language: z,
              params: T
            });
        u.finalFormatter && H && z && U && (W = u.finalFormatter.format({
          translation: W,
          language: z,
          params: T
        }));
      } catch (fe) {
        console.error(fe);
        const Ie = hh(fe) || pi, Ce = t().onFormatError, ve = typeof Ce;
        ve === "string" ? W = Ce : ve === "function" ? W = Ce(Ie, N) : W = pi, W = se(W);
      }
      return W;
    }
  });
  return V;
}
const ml = (e, t, n) => {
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
function Eh(e, t, n) {
  let a = gl(), i;
  const r = Object.freeze({
    init(l) {
      a = gl(l, a);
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
      return bi([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...st(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(l) {
      const o = l || r.getLanguage();
      return o ? bi([
        o,
        ...vh(o, a.initialOptions.fallbackLanguage)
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
        const l = Object.keys(a.initialOptions.staticData).map((o) => wn(o).language);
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
      l ? i = Object.assign(Object.assign({}, l), { apiUrl: ms(l.apiUrl) }) : i = void 0;
    }
  });
  return r;
}
function Ph(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: r } = e, l = ps(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: r
  }), { params: Object.assign({}, l) });
}
const fa = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Ph(a)), n)), n;
};
function Ah({ options: e }) {
  const t = bh(s, u), n = ml(!1, () => l.isFetching(), t.onFetchingChange.emit), a = ml(!1, () => k.isLoading(), t.onLoadingChange.emit), i = Eh(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = xh(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, h, f, t), l = wh(t, r.getBackendRecord, r.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
  e && v(e);
  let o;
  t.onUpdate.listen(() => {
    i.isRunning() && r.retranslate();
  });
  function s() {
    return i.getFallbackNs();
  }
  function u(C) {
    return i.getDefaultNs(C);
  }
  function c(C) {
    return [...st(u(C)), ...s()];
  }
  function d(C) {
    return [
      ...st(C ?? u()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(C, P, A) {
    const R = i.withDefaultNs(C), G = l.getTranslation(R, P);
    return l.changeTranslation(R, P, A), {
      revert() {
        l.changeTranslation(R, P, G);
      }
    };
  }
  function v(C) {
    i.init(C), l.addStaticData(i.getInitialOptions().staticData);
  }
  function m(C, P) {
    const A = i.getFallbackLangs(C), R = d(P), G = [];
    return A.forEach((V) => {
      R.forEach((S) => {
        l.exists({ language: V, namespace: S }, !0) || G.push({ language: V, namespace: S });
      });
    }), G;
  }
  function g(C, P) {
    const A = m(C, P);
    if (A.length)
      return Xn(k.loadRecords(A), () => {
      });
  }
  function y({ key: C, ns: P }) {
    const A = i.getFallbackLangs(), R = c(P ?? void 0);
    return l.getTranslationNs(R, A, C);
  }
  function h({ key: C, ns: P, language: A }) {
    const R = c(P ?? void 0), G = i.getFallbackLangs(A);
    return l.getTranslationFallback(R, G, C);
  }
  function b() {
    const C = Xn(p(), () => g());
    if (Ia(C))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(C).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const P = r.getInitialLanguage();
    return Xn(P, (A) => {
      const R = A || i.getInitialOptions().defaultLanguage;
      R && i.setLanguage(R);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(fl("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(fl(["defaultLanguage", "language"]));
  }
  const k = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
    init: v,
    getTranslation: h,
    changeTranslation: f,
    getTranslationNs: y,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(C) {
      i.getPendingLanguage() === C && i.getLanguage() === C || (i.setPendingLanguage(C), i.isRunning() && await g(C), C === i.getPendingLanguage() && (i.setLanguage(C), await r.setStoredLanguage(C)));
    },
    async addActiveNs(C, P) {
      P || i.addActiveNs(C), i.isRunning() && await g(void 0, C);
    },
    loadRecords(C) {
      return l.loadRecords(C, k.isDev());
    },
    async loadRecord(C) {
      return (await k.loadRecords([C]))[0];
    },
    isLoading(C) {
      return l.isLoading(i.getLanguage(), C);
    },
    isLoaded(C) {
      const P = i.getLanguage();
      if (!P)
        return !1;
      const A = i.getFallbackLangs(P), R = d(C), G = [];
      return A.forEach((V) => {
        R.forEach((S) => {
          l.exists({ language: V, namespace: S }) || G.push({ language: V, namespace: S });
        });
      }), G.length === 0;
    },
    t: (...C) => {
      const P = fa(...C), A = h(P);
      return r.formatTranslation(Object.assign(Object.assign({}, P), { translation: A }));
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
  return k;
}
function Ih(e) {
  const t = Ah({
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
const Th = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = wi(e.options, n), t;
    },
    init(n) {
      const a = Ih(wi(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, ws = 0, Si = 1, Bh = 2;
let Oh = class extends Error {
  constructor(t, n, a) {
    let i, r = "";
    t === ws ? i = "Empty parameter" : t === Si ? (i = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function yl(e) {
  return /\s/.test(e);
}
const Mt = 0, Ci = 1, Yn = 2, qa = 3, Xa = 4, Vh = /* @__PURE__ */ new Set([
  Yn,
  Ci,
  Mt
]), ki = "'", Lh = /* @__PURE__ */ new Set(["{", "}", ki]), Nh = (e) => /[0-9a-zA-Z_]/.test(e);
function Rh(e) {
  let t = Mt, n = "", a = "", i = "";
  const r = [], l = [];
  let o = 0;
  function s(f) {
    throw new Oh(f, o, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    Nh(i) || s(Si), a += i;
  }, d = () => {
    a === "" && s(ws), l.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case Mt:
        i === ki ? (n += i, t = Ci) : i === "{" ? (u(), t = qa) : (n += i, t = Mt);
        break;
      case Ci:
        Lh.has(i) ? (n = n.slice(0, -1) + i, t = Yn) : (n += i, t = Mt);
        break;
      case Yn:
        i === ki ? t = Mt : (n += i, t = Yn);
        break;
      case qa:
        i === "}" ? (d(), t = Mt) : yl(i) ? a !== "" && (d(), t = Xa) : (c(), t = qa);
        break;
      case Xa:
        i == "}" ? t = Mt : yl(i) ? t = Xa : s(Si);
    }
  return Vh.has(t) || s(Bh), u(), [r, l];
}
function Dh(e, t) {
  const [n, a] = Rh(e), i = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const l = t == null ? void 0 : t[a[r - 1]];
    if (l === void 0)
      throw new Error(`Missing parameter "${a[r - 1]}" in "${e}"`);
    i.push(String(l)), i.push(n[r]);
  }
  return i.join("");
}
function Mh() {
  return {
    format: ({ translation: e, params: t }) => Dh(e, t)
  };
}
const Fh = () => (e, t) => (t.setFinalFormatter(Mh()), e);
var Ya = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, bl = {};
(function(e) {
  function t(h, b) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(b);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function a(h) {
    for (var b = 0, p = Math.min(256 * 256, h.length + 1), w = new Uint16Array(p), k = [], C = 0; ; ) {
      var P = b < h.length;
      if (!P || C >= p - 1) {
        var A = w.subarray(0, C), R = A;
        if (k.push(String.fromCharCode.apply(null, R)), !P)
          return k.join("");
        h = h.subarray(b), b = 0, C = 0;
      }
      var G = h[b++];
      if ((G & 128) === 0)
        w[C++] = G;
      else if ((G & 224) === 192) {
        var V = h[b++] & 63;
        w[C++] = (G & 31) << 6 | V;
      } else if ((G & 240) === 224) {
        var V = h[b++] & 63, S = h[b++] & 63;
        w[C++] = (G & 31) << 12 | V << 6 | S;
      } else if ((G & 248) === 240) {
        var V = h[b++] & 63, S = h[b++] & 63, I = h[b++] & 63, B = (G & 7) << 18 | V << 12 | S << 6 | I;
        B > 65535 && (B -= 65536, w[C++] = B >>> 10 & 1023 | 55296, B = 56320 | B & 1023), w[C++] = B;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, w = 0, k = Math.max(32, p + (p >>> 1) + 7), C = new Uint8Array(k >>> 3 << 3); b < p; ) {
      var P = h.charCodeAt(b++);
      if (P >= 55296 && P <= 56319) {
        if (b < p) {
          var A = h.charCodeAt(b);
          (A & 64512) === 56320 && (++b, P = ((P & 1023) << 10) + (A & 1023) + 65536);
        }
        if (P >= 55296 && P <= 56319)
          continue;
      }
      if (w + 4 > C.length) {
        k += 8, k *= 1 + b / h.length * 2, k = k >>> 3 << 3;
        var R = new Uint8Array(k);
        R.set(C), C = R;
      }
      if ((P & 4294967168) === 0) {
        C[w++] = P;
        continue;
      } else if ((P & 4294965248) === 0)
        C[w++] = P >>> 6 & 31 | 192;
      else if ((P & 4294901760) === 0)
        C[w++] = P >>> 12 & 15 | 224, C[w++] = P >>> 6 & 63 | 128;
      else if ((P & 4292870144) === 0)
        C[w++] = P >>> 18 & 7 | 240, C[w++] = P >>> 12 & 63 | 128, C[w++] = P >>> 6 & 63 | 128;
      else
        continue;
      C[w++] = P & 63 | 128;
    }
    return C.slice ? C.slice(0, w) : C.subarray(0, w);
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
})(typeof window < "u" ? window : Ya);
const Hh = /* @__PURE__ */ dh({
  __proto__: null,
  default: bl
}, [bl]);
(dl = console.assert) == null || dl.call(console, Hh);
function $h(e, t) {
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
function Uh({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: a = 1,
  timeout: i = 300
}) {
  let r = !1;
  const l = () => new Promise((s, u) => {
    const c = $h(t, f);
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
function Gh() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: a, promise: i } = Uh({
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
const jh = "tolgee-in-context-tools.umd.min.js", zh = "@tolgee/in-context-tools", Wh = "InContextTools", qh = "https://cdn.jsdelivr.net/npm";
function Xh(e) {
  return new Promise((t, n) => {
    const a = document.createElement("script");
    a.src = e, a.addEventListener("load", () => t()), a.addEventListener("error", (i) => n(i.error)), document.head.appendChild(a);
  });
}
let Za = null;
function Yh(e) {
  return Za || (Za = Xh(
    `${qh}/@tolgee/web@${e}/dist/${jh}`
  ).then(() => window[zh][Wh])), Za;
}
const Ss = "__tolgee_apiKey", Cs = "__tolgee_apiUrl";
function pl() {
  const e = sessionStorage.getItem(Ss) || void 0, t = sessionStorage.getItem(Cs) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Zh() {
  sessionStorage.removeItem(Ss), sessionStorage.removeItem(Cs);
}
function Kh(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let ks = () => (e) => e;
const Qh = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Qh() && (ks = () => (e) => {
  const t = Gh(), n = () => ({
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
    const r = await Yh(
      "prerelease"
    );
    return (l) => {
      const o = pl();
      return l.addPlugin(r({ credentials: o })), l;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Kh(() => {
      t.update(n()).catch(Zh);
    });
  }), pl() && a().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const Jh = (e, t, n, a) => {
  var i = a, { signal: r } = i, l = hs(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, un({ signal: o.signal }, l));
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
function wl(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const eg = ({ namespace: e, language: t, prefix: n }) => e ? `${wl(n)}/${e}/${t}.json` : `${wl(n)}/${t}.json`;
function tg(e) {
  return e.json();
}
const Sl = {
  prefix: "/i18n",
  getPath: eg,
  getData: tg,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ng(e) {
  const t = ch(un(un({}, Sl), e), {
    headers: un(un({}, Sl.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: a,
    getData: i,
    headers: r,
    timeout: l,
    fallbackOnFail: o
  } = t, s = hs(t, [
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
        const v = await Jh(d, f, l, un({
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
const ag = (e) => (t, n) => (n.addBackend(ng(e)), t);
function ig() {
  return Th().use(ks());
}
const rg = () => (e) => e;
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
    const n = x(() => t.value.tolgee);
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
    wt(() => {
      t.value.isInitialRender = !1;
    });
    const a = q(!n.value.isLoaded());
    return mn(() => {
      n.value.run().finally(() => {
        a.value = !1;
      });
    }), $i(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const _s = (e) => {
  const t = gs(e), n = Pe("tolgeeContext"), a = x(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), r = a.value.onNsUpdate(() => {
    i.value = s(), l.value = !a.value.isLoaded(t);
  });
  r.subscribeNs(t), a.value.addActiveNs(t), $i(() => {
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
    const { t: e } = _s();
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
const Ta = (e) => {
  const { t, isLoading: n } = _s(e);
  return { t: x(() => (...i) => {
    const r = fa(...i);
    return t.value(r);
  }), isLoading: n };
}, lg = {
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
        const s = fa(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = fa(...o);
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
}, og = ["disabled", "aria-label"], sg = {
  key: 0,
  class: "gs-copy-button__label"
}, ug = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, cg = 2e3, dg = /* @__PURE__ */ Ae({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Ta(), r = q(!1);
    let l;
    const o = x(() => n.disabled || n.text === ""), s = x(() => r.value ? i.value("copied") : n.label ?? i.value("copy"));
    async function u() {
      var c;
      if (!o.value) {
        try {
          if (!((c = navigator.clipboard) != null && c.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (d) {
          a("error", d);
          return;
        }
        r.value = !0, clearTimeout(l), l = setTimeout(() => r.value = !1, cg), a("copied");
      }
    }
    return it(() => clearTimeout(l)), (c, d) => (X(), ue("button", {
      type: "button",
      class: j([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        { "gs-copy-button--icon-only": !n.label, "gs-copy-button--copied": r.value }
      ]),
      disabled: o.value,
      "aria-label": n.label ? void 0 : s.value,
      onClick: u
    }, [
      E(ke(Se), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: me(() => [
          ut(ye(r.value ? "mdi-check" : "mdi-content-copy"), 1)
        ]),
        _: 1
      }),
      n.label ? (X(), ue("span", sg, ye(s.value), 1)) : Oe("", !0),
      _("span", ug, ye(r.value ? ke(i)("copied") : ""), 1)
    ], 10, og));
  }
}), xs = /* @__PURE__ */ $e(dg, [["__scopeId", "data-v-8b524231"]]), fg = { class: "gs-code-block__header" }, vg = {
  key: 0,
  class: "gs-code-block__title"
}, hg = { class: "gs-code-block__pre" }, gg = /* @__PURE__ */ Ae({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Ta();
    return (a, i) => (X(), ue("div", {
      class: j(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      _("div", fg, [
        t.title ? (X(), ue("span", vg, ye(t.title), 1)) : Oe("", !0),
        E(xs, {
          class: "gs-code-block__copy",
          text: t.code,
          label: ke(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      _("pre", hg, [
        _("code", null, ye(t.code), 1)
      ])
    ], 2));
  }
}), mg = /* @__PURE__ */ $e(gg, [["__scopeId", "data-v-e96395c3"]]), yg = ["aria-label"], bg = {
  key: 0,
  class: "gs-color-picker-label"
}, pg = { class: "sr-only" }, wg = /* @__PURE__ */ Ae({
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
    const n = e, a = t, { t: i } = Ta(), r = x(() => n.placeholder ?? i.value("select_a_color")), l = x(
      () => {
        var o;
        return (o = n.colorModes) != null && o.length ? n.colorModes : ["hex"];
      }
    );
    return (o, s) => (X(), Te(ke(Dn), {
      "close-on-content-click": !1,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: me(({ props: u }) => [
        _("div", J({
          "aria-label": `Open color picker. Current color: ${o.modelValue || "white"}`,
          class: ["gs-color-picker", { "gs-color-picker-disabled": o.disabled }],
          role: "button",
          tabindex: "0"
        }, u, {
          onClick: s[2] || (s[2] = gr(() => {
          }, ["stop"]))
        }), [
          o.label ? (X(), ue("label", bg, ye(o.label), 1)) : Oe("", !0),
          E(ke(Pn), {
            "aria-label": o.label || r.value,
            disabled: o.disabled,
            "model-value": o.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            variant: "outlined",
            "onUpdate:modelValue": s[1] || (s[1] = (c) => a("update:modelValue", c))
          }, ba({
            prepend: me(() => [
              _("div", {
                style: te({ backgroundColor: o.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, [
                _("span", pg, ye(o.modelValue || "white"), 1)
              ], 4)
            ]),
            _: 2
          }, [
            o.clearable && o.modelValue && !o.disabled ? {
              name: "append",
              fn: me(() => [
                E(ke(Se), {
                  "aria-label": "Clear color selection",
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: s[0] || (s[0] = gr((c) => a("update:modelValue", ""), ["stop"]))
                })
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, yg)
      ]),
      default: me(() => [
        E(ke(Rf), null, {
          default: me(() => [
            E(ke(ss), { class: "pa-0" }, {
              default: me(() => [
                E(ke(Lv), {
                  "aria-label": `Color picker for ${o.label || "color selection"}`,
                  "model-value": o.modelValue,
                  modes: l.value,
                  "onUpdate:modelValue": s[3] || (s[3] = (u) => a("update:modelValue", u))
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
}), Sg = /* @__PURE__ */ $e(wg, [["__scopeId", "data-v-bc7772c6"]]), Cg = { class: "gs-calendar__header" }, kg = { class: "gs-calendar__body" }, _g = 10, xg = 5, Eg = /* @__PURE__ */ Ae({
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
    function i(V, S) {
      if (!V) return;
      const I = typeof V == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(V) : null, B = I ? new Date(+I[1], +I[2] - 1, +I[3]) : new Date(V);
      if (!Number.isNaN(B.getTime()))
        return S === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const r = x(() => i(n.min, "start")), l = x(() => i(n.max, "end")), o = x(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = x(() => {
      const [V] = o.value, S = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const I = [];
      for (const B = new Date(V); B <= S; B.setDate(B.getDate() + 1))
        I.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return I;
    });
    function u() {
      const V = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && V < r.value ? r.value : l.value && V > l.value ? l.value : V;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = x(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), g = x(() => r.value ?? new Date(m - _g, 0, 1)), y = x(() => l.value ?? new Date(m + xg, 11, 31)), h = x(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), b = x(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function p(V, S) {
      if (!n.allowedDates) return !0;
      for (const I = new Date(V); I <= S; I.setDate(I.getDate() + 1))
        if (n.allowedDates(new Date(I))) return !0;
      return !1;
    }
    const w = (V) => p(new Date(d.value, V, 1), new Date(d.value, V + 1, 0)), k = (V) => p(new Date(V, 0, 1), new Date(V, 11, 31));
    function C(V) {
      f.value = f.value === V ? "days" : V;
    }
    function P(V) {
      const S = new Date(d.value, c.value + V, 1);
      c.value = S.getMonth(), d.value = S.getFullYear();
    }
    function A(V) {
      c.value = V, f.value = "days";
    }
    function R(V) {
      d.value = V, f.value = "days";
    }
    function G(V) {
      const S = [].concat(V).map((I) => new Date(I));
      n.range ? a("update:modelValue", S) : S[0] && a("update:modelValue", S[0]);
    }
    return (V, S) => (X(), Te(yi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8"
    }, {
      default: me(() => [
        _("div", Cg, [
          E(ht, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: S[0] || (S[0] = (I) => C("months"))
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
            onClick: S[1] || (S[1] = (I) => C("years"))
          }, {
            default: me(() => [
              ut(ye(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(Nv),
          _("div", {
            class: j(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            E(ht, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !h.value,
              onClick: S[2] || (S[2] = (I) => P(-1))
            }, null, 8, ["disabled"]),
            E(ht, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: S[3] || (S[3] = (I) => P(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        _("div", kg, [
          f.value === "months" ? (X(), Te($v, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": A
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (X(), Te(Gv, {
            key: 1,
            "model-value": d.value,
            min: g.value,
            max: y.value,
            "allowed-years": k,
            color: "green",
            "onUpdate:modelValue": R
          }, null, 8, ["model-value", "min", "max"])) : (X(), Te(Fv, {
            key: 2,
            "model-value": s.value,
            month: c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            multiple: V.range ? "range" : !1,
            "allowed-dates": V.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": G,
            "onUpdate:month": S[4] || (S[4] = (I) => c.value = I),
            "onUpdate:year": S[5] || (S[5] = (I) => d.value = I)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Es = /* @__PURE__ */ $e(Eg, [["__scopeId", "data-v-de12f18e"]]), Pg = ["aria-busy"], Ag = {
  key: 0,
  class: "gs-filter__title"
}, Ig = ["disabled", "aria-pressed", "aria-label", "title", "aria-haspopup", "aria-expanded", "onClick"], Tg = {
  key: 0,
  class: "gs-filter__title"
}, Cl = 48, Bg = /* @__PURE__ */ Ae({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    date: { default: null },
    minDate: { default: void 0 },
    maxDate: { default: void 0 },
    allowedDates: { type: Function, default: void 0 },
    loading: { type: Boolean, default: !1 },
    iconOnly: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:date"],
  setup(e, { emit: t }) {
    const n = e, a = t;
    function i(p, w) {
      if (p.date) return c(p, w.currentTarget);
      p.value !== n.modelValue && a("update:modelValue", p.value);
    }
    const r = q(null), l = q(), o = q(null), s = x(() => n.categories.some((p) => p.date)), u = x({
      get: () => !!r.value,
      set: (p) => {
        p || (r.value = null);
      }
    });
    function c(p, w) {
      l.value = w, o.value = p.value === n.modelValue ? n.date : null, r.value = p;
    }
    le(r, (p, w) => {
      var k, C;
      p || !w || (k = document.activeElement) != null && k.closest(".gs-filter__calendar") && ((C = l.value) == null || C.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const w = r.value;
      !w || !p || (o.value = p, !(w.date === "range" && (!Array.isArray(p) || p.length < 2)) && (a("update:date", p), w.value !== n.modelValue && a("update:modelValue", w.value), r.value = null));
    }
    const f = x(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = q(null), m = q(!1), g = q(!1);
    function y() {
      const p = v.value;
      p && (m.value = p.scrollLeft > 1, g.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function h(p) {
      var A, R;
      const w = v.value, k = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !k) return;
      const C = k.offsetLeft, P = C + k.offsetWidth;
      C < w.scrollLeft ? (A = w.scrollTo) == null || A.call(w, { left: C - Cl, behavior: p }) : P > w.scrollLeft + w.clientWidth && ((R = w.scrollTo) == null || R.call(w, { left: P + Cl - w.clientWidth, behavior: p }));
    }
    let b;
    return wt(() => {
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
        `gs-filter--${p.variant}`,
        { "gs-filter--icon-only": p.iconOnly },
        { "gs-filter--fade-start": m.value, "gs-filter--fade-end": g.value }
      ]),
      role: "group",
      "aria-busy": p.loading || void 0,
      onScrollPassive: y
    }, [
      p.loading ? (X(!0), ue(pe, { key: 0 }, Vt(f.value, (k) => (X(), ue("span", {
        key: k.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Ke(p.$slots, "icon", {
          category: k,
          active: !1
        }, void 0, !0),
        p.iconOnly ? Oe("", !0) : (X(), ue("span", Ag, ye(k.title), 1))
      ]))), 128)) : (X(!0), ue(pe, { key: 1 }, Vt(p.categories, (k) => {
        var C;
        return X(), ue("button", {
          key: k.value,
          type: "button",
          class: j([
            "gs-filter__option",
            { "gs-filter__option--active": k.value === p.modelValue }
          ]),
          style: te(
            k.activeColor ? { "--gs-filter-active-bg": k.activeColor } : void 0
          ),
          disabled: k.disabled,
          "aria-pressed": k.value === p.modelValue,
          "aria-label": p.iconOnly ? k.title : void 0,
          title: p.iconOnly ? k.title : void 0,
          "aria-haspopup": k.date ? "dialog" : void 0,
          "aria-expanded": k.date ? ((C = r.value) == null ? void 0 : C.value) === k.value : void 0,
          onClick: (P) => i(k, P)
        }, [
          Ke(p.$slots, "icon", {
            category: k,
            active: k.value === p.modelValue
          }, () => [
            k.date ? (X(), Te(Se, {
              key: 0,
              icon: k.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Oe("", !0)
          ], !0),
          p.iconOnly ? Oe("", !0) : (X(), ue("span", Tg, ye(k.title), 1))
        ], 14, Ig);
      }), 128)),
      s.value ? (X(), Te(Dn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": w[0] || (w[0] = (k) => u.value = k),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: me(() => {
          var k;
          return [
            E(Es, {
              "model-value": o.value,
              range: ((k = r.value) == null ? void 0 : k.date) === "range",
              min: p.minDate,
              max: p.maxDate,
              "allowed-dates": p.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : Oe("", !0)
    ], 42, Pg));
  }
}), Og = /* @__PURE__ */ $e(Bg, [["__scopeId", "data-v-a33a7202"]]), Vg = Ae({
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
    (X(!0), ue(pe, null, Vt(e.tabs, (l, o) => (X(), ue("button", {
      key: o,
      class: j(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ye(l.label), 11, Ng))), 128))
  ]);
}
const Dg = /* @__PURE__ */ $e(Vg, [["render", Rg], ["__scopeId", "data-v-b020e60d"]]), Mg = ["src"], Fg = /* @__PURE__ */ Ae({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = x(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), a = x(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), i = x(() => {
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
        gap: r.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      r.icon && r.icon.startsWith("mdi") ? (X(), Te(Se, {
        key: 0,
        icon: r.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : r.icon && !r.icon.startsWith("mdi") ? (X(), ue("img", {
        key: 1,
        src: r.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Mg)) : Oe("", !0),
      _("span", {
        style: te({ color: n.value, fontWeight: r.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ye(r.label), 5)
    ], 4));
  }
}), Hg = /* @__PURE__ */ $e(Fg, [["__scopeId", "data-v-6b4861a9"]]), $g = /* @__PURE__ */ Ae({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    const t = Object.keys(Fl());
    return (n, a) => (X(), Te(Pf, J({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, n.$attrs), ba({ _: 2 }, [
      Vt(ke(t), (i) => ({
        name: i,
        fn: me((r) => [
          Ke(n.$slots, i, Dl(Ml(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ug = /* @__PURE__ */ $e($g, [["__scopeId", "data-v-6bd0f20a"]]), Gg = /* @__PURE__ */ Ae({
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
var _i = 9e15, Xt = 1e9, xi = "0123456789abcdef", va = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ha = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ei = {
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
  maxE: _i,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Ps, Ot, oe = !0, Ba = "[DecimalError] ", Ut = Ba + "Invalid argument: ", As = Ba + "Precision limit exceeded", Is = Ba + "crypto unavailable", Ts = "[object Decimal]", je = Math.floor, Le = Math.pow, zg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Wg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, qg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Bs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, dt = 1e7, ae = 7, Xg = 9007199254740991, Yg = va.length - 1, Pi = ha.length - 1, M = { toStringTag: Ts };
M.absoluteValue = M.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), K(e);
};
M.ceil = function() {
  return K(new this.constructor(this), this.e + 1, 2);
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
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ae, a.rounding = 1, n = Zg(a, Rs(a, n)), a.precision = e, a.rounding = t, K(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
M.cubeRoot = M.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (oe = !1, r = c.s * Le(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = He(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Le(n, 1 / 3), e = je((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = _e(u.plus(c).times(o), u.plus(s), l + 2, 1), He(o.d).slice(0, l) === (n = He(a.d)).slice(0, l))
      if (n = n.slice(l - 3, l + 1), n == "9999" || !i && n == "4999") {
        if (!i && (K(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        l += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (K(a, e + 1, 1), t = !a.times(a).times(a).eq(c));
        break;
      }
  return oe = !0, K(a, e, d.rounding, t);
};
M.decimalPlaces = M.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - je(this.e / ae)) * ae, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
M.dividedBy = M.div = function(e) {
  return _e(this, new this.constructor(e));
};
M.dividedToIntegerBy = M.divToInt = function(e) {
  var t = this, n = t.constructor;
  return K(_e(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
M.equals = M.eq = function(e) {
  return this.cmp(e) === 0;
};
M.floor = function() {
  return K(new this.constructor(this), this.e + 1, 3);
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
  n = l.precision, a = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, i = r.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Va(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = vn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return K(r, l.precision = n, l.rounding = a, !0);
};
M.hyperbolicSine = M.sinh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  if (!i.isFinite() || i.isZero()) return new r(i);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(i.e, i.sd()) + 4, r.rounding = 1, a = i.d.length, a < 3)
    i = vn(r, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Va(5, e)), i = vn(r, 2, i, i, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = i.times(i), i = i.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, K(i, t, n, !0);
};
M.hyperbolicTangent = M.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, _e(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
};
M.inverseCosine = M.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), a = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? gt(t, a, i) : new t(0) : new t(NaN) : e.isZero() ? gt(t, a + 4, i).times(0.5) : (t.precision = a + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = a, t.rounding = i, e.times(2));
};
M.inverseHyperbolicCosine = M.acosh = function() {
  var e, t, n = this, a = n.constructor;
  return n.lte(1) ? new a(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, a.rounding = 1, oe = !1, n = n.times(n).minus(1).sqrt().plus(n), oe = !0, a.precision = e, a.rounding = t, n.ln()) : new a(n);
};
M.inverseHyperbolicSine = M.asinh = function() {
  var e, t, n = this, a = n.constructor;
  return !n.isFinite() || n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, a.rounding = 1, oe = !1, n = n.times(n).plus(1).sqrt().plus(n), oe = !0, a.precision = e, a.rounding = t, n.ln());
};
M.inverseHyperbolicTangent = M.atanh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? K(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = _e(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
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
    if (u.abs().eq(1) && d + 4 <= Pi)
      return l = gt(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Pi)
      return l = gt(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ae + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (oe = !1, t = Math.ceil(o / ae), a = 1, s = u.times(u), l = new c(u), i = u; e !== -1; )
    if (i = i.times(s), r = l.minus(i.div(a += 2)), i = i.times(s), l = r.plus(i.div(a += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), oe = !0, K(l, c.precision = d, c.rounding = f, !0);
};
M.isFinite = function() {
  return !!this.d;
};
M.isInteger = M.isInt = function() {
  return !!this.d && je(this.e / ae) > this.d.length - 2;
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
  if (oe = !1, o = d + v, l = Ht(u, o), a = t ? ga(c, o + 10) : Ht(e, o), s = _e(l, a, o, 1), An(s.d, i = d, f))
    do
      if (o += 10, l = Ht(u, o), a = t ? ga(c, o + 10) : Ht(e, o), s = _e(l, a, o, 1), !r) {
        +He(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = K(s, d + 1, 0));
        break;
      }
    while (An(s.d, i += 10, f));
  return oe = !0, K(s, d, f);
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
    return oe ? K(e, o, s) : e;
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
  return u[0] ? (e.d = u, e.e = Oa(u, n), oe ? K(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
M.modulo = M.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? K(new a(n), a.precision, a.rounding) : (oe = !1, a.modulo == 9 ? (t = _e(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = _e(n, e, 0, a.modulo, 1), t = t.times(e), oe = !0, n.minus(t));
};
M.naturalExponential = M.exp = function() {
  return Ai(this);
};
M.naturalLogarithm = M.ln = function() {
  return Ht(this);
};
M.negated = M.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, K(e);
};
M.plus = M.add = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), oe ? K(e, o, s) : e;
  if (r = je(d.e / ae), a = je(e.e / ae), u = u.slice(), i = r - a, i) {
    for (i < 0 ? (n = u, i = -i, l = c.length) : (n = c, a = r, l = u.length), r = Math.ceil(o / ae), l = r > l ? r + 1 : l + 1, i > l && (i = l, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, i = c.length, l - i < 0 && (i = l, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / dt | 0, u[i] %= dt;
  for (t && (u.unshift(t), ++a), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Oa(u, a), oe ? K(e, o, s) : e;
};
M.precision = M.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ut + e);
  return n.d ? (t = Os(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
M.round = function() {
  var e = this, t = e.constructor;
  return K(new t(e), e.e + 1, t.rounding);
};
M.sine = M.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ae, a.rounding = 1, n = Qg(a, Rs(a, n)), a.precision = e, a.rounding = t, K(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.squareRoot = M.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (oe = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = He(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = je((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(_e(l, r, n + 2, 1)).times(0.5), He(r.d).slice(0, n) === (t = He(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (K(r, s + 1, 0), r.times(r).eq(l))) {
          a = r;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (K(a, s + 1, 1), e = !a.times(a).eq(l));
        break;
      }
  return oe = !0, K(a, s, c.rounding, e);
};
M.tangent = M.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = _e(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, K(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.times = M.mul = function(e) {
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
  return t ? ++n : r.shift(), e.d = r, e.e = Oa(r, n), oe ? K(e, d.precision, d.rounding) : e;
};
M.toBinary = function(e, t) {
  return vr(this, 2, e, t);
};
M.toDecimalPlaces = M.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Xe(e, 0, Xt), t === void 0 ? t = a.rounding : Xe(t, 0, 8), K(n, e + n.e + 1, t));
};
M.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = pt(a, !0) : (Xe(e, 0, Xt), t === void 0 ? t = i.rounding : Xe(t, 0, 8), a = K(new i(a), e + 1, t), n = pt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = pt(i) : (Xe(e, 0, Xt), t === void 0 ? t = r.rounding : Xe(t, 0, 8), a = K(new r(i), e + i.e + 1, t), n = pt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
M.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), a = s = new g(0), t = new g(a), r = t.e = Os(m) - v.e - 1, l = r % ae, t.d[0] = Le(10, l < 0 ? ae + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error(Ut + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (oe = !1, o = new g(He(m)), c = g.precision, g.precision = r = m.length * ae * 2; d = _e(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = _e(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = _e(u, a, r, 1).minus(v).abs().cmp(_e(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], g.precision = c, oe = !0, f;
};
M.toHexadecimal = M.toHex = function(e, t) {
  return vr(this, 16, e, t);
};
M.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Xe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (oe = !1, n = _e(n, e, 0, t, 1).times(e), oe = !0, K(n)) : (e.s = n.s, n = e), n;
};
M.toNumber = function() {
  return +this;
};
M.toOctal = function(e, t) {
  return vr(this, 8, e, t);
};
M.toPower = M.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Le(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return K(o, a, r);
  if (t = je(e.e / ae), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Xg)
    return i = Vs(s, o, n, a), e.s < 0 ? new s(1).div(i) : K(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Le(+o, u), t = n == 0 || !isFinite(n) ? je(u * (Math.log("0." + He(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (oe = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Ai(e.times(Ht(o, a + n)), a), i.d && (i = K(i, a + 5, 1), An(i.d, a, r) && (t = a + 10, i = K(Ai(e.times(Ht(o, t + n)), t), t + 5, 1), +He(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = K(i, a + 1, 0)))), i.s = l, oe = !0, s.rounding = r, K(i, a, r));
};
M.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = pt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Xe(e, 1, Xt), t === void 0 ? t = i.rounding : Xe(t, 0, 8), a = K(new i(a), e, t), n = pt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toSignificantDigits = M.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Xe(e, 1, Xt), t === void 0 ? t = a.rounding : Xe(t, 0, 8)), K(new a(n), e, t);
};
M.toString = function() {
  var e = this, t = e.constructor, n = pt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
M.truncated = M.trunc = function() {
  return K(new this.constructor(this), this.e + 1, 1);
};
M.valueOf = M.toJSON = function() {
  var e = this, t = e.constructor, n = pt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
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
function An(e, t, n, a) {
  var i, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += ae, i = 0) : (i = Math.ceil((t + 1) / ae), t %= ae), r = Le(10, ae - t), o = e[i] % r | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 100 | 0) == Le(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[i + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : l = ((a || n < 4) && o + 1 == r || !a && n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 1e3 | 0) == Le(10, t - 3) - 1, l;
}
function Zn(e, t, n) {
  for (var a, i = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = i.length; r--; ) i[r] *= t;
    for (i[0] += xi.indexOf(e.charAt(l++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Zg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Va(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = vn(e, 1, t.times(i), new e(1));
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
    var u, c, d, f, v, m, g, y, h, b, p, w, k, C, P, A, R, G, V, S, I = a.constructor, B = a.s == i.s ? 1 : -1, N = a.d, F = i.d;
    if (!N || !N[0] || !F || !F[0])
      return new I(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (N ? F && N[0] == F[0] : !F) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          N && N[0] == 0 || !F ? B * 0 : B / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = dt, v = ae, c = je(a.e / v) - je(i.e / v)), V = F.length, R = N.length, h = new I(B), b = h.d = [], d = 0; F[d] == (N[d] || 0); d++) ;
    if (F[d] > (N[d] || 0) && c--, r == null ? (C = r = I.precision, l = I.rounding) : o ? C = r + (a.e - i.e) + 1 : C = r, C < 0)
      b.push(1), m = !0;
    else {
      if (C = C / v + 2 | 0, d = 0, V == 1) {
        for (f = 0, F = F[0], C++; (d < R || f) && C--; d++)
          P = f * s + (N[d] || 0), b[d] = P / F | 0, f = P % F | 0;
        m = f || d < R;
      } else {
        for (f = s / (F[0] + 1) | 0, f > 1 && (F = e(F, f, s), N = e(N, f, s), V = F.length, R = N.length), A = V, p = N.slice(0, V), w = p.length; w < V; ) p[w++] = 0;
        S = F.slice(), S.unshift(0), G = F[0], F[1] >= s / 2 && ++G;
        do
          f = 0, u = t(F, p, V, w), u < 0 ? (k = p[0], V != w && (k = k * s + (p[1] || 0)), f = k / G | 0, f > 1 ? (f >= s && (f = s - 1), g = e(F, f, s), y = g.length, w = p.length, u = t(g, p, y, w), u == 1 && (f--, n(g, V < y ? S : F, y, s))) : (f == 0 && (u = f = 1), g = F.slice()), y = g.length, y < w && g.unshift(0), n(p, g, w, s), u == -1 && (w = p.length, u = t(F, p, V, w), u < 1 && (f++, n(p, V < w ? S : F, w, s))), w = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[w++] = N[A] || 0 : (p = [N[A]], w = 1);
        while ((A++ < R || p[0] !== void 0) && C--);
        m = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Ps = m;
    else {
      for (d = 1, f = b[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, K(h, o ? r + h.e + 1 : r, l, m);
    }
    return h;
  };
}();
function K(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (r = t - i, r < 0)
      r += ae, l = t, c = d[f = 0], s = c / Le(10, i - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / ae), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, r %= ae, l = r - ae + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      r %= ae, l = r - ae + i, s = l < 0 ? 0 : c / Le(10, i - l - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % Le(10, i - l - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / Le(10, i - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Le(10, (ae - t % ae) % ae), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Le(10, ae - r), d[f] = l > 0 ? (c / Le(10, i - l) % Le(10, l) | 0) * o : 0), u)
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
function pt(e, t, n) {
  if (!e.isFinite()) return Ns(e);
  var a, i = e.e, r = He(e.d), l = r.length;
  return t ? (n && (a = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Ft(a) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (r = "0." + Ft(-i - 1) + r, n && (a = n - l) > 0 && (r += Ft(a))) : i >= l ? (r += Ft(i + 1 - l), n && (a = n - i - 1) > 0 && (r = r + "." + Ft(a))) : ((a = i + 1) < l && (r = r.slice(0, a) + "." + r.slice(a)), n && (a = n - l) > 0 && (i + 1 === l && (r += "."), r += Ft(a))), r;
}
function Oa(e, t) {
  var n = e[0];
  for (t *= ae; n >= 10; n /= 10) t++;
  return t;
}
function ga(e, t, n) {
  if (t > Yg)
    throw oe = !0, n && (e.precision = n), Error(As);
  return K(new e(va), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Pi) throw Error(As);
  return K(new e(ha), t, n, !0);
}
function Os(e) {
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
function Vs(e, t, n, a) {
  var i, r = new e(1), l = Math.ceil(a / ae + 4);
  for (oe = !1; ; ) {
    if (n % 2 && (r = r.times(t), _l(r.d, l) && (i = !0)), n = je(n / 2), n === 0) {
      n = r.d.length - 1, i && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), _l(t.d, l);
  }
  return oe = !0, r;
}
function kl(e) {
  return e.d[e.d.length - 1] & 1;
}
function Ls(e, t, n) {
  for (var a, i, r = new e(t[0]), l = 0; ++l < t.length; ) {
    if (i = new e(t[l]), !i.s) {
      r = i;
      break;
    }
    a = r.cmp(i), (a === n || a === 0 && r.s === n) && (r = i);
  }
  return r;
}
function Ai(e, t) {
  var n, a, i, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (oe = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(Le(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = K(r.times(e), s, 1), n = n.times(++c), o = l.plus(_e(r, n, s, 1)), He(o.d).slice(0, s) === He(l.d).slice(0, s)) {
      for (i = d; i--; ) l = K(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && An(l.d, s - a, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return K(l, f.precision = m, v, oe = !0);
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
  if (t == null ? (oe = !1, c = p) : c = t, h.precision = c += m, n = He(y), a = n.charAt(0), Math.abs(r = g.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = He(g.d), a = n.charAt(0), v++;
    r = g.e, a > 1 ? (g = new h("0." + n), r++) : g = new h(a + "." + n.slice(1));
  } else
    return u = ga(h, c + 2, p).times(r + ""), g = Ht(new h(a + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? K(g, p, b, oe = !0) : g;
  for (d = g, s = l = g = _e(g.minus(1), g.plus(1), c, 1), f = K(g.times(g), c, 1), i = 3; ; ) {
    if (l = K(l.times(f), c, 1), u = s.plus(_e(l, new h(i), c, 1)), He(u.d).slice(0, c) === He(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(ga(h, c + 2, p).times(r + ""))), s = _e(s, new h(v), c, 1), t == null)
        if (An(s.d, c - m, b, o))
          h.precision = c += m, u = l = g = _e(d.minus(1), d.plus(1), c, 1), f = K(g.times(g), c, 1), i = o = 1;
        else
          return K(s, h.precision = p, b, oe = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Ns(e) {
  return String(e.s * e.s / 0);
}
function Kn(e, t) {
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
function Kg(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Bs.test(t)) return Kn(e, t);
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
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Vs(a, new a(n), r, r * 2)), u = Zn(t, n, dt), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Oa(u, c), e.d = u, oe = !1, l && (e = _e(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Le(2, s) : Mn.pow(2, s))), oe = !0, e);
}
function Qg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : vn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Va(5, n)), t = vn(e, 2, t, t);
  for (var i, r = new e(5), l = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(r.plus(i.times(l.times(i).minus(o))));
  return t;
}
function vn(e, t, n, a, i) {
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
function Va(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Rs(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), r = i.times(0.5);
  if (t = t.abs(), t.lte(r))
    return Ot = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ot = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(r))
      return Ot = kl(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Ot = kl(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function vr(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Xe(n, 1, Xt), a === void 0 ? a = v.rounding : Xe(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Ns(e);
  else {
    for (c = pt(e), l = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = Zn(pt(f), 10, i), f.e = f.d.length), d = Zn(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = _e(e, f, n, a, 0, i), d = e.d, r = e.e, u = Ps), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += xi.charAt(d[l]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = Zn(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (l = 1, c = "1."; l < s; l++) c += xi.charAt(d[l]);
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
function _l(e, t) {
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
  return K(e = new this(e), e.e + 1, 2);
}
function cm(e, t, n) {
  return new this(e).clamp(t, n);
}
function dm(e) {
  if (!e || typeof e != "object") throw Error(Ba + "Object expected");
  var t, n, a, i = e.defaults === !0, r = [
    "precision",
    1,
    Xt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -9e15,
    0,
    "toExpPos",
    0,
    _i,
    "maxE",
    0,
    _i,
    "minE",
    -9e15,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], i && (this[n] = Ei[n]), (a = e[n]) !== void 0)
      if (je(a) === a && a >= r[t + 1] && a <= r[t + 2]) this[n] = a;
      else throw Error(Ut + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ei[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Is);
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
function Ds(e) {
  var t, n, a;
  function i(r) {
    var l, o, s, u = this;
    if (!(u instanceof i)) return new i(r);
    if (u.constructor = i, xl(r)) {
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
      return Kn(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), Bs.test(r) ? Kn(u, r) : Kg(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, Kn(u, r.toString());
    throw Error(Ut + r);
  }
  if (i.prototype = M, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = dm, i.clone = Ds, i.isDecimal = xl, i.abs = Jg, i.acos = em, i.acosh = tm, i.add = nm, i.asin = am, i.asinh = im, i.atan = rm, i.atanh = lm, i.atan2 = om, i.cbrt = sm, i.ceil = um, i.clamp = cm, i.cos = fm, i.cosh = vm, i.div = hm, i.exp = gm, i.floor = mm, i.hypot = ym, i.ln = bm, i.log = pm, i.log10 = Sm, i.log2 = wm, i.max = Cm, i.min = km, i.mod = _m, i.mul = xm, i.pow = Em, i.random = Pm, i.round = Am, i.sign = Im, i.sin = Tm, i.sinh = Bm, i.sqrt = Om, i.sub = Vm, i.sum = Lm, i.tan = Nm, i.tanh = Rm, i.trunc = Dm, e === void 0 && (e = {}), e && e.defaults !== !0)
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
  return K(e = new this(e), e.e + 1, 3);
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
function xl(e) {
  return e instanceof Mn || e && e.toStringTag === Ts || !1;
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
function Cm() {
  return Ls(this, arguments, -1);
}
function km() {
  return Ls(this, arguments, 1);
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
      throw Error(Is);
  else for (; r < a; ) o[r++] = Math.random() * 1e7 | 0;
  for (a = o[--r], e %= ae, a && e && (i = Le(10, ae - e), o[r] = (a / i | 0) * i); o[r] === 0; r--) o.pop();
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
  return K(e = new this(e), e.e + 1, this.rounding);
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
function Om(e) {
  return new this(e).sqrt();
}
function Vm(e, t) {
  return new this(e).sub(t);
}
function Lm() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (oe = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return oe = !0, K(n, this.precision, this.rounding);
}
function Nm(e) {
  return new this(e).tan();
}
function Rm(e) {
  return new this(e).tanh();
}
function Dm(e) {
  return K(e = new this(e), e.e + 1, 1);
}
M[Symbol.for("nodejs.util.inspect.custom")] = M.toString;
M[Symbol.toStringTag] = "Decimal";
var Mn = M.constructor = Ds(Ei);
va = new Mn(va);
ha = new Mn(ha);
var Ii = function(e, t) {
  return Ii = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Ii(e, t);
};
function La(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Ii(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var be = function() {
  return be = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, be.apply(this, arguments);
};
function Mm(e, t) {
  var n = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
function Ka(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, r; a < i; a++)
    (r || !(a in t)) && (r || (r = Array.prototype.slice.call(t, 0, a)), r[a] = t[a]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function Qa(e, t) {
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
function Ms(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function Fs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function $m(e, t) {
  var n = e.length === 1 ? Hm : Ms;
  return Fs(e, this, n, t.cache.create(), t.serializer);
}
function Um(e, t) {
  return Fs(e, this, Ms, t.cache.create(), t.serializer);
}
var Gm = function() {
  return JSON.stringify(arguments);
};
function hr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
hr.prototype.get = function(e) {
  return this.cache[e];
};
hr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var jm = {
  create: function() {
    return new hr();
  }
}, Ja = {
  variadic: Um
}, he;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(he || (he = {}));
var Ee;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ee || (Ee = {}));
var hn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(hn || (hn = {}));
function El(e) {
  return e.type === Ee.literal;
}
function zm(e) {
  return e.type === Ee.argument;
}
function Hs(e) {
  return e.type === Ee.number;
}
function $s(e) {
  return e.type === Ee.date;
}
function Us(e) {
  return e.type === Ee.time;
}
function Gs(e) {
  return e.type === Ee.select;
}
function js(e) {
  return e.type === Ee.plural;
}
function Wm(e) {
  return e.type === Ee.pound;
}
function zs(e) {
  return e.type === Ee.tag;
}
function Ws(e) {
  return !!(e && typeof e == "object" && e.type === hn.number);
}
function Ti(e) {
  return !!(e && typeof e == "object" && e.type === hn.dateTime);
}
var qs = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, qm = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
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
function Zm(e) {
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
function Km(e) {
  return e.replace(/^(.*?)-/, "");
}
var Pl = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Xs = /^(@+)?(\+|#+)?[rs]?$/g, Qm = /(\*)(0+)|(#+)(0+)|(0+)/g, Ys = /^(0+)$/;
function Al(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Xs, function(n, a, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length) : i === "+" ? t.minimumSignificantDigits = a.length : a[0] === "#" ? t.maximumSignificantDigits = a.length : (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function Zs(e) {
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
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Ys.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Il(e) {
  var t = {}, n = Zs(e);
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
        t.style = "unit", t.unit = Km(i.options[0]);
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
        t = be(be(be({}, t), { notation: "scientific" }), i.options.reduce(function(s, u) {
          return be(be({}, s), Il(u));
        }, {}));
        continue;
      case "engineering":
        t = be(be(be({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return be(be({}, s), Il(u));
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
    if (Ys.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (Pl.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Pl, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = i.options[0];
      r === "w" ? t = be(be({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = be(be({}, t), Al(r)));
      continue;
    }
    if (Xs.test(i.stem)) {
      t = be(be({}, t), Al(i.stem));
      continue;
    }
    var l = Zs(i.stem);
    l && (t = be(be({}, t), l));
    var o = Jm(i.stem);
    o && (t = be(be({}, t), o));
  }
  return t;
}
var zn = {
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
  var i = zn[a || ""] || zn[n || ""] || zn["".concat(n, "-001")] || zn["001"];
  return i[0];
}
var ei, a0 = new RegExp("^".concat(qs.source, "*")), i0 = new RegExp("".concat(qs.source, "*$"));
function ge(e, t) {
  return { start: e, end: t };
}
var r0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), l0 = !!String.fromCodePoint, o0 = !!Object.fromEntries, s0 = !!String.prototype.codePointAt, u0 = !!String.prototype.trimStart, c0 = !!String.prototype.trimEnd, d0 = !!Number.isSafeInteger, f0 = d0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Bi = !0;
try {
  var v0 = Qs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Bi = ((ei = v0.exec("a")) === null || ei === void 0 ? void 0 : ei[0]) === "a";
} catch {
  Bi = !1;
}
var Tl = r0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Oi = l0 ? String.fromCodePoint : (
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
), Bl = (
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
), Ks = s0 ? (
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
function Qs(e, t) {
  return new RegExp(e, t);
}
var Vi;
if (Bi) {
  var Ol = Qs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Vi = function(t, n) {
    var a;
    Ol.lastIndex = n;
    var i = Ol.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Vi = function(t, n) {
    for (var a = []; ; ) {
      var i = Ks(t, n);
      if (i === void 0 || Js(i) || p0(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Oi.apply(void 0, a);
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
          } else if (r === 60 && !this.ignoreTag && Li(this.peek() || 0)) {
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
          if (this.isEOF() || !Li(this.char()))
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
      return Oi.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Oi(a));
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
      var t = this.clonePosition(), n = this.offset(), a = Vi(this.message, n), i = n + a.length;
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
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var g = ge(i, this.clonePosition());
          if (u && Tl(u == null ? void 0 : u.style, "::", 0)) {
            var y = h0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Ee.number, value: a, location: g, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(he.EXPECT_DATE_TIME_SKELETON, g);
              var h = y;
              this.locale && (h = t0(y, this.locale));
              var f = {
                type: hn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Xm(h) : {}
              }, b = o === "date" ? Ee.date : Ee.time;
              return {
                val: { type: b, value: a, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ee.number : o === "date" ? Ee.date : Ee.time,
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
            return this.error(he.EXPECT_SELECT_ARGUMENT_OPTIONS, ge(p, be({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), k = 0;
          if (o !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, he.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), k = d.val;
          }
          var C = this.tryParsePluralOrSelectOptions(t, o, n, w);
          if (C.err)
            return C;
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var P = ge(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ee.select,
              value: a,
              options: Bl(C.val),
              location: P
            },
            err: null
          } : {
            val: {
              type: Ee.plural,
              value: a,
              options: Bl(C.val),
              offset: k,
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
        a = Zm(t);
      } catch {
        return this.error(he.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: hn.number,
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
      var n = Ks(this.message, t);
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
      if (Tl(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && Js(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), a = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return a ?? null;
    }, e;
  }()
);
function Li(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function y0(e) {
  return Li(e) || e === 47;
}
function b0(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function Js(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function p0(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Ni(e) {
  e.forEach(function(t) {
    if (delete t.location, Gs(t) || js(t))
      for (var n in t.options)
        delete t.options[n].location, Ni(t.options[n].value);
    else Hs(t) && Ws(t.style) || ($s(t) || Us(t)) && Ti(t.style) ? delete t.style.location : zs(t) && Ni(t.children);
  });
}
function w0(e, t) {
  t === void 0 && (t = {}), t = be({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new m0(e, t).parse();
  if (n.err) {
    var a = SyntaxError(he[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Ni(n.val), n.val;
}
var gn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(gn || (gn = {}));
var Na = (
  /** @class */
  function(e) {
    La(t, e);
    function t(n, a, i) {
      var r = e.call(this, n) || this;
      return r.code = a, r.originalMessage = i, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Vl = (
  /** @class */
  function(e) {
    La(t, e);
    function t(n, a, i, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), gn.INVALID_VALUE, r) || this;
    }
    return t;
  }(Na)
), S0 = (
  /** @class */
  function(e) {
    La(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), gn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Na)
), C0 = (
  /** @class */
  function(e) {
    La(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), gn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Na)
), We;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(We || (We = {}));
function k0(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== We.literal || n.type !== We.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function _0(e) {
  return typeof e == "function";
}
function Qn(e, t, n, a, i, r, l) {
  if (e.length === 1 && El(e[0]))
    return [
      {
        type: We.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (El(c)) {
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
      throw new C0(d, l);
    var f = i[d];
    if (zm(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? We.literal : We.object,
        value: f
      });
      continue;
    }
    if ($s(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Ti(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: We.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Us(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Ti(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: We.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Hs(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : Ws(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: We.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (zs(c)) {
      var m = c.children, g = c.value, y = i[g];
      if (!_0(y))
        throw new S0(g, "function", l);
      var h = Qn(m, t, n, a, i, r), b = y(h.map(function(k) {
        return k.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(k) {
        return {
          type: typeof k == "string" ? We.literal : We.object,
          value: k
        };
      }));
    }
    if (Gs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Vl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, Qn(p.value, t, n, a, i));
      continue;
    }
    if (js(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Na(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, gn.MISSING_INTL_API, l);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Vl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, Qn(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return k0(o);
}
function x0(e, t) {
  return t ? be(be(be({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = be(be({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function E0(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = x0(e[a], t[a]), n;
  }, be({}, e)) : e;
}
function ti(e) {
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
    getNumberFormat: Qa(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.NumberFormat).bind.apply(t, Ka([void 0], n, !1)))();
    }, {
      cache: ti(e.number),
      strategy: Ja.variadic
    }),
    getDateTimeFormat: Qa(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Ka([void 0], n, !1)))();
    }, {
      cache: ti(e.dateTime),
      strategy: Ja.variadic
    }),
    getPluralRules: Qa(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, Ka([void 0], n, !1)))();
    }, {
      cache: ti(e.pluralRules),
      strategy: Ja.variadic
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
        return Qn(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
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
        this.ast = e.__parse(t, be(be({}, o), { locale: this.resolvedLocale }));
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
}, B0 = () => (e, t) => (t.setFinalFormatter(T0()), e), O0 = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, V0 = "Set your own", L0 = "Copy", N0 = "Copied", R0 = "Select a color", D0 = {
  rules: O0,
  set_your_own: V0,
  copy: L0,
  copied: N0,
  select_a_color: R0
}, M0 = ["en"], F0 = [...M0, "en-US"], H0 = {
  en: D0
}, eu = ig().use(rg()).use(Fh()).use(B0()), $0 = window.location.hostname.startsWith("deploy-preview");
$0 && eu.use(ag({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const at = eu.init({
  availableLanguages: [...F0],
  language: "en",
  staticData: H0
}), U0 = (e) => e == null ? !0 : Number(e) >= 0 && new Mn(Number(e)).modulo(0.01).toNumber() === 0, G0 = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : at.t("rules.positive_integer"), j0 = (e = 240) => (t) => (t || "").length <= e || at.t("rules.max_length", { limit: e }), z0 = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || at.t("rules.min_length", { limit: e }), W0 = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || at.t("rules.max_value", { limit: e }), q0 = (e = 0, t) => (n) => Number(n) >= e || t || at.t("rules.min_value", { limit: e }), X0 = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || at.t("rules.url");
  }
  return !e || at.t("rules.required");
}, Y0 = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Z0 = (e) => !!e || at.t("rules.required"), K0 = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || at.t("rules.email"), Q0 = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, J0 = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || at.t("form_hint_password_complexity"), ey = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, ty = (e) => (t) => (t == null ? void 0 : t.length) >= e || at.t("rules.array_min_length", { limit: e }), tu = Ae({
  data() {
    return {
      rules: {
        arrayMinLength: ty,
        domain: Y0,
        email: K0,
        emailName: Q0,
        maxlength: j0,
        maxTwoDecimal: U0,
        maxValue: W0,
        minlength: z0,
        minValue: q0,
        password: J0,
        positiveInteger: G0,
        required: Z0,
        unique: ey,
        url: X0
      }
    };
  }
}), ny = Ae({
  name: "GsInput",
  mixins: [tu],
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
function ay(e, t, n, a, i, r) {
  return X(), Te(Pn, J({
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
  }), ba({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: me(() => [
        Ke(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const nu = /* @__PURE__ */ $e(ny, [["render", ay], ["__scopeId", "data-v-7750213e"]]), iy = /* @__PURE__ */ Ae({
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
    const n = e, a = t, i = q(!1), r = q(null), l = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), o = x(() => {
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
    return (c, d) => (X(), Te(Dn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: me(({ props: f }) => [
        E(Pn, J({ ...c.$attrs, ...f }, {
          "model-value": o.value,
          "hide-details": c.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": c.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => v || a("update:modelValue", c.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: me(() => [
        E(Es, {
          "model-value": r.value ?? c.modelValue,
          range: c.range,
          min: c.min,
          max: c.max,
          "allowed-dates": c.allowedDates,
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), ry = { class: "gs-action-button__label" }, ly = { class: "gs-action-button__item-content" }, oy = { class: "gs-action-button__item-text" }, sy = { class: "gs-action-button__item-title" }, uy = { class: "gs-action-button__item-description" }, cy = /* @__PURE__ */ Ae({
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
    const n = e, a = t, i = (l = Rl()) == null ? void 0 : l.appContext.config.globalProperties.$router;
    function r(o, s) {
      o.to && i && i.push(o.to), a("select", o, s);
    }
    return (o, s) => (X(), Te(ke(Dn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: me(({ props: u }) => [
        E(ke(ht), J(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: me(() => [
            E(ke(Se), { size: "20" }, {
              default: me(() => s[0] || (s[0] = [
                ut("mdi-plus")
              ])),
              _: 1
            })
          ]),
          append: me(() => [
            E(ke(Se), { size: "20" }, {
              default: me(() => s[1] || (s[1] = [
                ut("mdi-chevron-down")
              ])),
              _: 1
            })
          ]),
          default: me(() => [
            _("span", ry, ye(n.label), 1)
          ]),
          _: 2
        }, 1040, ["class", "style", "disabled"])
      ]),
      default: me(() => [
        E(ke(es), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: me(() => [
            (X(!0), ue(pe, null, Vt(n.items, (u, c) => (X(), Te(ke(En), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: me(() => [
                _("div", ly, [
                  E(ke(Se), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: me(() => [
                      ut(ye(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  _("div", oy, [
                    _("span", sy, ye(u.title), 1),
                    _("span", uy, ye(u.text), 1)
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
}), dy = /* @__PURE__ */ $e(cy, [["__scopeId", "data-v-b5e0b226"]]), fy = ["aria-disabled", "aria-label"], vy = /* @__PURE__ */ Ae({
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
    const n = e, a = t, i = x(() => [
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
      "aria-disabled": l.disabled,
      "aria-label": l.ariaLabel,
      class: j(i.value),
      style: te({
        padding: l.padding,
        width: l.width,
        height: l.height
      }),
      role: "button",
      onClick: r
    }, [
      Ke(l.$slots, "default", {}, void 0, !0)
    ], 14, fy));
  }
}), Ri = /* @__PURE__ */ $e(vy, [["__scopeId", "data-v-cc98c1b9"]]), hy = { class: "gs-tooltip" }, gy = { class: "gs-tooltip__popup" }, my = /* @__PURE__ */ Ae({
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
    ), a = x(() => t.placement || "top");
    return (i, r) => (X(), ue("div", hy, [
      E(Yv, {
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
          i.$slots.activator ? Ke(i.$slots, "activator", {
            key: 0,
            props: l
          }, void 0, !0) : (X(), ue("div", J({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            E(Se, {
              icon: "mdi-information-outline",
              size: i.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: me(() => [
          _("div", gy, ye(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), au = /* @__PURE__ */ $e(my, [["__scopeId", "data-v-f2322950"]]), yy = { class: "gs-preset-input" }, by = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, py = { class: "gs-preset-input__card-content" }, wy = { class: "gs-preset-input__card-label" }, Sy = { class: "gs-preset-input__card-value" }, Cy = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, ky = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, _y = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, xy = /* @__PURE__ */ Ae({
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
    const { t: n } = Ta(), a = e, i = x(() => a.presets.findIndex((c) => c.value === a.modelValue)), r = q(!1);
    wt(() => {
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
    return (c, d) => (X(), ue("div", yy, [
      _("div", by, [
        (X(!0), ue(pe, null, Vt(a.presets, (f, v) => (X(), Te(Ri, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => s(v)
        }, {
          default: me(() => [
            _("div", py, [
              _("div", wy, [
                ut(ye(f.label) + " ", 1),
                f.info ? (X(), Te(au, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Oe("", !0)
              ]),
              _("div", Sy, ye(a.prefix || "") + ye(f.value) + ye(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        E(Ri, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: me(() => [
            _("div", Cy, [
              _("div", ky, ye(ke(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (X(), ue("div", _y, [
        E(nu, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, ba({ _: 2 }, [
          c.prependInner ? {
            name: "prepend-inner",
            fn: me(() => [
              _("strong", null, ye(c.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Oe("", !0)
    ]));
  }
}), Ey = /* @__PURE__ */ $e(xy, [["__scopeId", "data-v-4fa71879"]]), Py = {
  key: 0,
  class: "simple-table__loading"
}, Ay = { class: "simple-table__header" }, Iy = ["aria-hidden"], Ty = {
  key: 2,
  class: "simple-table__empty"
}, By = /* @__PURE__ */ Ae({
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
    const n = e, a = t, i = x(() => ({
      "--simple-table-min-height": n.minHeight
    })), r = (l) => {
      n.rowsClickable && a("row-click", l);
    };
    return (l, o) => (X(), ue("div", {
      class: j(["simple-table", { "simple-table--clickable": l.rowsClickable }]),
      style: te(i.value)
    }, [
      l.loading ? (X(), ue("div", Py, [
        (X(!0), ue(pe, null, Vt(l.skeletonRowCount, (s) => (X(), Te(qv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : l.items.length ? (X(), ue(pe, { key: 1 }, [
        _("div", Ay, [
          (X(!0), ue(pe, null, Vt(l.columns, (s) => (X(), ue("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ye(s.label), 9, Iy))), 128))
        ]),
        (X(!0), ue(pe, null, Vt(l.items, (s) => (X(), Te(ya(l.rowsClickable ? "button" : "div"), J({
          key: s.key,
          class: "simple-table__row",
          ref_for: !0
        }, l.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: me(() => [
            Ke(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (X(), ue("div", Ty, [
        Ke(l.$slots, "empty")
      ]))
    ], 6));
  }
}), Oy = {
  key: 1,
  class: "gs-layout-card__description"
}, Vy = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ly = {
  key: 1,
  class: "gs-layout-card__body"
}, Ny = {
  key: 2,
  class: "gs-layout-card__footer"
}, Ry = /* @__PURE__ */ Ae({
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
    const t = e, n = fu(), a = Fl(), i = x(() => [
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
    ]), r = x(() => {
      const l = { ...n };
      return delete l.class, l;
    });
    return (l, o) => (X(), ue("section", J({ class: i.value }, r.value), [
      l.title || l.description || l.$slots.header || l.$slots.actions ? (X(), ue("header", {
        key: 0,
        class: j([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        Ke(l.$slots, "header", {}, () => [
          _("div", {
            class: j([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": l.description }
            ])
          }, [
            l.title ? (X(), Te(ya(l.titleTag), {
              key: 0,
              class: j(["gs-layout-card__title", `gs-layout-card__title--${l.titleSize}`])
            }, {
              default: me(() => [
                ut(ye(l.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Oe("", !0),
            l.description ? (X(), ue("p", Oy, ye(l.description), 1)) : Oe("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (X(), ue("div", Vy, [
          Ke(l.$slots, "actions", {}, void 0, !0)
        ])) : Oe("", !0)
      ], 2)) : Oe("", !0),
      l.$slots.default ? (X(), ue("div", Ly, [
        Ke(l.$slots, "default", {}, void 0, !0)
      ])) : Oe("", !0),
      l.$slots.footer ? (X(), ue("div", Ny, [
        Ke(l.$slots, "footer", {}, void 0, !0)
      ])) : Oe("", !0)
    ], 16));
  }
}), Dy = /* @__PURE__ */ $e(Ry, [["__scopeId", "data-v-184a34e0"]]), My = {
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
}, Fy = vu({
  icons: {
    defaultSet: "mdi",
    aliases: yc,
    sets: {
      mdi: bc
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: My
    }
  }
});
function Hy(e) {
  e.use(lg, { tolgee: at }).use(Fy);
}
const $y = {
  GsButton: lh,
  GsAlertBar: ah,
  GsFilter: Og,
  GsCopyButton: xs,
  GsCodeBlock: mg,
  GsColorPicker: Sg,
  GsTabs: Dg,
  GsTag: Hg,
  GsSelect: Ug,
  GsDivider: jg,
  GsInput: nu,
  GsDateInput: iy,
  RulesMixin: tu,
  GsActionButton: dy,
  GsActionCard: Ri,
  GsTooltip: au,
  GsPresetInput: Ey,
  GsSimpleTable: By,
  GsLayoutCard: Dy
}, zy = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Hy(e);
    for (const [t, n] of Object.entries($y))
      e.component(t, n);
  }
};
export {
  dy as GsActionButton,
  Ri as GsActionCard,
  ah as GsAlertBar,
  lh as GsButton,
  mg as GsCodeBlock,
  Sg as GsColorPicker,
  xs as GsCopyButton,
  iy as GsDateInput,
  jg as GsDivider,
  Og as GsFilter,
  nu as GsInput,
  Dy as GsLayoutCard,
  Ey as GsPresetInput,
  Ug as GsSelect,
  By as GsSimpleTable,
  Dg as GsTabs,
  Hg as GsTag,
  au as GsTooltip,
  tu as RulesMixin,
  zy as default
};
