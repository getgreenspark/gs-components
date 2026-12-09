import { reactive as tn, watchEffect as vt, toRef as D, Fragment as we, shallowRef as oe, capitalize as Gl, camelize as Ui, isVNode as vu, Comment as hu, unref as pe, warn as Ca, getCurrentInstance as jl, inject as Be, computed as x, provide as tt, ref as q, defineComponent as Pe, h as Dn, onBeforeUnmount as nt, watch as le, readonly as Gi, onScopeDispose as Ze, effectScope as ji, toRaw as Le, TransitionGroup as zi, Transition as Lt, createVNode as A, mergeProps as ee, toRefs as mu, createElementVNode as _, normalizeStyle as te, normalizeClass as j, toValue as Nt, isRef as oi, onBeforeMount as wn, nextTick as $e, withDirectives as je, vShow as rn, onMounted as St, onUpdated as gu, useId as Rt, Text as yu, resolveDynamicComponent as Sn, toDisplayString as ce, Teleport as zl, onDeactivated as bu, cloneVNode as pu, createTextVNode as Xe, normalizeProps as Wl, guardReactiveProps as ql, onUnmounted as Wi, openBlock as H, createElementBlock as K, createCommentVNode as ye, createBlock as Ie, withCtx as fe, renderSlot as xe, renderList as ct, withKeys as fn, withModifiers as on, createSlots as _a, useSlots as Xl, shallowReactive as wu, useAttrs as Su } from "vue";
import { createVuetify as ku } from "vuetify";
function U(e, t) {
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
const de = U({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Ne = typeof window < "u", qi = Ne && "IntersectionObserver" in window, wr = Ne && "EyeDropper" in window;
function Sr(e, t, n) {
  Cu(e, t), t.set(e, n);
}
function Cu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function kr(e, t, n) {
  return e.set(Yl(e, t), n), n;
}
function Pt(e, t) {
  return e.get(Yl(e, t));
}
function Yl(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Kl(e, t, n) {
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
function _u(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Kl(e, t.split("."), n));
}
function ht(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const i = t(e, n);
    return typeof i > "u" ? n : i;
  }
  if (typeof t == "string") return _u(e, t, n);
  if (Array.isArray(t)) return Kl(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function Xi(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, a) => t + a);
}
function ae(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function si(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Cr(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Zl(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const _r = Object.freeze({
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
}), xu = Object.freeze({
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
function xa(e, t) {
  const n = {};
  for (const a of t)
    Object.prototype.hasOwnProperty.call(e, a) && (n[a] = e[a]);
  return n;
}
function xr(e, t, n) {
  const a = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((l) => l instanceof RegExp ? l.test(r) : l === r) ? a[r] = e[r] : i[r] = e[r];
  return [a, i];
}
function zt(e, t) {
  const n = {
    ...e
  };
  return t.forEach((a) => delete n[a]), n;
}
const Ql = /^on[^a-z]/, Jl = (e) => Ql.test(e), Eu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function eo(e) {
  const [t, n] = xr(e, [Ql]), a = zt(t, Eu), [i, r] = xr(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(r, a), [i, r];
}
function Je(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Pu(e, t) {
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
function Er(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function Pr(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function Au(e) {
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
    if (Cr(r) && Cr(l)) {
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
function to(e) {
  return e.map((t) => t.type === we ? to(t.children) : t).flat();
}
function Jt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Jt.cache.has(e)) return Jt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Jt.cache.set(e, t), t;
}
Jt.cache = /* @__PURE__ */ new Map();
function En(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => En(e, n)).flat(1);
  if (t.suspense)
    return En(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => En(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return En(e, t.component.subTree).flat(1);
  }
  return [];
}
var sn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap();
class Iu {
  constructor(t) {
    Sr(this, sn, []), Sr(this, Zt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Zt, this)] = t, kr(Zt, this, (Pt(Zt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Zt, this)).concat(Pt(sn, this).slice(0, Pt(Zt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, kr(Zt, this, 0);
  }
}
function Tu(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function Yi(e) {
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
function oa(e, t) {
  return e.includes(t);
}
function no(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ye = () => [Function, Array];
function Ar(e, t) {
  return t = "on" + Gl(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function ao(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const i of e)
      i(...n);
  else typeof e == "function" && e(...n);
}
function sa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function io(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    i += r, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function An(e, t) {
  var a, i, r, l;
  const n = sa(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (l = n[t]) == null || l.focus();
  else {
    const o = io(n, t);
    o ? o.focus() : An(e, t === "next" ? "first" : "last");
  }
}
function ua(e, t) {
  if (!(Ne && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function ro(e) {
  return e.some((t) => vu(t) ? t.type === hu ? !1 : t.type !== we || ro(t.children) : !0) ? e : null;
}
function Bu(e, t) {
  if (!Ne || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Ou(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), r = i.left, l = i.top, o = i.right, s = i.bottom;
  return n >= r && n <= o && a >= l && a <= s;
}
function ca() {
  const e = oe(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Zl(e.value)
  }), t;
}
function Ir(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function lo(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Vu(e) {
  const t = {};
  for (const n in e)
    t[Ui(n)] = e[n];
  return t;
}
const oo = ["top", "bottom"], Lu = ["start", "end", "left", "right"];
function ui(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = oa(oo, n) ? "start" : oa(Lu, n) ? "top" : "center"), {
    side: Tr(n, t),
    align: Tr(a, t)
  };
}
function Tr(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function Ha(e) {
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
function Ua(e) {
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
function Br(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Or(e) {
  return oa(oo, e.side) ? "y" : "x";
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
function Vr(e, t) {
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
function so(e) {
  return Array.isArray(e) ? new yt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function Nu(e) {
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
function Ki(e) {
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
function vn(e, t, n) {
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
const ea = /* @__PURE__ */ new WeakMap();
function Ru(e, t) {
  Object.keys(t).forEach((n) => {
    if (Jl(n)) {
      const a = no(n), i = ea.get(e);
      if (t[n] == null)
        i == null || i.forEach((r) => {
          const [l, o] = r;
          l === a && (e.removeEventListener(a, o), i.delete(r));
        });
      else if (!i || ![...i].some((r) => r[0] === a && r[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const r = i || /* @__PURE__ */ new Set();
        r.add([a, t[n]]), ea.has(e) || ea.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Du(e, t) {
  Object.keys(t).forEach((n) => {
    if (Jl(n)) {
      const a = no(n), i = ea.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Lr = 0.2126729, Nr = 0.7151522, Rr = 0.072175, Mu = 0.55, Fu = 0.58, $u = 0.57, Hu = 0.62, Yn = 0.03, Dr = 1.45, Uu = 5e-4, Gu = 1.25, ju = 1.25, Mr = 0.078, Fr = 12.82051282051282, Kn = 0.06, $r = 1e-3;
function Hr(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, r = (t.r / 255) ** un, l = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Lr + a * Nr + i * Rr, u = r * Lr + l * Nr + o * Rr;
  if (s <= Yn && (s += (Yn - s) ** Dr), u <= Yn && (u += (Yn - u) ** Dr), Math.abs(u - s) < Uu) return 0;
  let c;
  if (u > s) {
    const d = (u ** Mu - s ** Fu) * Gu;
    c = d < $r ? 0 : d < Mr ? d - d * Fr * Kn : d - Kn;
  } else {
    const d = (u ** Hu - s ** $u) * ju;
    c = d > -$r ? 0 : d > -Mr ? d - d * Fr * Kn : d + Kn;
  }
  return c * 100;
}
function Gt(e) {
  Ca(`Vuetify: ${e}`);
}
function uo(e) {
  Ca(`Vuetify error: ${e}`);
}
function zu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, Ca(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Wu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], qu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Xu(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], r = qu, l = Wu;
  t = r(t / 255), n = r(n / 255), a = r(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = l[o][0] * t + l[o][1] * n + l[o][2] * a;
  return i;
}
function ci(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Yu(e) {
  return ci(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Ur = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, Ku = {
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
  hsl: (e, t, n, a) => Gr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => Gr({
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
    return (isNaN(e) || e < 0 || e > 16777215) && Gt(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Ur.test(e)) {
    const {
      groups: t
    } = e.match(Ur), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((r, l) => r.endsWith("%") || // unitless slv are %
    l > 0 && l < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return Ku[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || Gt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Gt(`'${e}' is not a valid hex(a) color`), vo(t);
  } else if (typeof e == "object") {
    if (Qt(e, ["r", "g", "b"]))
      return e;
    if (Qt(e, ["h", "s", "l"]))
      return bt(Zi(e));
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
function Gr(e) {
  return bt(Zi(e));
}
function Mn(e) {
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
function di(e) {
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
function Zi(e) {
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
function co(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function fo(e) {
  return co(bt(e));
}
function Zn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function Zu(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return `#${[Zn(t), Zn(n), Zn(a), i !== void 0 ? Zn(Math.round(i * 255)) : ""].join("")}`;
}
function vo(e) {
  e = Ju(e);
  let [t, n, a, i] = Au(e, 2).map((r) => parseInt(r, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function Qu(e) {
  const t = vo(e);
  return Mn(t);
}
function ho(e) {
  return Zu(bt(e));
}
function Ju(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = Pr(Pr(e, 6), 8, "F")), e;
}
function jr(e) {
  const t = Bt(e);
  return Xu(t)[1];
}
function ec(e, t) {
  const n = jr(e), a = jr(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function tc(e) {
  const t = Math.abs(Hr(Bt(0), Bt(e)));
  return Math.abs(Hr(Bt(16777215), Bt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function De(e, t) {
  const n = jl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = De(e).type;
  return Jt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function nc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : De("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const da = Symbol.for("vuetify:defaults");
function Qi() {
  const e = Be(da);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ln(e, t) {
  const n = Qi(), a = q(e), i = x(() => {
    if (pe(t == null ? void 0 : t.disabled)) return n.value;
    const l = pe(t == null ? void 0 : t.scoped), o = pe(t == null ? void 0 : t.reset), s = pe(t == null ? void 0 : t.root);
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
  return tt(da, i), i;
}
function ac(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Jt(t)] < "u");
}
function ic() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Qi();
  const a = De("useDefaults");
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
      if (ac(a.vnode, u)) return c;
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
    const s = nc(da, a);
    tt(da, x(() => l.value ? Tt((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
  }
  return {
    props: r,
    provideSubDefaults: o
  };
}
function Ct(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Gt("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = U(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(a) {
      return xa(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const r = Qi();
      if (!r.value) return e._setup(a, i);
      const {
        props: l,
        provideSubDefaults: o
      } = ic(a, a._as ?? e.name, r), s = e._setup(l, i);
      return o(), s;
    };
  }
  return e;
}
function ne() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Pe)(t);
}
function Ea(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return ne()({
    name: n ?? Gl(Ui(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...de()
    },
    setup(a, i) {
      let {
        slots: r
      } = i;
      return () => {
        var l;
        return Dn(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (l = r.default) == null ? void 0 : l.call(r));
      };
    }
  });
}
function mo(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const fa = "cubic-bezier(0.4, 0, 0.2, 1)", rc = "cubic-bezier(0.0, 0, 0.2, 1)", lc = "cubic-bezier(0.4, 0, 1, 1)";
function go(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? oc(e) : Ji(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function va(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Ji(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Ji(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function oc(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function sc(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ie(e) {
  const t = De("useRender");
  t.render = e;
}
function gn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = ca(), a = q();
  if (Ne) {
    const i = new ResizeObserver((r) => {
      e == null || e(r, i), r.length && (t === "content" ? a.value = r[0].contentRect : a.value = r[0].target.getBoundingClientRect());
    });
    nt(() => {
      i.disconnect();
    }), le(() => n.el, (r, l) => {
      l && (i.unobserve(l), a.value = void 0), r && i.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: Gi(a)
  };
}
function an(e, t) {
  let n;
  function a() {
    n = ji(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), a();
    }) : t());
  }
  le(e, (i) => {
    i && !n ? a() : i || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Ze(() => {
    n == null || n.stop();
  });
}
function Ae(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = De("useProxiedModel"), l = q(e[t] !== void 0 ? e[t] : n), o = Jt(t), u = o !== t ? x(() => {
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
      const f = i(d), v = Le(u.value ? e[t] : l.value);
      v === f || a(v) === d || (l.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : l.value
  }), c;
}
const yo = Symbol.for("vuetify:locale");
function Fn() {
  const e = Be(yo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function lt() {
  const e = Be(yo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const fi = Symbol.for("vuetify:theme"), Me = U({
  theme: String
}, "theme");
function We(e) {
  De("provideTheme");
  const t = Be(fi, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = D(() => e.theme ?? t.name.value), a = D(() => t.themes.value[n.value]), i = D(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return tt(fi, r), r;
}
function uc() {
  De("useTheme");
  const e = Be(fi, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const He = U({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), cc = U({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function at(e, t, n) {
  return ne()({
    name: e,
    props: cc({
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
        const o = a.group ? zi : Lt;
        return Dn(o, {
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
function bo(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return ne()({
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
      const l = a.group ? zi : Lt;
      return () => Dn(l, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, r.default);
    }
  });
}
function po() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = Ui(`offset-${n}`);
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
const dc = U({
  target: [Object, Array]
}, "v-dialog-transition"), Ga = /* @__PURE__ */ new WeakMap(), wo = ne()({
  name: "VDialogTransition",
  props: dc(),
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
        const l = Wr(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        Ga.set(i, l);
        const f = vn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: rc
        });
        (v = zr(i)) == null || v.forEach((m) => {
          vn(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: fa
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
        !Ga.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Wr(e.target, i) : l = Ga.get(i);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        vn(i, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: lc
        }).finished.then(() => r()), (v = zr(i)) == null || v.forEach((m) => {
          vn(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: fa
          });
        });
      },
      onAfterLeave(i) {
        i.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? A(Lt, ee({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : A(Lt, {
      name: "dialog-transition"
    }, n);
  }
});
function zr(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function Wr(e, t) {
  const n = so(e), a = Ki(t), [i, r] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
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
at("fab-transition", "center center", "out-in");
at("dialog-bottom-transition");
at("dialog-top-transition");
const qr = at("fade-transition"), fc = at("scale-transition");
at("scroll-x-transition");
at("scroll-x-reverse-transition");
at("scroll-y-transition");
at("scroll-y-reverse-transition");
at("slide-x-transition");
at("slide-x-reverse-transition");
const So = at("slide-y-transition");
at("slide-y-reverse-transition");
const vc = bo("expand-transition", po()), ko = bo("expand-x-transition", po("", !0)), hc = U({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Fe = ne(!1)({
  name: "VDefaultsProvider",
  props: hc(),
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
    } = mu(e);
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
}), _t = U({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function xt(e) {
  return {
    dimensionStyles: x(() => {
      const n = {}, a = ae(e.height), i = ae(e.maxHeight), r = ae(e.maxWidth), l = ae(e.minHeight), o = ae(e.minWidth), s = ae(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), r != null && (n.maxWidth = r), l != null && (n.minHeight = l), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function mc(e) {
  return {
    aspectStyles: x(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const Co = U({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...de(),
  ..._t()
}, "VResponsive"), Xr = ne()({
  name: "VResponsive",
  props: Co(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = mc(e), {
      dimensionStyles: i
    } = xt(e);
    return ie(() => {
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
function er(e) {
  return Yi(() => {
    const t = Nt(e), n = [], a = {};
    if (t.background)
      if (ci(t.background)) {
        if (a.backgroundColor = t.background, !t.text && Yu(t.background)) {
          const i = Bt(t.background);
          if (i.a == null || i.a === 1) {
            const r = tc(i);
            a.color = r, a.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (ci(t.text) ? (a.color = t.text, a.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: a
    };
  });
}
function pt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = er(() => ({
    text: Nt(e)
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
  } = er(() => ({
    background: Nt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const ot = U({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function st(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    roundedClasses: x(() => {
      const a = oi(e) ? e.value : e.rounded, i = oi(e) ? e.value : e.tile, r = [];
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
const $n = U({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), Ot = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: a,
    disabled: i,
    group: r,
    ...l
  } = e, {
    component: o = r ? zi : Lt,
    ...s
  } = si(a) ? a : {};
  let u;
  return si(a) ? u = ee(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = ee({
    name: i || !a ? "" : a
  }, l), Dn(o, u, n);
};
function gc(e, t) {
  if (!qi) return;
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
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? _o(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: l
  }, l.observe(e);
}
function _o(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const ha = {
  mounted: gc,
  unmounted: _o
}, yc = U({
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
  ...Co(),
  ...de(),
  ...ot(),
  ...$n()
}, "VImg"), xo = ne()({
  name: "VImg",
  directives: {
    vIntersect: ha
  },
  props: yc(),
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
    } = st(e), o = De("VImg"), s = oe(""), u = q(), c = oe(e.eager ? "loading" : "idle"), d = oe(), f = oe(), v = x(() => e.src && typeof e.src == "object" ? {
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
    }), le(m, (w, k) => {
      !w && k && u.value && S(u.value);
    }), wn(() => g());
    function g(w) {
      if (!(e.eager && w) && !(qi && !w && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const k = new Image();
          k.src = v.value.lazySrc, S(k, null);
        }
        v.value.src && $e(() => {
          var k;
          n("loadstart", ((k = u.value) == null ? void 0 : k.currentSrc) || v.value.src), setTimeout(() => {
            var P;
            if (!o.isUnmounted)
              if ((P = u.value) != null && P.complete) {
                if (u.value.naturalWidth || h(), c.value === "error") return;
                m.value || S(u.value, null), c.value === "loading" && y();
              } else
                m.value || S(u.value), b();
          });
        });
      }
    }
    function y() {
      var w;
      o.isUnmounted || (b(), S(u.value), c.value = "loaded", n("load", ((w = u.value) == null ? void 0 : w.currentSrc) || v.value.src));
    }
    function h() {
      var w;
      o.isUnmounted || (c.value = "error", n("error", ((w = u.value) == null ? void 0 : w.currentSrc) || v.value.src));
    }
    function b() {
      const w = u.value;
      w && (s.value = w.currentSrc || w.src);
    }
    let p = -1;
    nt(() => {
      clearTimeout(p);
    });
    function S(w) {
      let k = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const P = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: B,
          naturalWidth: N
        } = w;
        B || N ? (d.value = N, f.value = B) : !w.complete && c.value === "loading" && k != null ? p = window.setTimeout(P, k) : (w.currentSrc.endsWith(".svg") || w.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      P();
    }
    const E = D(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), C = () => {
      var P;
      if (!v.value.src || c.value === "idle") return null;
      const w = _("img", {
        class: j(["v-img__img", E.value]),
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
      }, null), k = (P = a.sources) == null ? void 0 : P.call(a);
      return A(Ot, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [je(k ? _("picture", {
          class: "v-img__picture"
        }, [k, w]) : w, [[rn, c.value === "loaded"]])]
      });
    }, I = () => A(Ot, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && _("img", {
        class: j(["v-img__img", "v-img__img--preload", E.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), T = () => a.placeholder ? A(Ot, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && _("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, R = () => a.error ? A(Ot, {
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
    }, null) : null, $ = oe(!1);
    {
      const w = le(m, (k) => {
        k && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            $.value = !0;
          });
        }), w());
      });
    }
    return ie(() => {
      const w = Xr.filterProps(e);
      return je(A(Xr, ee({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !$.value
        }, i.value, l.value, e.class],
        style: [{
          width: ae(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, w, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => _(we, null, [A(C, null, null), A(I, null, null), A(G, null, null), A(T, null, null), A(R, null, null)]),
        default: a.default
      }), [[ha, {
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
}), Wt = U({
  border: [Boolean, Number, String]
}, "border");
function qt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    borderClasses: x(() => {
      const a = e.border;
      return a === !0 || a === "" ? `${t}--border` : typeof a == "string" || a === 0 ? String(a).split(" ").map((i) => `border-${i}`) : [];
    })
  };
}
const Dt = U({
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
function Mt(e) {
  return {
    elevationClasses: D(() => {
      const n = oi(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function bc() {
  const e = oe(!1);
  return St(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: D(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: Gi(e)
  };
}
const pc = [null, "default", "comfortable", "compact"], Et = U({
  density: {
    type: String,
    default: "default",
    validator: (e) => pc.includes(e)
  }
}, "density");
function Ft(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: D(() => `${t}--density-${e.density}`)
  };
}
const wc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Hn(e, t) {
  return _(we, null, [e && _("span", {
    key: "overlay",
    class: j(`${t}__overlay`)
  }, null), _("span", {
    key: "underlay",
    class: j(`${t}__underlay`)
  }, null)]);
}
const Xt = U({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => wc.includes(e)
  }
}, "variant");
function Un(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = D(() => {
    const {
      variant: r
    } = Nt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = er(() => {
    const {
      variant: r,
      color: l
    } = Nt(e);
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
const Eo = U({
  baseColor: String,
  divided: Boolean,
  ...Wt(),
  ...de(),
  ...Et(),
  ...Dt(),
  ...ot(),
  ...He(),
  ...Me(),
  ...Xt()
}, "VBtnGroup"), Yr = ne()({
  name: "VBtnGroup",
  props: Eo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      densityClasses: i
    } = Ft(e), {
      borderClasses: r
    } = qt(e), {
      elevationClasses: l
    } = Mt(e), {
      roundedClasses: o
    } = st(e);
    ln({
      VBtn: {
        height: "auto",
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        density: D(() => e.density),
        flat: !0,
        variant: D(() => e.variant)
      }
    }), ie(() => A(e.tag, {
      class: j(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, a.value, r.value, i.value, l.value, o.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), tr = U({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), Po = U({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function Ao(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = De("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Rt();
  tt(Symbol.for(`${t.description}:id`), i);
  const r = Be(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = D(() => e.value), o = x(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: i,
    value: l,
    disabled: o
  }, a), nt(() => {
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
function nr(e, t) {
  let n = !1;
  const a = tn([]), i = Ae(e, "modelValue", [], (f) => f == null ? [] : Io(a, Je(f)), (f) => {
    const v = kc(a, f);
    return e.multiple ? v : v[0];
  }), r = De("useGroup");
  function l(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = En(g, r == null ? void 0 : r.vnode).indexOf(v);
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
  }), nt(() => {
    n = !0;
  }), gu(() => {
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
    if (e.multiple && Gt('This method is not supported when using "multiple" prop'), i.value.length) {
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
    getItemIndex: (f) => Sc(a, f)
  };
  return tt(t, d), d;
}
function Sc(e, t) {
  const n = Io(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function Io(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((l) => dt(a, l.value)), r = e[a];
    (i == null ? void 0 : i.value) != null ? n.push(i.id) : r != null && n.push(r.id);
  }), n;
}
function kc(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.findIndex((r) => r.id === a);
    if (~i) {
      const r = e[i];
      n.push(r.value != null ? r.value : i);
    }
  }), n;
}
const To = Symbol.for("vuetify:v-btn-toggle"), Cc = U({
  ...Eo(),
  ...tr()
}, "VBtnToggle");
ne()({
  name: "VBtnToggle",
  props: Cc(),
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
    } = nr(e, To);
    return ie(() => {
      const s = Yr.filterProps(e);
      return A(Yr, ee({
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
const _c = {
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
}, xc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => Dn(Ac, {
    ...e,
    class: "mdi"
  })
}, ke = [String, Function, Object, Array], Ec = Symbol.for("vuetify:icons"), Pa = U({
  icon: {
    type: ke
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Kr = ne()({
  name: "VComponentIcon",
  props: Pa(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const a = e.icon;
      return A(e.tag, null, {
        default: () => {
          var i;
          return [e.icon ? A(a, null, null) : (i = n.default) == null ? void 0 : i.call(n)];
        }
      });
    };
  }
}), Pc = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Pa(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => A(e.tag, ee(n, {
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
  props: Pa(),
  setup(e) {
    return () => A(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const Ac = Ct({
  name: "VClassIcon",
  props: Pa(),
  setup(e) {
    return () => A(e.tag, {
      class: j(e.icon)
    }, null);
  }
}), Ic = (e) => {
  const t = Be(Ec);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: x(() => {
      var s;
      const a = Nt(e);
      if (!a) return {
        component: Kr
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || Gt(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: Pc,
          icon: i
        };
      if (typeof i != "string")
        return {
          component: Kr,
          icon: i
        };
      const r = Object.keys(t.sets).find((u) => typeof i == "string" && i.startsWith(`${u}:`)), l = r ? i.slice(r.length + 1) : i;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: l
      };
    })
  };
}, Tc = ["x-small", "small", "default", "large", "x-large"], Gn = U({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function jn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return Yi(() => {
    const n = e.size;
    let a, i;
    return oa(Tc, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ae(n),
      height: ae(n)
    }), {
      sizeClasses: a,
      sizeStyles: i
    };
  });
}
const Bc = U({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: ke,
  opacity: [String, Number],
  ...de(),
  ...Gn(),
  ...He({
    tag: "i"
  }),
  ...Me()
}, "VIcon"), Ce = ne()({
  name: "VIcon",
  props: Bc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = oe(), {
      themeClasses: r
    } = uc(), {
      iconData: l
    } = Ic(() => i.value || e.icon), {
      sizeClasses: o
    } = jn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ie(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = to(c).filter((m) => m.type === yu && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return A(l.value.component, {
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
          fontSize: ae(e.size),
          height: ae(e.size),
          width: ae(e.size)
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
function Bo(e, t) {
  const n = q(), a = oe(!1);
  if (qi) {
    const i = new IntersectionObserver((r) => {
      a.value = !!r.find((l) => l.isIntersecting);
    }, t);
    nt(() => {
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
const Oc = U({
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
  ...de(),
  ...Gn(),
  ...He({
    tag: "div"
  }),
  ...Me()
}, "VProgressCircular"), Oo = ne()({
  name: "VProgressCircular",
  props: Oc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, r = q(), {
      themeClasses: l
    } = We(e), {
      sizeClasses: o,
      sizeStyles: s
    } = jn(e), {
      textColorClasses: u,
      textColorStyles: c
    } = pt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = pt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = Bo(), {
      resizeRef: g,
      contentRect: y
    } = gn(), h = D(() => Ue(parseFloat(e.modelValue), 0, 100)), b = D(() => Number(e.width)), p = D(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), S = D(() => a / (1 - b.value / p.value) * 2), E = D(() => b.value / p.value * S.value), C = D(() => ae((100 - h.value) / 100 * i));
    return vt(() => {
      v.value = r.value, g.value = r.value;
    }), ie(() => A(e.tag, {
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
        viewBox: `0 0 ${S.value} ${S.value}`
      }, [_("circle", {
        class: j(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": E.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": 0
      }, null), _("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": E.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": C.value
      }, null)]), n.default && _("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: h.value
      })])]
    })), {};
  }
}), Zr = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Aa = U({
  location: String
}, "location");
function Ia(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = lt();
  return {
    locationStyles: x(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: l
      } = ui(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return r !== "center" && (t ? s[Zr[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0), l !== "center" ? t ? s[Zr[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0 : (r === "center" ? s.top = s.left = "50%" : s[{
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
const Vc = U({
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
  ...de(),
  ...Aa({
    location: "top"
  }),
  ...ot(),
  ...He(),
  ...Me()
}, "VProgressLinear"), Lc = ne()({
  name: "VProgressLinear",
  props: Vc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var $;
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      isRtl: i,
      rtlClasses: r
    } = lt(), {
      themeClasses: l
    } = We(e), {
      locationStyles: o
    } = Ia(e), {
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
    } = Bo(), p = x(() => parseFloat(e.max)), S = x(() => parseFloat(e.height)), E = x(() => Ue(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), C = x(() => Ue(parseFloat(a.value) / p.value * 100, 0, 100)), I = x(() => i.value !== e.reverse), T = x(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), R = Ne && (($ = window.matchMedia) == null ? void 0 : $.call(window, "(forced-colors: active)").matches);
    function G(w) {
      if (!h.value) return;
      const {
        left: k,
        right: P,
        width: B
      } = h.value.getBoundingClientRect(), N = I.value ? B - w.clientX + (P - B) : w.clientX - k;
      a.value = Math.round(N / B * p.value);
    }
    return ie(() => A(e.tag, {
      ref: h,
      class: j(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && b.value,
        "v-progress-linear--reverse": I.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, y.value, l.value, r.value, e.class]),
      style: te([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? ae(S.value) : 0,
        "--v-progress-linear-height": ae(S.value),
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
          [I.value ? "left" : "right"]: ae(-S.value),
          borderTop: `${ae(S.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ae(S.value / 4)})`,
          width: ae(100 - E.value, "%"),
          "--v-progress-linear-stream-to": ae(S.value * (I.value ? 1 : -1))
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
          width: ae(E.value, "%")
        }])
      }, null), A(Lt, {
        name: T.value
      }, {
        default: () => [e.indeterminate ? _("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((w) => _("div", {
          key: w,
          class: j(["v-progress-linear__indeterminate", w, R ? void 0 : m.value]),
          style: te(g.value)
        }, null))]) : _("div", {
          class: j(["v-progress-linear__determinate", R ? void 0 : m.value]),
          style: te([g.value, {
            width: ae(C.value, "%")
          }])
        }, null)]
      }), n.default && _("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: C.value,
        buffer: E.value
      })])]
    })), {};
  }
}), ar = U({
  loading: [Boolean, String]
}, "loader");
function ir(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    loaderClasses: D(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Vo(e, t) {
  var a;
  let {
    slots: n
  } = t;
  return _("div", {
    class: j(`${e.name}__loader`)
  }, [((a = n.default) == null ? void 0 : a.call(n, {
    color: e.color,
    isActive: e.active
  })) || A(Lc, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Nc = ["static", "relative", "fixed", "absolute", "sticky"], rr = U({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Nc.includes(e)
    )
  }
}, "position");
function lr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: D(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Rc() {
  const e = De("useRoute");
  return x(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Dc() {
  var e, t;
  return (t = (e = De("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Ta(e, t) {
  var c, d;
  const n = Sn("RouterLink"), a = D(() => !!(e.href || e.to)), i = x(() => (a == null ? void 0 : a.value) || Ar(t, "click") || Ar(e, "click"));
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
  }), l = x(() => e.to ? r : void 0), o = Rc(), s = x(() => {
    var f, v, m;
    return l.value ? e.exact ? o.value ? ((m = l.value.isExactActive) == null ? void 0 : m.value) && dt(l.value.route.value.query, o.value.query) : ((v = l.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = l.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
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
    linkProps: tn({
      href: u,
      "aria-current": D(() => s.value ? "page" : void 0)
    })
  };
}
const Ba = U({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let ja = !1;
function Mc(e, t) {
  let n = !1, a, i;
  Ne && (e != null && e.beforeEach) && ($e(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      ja ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), ja = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      ja = !1;
    });
  }), Ze(() => {
    window.removeEventListener("popstate", r), a == null || a(), i == null || i();
  }));
  function r(l) {
    var o;
    (o = l.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Fc(e, t) {
  le(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && $e(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const vi = Symbol("rippleStop"), $c = 80;
function Qr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function hi(e) {
  return e.constructor.name === "TouchEvent";
}
function Lo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Hc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!Lo(e)) {
    const f = t.getBoundingClientRect(), v = hi(e) ? e.touches[e.touches.length - 1] : e;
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
}, ma = {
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
    } = Hc(e, t, n), d = `${r * 2}px`;
    i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(a);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), Qr(i, `translate(${o}, ${s}) scale3d(${l},${l},${l})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), Qr(i, `translate(${u}, ${c}) scale3d(1,1,1)`);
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
function No(e) {
  return typeof e > "u" || !!e;
}
function In(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[vi])) {
    if (e[vi] = !0, hi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Lo(e), n._ripple.class && (t.class = n._ripple.class), hi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        ma.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, $c);
    } else
      ma.show(e, n, t);
  }
}
function Jr(e) {
  e[vi] = !0;
}
function Qe(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        Qe(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), ma.hide(t);
  }
}
function Ro(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let Tn = !1;
function Do(e) {
  !Tn && (e.keyCode === _r.enter || e.keyCode === _r.space) && (Tn = !0, In(e));
}
function Mo(e) {
  Tn = !1, Qe(e);
}
function Fo(e) {
  Tn && (Tn = !1, Qe(e));
}
function $o(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = No(a);
  if (r || ma.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, si(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Jr, {
        passive: !0
      }), e.addEventListener("mousedown", Jr);
      return;
    }
    e.addEventListener("touchstart", In, {
      passive: !0
    }), e.addEventListener("touchend", Qe, {
      passive: !0
    }), e.addEventListener("touchmove", Ro, {
      passive: !0
    }), e.addEventListener("touchcancel", Qe), e.addEventListener("mousedown", In), e.addEventListener("mouseup", Qe), e.addEventListener("mouseleave", Qe), e.addEventListener("keydown", Do), e.addEventListener("keyup", Mo), e.addEventListener("blur", Fo), e.addEventListener("dragstart", Qe, {
      passive: !0
    });
  } else !r && n && Ho(e);
}
function Ho(e) {
  e.removeEventListener("mousedown", In), e.removeEventListener("touchstart", In), e.removeEventListener("touchend", Qe), e.removeEventListener("touchmove", Ro), e.removeEventListener("touchcancel", Qe), e.removeEventListener("mouseup", Qe), e.removeEventListener("mouseleave", Qe), e.removeEventListener("keydown", Do), e.removeEventListener("keyup", Mo), e.removeEventListener("dragstart", Qe), e.removeEventListener("blur", Fo);
}
function Uc(e, t) {
  $o(e, t, !1);
}
function Gc(e) {
  delete e._ripple, Ho(e);
}
function jc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = No(t.oldValue);
  $o(e, t, n);
}
const it = {
  mounted: Uc,
  unmounted: Gc,
  updated: jc
}, zc = U({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: To
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: ke,
  appendIcon: ke,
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
  ...de(),
  ...Et(),
  ..._t(),
  ...Dt(),
  ...Po(),
  ...ar(),
  ...Aa(),
  ...rr(),
  ...ot(),
  ...Ba(),
  ...Gn(),
  ...He({
    tag: "button"
  }),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VBtn"), mt = ne()({
  name: "VBtn",
  props: zc(),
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
    } = qt(e), {
      densityClasses: l
    } = Ft(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Mt(e), {
      loaderClasses: u
    } = ir(e), {
      locationStyles: c
    } = Ia(e), {
      positionClasses: d
    } = lr(e), {
      roundedClasses: f
    } = st(e), {
      sizeClasses: v,
      sizeStyles: m
    } = jn(e), g = Ao(e, e.symbol, !1), y = Ta(e, n), h = x(() => {
      var $;
      return e.active !== void 0 ? e.active : y.isLink.value ? ($ = y.isActive) == null ? void 0 : $.value : g == null ? void 0 : g.isSelected.value;
    }), b = D(() => h.value ? e.activeColor ?? e.color : e.color), p = x(() => {
      var w, k;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!y.isLink.value || ((w = y.isActive) == null ? void 0 : w.value)) || !g || ((k = y.isActive) == null ? void 0 : k.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: S,
      colorStyles: E,
      variantClasses: C
    } = Un(p), I = x(() => (g == null ? void 0 : g.disabled.value) || e.disabled), T = D(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), R = x(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function G($) {
      var w;
      I.value || y.isLink.value && ($.metaKey || $.ctrlKey || $.shiftKey || $.button !== 0 || n.target === "_blank") || ((w = y.navigate) == null || w.call(y, $), g == null || g.toggle());
    }
    return Fc(y, g == null ? void 0 : g.select), ie(() => {
      const $ = y.isLink.value ? "a" : e.tag, w = !!(e.prependIcon || a.prepend), k = !!(e.appendIcon || a.append), P = !!(e.icon && e.icon !== !0);
      return je(A($, ee({
        type: $ === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": I.value,
          "v-btn--elevated": T.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, r.value, S.value, l.value, s.value, u.value, d.value, f.value, v.value, C.value, e.class],
        style: [E.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: I.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: G,
        value: R.value
      }, y.linkProps), {
        default: () => {
          var B;
          return [Hn(!0, "v-btn"), !e.icon && w && _("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? A(Fe, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, a.prepend) : A(Ce, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), _("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && P ? A(Ce, {
            key: "content-icon",
            icon: e.icon
          }, null) : A(Fe, {
            key: "content-defaults",
            disabled: !P,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var N;
              return [((N = a.default) == null ? void 0 : N.call(a)) ?? ce(e.text)];
            }
          })]), !e.icon && k && _("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? A(Fe, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, a.append) : A(Ce, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && _("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((B = a.loader) == null ? void 0 : B.call(a)) ?? A(Oo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[it, !I.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), Wc = U({
  start: Boolean,
  end: Boolean,
  icon: ke,
  image: String,
  text: String,
  ...Wt(),
  ...de(),
  ...Et(),
  ...ot(),
  ...Gn(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "flat"
  })
}, "VAvatar"), an = ne()({
  name: "VAvatar",
  props: Wc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      borderClasses: i
    } = qt(e), {
      colorClasses: r,
      colorStyles: l,
      variantClasses: o
    } = Un(e), {
      densityClasses: s
    } = Ft(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c,
      sizeStyles: d
    } = jn(e);
    return ie(() => A(e.tag, {
      class: j(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? A(Fe, {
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
      }) : e.image ? A(xo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? A(Ce, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Hn(!1, "v-avatar")]
    })), {};
  }
}), qc = U({
  text: String,
  onClick: Ye(),
  ...de(),
  ...Me()
}, "VLabel"), or = ne()({
  name: "VLabel",
  props: qc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => {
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
}), Uo = Symbol.for("vuetify:selection-control-group"), Go = U({
  color: String,
  disabled: {
    type: Boolean,
    default: null
  },
  defaultsTarget: String,
  error: Boolean,
  id: String,
  inline: Boolean,
  falseIcon: ke,
  trueIcon: ke,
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
  ...de(),
  ...Et(),
  ...Me()
}, "SelectionControlGroup"), Xc = U({
  ...Go({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
ne()({
  name: "VSelectionControlGroup",
  props: Xc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), i = Rt(), r = D(() => e.id || `v-selection-control-group-${i}`), l = D(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return tt(Uo, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ze(() => {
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
    }), ie(() => {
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
const jo = U({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...de(),
  ...Go()
}, "VSelectionControl");
function Yc(e) {
  const t = Be(Uo, void 0), {
    densityClasses: n
  } = Ft(e), a = Ae(e, "modelValue"), i = x(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = x(() => e.falseValue !== void 0 ? e.falseValue : !1), l = x(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = x({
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
  } = et(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = x(() => o.value ? e.trueIcon : e.falseIcon);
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
const el = ne()({
  name: "VSelectionControl",
  directives: {
    vRipple: it
  },
  inheritAttrs: !1,
  props: jo(),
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
    } = Yc(e), v = Rt(), m = oe(!1), g = oe(!1), y = q(), h = D(() => e.id || `input-${v}`), b = D(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(I) {
      b.value && (m.value = !0, ua(I.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function S() {
      m.value = !1, g.value = !1;
    }
    function E(I) {
      I.stopPropagation();
    }
    function C(I) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && $e(() => i.forceUpdate()), o.value = I.target.checked;
    }
    return ie(() => {
      var $, w;
      const I = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [T, R] = eo(n), G = _("input", ee({
        ref: y,
        checked: o.value,
        disabled: !!e.disabled,
        id: h.value,
        onBlur: S,
        onFocus: p,
        onInput: C,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: f.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? o.value : void 0
      }, R), null);
      return _("div", ee({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": m.value,
          "v-selection-control--focus-visible": g.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, T, {
        style: e.style
      }), [_("div", {
        class: j(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [($ = a.default) == null ? void 0 : $.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), je(_("div", {
        class: j(["v-selection-control__input"])
      }, [((w = a.input) == null ? void 0 : w.call(a, {
        model: o,
        textColorClasses: s,
        textColorStyles: u,
        backgroundColorClasses: c,
        backgroundColorStyles: d,
        inputNode: G,
        icon: l.value,
        props: {
          onFocus: p,
          onBlur: S,
          id: h.value
        }
      })) ?? _(we, null, [l.value && A(Ce, {
        key: "icon",
        icon: l.value
      }, null), G])]), [[it, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), I && A(or, {
        for: h.value,
        onClick: E
      }, {
        default: () => [I]
      })]);
    }), {
      isFocused: m,
      input: y
    };
  }
}), Kc = U({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: ke,
    default: "$checkboxIndeterminate"
  },
  ...jo({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), Zc = ne()({
  name: "VCheckboxBtn",
  props: Kc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "indeterminate"), i = Ae(e, "modelValue");
    function r(s) {
      a.value && (a.value = !1);
    }
    const l = D(() => a.value ? e.indeterminateIcon : e.falseIcon), o = D(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ie(() => {
      const s = zt(el.filterProps(e), ["modelValue"]);
      return A(el, ee(s, {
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
function zo(e) {
  const {
    t
  } = Fn();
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), ao(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return A(Ce, ee({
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
const Qc = U({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...de(),
  ...$n({
    transition: {
      component: So,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Jc = ne()({
  name: "VMessages",
  props: Qc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = x(() => Je(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = pt(() => e.color);
    return ie(() => A(Ot, {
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
}), sr = U({
  focused: Boolean,
  "onUpdate:focused": Ye()
}, "focus");
function ur(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ae(e, "focused"), a = D(() => ({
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
const ed = Symbol.for("vuetify:form");
function Wo(e) {
  const t = Be(ed, null);
  return {
    ...t,
    isReadonly: x(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: x(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const td = Symbol.for("vuetify:rules");
function nd(e) {
  const t = Be(td, null);
  return t ? t(e) : D(e);
}
const ad = U({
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
  ...sr()
}, "validation");
function id(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rt();
  const a = Ae(e, "modelValue"), i = x(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Wo(e), l = nd(() => e.rules), o = q([]), s = oe(!0), u = x(() => !!(Je(a.value === "" ? null : a.value).length || Je(i.value === "" ? null : i.value).length)), c = x(() => {
    var S;
    return (S = e.errorMessages) != null && S.length ? Je(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = x(() => {
    var C;
    let S = (e.validateOn ?? ((C = r.validateOn) == null ? void 0 : C.value)) || "input";
    S === "lazy" && (S = "input lazy"), S === "eager" && (S = "input eager");
    const E = new Set((S == null ? void 0 : S.split(" ")) ?? []);
    return {
      input: E.has("input"),
      blur: E.has("blur") || E.has("input") || E.has("invalid-input"),
      invalidInput: E.has("invalid-input"),
      lazy: E.has("lazy"),
      eager: E.has("eager")
    };
  }), f = x(() => {
    var S;
    return e.error || (S = e.errorMessages) != null && S.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = oe(!1), m = x(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = De("validation"), y = x(() => e.name ?? pe(n));
  wn(() => {
    var S;
    (S = r.register) == null || S.call(r, {
      id: y.value,
      vm: g,
      validate: p,
      reset: h,
      resetValidation: b
    });
  }), nt(() => {
    var S;
    (S = r.unregister) == null || S.call(r, y.value);
  }), St(async () => {
    var S;
    d.value.lazy || await p(!d.value.eager), (S = r.update) == null || S.call(r, y.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    le(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const S = le(() => e.focused, (E) => {
          E || p(), S();
        });
      }
    });
  }), nn(() => d.value.blur, () => {
    le(() => e.focused, (S) => {
      S || p();
    });
  }), le([f, c], () => {
    var S;
    (S = r.update) == null || S.call(r, y.value, f.value, c.value);
  });
  async function h() {
    a.value = null, await $e(), await b();
  }
  async function b() {
    s.value = !0, d.value.lazy ? o.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const E = [];
    v.value = !0;
    for (const C of l.value) {
      if (E.length >= Number(e.maxErrors ?? 1))
        break;
      const T = await (typeof C == "function" ? C : () => C)(i.value);
      if (T !== !0) {
        if (T !== !1 && typeof T != "string") {
          console.warn(`${T} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        E.push(T || "");
      }
    }
    return o.value = E, v.value = !1, s.value = S, o.value;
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
const cr = U({
  id: String,
  appendIcon: ke,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: ke,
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
  "onClick:prepend": Ye(),
  "onClick:append": Ye(),
  ...de(),
  ...Et(),
  ...xa(_t(), ["maxWidth", "minWidth", "width"]),
  ...Me(),
  ...ad()
}, "VInput"), Bn = ne()({
  name: "VInput",
  props: {
    ...cr()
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
    } = Ft(e), {
      dimensionStyles: l
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = lt(), {
      InputIcon: u
    } = zo(e), c = Rt(), d = x(() => e.id || `input-${c}`), f = x(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: S,
      resetValidation: E,
      validate: C,
      validationClasses: I
    } = id(e, "v-input", d), T = x(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: S,
      resetValidation: E,
      validate: C
    })), R = D(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), G = D(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? R.value : e.iconColor;
    }), $ = x(() => {
      var w;
      return (w = e.errorMessages) != null && w.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ie(() => {
      var N, Y, Q, ve;
      const w = !!(a.prepend || e.prependIcon), k = !!(a.append || e.appendIcon), P = $.value.length > 0, B = !e.hideDetails || e.hideDetails === "auto" && (P || !!a.details);
      return _("div", {
        class: j(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, I.value, e.class]),
        style: te([l.value, e.style])
      }, [w && _("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(N = a.prepend) == null ? void 0 : N.call(a, T.value), e.prependIcon && A(u, {
        key: "prepend-icon",
        name: "prepend",
        color: G.value
      }, null)]), a.default && _("div", {
        class: "v-input__control"
      }, [(Y = a.default) == null ? void 0 : Y.call(a, T.value)]), k && _("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && A(u, {
        key: "append-icon",
        name: "append",
        color: G.value
      }, null), (Q = a.append) == null ? void 0 : Q.call(a, T.value)]), B && _("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [A(Jc, {
        active: P,
        messages: $.value
      }, {
        message: a.message
      }), (ve = a.details) == null ? void 0 : ve.call(a, T.value)])]);
    }), {
      reset: S,
      resetValidation: E,
      validate: C,
      isValid: b,
      errorMessages: v
    };
  }
}), rd = Symbol.for("vuetify:display"), ld = U({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function dr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Be(rd);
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
const od = Symbol.for("vuetify:goto");
function sd() {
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
function ud(e) {
  return fr(e) ?? (document.scrollingElement || document.body);
}
function fr(e) {
  return typeof e == "string" ? document.querySelector(e) : Zl(e);
}
function za(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = fr(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function tl(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", r = Tt((a == null ? void 0 : a.options) ?? sd(), t), l = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : fr(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : ud(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = za(o, n, l);
  else if (c = za(o, n, l) - za(s, n, l), r.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += r.offset, c = dd(s, c, !!l, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(g) {
    const h = (g - f) / r.duration, b = Math.floor(d + (c - d) * u(Ue(h, 0, 1)));
    if (s[i] = b, h >= 1 && Math.abs(b - s[i]) < 10)
      return v(c);
    if (h > 2)
      return Gt("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function cd() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Be(od), {
    isRtl: n
  } = lt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: D(() => t.rtl.value || n.value)
  };
  async function i(r, l) {
    return tl(r, Tt(e, l), !1, a);
  }
  return i.horizontal = async (r, l) => tl(r, Tt(e, l), !0, a), i;
}
function dd(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - l), u = 0) : (s = 0, u = i - l) : (s = 0, u = r + -o), Ue(t, s, u);
}
function fd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const r = On(i, n), l = qo(i, a, n), o = On(i, t), s = Xo(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function vd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = On(a, n), r = Xo(a, t), l = On(a, t);
  return r - i / 2 + l / 2;
}
function nl(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function hd(e, t) {
  const n = e ? "clientWidth" : "clientHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function qo(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: i,
    scrollWidth: r
  } = n;
  return e ? t ? r - i + a : a : n.scrollTop;
}
function On(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Xo(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const md = Symbol.for("vuetify:v-slide-group"), Yo = U({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: md
  },
  nextIcon: {
    type: ke,
    default: "$next"
  },
  prevIcon: {
    type: ke,
    default: "$prev"
  },
  showArrows: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || ["always", "desktop", "mobile"].includes(e)
  },
  ...de(),
  ...ld({
    mobile: null
  }),
  ...He(),
  ...tr({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), al = ne()({
  name: "VSlideGroup",
  props: Yo(),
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
    } = dr(e), l = nr(e, e.symbol), o = oe(!1), s = oe(0), u = oe(0), c = oe(0), d = x(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = gn(), {
      resizeRef: m,
      contentRect: g
    } = gn(), y = cd(), h = x(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = x(() => l.selected.value.length ? l.items.value.findIndex((V) => V.id === l.selected.value[0]) : -1), p = x(() => l.selected.value.length ? l.items.value.findIndex((V) => V.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Ne) {
      let V = -1;
      le(() => [l.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(V), V = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (b.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            E(L, e.centerActive);
          }
        });
      });
    }
    const S = oe(!1);
    function E(V, L) {
      let F = 0;
      L ? F = vd({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: V
      }) : F = fd({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: V
      }), C(F);
    }
    function C(V) {
      if (!Ne || !f.el) return;
      const L = On(d.value, f.el), F = qo(d.value, a.value, f.el);
      if (!(nl(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(V - F) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: X,
            offsetWidth: W
          } = f.el;
          V = X - W - V;
        }
        d.value ? y.horizontal(V, h.value) : y(V, h.value);
      }
    }
    function I(V) {
      const {
        scrollTop: L,
        scrollLeft: F
      } = V.target;
      s.value = d.value ? F : L;
    }
    function T(V) {
      if (S.value = !0, !(!o.value || !m.el)) {
        for (const L of V.composedPath())
          for (const F of m.el.children)
            if (F === L) {
              E(F);
              return;
            }
      }
    }
    function R(V) {
      S.value = !1;
    }
    let G = !1;
    function $(V) {
      var L;
      !G && !S.value && !(V.relatedTarget && ((L = m.el) != null && L.contains(V.relatedTarget))) && B(), G = !1;
    }
    function w() {
      G = !0;
    }
    function k(V) {
      if (!m.el) return;
      function L(F) {
        V.preventDefault(), B(F);
      }
      d.value ? V.key === "ArrowRight" ? L(a.value ? "prev" : "next") : V.key === "ArrowLeft" && L(a.value ? "next" : "prev") : V.key === "ArrowDown" ? L("next") : V.key === "ArrowUp" && L("prev"), V.key === "Home" ? L("first") : V.key === "End" && L("last");
    }
    function P(V, L) {
      if (!V) return;
      let F = V;
      do
        F = F == null ? void 0 : F[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while (F != null && F.hasAttribute("disabled"));
      return F;
    }
    function B(V) {
      if (!m.el) return;
      let L;
      if (!V)
        L = sa(m.el)[0];
      else if (V === "next") {
        if (L = P(m.el.querySelector(":focus"), V), !L) return B("first");
      } else if (V === "prev") {
        if (L = P(m.el.querySelector(":focus"), V), !L) return B("last");
      } else V === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = P(L, "next"))) : V === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = P(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function N(V) {
      const L = d.value && a.value ? -1 : 1, F = (V === "prev" ? -L : L) * u.value;
      let Z = s.value + F;
      if (d.value && a.value && f.el) {
        const {
          scrollWidth: X,
          offsetWidth: W
        } = f.el;
        Z += X - W;
      }
      C(Z);
    }
    const Y = x(() => ({
      next: l.next,
      prev: l.prev,
      select: l.select,
      isSelected: l.isSelected
    })), Q = x(() => {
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
    }), ve = x(() => Math.abs(s.value) > 1), O = x(() => {
      if (!f.value) return !1;
      const V = nl(d.value, f.el), L = hd(d.value, f.el);
      return V - L - Math.abs(s.value) > 1;
    });
    return ie(() => A(e.tag, {
      class: j(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": Q.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: S.value || l.selected.value.length ? -1 : 0,
      onFocus: $
    }, {
      default: () => {
        var V, L, F;
        return [Q.value && _("div", {
          key: "prev",
          class: j(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !ve.value
          }]),
          onMousedown: w,
          onClick: () => ve.value && N("prev")
        }, [((V = n.prev) == null ? void 0 : V.call(n, Y.value)) ?? A(qr, null, {
          default: () => [A(Ce, {
            icon: a.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), _("div", {
          key: "container",
          ref: f,
          class: "v-slide-group__container",
          onScroll: I
        }, [_("div", {
          ref: m,
          class: "v-slide-group__content",
          onFocusin: T,
          onFocusout: R,
          onKeydown: k
        }, [(L = n.default) == null ? void 0 : L.call(n, Y.value)])]), Q.value && _("div", {
          key: "next",
          class: j(["v-slide-group__next", {
            "v-slide-group__next--disabled": !O.value
          }]),
          onMousedown: w,
          onClick: () => O.value && N("next")
        }, [((F = n.next) == null ? void 0 : F.call(n, Y.value)) ?? A(qr, null, {
          default: () => [A(Ce, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: N,
      scrollOffset: s,
      focus: B,
      hasPrev: ve,
      hasNext: O
    };
  }
}), Ko = Symbol.for("vuetify:v-chip-group"), gd = U({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...Yo(),
  ...de(),
  ...tr({
    selectedClass: "v-chip--selected"
  }),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "tonal"
  })
}, "VChipGroup");
ne()({
  name: "VChipGroup",
  props: gd(),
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
    } = nr(e, Ko);
    return ln({
      VChip: {
        baseColor: D(() => e.baseColor),
        color: D(() => e.color),
        disabled: D(() => e.disabled),
        filter: D(() => e.filter),
        variant: D(() => e.variant)
      }
    }), ie(() => {
      const u = al.filterProps(e);
      return A(al, ee(u, {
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
const yd = U({
  activeClass: String,
  appendAvatar: String,
  appendIcon: ke,
  baseColor: String,
  closable: Boolean,
  closeIcon: {
    type: ke,
    default: "$delete"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  draggable: Boolean,
  filter: Boolean,
  filterIcon: {
    type: ke,
    default: "$complete"
  },
  label: Boolean,
  link: {
    type: Boolean,
    default: void 0
  },
  pill: Boolean,
  prependAvatar: String,
  prependIcon: ke,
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
  onClick: Ye(),
  onClickOnce: Ye(),
  ...Wt(),
  ...de(),
  ...Et(),
  ...Dt(),
  ...Po(),
  ...ot(),
  ...Ba(),
  ...Gn(),
  ...He({
    tag: "span"
  }),
  ...Me(),
  ...Xt({
    variant: "tonal"
  })
}, "VChip"), bd = ne()({
  name: "VChip",
  directives: {
    vRipple: it
  },
  props: yd(),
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
    } = Fn(), {
      borderClasses: l
    } = qt(e), {
      densityClasses: o
    } = Ft(e), {
      elevationClasses: s
    } = Mt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c
    } = jn(e), {
      themeClasses: d
    } = We(e), f = Ae(e, "modelValue"), v = Ao(e, Ko, !1), m = Ta(e, n), g = D(() => e.link !== !1 && m.isLink.value), y = x(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = D(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(I) {
        I.preventDefault(), I.stopPropagation(), f.value = !1, a("click:close", I);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: S
    } = Un(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function E(I) {
      var T;
      a("click", I), y.value && ((T = m.navigate) == null || T.call(m, I), v == null || v.toggle());
    }
    function C(I) {
      (I.key === "Enter" || I.key === " ") && (I.preventDefault(), E(I));
    }
    return () => {
      var P;
      const I = m.isLink.value ? "a" : e.tag, T = !!(e.appendIcon || e.appendAvatar), R = !!(T || i.append), G = !!(i.close || e.closable), $ = !!(i.filter || e.filter) && v, w = !!(e.prependIcon || e.prependAvatar), k = !!(w || i.prepend);
      return f.value && je(A(I, ee({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": $,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((P = m.isActive) == null ? void 0 : P.value)
        }, d.value, l.value, b.value, o.value, s.value, u.value, c.value, S.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: E,
        onKeydown: y.value && !g.value && C
      }, m.linkProps), {
        default: () => {
          var B;
          return [Hn(y.value, "v-chip"), $ && A(ko, {
            key: "filter"
          }, {
            default: () => [je(_("div", {
              class: "v-chip__filter"
            }, [i.filter ? A(Fe, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, i.filter) : A(Ce, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[rn, v.isSelected.value]])]
          }), k && _("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? A(Fe, {
            key: "prepend-defaults",
            disabled: !w,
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
          }, i.prepend) : _(we, null, [e.prependIcon && A(Ce, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && A(an, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), _("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((B = i.default) == null ? void 0 : B.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ce(e.text)]), R && _("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? A(Fe, {
            key: "append-defaults",
            disabled: !T,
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
          }, i.append) : _(we, null, [e.appendIcon && A(Ce, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && A(an, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), G && _("button", ee({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [i.close ? A(Fe, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, i.close) : A(Ce, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[it, y.value && e.ripple, null]]);
    };
  }
}), mi = Symbol.for("vuetify:list");
function Zo() {
  const e = Be(mi, {
    hasPrepend: oe(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: oe(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return tt(mi, t), e;
}
function Qo() {
  return Be(mi, null);
}
const vr = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: a,
        value: i,
        activated: r
      } = n;
      return a = Le(a), e && !i && r.size === 1 && r.has(a) || (i ? r.add(a) : r.delete(a)), r;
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
}, Jo = (e) => {
  const t = vr(e);
  return {
    activate: (a) => {
      let {
        activated: i,
        id: r,
        ...l
      } = a;
      r = Le(r);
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
}, pd = (e) => {
  const t = vr(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: r,
        children: l,
        ...o
      } = a;
      return i = Le(i), l.has(i) ? r : t.activate({
        id: i,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, wd = (e) => {
  const t = Jo(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: r,
        children: l,
        ...o
      } = a;
      return i = Le(i), l.has(i) ? r : t.activate({
        id: i,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, Sd = {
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
}, es = {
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
}, kd = {
  open: es.open,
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
}, hr = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: r
      } = n;
      if (a = Le(a), e && !i) {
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
}, ts = (e) => {
  const t = hr(e);
  return {
    select: (a) => {
      let {
        selected: i,
        id: r,
        ...l
      } = a;
      r = Le(r);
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
}, Cd = (e) => {
  const t = hr(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: r,
        children: l,
        ...o
      } = a;
      return i = Le(i), l.has(i) ? r : t.select({
        id: i,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, _d = (e) => {
  const t = ts(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: r,
        children: l,
        ...o
      } = a;
      return i = Le(i), l.has(i) ? r : t.select({
        id: i,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, ns = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: r,
        children: l,
        parents: o
      } = n;
      a = Le(a);
      const s = new Map(r), u = [a];
      for (; u.length; ) {
        const d = u.shift();
        r.set(Le(d), i ? "on" : "off"), l.has(d) && u.push(...l.get(d));
      }
      let c = Le(o.get(a));
      for (; c; ) {
        const d = l.get(c), f = d.every((m) => r.get(Le(m)) === "on"), v = d.every((m) => !r.has(Le(m)) || r.get(Le(m)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Le(o.get(c));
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
}, xd = (e) => {
  const t = ns(e);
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
}, Vn = Symbol.for("vuetify:nested"), as = {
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
}, Ed = U({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), Pd = (e) => {
  let t = !1;
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Ae(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = x(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return pd(e.mandatory);
      case "single-leaf":
        return wd(e.mandatory);
      case "independent":
        return vr(e.mandatory);
      case "single-independent":
      default:
        return Jo(e.mandatory);
    }
  }), l = x(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return _d(e.mandatory);
      case "leaf":
        return Cd(e.mandatory);
      case "independent":
        return hr(e.mandatory);
      case "single-independent":
        return ts(e.mandatory);
      case "trunk":
        return xd(e.mandatory);
      case "classic":
      default:
        return ns(e.mandatory);
    }
  }), o = x(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return kd;
      case "single":
        return Sd;
      case "multiple":
      default:
        return es;
    }
  }), s = Ae(e, "activated", e.activated, (m) => r.value.in(m, n.value, a.value), (m) => r.value.out(m, n.value, a.value)), u = Ae(e, "selected", e.selected, (m) => l.value.in(m, n.value, a.value), (m) => l.value.out(m, n.value, a.value));
  nt(() => {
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
      selectedValues: x(() => {
        const m = [];
        for (const [g, y] of u.value.entries())
          y === "on" && m.push(g);
        return m;
      }),
      register: (m, g, y) => {
        if (f.has(m)) {
          const h = c(m).map(String).join(" -> "), b = c(g).concat(m).map(String).join(" -> ");
          uo(`Multiple nodes with the same ID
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
  return tt(Vn, v), v.root;
}, is = (e, t) => {
  const n = Be(Vn, as), a = Symbol("nested item"), i = x(() => Nt(e) ?? a), r = {
    ...n,
    id: i,
    open: (l, o) => n.root.open(i.value, l, o),
    openOnSelect: (l, o) => n.root.openOnSelect(i.value, l, o),
    isOpen: x(() => n.root.opened.value.has(i.value)),
    parent: x(() => n.root.parents.value.get(i.value)),
    activate: (l, o) => n.root.activate(i.value, l, o),
    isActivated: x(() => n.root.activated.value.has(Le(i.value))),
    select: (l, o) => n.root.select(i.value, l, o),
    isSelected: x(() => n.root.selected.value.get(Le(i.value)) === "on"),
    isIndeterminate: x(() => n.root.selected.value.get(Le(i.value)) === "indeterminate"),
    isLeaf: x(() => !n.root.children.value.get(i.value)),
    isGroupActivator: n.isGroupActivator
  };
  return wn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), nt(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && tt(Vn, r), r;
}, Ad = () => {
  const e = Be(Vn, as);
  tt(Vn, {
    ...e,
    isGroupActivator: !0
  });
}, Id = Ct({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Ad(), () => {
      var a;
      return (a = n.default) == null ? void 0 : a.call(n);
    };
  }
}), Td = U({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: ke,
    default: "$collapse"
  },
  expandIcon: {
    type: ke,
    default: "$expand"
  },
  prependIcon: ke,
  appendIcon: ke,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...de(),
  ...He()
}, "VListGroup"), il = ne()({
  name: "VListGroup",
  props: Td(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: a,
      open: i,
      id: r
    } = is(() => e.value, !0), l = x(() => `v-list-group--id-${String(r.value)}`), o = Qo(), {
      isBooted: s
    } = bc();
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
    return ie(() => A(e.tag, {
      class: j(["v-list-group", {
        "v-list-group--prepend": o == null ? void 0 : o.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": a.value
      }, e.class]),
      style: te(e.style)
    }, {
      default: () => [n.activator && A(Fe, {
        defaults: f.value
      }, {
        default: () => [A(Id, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: a.value
          })]
        })]
      }), A(Ot, {
        transition: {
          component: vc
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [je(_("div", {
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
}), Bd = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VListItemSubtitle"), Od = ne()({
  name: "VListItemSubtitle",
  props: Bd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => A(e.tag, {
      class: j(["v-list-item-subtitle", e.class]),
      style: te([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Vd = Ea("v-list-item-title"), Ld = U({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: ke,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: ke,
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
  onClick: Ye(),
  onClickOnce: Ye(),
  ...Wt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Dt(),
  ...ot(),
  ...Ba(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VListItem"), Ln = ne()({
  name: "VListItem",
  directives: {
    vRipple: it
  },
  props: Ld(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const r = Ta(e, n), l = x(() => e.value === void 0 ? r.href.value : e.value), {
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
    } = is(l, !1), b = Qo(), p = x(() => {
      var Z;
      return e.active !== !1 && (e.active || ((Z = r.isActive) == null ? void 0 : Z.value) || (m.activatable.value ? s.value : d.value));
    }), S = D(() => e.link !== !1 && r.isLink.value), E = x(() => !!b && (m.selectable.value || m.activatable.value || e.value != null)), C = x(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || E.value)), I = D(() => e.rounded || e.nav), T = D(() => e.color ?? e.activeColor), R = D(() => ({
      color: p.value ? T.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var Z;
      return (Z = r.isActive) == null ? void 0 : Z.value;
    }, (Z) => {
      Z && G();
    }), wn(() => {
      var Z;
      (Z = r.isActive) != null && Z.value && G();
    });
    function G() {
      g.value != null && m.open(g.value, !0), y(!0);
    }
    const {
      themeClasses: $
    } = We(e), {
      borderClasses: w
    } = qt(e), {
      colorClasses: k,
      colorStyles: P,
      variantClasses: B
    } = Un(R), {
      densityClasses: N
    } = Ft(e), {
      dimensionStyles: Y
    } = xt(e), {
      elevationClasses: Q
    } = Mt(e), {
      roundedClasses: ve
    } = st(I), O = D(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), V = x(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(Z) {
      var X, W;
      i("click", Z), !["INPUT", "TEXTAREA"].includes((X = Z.target) == null ? void 0 : X.tagName) && C.value && ((W = r.navigate) == null || W.call(r, Z), !v && (m.activatable.value ? o(!s.value, Z) : (m.selectable.value || e.value != null) && u(!d.value, Z)));
    }
    function F(Z) {
      const X = Z.target;
      ["INPUT", "TEXTAREA"].includes(X.tagName) || (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), Z.target.dispatchEvent(new MouseEvent("click", Z)));
    }
    return ie(() => {
      const Z = S.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, z = !!(e.appendAvatar || e.appendIcon), ue = !!(z || a.append), he = !!(e.prependAvatar || e.prependIcon), Oe = !!(he || a.prepend);
      return b == null || b.updateHasPrepend(Oe), e.activeColor && zu("active-color", ["color", "base-color"]), je(A(Z, ee({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": C.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Oe && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, $.value, w.value, k.value, N.value, Q.value, O.value, ve.value, B.value, e.class],
        style: [P.value, Y.value, e.style],
        tabindex: C.value ? b ? -2 : 0 : void 0,
        "aria-selected": E.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: C.value && !S.value && F
      }, r.linkProps), {
        default: () => {
          var _e;
          return [Hn(C.value || p.value, "v-list-item"), Oe && _("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? A(Fe, {
            key: "prepend-defaults",
            disabled: !he,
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
              return [(me = a.prepend) == null ? void 0 : me.call(a, V.value)];
            }
          }) : _(we, null, [e.prependAvatar && A(an, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && A(Ce, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)]), _("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [X && A(Vd, {
            key: "title"
          }, {
            default: () => {
              var me;
              return [((me = a.title) == null ? void 0 : me.call(a, {
                title: e.title
              })) ?? ce(e.title)];
            }
          }), W && A(Od, {
            key: "subtitle"
          }, {
            default: () => {
              var me;
              return [((me = a.subtitle) == null ? void 0 : me.call(a, {
                subtitle: e.subtitle
              })) ?? ce(e.subtitle)];
            }
          }), (_e = a.default) == null ? void 0 : _e.call(a, V.value)]), ue && _("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? A(Fe, {
            key: "append-defaults",
            disabled: !z,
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
              return [(me = a.append) == null ? void 0 : me.call(a, V.value)];
            }
          }) : _(we, null, [e.appendIcon && A(Ce, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && A(an, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[it, C.value && e.ripple]]);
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
}), Nd = U({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...de(),
  ...He()
}, "VListSubheader"), Rd = ne()({
  name: "VListSubheader",
  props: Nd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: a,
      textColorStyles: i
    } = pt(() => e.color);
    return ie(() => {
      const r = !!(n.default || e.title);
      return A(e.tag, {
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
}), Dd = U({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...de(),
  ...Me()
}, "VDivider"), Md = ne()({
  name: "VDivider",
  props: Dd(),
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
    } = pt(() => e.color), o = x(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = ae(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = ae(e.thickness)), s;
    });
    return ie(() => {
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
}), Fd = U({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), rs = ne()({
  name: "VListChildren",
  props: Fd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Zo(), () => {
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
          })) ?? A(Md, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? A(Rd, o, null);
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
        }, d = il.filterProps(o);
        return l ? A(il, ee({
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
            }) : A(Ln, y, c);
          },
          default: () => A(rs, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : A(Ln, ee(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), ls = U({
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
function gi(e, t) {
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? zt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), l = {
    title: n,
    value: a,
    ...r
  };
  return {
    title: String(l.title ?? ""),
    value: l.value,
    props: l,
    children: Array.isArray(i) ? os(e, i) : void 0,
    raw: t
  };
}
function os(e, t) {
  const n = xa(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(gi(n, i));
  return a;
}
function $d(e) {
  const t = x(() => os(e, e.items)), n = x(() => t.value.some((o) => o.value === null)), a = oe(/* @__PURE__ */ new Map()), i = oe([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (lo(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function r(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || dt, g = xa(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        y.push(gi(g, h));
        continue;
      }
      const b = s.get(h);
      if (v || !b) {
        for (const p of v ? u : c)
          if (m(h, p.value)) {
            y.push(p);
            continue e;
          }
        y.push(gi(g, h));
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
function Hd(e, t) {
  const n = ht(t, e.itemType, "item"), a = lo(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), r = ht(t, e.itemChildren), l = e.itemProps === !0 ? zt(t, ["children"]) : ht(t, e.itemProps), o = {
    title: a,
    value: i,
    ...l
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && r ? ss(e, r) : void 0,
    raw: t
  };
}
function ss(e, t) {
  const n = [];
  for (const a of t)
    n.push(Hd(e, a));
  return n;
}
function Ud(e) {
  return {
    items: x(() => ss(e, e.items))
  };
}
const Gd = U({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: ke,
  collapseIcon: ke,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": Ye(),
  "onClick:select": Ye(),
  "onUpdate:opened": Ye(),
  ...Ed({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...Wt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Dt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...ls(),
  ...ot(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VList"), us = ne()({
  name: "VList",
  props: Gd(),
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
    } = Ud(e), {
      themeClasses: i
    } = We(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: l
    } = et(() => e.bgColor), {
      borderClasses: o
    } = qt(e), {
      densityClasses: s
    } = Ft(e), {
      dimensionStyles: u
    } = xt(e), {
      elevationClasses: c
    } = Mt(e), {
      roundedClasses: d
    } = st(e), {
      children: f,
      open: v,
      parents: m,
      select: g,
      getPath: y
    } = Pd(e), h = D(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = D(() => e.activeColor), p = D(() => e.baseColor), S = D(() => e.color);
    Zo(), ln({
      VListGroup: {
        activeColor: b,
        baseColor: p,
        color: S,
        expandIcon: D(() => e.expandIcon),
        collapseIcon: D(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: D(() => e.activeClass),
        activeColor: b,
        baseColor: p,
        color: S,
        density: D(() => e.density),
        disabled: D(() => e.disabled),
        lines: D(() => e.lines),
        nav: D(() => e.nav),
        slim: D(() => e.slim),
        variant: D(() => e.variant)
      }
    });
    const E = oe(!1), C = q();
    function I(k) {
      E.value = !0;
    }
    function T(k) {
      E.value = !1;
    }
    function R(k) {
      var P;
      !E.value && !(k.relatedTarget && ((P = C.value) != null && P.contains(k.relatedTarget))) && w();
    }
    function G(k) {
      const P = k.target;
      if (!(!C.value || ["INPUT", "TEXTAREA"].includes(P.tagName))) {
        if (k.key === "ArrowDown")
          w("next");
        else if (k.key === "ArrowUp")
          w("prev");
        else if (k.key === "Home")
          w("first");
        else if (k.key === "End")
          w("last");
        else
          return;
        k.preventDefault();
      }
    }
    function $(k) {
      E.value = !0;
    }
    function w(k) {
      if (C.value)
        return An(C.value, k);
    }
    return ie(() => A(e.tag, {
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
      onFocusin: I,
      onFocusout: T,
      onFocus: R,
      onKeydown: G,
      onMousedown: $
    }, {
      default: () => [A(rs, {
        items: a.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: g,
      focus: w,
      children: f,
      parents: m,
      getPath: y
    };
  }
});
function Wa(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function jd(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function rl(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: a
    } = e, i = a === "left" ? 0 : a === "center" ? t.width / 2 : a === "right" ? t.width : a, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return Wa({
      x: i,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, r = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return Wa({
      x: i,
      y: r
    }, t);
  }
  return Wa({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const cs = {
  static: qd,
  // specific viewport position, usually centered
  connected: Yd
  // connected to a certain element
}, zd = U({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in cs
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
function Wd(e, t) {
  const n = q({}), a = q();
  Ne && nn(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    le(() => e.locationStrategy, o), Ze(() => {
      window.removeEventListener("resize", i), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", l), a.value = void 0;
    }), window.addEventListener("resize", i, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", l, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = cs[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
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
function qd() {
}
function Xd(e, t) {
  const n = Ki(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Yd(e, t, n) {
  (Array.isArray(e.target.value) || sc(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: i,
    preferredOrigin: r
  } = Yi(() => {
    const h = ui(t.location, e.isRtl.value), b = t.origin === "overlap" ? h : t.origin === "auto" ? Ha(h) : ui(t.origin, e.isRtl.value);
    return h.side === b.side && h.align === Ua(b).align ? {
      preferredAnchor: Br(h),
      preferredOrigin: Br(b)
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
  const v = new Iu(4), m = new ResizeObserver(() => {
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
    let [p, S] = h, [E, C] = b;
    E && !Array.isArray(E) && m.unobserve(E), p && !Array.isArray(p) && m.observe(p), C && m.unobserve(C), S && m.observe(S);
  }, {
    immediate: !0
  }), Ze(() => {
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
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = so(e.target.value));
    const h = Xd(e.contentEl.value, e.isRtl.value), b = va(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = b.reduce((k, P) => {
      const B = Nu(P);
      return k ? new yt({
        x: Math.max(k.left, B.left),
        y: Math.max(k.top, B.top),
        width: Math.min(k.right, B.right) - Math.max(k.left, B.left),
        height: Math.min(k.bottom, B.bottom) - Math.max(k.top, B.top)
      }) : B;
    }, void 0);
    S.x += p, S.y += p, S.width -= p * 2, S.height -= p * 2;
    let E = {
      anchor: i.value,
      origin: r.value
    };
    function C(k) {
      const P = new yt(h), B = rl(k.anchor, g), N = rl(k.origin, P);
      let {
        x: Y,
        y: Q
      } = jd(B, N);
      switch (k.anchor.side) {
        case "top":
          Q -= c.value[0];
          break;
        case "bottom":
          Q += c.value[0];
          break;
        case "left":
          Y -= c.value[0];
          break;
        case "right":
          Y += c.value[0];
          break;
      }
      switch (k.anchor.align) {
        case "top":
          Q -= c.value[1];
          break;
        case "bottom":
          Q += c.value[1];
          break;
        case "left":
          Y -= c.value[1];
          break;
        case "right":
          Y += c.value[1];
          break;
      }
      return P.x += Y, P.y += Q, P.width = Math.min(P.width, s.value), P.height = Math.min(P.height, u.value), {
        overflows: Vr(P, S),
        x: Y,
        y: Q
      };
    }
    let I = 0, T = 0;
    const R = {
      x: 0,
      y: 0
    }, G = {
      x: !1,
      y: !1
    };
    let $ = -1;
    for (; ; ) {
      if ($++ > 10) {
        uo("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: k,
        y: P,
        overflows: B
      } = C(E);
      I += k, T += P, h.x += k, h.y += P;
      {
        const N = Or(E.anchor), Y = B.x.before || B.x.after, Q = B.y.before || B.y.after;
        let ve = !1;
        if (["x", "y"].forEach((O) => {
          if (O === "x" && Y && !G.x || O === "y" && Q && !G.y) {
            const V = {
              anchor: {
                ...E.anchor
              },
              origin: {
                ...E.origin
              }
            }, L = O === "x" ? N === "y" ? Ua : Ha : N === "y" ? Ha : Ua;
            V.anchor = L(V.anchor), V.origin = L(V.origin);
            const {
              overflows: F
            } = C(V);
            (F[O].before <= B[O].before && F[O].after <= B[O].after || F[O].before + F[O].after < (B[O].before + B[O].after) / 2) && (E = V, ve = G[O] = !0);
          }
        }), ve) continue;
      }
      B.x.before && (I += B.x.before, h.x += B.x.before), B.x.after && (I -= B.x.after, h.x -= B.x.after), B.y.before && (T += B.y.before, h.y += B.y.before), B.y.after && (T -= B.y.after, h.y -= B.y.after);
      {
        const N = Vr(h, S);
        R.x = S.width - N.x.before - N.x.after, R.y = S.height - N.y.before - N.y.after, I += N.x.before, h.x += N.x.before, T += N.y.before, h.y += N.y.before;
      }
      break;
    }
    const w = Or(E.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${E.anchor.side} ${E.anchor.align}`,
      transformOrigin: `${E.origin.side} ${E.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ae(qa(T)),
      left: e.isRtl.value ? void 0 : ae(qa(I)),
      right: e.isRtl.value ? ae(qa(-I)) : void 0,
      minWidth: ae(w === "y" ? Math.min(l.value, g.width) : l.value),
      maxWidth: ae(ll(Ue(R.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ae(ll(Ue(R.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: R,
      contentBox: h,
      flipped: G
    };
  }
  return le(() => [i.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => y()), $e(() => {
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
function qa(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function ll(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let yi = !0;
const ga = [];
function Kd(e) {
  !yi || ga.length ? (ga.push(e), bi()) : (yi = !1, e(), bi());
}
let ol = -1;
function bi() {
  cancelAnimationFrame(ol), ol = requestAnimationFrame(() => {
    const e = ga.shift();
    e && e(), ga.length ? bi() : yi = !0;
  });
}
const ta = {
  none: null,
  close: Jd,
  block: ef,
  reposition: tf
}, Zd = U({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in ta
  }
}, "VOverlay-scroll-strategies");
function Qd(e, t) {
  if (!Ne) return;
  let n;
  vt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = ji(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = ta[e.scrollStrategy]) == null || a.call(ta, t, e, n);
    }));
  }), Ze(() => {
    n == null || n.stop();
  });
}
function Jd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  ds(e.targetEl.value ?? e.contentEl.value, t);
}
function ef(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...va(e.targetEl.value, t.contained ? n : void 0), ...va(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Ji(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ae(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ae(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ae(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ze(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function tf(e, t, n) {
  let a = !1, i = -1, r = -1;
  function l(o) {
    Kd(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      ds(e.targetEl.value ?? e.contentEl.value, (o) => {
        a ? (cancelAnimationFrame(i), i = requestAnimationFrame(() => {
          i = requestAnimationFrame(() => {
            l(o);
          });
        })) : l(o);
      });
    });
  }), Ze(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(i);
  });
}
function ds(e, t) {
  const n = [document, ...va(e)];
  n.forEach((a) => {
    a.addEventListener("scroll", t, {
      passive: !0
    });
  }), Ze(() => {
    n.forEach((a) => {
      a.removeEventListener("scroll", t);
    });
  });
}
const pi = Symbol.for("vuetify:v-menu"), nf = U({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function af(e, t) {
  let n = () => {
  };
  function a(l) {
    n == null || n();
    const o = Number(l ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = Bu(o, () => {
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
const rf = U({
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
  ...nf()
}, "VOverlay-activator");
function lf(e, t) {
  let {
    isActive: n,
    isTop: a,
    contentEl: i
  } = t;
  const r = De("useActivator"), l = q();
  let o = !1, s = !1, u = !0;
  const c = x(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = x(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = af(e, (T) => {
    T === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== T && (u = !0), n.value = T);
  }), m = q(), g = {
    onClick: (T) => {
      T.stopPropagation(), l.value = T.currentTarget || T.target, n.value || (m.value = [T.clientX, T.clientY]), n.value = !n.value;
    },
    onMouseenter: (T) => {
      var R;
      (R = T.sourceCapabilities) != null && R.firesTouchEvents || (o = !0, l.value = T.currentTarget || T.target, f());
    },
    onMouseleave: (T) => {
      o = !1, v();
    },
    onFocus: (T) => {
      ua(T.target, ":focus-visible") !== !1 && (s = !0, T.stopPropagation(), l.value = T.currentTarget || T.target, f());
    },
    onBlur: (T) => {
      s = !1, T.stopPropagation(), v();
    }
  }, y = x(() => {
    const T = {};
    return d.value && (T.onClick = g.onClick), e.openOnHover && (T.onMouseenter = g.onMouseenter, T.onMouseleave = g.onMouseleave), c.value && (T.onFocus = g.onFocus, T.onBlur = g.onBlur), T;
  }), h = x(() => {
    const T = {};
    if (e.openOnHover && (T.onMouseenter = () => {
      o = !0, f();
    }, T.onMouseleave = () => {
      o = !1, v();
    }), c.value && (T.onFocusin = () => {
      s = !0, f();
    }, T.onFocusout = () => {
      s = !1, v();
    }), e.closeOnContentClick) {
      const R = Be(pi, null);
      T.onClick = () => {
        n.value = !1, R == null || R.closeParents();
      };
    }
    return T;
  }), b = x(() => {
    const T = {};
    return e.openOnHover && (T.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, T.onMouseleave = () => {
      o = !1, v();
    }), T;
  });
  le(a, (T) => {
    var R;
    T && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((R = i.value) != null && R.contains(document.activeElement)) && (n.value = !1);
  }), le(n, (T) => {
    T || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = ca();
  vt(() => {
    p.value && $e(() => {
      l.value = p.el;
    });
  });
  const S = ca(), E = x(() => e.target === "cursor" && m.value ? m.value : S.value ? S.el : fs(e.target, r) || l.value), C = x(() => Array.isArray(E.value) ? void 0 : E.value);
  let I;
  return le(() => !!e.activator, (T) => {
    T && Ne ? (I = ji(), I.run(() => {
      of(e, r, {
        activatorEl: l,
        activatorEvents: y
      });
    })) : I && I.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ze(() => {
    I == null || I.stop();
  }), {
    activatorEl: l,
    activatorRef: p,
    target: E,
    targetEl: C,
    targetRef: S,
    activatorEvents: y,
    contentEvents: h,
    scrimEvents: b
  };
}
function of(e, t, n) {
  let {
    activatorEl: a,
    activatorEvents: i
  } = n;
  le(() => e.activator, (s, u) => {
    if (u && s !== u) {
      const c = o(u);
      c && l(c);
    }
    s && $e(() => r());
  }, {
    immediate: !0
  }), le(() => e.activatorProps, () => {
    r();
  }), Ze(() => {
    l();
  });
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Ru(s, ee(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Du(s, ee(i.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = fs(s, t);
    return a.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, a.value;
  }
}
function fs(e, t) {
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
function sf() {
  if (!Ne) return oe(!1);
  const {
    ssr: e
  } = dr();
  if (e) {
    const t = oe(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return oe(!0);
}
const uf = U({
  eager: Boolean
}, "lazy");
function cf(e, t) {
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
function mr() {
  const t = De("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const sl = Symbol.for("vuetify:stack"), _n = tn([]);
function df(e, t, n) {
  const a = De("useStack"), i = !n, r = Be(sl, void 0), l = tn({
    activeChildren: /* @__PURE__ */ new Set()
  });
  tt(sl, l);
  const o = oe(Number(Nt(t)));
  nn(e, () => {
    var d;
    const c = (d = _n.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Nt(t)), i && _n.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Ze(() => {
      if (i) {
        const f = Le(_n).findIndex((v) => v[0] === a.uid);
        _n.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = oe(!0);
  i && vt(() => {
    var d;
    const c = ((d = _n.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = D(() => !l.activeChildren.size);
  return {
    globalTop: Gi(s),
    localTop: u,
    stackStyles: D(() => ({
      zIndex: o.value
    }))
  };
}
function ff(e) {
  return {
    teleportTarget: x(() => {
      const n = e();
      if (n === !0 || !Ne) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        Ca(`Unable to locate target ${n}`);
        return;
      }
      let i = [...a.children].find((r) => r.matches(".v-overlay-container"));
      return i || (i = document.createElement("div"), i.className = "v-overlay-container", a.appendChild(i)), i;
    })
  };
}
function vf() {
  return !0;
}
function vs(e, t, n) {
  if (!e || hs(e, n) === !1) return !1;
  const a = mo(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((r) => r == null ? void 0 : r.contains(e.target));
}
function hs(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || vf)(e);
}
function hf(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && vs(e, t, n) && setTimeout(() => {
    hs(e, n) && a && a(e);
  }, 0);
}
function ul(e, t) {
  const n = mo(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const cl = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => hf(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = vs(i, e, t);
    };
    ul(e, (i) => {
      i.addEventListener("click", n, !0), i.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: a
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (ul(e, (n) => {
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
function mf(e) {
  const {
    modelValue: t,
    color: n,
    ...a
  } = e;
  return A(Lt, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && _("div", ee({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const gr = U({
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
  ...rf(),
  ...de(),
  ..._t(),
  ...uf(),
  ...zd(),
  ...Zd(),
  ...Me(),
  ...$n()
}, "VOverlay"), ya = ne()({
  name: "VOverlay",
  directives: {
    vClickOutside: cl
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...gr()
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
    const r = De("VOverlay"), l = q(), o = q(), s = q(), u = Ae(e, "modelValue"), c = x({
      get: () => u.value,
      set: (z) => {
        z && e.disabled || (u.value = z);
      }
    }), {
      themeClasses: d
    } = We(e), {
      rtlClasses: f,
      isRtl: v
    } = lt(), {
      hasContent: m,
      onAfterLeave: g
    } = cf(e, c), y = et(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = df(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: S,
      activatorRef: E,
      target: C,
      targetEl: I,
      targetRef: T,
      activatorEvents: R,
      contentEvents: G,
      scrimEvents: $
    } = lf(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: w
    } = ff(() => {
      var he, Oe, _e;
      const z = e.attach || e.contained;
      if (z) return z;
      const ue = ((he = S == null ? void 0 : S.value) == null ? void 0 : he.getRootNode()) || ((_e = (Oe = r.proxy) == null ? void 0 : Oe.$el) == null ? void 0 : _e.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: k
    } = xt(e), P = sf(), {
      scopeId: B
    } = mr();
    le(() => e.disabled, (z) => {
      z && (c.value = !1);
    });
    const {
      contentStyles: N,
      updateLocation: Y
    } = Wd(e, {
      isRtl: v,
      contentEl: s,
      target: C,
      isActive: c
    });
    Qd(e, {
      root: l,
      contentEl: s,
      targetEl: I,
      isActive: c,
      updateLocation: Y
    });
    function Q(z) {
      i("click:outside", z), e.persistent ? Z() : c.value = !1;
    }
    function ve(z) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || z.target === o.value || z instanceof MouseEvent && z.shadowTarget === o.value);
    }
    Ne && le(c, (z) => {
      z ? window.addEventListener("keydown", O) : window.removeEventListener("keydown", O);
    }, {
      immediate: !0
    }), nt(() => {
      Ne && window.removeEventListener("keydown", O);
    });
    function O(z) {
      var ue, he, Oe;
      z.key === "Escape" && h.value && ((ue = s.value) != null && ue.contains(document.activeElement) || i("keydown", z), e.persistent ? Z() : (c.value = !1, (he = s.value) != null && he.contains(document.activeElement) && ((Oe = S.value) == null || Oe.focus())));
    }
    function V(z) {
      z.key === "Escape" && !h.value || i("keydown", z);
    }
    const L = Dc();
    nn(() => e.closeOnBack, () => {
      Mc(L, (z) => {
        h.value && c.value ? (z(!1), e.persistent ? Z() : c.value = !1) : z();
      });
    });
    const F = q();
    le(() => c.value && (e.absolute || e.contained) && w.value == null, (z) => {
      if (z) {
        const ue = go(l.value);
        ue && ue !== document.scrollingElement && (F.value = ue.scrollTop);
      }
    });
    function Z() {
      e.noClickAnimation || s.value && vn(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: fa
      });
    }
    function X() {
      i("afterEnter");
    }
    function W() {
      g(), i("afterLeave");
    }
    return ie(() => {
      var z;
      return _(we, null, [(z = n.activator) == null ? void 0 : z.call(n, {
        isActive: c.value,
        targetRef: T,
        props: ee({
          ref: E
        }, R.value, e.activatorProps)
      }), P.value && m.value && A(zl, {
        disabled: !w.value,
        to: w.value
      }, {
        default: () => [_("div", ee({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: ae(F.value)
          }, e.style],
          ref: l,
          onKeydown: V
        }, B, a), [A(mf, ee({
          color: y,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, $.value), null), A(Ot, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: C.value,
          onAfterEnter: X,
          onAfterLeave: W
        }, {
          default: () => {
            var ue;
            return [je(_("div", ee({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [k.value, N.value]
            }, G.value, e.contentProps), [(ue = n.default) == null ? void 0 : ue.call(n, {
              isActive: c
            })]), [[rn, c.value], [cl, {
              handler: Q,
              closeConditional: ve,
              include: () => [S.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: S,
      scrimEl: o,
      target: C,
      animateClick: Z,
      contentEl: s,
      globalTop: h,
      localTop: b,
      updateLocation: Y
    };
  }
}), Xa = Symbol("Forwarded refs");
function Ya(e, t) {
  let n = e;
  for (; n; ) {
    const a = Reflect.getOwnPropertyDescriptor(n, t);
    if (a) return a;
    n = Object.getPrototypeOf(n);
  }
}
function Oa(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[Xa] = n, new Proxy(e, {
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
          const u = Ya(s.value, r) ?? ("_" in s.value ? Ya((o = s.value._) == null ? void 0 : o.setupState, r) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Xa];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Ya(d.value, r);
            if (f) return f;
            const v = d.value && d.value[Xa];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const gf = U({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...zt(gr({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: wo
    }
  }), ["absolute"])
}, "VMenu"), zn = ne()({
  name: "VMenu",
  props: gf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = mr(), {
      isRtl: r
    } = lt(), l = Rt(), o = D(() => e.id || `v-menu-${l}`), s = q(), u = Be(pi, null), c = oe(/* @__PURE__ */ new Set());
    tt(pi, {
      register() {
        c.value.add(l);
      },
      unregister() {
        c.value.delete(l);
      },
      closeParents(y) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (y == null || (h = s.value) != null && h.contentEl && !Ou(y, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), nt(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), bu(() => a.value = !1);
    async function d(y) {
      var p, S, E;
      const h = y.relatedTarget, b = y.target;
      await $e(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((S = s.value) != null && S.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((E = sa(s.value.contentEl)[0]) == null || E.focus());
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
      var h, b, p, S, E;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), io(sa((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (I) => I.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (E = (S = s.value) == null ? void 0 : S.activatorEl) == null || E.focus());
    }
    function m(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), An(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), An(h, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), An(h, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => m(y))));
    }
    const g = x(() => ee({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ie(() => {
      const y = ya.filterProps(e);
      return A(ya, ee({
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
          return A(Fe, {
            root: "VMenu"
          }, {
            default: () => {
              var S;
              return [(S = n.default) == null ? void 0 : S.call(n, ...b)];
            }
          });
        }
      });
    }), Oa({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), yf = U({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...de(),
  ...$n({
    transition: {
      component: So
    }
  })
}, "VCounter"), bf = ne()({
  name: "VCounter",
  functional: !0,
  props: yf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = D(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ie(() => A(Ot, {
      transition: e.transition
    }, {
      default: () => [je(_("div", {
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
}), pf = U({
  floating: Boolean,
  ...de()
}, "VFieldLabel"), Qn = ne()({
  name: "VFieldLabel",
  props: pf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => A(or, {
      class: j(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), wf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], ms = U({
  appendInnerIcon: ke,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: ke,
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
  prependInnerIcon: ke,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => wf.includes(e)
  },
  "onClick:clear": Ye(),
  "onClick:appendInner": Ye(),
  "onClick:prependInner": Ye(),
  ...de(),
  ...ar(),
  ...ot(),
  ...Me()
}, "VField"), dl = ne()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...sr(),
    ...ms()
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
    } = ir(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = ur(e), {
      InputIcon: d
    } = zo(e), {
      roundedClasses: f
    } = st(e), {
      rtlClasses: v
    } = lt(), m = D(() => e.dirty || e.active), g = D(() => !!(e.label || i.label)), y = D(() => !e.singleLine && g.value), h = Rt(), b = x(() => e.id || `input-${h}`), p = D(() => `${b.value}-messages`), S = q(), E = q(), C = q(), I = x(() => ["plain", "underlined"].includes(e.variant)), T = x(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), R = x(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? T.value : e.iconColor;
    }), {
      backgroundColorClasses: G,
      backgroundColorStyles: $
    } = et(() => e.bgColor), {
      textColorClasses: w,
      textColorStyles: k
    } = pt(T);
    le(m, (N) => {
      if (y.value) {
        const Y = S.value.$el, Q = E.value.$el;
        requestAnimationFrame(() => {
          const ve = Ki(Y), O = Q.getBoundingClientRect(), V = O.x - ve.x, L = O.y - ve.y - (ve.height / 2 - O.height / 2), F = O.width / 0.75, Z = Math.abs(F - ve.width) > 1 ? {
            maxWidth: ae(F)
          } : void 0, X = getComputedStyle(Y), W = getComputedStyle(Q), z = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), he = W.getPropertyValue("color");
          Y.style.visibility = "visible", Q.style.visibility = "hidden", vn(Y, {
            transform: `translate(${V}px, ${L}px) scale(${ue})`,
            color: he,
            ...Z
          }, {
            duration: z,
            easing: fa,
            direction: N ? "normal" : "reverse"
          }).finished.then(() => {
            Y.style.removeProperty("visibility"), Q.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const P = x(() => ({
      isActive: m,
      isFocused: s,
      controlRef: C,
      blur: c,
      focus: u
    }));
    function B(N) {
      N.target !== document.activeElement && N.preventDefault();
    }
    return ie(() => {
      var V, L, F;
      const N = e.variant === "outlined", Y = !!(i["prepend-inner"] || e.prependInnerIcon), Q = !!(e.clearable || i.clear) && !e.disabled, ve = !!(i["append-inner"] || e.appendInnerIcon || Q), O = () => i.label ? i.label({
        ...P.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return _("div", ee({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": ve,
          "v-field--center-affix": e.centerAffix ?? !I.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": Y,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !O(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, G.value, o.value, l.value, f.value, v.value, e.class],
        style: [$.value, e.style],
        onClick: B
      }, n), [_("div", {
        class: "v-field__overlay"
      }, null), A(Vo, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: i.loader
      }), Y && _("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && A(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: R.value
      }, null), (V = i["prepend-inner"]) == null ? void 0 : V.call(i, P.value)]), _("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && A(Qn, {
        key: "floating-label",
        ref: E,
        class: j([w.value]),
        floating: !0,
        for: b.value,
        style: te(k.value)
      }, {
        default: () => [O()]
      }), g.value && A(Qn, {
        key: "label",
        ref: S,
        for: b.value
      }, {
        default: () => [O()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...P.value,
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
      }, null)]), Q && A(ko, {
        key: "clear"
      }, {
        default: () => [je(_("div", {
          class: "v-field__clearable",
          onMousedown: (Z) => {
            Z.preventDefault(), Z.stopPropagation();
          }
        }, [A(Fe, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [i.clear ? i.clear({
            ...P.value,
            props: {
              onFocus: u,
              onBlur: c,
              onClick: e["onClick:clear"],
              tabindex: -1
            }
          }) : A(d, {
            name: "clear",
            onFocus: u,
            onBlur: c,
            tabindex: -1
          }, null)]
        })]), [[rn, e.dirty]])]
      }), ve && _("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(F = i["append-inner"]) == null ? void 0 : F.call(i, P.value), e.appendInnerIcon && A(d, {
        key: "append-icon",
        name: "appendInner",
        color: R.value
      }, null)]), _("div", {
        class: j(["v-field__outline", w.value]),
        style: te(k.value)
      }, [N && _(we, null, [_("div", {
        class: "v-field__outline__start"
      }, null), y.value && _("div", {
        class: "v-field__outline__notch"
      }, [A(Qn, {
        ref: E,
        floating: !0,
        for: b.value
      }, {
        default: () => [O()]
      })]), _("div", {
        class: "v-field__outline__end"
      }, null)]), I.value && y.value && A(Qn, {
        ref: E,
        floating: !0,
        for: b.value
      }, {
        default: () => [O()]
      })])]);
    }), {
      controlRef: C,
      fieldIconColor: R
    };
  }
}), Sf = ["color", "file", "time", "date", "datetime-local", "week", "month"], gs = U({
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
  ...cr(),
  ...ms()
}, "VTextField"), Nn = ne()({
  name: "VTextField",
  directives: {
    vIntersect: ha
  },
  inheritAttrs: !1,
  props: gs(),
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
    const r = Ae(e, "modelValue"), {
      isFocused: l,
      focus: o,
      blur: s
    } = ur(e), u = x(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = x(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = x(() => ["plain", "underlined"].includes(e.variant));
    function f(C, I) {
      var T, R;
      !e.autofocus || !C || (R = (T = I[0].target) == null ? void 0 : T.focus) == null || R.call(T);
    }
    const v = q(), m = q(), g = q(), y = x(() => Sf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), $e(() => {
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
    function S(C, I) {
      C.stopPropagation(), h(), $e(() => {
        r.value = null, I(), ao(e["onClick:clear"], C);
      });
    }
    function E(C) {
      var T;
      const I = C.target;
      if (r.value = I.value, (T = e.modelModifiers) != null && T.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const R = [I.selectionStart, I.selectionEnd];
        $e(() => {
          I.selectionStart = R[0], I.selectionEnd = R[1];
        });
      }
    }
    return ie(() => {
      const C = !!(i.counter || e.counter !== !1 && e.counter != null), I = !!(C || i.details), [T, R] = eo(n), {
        modelValue: G,
        ...$
      } = Bn.filterProps(e), w = dl.filterProps(e);
      return A(Bn, ee({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (k) => r.value = k,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, T, $, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...i,
        default: (k) => {
          let {
            id: P,
            isDisabled: B,
            isDirty: N,
            isReadonly: Y,
            isValid: Q,
            reset: ve
          } = k;
          return A(dl, ee({
            ref: m,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (O) => S(O, ve),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, w, {
            id: P.value,
            active: y.value || N.value,
            dirty: N.value || e.dirty,
            disabled: B.value,
            focused: l.value,
            error: Q.value === !1
          }), {
            ...i,
            default: (O) => {
              let {
                props: {
                  class: V,
                  ...L
                }
              } = O;
              const F = je(_("input", ee({
                ref: g,
                value: r.value,
                onInput: E,
                autofocus: e.autofocus,
                readonly: Y.value,
                disabled: B.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, R), null), [[ha, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return _(we, null, [e.prefix && _("span", {
                class: "v-text-field__prefix"
              }, [_("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? _("div", {
                class: j(V),
                "data-no-activator": ""
              }, [i.default(), F]) : pu(F, {
                class: V
              }), e.suffix && _("span", {
                class: "v-text-field__suffix"
              }, [_("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: I ? (k) => {
          var P;
          return _(we, null, [(P = i.details) == null ? void 0 : P.call(i, k), C && _(we, null, [_("span", null, null), A(bf, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Oa({}, v, m, g);
  }
}), kf = U({
  renderless: Boolean,
  ...de()
}, "VVirtualScrollItem"), Cf = ne()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: kf(),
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
    } = gn(void 0, "border");
    le(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ie(() => {
      var o, s;
      return e.renderless ? _(we, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : _("div", ee({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), _f = -1, xf = 1, Ka = 100, Ef = U({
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
function Pf(e, t) {
  const n = dr(), a = oe(0);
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
  } = gn();
  vt(() => {
    d.value = s.value;
  });
  const v = x(() => {
    var O;
    return s.value === document.documentElement ? n.height.value : ((O = f.value) == null ? void 0 : O.height) || parseInt(e.height) || 0;
  }), m = x(() => !!(s.value && u.value && v.value && a.value));
  let g = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = oe(0);
  let b = -1;
  function p(O) {
    return g[O] || a.value;
  }
  const S = Pu(() => {
    const O = performance.now();
    y[0] = 0;
    const V = t.value.length;
    for (let L = 1; L <= V - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - O);
  }, h), E = le(m, (O) => {
    O && (E(), c = u.value.offsetTop, S.immediate(), N(), ~b && $e(() => {
      Ne && window.requestAnimationFrame(() => {
        Q(b), b = -1;
      });
    }));
  });
  Ze(() => {
    S.clear();
  });
  function C(O, V) {
    const L = g[O], F = a.value;
    a.value = F ? Math.min(a.value, V) : V, (L !== V || F !== a.value) && (g[O] = V, S());
  }
  function I(O) {
    return O = Ue(O, 0, t.value.length - 1), y[O] || 0;
  }
  function T(O) {
    return Af(y, O);
  }
  let R = 0, G = 0, $ = 0;
  le(v, (O, V) => {
    V && (N(), O < V && requestAnimationFrame(() => {
      G = 0, N();
    }));
  });
  let w = -1;
  function k() {
    if (!s.value || !u.value) return;
    const O = s.value.scrollTop, V = performance.now();
    V - $ > 500 ? (G = Math.sign(O - R), c = u.value.offsetTop) : G = O - R, R = O, $ = V, window.clearTimeout(w), w = window.setTimeout(P, 500), N();
  }
  function P() {
    !s.value || !u.value || (G = 0, $ = 0, window.clearTimeout(w), N());
  }
  let B = -1;
  function N() {
    cancelAnimationFrame(B), B = requestAnimationFrame(Y);
  }
  function Y() {
    if (!s.value || !v.value) return;
    const O = R - c, V = Math.sign(G), L = Math.max(0, O - Ka), F = Ue(T(L), 0, t.value.length), Z = O + v.value + Ka, X = Ue(T(Z) + 1, F + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (V !== _f || F < i.value) && (V !== xf || X > r.value)
    ) {
      const W = I(i.value) - I(F), z = I(X) - I(r.value);
      Math.max(W, z) > Ka ? (i.value = F, r.value = X) : (F <= 0 && (i.value = F), X >= t.value.length && (r.value = X));
    }
    l.value = I(i.value), o.value = I(t.value.length) - I(r.value);
  }
  function Q(O) {
    const V = I(O);
    !s.value || O && !V ? b = O : s.value.scrollTop = V;
  }
  const ve = x(() => t.value.slice(i.value, r.value).map((O, V) => {
    const L = V + i.value;
    return {
      raw: O,
      index: L,
      key: ht(O, e.itemKey, L)
    };
  }));
  return le(t, () => {
    g = Array.from({
      length: t.value.length
    }), y = Array.from({
      length: t.value.length
    }), S.immediate(), N();
  }, {
    deep: 1
  }), {
    calculateVisibleItems: N,
    containerRef: s,
    markerRef: u,
    computedItems: ve,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: Q,
    handleScroll: k,
    handleScrollend: P,
    handleItemResize: C
  };
}
function Af(e, t) {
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
const If = U({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...Ef(),
  ...de(),
  ..._t()
}, "VVirtualScroll"), Tf = ne()({
  name: "VVirtualScroll",
  props: If(),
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
    } = Pf(e, D(() => e.items));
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
      St(() => {
        l.value = go(a.vnode.el, !0), g(!0);
      }), Ze(g);
    }), ie(() => {
      const g = m.value.map((y) => A(Cf, {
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
      return e.renderless ? _(we, null, [_("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: ae(f.value)
        }
      }, null), g, _("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: ae(v.value)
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
          paddingTop: ae(f.value),
          paddingBottom: ae(v.value)
        }
      }, [g])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function Bf(e, t) {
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
const Of = U({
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
    type: ke,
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
  ...ls({
    itemChildren: !1
  })
}, "Select"), Vf = U({
  ...Of(),
  ...zt(gs({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...$n({
    transition: {
      component: wo
    }
  })
}, "VSelect"), Lf = ne()({
  name: "VSelect",
  props: Vf(),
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
    } = Fn(), i = q(), r = q(), l = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = $d(e), c = Ae(e, "modelValue", [], (O) => s(O === null ? [null] : Je(O)), (O) => {
      const V = u(O);
      return e.multiple ? V : V[0] ?? null;
    }), d = x(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Wo(e), v = x(() => c.value.map((O) => O.value)), m = oe(!1);
    let g = "", y = -1, h;
    const b = x(() => e.hideSelected ? o.value.filter((O) => !c.value.some((V) => (e.valueComparator || dt)(V, O))) : o.value), p = x(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), S = Ae(e, "menu"), E = x({
      get: () => S.value,
      set: (O) => {
        var V;
        S.value && !O && ((V = r.value) != null && V.ΨopenChildren.size) || O && p.value || (S.value = O);
      }
    }), C = D(() => E.value ? e.closeText : e.openText), I = x(() => {
      var O;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((O = e.menuProps) == null ? void 0 : O.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), T = q(), R = Bf(T, i);
    function G(O) {
      e.openOnClear && (E.value = !0);
    }
    function $() {
      p.value || (E.value = !E.value);
    }
    function w(O) {
      Ir(O) && k(O);
    }
    function k(O) {
      var he, Oe, _e;
      if (!O.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(O.key) && O.preventDefault(), ["Enter", "ArrowDown", " "].includes(O.key) && (E.value = !0), ["Escape", "Tab"].includes(O.key) && (E.value = !1), O.key === "Home" ? (he = T.value) == null || he.focus("first") : O.key === "End" && ((Oe = T.value) == null || Oe.focus("last"));
      const V = 1e3;
      if (!Ir(O)) return;
      const L = performance.now();
      L - h > V && (g = "", y = -1), g += O.key.toLowerCase(), h = L;
      const F = b.value;
      function Z() {
        let me = X();
        return me || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), me = X(), me) || (y = -1, me = X(), me) ? me : (g = O.key.toLowerCase(), X());
      }
      function X() {
        for (let me = y + 1; me < F.length; me++) {
          const Kt = F[me];
          if (Kt.title.toLowerCase().startsWith(g))
            return [Kt, me];
        }
      }
      const W = Z();
      if (!W) return;
      const [z, ue] = W;
      y = ue, (_e = T.value) == null || _e.focus(ue), e.multiple || (c.value = [z]);
    }
    function P(O) {
      let V = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!O.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((Z) => (e.valueComparator || dt)(Z.value, O.value)), F = V ?? !~L;
          if (~L) {
            const Z = F ? [...c.value, O] : [...c.value];
            Z.splice(L, 1), c.value = Z;
          } else F && (c.value = [...c.value, O]);
        } else {
          const L = V !== !1;
          c.value = L ? [O] : [], $e(() => {
            E.value = !1;
          });
        }
    }
    function B(O) {
      var V;
      (V = T.value) != null && V.$el.contains(O.relatedTarget) || (E.value = !1);
    }
    function N() {
      var O;
      e.eager && ((O = l.value) == null || O.calculateVisibleItems());
    }
    function Y() {
      var O;
      m.value && ((O = i.value) == null || O.focus());
    }
    function Q(O) {
      m.value = !0;
    }
    function ve(O) {
      if (O == null) c.value = [];
      else if (ua(i.value, ":autofill") || ua(i.value, ":-webkit-autofill")) {
        const V = o.value.find((L) => L.title === O);
        V && P(V);
      } else i.value && (i.value.value = "");
    }
    return le(E, () => {
      if (!e.hideSelected && E.value && c.value.length) {
        const O = b.value.findIndex((V) => c.value.some((L) => (e.valueComparator || dt)(L.value, V.value)));
        Ne && window.requestAnimationFrame(() => {
          var V;
          O >= 0 && ((V = l.value) == null || V.scrollToIndex(O));
        });
      }
    }), le(() => e.items, (O, V) => {
      E.value || m.value && !V.length && O.length && (E.value = !0);
    }), ie(() => {
      const O = !!(e.chips || n.chip), V = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, F = Nn.filterProps(e), Z = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return A(Nn, ee({
        ref: i
      }, F, {
        modelValue: c.value.map((X) => X.props.value).join(", "),
        "onUpdate:modelValue": ve,
        focused: m.value,
        "onUpdate:focused": (X) => m.value = X,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": E.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": c.value.length,
          "v-select--selection-slot": !!n.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: Z,
        "onClick:clear": G,
        "onMousedown:control": $,
        onBlur: B,
        onKeydown: k,
        "aria-label": a(C.value),
        title: a(C.value)
      }), {
        ...n,
        default: () => _(we, null, [A(zn, ee({
          ref: r,
          modelValue: E.value,
          "onUpdate:modelValue": (X) => E.value = X,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: N,
          onAfterLeave: Y
        }, I.value), {
          default: () => [V && A(us, ee({
            ref: T,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (X) => X.preventDefault(),
            onKeydown: w,
            onFocusin: Q,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, R, e.listProps), {
            default: () => {
              var X, W, z;
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !b.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? A(Ln, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), A(Tf, {
                ref: l,
                renderless: !0,
                items: b.value,
                itemKey: "value"
              }, {
                default: (ue) => {
                  var qn;
                  let {
                    item: he,
                    index: Oe,
                    itemRef: _e
                  } = ue;
                  const me = Vu(he.props), Kt = ee(he.props, {
                    ref: _e,
                    key: he.value,
                    onClick: () => P(he, null)
                  });
                  return ((qn = n.item) == null ? void 0 : qn.call(n, {
                    item: he,
                    index: Oe,
                    props: Kt
                  })) ?? A(Ln, ee(Kt, {
                    role: "option"
                  }), {
                    prepend: (Cn) => {
                      let {
                        isSelected: Xn
                      } = Cn;
                      return _(we, null, [e.multiple && !e.hideSelected ? A(Zc, {
                        key: he.value,
                        modelValue: Xn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, me.prependAvatar && A(an, {
                        image: me.prependAvatar
                      }, null), me.prependIcon && A(Ce, {
                        icon: me.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (z = n["append-item"]) == null ? void 0 : z.call(n)];
            }
          })]
        }), c.value.map((X, W) => {
          function z(_e) {
            _e.stopPropagation(), _e.preventDefault(), P(X, !1);
          }
          const ue = {
            "onClick:close": z,
            onKeydown(_e) {
              _e.key !== "Enter" && _e.key !== " " || (_e.preventDefault(), _e.stopPropagation(), z(_e));
            },
            onMousedown(_e) {
              _e.preventDefault(), _e.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, he = O ? !!n.chip : !!n.selection, Oe = he ? ro(O ? n.chip({
            item: X,
            index: W,
            props: ue
          }) : n.selection({
            item: X,
            index: W
          })) : void 0;
          if (!(he && !Oe))
            return _("div", {
              key: X.value,
              class: "v-select__selection"
            }, [O ? n.chip ? A(Fe, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: X.title
                }
              }
            }, {
              default: () => [Oe]
            }) : A(bd, ee({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: X.title,
              disabled: X.props.disabled
            }, ue), null) : Oe ?? _("span", {
              class: "v-select__selection-text"
            }, [X.title, e.multiple && W < c.value.length - 1 && _("span", {
              class: "v-select__selection-comma"
            }, [Xe(",")])])]);
        })]),
        "append-inner": function() {
          var ue, he;
          for (var X = arguments.length, W = new Array(X), z = 0; z < X; z++)
            W[z] = arguments[z];
          return _(we, null, [(ue = n["append-inner"]) == null ? void 0 : ue.call(n, ...W), e.menuIcon ? A(Ce, {
            class: "v-select__menu-icon",
            color: (he = i.value) == null ? void 0 : he.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Oa({
      isFocused: m,
      menu: E,
      select: P
    }, i);
  }
}), Nf = ne()({
  name: "VCardActions",
  props: de(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ln({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ie(() => {
      var a;
      return _("div", {
        class: j(["v-card-actions", e.class]),
        style: te(e.style)
      }, [(a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), Rf = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardSubtitle"), Df = ne()({
  name: "VCardSubtitle",
  props: Rf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => A(e.tag, {
      class: j(["v-card-subtitle", e.class]),
      style: te([{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Mf = Ea("v-card-title"), Ff = U({
  appendAvatar: String,
  appendIcon: ke,
  prependAvatar: String,
  prependIcon: ke,
  subtitle: {
    type: [String, Number, Boolean],
    default: void 0
  },
  title: {
    type: [String, Number, Boolean],
    default: void 0
  },
  ...de(),
  ...Et()
}, "VCardItem"), $f = ne()({
  name: "VCardItem",
  props: Ff(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return _("div", {
        class: j(["v-card-item", e.class]),
        style: te(e.style)
      }, [i && _("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? A(Fe, {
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
      }, n.prepend) : _(we, null, [e.prependAvatar && A(an, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && A(Ce, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), _("div", {
        class: "v-card-item__content"
      }, [o && A(Mf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ce(e.title)];
        }
      }), s && A(Df, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ce(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && _("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? A(Fe, {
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
      }, n.append) : _(we, null, [e.appendIcon && A(Ce, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && A(an, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), Hf = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardText"), ys = ne()({
  name: "VCardText",
  props: Hf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => A(e.tag, {
      class: j(["v-card-text", e.class]),
      style: te([{
        "--v-card-text-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Uf = U({
  appendAvatar: String,
  appendIcon: ke,
  disabled: Boolean,
  flat: Boolean,
  hover: Boolean,
  image: String,
  link: {
    type: Boolean,
    default: void 0
  },
  prependAvatar: String,
  prependIcon: ke,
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
  ...Wt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Dt(),
  ...ar(),
  ...Aa(),
  ...rr(),
  ...ot(),
  ...Ba(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VCard"), Gf = ne()({
  name: "VCard",
  directives: {
    vRipple: it
  },
  props: Uf(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      borderClasses: r
    } = qt(e), {
      colorClasses: l,
      colorStyles: o,
      variantClasses: s
    } = Un(e), {
      densityClasses: u
    } = Ft(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Mt(e), {
      loaderClasses: f
    } = ir(e), {
      locationStyles: v
    } = Ia(e), {
      positionClasses: m
    } = lr(e), {
      roundedClasses: g
    } = st(e), y = Ta(e, n);
    return ie(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, S = !!(a.title || e.title != null), E = !!(a.subtitle || e.subtitle != null), C = S || E, I = !!(a.append || e.appendAvatar || e.appendIcon), T = !!(a.prepend || e.prependAvatar || e.prependIcon), R = !!(a.image || e.image), G = C || T || I, $ = !!(a.text || e.text != null);
      return je(A(p, ee({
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
          var w;
          return [R && _("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? A(Fe, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, a.image) : A(xo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), A(Vo, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), G && A($f, {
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
          }), $ && A(ys, {
            key: "text"
          }, {
            default: () => {
              var k;
              return [((k = a.text) == null ? void 0 : k.call(a)) ?? e.text];
            }
          }), (w = a.default) == null ? void 0 : w.call(a), a.actions && A(Nf, null, {
            default: a.actions
          }), Hn(b, "v-card")];
        }
      }), [[it, b && e.ripple]]);
    }), {};
  }
}), jf = U({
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
  ...de()
}, "VColorPickerCanvas"), zf = Ct({
  name: "VColorPickerCanvas",
  props: jf(),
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
    }), s = x({
      get: () => o.value,
      set(y) {
        var p, S;
        if (!i.value) return;
        const {
          x: h,
          y: b
        } = y;
        o.value = y, n("update:color", {
          h: ((p = e.color) == null ? void 0 : p.h) ?? 0,
          s: Ue(h, 0, r.value) / r.value,
          v: 1 - Ue(b, 0, l.value) / l.value,
          a: ((S = e.color) == null ? void 0 : S.a) ?? 1
        });
      }
    }), u = x(() => {
      const {
        x: y,
        y: h
      } = s.value, b = parseInt(e.dotSize, 10) / 2;
      return {
        width: ae(e.dotSize),
        height: ae(e.dotSize),
        transform: `translate(${ae(y - b)}, ${ae(h - b)})`
      };
    }), {
      resizeRef: c
    } = gn((y) => {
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
        top: S,
        width: E,
        height: C
      } = b;
      s.value = {
        x: Ue(y - p, 0, E),
        y: Ue(h - S, 0, C)
      };
    }
    function f(y) {
      y.type === "mousedown" && y.preventDefault(), !e.disabled && (v(y), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(y) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const h = Tu(y);
      d(h.clientX, h.clientY, i.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", m);
    }
    function g() {
      var S;
      if (!i.value) return;
      const y = i.value, h = y.getContext("2d");
      if (!h) return;
      const b = h.createLinearGradient(0, 0, y.width, 0);
      b.addColorStop(0, "hsla(0, 0%, 100%, 1)"), b.addColorStop(1, `hsla(${((S = e.color) == null ? void 0 : S.h) ?? 0}, 100%, 50%, 1)`), h.fillStyle = b, h.fillRect(0, 0, y.width, y.height);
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
    }), St(() => g()), ie(() => _("div", {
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
function Wf(e, t) {
  if (t) {
    const {
      a: n,
      ...a
    } = e;
    return a;
  }
  return e;
}
function qf(e, t) {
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
      } = di(e);
      return `hsl(${i} ${Math.round(r * 100)} ${Math.round(l * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = ho(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Qt(t, ["r", "g", "b"]) ? n = bt(e) : Qt(t, ["h", "s", "l"]) ? n = di(e) : Qt(t, ["h", "s", "v"]) && (n = e), Wf(n, !Qt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const hn = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, wi = {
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
  from: Mn
};
var Ul;
const Xf = {
  ...wi,
  inputs: (Ul = wi.inputs) == null ? void 0 : Ul.slice(0, 3)
}, Si = {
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
  to: di,
  from: Zi
}, Yf = {
  ...Si,
  inputs: Si.inputs.slice(0, 3)
}, bs = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: ho,
  from: Qu
}, Kf = {
  ...bs,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, en = {
  rgb: Xf,
  rgba: wi,
  hsl: Yf,
  hsla: Si,
  hex: Kf,
  hexa: bs
}, Zf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return _("div", {
    class: "v-color-picker-edit__input"
  }, [_("input", Wl(ql(n)), null), _("span", null, [t])]);
}, Qf = U({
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
  ...de()
}, "VColorPickerEdit"), Jf = Ct({
  name: "VColorPickerEdit",
  props: Qf(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = x(() => e.modes.map((r) => ({
      ...en[r],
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
            v && n("update:color", r.from(c(l ?? r.to(hn), v.value)));
          }
        };
      });
    });
    return ie(() => {
      var r;
      return _("div", {
        class: j(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(r = i.value) == null ? void 0 : r.map((l) => A(Zf, l, null)), a.value.length > 1 && A(mt, {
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
}), yr = Symbol.for("vuetify:v-slider");
function ev(e, t, n) {
  const a = n === "vertical", i = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return a ? r.clientY - (i.top + i.height / 2) : r.clientX - (i.left + i.width / 2);
}
function tv(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const nv = U({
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
  ...Dt({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), av = (e) => {
  const t = x(() => parseFloat(e.min)), n = x(() => parseFloat(e.max)), a = x(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = x(() => Math.max(Er(a.value), Er(t.value)));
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
}, iv = (e) => {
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
  } = lt(), s = D(() => t.reverse), u = x(() => t.direction === "vertical"), c = x(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, y = x(() => parseInt(t.thumbSize, 10)), h = x(() => parseInt(t.tickSize, 10)), b = x(() => parseInt(t.trackSize, 10)), p = x(() => (f.value - d.value) / v.value), S = D(() => t.disabled), E = x(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), C = x(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), I = x(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), T = oe(!1), R = oe(0), G = q(), $ = q();
  function w(W) {
    var Xn;
    const z = (Xn = G.value) == null ? void 0 : Xn.$el;
    if (!z) return;
    const ue = t.direction === "vertical", he = ue ? "top" : "left", Oe = ue ? "height" : "width", _e = ue ? "clientY" : "clientX", {
      [he]: me,
      [Oe]: Kt
    } = z.getBoundingClientRect(), qn = tv(W, _e);
    let Cn = Ue((qn - me - R.value) / Kt) || 0;
    return (ue ? c.value : c.value !== o.value) && (Cn = 1 - Cn), g(d.value + Cn * (f.value - d.value));
  }
  const k = (W) => {
    const z = w(W);
    z != null && r({
      value: z
    }), T.value = !1, R.value = 0;
  }, P = (W) => {
    const z = w(W);
    $.value = l(W), $.value && (T.value = !0, $.value.contains(W.target) ? R.value = ev(W, $.value, t.direction) : (R.value = 0, z != null && i({
      value: z
    })), z != null && a({
      value: z
    }), $e(() => {
      var ue;
      return (ue = $.value) == null ? void 0 : ue.focus();
    }));
  }, B = {
    passive: !0,
    capture: !0
  };
  function N(W) {
    const z = w(W);
    z != null && i({
      value: z
    });
  }
  function Y(W) {
    W.stopPropagation(), W.preventDefault(), k(W), window.removeEventListener("mousemove", N, B), window.removeEventListener("mouseup", Y);
  }
  function Q(W) {
    var z;
    k(W), window.removeEventListener("touchmove", N, B), (z = W.target) == null || z.removeEventListener("touchend", Q);
  }
  function ve(W) {
    var z;
    P(W), window.addEventListener("touchmove", N, B), (z = W.target) == null || z.addEventListener("touchend", Q, {
      passive: !1
    });
  }
  function O(W) {
    W.button === 0 && (W.preventDefault(), P(W), window.addEventListener("mousemove", N, B), window.addEventListener("mouseup", Y, {
      passive: !1
    }));
  }
  const V = (W) => {
    const z = (W - d.value) / (f.value - d.value) * 100;
    return Ue(isNaN(z) ? 0 : z, 0, 100);
  }, L = D(() => t.showTicks), F = x(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((W) => ({
    value: W,
    position: V(W),
    label: W.toString()
  })) : Object.keys(t.ticks).map((W) => ({
    value: parseFloat(W),
    position: V(parseFloat(W)),
    label: t.ticks[W]
  })) : p.value !== 1 / 0 ? Xi(p.value + 1).map((W) => {
    const z = d.value + W * v.value;
    return {
      value: z,
      position: V(z)
    };
  }) : [] : []), Z = x(() => F.value.some((W) => {
    let {
      label: z
    } = W;
    return !!z;
  })), X = {
    activeThumbRef: $,
    color: D(() => t.color),
    decimals: m,
    disabled: S,
    direction: D(() => t.direction),
    elevation: D(() => t.elevation),
    hasLabels: Z,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: T,
    numTicks: p,
    onSliderMousedown: O,
    onSliderTouchstart: ve,
    parsedTicks: F,
    parseMouseMove: w,
    position: V,
    readonly: D(() => t.readonly),
    rounded: D(() => t.rounded),
    roundValue: g,
    showTicks: L,
    startOffset: R,
    step: v,
    thumbSize: y,
    thumbColor: E,
    thumbLabel: D(() => t.thumbLabel),
    ticks: D(() => t.ticks),
    tickSize: h,
    trackColor: C,
    trackContainerRef: G,
    trackFillColor: I,
    trackSize: b,
    vertical: u
  };
  return tt(yr, X), X;
}, rv = U({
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
  ...de()
}, "VSliderThumb"), lv = ne()({
  name: "VSliderThumb",
  directives: {
    vRipple: it
  },
  props: rv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = Be(yr), {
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
      decimals: S,
      indexFromEnd: E
    } = i, C = x(() => d.value ? void 0 : b.value), {
      elevationClasses: I
    } = Mt(C), {
      textColorClasses: T,
      textColorStyles: R
    } = pt(u), {
      pageup: G,
      pagedown: $,
      end: w,
      home: k,
      left: P,
      right: B,
      down: N,
      up: Y
    } = xu, Q = [G, $, w, k, P, B, N, Y], ve = x(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function O(L, F) {
      if (!Q.includes(L.key)) return;
      L.preventDefault();
      const Z = c.value || 0.1, X = (s.value - o.value) / Z;
      if ([P, B, N, Y].includes(L.key)) {
        const z = (y.value ? [r.value ? P : B, g.value ? N : Y] : E.value !== r.value ? [P, Y] : [B, Y]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        z === -1 && F === s.value && !ue && !Number.isInteger(X) ? F = F - X % 1 * Z : F = F + z * Z * ve.value[ue];
      } else if (L.key === k)
        F = o.value;
      else if (L.key === w)
        F = s.value;
      else {
        const W = L.key === $ ? 1 : -1;
        F = F - W * Z * (X > 100 ? X / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, F));
    }
    function V(L) {
      const F = O(L, e.modelValue);
      F != null && a("update:modelValue", F);
    }
    return ie(() => {
      const L = ae(E.value ? 100 - e.position : e.position, "%");
      return _("div", {
        class: j(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && p.value
        }, e.class, l.value]),
        style: te([{
          "--v-slider-thumb-position": L,
          "--v-slider-thumb-size": ae(f.value)
        }, e.style]),
        role: "slider",
        tabindex: d.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": o.value,
        "aria-valuemax": s.value,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!h.value,
        "aria-orientation": m.value,
        onKeydown: h.value ? void 0 : V
      }, [_("div", {
        class: j(["v-slider-thumb__surface", T.value, I.value]),
        style: {
          ...R.value
        }
      }, null), je(_("div", {
        class: j(["v-slider-thumb__ripple", T.value]),
        style: te(R.value)
      }, null), [[it, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), A(fc, {
        origin: "bottom center"
      }, {
        default: () => {
          var F;
          return [je(_("div", {
            class: "v-slider-thumb__label-container"
          }, [_("div", {
            class: j(["v-slider-thumb__label", T.value])
          }, [_("div", null, [((F = n["thumb-label"]) == null ? void 0 : F.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? S.value : 1)])])]), [[rn, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), ov = U({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...de()
}, "VSliderTrack"), sv = ne()({
  name: "VSliderTrack",
  props: ov(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Be(yr);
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
      backgroundColorStyles: S
    } = et(u), E = x(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), C = x(() => f.value ? "height" : "width"), I = x(() => ({
      [E.value]: "0%",
      [C.value]: "100%"
    })), T = x(() => e.stop - e.start), R = x(() => ({
      [E.value]: ae(e.start, "%"),
      [C.value]: ae(T.value, "%")
    })), G = x(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((w, k) => {
      var B;
      const P = w.value !== v.value && w.value !== m.value ? ae(w.position, "%") : void 0;
      return _("div", {
        key: w.value,
        class: j(["v-slider-track__tick", {
          "v-slider-track__tick--filled": w.position >= e.start && w.position <= e.stop,
          "v-slider-track__tick--first": w.value === v.value,
          "v-slider-track__tick--last": w.value === m.value
        }]),
        style: {
          [E.value]: P
        }
      }, [(w.label || n["tick-label"]) && _("div", {
        class: "v-slider-track__tick-label"
      }, [((B = n["tick-label"]) == null ? void 0 : B.call(n, {
        tick: w,
        index: k
      })) ?? w.label])]);
    }) : []);
    return ie(() => _("div", {
      class: j(["v-slider-track", y.value, e.class]),
      style: te([{
        "--v-slider-track-size": ae(d.value),
        "--v-slider-tick-size": ae(s.value)
      }, e.style])
    }, [_("div", {
      class: j(["v-slider-track__background", p.value, {
        "v-slider-track__background--opacity": !!i.value || !c.value
      }]),
      style: {
        ...I.value,
        ...S.value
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
}), uv = U({
  ...sr(),
  ...nv(),
  ...cr(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), fl = ne()({
  name: "VSlider",
  props: uv(),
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
    } = lt(), l = av(e), o = Ae(e, "modelValue", void 0, (C) => l.roundValue(C ?? l.min.value)), {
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
    } = iv({
      props: e,
      steps: l,
      onSliderStart: () => {
        a("start", o.value);
      },
      onSliderEnd: (C) => {
        let {
          value: I
        } = C;
        const T = d(I);
        o.value = T, a("end", T);
      },
      onSliderMove: (C) => {
        let {
          value: I
        } = C;
        return o.value = d(I);
      },
      getActiveThumb: () => {
        var C;
        return (C = i.value) == null ? void 0 : C.$el;
      }
    }), {
      isFocused: b,
      focus: p,
      blur: S
    } = ur(e), E = x(() => g(o.value));
    return ie(() => {
      const C = Bn.filterProps(e), I = !!(e.label || n.label || n.prepend);
      return A(Bn, ee({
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
        prepend: I ? (T) => {
          var R, G;
          return _(we, null, [((R = n.label) == null ? void 0 : R.call(n, T)) ?? (e.label ? A(or, {
            id: T.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (G = n.prepend) == null ? void 0 : G.call(n, T)]);
        } : void 0,
        default: (T) => {
          let {
            id: R,
            messagesId: G
          } = T;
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
          }, null), A(sv, {
            ref: m,
            start: 0,
            stop: E.value
          }, {
            "tick-label": n["tick-label"]
          }), A(lv, {
            ref: i,
            "aria-describedby": G.value,
            focused: b.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": ($) => o.value = $,
            position: E.value,
            elevation: e.elevation,
            onFocus: p,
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
}), cv = U({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...de()
}, "VColorPickerPreview"), dv = Ct({
  name: "VColorPickerPreview",
  props: cv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = new AbortController();
    Wi(() => a.abort());
    async function i() {
      if (!wr || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const l = await r.open({
          signal: a.signal
        }), o = Mn(Bt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? hn,
          ...o
        });
      } catch {
      }
    }
    return ie(() => {
      var r, l;
      return _("div", {
        class: j(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [wr && _("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [A(mt, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: i
      }, null)]), _("div", {
        class: "v-color-picker-preview__dot"
      }, [_("div", {
        style: {
          background: fo(e.color ?? hn)
        }
      }, null)]), _("div", {
        class: "v-color-picker-preview__sliders"
      }, [A(fl, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? hn,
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
      }, null), !e.hideAlpha && A(fl, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((l = e.color) == null ? void 0 : l.a) ?? 1,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? hn,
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
}), fv = {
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
}, vv = {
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
}, hv = {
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
}, mv = {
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
}, gv = {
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
}, yv = {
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
}, bv = {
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
}, pv = {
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
}, wv = {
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
}, Sv = {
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
}, kv = {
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
}, Cv = {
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
}, _v = {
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
}, xv = {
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
}, Ev = {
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
}, Pv = {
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
}, Av = {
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
}, Iv = {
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
}, Tv = {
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
}, Bv = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, Ov = {
  red: fv,
  pink: vv,
  purple: hv,
  deepPurple: mv,
  indigo: gv,
  blue: yv,
  lightBlue: bv,
  cyan: pv,
  teal: wv,
  green: Sv,
  lightGreen: kv,
  lime: Cv,
  yellow: _v,
  amber: xv,
  orange: Ev,
  deepOrange: Pv,
  brown: Av,
  blueGrey: Iv,
  grey: Tv,
  shades: Bv
}, Vv = U({
  swatches: {
    type: Array,
    default: () => Lv(Ov)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...de()
}, "VColorPickerSwatches");
function Lv(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Nv = Ct({
  name: "VColorPickerSwatches",
  props: Vv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ie(() => _("div", {
      class: j(["v-color-picker-swatches", e.class]),
      style: te([{
        maxHeight: ae(e.maxHeight)
      }, e.style])
    }, [_("div", null, [e.swatches.map((a) => _("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((i) => {
      const r = Bt(i), l = Mn(r), o = co(r);
      return _("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [_("div", {
        style: {
          background: o
        }
      }, [e.color && dt(e.color, l) ? A(Ce, {
        size: "x-small",
        icon: "$success",
        color: ec(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Rv = Ea("v-picker-title"), ps = U({
  color: String,
  ...Wt(),
  ...de(),
  ..._t(),
  ...Dt(),
  ...Aa(),
  ...rr(),
  ...ot(),
  ...He(),
  ...Me()
}, "VSheet"), ki = ne()({
  name: "VSheet",
  props: ps(),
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
    } = qt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Mt(e), {
      locationStyles: u
    } = Ia(e), {
      positionClasses: c
    } = lr(e), {
      roundedClasses: d
    } = st(e);
    return ie(() => A(e.tag, {
      class: j(["v-sheet", a.value, i.value, l.value, s.value, c.value, d.value, e.class]),
      style: te([r.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), ws = U({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...ps()
}, "VPicker"), vl = ne()({
  name: "VPicker",
  props: ws(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = et(() => e.color);
    return ie(() => {
      const r = ki.filterProps(e), l = !!(e.title || n.title);
      return A(ki, ee(r, {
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
          }, [l && A(Rv, {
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && A(Fe, {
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
}), Dv = Symbol.for("vuetify:date-options");
function Mv(e, t, n) {
  const a = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), i = [t];
  for (let r = 1; r < a; r++) {
    const l = e.addDays(t, r);
    i.push(l);
  }
  return n && i.push(e.endOfDay(n)), i;
}
function Fv(e, t) {
  const n = tn(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return le(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Va() {
  const e = Be(Dv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Fn();
  return Fv(e, t);
}
const $v = U({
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
  ...ws({
    hideHeader: !0
  })
}, "VColorPicker"), Hv = Ct({
  name: "VColorPicker",
  props: $v(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "mode"), i = q(null), r = Ae(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = Mn(Bt(c));
      } catch (f) {
        return Gt(f), null;
      }
      return d;
    }, (c) => c ? qf(c, e.modelValue) : null), l = x(() => r.value ? {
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
    return wn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), ln({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ie(() => {
      const c = vl.filterProps(e);
      return A(vl, ee(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": fo({
            ...l.value ?? hn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => _(we, null, [!e.hideCanvas && A(zf, {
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
        }, [!e.hideSliders && A(dv, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !a.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && A(Jf, {
          key: "edit",
          modes: e.modes,
          mode: a.value,
          "onUpdate:mode": (d) => a.value = d,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && A(Nv, {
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
}), Uv = Ea("v-spacer", "div", "VSpacer"), Gv = U({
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
function jv(e) {
  const t = Va(), n = Ae(e, "modelValue", [], (v) => Je(v).map((m) => t.date(m))), a = x(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Ae(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), r = Ae(e, "month", void 0, (v) => {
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
      const h = t.toISO(g), b = !t.isSameMonth(g, r.value), p = t.isSameDay(g, t.startOfMonth(r.value)), S = t.isSameDay(g, t.endOfMonth(r.value)), E = t.isSameDay(g, r.value);
      return {
        date: g,
        formatted: t.format(g, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(g),
        isEnd: S,
        isHidden: b && !e.showAdjacentMonths,
        isSame: E,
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
const zv = U({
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
  ...zt(Gv(), ["displayValue"])
}, "VDatePickerMonth"), Wv = ne()({
  name: "VDatePickerMonth",
  props: zv(),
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
    } = jv(e), s = Va(), u = oe(), c = oe(), d = oe(!1), f = D(() => d.value ? e.reverseTransition : e.transition);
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
        l.value = Mv(s, u.value, c.value);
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
    ie(() => _("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && _("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && _("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [Xe(" ")]), o.value.map((h) => _("div", {
      class: j(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [h]))]), A(Ot, {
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
          var E;
          const S = {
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
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((E = a.day) == null ? void 0 : E.call(a, S)) ?? A(mt, S.props, null))]);
        })])];
      }
    })]));
  }
}), qv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), Xv = ne()({
  name: "VDatePickerMonths",
  props: qv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), r = Ae(e, "modelValue"), l = x(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), Xi(12).map((u) => {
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
    return ie(() => _("div", {
      class: "v-date-picker-months",
      style: {
        height: ae(e.height)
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
      })) ?? A(mt, ee({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), Yv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), Kv = ne()({
  name: "VDatePickerYears",
  props: Yv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), r = Ae(e, "modelValue"), l = x(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), Xi(d - c + 1, c).map((v) => {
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
    const o = ca();
    St(async () => {
      var u;
      await $e(), (u = o.el) == null || u.scrollIntoView({
        block: "center"
      });
    });
    function s(u) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(u) : typeof e.allowedYears == "function" ? e.allowedYears(u) : !0;
    }
    return ie(() => _("div", {
      class: "v-date-picker-years",
      style: {
        height: ae(e.height)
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
      })) ?? A(mt, ee({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), Zv = {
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
function Qv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return _("div", {
    class: j(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function hl(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => La(t));
}
function La(e) {
  let t = [];
  if (!e) return t;
  const n = Zv[e];
  if (e !== n) {
    if (e.includes(",")) return ml(e);
    if (e.includes("@")) return hl(e);
    n.includes(",") ? t = ml(n) : n.includes("@") ? t = hl(n) : n && t.push(La(n));
  }
  return [Qv(e, t)];
}
function ml(e) {
  return e.replace(/\s/g, "").split(",").map(La);
}
const Jv = U({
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
  ...Dt(),
  ...Me()
}, "VSkeletonLoader"), eh = ne()({
  name: "VSkeletonLoader",
  props: Jv(),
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
    } = Mt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Fn(), u = x(() => La(Je(e.type).join(",")));
    return ie(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return _("div", ee({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, a.value, l.value],
        style: [i.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), th = U({
  id: String,
  interactive: Boolean,
  text: String,
  ...zt(gr({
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
}, "VTooltip"), nh = ne()({
  name: "VTooltip",
  props: th(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = mr(), r = Rt(), l = D(() => e.id || `v-tooltip-${r}`), o = q(), s = x(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = x(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = D(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = x(() => ee({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ie(() => {
      const f = ya.filterProps(e);
      return A(ya, ee({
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
    }), Oa({}, o);
  }
}), ah = { class: "d-flex" }, ih = { class: "gs-alert-bar__content" }, rh = { class: "gs-alert-bar__icon" }, lh = { class: "d-flex flex-column" }, oh = ["innerHTML"], sh = ["innerHTML"], uh = /* @__PURE__ */ Pe({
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
    return (a, i) => (H(), K("div", {
      class: j(n.value),
      role: "alert"
    }, [
      _("div", ah, [
        _("div", ih, [
          _("div", rh, [
            A(pe(Ce), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          _("div", lh, [
            e.title ? (H(), K("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, oh)) : ye("", !0),
            _("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, sh)
          ])
        ])
      ])
    ], 2));
  }
}), Ve = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, i] of t)
    n[a] = i;
  return n;
}, ch = /* @__PURE__ */ Ve(uh, [["__scopeId", "data-v-5fb92636"]]), dh = {
  key: 1,
  class: "text"
}, fh = /* @__PURE__ */ Pe({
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
    return (l, o) => je((H(), Ie(Sn(n.value), {
      class: j(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: fe(() => [
        t.icon && !t.loading ? (H(), Ie(pe(Ce), {
          key: 0,
          class: "icon"
        }, {
          default: fe(() => [
            Xe(ce(t.icon), 1)
          ]),
          _: 1
        })) : ye("", !0),
        l.$slots.default ? (H(), K("span", dh, [
          xe(l.$slots, "default", {}, void 0, !0)
        ])) : ye("", !0),
        t.loading ? (H(), Ie(pe(Oo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : ye("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [it, a.value]
    ]);
  }
}), vh = /* @__PURE__ */ Ve(fh, [["__scopeId", "data-v-c9c252f8"]]);
var hh = Object.defineProperty, mh = Object.defineProperties, gh = Object.getOwnPropertyDescriptors, ba = Object.getOwnPropertySymbols, Ss = Object.prototype.hasOwnProperty, ks = Object.prototype.propertyIsEnumerable, gl = (e, t, n) => t in e ? hh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, dn = (e, t) => {
  for (var n in t || (t = {}))
    Ss.call(t, n) && gl(e, n, t[n]);
  if (ba)
    for (var n of ba(t))
      ks.call(t, n) && gl(e, n, t[n]);
  return e;
}, yh = (e, t) => mh(e, gh(t)), Cs = (e, t) => {
  var n = {};
  for (var a in e)
    Ss.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ba)
    for (var a of ba(e))
      t.indexOf(a) < 0 && ks.call(e, a) && (n[a] = e[a]);
  return n;
}, yl;
function bh(e, t) {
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
function Na(e) {
  return !!(e && typeof e.then == "function");
}
function na(e, t) {
  return Na(e) ? Promise.resolve(e).then(t) : t(e);
}
function Za(e, t, n) {
  function a(i) {
    const r = t(i);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const i = n();
    return Na(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function bl(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function ph(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function _s(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ut(e) {
  return _s(e) || [];
}
function wh(e, t) {
  return ph(t) ? ut(t == null ? void 0 : t[e]) : ut(t);
}
function Ci(e) {
  return Array.from(new Set(e));
}
function xs(e) {
  return e && e.replace(/\/+$/, "");
}
function Sh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const kh = (e, t) => fetch(e, t);
function Ch(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Es = (e = kh) => (t, n) => {
  let a = Ch(n == null ? void 0 : n.headers);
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
function _h(e, t, n) {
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
function xh(e, t) {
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
    onUpdate: _h(a, e, t),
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
class pl extends Error {
  constructor(t, n, a = !1) {
    const { language: i, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = a, this.name = "RecordFetchError", this.language = i, this.namespace = r;
  }
}
class Eh extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class wl extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Ps = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        Ps(a).forEach((i, r) => {
          t.set(n + "." + r, i);
        });
        return;
      }
      t.set(n, a);
    }
  }), t;
}, Pn = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, It = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Ph(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, y, h) {
    const b = It(g);
    s.set(b, {
      data: Ps(y),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function y(p) {
      const S = new pl(g, p);
      throw e.onError.emit(S), console.error(S), S;
    }
    const h = t(g);
    if (Na(h)) {
      const p = await h.catch(y);
      if (p !== void 0)
        return p;
    }
    const b = u[It(g)];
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
        const p = new pl(g, b, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(g)), h;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([y, h]) => {
        if (typeof h != "function") {
          const b = Pn(y), p = s.get(y);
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
      const h = s.get(It(g));
      return h && y ? h.version === c : !!h;
    },
    getRecord(g) {
      var y;
      return (y = s.get(It(a(g)))) === null || y === void 0 ? void 0 : y.data;
    },
    getTranslation(g, y) {
      var h;
      return (h = s.get(It(g))) === null || h === void 0 ? void 0 : h.data.get(y);
    },
    getTranslationNs(g, y, h) {
      var b;
      for (const p of g)
        for (const S of y) {
          const E = (b = s.get(It({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (E != null)
            return [p];
        }
      return Ci(g);
    },
    getTranslationFallback(g, y, h) {
      var b;
      for (const p of g)
        for (const S of y) {
          const E = (b = s.get(It({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (E != null)
            return E;
        }
    },
    changeTranslation(g, y, h) {
      var b;
      const p = (b = s.get(It(g))) === null || b === void 0 ? void 0 : b.data;
      p == null || p.set(y, h), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: y }));
    },
    isFetching(g) {
      if (i())
        return !0;
      if (g === void 0)
        return o.size > 0;
      const y = ut(g);
      return !!Array.from(o.keys()).find((h) => y.includes(Pn(h).namespace));
    },
    isLoading(g, y) {
      const h = ut(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = Pn(b);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, y) {
      const h = g.map((p) => {
        const S = a(p), E = It(S), C = o.get(E);
        if (C)
          return {
            new: !1,
            promise: C,
            keyObject: S,
            cacheKey: E
          };
        const I = v(S, y) || Promise.resolve(void 0);
        return o.set(E, I), {
          new: !0,
          promise: I,
          keyObject: S,
          cacheKey: E
        };
      });
      r.notify(), l.notify();
      const b = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, S) => {
        const E = o.get(p.cacheKey) !== p.promise;
        if (p.new && !E) {
          o.delete(p.cacheKey);
          const C = b[S];
          C ? m.addRecord(p.keyObject, C) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, Pn(y)), { data: h.data }));
    }
  });
  return m;
}
function As(e, t) {
  var n = {};
  for (var a in e)
    Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
const Ah = {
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
}, _i = "invalid", Ih = "https://app.tolgee.io", Th = ({ key: e }) => e, Bh = {
  defaultNs: "",
  observerOptions: Ah,
  observerType: "invisible",
  onFormatError: _i,
  apiUrl: Ih,
  fetch: Es(),
  onTranslationMissing: Th
}, xi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function Sl(e, t) {
  const n = xi(Bh, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = xs(n.apiUrl), e != null && e.fetch && (n.fetch = Es(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Oh(e, t, n, a, i, r, l, o) {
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
  }, c = async ({ keysAndDefaults: w, target: k }) => {
    var P;
    const B = w.map(({ key: N, ns: Y, defaultValue: Q }) => ({
      key: N,
      defaultValue: Q,
      fallbackNamespaces: a(Y),
      namespace: i({ key: N, ns: Y })[0],
      translation: r({
        key: N,
        ns: Y
      })
    }));
    (P = u.ui) === null || P === void 0 || P.handleElementClick(B, k);
  }, d = (w, k) => {
    var P;
    return ((P = u.observer) === null || P === void 0 ? void 0 : P.findPositions(w, k)) || [];
  };
  function f(w) {
    const k = r({
      key: w.key,
      ns: w.ns
    });
    return $.formatTranslation(Object.assign(Object.assign({}, w), { translation: k, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function m(w) {
    u.observer = w == null ? void 0 : w();
  }
  function g() {
    return !!u.observer;
  }
  function y(w) {
    w && u.formatters.push(w);
  }
  function h(w) {
    u.finalFormatter = w;
  }
  function b(w) {
    s.ui = w;
  }
  function p() {
    return !!s.ui;
  }
  function S(w) {
    u.languageStorage = w;
  }
  function E(w) {
    u.languageDetector = w;
  }
  function C() {
    return Za(o.onError, (w) => new wl("Tolgee: Failed to load language", w), () => {
      var w;
      return (w = u.languageStorage) === null || w === void 0 ? void 0 : w.getLanguage(v());
    });
  }
  function I() {
    if (!u.languageDetector)
      return;
    const w = n();
    return Za(o.onError, (k) => new Eh("Tolgee: Failed to detect language", k), () => {
      var k;
      return (k = u.languageDetector) === null || k === void 0 ? void 0 : k.getLanguage(Object.assign({ availableLanguages: w }, v()));
    });
  }
  function T(w) {
    w && u.backends.push(w);
  }
  function R(w) {
    u.devBackend = w;
  }
  function G(w, k) {
    const P = Object.freeze({
      setFinalFormatter: h,
      addFormatter: y,
      setObserver: m,
      hasObserver: g,
      setUi: b,
      hasUi: p,
      setDevBackend: R,
      addBackend: T,
      setLanguageDetector: E,
      setLanguageStorage: S
    });
    k(w, P);
  }
  const $ = Object.freeze({
    addPlugin: G,
    findPositions: d,
    run() {
      var w, k;
      const { apiKey: P, apiUrl: B, projectId: N, observerOptions: Y, tagNewKeys: Q, filterTag: ve } = t();
      u.ui = (w = s.ui) === null || w === void 0 ? void 0 : w.call(s, {
        apiKey: P,
        apiUrl: B,
        projectId: N,
        highlight: $.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (O) => o.onPermanentChange.emit(O),
        tagNewKeys: Q,
        filterTag: ve
      }), (k = u.observer) === null || k === void 0 || k.run({
        mouseHighlight: !0,
        options: Y,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var w;
      u.ui = void 0, (w = u.observer) === null || w === void 0 || w.stop();
    },
    getLanguageStorage() {
      return u.languageStorage;
    },
    getInitialLanguage() {
      const w = n(), k = C();
      return na(k, (P) => (!w || w.includes(P)) && P ? P : I());
    },
    setStoredLanguage(w) {
      return Za(o.onError, (k) => new wl("Tolgee: Failed to store language", k), () => {
        var k;
        return (k = u.languageStorage) === null || k === void 0 ? void 0 : k.setLanguage(w, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: w, namespace: k }) => {
      for (const P of u.backends) {
        const B = await P.getRecord(Object.assign({
          language: w,
          namespace: k
        }, v()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: w, namespace: k }) => {
      var P;
      const { apiKey: B, apiUrl: N, projectId: Y, filterTag: Q } = t();
      return (P = u.devBackend) === null || P === void 0 ? void 0 : P.getRecord(Object.assign({
        apiKey: B,
        apiUrl: N,
        projectId: Y,
        language: w,
        namespace: k,
        filterTag: Q
      }, v()));
    },
    getLanguageDetector() {
      return u.languageDetector;
    },
    retranslate() {
      var w;
      (w = u.observer) === null || w === void 0 || w.retranslate();
    },
    highlight: (w, k) => {
      var P, B;
      return ((B = (P = u.observer) === null || P === void 0 ? void 0 : P.highlight) === null || B === void 0 ? void 0 : B.call(P, w, k)) || { unhighlight() {
      } };
    },
    unwrap(w) {
      var k;
      return u.observer ? (k = u.observer) === null || k === void 0 ? void 0 : k.unwrap(w) : { text: w, keys: [] };
    },
    wrap(w) {
      var k;
      return u.observer ? (k = u.observer) === null || k === void 0 ? void 0 : k.wrap(w) : w.translation;
    },
    hasDevBackend() {
      return !!$.getDevBackend();
    },
    formatTranslation(w) {
      var k, { formatEnabled: P } = w, B = As(w, ["formatEnabled"]);
      const { key: N, translation: Y, defaultValue: Q, noWrap: ve, params: O, ns: V, orEmpty: L } = B, F = Y ?? Q;
      let Z = "";
      Y == null && (Z = t().onTranslationMissing(B));
      let X = F ?? (L ? "" : Z);
      const W = e(), z = P || !(!((k = u.observer) === null || k === void 0) && k.outputNotFormattable), ue = (he) => u.observer && !ve ? u.observer.wrap({
        key: N,
        translation: he,
        defaultValue: Q,
        params: O,
        ns: V
      }) : he;
      X = ue(X);
      try {
        if (F && W && z)
          for (const he of u.formatters)
            X = he.format({
              translation: X,
              language: W,
              params: O
            });
        u.finalFormatter && F && W && z && (X = u.finalFormatter.format({
          translation: X,
          language: W,
          params: O
        }));
      } catch (he) {
        console.error(he);
        const Oe = Sh(he) || _i, _e = t().onFormatError, me = typeof _e;
        me === "string" ? X = _e : me === "function" ? X = _e(Oe, B) : X = _i, X = ue(X);
      }
      return X;
    }
  });
  return $;
}
const kl = (e, t, n) => {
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
function Vh(e, t, n) {
  let a = Sl(), i;
  const r = Object.freeze({
    init(l) {
      a = Sl(l, a);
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
      return Ci([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...ut(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(l) {
      const o = l || r.getLanguage();
      return o ? Ci([
        o,
        ...wh(o, a.initialOptions.fallbackLanguage)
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
        const l = Object.keys(a.initialOptions.staticData).map((o) => Pn(o).language);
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
      l ? i = Object.assign(Object.assign({}, l), { apiUrl: xs(l.apiUrl) }) : i = void 0;
    }
  });
  return r;
}
function Lh(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: r } = e, l = As(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: r
  }), { params: Object.assign({}, l) });
}
const pa = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Lh(a)), n)), n;
};
function Nh({ options: e }) {
  const t = xh(s, u), n = kl(!1, () => l.isFetching(), t.onFetchingChange.emit), a = kl(!1, () => E.isLoading(), t.onLoadingChange.emit), i = Vh(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = Oh(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, h, f, t), l = Ph(t, r.getBackendRecord, r.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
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
    return [...ut(u(C)), ...s()];
  }
  function d(C) {
    return [
      ...ut(C ?? u()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(C, I, T) {
    const R = i.withDefaultNs(C), G = l.getTranslation(R, I);
    return l.changeTranslation(R, I, T), {
      revert() {
        l.changeTranslation(R, I, G);
      }
    };
  }
  function v(C) {
    i.init(C), l.addStaticData(i.getInitialOptions().staticData);
  }
  function m(C, I) {
    const T = i.getFallbackLangs(C), R = d(I), G = [];
    return T.forEach(($) => {
      R.forEach((w) => {
        l.exists({ language: $, namespace: w }, !0) || G.push({ language: $, namespace: w });
      });
    }), G;
  }
  function g(C, I) {
    const T = m(C, I);
    if (T.length)
      return na(E.loadRecords(T), () => {
      });
  }
  function y({ key: C, ns: I }) {
    const T = i.getFallbackLangs(), R = c(I ?? void 0);
    return l.getTranslationNs(R, T, C);
  }
  function h({ key: C, ns: I, language: T }) {
    const R = c(I ?? void 0), G = i.getFallbackLangs(T);
    return l.getTranslationFallback(R, G, C);
  }
  function b() {
    const C = na(p(), () => g());
    if (Na(C))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(C).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const I = r.getInitialLanguage();
    return na(I, (T) => {
      const R = T || i.getInitialOptions().defaultLanguage;
      R && i.setLanguage(R);
    });
  }
  function S() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(bl("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(bl(["defaultLanguage", "language"]));
  }
  const E = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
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
    async addActiveNs(C, I) {
      I || i.addActiveNs(C), i.isRunning() && await g(void 0, C);
    },
    loadRecords(C) {
      return l.loadRecords(C, E.isDev());
    },
    async loadRecord(C) {
      return (await E.loadRecords([C]))[0];
    },
    isLoading(C) {
      return l.isLoading(i.getLanguage(), C);
    },
    isLoaded(C) {
      const I = i.getLanguage();
      if (!I)
        return !1;
      const T = i.getFallbackLangs(I), R = d(C), G = [];
      return T.forEach(($) => {
        R.forEach((w) => {
          l.exists({ language: $, namespace: w }) || G.push({ language: $, namespace: w });
        });
      }), G.length === 0;
    },
    t: (...C) => {
      const I = pa(...C), T = h(I);
      return r.formatTranslation(Object.assign(Object.assign({}, I), { translation: T }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return S(), i.isRunning() || (i.setRunning(!0), r.run(), o = b()), Promise.resolve(o);
    },
    stop() {
      i.isRunning() && (r.stop(), i.setRunning(!1));
    }
  }));
  return E;
}
function Rh(e) {
  const t = Nh({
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
const Dh = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = xi(e.options, n), t;
    },
    init(n) {
      const a = Rh(xi(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, Is = 0, Ei = 1, Mh = 2;
let Fh = class extends Error {
  constructor(t, n, a) {
    let i, r = "";
    t === Is ? i = "Empty parameter" : t === Ei ? (i = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function Cl(e) {
  return /\s/.test(e);
}
const $t = 0, Pi = 1, aa = 2, Qa = 3, Ja = 4, $h = /* @__PURE__ */ new Set([
  aa,
  Pi,
  $t
]), Ai = "'", Hh = /* @__PURE__ */ new Set(["{", "}", Ai]), Uh = (e) => /[0-9a-zA-Z_]/.test(e);
function Gh(e) {
  let t = $t, n = "", a = "", i = "";
  const r = [], l = [];
  let o = 0;
  function s(f) {
    throw new Fh(f, o, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    Uh(i) || s(Ei), a += i;
  }, d = () => {
    a === "" && s(Is), l.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case $t:
        i === Ai ? (n += i, t = Pi) : i === "{" ? (u(), t = Qa) : (n += i, t = $t);
        break;
      case Pi:
        Hh.has(i) ? (n = n.slice(0, -1) + i, t = aa) : (n += i, t = $t);
        break;
      case aa:
        i === Ai ? t = $t : (n += i, t = aa);
        break;
      case Qa:
        i === "}" ? (d(), t = $t) : Cl(i) ? a !== "" && (d(), t = Ja) : (c(), t = Qa);
        break;
      case Ja:
        i == "}" ? t = $t : Cl(i) ? t = Ja : s(Ei);
    }
  return $h.has(t) || s(Mh), u(), [r, l];
}
function jh(e, t) {
  const [n, a] = Gh(e), i = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const l = t == null ? void 0 : t[a[r - 1]];
    if (l === void 0)
      throw new Error(`Missing parameter "${a[r - 1]}" in "${e}"`);
    i.push(String(l)), i.push(n[r]);
  }
  return i.join("");
}
function zh() {
  return {
    format: ({ translation: e, params: t }) => jh(e, t)
  };
}
const Wh = () => (e, t) => (t.setFinalFormatter(zh()), e);
var ei = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, _l = {};
(function(e) {
  function t(h, b) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(b);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function a(h) {
    for (var b = 0, p = Math.min(256 * 256, h.length + 1), S = new Uint16Array(p), E = [], C = 0; ; ) {
      var I = b < h.length;
      if (!I || C >= p - 1) {
        var T = S.subarray(0, C), R = T;
        if (E.push(String.fromCharCode.apply(null, R)), !I)
          return E.join("");
        h = h.subarray(b), b = 0, C = 0;
      }
      var G = h[b++];
      if ((G & 128) === 0)
        S[C++] = G;
      else if ((G & 224) === 192) {
        var $ = h[b++] & 63;
        S[C++] = (G & 31) << 6 | $;
      } else if ((G & 240) === 224) {
        var $ = h[b++] & 63, w = h[b++] & 63;
        S[C++] = (G & 31) << 12 | $ << 6 | w;
      } else if ((G & 248) === 240) {
        var $ = h[b++] & 63, w = h[b++] & 63, k = h[b++] & 63, P = (G & 7) << 18 | $ << 12 | w << 6 | k;
        P > 65535 && (P -= 65536, S[C++] = P >>> 10 & 1023 | 55296, P = 56320 | P & 1023), S[C++] = P;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, S = 0, E = Math.max(32, p + (p >>> 1) + 7), C = new Uint8Array(E >>> 3 << 3); b < p; ) {
      var I = h.charCodeAt(b++);
      if (I >= 55296 && I <= 56319) {
        if (b < p) {
          var T = h.charCodeAt(b);
          (T & 64512) === 56320 && (++b, I = ((I & 1023) << 10) + (T & 1023) + 65536);
        }
        if (I >= 55296 && I <= 56319)
          continue;
      }
      if (S + 4 > C.length) {
        E += 8, E *= 1 + b / h.length * 2, E = E >>> 3 << 3;
        var R = new Uint8Array(E);
        R.set(C), C = R;
      }
      if ((I & 4294967168) === 0) {
        C[S++] = I;
        continue;
      } else if ((I & 4294965248) === 0)
        C[S++] = I >>> 6 & 31 | 192;
      else if ((I & 4294901760) === 0)
        C[S++] = I >>> 12 & 15 | 224, C[S++] = I >>> 6 & 63 | 128;
      else if ((I & 4292870144) === 0)
        C[S++] = I >>> 18 & 7 | 240, C[S++] = I >>> 12 & 63 | 128, C[S++] = I >>> 6 & 63 | 128;
      else
        continue;
      C[S++] = I & 63 | 128;
    }
    return C.slice ? C.slice(0, S) : C.subarray(0, S);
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
      var S = new XMLHttpRequest();
      return S.open("GET", b, !1), S.send(), S.responseText;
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
})(typeof window < "u" ? window : ei);
const qh = /* @__PURE__ */ bh({
  __proto__: null,
  default: _l
}, [_l]);
(yl = console.assert) == null || yl.call(console, qh);
function Xh(e, t) {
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
function Yh({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: a = 1,
  timeout: i = 300
}) {
  let r = !1;
  const l = () => new Promise((s, u) => {
    const c = Xh(t, f);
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
function Kh() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: a, promise: i } = Yh({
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
const Zh = "tolgee-in-context-tools.umd.min.js", Qh = "@tolgee/in-context-tools", Jh = "InContextTools", em = "https://cdn.jsdelivr.net/npm";
function tm(e) {
  return new Promise((t, n) => {
    const a = document.createElement("script");
    a.src = e, a.addEventListener("load", () => t()), a.addEventListener("error", (i) => n(i.error)), document.head.appendChild(a);
  });
}
let ti = null;
function nm(e) {
  return ti || (ti = tm(
    `${em}/@tolgee/web@${e}/dist/${Zh}`
  ).then(() => window[Qh][Jh])), ti;
}
const Ts = "__tolgee_apiKey", Bs = "__tolgee_apiUrl";
function xl() {
  const e = sessionStorage.getItem(Ts) || void 0, t = sessionStorage.getItem(Bs) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function am() {
  sessionStorage.removeItem(Ts), sessionStorage.removeItem(Bs);
}
function im(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Os = () => (e) => e;
const rm = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
rm() && (Os = () => (e) => {
  const t = Kh(), n = () => ({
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
    const r = await nm(
      "prerelease"
    );
    return (l) => {
      const o = xl();
      return l.addPlugin(r({ credentials: o })), l;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && im(() => {
      t.update(n()).catch(am);
    });
  }), xl() && a().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const lm = (e, t, n, a) => {
  var i = a, { signal: r } = i, l = Cs(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, dn({ signal: o.signal }, l));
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
function El(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const om = ({ namespace: e, language: t, prefix: n }) => e ? `${El(n)}/${e}/${t}.json` : `${El(n)}/${t}.json`;
function sm(e) {
  return e.json();
}
const Pl = {
  prefix: "/i18n",
  getPath: om,
  getData: sm,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function um(e) {
  const t = yh(dn(dn({}, Pl), e), {
    headers: dn(dn({}, Pl.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: a,
    getData: i,
    headers: r,
    timeout: l,
    fallbackOnFail: o
  } = t, s = Cs(t, [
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
        const v = await lm(d, f, l, dn({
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
const cm = (e) => (t, n) => (n.addBackend(um(e)), t);
function dm() {
  return Dh().use(Os());
}
const fm = () => (e) => e;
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
    const t = Be("tolgeeContext");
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
    St(() => {
      t.value.isInitialRender = !1;
    });
    const a = q(!n.value.isLoaded());
    return wn(() => {
      n.value.run().finally(() => {
        a.value = !1;
      });
    }), Wi(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Vs = (e) => {
  const t = _s(e), n = Be("tolgeeContext"), a = x(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), r = a.value.onNsUpdate(() => {
    i.value = s(), l.value = !a.value.isLoaded(t);
  });
  r.subscribeNs(t), a.value.addActiveNs(t), Wi(() => {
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
    const { t: e } = Vs();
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
const kn = (e) => {
  const { t, isLoading: n } = Vs(e);
  return { t: x(() => (...i) => {
    const r = pa(...i);
    return t.value(r);
  }), isLoading: n };
}, vm = {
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
        const s = pa(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = pa(...o);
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
}, hm = ["disabled", "aria-label"], mm = {
  key: 0,
  class: "gs-copy-button__label"
}, gm = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, ym = 2e3, bm = /* @__PURE__ */ Pe({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = kn(), r = q("idle");
    let l, o = !1;
    const s = x(() => n.disabled || n.text === ""), u = x(() => !n.label), c = x(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = x(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[r.value]
    );
    function f(m) {
      r.value = m, clearTimeout(l), l = setTimeout(() => r.value = "idle", ym);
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
    return nt(() => {
      o = !0, clearTimeout(l);
    }), (m, g) => (H(), K("button", {
      type: "button",
      class: j([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${r.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: s.value,
      "aria-label": u.value ? pe(i)("copy") : void 0,
      onClick: v
    }, [
      A(pe(Ce), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: fe(() => [
          Xe(ce(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? ye("", !0) : (H(), K("span", mm, [
        (H(!0), K(we, null, ct(c.value, (y, h) => (H(), K("span", {
          key: h,
          class: j([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === r.value }
          ])
        }, ce(y), 3))), 128))
      ])),
      _("span", gm, ce(r.value === "idle" ? "" : c.value[r.value]), 1)
    ], 10, hm));
  }
}), Ls = /* @__PURE__ */ Ve(bm, [["__scopeId", "data-v-cca9e044"]]), pm = { class: "gs-code-block__header" }, wm = {
  key: 0,
  class: "gs-code-block__title"
}, Sm = { class: "gs-code-block__pre" }, km = /* @__PURE__ */ Pe({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = kn();
    return (a, i) => (H(), K("div", {
      class: j(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      _("div", pm, [
        t.title ? (H(), K("span", wm, ce(t.title), 1)) : ye("", !0),
        A(Ls, {
          class: "gs-code-block__copy",
          text: t.code,
          label: pe(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      _("pre", Sm, [
        _("code", null, ce(t.code), 1)
      ])
    ], 2));
  }
}), Cm = /* @__PURE__ */ Ve(km, [["__scopeId", "data-v-0e5a9a88"]]), _m = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], xm = {
  key: 0,
  class: "gs-color-picker-label"
}, Em = /* @__PURE__ */ Pe({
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
    const n = e, a = t, { t: i } = kn(), r = x(() => n.placeholder ?? i.value("select_a_color")), l = x(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), o = x(
      () => n.modelValue ? i.value("color_picker_open", { color: n.modelValue }) : i.value("color_picker_open_empty")
    ), s = x(
      () => n.label ? i.value("color_picker_for", { label: n.label }) : i.value("color_picker")
    ), u = q(!1);
    function c() {
      n.disabled || (u.value = !0);
    }
    function d(f) {
      var v;
      a("update:modelValue", ""), (v = f.currentTarget.closest(".gs-color-picker")) == null || v.focus();
    }
    return (f, v) => (H(), Ie(pe(zn), {
      modelValue: u.value,
      "onUpdate:modelValue": v[3] || (v[3] = (m) => u.value = m),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: fe(({ props: m }) => [
        _("div", ee({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, m, {
          onClick: v[1] || (v[1] = on(() => {
          }, ["stop"])),
          onKeydown: [
            fn(on(c, ["prevent"]), ["enter"]),
            fn(on(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (H(), K("label", xm, ce(e.label), 1)) : ye("", !0),
          A(pe(Nn), {
            "aria-label": e.label || r.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (g) => a("update:modelValue", g))
          }, _a({
            prepend: fe(() => [
              _("div", {
                style: te({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: fe(() => [
                A(pe(Ce), {
                  "aria-label": pe(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Zt(d, ["stop"]),
                  onKeydown: [
                    fn(on(d, ["prevent", "stop"]), ["enter"]),
                    fn(on(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, _m)
      ]),
      default: fe(() => [
        A(pe(Gf), null, {
          default: fe(() => [
            A(pe(ys), { class: "pa-0" }, {
              default: fe(() => [
                A(pe(Hv), {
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
}), Pm = /* @__PURE__ */ Ve(Em, [["__scopeId", "data-v-3fb49d05"]]), Am = {
  key: 0,
  class: "gs-amount-picker__header"
}, Im = {
  key: 0,
  class: "gs-amount-picker__label"
}, Tm = ["aria-label"], Bm = ["aria-pressed", "disabled", "onClick"], Om = ["aria-pressed", "aria-label", "disabled"], Vm = {
  key: 1,
  class: "gs-amount-picker__result"
}, Lm = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Nm = { class: "gs-amount-picker__field" }, Rm = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby"], Dm = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Mm = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Fm = /* @__PURE__ */ Pe({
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
  emits: ["update:model-value", "select"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = Xl(), { t: r } = kn(), l = (w) => n.presets.some((k) => k.value === w), o = q(n.modelValue > 0 && !l(n.modelValue)), s = x(() => n.otherLabel ?? r.value("amount_picker_other")), u = x(() => n.emptyText ?? r.value("amount_picker_empty")), c = x(() => !o.value && n.modelValue > 0 && !!i.result), d = x(() => !o.value && n.modelValue <= 0);
    function f(w) {
      return !o.value && w.value === n.modelValue;
    }
    function v(w) {
      if (n.disabled) return;
      const k = f(w);
      o.value = !1;
      const P = k ? 0 : w.value;
      a("update:model-value", P), P > 0 && a("select", { source: "preset", value: P });
    }
    const m = q(null), g = q(n.modelValue > 0 ? String(n.modelValue) : ""), y = q(null), h = (w) => {
      const k = w === "" ? 0 : Number(w);
      return Number.isNaN(k) ? 0 : k;
    }, b = x(() => n.rules), p = x(() => h(g.value));
    le(
      () => n.modelValue,
      (w) => {
        !o.value && w > 0 && !l(w) && (o.value = !0), h(g.value) !== w && (g.value = w > 0 ? String(w) : "");
      }
    );
    async function S() {
      var w;
      if (!n.disabled) {
        if (k = !1, o.value) {
          o.value = !1, g.value = "", a("update:model-value", 0);
          return;
        }
        o.value = !0, a("update:model-value", n.modelValue), await $e(), (w = m.value) == null || w.focus();
      }
    }
    function E(w) {
      if (n.disabled) return;
      const k = w.target.value;
      g.value = k, C = !0;
      const P = h(k);
      P < 0 || a("update:model-value", P);
    }
    let C = !1, I = !1;
    async function T(w) {
      var B;
      if (n.disabled || !C) return;
      const k = h(w.target.value);
      if (k <= 0) return;
      const P = await ((B = y.value) == null ? void 0 : B.validate());
      P != null && P.length || (C = !1, a("select", { source: "custom", value: k }));
    }
    function R() {
      I = document.activeElement === m.value;
    }
    function G(w) {
      if (I) {
        I = !1;
        return;
      }
      T(w);
    }
    function $(w) {
      document.activeElement === m.value && w.preventDefault();
    }
    return (w, k) => (H(), K("div", {
      class: j(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || w.$slots["label-aside"] ? (H(), K("div", Am, [
        e.label ? (H(), K("span", Im, ce(e.label), 1)) : ye("", !0),
        xe(w.$slots, "label-aside", {}, void 0, !0)
      ])) : ye("", !0),
      _("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: te({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: R
      }, [
        (H(!0), K(we, null, ct(e.presets, (P) => (H(), K("button", {
          key: P.value,
          type: "button",
          class: j([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": f(P) }
          ]),
          "aria-pressed": f(P),
          disabled: e.disabled,
          onClick: (B) => v(P)
        }, [
          _("span", null, ce(P.label), 1),
          xe(w.$slots, "option", {
            preset: P,
            selected: f(P)
          }, void 0, !0)
        ], 10, Bm))), 128)),
        _("button", {
          type: "button",
          class: j(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": s.value,
          disabled: e.disabled,
          onClick: S
        }, [
          A(pe(Ce), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          _("span", null, ce(s.value), 1)
        ], 10, Om)
      ], 44, Tm),
      c.value ? (H(), K("div", Vm, [
        xe(w.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (H(), K("div", Lm, [
        xe(w.$slots, "empty", {}, () => [
          Xe(ce(u.value), 1)
        ], !0)
      ])) : o.value ? (H(), Ie(pe(Bn), {
        key: 3,
        ref_key: "field",
        ref: y,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: b.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: fe(({ messagesId: P, isValid: B }) => [
          _("div", Nm, [
            _("input", {
              ref_key: "input",
              ref: m,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: g.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel ?? e.label,
              "aria-invalid": B.value === !1 ? !0 : void 0,
              "aria-describedby": B.value === !1 ? P.value : void 0,
              onInput: E,
              onKeydown: fn(T, ["enter"]),
              onBlur: G,
              onWheel: $
            }, null, 40, Rm),
            e.unitLabel ? (H(), K("span", Dm, ce(e.unitLabel), 1)) : ye("", !0),
            w.$slots["field-aside"] ? (H(), K("div", Mm, [
              xe(w.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : ye("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : ye("", !0)
    ], 2));
  }
}), $m = /* @__PURE__ */ Ve(Fm, [["__scopeId", "data-v-5a0d6154"]]), Hm = ["src", "alt"], Um = { class: "gs-media-card__title-row" }, Gm = {
  key: 0,
  class: "gs-media-card__title-action"
}, jm = {
  key: 1,
  class: "gs-media-card__media-extra"
}, zm = {
  key: 0,
  class: "gs-media-card__body"
}, Wm = {
  key: 0,
  class: "gs-media-card__footer"
}, qm = /* @__PURE__ */ Pe({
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
    return (t, n) => (H(), K("article", {
      class: j(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      _("div", {
        class: "gs-media-card__band",
        style: te({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (H(), K("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Hm)) : ye("", !0),
        _("div", Um, [
          (H(), Ie(Sn(e.titleTag), { class: "gs-media-card__title" }, {
            default: fe(() => [
              Xe(ce(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (H(), K("div", Gm, [
            xe(t.$slots, "title-action", {}, void 0, !0)
          ])) : ye("", !0)
        ]),
        t.$slots["media-extra"] ? (H(), K("div", jm, [
          xe(t.$slots, "media-extra", {}, void 0, !0)
        ])) : ye("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (H(), K("div", zm, [
        xe(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (H(), K("div", Wm, [
          xe(t.$slots, "footer", {}, void 0, !0)
        ])) : ye("", !0)
      ])) : ye("", !0)
    ], 2));
  }
}), Xm = /* @__PURE__ */ Ve(qm, [["__scopeId", "data-v-a78d424a"]]), Ym = ["aria-labelledby", "aria-label"], Km = { class: "gs-side-sheet__header" }, Zm = { class: "gs-side-sheet__heading" }, Qm = ["id"], Jm = ["aria-label"], eg = { class: "gs-side-sheet__body" }, tg = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let Ii = !1;
try {
  Ii = process.env.NODE_ENV !== "production";
} catch {
  Ii = !1;
}
let Al = 0, xn;
const cn = wu([]);
let Il = !1;
function ng() {
  if (Al++ === 0) {
    const t = document.documentElement, { style: n } = t, a = {
      position: n.position,
      top: n.top,
      left: n.left,
      width: n.width,
      overflowY: n.overflowY
    }, i = t.classList.contains("v-overlay-scroll-blocked"), r = (u) => -parseFloat(n.getPropertyValue(u)) || 0, l = i ? r("--v-body-scroll-x") : window.scrollX, o = i ? r("--v-body-scroll-y") : window.scrollY, s = window.innerWidth > t.clientWidth;
    n.position = "fixed", n.top = `${-o}px`, n.left = `${-l}px`, n.width = "100%", s && (n.overflowY = "scroll"), xn = () => {
      if (Object.assign(n, a), t.classList.contains("v-overlay-scroll-blocked")) {
        n.setProperty("--v-body-scroll-x", `${-l}px`), n.setProperty("--v-body-scroll-y", `${-o}px`);
        return;
      }
      const { scrollBehavior: u } = n;
      n.scrollBehavior = "auto", window.scrollTo(l, o), n.scrollBehavior = u;
    };
  }
  let e = !0;
  return () => {
    e && (e = !1, --Al === 0 && (xn == null || xn(), xn = void 0));
  };
}
const ag = /* @__PURE__ */ Pe({
  name: "GsSideSheet",
  inheritAttrs: !1,
  __name: "GsSideSheet",
  props: {
    modelValue: { type: Boolean },
    width: { default: 760 },
    title: { default: void 0 },
    ariaLabel: { default: void 0 },
    closeLabel: { default: void 0 }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable="true"], [tabindex]', r = 1100, l = ".v-dialog.v-overlay--active, .v-menu.v-overlay--active", o = '[aria-haspopup][aria-expanded="true"]', { t: s } = kn(), u = Rt(), c = q(null), d = x(
      () => typeof n.width == "number" ? `${n.width}px` : n.width
    ), f = {};
    let v = null, m = /* @__PURE__ */ new Set();
    const g = q(0);
    le(
      () => cn.indexOf(f),
      (k) => {
        k >= 0 && (g.value = k);
      },
      { flush: "sync" }
    );
    let y, h = !1;
    function b() {
      var N;
      const k = document.activeElement;
      if (!(k instanceof HTMLElement)) return null;
      const P = (N = k.closest(".v-overlay")) == null ? void 0 : N.id;
      return (P ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (Y) => Y.getAttribute("aria-controls") === P
      ) : void 0) ?? k;
    }
    const p = () => Array.from(document.querySelectorAll(l)).some(
      (k) => {
        var P;
        return !m.has(k) && !((P = c.value) != null && P.contains(k));
      }
    );
    function S() {
      a("update:modelValue", !1), a("close");
    }
    function E() {
      var N;
      y == null || y(), y = void 0;
      const k = cn.indexOf(f);
      k >= 0 && cn.splice(k, 1), document.removeEventListener("focusin", I), document.removeEventListener("keydown", T);
      const P = document.activeElement, B = !P || P === document.body || !!((N = c.value) != null && N.contains(P));
      v != null && v.isConnected && B && v.focus(), v = null;
    }
    const C = () => cn[cn.length - 1] === f;
    function I(k) {
      const { target: P } = k;
      !C() || !c.value || !(P instanceof Element) || c.value.contains(P) || P.closest(".v-overlay--active") || c.value.focus();
    }
    function T(k) {
      !C() || document.activeElement !== document.body || ($(k), w(k));
    }
    le(
      () => n.modelValue,
      async (k) => {
        var P;
        k ? (Ii && !Il && document.querySelector(".v-overlay--active.v-dialog, .v-overlay--active .v-dialog") && (Il = !0, console.warn("GsSideSheet opened from a Vuetify dialog: it renders under the dialog.")), v = b(), m = new Set(document.querySelectorAll(l)), y = ng(), cn.push(f), document.addEventListener("focusin", I), document.addEventListener("keydown", T), await $e(), (P = c.value) == null || P.focus()) : E();
      },
      { immediate: !0 }
    ), nt(E);
    function R(k, P) {
      if (!(k instanceof HTMLInputElement) || k.type !== "radio" || k.checked || !k.name)
        return !1;
      const B = Array.from(P.querySelectorAll('input[type="radio"]')).filter(
        (N) => N.name === k.name && !N.disabled
      );
      return B.some((N) => N.checked) || B[0] !== k;
    }
    function G(k, P) {
      return k.tabIndex >= 0 && !k.matches(":disabled") && !R(k, P) && !k.closest("[inert]") && // A control hidden with `visibility` keeps its box but cannot take focus.
      !["hidden", "collapse"].includes(getComputedStyle(k).visibility) && k.getClientRects().length > 0;
    }
    function $(k) {
      var P;
      k.key === "Escape" && !p() && (h = k.target instanceof Element && !!k.target.closest(o) || !!((P = c.value) != null && P.querySelector(o)));
    }
    function w(k) {
      if (p()) return;
      if (k.key === "Escape") {
        const F = k.isComposing || k.keyCode === 229;
        !k.defaultPrevented && !F && !h && S();
        return;
      }
      if (k.key !== "Tab" || !c.value) return;
      const P = c.value, B = Array.from(P.querySelectorAll(i)).filter(
        (F) => G(F, P)
      ), N = B[0], Y = B[B.length - 1], Q = document.activeElement;
      if (!N || !Y) {
        k.preventDefault(), P.focus();
        return;
      }
      const ve = !Q || !P.contains(Q), O = (F) => Q === F || Q instanceof HTMLInputElement && F instanceof HTMLInputElement && Q.type === "radio" && F.type === "radio" && Q.name === F.name, V = !!Q && (O(Y) || !!(Y.compareDocumentPosition(Q) & Node.DOCUMENT_POSITION_FOLLOWING)), L = !!Q && (O(N) || !!(N.compareDocumentPosition(Q) & Node.DOCUMENT_POSITION_PRECEDING));
      k.shiftKey && (ve || L) ? (k.preventDefault(), Y.focus()) : !k.shiftKey && (ve || V) && (k.preventDefault(), N.focus());
    }
    return (k, P) => (H(), Ie(zl, { to: "body" }, [
      A(Lt, { name: "gs-side-sheet-scrim" }, {
        default: fe(() => [
          e.modelValue ? (H(), K("div", {
            key: 0,
            class: "gs-side-sheet__scrim",
            style: te({ zIndex: r + g.value * 2 }),
            "aria-hidden": "true",
            onClick: S
          }, null, 4)) : ye("", !0)
        ]),
        _: 1
      }),
      A(Lt, { name: "gs-side-sheet" }, {
        default: fe(() => [
          e.modelValue ? (H(), K("aside", ee({
            key: 0,
            ref_key: "panel",
            ref: c
          }, k.$attrs, {
            class: "gs-side-sheet",
            style: { "--gs-side-sheet-width": d.value, zIndex: r + g.value * 2 + 1 },
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": e.title && !e.ariaLabel && !k.$slots.header ? pe(u) : void 0,
            "aria-label": e.ariaLabel ?? (k.$slots.header ? e.title : void 0),
            tabindex: "-1",
            onKeydownCapture: $,
            onKeydown: w
          }), [
            _("div", Km, [
              _("div", Zm, [
                xe(k.$slots, "header", { close: S }, () => [
                  e.title ? (H(), K("h2", {
                    key: 0,
                    id: pe(u),
                    class: "gs-side-sheet__title"
                  }, ce(e.title), 9, Qm)) : ye("", !0)
                ], !0)
              ]),
              _("button", {
                type: "button",
                class: "gs-side-sheet__close",
                "aria-label": e.closeLabel || pe(s)("close"),
                onClick: S
              }, [
                A(pe(Ce), { "aria-hidden": "true" }, {
                  default: fe(() => [...P[0] || (P[0] = [
                    Xe("mdi-close", -1)
                  ])]),
                  _: 1
                })
              ], 8, Jm)
            ]),
            _("div", eg, [
              xe(k.$slots, "default", {}, void 0, !0)
            ]),
            k.$slots.footer ? (H(), K("div", tg, [
              xe(k.$slots, "footer", {}, void 0, !0)
            ])) : ye("", !0)
          ], 16, Ym)) : ye("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), ig = /* @__PURE__ */ Ve(ag, [["__scopeId", "data-v-1763d03b"]]), rg = { class: "gs-empty-state" }, lg = {
  key: 0,
  class: "gs-empty-state__illustration"
}, og = {
  key: 1,
  class: "gs-empty-state__text"
}, sg = {
  key: 2,
  class: "gs-empty-state__actions"
}, ug = /* @__PURE__ */ Pe({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => (H(), K("div", rg, [
      t.$slots.illustration ? (H(), K("div", lg, [
        xe(t.$slots, "illustration", {}, void 0, !0)
      ])) : ye("", !0),
      (H(), Ie(Sn(e.titleTag), { class: "gs-empty-state__title" }, {
        default: fe(() => [
          Xe(ce(e.title), 1)
        ]),
        _: 1
      })),
      e.text ? (H(), K("p", og, ce(e.text), 1)) : ye("", !0),
      t.$slots.actions ? (H(), K("div", sg, [
        xe(t.$slots, "actions", {}, void 0, !0)
      ])) : ye("", !0)
    ]));
  }
}), cg = /* @__PURE__ */ Ve(ug, [["__scopeId", "data-v-adf945df"]]), dg = { class: "gs-calendar__header" }, fg = { class: "gs-calendar__body" }, vg = 10, hg = 5, mg = /* @__PURE__ */ Pe({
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
    function i(w, k) {
      if (!w) return;
      const P = typeof w == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(w) : null, B = P ? new Date(+P[1], +P[2] - 1, +P[3]) : new Date(w);
      if (!Number.isNaN(B.getTime()))
        return k === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const r = x(() => i(n.min, "start")), l = x(() => i(n.max, "end")), o = x(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = x(() => {
      const [w] = o.value, k = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const P = [];
      for (const B = new Date(w); B <= k; B.setDate(B.getDate() + 1))
        P.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return P;
    });
    function u() {
      const w = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && w < r.value ? r.value : l.value && w > l.value ? l.value : w;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = x(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), g = x(() => r.value ?? new Date(m - vg, 0, 1)), y = x(() => l.value ?? new Date(m + hg, 11, 31)), h = x(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), b = x(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function p(w, k) {
      if (!n.allowedDates) return !0;
      for (const P = new Date(w); P <= k; P.setDate(P.getDate() + 1))
        if (n.allowedDates(new Date(P))) return !0;
      return !1;
    }
    const S = (w) => p(new Date(d.value, w, 1), new Date(d.value, w + 1, 0)), E = (w) => p(new Date(w, 0, 1), new Date(w, 11, 31));
    function C(w) {
      f.value = f.value === w ? "days" : w;
    }
    function I(w) {
      const k = new Date(d.value, c.value + w, 1);
      c.value = k.getMonth(), d.value = k.getFullYear();
    }
    function T(w) {
      c.value = w, f.value = "days";
    }
    function R(w) {
      d.value = w, f.value = "days";
    }
    function G(w) {
      w.stopPropagation();
    }
    function $(w) {
      const k = [].concat(w).map((B) => new Date(B));
      if (!n.range) {
        k[0] && a("update:modelValue", k[0]);
        return;
      }
      const [P] = o.value;
      if (!k.length && o.value.length === 1 && P) {
        const B = new Date(P.getFullYear(), P.getMonth(), P.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [P, B]);
      } else a("update:modelValue", k);
    }
    return (w, k) => (H(), Ie(ki, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: fn(G, ["enter"])
    }, {
      default: fe(() => [
        _("div", dg, [
          A(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: k[0] || (k[0] = (P) => C("months"))
          }, {
            default: fe(() => [
              Xe(ce(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          A(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: k[1] || (k[1] = (P) => C("years"))
          }, {
            default: fe(() => [
              Xe(ce(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          A(Uv),
          _("div", {
            class: j(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            A(mt, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !h.value,
              onClick: k[2] || (k[2] = (P) => I(-1))
            }, null, 8, ["disabled"]),
            A(mt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: k[3] || (k[3] = (P) => I(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        _("div", fg, [
          f.value === "months" ? (H(), Ie(Xv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": S,
            color: "green",
            "onUpdate:modelValue": T
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (H(), Ie(Kv, {
            key: 1,
            "model-value": d.value,
            min: g.value,
            max: y.value,
            "allowed-years": E,
            color: "green",
            "onUpdate:modelValue": R
          }, null, 8, ["model-value", "min", "max"])) : (H(), Ie(Wv, {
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
            "onUpdate:modelValue": $,
            "onUpdate:month": k[4] || (k[4] = (P) => c.value = P),
            "onUpdate:year": k[5] || (k[5] = (P) => d.value = P)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Ns = /* @__PURE__ */ Ve(mg, [["__scopeId", "data-v-8259688d"]]), gg = ["aria-busy"], yg = { class: "gs-filter__title" }, bg = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], pg = { class: "gs-filter__title" }, Tl = 48, wg = /* @__PURE__ */ Pe({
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
    function i(p, S) {
      if (p.date) return c(p, S.currentTarget);
      p.value !== n.modelValue && a("update:modelValue", p.value);
    }
    const r = q(null), l = q(), o = q(null), s = x(() => n.categories.some((p) => p.date)), u = x({
      get: () => !!r.value,
      set: (p) => {
        p || (r.value = null);
      }
    });
    function c(p, S) {
      l.value = S, o.value = p.value === n.modelValue ? n.date : null, r.value = p;
    }
    le(r, (p, S) => {
      var E, C;
      p || !S || (E = document.activeElement) != null && E.closest(".gs-filter__calendar") && ((C = l.value) == null || C.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const S = r.value;
      !S || !p || (o.value = p, !(S.date === "range" && (!Array.isArray(p) || p.length < 2)) && (a("update:date", p), S.value !== n.modelValue && a("update:modelValue", S.value), r.value = null));
    }
    const f = x(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = q(null), m = q(!1), g = q(!1);
    function y() {
      const p = v.value;
      p && (m.value = p.scrollLeft > 1, g.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function h(p) {
      var T, R;
      const S = v.value, E = S == null ? void 0 : S.querySelector(".gs-filter__option--active");
      if (!S || !E) return;
      const C = E.offsetLeft, I = C + E.offsetWidth;
      C < S.scrollLeft ? (T = S.scrollTo) == null || T.call(S, { left: C - Tl, behavior: p }) : I > S.scrollLeft + S.clientWidth && ((R = S.scrollTo) == null || R.call(S, { left: I + Tl - S.clientWidth, behavior: p }));
    }
    let b;
    return St(() => {
      h("auto"), y(), typeof ResizeObserver < "u" && v.value && (b = new ResizeObserver(y), b.observe(v.value));
    }), nt(() => b == null ? void 0 : b.disconnect()), le(
      () => n.modelValue,
      () => h("smooth"),
      { flush: "post" }
    ), le(() => n.categories, y, { flush: "post" }), le(
      () => n.loading,
      () => {
        h("auto"), y();
      },
      { flush: "post" }
    ), (p, S) => (H(), K("div", {
      ref_key: "root",
      ref: v,
      class: j([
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
      e.loading ? (H(!0), K(we, { key: 0 }, ct(f.value, (E) => (H(), K("span", {
        key: E.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        xe(p.$slots, "icon", {
          category: E,
          active: !1
        }, void 0, !0),
        _("span", yg, ce(E.title), 1)
      ]))), 128)) : (H(!0), K(we, { key: 1 }, ct(e.categories, (E) => {
        var C;
        return H(), K("button", {
          key: E.value,
          type: "button",
          class: j([
            "gs-filter__option",
            { "gs-filter__option--active": E.value === e.modelValue }
          ]),
          style: te(
            E.activeColor ? { "--gs-filter-active-bg": E.activeColor } : void 0
          ),
          disabled: E.disabled,
          "aria-pressed": E.value === e.modelValue,
          "aria-haspopup": E.date ? "dialog" : void 0,
          "aria-expanded": E.date ? ((C = r.value) == null ? void 0 : C.value) === E.value : void 0,
          onClick: (I) => i(E, I)
        }, [
          xe(p.$slots, "icon", {
            category: E,
            active: E.value === e.modelValue
          }, () => [
            E.date ? (H(), Ie(Ce, {
              key: 0,
              icon: E.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : ye("", !0)
          ], !0),
          _("span", pg, ce(E.title), 1)
        ], 14, bg);
      }), 128)),
      s.value ? (H(), Ie(zn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": S[0] || (S[0] = (E) => u.value = E),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: fe(() => {
          var E;
          return [
            A(Ns, {
              "model-value": o.value,
              range: ((E = r.value) == null ? void 0 : E.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : ye("", !0)
    ], 42, gg));
  }
}), Sg = /* @__PURE__ */ Ve(wg, [["__scopeId", "data-v-44304118"]]), kg = Pe({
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
}), Cg = { class: "gs-tabs" }, _g = ["disabled", "onClick"];
function xg(e, t, n, a, i, r) {
  return H(), K("div", Cg, [
    (H(!0), K(we, null, ct(e.tabs, (l, o) => (H(), K("button", {
      key: o,
      class: j(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ce(l.label), 11, _g))), 128))
  ]);
}
const Eg = /* @__PURE__ */ Ve(kg, [["render", xg], ["__scopeId", "data-v-b020e60d"]]), Pg = ["src"], Ag = /* @__PURE__ */ Pe({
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
    const t = e, n = x(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "soft-red":
          return "#b3261e";
        default:
          return "var(--ui-black)";
      }
    }), a = x(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
        case "soft-green":
          return "var(--ui-black)";
        case "soft-red":
          return "#b3261e";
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
        case "soft-green":
          return "var(--ui-green-soft)";
        case "soft-red":
          return "var(--ui-red-soft)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (r, l) => (H(), K("div", {
      style: te({
        backgroundColor: `${i.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: j(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (H(), Ie(Ce, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (H(), K("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Pg)) : ye("", !0),
      _("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ce(e.label), 5)
    ], 6));
  }
}), Ig = /* @__PURE__ */ Ve(Ag, [["__scopeId", "data-v-7c530ce9"]]), Tg = /* @__PURE__ */ Pe({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (H(), Ie(Lf, ee({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), _a({ _: 2 }, [
      ct(t.$slots, (a, i) => ({
        name: i,
        fn: fe((r) => [
          xe(t.$slots, i, Wl(ql(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Bg = /* @__PURE__ */ Ve(Tg, [["__scopeId", "data-v-8b972813"]]), Og = /* @__PURE__ */ Pe({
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
    return (a, i) => (H(), K("hr", {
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
}), Vg = /* @__PURE__ */ Ve(Og, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var mn = 9e15, Yt = 1e9, Ti = "0123456789abcdef", wa = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", Sa = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Bi = {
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
  minE: -mn,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: mn,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Rs, Vt, se = !0, Ra = "[DecimalError] ", jt = Ra + "Invalid argument: ", Ds = Ra + "Precision limit exceeded", Ms = Ra + "crypto unavailable", Fs = "[object Decimal]", ze = Math.floor, Re = Math.pow, Lg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Ng = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Rg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, $s = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, re = 7, Dg = 9007199254740991, Mg = wa.length - 1, Oi = Sa.length - 1, M = { toStringTag: Fs };
M.absoluteValue = M.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), J(e);
};
M.ceil = function() {
  return J(new this.constructor(this), this.e + 1, 2);
};
M.clampedTo = M.clamp = function(e, t) {
  var n, a = this, i = a.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(jt + t);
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
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + re, a.rounding = 1, n = Fg(a, zs(a, n)), a.precision = e, a.rounding = t, J(Vt == 2 || Vt == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
M.cubeRoot = M.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, r = c.s * Re(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Ge(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Re(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = Ee(u.plus(c).times(o), u.plus(s), l + 2, 1), Ge(o.d).slice(0, l) === (n = Ge(a.d)).slice(0, l))
      if (n = n.slice(l - 3, l + 1), n == "9999" || !i && n == "4999") {
        if (!i && (J(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        l += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (J(a, e + 1, 1), t = !a.times(a).times(a).eq(c));
        break;
      }
  return se = !0, J(a, e, d.rounding, t);
};
M.decimalPlaces = M.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ze(this.e / re)) * re, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
M.dividedBy = M.div = function(e) {
  return Ee(this, new this.constructor(e));
};
M.dividedToIntegerBy = M.divToInt = function(e) {
  var t = this, n = t.constructor;
  return J(Ee(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
M.equals = M.eq = function(e) {
  return this.cmp(e) === 0;
};
M.floor = function() {
  return J(new this.constructor(this), this.e + 1, 3);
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
  n = l.precision, a = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, i = r.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ma(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = yn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return J(r, l.precision = n, l.rounding = a, !0);
};
M.hyperbolicSine = M.sinh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  if (!i.isFinite() || i.isZero()) return new r(i);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(i.e, i.sd()) + 4, r.rounding = 1, a = i.d.length, a < 3)
    i = yn(r, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ma(5, e)), i = yn(r, 2, i, i, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = i.times(i), i = i.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, J(i, t, n, !0);
};
M.hyperbolicTangent = M.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, Ee(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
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
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? J(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = Ee(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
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
    if (u.abs().eq(1) && d + 4 <= Oi)
      return l = gt(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Oi)
      return l = gt(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / re + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (se = !1, t = Math.ceil(o / re), a = 1, s = u.times(u), l = new c(u), i = u; e !== -1; )
    if (i = i.times(s), r = l.minus(i.div(a += 2)), i = i.times(s), l = r.plus(i.div(a += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), se = !0, J(l, c.precision = d, c.rounding = f, !0);
};
M.isFinite = function() {
  return !!this.d;
};
M.isInteger = M.isInt = function() {
  return !!this.d && ze(this.e / re) > this.d.length - 2;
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
  if (se = !1, o = d + v, l = Ut(u, o), a = t ? ka(c, o + 10) : Ut(e, o), s = Ee(l, a, o, 1), Rn(s.d, i = d, f))
    do
      if (o += 10, l = Ut(u, o), a = t ? ka(c, o + 10) : Ut(e, o), s = Ee(l, a, o, 1), !r) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = J(s, d + 1, 0));
        break;
      }
    while (Rn(s.d, i += 10, f));
  return se = !0, J(s, d, f);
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
    return se ? J(e, o, s) : e;
  }
  if (n = ze(e.e / re), c = ze(v.e / re), u = u.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = u, r = -r, l = f.length) : (t = f, n = c, l = u.length), a = Math.max(Math.ceil(o / re), l) + 2, r > a && (r = a, t.length = 1), t.reverse(), a = r; a--; ) t.push(0);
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
  return u[0] ? (e.d = u, e.e = Da(u, n), se ? J(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
M.modulo = M.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? J(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = Ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Ee(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
M.naturalExponential = M.exp = function() {
  return Vi(this);
};
M.naturalLogarithm = M.ln = function() {
  return Ut(this);
};
M.negated = M.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, J(e);
};
M.plus = M.add = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), se ? J(e, o, s) : e;
  if (r = ze(d.e / re), a = ze(e.e / re), u = u.slice(), i = r - a, i) {
    for (i < 0 ? (n = u, i = -i, l = c.length) : (n = c, a = r, l = u.length), r = Math.ceil(o / re), l = r > l ? r + 1 : l + 1, i > l && (i = l, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, i = c.length, l - i < 0 && (i = l, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / ft | 0, u[i] %= ft;
  for (t && (u.unshift(t), ++a), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Da(u, a), se ? J(e, o, s) : e;
};
M.precision = M.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(jt + e);
  return n.d ? (t = Hs(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
M.round = function() {
  var e = this, t = e.constructor;
  return J(new t(e), e.e + 1, t.rounding);
};
M.sine = M.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + re, a.rounding = 1, n = Hg(a, zs(a, n)), a.precision = e, a.rounding = t, J(Vt > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.squareRoot = M.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (se = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(Ee(l, r, n + 2, 1)).times(0.5), Ge(r.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (J(r, s + 1, 0), r.times(r).eq(l))) {
          a = r;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (J(a, s + 1, 1), e = !a.times(a).eq(l));
        break;
      }
  return se = !0, J(a, s, c.rounding, e);
};
M.tangent = M.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = Ee(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, J(Vt == 2 || Vt == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
M.times = M.mul = function(e) {
  var t, n, a, i, r, l, o, s, u, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = ze(c.e / re) + ze(e.e / re), s = f.length, u = v.length, s < u && (r = f, f = v, v = r, l = s, s = u, u = l), r = [], l = s + u, a = l; a--; ) r.push(0);
  for (a = u; --a >= 0; ) {
    for (t = 0, i = s + a; i > a; )
      o = r[i] + v[a] * f[i - a - 1] + t, r[i--] = o % ft | 0, t = o / ft | 0;
    r[i] = (r[i] + t) % ft | 0;
  }
  for (; !r[--l]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = Da(r, n), se ? J(e, d.precision, d.rounding) : e;
};
M.toBinary = function(e, t) {
  return br(this, 2, e, t);
};
M.toDecimalPlaces = M.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Ke(e, 0, Yt), t === void 0 ? t = a.rounding : Ke(t, 0, 8), J(n, e + n.e + 1, t));
};
M.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Ke(e, 0, Yt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = J(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = wt(i) : (Ke(e, 0, Yt), t === void 0 ? t = r.rounding : Ke(t, 0, 8), a = J(new r(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
M.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), a = s = new g(0), t = new g(a), r = t.e = Hs(m) - v.e - 1, l = r % re, t.d[0] = Re(10, l < 0 ? re + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error(jt + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (se = !1, o = new g(Ge(m)), c = g.precision, g.precision = r = m.length * re * 2; d = Ee(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = Ee(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = Ee(u, a, r, 1).minus(v).abs().cmp(Ee(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], g.precision = c, se = !0, f;
};
M.toHexadecimal = M.toHex = function(e, t) {
  return br(this, 16, e, t);
};
M.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Ke(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (se = !1, n = Ee(n, e, 0, t, 1).times(e), se = !0, J(n)) : (e.s = n.s, n = e), n;
};
M.toNumber = function() {
  return +this;
};
M.toOctal = function(e, t) {
  return br(this, 8, e, t);
};
M.toPower = M.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Re(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return J(o, a, r);
  if (t = ze(e.e / re), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Dg)
    return i = Us(s, o, n, a), e.s < 0 ? new s(1).div(i) : J(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Re(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Vi(e.times(Ut(o, a + n)), a), i.d && (i = J(i, a + 5, 1), Rn(i.d, a, r) && (t = a + 10, i = J(Vi(e.times(Ut(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = J(i, a + 1, 0)))), i.s = l, se = !0, s.rounding = r, J(i, a, r));
};
M.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Ke(e, 1, Yt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = J(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
M.toSignificantDigits = M.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Ke(e, 1, Yt), t === void 0 ? t = a.rounding : Ke(t, 0, 8)), J(new a(n), e, t);
};
M.toString = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
M.truncated = M.trunc = function() {
  return J(new this.constructor(this), this.e + 1, 1);
};
M.valueOf = M.toJSON = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Ge(e) {
  var t, n, a, i = e.length - 1, r = "", l = e[0];
  if (i > 0) {
    for (r += l, t = 1; t < i; t++)
      a = e[t] + "", n = re - a.length, n && (r += Ht(n)), r += a;
    l = e[t], a = l + "", n = re - a.length, n && (r += Ht(n));
  } else if (l === 0)
    return "0";
  for (; l % 10 === 0; ) l /= 10;
  return r + l;
}
function Ke(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(jt + e);
}
function Rn(e, t, n, a) {
  var i, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += re, i = 0) : (i = Math.ceil((t + 1) / re), t %= re), r = Re(10, re - t), o = e[i] % r | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 100 | 0) == Re(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[i + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : l = ((a || n < 4) && o + 1 == r || !a && n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 1e3 | 0) == Re(10, t - 3) - 1, l;
}
function ia(e, t, n) {
  for (var a, i = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = i.length; r--; ) i[r] *= t;
    for (i[0] += Ti.indexOf(e.charAt(l++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Fg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ma(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = yn(e, 1, t.times(i), new e(1));
  for (var r = n; r--; ) {
    var l = t.times(t);
    t = l.times(l).minus(l).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var Ee = /* @__PURE__ */ function() {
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
    var u, c, d, f, v, m, g, y, h, b, p, S, E, C, I, T, R, G, $, w, k = a.constructor, P = a.s == i.s ? 1 : -1, B = a.d, N = i.d;
    if (!B || !B[0] || !N || !N[0])
      return new k(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (B ? N && B[0] == N[0] : !N) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !N ? P * 0 : P / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = re, c = ze(a.e / v) - ze(i.e / v)), $ = N.length, R = B.length, h = new k(P), b = h.d = [], d = 0; N[d] == (B[d] || 0); d++) ;
    if (N[d] > (B[d] || 0) && c--, r == null ? (C = r = k.precision, l = k.rounding) : o ? C = r + (a.e - i.e) + 1 : C = r, C < 0)
      b.push(1), m = !0;
    else {
      if (C = C / v + 2 | 0, d = 0, $ == 1) {
        for (f = 0, N = N[0], C++; (d < R || f) && C--; d++)
          I = f * s + (B[d] || 0), b[d] = I / N | 0, f = I % N | 0;
        m = f || d < R;
      } else {
        for (f = s / (N[0] + 1) | 0, f > 1 && (N = e(N, f, s), B = e(B, f, s), $ = N.length, R = B.length), T = $, p = B.slice(0, $), S = p.length; S < $; ) p[S++] = 0;
        w = N.slice(), w.unshift(0), G = N[0], N[1] >= s / 2 && ++G;
        do
          f = 0, u = t(N, p, $, S), u < 0 ? (E = p[0], $ != S && (E = E * s + (p[1] || 0)), f = E / G | 0, f > 1 ? (f >= s && (f = s - 1), g = e(N, f, s), y = g.length, S = p.length, u = t(g, p, y, S), u == 1 && (f--, n(g, $ < y ? w : N, y, s))) : (f == 0 && (u = f = 1), g = N.slice()), y = g.length, y < S && g.unshift(0), n(p, g, S, s), u == -1 && (S = p.length, u = t(N, p, $, S), u < 1 && (f++, n(p, $ < S ? w : N, S, s))), S = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[S++] = B[T] || 0 : (p = [B[T]], S = 1);
        while ((T++ < R || p[0] !== void 0) && C--);
        m = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Rs = m;
    else {
      for (d = 1, f = b[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, J(h, o ? r + h.e + 1 : r, l, m);
    }
    return h;
  };
}();
function J(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (r = t - i, r < 0)
      r += re, l = t, c = d[f = 0], s = c / Re(10, i - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / re), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, r %= re, l = r - re + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      r %= re, l = r - re + i, s = l < 0 ? 0 : c / Re(10, i - l - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % Re(10, i - l - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / Re(10, i - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Re(10, (re - t % re) % re), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Re(10, re - r), d[f] = l > 0 ? (c / Re(10, i - l) % Re(10, l) | 0) * o : 0), u)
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
  if (!e.isFinite()) return js(e);
  var a, i = e.e, r = Ge(e.d), l = r.length;
  return t ? (n && (a = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Ht(a) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (r = "0." + Ht(-i - 1) + r, n && (a = n - l) > 0 && (r += Ht(a))) : i >= l ? (r += Ht(i + 1 - l), n && (a = n - i - 1) > 0 && (r = r + "." + Ht(a))) : ((a = i + 1) < l && (r = r.slice(0, a) + "." + r.slice(a)), n && (a = n - l) > 0 && (i + 1 === l && (r += "."), r += Ht(a))), r;
}
function Da(e, t) {
  var n = e[0];
  for (t *= re; n >= 10; n /= 10) t++;
  return t;
}
function ka(e, t, n) {
  if (t > Mg)
    throw se = !0, n && (e.precision = n), Error(Ds);
  return J(new e(wa), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Oi) throw Error(Ds);
  return J(new e(Sa), t, n, !0);
}
function Hs(e) {
  var t = e.length - 1, n = t * re + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Ht(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Us(e, t, n, a) {
  var i, r = new e(1), l = Math.ceil(a / re + 4);
  for (se = !1; ; ) {
    if (n % 2 && (r = r.times(t), Ol(r.d, l) && (i = !0)), n = ze(n / 2), n === 0) {
      n = r.d.length - 1, i && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Ol(t.d, l);
  }
  return se = !0, r;
}
function Bl(e) {
  return e.d[e.d.length - 1] & 1;
}
function Gs(e, t, n) {
  for (var a, i, r = new e(t[0]), l = 0; ++l < t.length; ) {
    if (i = new e(t[l]), !i.s) {
      r = i;
      break;
    }
    a = r.cmp(i), (a === n || a === 0 && r.s === n) && (r = i);
  }
  return r;
}
function Vi(e, t) {
  var n, a, i, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (se = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(Re(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = J(r.times(e), s, 1), n = n.times(++c), o = l.plus(Ee(r, n, s, 1)), Ge(o.d).slice(0, s) === Ge(l.d).slice(0, s)) {
      for (i = d; i--; ) l = J(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && Rn(l.d, s - a, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return J(l, f.precision = m, v, se = !0);
      else
        return f.precision = m, l;
    }
    l = o;
  }
}
function Ut(e, t) {
  var n, a, i, r, l, o, s, u, c, d, f, v = 1, m = 10, g = e, y = g.d, h = g.constructor, b = h.rounding, p = h.precision;
  if (g.s < 0 || !y || !y[0] || !g.e && y[0] == 1 && y.length == 1)
    return new h(y && !y[0] ? -1 / 0 : g.s != 1 ? NaN : y ? 0 : g);
  if (t == null ? (se = !1, c = p) : c = t, h.precision = c += m, n = Ge(y), a = n.charAt(0), Math.abs(r = g.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = Ge(g.d), a = n.charAt(0), v++;
    r = g.e, a > 1 ? (g = new h("0." + n), r++) : g = new h(a + "." + n.slice(1));
  } else
    return u = ka(h, c + 2, p).times(r + ""), g = Ut(new h(a + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? J(g, p, b, se = !0) : g;
  for (d = g, s = l = g = Ee(g.minus(1), g.plus(1), c, 1), f = J(g.times(g), c, 1), i = 3; ; ) {
    if (l = J(l.times(f), c, 1), u = s.plus(Ee(l, new h(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(ka(h, c + 2, p).times(r + ""))), s = Ee(s, new h(v), c, 1), t == null)
        if (Rn(s.d, c - m, b, o))
          h.precision = c += m, u = l = g = Ee(d.minus(1), d.plus(1), c, 1), f = J(g.times(g), c, 1), i = o = 1;
        else
          return J(s, h.precision = p, b, se = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function js(e) {
  return String(e.s * e.s / 0);
}
function ra(e, t) {
  var n, a, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (a = t.search(/e/i)) > 0 ? (n < 0 && (n = a), n += +t.slice(a + 1), t = t.substring(0, a)) : n < 0 && (n = t.length), a = 0; t.charCodeAt(a) === 48; a++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(a, i), t) {
    if (i -= a, e.e = n = n - a - 1, e.d = [], a = (n + 1) % re, n < 0 && (a += re), a < i) {
      for (a && e.d.push(+t.slice(0, a)), i -= re; a < i; ) e.d.push(+t.slice(a, a += re));
      t = t.slice(a), a = re - t.length;
    } else
      a -= i;
    for (; a--; ) t += "0";
    e.d.push(+t), se && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function $g(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), $s.test(t)) return ra(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Ng.test(t))
    n = 16, t = t.toLowerCase();
  else if (Lg.test(t))
    n = 2;
  else if (Rg.test(t))
    n = 8;
  else
    throw Error(jt + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Us(a, new a(n), r, r * 2)), u = ia(t, n, ft), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Da(u, c), e.d = u, se = !1, l && (e = Ee(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Re(2, s) : Wn.pow(2, s))), se = !0, e);
}
function Hg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : yn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ma(5, n)), t = yn(e, 2, t, t);
  for (var i, r = new e(5), l = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(r.plus(i.times(l.times(i).minus(o))));
  return t;
}
function yn(e, t, n, a, i) {
  var r, l, o, s, u = e.precision, c = Math.ceil(u / re);
  for (se = !1, s = n.times(n), o = new e(a); ; ) {
    if (l = Ee(o.times(s), new e(t++ * t++), u, 1), o = i ? a.plus(l) : a.minus(l), a = Ee(l.times(s), new e(t++ * t++), u, 1), l = o.plus(a), l.d[c] !== void 0) {
      for (r = c; l.d[r] === o.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = o, o = a, a = l, l = r;
  }
  return se = !0, l.d.length = c + 1, l;
}
function Ma(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function zs(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), r = i.times(0.5);
  if (t = t.abs(), t.lte(r))
    return Vt = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Vt = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(r))
      return Vt = Bl(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Vt = Bl(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function br(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Ke(n, 1, Yt), a === void 0 ? a = v.rounding : Ke(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = js(e);
  else {
    for (c = wt(e), l = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = ia(wt(f), 10, i), f.e = f.d.length), d = ia(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = Ee(e, f, n, a, 0, i), d = e.d, r = e.e, u = Rs), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += Ti.charAt(d[l]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = ia(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (l = 1, c = "1."; l < s; l++) c += Ti.charAt(d[l]);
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
function Ol(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Ug(e) {
  return new this(e).abs();
}
function Gg(e) {
  return new this(e).acos();
}
function jg(e) {
  return new this(e).acosh();
}
function zg(e, t) {
  return new this(e).plus(t);
}
function Wg(e) {
  return new this(e).asin();
}
function qg(e) {
  return new this(e).asinh();
}
function Xg(e) {
  return new this(e).atan();
}
function Yg(e) {
  return new this(e).atanh();
}
function Kg(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, r = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(Ee(e, t, r, 1)), t = gt(this, r, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Ee(e, t, r, 1)), n;
}
function Zg(e) {
  return new this(e).cbrt();
}
function Qg(e) {
  return J(e = new this(e), e.e + 1, 2);
}
function Jg(e, t, n) {
  return new this(e).clamp(t, n);
}
function e0(e) {
  if (!e || typeof e != "object") throw Error(Ra + "Object expected");
  var t, n, a, i = e.defaults === !0, r = [
    "precision",
    1,
    Yt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -mn,
    0,
    "toExpPos",
    0,
    mn,
    "maxE",
    0,
    mn,
    "minE",
    -mn,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], i && (this[n] = Bi[n]), (a = e[n]) !== void 0)
      if (ze(a) === a && a >= r[t + 1] && a <= r[t + 2]) this[n] = a;
      else throw Error(jt + n + ": " + a);
  if (n = "crypto", i && (this[n] = Bi[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Ms);
      else
        this[n] = !1;
    else
      throw Error(jt + n + ": " + a);
  return this;
}
function t0(e) {
  return new this(e).cos();
}
function n0(e) {
  return new this(e).cosh();
}
function Ws(e) {
  var t, n, a;
  function i(r) {
    var l, o, s, u = this;
    if (!(u instanceof i)) return new i(r);
    if (u.constructor = i, Vl(r)) {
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
      return ra(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), $s.test(r) ? ra(u, r) : $g(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, ra(u, r.toString());
    throw Error(jt + r);
  }
  if (i.prototype = M, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = e0, i.clone = Ws, i.isDecimal = Vl, i.abs = Ug, i.acos = Gg, i.acosh = jg, i.add = zg, i.asin = Wg, i.asinh = qg, i.atan = Xg, i.atanh = Yg, i.atan2 = Kg, i.cbrt = Zg, i.ceil = Qg, i.clamp = Jg, i.cos = t0, i.cosh = n0, i.div = a0, i.exp = i0, i.floor = r0, i.hypot = l0, i.ln = o0, i.log = s0, i.log10 = c0, i.log2 = u0, i.max = d0, i.min = f0, i.mod = v0, i.mul = h0, i.pow = m0, i.random = g0, i.round = y0, i.sign = b0, i.sin = p0, i.sinh = w0, i.sqrt = S0, i.sub = k0, i.sum = C0, i.tan = _0, i.tanh = x0, i.trunc = E0, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function a0(e, t) {
  return new this(e).div(t);
}
function i0(e) {
  return new this(e).exp();
}
function r0(e) {
  return J(e = new this(e), e.e + 1, 3);
}
function l0() {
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
function Vl(e) {
  return e instanceof Wn || e && e.toStringTag === Fs || !1;
}
function o0(e) {
  return new this(e).ln();
}
function s0(e, t) {
  return new this(e).log(t);
}
function u0(e) {
  return new this(e).log(2);
}
function c0(e) {
  return new this(e).log(10);
}
function d0() {
  return Gs(this, arguments, -1);
}
function f0() {
  return Gs(this, arguments, 1);
}
function v0(e, t) {
  return new this(e).mod(t);
}
function h0(e, t) {
  return new this(e).mul(t);
}
function m0(e, t) {
  return new this(e).pow(t);
}
function g0(e) {
  var t, n, a, i, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ke(e, 1, Yt), a = Math.ceil(e / re), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); r < a; )
        i = t[r], i >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : o[r++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); r < a; )
        i = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (o.push(i % 1e7), r += 4);
      r = a / 4;
    } else
      throw Error(Ms);
  else for (; r < a; ) o[r++] = Math.random() * 1e7 | 0;
  for (a = o[--r], e %= re, a && e && (i = Re(10, re - e), o[r] = (a / i | 0) * i); o[r] === 0; r--) o.pop();
  if (r < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= re) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < re && (n -= re - a);
  }
  return l.e = n, l.d = o, l;
}
function y0(e) {
  return J(e = new this(e), e.e + 1, this.rounding);
}
function b0(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function p0(e) {
  return new this(e).sin();
}
function w0(e) {
  return new this(e).sinh();
}
function S0(e) {
  return new this(e).sqrt();
}
function k0(e, t) {
  return new this(e).sub(t);
}
function C0() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (se = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return se = !0, J(n, this.precision, this.rounding);
}
function _0(e) {
  return new this(e).tan();
}
function x0(e) {
  return new this(e).tanh();
}
function E0(e) {
  return J(e = new this(e), e.e + 1, 1);
}
M[Symbol.for("nodejs.util.inspect.custom")] = M.toString;
M[Symbol.toStringTag] = "Decimal";
var Wn = M.constructor = Ws(Bi);
wa = new Wn(wa);
Sa = new Wn(Sa);
var Li = function(e, t) {
  return Li = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Li(e, t);
};
function Fa(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Li(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var Se = function() {
  return Se = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, Se.apply(this, arguments);
};
function P0(e, t) {
  var n = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
function ni(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, r; a < i; a++)
    (r || !(a in t)) && (r || (r = Array.prototype.slice.call(t, 0, a)), r[a] = t[a]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function ai(e, t) {
  var n = t && t.cache ? t.cache : V0, a = t && t.serializer ? t.serializer : O0, i = t && t.strategy ? t.strategy : T0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function A0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function I0(e, t, n, a) {
  var i = A0(a) ? a : n(a), r = t.get(i);
  return typeof r > "u" && (r = e.call(this, a), t.set(i, r)), r;
}
function qs(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function Xs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function T0(e, t) {
  var n = e.length === 1 ? I0 : qs;
  return Xs(e, this, n, t.cache.create(), t.serializer);
}
function B0(e, t) {
  return Xs(e, this, qs, t.cache.create(), t.serializer);
}
var O0 = function() {
  return JSON.stringify(arguments);
};
function pr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
pr.prototype.get = function(e) {
  return this.cache[e];
};
pr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var V0 = {
  create: function() {
    return new pr();
  }
}, ii = {
  variadic: B0
}, ge;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ge || (ge = {}));
var Te;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Te || (Te = {}));
var bn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(bn || (bn = {}));
function Ll(e) {
  return e.type === Te.literal;
}
function L0(e) {
  return e.type === Te.argument;
}
function Ys(e) {
  return e.type === Te.number;
}
function Ks(e) {
  return e.type === Te.date;
}
function Zs(e) {
  return e.type === Te.time;
}
function Qs(e) {
  return e.type === Te.select;
}
function Js(e) {
  return e.type === Te.plural;
}
function N0(e) {
  return e.type === Te.pound;
}
function eu(e) {
  return e.type === Te.tag;
}
function tu(e) {
  return !!(e && typeof e == "object" && e.type === bn.number);
}
function Ni(e) {
  return !!(e && typeof e == "object" && e.type === bn.dateTime);
}
var nu = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, R0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function D0(e) {
  var t = {};
  return e.replace(R0, function(n) {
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
var M0 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function F0(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(M0).filter(function(f) {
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
function $0(e) {
  return e.replace(/^(.*?)-/, "");
}
var Nl = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, au = /^(@+)?(\+|#+)?[rs]?$/g, H0 = /(\*)(0+)|(#+)(0+)|(0+)/g, iu = /^(0+)$/;
function Rl(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(au, function(n, a, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length) : i === "+" ? t.minimumSignificantDigits = a.length : a[0] === "#" ? t.maximumSignificantDigits = a.length : (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function ru(e) {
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
function U0(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !iu.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Dl(e) {
  var t = {}, n = ru(e);
  return n || t;
}
function G0(e) {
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
        t.style = "unit", t.unit = $0(i.options[0]);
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
        t = Se(Se(Se({}, t), { notation: "scientific" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Dl(u));
        }, {}));
        continue;
      case "engineering":
        t = Se(Se(Se({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Dl(u));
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
        i.options[0].replace(H0, function(s, u, c, d, f, v) {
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
    if (iu.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (Nl.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Nl, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = i.options[0];
      r === "w" ? t = Se(Se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = Se(Se({}, t), Rl(r)));
      continue;
    }
    if (au.test(i.stem)) {
      t = Se(Se({}, t), Rl(i.stem));
      continue;
    }
    var l = ru(i.stem);
    l && (t = Se(Se({}, t), l));
    var o = U0(i.stem);
    o && (t = Se(Se({}, t), o));
  }
  return t;
}
var Jn = {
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
function j0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var r = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        r++, a++;
      var l = 1 + (r & 1), o = r < 2 ? 1 : 3 + (r >> 1), s = "a", u = z0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; l-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function z0(e) {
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
  var i = Jn[a || ""] || Jn[n || ""] || Jn["".concat(n, "-001")] || Jn["001"];
  return i[0];
}
var ri, W0 = new RegExp("^".concat(nu.source, "*")), q0 = new RegExp("".concat(nu.source, "*$"));
function be(e, t) {
  return { start: e, end: t };
}
var X0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), Y0 = !!String.fromCodePoint, K0 = !!Object.fromEntries, Z0 = !!String.prototype.codePointAt, Q0 = !!String.prototype.trimStart, J0 = !!String.prototype.trimEnd, ey = !!Number.isSafeInteger, ty = ey ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Ri = !0;
try {
  var ny = ou("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ri = ((ri = ny.exec("a")) === null || ri === void 0 ? void 0 : ri[0]) === "a";
} catch {
  Ri = !1;
}
var Ml = X0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Di = Y0 ? String.fromCodePoint : (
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
), Fl = (
  // native
  K0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var r = i[a], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), lu = Z0 ? (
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
), ay = Q0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(W0, "");
  }
), iy = J0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(q0, "");
  }
);
function ou(e, t) {
  return new RegExp(e, t);
}
var Mi;
if (Ri) {
  var $l = ou("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Mi = function(t, n) {
    var a;
    $l.lastIndex = n;
    var i = $l.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Mi = function(t, n) {
    for (var a = []; ; ) {
      var i = lu(t, n);
      if (i === void 0 || su(i) || sy(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Di.apply(void 0, a);
  };
var ry = (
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
              type: Te.pound,
              location: be(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(ge.UNMATCHED_CLOSING_TAG, be(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && Fi(this.peek() || 0)) {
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
            type: Te.literal,
            value: "<".concat(i, "/>"),
            location: be(a, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var l = r.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Fi(this.char()))
            return this.error(ge.INVALID_TAG, be(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(ge.UNMATCHED_CLOSING_TAG, be(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Te.tag,
              value: i,
              children: l,
              location: be(a, this.clonePosition())
            },
            err: null
          } : this.error(ge.INVALID_TAG, be(o, this.clonePosition())));
        } else
          return this.error(ge.UNCLOSED_TAG, be(a, this.clonePosition()));
      } else
        return this.error(ge.INVALID_TAG, be(a, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && oy(this.char()); )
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
      var s = be(a, this.clonePosition());
      return {
        val: { type: Te.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ly(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Di.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Di(a));
    }, e.prototype.parseArgument = function(t, n) {
      var a = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, be(a, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(ge.EMPTY_ARGUMENT, be(a, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(ge.MALFORMED_ARGUMENT, be(a, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, be(a, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Te.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: be(a, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, be(a, this.clonePosition())) : this.parseArgumentOptions(t, n, i, a);
        default:
          return this.error(ge.MALFORMED_ARGUMENT, be(a, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), a = Mi(this.message, n), i = n + a.length;
      this.bumpTo(i);
      var r = this.clonePosition(), l = be(t, r);
      return { value: a, location: l };
    }, e.prototype.parseArgumentOptions = function(t, n, a, i) {
      var r, l = this.clonePosition(), o = this.parseIdentifierIfPossible().value, s = this.clonePosition();
      switch (o) {
        case "":
          return this.error(ge.EXPECT_ARGUMENT_TYPE, be(l, s));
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
            var f = iy(d.val);
            if (f.length === 0)
              return this.error(ge.EXPECT_ARGUMENT_STYLE, be(this.clonePosition(), this.clonePosition()));
            var v = be(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var g = be(i, this.clonePosition());
          if (u && Ml(u == null ? void 0 : u.style, "::", 0)) {
            var y = ay(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Te.number, value: a, location: g, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(ge.EXPECT_DATE_TIME_SKELETON, g);
              var h = y;
              this.locale && (h = j0(y, this.locale));
              var f = {
                type: bn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? D0(h) : {}
              }, b = o === "date" ? Te.date : Te.time;
              return {
                val: { type: b, value: a, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Te.number : o === "date" ? Te.date : Te.time,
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
            return this.error(ge.EXPECT_SELECT_ARGUMENT_OPTIONS, be(p, Se({}, p)));
          this.bumpSpace();
          var S = this.parseIdentifierIfPossible(), E = 0;
          if (o !== "select" && S.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, be(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), S = this.parseIdentifierIfPossible(), E = d.val;
          }
          var C = this.tryParsePluralOrSelectOptions(t, o, n, S);
          if (C.err)
            return C;
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var I = be(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Te.select,
              value: a,
              options: Fl(C.val),
              location: I
            },
            err: null
          } : {
            val: {
              type: Te.plural,
              value: a,
              options: Fl(C.val),
              offset: E,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: I
            },
            err: null
          };
        }
        default:
          return this.error(ge.INVALID_ARGUMENT_TYPE, be(l, s));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(ge.EXPECT_ARGUMENT_CLOSING_BRACE, be(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var a = this.char();
        switch (a) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(ge.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, be(i, this.clonePosition()));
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
        a = F0(t);
      } catch {
        return this.error(ge.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: bn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? G0(a) : {}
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
            c = be(d, this.clonePosition()), u = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (s.has(u))
          return this.error(n === "select" ? ge.DUPLICATE_SELECT_ARGUMENT_SELECTOR : ge.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        u === "other" && (l = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? ge.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : ge.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, be(this.clonePosition(), this.clonePosition()));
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
            location: be(v, this.clonePosition())
          }
        ]), s.add(u), this.bumpSpace(), r = this.parseIdentifierIfPossible(), u = r.value, c = r.location;
      }
      return o.length === 0 ? this.error(n === "select" ? ge.EXPECT_SELECT_ARGUMENT_SELECTOR : ge.EXPECT_PLURAL_ARGUMENT_SELECTOR, be(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !l ? this.error(ge.MISSING_OTHER_CLAUSE, be(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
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
      var s = be(i, this.clonePosition());
      return r ? (l *= a, ty(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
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
      var n = lu(this.message, t);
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
      if (Ml(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && su(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), a = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return a ?? null;
    }, e;
  }()
);
function Fi(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function ly(e) {
  return Fi(e) || e === 47;
}
function oy(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function su(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function sy(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function $i(e) {
  e.forEach(function(t) {
    if (delete t.location, Qs(t) || Js(t))
      for (var n in t.options)
        delete t.options[n].location, $i(t.options[n].value);
    else Ys(t) && tu(t.style) || (Ks(t) || Zs(t)) && Ni(t.style) ? delete t.style.location : eu(t) && $i(t.children);
  });
}
function uy(e, t) {
  t === void 0 && (t = {}), t = Se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new ry(e, t).parse();
  if (n.err) {
    var a = SyntaxError(ge[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || $i(n.val), n.val;
}
var pn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(pn || (pn = {}));
var $a = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i) {
      var r = e.call(this, n) || this;
      return r.code = a, r.originalMessage = i, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Hl = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), pn.INVALID_VALUE, r) || this;
    }
    return t;
  }($a)
), cy = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), pn.INVALID_VALUE, i) || this;
    }
    return t;
  }($a)
), dy = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), pn.MISSING_VALUE, a) || this;
    }
    return t;
  }($a)
), qe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(qe || (qe = {}));
function fy(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== qe.literal || n.type !== qe.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function vy(e) {
  return typeof e == "function";
}
function la(e, t, n, a, i, r, l) {
  if (e.length === 1 && Ll(e[0]))
    return [
      {
        type: qe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Ll(c)) {
      o.push({
        type: qe.literal,
        value: c.value
      });
      continue;
    }
    if (N0(c)) {
      typeof r == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new dy(d, l);
    var f = i[d];
    if (L0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (Ks(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Ni(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Zs(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Ni(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Ys(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : tu(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: qe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (eu(c)) {
      var m = c.children, g = c.value, y = i[g];
      if (!vy(y))
        throw new cy(g, "function", l);
      var h = la(m, t, n, a, i, r), b = y(h.map(function(E) {
        return E.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(E) {
        return {
          type: typeof E == "string" ? qe.literal : qe.object,
          value: E
        };
      }));
    }
    if (Qs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Hl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, la(p.value, t, n, a, i));
      continue;
    }
    if (Js(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new $a(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, pn.MISSING_INTL_API, l);
        var S = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[S] || c.options.other;
      }
      if (!p)
        throw new Hl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, la(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return fy(o);
}
function hy(e, t) {
  return t ? Se(Se(Se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = Se(Se({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function my(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = hy(e[a], t[a]), n;
  }, Se({}, e)) : e;
}
function li(e) {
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
function gy(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: ai(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.NumberFormat).bind.apply(t, ni([void 0], n, !1)))();
    }, {
      cache: li(e.number),
      strategy: ii.variadic
    }),
    getDateTimeFormat: ai(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, ni([void 0], n, !1)))();
    }, {
      cache: li(e.dateTime),
      strategy: ii.variadic
    }),
    getPluralRules: ai(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, ni([void 0], n, !1)))();
    }, {
      cache: li(e.pluralRules),
      strategy: ii.variadic
    })
  };
}
var yy = (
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
        return la(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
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
        var o = P0(l, ["formatters"]);
        this.ast = e.__parse(t, Se(Se({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = my(e.formats, a), this.formatters = i && i.formatters || gy(this.formatterCache);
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
    }, e.__parse = uy, e.formats = {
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
), by = yy;
const py = () => {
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
    return new by(i, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, wy = () => (e, t) => (t.setFinalFormatter(py()), e), Sy = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, ky = "Set your own", Cy = "Other", _y = "Pick an amount", xy = "Close", Ey = "Copy", Py = "Copied", Ay = "Copy failed", Iy = "Select a color", Ty = "Color picker", By = "Color picker for {label}", Oy = "Open color picker. Current color: {color}", Vy = "Open color picker. No color selected", Ly = "Clear color selection", Ny = {
  rules: Sy,
  set_your_own: ky,
  amount_picker_other: Cy,
  amount_picker_empty: _y,
  close: xy,
  copy: Ey,
  copied: Py,
  copy_failed: Ay,
  select_a_color: Iy,
  color_picker: Ty,
  color_picker_for: By,
  color_picker_open: Oy,
  color_picker_open_empty: Vy,
  clear_color: Ly
}, Ry = ["en"], Dy = [...Ry, "en-US"], My = {
  en: Ny
}, uu = dm().use(fm()).use(Wh()).use(wy()), Fy = window.location.hostname.startsWith("deploy-preview");
Fy && uu.use(cm({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const rt = uu.init({
  availableLanguages: [...Dy],
  language: "en",
  staticData: My
}), $y = (e) => e == null ? !0 : Number(e) >= 0 && new Wn(Number(e)).modulo(0.01).toNumber() === 0, Hy = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : rt.t("rules.positive_integer"), Uy = (e = 240) => (t) => (t || "").length <= e || rt.t("rules.max_length", { limit: e }), Gy = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || rt.t("rules.min_length", { limit: e }), jy = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || rt.t("rules.max_value", { limit: e }), zy = (e = 0, t) => (n) => Number(n) >= e || t || rt.t("rules.min_value", { limit: e }), Wy = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || rt.t("rules.url");
  }
  return !e || rt.t("rules.required");
}, qy = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Xy = (e) => !!e || rt.t("rules.required"), Yy = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || rt.t("rules.email"), Ky = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Zy = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || rt.t("form_hint_password_complexity"), Qy = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, Jy = (e) => (t) => (t == null ? void 0 : t.length) >= e || rt.t("rules.array_min_length", { limit: e }), cu = Pe({
  data() {
    return {
      rules: {
        arrayMinLength: Jy,
        domain: qy,
        email: Yy,
        emailName: Ky,
        maxlength: Uy,
        maxTwoDecimal: $y,
        maxValue: jy,
        minlength: Gy,
        minValue: zy,
        password: Zy,
        positiveInteger: Hy,
        required: Xy,
        unique: Qy,
        url: Wy
      }
    };
  }
}), eb = Pe({
  name: "GsInput",
  mixins: [cu],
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
function tb(e, t, n, a, i, r) {
  return H(), Ie(Nn, ee({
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
  }), _a({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: fe(() => [
        xe(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const du = /* @__PURE__ */ Ve(eb, [["render", tb], ["__scopeId", "data-v-7750213e"]]), nb = /* @__PURE__ */ Pe({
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
    return (c, d) => (H(), Ie(zn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: fe(({ props: f }) => [
        A(Nn, ee({ ...c.$attrs, ...f }, {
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
      default: fe(() => [
        A(Ns, {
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
}), ab = { class: "gs-action-button__label" }, ib = { class: "gs-action-button__item-content" }, rb = { class: "gs-action-button__item-text" }, lb = { class: "gs-action-button__item-title" }, ob = { class: "gs-action-button__item-description" }, sb = /* @__PURE__ */ Pe({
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
    const n = e, a = t, i = (l = jl()) == null ? void 0 : l.appContext.config.globalProperties.$router;
    function r(o, s) {
      o.to && i && i.push(o.to), a("select", o, s);
    }
    return (o, s) => (H(), Ie(pe(zn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: fe(({ props: u }) => [
        A(pe(mt), ee(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: fe(() => [
            A(pe(Ce), { size: "20" }, {
              default: fe(() => [...s[0] || (s[0] = [
                Xe("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: fe(() => [
            A(pe(Ce), { size: "20" }, {
              default: fe(() => [...s[1] || (s[1] = [
                Xe("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: fe(() => [
            _("span", ab, ce(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: fe(() => [
        A(pe(us), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: fe(() => [
            (H(!0), K(we, null, ct(n.items, (u, c) => (H(), Ie(pe(Ln), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: fe(() => [
                _("div", ib, [
                  A(pe(Ce), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: fe(() => [
                      Xe(ce(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  _("div", rb, [
                    _("span", lb, ce(u.title), 1),
                    _("span", ob, ce(u.text), 1)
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
}), ub = /* @__PURE__ */ Ve(sb, [["__scopeId", "data-v-b5e0b226"]]), cb = ["aria-disabled", "aria-label"], db = /* @__PURE__ */ Pe({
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
    return (l, o) => (H(), K("div", {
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
      xe(l.$slots, "default", {}, void 0, !0)
    ], 14, cb));
  }
}), Hi = /* @__PURE__ */ Ve(db, [["__scopeId", "data-v-cc98c1b9"]]), fb = { class: "gs-tooltip" }, vb = { class: "gs-tooltip__popup" }, hb = /* @__PURE__ */ Pe({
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
    return (i, r) => (H(), K("div", fb, [
      A(nh, {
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
        activator: fe(({ props: l }) => [
          i.$slots.activator ? xe(i.$slots, "activator", { props: l }, void 0, !0, 0) : (H(), K("div", ee({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            A(Ce, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: fe(() => [
          _("div", vb, ce(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), fu = /* @__PURE__ */ Ve(hb, [["__scopeId", "data-v-f2322950"]]), mb = { class: "gs-preset-input" }, gb = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, yb = { class: "gs-preset-input__card-content" }, bb = { class: "gs-preset-input__card-label" }, pb = { class: "gs-preset-input__card-value" }, wb = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Sb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, kb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Cb = /* @__PURE__ */ Pe({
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
    const { t: n } = kn(), a = e, i = x(() => a.presets.findIndex((c) => c.value === a.modelValue)), r = q(!1);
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
    return (c, d) => (H(), K("div", mb, [
      _("div", gb, [
        (H(!0), K(we, null, ct(a.presets, (f, v) => (H(), Ie(Hi, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => s(v)
        }, {
          default: fe(() => [
            _("div", yb, [
              _("div", bb, [
                Xe(ce(f.label) + " ", 1),
                f.info ? (H(), Ie(fu, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : ye("", !0)
              ]),
              _("div", pb, ce(a.prefix || "") + ce(f.value) + ce(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        A(Hi, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: fe(() => [
            _("div", wb, [
              _("div", Sb, ce(pe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (H(), K("div", kb, [
        A(du, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, _a({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: fe(() => [
              _("strong", null, ce(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : ye("", !0)
    ]));
  }
}), _b = /* @__PURE__ */ Ve(Cb, [["__scopeId", "data-v-4fa71879"]]), xb = {
  key: 0,
  class: "simple-table__loading"
}, Eb = { class: "simple-table__header" }, Pb = ["aria-hidden"], Ab = {
  key: 2,
  class: "simple-table__empty"
}, Ib = /* @__PURE__ */ Pe({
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
    return (l, o) => (H(), K("div", {
      class: j(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (H(), K("div", xb, [
        (H(!0), K(we, null, ct(e.skeletonRowCount, (s) => (H(), Ie(eh, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (H(), K(we, { key: 1 }, [
        _("div", Eb, [
          (H(!0), K(we, null, ct(e.columns, (s) => (H(), K("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ce(s.label), 9, Pb))), 128))
        ]),
        (H(!0), K(we, null, ct(e.items, (s) => (H(), Ie(Sn(e.rowsClickable ? "button" : "div"), ee({
          key: s.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: fe(() => [
            xe(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (H(), K("div", Ab, [
        xe(l.$slots, "empty")
      ]))
    ], 6));
  }
}), Tb = {
  key: 1,
  class: "gs-layout-card__description"
}, Bb = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ob = {
  key: 1,
  class: "gs-layout-card__body"
}, Vb = {
  key: 2,
  class: "gs-layout-card__footer"
}, Lb = /* @__PURE__ */ Pe({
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
    const t = e, n = Su(), a = Xl(), i = x(() => [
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
    return (l, o) => (H(), K("section", ee({ class: i.value }, r.value), [
      e.title || e.description || l.$slots.header || l.$slots.actions ? (H(), K("header", {
        key: 0,
        class: j([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        xe(l.$slots, "header", {}, () => [
          _("div", {
            class: j([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (H(), Ie(Sn(e.titleTag), {
              key: 0,
              class: j(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: fe(() => [
                Xe(ce(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : ye("", !0),
            e.description ? (H(), K("p", Tb, ce(e.description), 1)) : ye("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (H(), K("div", Bb, [
          xe(l.$slots, "actions", {}, void 0, !0)
        ])) : ye("", !0)
      ], 2)) : ye("", !0),
      l.$slots.default ? (H(), K("div", Ob, [
        xe(l.$slots, "default", {}, void 0, !0)
      ])) : ye("", !0),
      l.$slots.footer ? (H(), K("div", Vb, [
        xe(l.$slots, "footer", {}, void 0, !0)
      ])) : ye("", !0)
    ], 16));
  }
}), Nb = /* @__PURE__ */ Ve(Lb, [["__scopeId", "data-v-184a34e0"]]), Rb = {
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
}, Db = ku({
  icons: {
    defaultSet: "mdi",
    aliases: _c,
    sets: {
      mdi: xc
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Rb
    }
  }
});
function Mb(e) {
  e.use(vm, { tolgee: rt }).use(Db);
}
const Fb = {
  GsButton: vh,
  GsAlertBar: ch,
  GsFilter: Sg,
  GsMediaCard: Xm,
  GsAmountPicker: $m,
  GsSideSheet: ig,
  GsEmptyState: cg,
  GsCopyButton: Ls,
  GsCodeBlock: Cm,
  GsColorPicker: Pm,
  GsTabs: Eg,
  GsTag: Ig,
  GsSelect: Bg,
  GsDivider: Vg,
  GsInput: du,
  GsDateInput: nb,
  RulesMixin: cu,
  GsActionButton: ub,
  GsActionCard: Hi,
  GsTooltip: fu,
  GsPresetInput: _b,
  GsSimpleTable: Ib,
  GsLayoutCard: Nb
}, Gb = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Mb(e);
    for (const [t, n] of Object.entries(Fb))
      e.component(t, n);
  }
};
export {
  ub as GsActionButton,
  Hi as GsActionCard,
  ch as GsAlertBar,
  $m as GsAmountPicker,
  vh as GsButton,
  Cm as GsCodeBlock,
  Pm as GsColorPicker,
  Ls as GsCopyButton,
  nb as GsDateInput,
  Vg as GsDivider,
  cg as GsEmptyState,
  Sg as GsFilter,
  du as GsInput,
  Nb as GsLayoutCard,
  Xm as GsMediaCard,
  _b as GsPresetInput,
  Bg as GsSelect,
  ig as GsSideSheet,
  Ib as GsSimpleTable,
  Eg as GsTabs,
  Ig as GsTag,
  fu as GsTooltip,
  cu as RulesMixin,
  Gb as default
};
