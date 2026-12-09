import { reactive as en, watchEffect as vt, toRef as R, Fragment as fe, shallowRef as le, capitalize as Ul, camelize as ji, isVNode as vu, Comment as Gl, unref as de, warn as _a, getCurrentInstance as jl, inject as Ve, computed as x, provide as at, ref as q, defineComponent as Pe, h as Dn, onBeforeUnmount as Qe, watch as re, readonly as zi, onScopeDispose as Je, effectScope as Wi, toRaw as Le, TransitionGroup as qi, Transition as tn, createVNode as E, mergeProps as Z, toRefs as hu, createElementVNode as _, normalizeStyle as te, normalizeClass as G, toValue as Lt, isRef as ui, onBeforeMount as wn, nextTick as Ne, withDirectives as je, vShow as rn, onMounted as St, onUpdated as mu, useId as Nt, Text as zl, resolveDynamicComponent as Sn, toDisplayString as ce, Teleport as gu, onDeactivated as yu, cloneVNode as bu, createTextVNode as Xe, normalizeProps as Wl, guardReactiveProps as ql, onUnmounted as Xi, openBlock as H, createElementBlock as Y, createCommentVNode as we, createBlock as Ae, withCtx as he, renderSlot as Te, renderList as Ye, withKeys as dn, withModifiers as on, createSlots as xa, useSlots as Xl, useAttrs as Yl } from "vue";
import { createVuetify as pu } from "vuetify";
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
const ve = U({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Oe = typeof window < "u", Yi = Oe && "IntersectionObserver" in window, Sr = Oe && "EyeDropper" in window;
function kr(e, t, n) {
  wu(e, t), t.set(e, n);
}
function wu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Cr(e, t, n) {
  return e.set(Kl(e, t), n), n;
}
function Pt(e, t) {
  return e.get(Kl(e, t));
}
function Kl(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Zl(e, t, n) {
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
function Su(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Zl(e, t.split("."), n));
}
function ht(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const i = t(e, n);
    return typeof i > "u" ? n : i;
  }
  if (typeof t == "string") return Su(e, t, n);
  if (Array.isArray(t)) return Zl(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function Ki(e) {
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
function ci(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function _r(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Ql(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const xr = Object.freeze({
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
}), ku = Object.freeze({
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
function Ea(e, t) {
  const n = {};
  for (const a of t)
    Object.prototype.hasOwnProperty.call(e, a) && (n[a] = e[a]);
  return n;
}
function Er(e, t, n) {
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
const Jl = /^on[^a-z]/, eo = (e) => Jl.test(e), Cu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function to(e) {
  const [t, n] = Er(e, [Jl]), a = jt(t, Cu), [i, r] = Er(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(r, a), [i, r];
}
function tt(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function _u(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, r = new Array(i), l = 0; l < i; l++)
      r[l] = arguments[l];
    clearTimeout(n), n = setTimeout(() => e(...r), de(t));
  };
  return a.clear = () => {
    clearTimeout(n);
  }, a.immediate = e, a;
}
function Ue(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function Pr(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function Ar(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function xu(e) {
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
    if (_r(r) && _r(l)) {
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
function no(e) {
  return e.map((t) => t.type === fe ? no(t.children) : t).flat();
}
function Qt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Qt.cache.has(e)) return Qt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Qt.cache.set(e, t), t;
}
Qt.cache = /* @__PURE__ */ new Map();
function xn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => xn(e, n)).flat(1);
  if (t.suspense)
    return xn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => xn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return xn(e, t.component.subTree).flat(1);
  }
  return [];
}
var sn = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap();
class Eu {
  constructor(t) {
    kr(this, sn, []), kr(this, Kt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Kt, this)] = t, Cr(Kt, this, (Pt(Kt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Kt, this)).concat(Pt(sn, this).slice(0, Pt(Kt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, Cr(Kt, this, 0);
  }
}
function Pu(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function Zi(e) {
  const t = en({});
  vt(() => {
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
function sa(e, t) {
  return e.includes(t);
}
function ao(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ke = () => [Function, Array];
function Ir(e, t) {
  return t = "on" + Ul(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function io(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const i of e)
      i(...n);
  else typeof e == "function" && e(...n);
}
function An(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function ro(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    i += r, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function Pn(e, t) {
  var a, i, r, l;
  const n = An(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (l = n[t]) == null || l.focus();
  else {
    const o = ro(n, t);
    o ? o.focus() : Pn(e, t === "next" ? "first" : "last");
  }
}
function ua(e, t) {
  if (!(Oe && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function lo(e) {
  return e.some((t) => vu(t) ? t.type === Gl ? !1 : t.type !== fe || lo(t.children) : !0) ? e : null;
}
function Au(e, t) {
  if (!Oe || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Iu(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), r = i.left, l = i.top, o = i.right, s = i.bottom;
  return n >= r && n <= o && a >= l && a <= s;
}
function ca() {
  const e = le(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Ql(e.value)
  }), t;
}
function Tr(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function oo(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Tu(e) {
  const t = {};
  for (const n in e)
    t[ji(n)] = e[n];
  return t;
}
const so = ["top", "bottom"], Vu = ["start", "end", "left", "right"];
function di(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = sa(so, n) ? "start" : sa(Vu, n) ? "top" : "center"), {
    side: Vr(n, t),
    align: Vr(a, t)
  };
}
function Vr(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function Ga(e) {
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
function ja(e) {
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
  return sa(so, e.side) ? "y" : "x";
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
function Lr(e, t) {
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
  return Array.isArray(e) ? new yt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function Bu(e) {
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
function Qi(e) {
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
const ta = /* @__PURE__ */ new WeakMap();
function Ou(e, t) {
  Object.keys(t).forEach((n) => {
    if (eo(n)) {
      const a = ao(n), i = ta.get(e);
      if (t[n] == null)
        i == null || i.forEach((r) => {
          const [l, o] = r;
          l === a && (e.removeEventListener(a, o), i.delete(r));
        });
      else if (!i || ![...i].some((r) => r[0] === a && r[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const r = i || /* @__PURE__ */ new Set();
        r.add([a, t[n]]), ta.has(e) || ta.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Lu(e, t) {
  Object.keys(t).forEach((n) => {
    if (eo(n)) {
      const a = ao(n), i = ta.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Nr = 0.2126729, Rr = 0.7151522, Dr = 0.072175, Nu = 0.55, Ru = 0.58, Du = 0.57, Mu = 0.62, Kn = 0.03, Mr = 1.45, Fu = 5e-4, Hu = 1.25, $u = 1.25, Fr = 0.078, Hr = 12.82051282051282, Zn = 0.06, $r = 1e-3;
function Ur(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, r = (t.r / 255) ** un, l = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Nr + a * Rr + i * Dr, u = r * Nr + l * Rr + o * Dr;
  if (s <= Kn && (s += (Kn - s) ** Mr), u <= Kn && (u += (Kn - u) ** Mr), Math.abs(u - s) < Fu) return 0;
  let c;
  if (u > s) {
    const d = (u ** Nu - s ** Ru) * Hu;
    c = d < $r ? 0 : d < Fr ? d - d * Hr * Zn : d - Zn;
  } else {
    const d = (u ** Mu - s ** Du) * $u;
    c = d > -$r ? 0 : d > -Fr ? d - d * Hr * Zn : d + Zn;
  }
  return c * 100;
}
function Ut(e) {
  _a(`Vuetify: ${e}`);
}
function co(e) {
  _a(`Vuetify error: ${e}`);
}
function Uu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, _a(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Gu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], ju = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function zu(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], r = ju, l = Gu;
  t = r(t / 255), n = r(n / 255), a = r(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = l[o][0] * t + l[o][1] * n + l[o][2] * a;
  return i;
}
function fi(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Wu(e) {
  return fi(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Gr = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, qu = {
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
  hsl: (e, t, n, a) => jr({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => jr({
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
    return (isNaN(e) || e < 0 || e > 16777215) && Ut(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Gr.test(e)) {
    const {
      groups: t
    } = e.match(Gr), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((r, l) => r.endsWith("%") || // unitless slv are %
    l > 0 && l < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return qu[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || Ut(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Ut(`'${e}' is not a valid hex(a) color`), ho(t);
  } else if (typeof e == "object") {
    if (Zt(e, ["r", "g", "b"]))
      return e;
    if (Zt(e, ["h", "s", "l"]))
      return bt(Ji(e));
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
function jr(e) {
  return bt(Ji(e));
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
function vi(e) {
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
function Ji(e) {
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
function fo(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function vo(e) {
  return fo(bt(e));
}
function Qn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function Xu(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return `#${[Qn(t), Qn(n), Qn(a), i !== void 0 ? Qn(Math.round(i * 255)) : ""].join("")}`;
}
function ho(e) {
  e = Ku(e);
  let [t, n, a, i] = xu(e, 2).map((r) => parseInt(r, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function Yu(e) {
  const t = ho(e);
  return Mn(t);
}
function mo(e) {
  return Xu(bt(e));
}
function Ku(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = Ar(Ar(e, 6), 8, "F")), e;
}
function zr(e) {
  const t = Vt(e);
  return zu(t)[1];
}
function Zu(e, t) {
  const n = zr(e), a = zr(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function Qu(e) {
  const t = Math.abs(Ur(Vt(0), Vt(e)));
  return Math.abs(Ur(Vt(16777215), Vt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Fe(e, t) {
  const n = jl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Fe(e).type;
  return Qt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Ju(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Fe("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const da = Symbol.for("vuetify:defaults");
function er() {
  const e = Ve(da);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ln(e, t) {
  const n = er(), a = q(e), i = x(() => {
    if (de(t == null ? void 0 : t.disabled)) return n.value;
    const l = de(t == null ? void 0 : t.scoped), o = de(t == null ? void 0 : t.reset), s = de(t == null ? void 0 : t.root);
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
  return at(da, i), i;
}
function ec(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Qt(t)] < "u");
}
function tc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : er();
  const a = Fe("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = x(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), r = new Proxy(e, {
    get(s, u) {
      var v, m, h, y;
      const c = Reflect.get(s, u);
      if (u === "class" || u === "style")
        return [(v = i.value) == null ? void 0 : v[u], c].filter((g) => g != null);
      if (ec(a.vnode, u)) return c;
      const d = (m = i.value) == null ? void 0 : m[u];
      if (d !== void 0) return d;
      const f = (y = (h = n.value) == null ? void 0 : h.global) == null ? void 0 : y[u];
      return f !== void 0 ? f : c;
    }
  }), l = le();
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
    const s = Ju(da, a);
    at(da, x(() => l.value ? Tt((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
  }
  return {
    props: r,
    provideSubDefaults: o
  };
}
function Ct(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Ut("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = U(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(a) {
      return Ea(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const r = er();
      if (!r.value) return e._setup(a, i);
      const {
        props: l,
        provideSubDefaults: o
      } = tc(a, a._as ?? e.name, r), s = e._setup(l, i);
      return o(), s;
    };
  }
  return e;
}
function ee() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Pe)(t);
}
function Pa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return ee()({
    name: n ?? Ul(ji(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...ve()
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
function go(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const fa = "cubic-bezier(0.4, 0, 0.2, 1)", nc = "cubic-bezier(0.0, 0, 0.2, 1)", ac = "cubic-bezier(0.4, 0, 1, 1)";
function yo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? ic(e) : tr(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function va(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (tr(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function tr(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function ic(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function rc(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ae(e) {
  const t = Fe("useRender");
  t.render = e;
}
function mn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = ca(), a = q();
  if (Oe) {
    const i = new ResizeObserver((r) => {
      e == null || e(r, i), r.length && (t === "content" ? a.value = r[0].contentRect : a.value = r[0].target.getBoundingClientRect());
    });
    Qe(() => {
      i.disconnect();
    }), re(() => n.el, (r, l) => {
      l && (i.unobserve(l), a.value = void 0), r && i.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: zi(a)
  };
}
function an(e, t) {
  let n;
  function a() {
    n = Wi(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), a();
    }) : t());
  }
  re(e, (i) => {
    i && !n ? a() : i || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Je(() => {
    n == null || n.stop();
  });
}
function Ee(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = Fe("useProxiedModel"), l = q(e[t] !== void 0 ? e[t] : n), o = Qt(t), u = o !== t ? x(() => {
    var d, f, v, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(o)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${o}`)));
  }) : x(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  nn(() => !u.value, () => {
    re(() => e[t], (d) => {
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
const bo = Symbol.for("vuetify:locale");
function Fn() {
  const e = Ve(bo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function ot() {
  const e = Ve(bo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const hi = Symbol.for("vuetify:theme"), He = U({
  theme: String
}, "theme");
function We(e) {
  Fe("provideTheme");
  const t = Ve(hi, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), a = R(() => t.themes.value[n.value]), i = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return at(hi, r), r;
}
function lc() {
  Fe("useTheme");
  const e = Ve(hi, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const $e = U({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), oc = U({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function it(e, t, n) {
  return ee()({
    name: e,
    props: oc({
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
        const o = a.group ? qi : tn;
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
function po(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "in-out";
  return ee()({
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
      const l = a.group ? qi : tn;
      return () => Dn(l, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, r.default);
    }
  });
}
function wo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = ji(`offset-${n}`);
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
const sc = U({
  target: [Object, Array]
}, "v-dialog-transition"), za = /* @__PURE__ */ new WeakMap(), nr = ee()({
  name: "VDialogTransition",
  props: sc(),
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
        const l = qr(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        za.set(i, l);
        const f = fn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: nc
        });
        (v = Wr(i)) == null || v.forEach((m) => {
          fn(m, [{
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
        !za.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = qr(e.target, i) : l = za.get(i);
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
          easing: ac
        }).finished.then(() => r()), (v = Wr(i)) == null || v.forEach((m) => {
          fn(m, [{}, {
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
    return () => e.target ? E(tn, Z({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : E(tn, {
      name: "dialog-transition"
    }, n);
  }
});
function Wr(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function qr(e, t) {
  const n = uo(e), a = Qi(t), [i, r] = getComputedStyle(t).transformOrigin.split(" ").map((g) => parseFloat(g)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = n.left + n.width / 2;
  l === "left" || o === "left" ? s -= n.width / 2 : (l === "right" || o === "right") && (s += n.width / 2);
  let u = n.top + n.height / 2;
  l === "top" || o === "top" ? u -= n.height / 2 : (l === "bottom" || o === "bottom") && (u += n.height / 2);
  const c = n.width / a.width, d = n.height / a.height, f = Math.max(1, c, d), v = c / f || 0, m = d / f || 0, h = a.width * a.height / (window.innerWidth * window.innerHeight), y = h > 0.12 ? Math.min(1.5, (h - 0.12) * 10 + 1) : 1;
  return {
    x: s - (i + a.left),
    y: u - (r + a.top),
    sx: v,
    sy: m,
    speed: y
  };
}
it("fab-transition", "center center", "out-in");
it("dialog-bottom-transition");
it("dialog-top-transition");
const Xr = it("fade-transition"), uc = it("scale-transition");
it("scroll-x-transition");
it("scroll-x-reverse-transition");
it("scroll-y-transition");
it("scroll-y-reverse-transition");
it("slide-x-transition");
it("slide-x-reverse-transition");
const So = it("slide-y-transition");
it("slide-y-reverse-transition");
const cc = po("expand-transition", wo()), ko = po("expand-x-transition", wo("", !0)), dc = U({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Me = ee(!1)({
  name: "VDefaultsProvider",
  props: dc(),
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
    } = hu(e);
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
      const n = {}, a = ne(e.height), i = ne(e.maxHeight), r = ne(e.maxWidth), l = ne(e.minHeight), o = ne(e.minWidth), s = ne(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), r != null && (n.maxWidth = r), l != null && (n.minHeight = l), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function fc(e) {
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
  ...ve(),
  ..._t()
}, "VResponsive"), Yr = ee()({
  name: "VResponsive",
  props: Co(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = fc(e), {
      dimensionStyles: i
    } = xt(e);
    return ae(() => {
      var r;
      return _("div", {
        class: G(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([i.value, e.style])
      }, [_("div", {
        class: "v-responsive__sizer",
        style: te(a.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && _("div", {
        class: G(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function ar(e) {
  return Zi(() => {
    const t = Lt(e), n = [], a = {};
    if (t.background)
      if (fi(t.background)) {
        if (a.backgroundColor = t.background, !t.text && Wu(t.background)) {
          const i = Vt(t.background);
          if (i.a == null || i.a === 1) {
            const r = Qu(i);
            a.color = r, a.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (fi(t.text) ? (a.color = t.text, a.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: a
    };
  });
}
function pt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = ar(() => ({
    text: Lt(e)
  }));
  return {
    textColorClasses: t,
    textColorStyles: n
  };
}
function nt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = ar(() => ({
    background: Lt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const st = U({
  rounded: {
    type: [Boolean, Number, String],
    default: void 0
  },
  tile: Boolean
}, "rounded");
function ut(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    roundedClasses: x(() => {
      const a = ui(e) ? e.value : e.rounded, i = ui(e) ? e.value : e.tile, r = [];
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
const Hn = U({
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
    component: o = r ? qi : tn,
    ...s
  } = ci(a) ? a : {};
  let u;
  return ci(a) ? u = Z(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = Z({
    name: i || !a ? "" : a
  }, l), Dn(o, u, n);
};
function vc(e, t) {
  if (!Yi) return;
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
  mounted: vc,
  unmounted: _o
}, hc = U({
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
  ...ve(),
  ...st(),
  ...Hn()
}, "VImg"), xo = ee()({
  name: "VImg",
  directives: {
    vIntersect: ha
  },
  props: hc(),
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
    } = nt(() => e.color), {
      roundedClasses: l
    } = ut(e), o = Fe("VImg"), s = le(""), u = q(), c = le(e.eager ? "loading" : "idle"), d = le(), f = le(), v = x(() => e.src && typeof e.src == "object" ? {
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
    re(() => e.src, () => {
      h(c.value !== "idle");
    }), re(m, (S, A) => {
      !S && A && u.value && w(u.value);
    }), wn(() => h());
    function h(S) {
      if (!(e.eager && S) && !(Yi && !S && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const A = new Image();
          A.src = v.value.lazySrc, w(A, null);
        }
        v.value.src && Ne(() => {
          var A;
          n("loadstart", ((A = u.value) == null ? void 0 : A.currentSrc) || v.value.src), setTimeout(() => {
            var T;
            if (!o.isUnmounted)
              if ((T = u.value) != null && T.complete) {
                if (u.value.naturalWidth || g(), c.value === "error") return;
                m.value || w(u.value, null), c.value === "loading" && y();
              } else
                m.value || w(u.value), p();
          });
        });
      }
    }
    function y() {
      var S;
      o.isUnmounted || (p(), w(u.value), c.value = "loaded", n("load", ((S = u.value) == null ? void 0 : S.currentSrc) || v.value.src));
    }
    function g() {
      var S;
      o.isUnmounted || (c.value = "error", n("error", ((S = u.value) == null ? void 0 : S.currentSrc) || v.value.src));
    }
    function p() {
      const S = u.value;
      S && (s.value = S.currentSrc || S.src);
    }
    let b = -1;
    Qe(() => {
      clearTimeout(b);
    });
    function w(S) {
      let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const T = () => {
        if (clearTimeout(b), o.isUnmounted) return;
        const {
          naturalHeight: B,
          naturalWidth: M
        } = S;
        B || M ? (d.value = M, f.value = B) : !S.complete && c.value === "loading" && A != null ? b = window.setTimeout(T, A) : (S.currentSrc.endsWith(".svg") || S.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      T();
    }
    const C = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var T;
      if (!v.value.src || c.value === "idle") return null;
      const S = _("img", {
        class: G(["v-img__img", C.value]),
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
        onError: g
      }, null), A = (T = a.sources) == null ? void 0 : T.call(a);
      return E(Bt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [je(A ? _("picture", {
          class: "v-img__picture"
        }, [A, S]) : S, [[rn, c.value === "loaded"]])]
      });
    }, P = () => E(Bt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && _("img", {
        class: G(["v-img__img", "v-img__img--preload", C.value]),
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
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && _("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, N = () => a.error ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && _("div", {
        class: "v-img__error"
      }, [a.error()])]
    }) : null, j = () => e.gradient ? _("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, F = le(!1);
    {
      const S = re(m, (A) => {
        A && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), S());
      });
    }
    return ae(() => {
      const S = Yr.filterProps(e);
      return je(E(Yr, Z({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, i.value, l.value, e.class],
        style: [{
          width: ne(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, S, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => _(fe, null, [E(k, null, null), E(P, null, null), E(j, null, null), E(I, null, null), E(N, null, null)]),
        default: a.default
      }), [[ha, {
        handler: h,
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
}), zt = U({
  border: [Boolean, Number, String]
}, "border");
function Wt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    borderClasses: x(() => {
      const a = e.border;
      return a === !0 || a === "" ? `${t}--border` : typeof a == "string" || a === 0 ? String(a).split(" ").map((i) => `border-${i}`) : [];
    })
  };
}
const Rt = U({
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
function Dt(e) {
  return {
    elevationClasses: R(() => {
      const n = ui(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function mc() {
  const e = le(!1);
  return St(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: zi(e)
  };
}
const gc = [null, "default", "comfortable", "compact"], Et = U({
  density: {
    type: String,
    default: "default",
    validator: (e) => gc.includes(e)
  }
}, "density");
function Mt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const yc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function $n(e, t) {
  return _(fe, null, [e && _("span", {
    key: "overlay",
    class: G(`${t}__overlay`)
  }, null), _("span", {
    key: "underlay",
    class: G(`${t}__underlay`)
  }, null)]);
}
const qt = U({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => yc.includes(e)
  }
}, "variant");
function Un(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = R(() => {
    const {
      variant: r
    } = Lt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = ar(() => {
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
const Eo = U({
  baseColor: String,
  divided: Boolean,
  ...zt(),
  ...ve(),
  ...Et(),
  ...Rt(),
  ...st(),
  ...$e(),
  ...He(),
  ...qt()
}, "VBtnGroup"), Kr = ee()({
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
    } = Mt(e), {
      borderClasses: r
    } = Wt(e), {
      elevationClasses: l
    } = Dt(e), {
      roundedClasses: o
    } = ut(e);
    ln({
      VBtn: {
        height: "auto",
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        density: R(() => e.density),
        flat: !0,
        variant: R(() => e.variant)
      }
    }), ae(() => E(e.tag, {
      class: G(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, a.value, r.value, i.value, l.value, o.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), ir = U({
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
  const a = Fe("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Nt();
  at(Symbol.for(`${t.description}:id`), i);
  const r = Ve(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = R(() => e.value), o = x(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: i,
    value: l,
    disabled: o
  }, a), Qe(() => {
    r.unregister(i);
  });
  const s = x(() => r.isSelected(i)), u = x(() => r.items.value[0].id === i), c = x(() => r.items.value[r.items.value.length - 1].id === i), d = x(() => s.value && [r.selectedClass.value, e.selectedClass]);
  return re(s, (f) => {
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
function rr(e, t) {
  let n = !1;
  const a = en([]), i = Ee(e, "modelValue", [], (f) => f == null ? [] : Io(a, tt(f)), (f) => {
    const v = pc(a, f);
    return e.multiple ? v : v[0];
  }), r = Fe("useGroup");
  function l(f, v) {
    const m = f, h = Symbol.for(`${t.description}:id`), g = xn(h, r == null ? void 0 : r.vnode).indexOf(v);
    de(m.value) == null && (m.value = g, m.useIndexAsValue = !0), g > -1 ? a.splice(g, 0, m) : a.push(m);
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
  }), Qe(() => {
    n = !0;
  }), mu(() => {
    for (let f = 0; f < a.length; f++)
      a[f].useIndexAsValue && (a[f].value = f);
  });
  function u(f, v) {
    const m = a.find((h) => h.id === f);
    if (!(v && (m != null && m.disabled)))
      if (e.multiple) {
        const h = i.value.slice(), y = h.findIndex((p) => p === f), g = ~y;
        if (v = v ?? !g, g && e.mandatory && h.length <= 1 || !g && e.max != null && h.length + 1 > e.max) return;
        y < 0 && v ? h.push(f) : y >= 0 && !v && h.splice(y, 1), i.value = h;
      } else {
        const h = i.value.includes(f);
        if (e.mandatory && h) return;
        i.value = v ?? !h ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Ut('This method is not supported when using "multiple" prop'), i.value.length) {
      const v = i.value[0], m = a.findIndex((g) => g.id === v);
      let h = (m + f) % a.length, y = a[h];
      for (; y.disabled && h !== m; )
        h = (h + f) % a.length, y = a[h];
      if (y.disabled) return;
      i.value = [a[h].id];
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
    disabled: R(() => e.disabled),
    prev: () => c(a.length - 1),
    next: () => c(1),
    isSelected: (f) => i.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => a),
    getItemIndex: (f) => bc(a, f)
  };
  return at(t, d), d;
}
function bc(e, t) {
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
function pc(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.findIndex((r) => r.id === a);
    if (~i) {
      const r = e[i];
      n.push(r.value != null ? r.value : i);
    }
  }), n;
}
const To = Symbol.for("vuetify:v-btn-toggle"), wc = U({
  ...Eo(),
  ...ir()
}, "VBtnToggle");
ee()({
  name: "VBtnToggle",
  props: wc(),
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
    } = rr(e, To);
    return ae(() => {
      const s = Kr.filterProps(e);
      return E(Kr, Z({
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
const Sc = {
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
}, kc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => Dn(xc, {
    ...e,
    class: "mdi"
  })
}, ke = [String, Function, Object, Array], Cc = Symbol.for("vuetify:icons"), Aa = U({
  icon: {
    type: ke
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Zr = ee()({
  name: "VComponentIcon",
  props: Aa(),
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
}), _c = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Aa(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => E(e.tag, Z(n, {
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
  props: Aa(),
  setup(e) {
    return () => E(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const xc = Ct({
  name: "VClassIcon",
  props: Aa(),
  setup(e) {
    return () => E(e.tag, {
      class: G(e.icon)
    }, null);
  }
}), Ec = (e) => {
  const t = Ve(Cc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: x(() => {
      var s;
      const a = Lt(e);
      if (!a) return {
        component: Zr
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || Ut(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: _c,
          icon: i
        };
      if (typeof i != "string")
        return {
          component: Zr,
          icon: i
        };
      const r = Object.keys(t.sets).find((u) => typeof i == "string" && i.startsWith(`${u}:`)), l = r ? i.slice(r.length + 1) : i;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: l
      };
    })
  };
}, Pc = ["x-small", "small", "default", "large", "x-large"], Gn = U({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function jn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return Zi(() => {
    const n = e.size;
    let a, i;
    return sa(Pc, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ne(n),
      height: ne(n)
    }), {
      sizeClasses: a,
      sizeStyles: i
    };
  });
}
const Ac = U({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: ke,
  opacity: [String, Number],
  ...ve(),
  ...Gn(),
  ...$e({
    tag: "i"
  }),
  ...He()
}, "VIcon"), Ce = ee()({
  name: "VIcon",
  props: Ac(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = le(), {
      themeClasses: r
    } = lc(), {
      iconData: l
    } = Ec(() => i.value || e.icon), {
      sizeClasses: o
    } = jn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ae(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = no(c).filter((m) => m.type === zl && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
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
function Vo(e, t) {
  const n = q(), a = le(!1);
  if (Yi) {
    const i = new IntersectionObserver((r) => {
      a.value = !!r.find((l) => l.isIntersecting);
    }, t);
    Qe(() => {
      i.disconnect();
    }), re(n, (r, l) => {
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
const Ic = U({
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
  ...ve(),
  ...Gn(),
  ...$e({
    tag: "div"
  }),
  ...He()
}, "VProgressCircular"), Bo = ee()({
  name: "VProgressCircular",
  props: Ic(),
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
    } = Vo(), {
      resizeRef: h,
      contentRect: y
    } = mn(), g = R(() => Ue(parseFloat(e.modelValue), 0, 100)), p = R(() => Number(e.width)), b = R(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(p.value, 32)), w = R(() => a / (1 - p.value / b.value) * 2), C = R(() => p.value / b.value * w.value), k = R(() => ne((100 - g.value) / 100 * i));
    return vt(() => {
      v.value = r.value, h.value = r.value;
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
      "aria-valuenow": e.indeterminate ? void 0 : g.value
    }, {
      default: () => [_("svg", {
        style: {
          transform: `rotate(calc(-90deg + ${Number(e.rotate)}deg))`
        },
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${w.value} ${w.value}`
      }, [_("circle", {
        class: G(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": C.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": 0
      }, null), _("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": C.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": k.value
      }, null)]), n.default && _("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: g.value
      })])]
    })), {};
  }
}), Qr = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Ia = U({
  location: String
}, "location");
function Ta(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = ot();
  return {
    locationStyles: x(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: l
      } = di(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return r !== "center" && (t ? s[Qr[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0), l !== "center" ? t ? s[Qr[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0 : (r === "center" ? s.top = s.left = "50%" : s[{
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
const Tc = U({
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
  ...ve(),
  ...Ia({
    location: "top"
  }),
  ...st(),
  ...$e(),
  ...He()
}, "VProgressLinear"), Vc = ee()({
  name: "VProgressLinear",
  props: Tc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var F;
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      isRtl: i,
      rtlClasses: r
    } = ot(), {
      themeClasses: l
    } = We(e), {
      locationStyles: o
    } = Ta(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = nt(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = nt(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: h
    } = nt(() => e.color), {
      roundedClasses: y
    } = ut(e), {
      intersectionRef: g,
      isIntersecting: p
    } = Vo(), b = x(() => parseFloat(e.max)), w = x(() => parseFloat(e.height)), C = x(() => Ue(parseFloat(e.bufferValue) / b.value * 100, 0, 100)), k = x(() => Ue(parseFloat(a.value) / b.value * 100, 0, 100)), P = x(() => i.value !== e.reverse), I = x(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Oe && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
    function j(S) {
      if (!g.value) return;
      const {
        left: A,
        right: T,
        width: B
      } = g.value.getBoundingClientRect(), M = P.value ? B - S.clientX + (T - B) : S.clientX - A;
      a.value = Math.round(M / B * b.value);
    }
    return ae(() => E(e.tag, {
      ref: g,
      class: G(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && p.value,
        "v-progress-linear--reverse": P.value,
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
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(a.value), b.value),
      onClick: e.clickable && j
    }, {
      default: () => [e.stream && _("div", {
        key: "stream",
        class: G(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [P.value ? "left" : "right"]: ne(-w.value),
          borderTop: `${ne(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ne(w.value / 4)})`,
          width: ne(100 - C.value, "%"),
          "--v-progress-linear-stream-to": ne(w.value * (P.value ? 1 : -1))
        }
      }, null), _("div", {
        class: G(["v-progress-linear__background", N ? void 0 : c.value]),
        style: te([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), _("div", {
        class: G(["v-progress-linear__buffer", N ? void 0 : f.value]),
        style: te([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: ne(C.value, "%")
        }])
      }, null), E(tn, {
        name: I.value
      }, {
        default: () => [e.indeterminate ? _("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((S) => _("div", {
          key: S,
          class: G(["v-progress-linear__indeterminate", S, N ? void 0 : m.value]),
          style: te(h.value)
        }, null))]) : _("div", {
          class: G(["v-progress-linear__determinate", N ? void 0 : m.value]),
          style: te([h.value, {
            width: ne(k.value, "%")
          }])
        }, null)]
      }), n.default && _("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: k.value,
        buffer: C.value
      })])]
    })), {};
  }
}), lr = U({
  loading: [Boolean, String]
}, "loader");
function or(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    loaderClasses: R(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Oo(e, t) {
  var a;
  let {
    slots: n
  } = t;
  return _("div", {
    class: G(`${e.name}__loader`)
  }, [((a = n.default) == null ? void 0 : a.call(n, {
    color: e.color,
    isActive: e.active
  })) || E(Vc, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Bc = ["static", "relative", "fixed", "absolute", "sticky"], sr = U({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Bc.includes(e)
    )
  }
}, "position");
function ur(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Oc() {
  const e = Fe("useRoute");
  return x(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Lc() {
  var e, t;
  return (t = (e = Fe("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Va(e, t) {
  var c, d;
  const n = Sn("RouterLink"), a = R(() => !!(e.href || e.to)), i = x(() => (a == null ? void 0 : a.value) || Ir(t, "click") || Ir(e, "click"));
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
  }), l = x(() => e.to ? r : void 0), o = Oc(), s = x(() => {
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
    linkProps: en({
      href: u,
      "aria-current": R(() => s.value ? "page" : void 0)
    })
  };
}
const Ba = U({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Wa = !1;
function Nc(e, t) {
  let n = !1, a, i;
  Oe && (e != null && e.beforeEach) && (Ne(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      Wa ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Wa = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Wa = !1;
    });
  }), Je(() => {
    window.removeEventListener("popstate", r), a == null || a(), i == null || i();
  }));
  function r(l) {
    var o;
    (o = l.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Rc(e, t) {
  re(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && Ne(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const mi = Symbol("rippleStop"), Dc = 80;
function Jr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function gi(e) {
  return e.constructor.name === "TouchEvent";
}
function Lo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Mc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!Lo(e)) {
    const f = t.getBoundingClientRect(), v = gi(e) ? e.touches[e.touches.length - 1] : e;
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
    } = Mc(e, t, n), d = `${r * 2}px`;
    i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(a);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), Jr(i, `translate(${o}, ${s}) scale3d(${l},${l},${l})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), Jr(i, `translate(${u}, ${c}) scale3d(1,1,1)`);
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
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[mi])) {
    if (e[mi] = !0, gi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Lo(e), n._ripple.class && (t.class = n._ripple.class), gi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        ma.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Dc);
    } else
      ma.show(e, n, t);
  }
}
function el(e) {
  e[mi] = !0;
}
function et(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        et(e);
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
  !Tn && (e.keyCode === xr.enter || e.keyCode === xr.space) && (Tn = !0, In(e));
}
function Mo(e) {
  Tn = !1, et(e);
}
function Fo(e) {
  Tn && (Tn = !1, et(e));
}
function Ho(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = No(a);
  if (r || ma.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, ci(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", el, {
        passive: !0
      }), e.addEventListener("mousedown", el);
      return;
    }
    e.addEventListener("touchstart", In, {
      passive: !0
    }), e.addEventListener("touchend", et, {
      passive: !0
    }), e.addEventListener("touchmove", Ro, {
      passive: !0
    }), e.addEventListener("touchcancel", et), e.addEventListener("mousedown", In), e.addEventListener("mouseup", et), e.addEventListener("mouseleave", et), e.addEventListener("keydown", Do), e.addEventListener("keyup", Mo), e.addEventListener("blur", Fo), e.addEventListener("dragstart", et, {
      passive: !0
    });
  } else !r && n && $o(e);
}
function $o(e) {
  e.removeEventListener("mousedown", In), e.removeEventListener("touchstart", In), e.removeEventListener("touchend", et), e.removeEventListener("touchmove", Ro), e.removeEventListener("touchcancel", et), e.removeEventListener("mouseup", et), e.removeEventListener("mouseleave", et), e.removeEventListener("keydown", Do), e.removeEventListener("keyup", Mo), e.removeEventListener("dragstart", et), e.removeEventListener("blur", Fo);
}
function Fc(e, t) {
  Ho(e, t, !1);
}
function Hc(e) {
  delete e._ripple, $o(e);
}
function $c(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = No(t.oldValue);
  Ho(e, t, n);
}
const rt = {
  mounted: Fc,
  unmounted: Hc,
  updated: $c
}, Uc = U({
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
  ...zt(),
  ...ve(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...Po(),
  ...lr(),
  ...Ia(),
  ...sr(),
  ...st(),
  ...Ba(),
  ...Gn(),
  ...$e({
    tag: "button"
  }),
  ...He(),
  ...qt({
    variant: "elevated"
  })
}, "VBtn"), mt = ee()({
  name: "VBtn",
  props: Uc(),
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
    } = Mt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Dt(e), {
      loaderClasses: u
    } = or(e), {
      locationStyles: c
    } = Ta(e), {
      positionClasses: d
    } = ur(e), {
      roundedClasses: f
    } = ut(e), {
      sizeClasses: v,
      sizeStyles: m
    } = jn(e), h = Ao(e, e.symbol, !1), y = Va(e, n), g = x(() => {
      var F;
      return e.active !== void 0 ? e.active : y.isLink.value ? (F = y.isActive) == null ? void 0 : F.value : h == null ? void 0 : h.isSelected.value;
    }), p = R(() => g.value ? e.activeColor ?? e.color : e.color), b = x(() => {
      var S, A;
      return {
        color: (h == null ? void 0 : h.isSelected.value) && (!y.isLink.value || ((S = y.isActive) == null ? void 0 : S.value)) || !h || ((A = y.isActive) == null ? void 0 : A.value) ? p.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: C,
      variantClasses: k
    } = Un(b), P = x(() => (h == null ? void 0 : h.disabled.value) || e.disabled), I = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = x(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function j(F) {
      var S;
      P.value || y.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((S = y.navigate) == null || S.call(y, F), h == null || h.toggle());
    }
    return Rc(y, h == null ? void 0 : h.select), ae(() => {
      const F = y.isLink.value ? "a" : e.tag, S = !!(e.prependIcon || a.prepend), A = !!(e.appendIcon || a.append), T = !!(e.icon && e.icon !== !0);
      return je(E(F, Z({
        type: F === "a" ? void 0 : "button",
        class: ["v-btn", h == null ? void 0 : h.selectedClass.value, {
          "v-btn--active": g.value,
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
        style: [C.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: P.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: j,
        value: N.value
      }, y.linkProps), {
        default: () => {
          var B;
          return [$n(!0, "v-btn"), !e.icon && S && _("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? E(Me, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, a.prepend) : E(Ce, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), _("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && T ? E(Ce, {
            key: "content-icon",
            icon: e.icon
          }, null) : E(Me, {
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
              return [((M = a.default) == null ? void 0 : M.call(a)) ?? ce(e.text)];
            }
          })]), !e.icon && A && _("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? E(Me, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, a.append) : E(Ce, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && _("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((B = a.loader) == null ? void 0 : B.call(a)) ?? E(Bo, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[rt, !P.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: h
    };
  }
}), Gc = U({
  start: Boolean,
  end: Boolean,
  icon: ke,
  image: String,
  text: String,
  ...zt(),
  ...ve(),
  ...Et(),
  ...st(),
  ...Gn(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "flat"
  })
}, "VAvatar"), an = ee()({
  name: "VAvatar",
  props: Gc(),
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
    } = Un(e), {
      densityClasses: s
    } = Mt(e), {
      roundedClasses: u
    } = ut(e), {
      sizeClasses: c,
      sizeStyles: d
    } = jn(e);
    return ae(() => E(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? E(Me, {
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
      }) : e.image ? E(xo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? E(Ce, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, $n(!1, "v-avatar")]
    })), {};
  }
}), jc = U({
  text: String,
  onClick: Ke(),
  ...ve(),
  ...He()
}, "VLabel"), cr = ee()({
  name: "VLabel",
  props: jc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => {
      var a;
      return _("label", {
        class: G(["v-label", {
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
  ...ve(),
  ...Et(),
  ...He()
}, "SelectionControlGroup"), zc = U({
  ...Go({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
ee()({
  name: "VSelectionControlGroup",
  props: zc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), i = Nt(), r = R(() => e.id || `v-selection-control-group-${i}`), l = R(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return at(Uo, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Je(() => {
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
    }), ae(() => {
      var s;
      return _("div", {
        class: G(["v-selection-control-group", {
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
  ...ve(),
  ...Go()
}, "VSelectionControl");
function Wc(e) {
  const t = Ve(Uo, void 0), {
    densityClasses: n
  } = Mt(e), a = Ee(e, "modelValue"), i = x(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = x(() => e.falseValue !== void 0 ? e.falseValue : !1), l = x(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = x({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return l.value ? tt(v).some((m) => e.valueComparator(m, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const m = v ? i.value : r.value;
      let h = m;
      l.value && (h = v ? [...tt(a.value), m] : tt(a.value).filter((y) => !e.valueComparator(y, i.value))), t ? t.modelValue.value = h : a.value = h;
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
  } = nt(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = x(() => o.value ? e.trueIcon : e.falseIcon);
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
const tl = ee()({
  name: "VSelectionControl",
  directives: {
    vRipple: rt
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
    } = Wc(e), v = Nt(), m = le(!1), h = le(!1), y = q(), g = R(() => e.id || `input-${v}`), p = R(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function b(P) {
      p.value && (m.value = !0, ua(P.target, ":focus-visible") !== !1 && (h.value = !0));
    }
    function w() {
      m.value = !1, h.value = !1;
    }
    function C(P) {
      P.stopPropagation();
    }
    function k(P) {
      if (!p.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && Ne(() => i.forceUpdate()), o.value = P.target.checked;
    }
    return ae(() => {
      var F, S;
      const P = a.label ? a.label({
        label: e.label,
        props: {
          for: g.value
        }
      }) : e.label, [I, N] = to(n), j = _("input", Z({
        ref: y,
        checked: o.value,
        disabled: !!e.disabled,
        id: g.value,
        onBlur: w,
        onFocus: b,
        onInput: k,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: f.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? o.value : void 0
      }, N), null);
      return _("div", Z({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": m.value,
          "v-selection-control--focus-visible": h.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, I, {
        style: e.style
      }), [_("div", {
        class: G(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [(F = a.default) == null ? void 0 : F.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), je(_("div", {
        class: G(["v-selection-control__input"])
      }, [((S = a.input) == null ? void 0 : S.call(a, {
        model: o,
        textColorClasses: s,
        textColorStyles: u,
        backgroundColorClasses: c,
        backgroundColorStyles: d,
        inputNode: j,
        icon: l.value,
        props: {
          onFocus: b,
          onBlur: w,
          id: g.value
        }
      })) ?? _(fe, null, [l.value && E(Ce, {
        key: "icon",
        icon: l.value
      }, null), j])]), [[rt, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), P && E(cr, {
        for: g.value,
        onClick: C
      }, {
        default: () => [P]
      })]);
    }), {
      isFocused: m,
      input: y
    };
  }
}), qc = U({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: ke,
    default: "$checkboxIndeterminate"
  },
  ...jo({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), Xc = ee()({
  name: "VCheckboxBtn",
  props: qc(),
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
    const l = R(() => a.value ? e.indeterminateIcon : e.falseIcon), o = R(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ae(() => {
      const s = jt(tl.filterProps(e), ["modelValue"]);
      return E(tl, Z(s, {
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), io(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return E(Ce, Z({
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
const Yc = U({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...ve(),
  ...Hn({
    transition: {
      component: So,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Kc = ee()({
  name: "VMessages",
  props: Yc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = x(() => tt(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = pt(() => e.color);
    return ae(() => E(Bt, {
      transition: e.transition,
      tag: "div",
      class: G(["v-messages", i.value, e.class]),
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
}), dr = U({
  focused: Boolean,
  "onUpdate:focused": Ke()
}, "focus");
function fr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ee(e, "focused"), a = R(() => ({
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
const Zc = Symbol.for("vuetify:form");
function Wo(e) {
  const t = Ve(Zc, null);
  return {
    ...t,
    isReadonly: x(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: x(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Qc = Symbol.for("vuetify:rules");
function Jc(e) {
  const t = Ve(Qc, null);
  return t ? t(e) : R(e);
}
const ed = U({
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
  ...dr()
}, "validation");
function td(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Nt();
  const a = Ee(e, "modelValue"), i = x(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Wo(e), l = Jc(() => e.rules), o = q([]), s = le(!0), u = x(() => !!(tt(a.value === "" ? null : a.value).length || tt(i.value === "" ? null : i.value).length)), c = x(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? tt(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = x(() => {
    var k;
    let w = (e.validateOn ?? ((k = r.validateOn) == null ? void 0 : k.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const C = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: C.has("input"),
      blur: C.has("blur") || C.has("input") || C.has("invalid-input"),
      invalidInput: C.has("invalid-input"),
      lazy: C.has("lazy"),
      eager: C.has("eager")
    };
  }), f = x(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = le(!1), m = x(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), h = Fe("validation"), y = x(() => e.name ?? de(n));
  wn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: y.value,
      vm: h,
      validate: b,
      reset: g,
      resetValidation: p
    });
  }), Qe(() => {
    var w;
    (w = r.unregister) == null || w.call(r, y.value);
  }), St(async () => {
    var w;
    d.value.lazy || await b(!d.value.eager), (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    re(i, () => {
      if (i.value != null)
        b();
      else if (e.focused) {
        const w = re(() => e.focused, (C) => {
          C || b(), w();
        });
      }
    });
  }), nn(() => d.value.blur, () => {
    re(() => e.focused, (w) => {
      w || b();
    });
  }), re([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, y.value, f.value, c.value);
  });
  async function g() {
    a.value = null, await Ne(), await p();
  }
  async function p() {
    s.value = !0, d.value.lazy ? o.value = [] : await b(!d.value.eager);
  }
  async function b() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const C = [];
    v.value = !0;
    for (const k of l.value) {
      if (C.length >= Number(e.maxErrors ?? 1))
        break;
      const I = await (typeof k == "function" ? k : () => k)(i.value);
      if (I !== !0) {
        if (I !== !1 && typeof I != "string") {
          console.warn(`${I} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        C.push(I || "");
      }
    }
    return o.value = C, v.value = !1, s.value = w, o.value;
  }
  return {
    errorMessages: c,
    isDirty: u,
    isDisabled: r.isDisabled,
    isReadonly: r.isReadonly,
    isPristine: s,
    isValid: f,
    isValidating: v,
    reset: g,
    resetValidation: p,
    validate: b,
    validationClasses: m
  };
}
const vr = U({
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
  "onClick:prepend": Ke(),
  "onClick:append": Ke(),
  ...ve(),
  ...Et(),
  ...Ea(_t(), ["maxWidth", "minWidth", "width"]),
  ...He(),
  ...ed()
}, "VInput"), Vn = ee()({
  name: "VInput",
  props: {
    ...vr()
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
    } = Mt(e), {
      dimensionStyles: l
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = ot(), {
      InputIcon: u
    } = zo(e), c = Nt(), d = x(() => e.id || `input-${c}`), f = x(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: h,
      isReadonly: y,
      isPristine: g,
      isValid: p,
      isValidating: b,
      reset: w,
      resetValidation: C,
      validate: k,
      validationClasses: P
    } = td(e, "v-input", d), I = x(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: h,
      isReadonly: y,
      isPristine: g,
      isValid: p,
      isValidating: b,
      reset: w,
      resetValidation: C,
      validate: k
    })), N = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), j = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), F = x(() => {
      var S;
      return (S = e.errorMessages) != null && S.length || !g.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ae(() => {
      var M, Q, oe, me;
      const S = !!(a.prepend || e.prependIcon), A = !!(a.append || e.appendIcon), T = F.value.length > 0, B = !e.hideDetails || e.hideDetails === "auto" && (T || !!a.details);
      return _("div", {
        class: G(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, P.value, e.class]),
        style: te([l.value, e.style])
      }, [S && _("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(M = a.prepend) == null ? void 0 : M.call(a, I.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: j.value
      }, null)]), a.default && _("div", {
        class: "v-input__control"
      }, [(Q = a.default) == null ? void 0 : Q.call(a, I.value)]), A && _("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: j.value
      }, null), (oe = a.append) == null ? void 0 : oe.call(a, I.value)]), B && _("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(Kc, {
        active: T,
        messages: F.value
      }, {
        message: a.message
      }), (me = a.details) == null ? void 0 : me.call(a, I.value)])]);
    }), {
      reset: w,
      resetValidation: C,
      validate: k,
      isValid: p,
      errorMessages: v
    };
  }
}), nd = Symbol.for("vuetify:display"), ad = U({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function hr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ve(nd);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const a = x(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), i = R(() => t ? {
    [`${t}--mobile`]: a.value
  } : {});
  return {
    ...n,
    displayClasses: i,
    mobile: a
  };
}
const id = Symbol.for("vuetify:goto");
function rd() {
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
function ld(e) {
  return mr(e) ?? (document.scrollingElement || document.body);
}
function mr(e) {
  return typeof e == "string" ? document.querySelector(e) : Ql(e);
}
function qa(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = mr(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function nl(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", r = Tt((a == null ? void 0 : a.options) ?? rd(), t), l = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : mr(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : ld(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = qa(o, n, l);
  else if (c = qa(o, n, l) - qa(s, n, l), r.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += r.offset, c = sd(s, c, !!l, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(h) {
    const g = (h - f) / r.duration, p = Math.floor(d + (c - d) * u(Ue(g, 0, 1)));
    if (s[i] = p, g >= 1 && Math.abs(p - s[i]) < 10)
      return v(c);
    if (g > 2)
      return Ut("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function od() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Ve(id), {
    isRtl: n
  } = ot();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: R(() => t.rtl.value || n.value)
  };
  async function i(r, l) {
    return nl(r, Tt(e, l), !1, a);
  }
  return i.horizontal = async (r, l) => nl(r, Tt(e, l), !0, a), i;
}
function sd(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - l), u = 0) : (s = 0, u = i - l) : (s = 0, u = r + -o), Ue(t, s, u);
}
function ud(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const r = Bn(i, n), l = qo(i, a, n), o = Bn(i, t), s = Xo(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function cd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = Bn(a, n), r = Xo(a, t), l = Bn(a, t);
  return r - i / 2 + l / 2;
}
function al(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function dd(e, t) {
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
function Bn(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Xo(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const fd = Symbol.for("vuetify:v-slide-group"), Yo = U({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: fd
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
  ...ve(),
  ...ad({
    mobile: null
  }),
  ...$e(),
  ...ir({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), il = ee()({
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
    } = ot(), {
      displayClasses: i,
      mobile: r
    } = hr(e), l = rr(e, e.symbol), o = le(!1), s = le(0), u = le(0), c = le(0), d = x(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = mn(), {
      resizeRef: m,
      contentRect: h
    } = mn(), y = od(), g = x(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), p = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[0]) : -1), b = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Oe) {
      let O = -1;
      re(() => [l.selected.value, v.value, h.value, d.value], () => {
        cancelAnimationFrame(O), O = requestAnimationFrame(() => {
          if (v.value && h.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = h.value[L], o.value = u.value + 1 < c.value;
          }
          if (p.value >= 0 && m.el) {
            const L = m.el.children[b.value];
            C(L, e.centerActive);
          }
        });
      });
    }
    const w = le(!1);
    function C(O, L) {
      let $ = 0;
      L ? $ = cd({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : $ = ud({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), k($);
    }
    function k(O) {
      if (!Oe || !f.el) return;
      const L = Bn(d.value, f.el), $ = qo(d.value, a.value, f.el);
      if (!(al(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(O - $) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: X,
            offsetWidth: W
          } = f.el;
          O = X - W - O;
        }
        d.value ? y.horizontal(O, g.value) : y(O, g.value);
      }
    }
    function P(O) {
      const {
        scrollTop: L,
        scrollLeft: $
      } = O.target;
      s.value = d.value ? $ : L;
    }
    function I(O) {
      if (w.value = !0, !(!o.value || !m.el)) {
        for (const L of O.composedPath())
          for (const $ of m.el.children)
            if ($ === L) {
              C($);
              return;
            }
      }
    }
    function N(O) {
      w.value = !1;
    }
    let j = !1;
    function F(O) {
      var L;
      !j && !w.value && !(O.relatedTarget && ((L = m.el) != null && L.contains(O.relatedTarget))) && B(), j = !1;
    }
    function S() {
      j = !0;
    }
    function A(O) {
      if (!m.el) return;
      function L($) {
        O.preventDefault(), B($);
      }
      d.value ? O.key === "ArrowRight" ? L(a.value ? "prev" : "next") : O.key === "ArrowLeft" && L(a.value ? "next" : "prev") : O.key === "ArrowDown" ? L("next") : O.key === "ArrowUp" && L("prev"), O.key === "Home" ? L("first") : O.key === "End" && L("last");
    }
    function T(O, L) {
      if (!O) return;
      let $ = O;
      do
        $ = $ == null ? void 0 : $[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while ($ != null && $.hasAttribute("disabled"));
      return $;
    }
    function B(O) {
      if (!m.el) return;
      let L;
      if (!O)
        L = An(m.el)[0];
      else if (O === "next") {
        if (L = T(m.el.querySelector(":focus"), O), !L) return B("first");
      } else if (O === "prev") {
        if (L = T(m.el.querySelector(":focus"), O), !L) return B("last");
      } else O === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "next"))) : O === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function M(O) {
      const L = d.value && a.value ? -1 : 1, $ = (O === "prev" ? -L : L) * u.value;
      let K = s.value + $;
      if (d.value && a.value && f.el) {
        const {
          scrollWidth: X,
          offsetWidth: W
        } = f.el;
        K += X - W;
      }
      k(K);
    }
    const Q = x(() => ({
      next: l.next,
      prev: l.prev,
      select: l.select,
      isSelected: l.isSelected
    })), oe = x(() => {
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
    }), me = x(() => Math.abs(s.value) > 1), V = x(() => {
      if (!f.value) return !1;
      const O = al(d.value, f.el), L = dd(d.value, f.el);
      return O - L - Math.abs(s.value) > 1;
    });
    return ae(() => E(e.tag, {
      class: G(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": oe.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: w.value || l.selected.value.length ? -1 : 0,
      onFocus: F
    }, {
      default: () => {
        var O, L, $;
        return [oe.value && _("div", {
          key: "prev",
          class: G(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !me.value
          }]),
          onMousedown: S,
          onClick: () => me.value && M("prev")
        }, [((O = n.prev) == null ? void 0 : O.call(n, Q.value)) ?? E(Xr, null, {
          default: () => [E(Ce, {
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
          onFocusin: I,
          onFocusout: N,
          onKeydown: A
        }, [(L = n.default) == null ? void 0 : L.call(n, Q.value)])]), oe.value && _("div", {
          key: "next",
          class: G(["v-slide-group__next", {
            "v-slide-group__next--disabled": !V.value
          }]),
          onMousedown: S,
          onClick: () => V.value && M("next")
        }, [(($ = n.next) == null ? void 0 : $.call(n, Q.value)) ?? E(Xr, null, {
          default: () => [E(Ce, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: B,
      hasPrev: me,
      hasNext: V
    };
  }
}), Ko = Symbol.for("vuetify:v-chip-group"), vd = U({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...Yo(),
  ...ve(),
  ...ir({
    selectedClass: "v-chip--selected"
  }),
  ...$e(),
  ...He(),
  ...qt({
    variant: "tonal"
  })
}, "VChipGroup");
ee()({
  name: "VChipGroup",
  props: vd(),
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
    } = rr(e, Ko);
    return ln({
      VChip: {
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        filter: R(() => e.filter),
        variant: R(() => e.variant)
      }
    }), ae(() => {
      const u = il.filterProps(e);
      return E(il, Z(u, {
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
const hd = U({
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
  onClick: Ke(),
  onClickOnce: Ke(),
  ...zt(),
  ...ve(),
  ...Et(),
  ...Rt(),
  ...Po(),
  ...st(),
  ...Ba(),
  ...Gn(),
  ...$e({
    tag: "span"
  }),
  ...He(),
  ...qt({
    variant: "tonal"
  })
}, "VChip"), md = ee()({
  name: "VChip",
  directives: {
    vRipple: rt
  },
  props: hd(),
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
    } = Wt(e), {
      densityClasses: o
    } = Mt(e), {
      elevationClasses: s
    } = Dt(e), {
      roundedClasses: u
    } = ut(e), {
      sizeClasses: c
    } = jn(e), {
      themeClasses: d
    } = We(e), f = Ee(e, "modelValue"), v = Ao(e, Ko, !1), m = Va(e, n), h = R(() => e.link !== !1 && m.isLink.value), y = x(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), g = R(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(P) {
        P.preventDefault(), P.stopPropagation(), f.value = !1, a("click:close", P);
      }
    })), {
      colorClasses: p,
      colorStyles: b,
      variantClasses: w
    } = Un(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function C(P) {
      var I;
      a("click", P), y.value && ((I = m.navigate) == null || I.call(m, P), v == null || v.toggle());
    }
    function k(P) {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), C(P));
    }
    return () => {
      var T;
      const P = m.isLink.value ? "a" : e.tag, I = !!(e.appendIcon || e.appendAvatar), N = !!(I || i.append), j = !!(i.close || e.closable), F = !!(i.filter || e.filter) && v, S = !!(e.prependIcon || e.prependAvatar), A = !!(S || i.prepend);
      return f.value && je(E(P, Z({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((T = m.isActive) == null ? void 0 : T.value)
        }, d.value, l.value, p.value, o.value, s.value, u.value, c.value, w.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [b.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: C,
        onKeydown: y.value && !h.value && k
      }, m.linkProps), {
        default: () => {
          var B;
          return [$n(y.value, "v-chip"), F && E(ko, {
            key: "filter"
          }, {
            default: () => [je(_("div", {
              class: "v-chip__filter"
            }, [i.filter ? E(Me, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, i.filter) : E(Ce, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[rn, v.isSelected.value]])]
          }), A && _("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? E(Me, {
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
          }, i.prepend) : _(fe, null, [e.prependIcon && E(Ce, {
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
          }, [((B = i.default) == null ? void 0 : B.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ce(e.text)]), N && _("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? E(Me, {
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
          }, i.append) : _(fe, null, [e.appendIcon && E(Ce, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), j && _("button", Z({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, g.value), [i.close ? E(Me, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, i.close) : E(Ce, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[rt, y.value && e.ripple, null]]);
    };
  }
}), yi = Symbol.for("vuetify:list");
function Zo() {
  const e = Ve(yi, {
    hasPrepend: le(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: le(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return at(yi, t), e;
}
function Qo() {
  return Ve(yi, null);
}
const gr = (e) => {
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
        for (const l of tt(n))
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
  const t = gr(e);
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
        const o = tt(a);
        o.length && (l = t.in(o.slice(0, 1), i, r));
      }
      return l;
    },
    out: (a, i, r) => t.out(a, i, r)
  };
}, gd = (e) => {
  const t = gr(e);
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
}, yd = (e) => {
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
}, bd = {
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
}, pd = {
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
}, yr = (e) => {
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
  const t = yr(e);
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
}, wd = (e) => {
  const t = yr(e);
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
}, Sd = (e) => {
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
        let [m, h] = v;
        return h === "on" && f.push(m), f;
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
}, kd = (e) => {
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
}, On = Symbol.for("vuetify:nested"), as = {
  id: le(),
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
}, Cd = U({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), _d = (e) => {
  let t = !1;
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Ee(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = x(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return gd(e.mandatory);
      case "single-leaf":
        return yd(e.mandatory);
      case "independent":
        return gr(e.mandatory);
      case "single-independent":
      default:
        return Jo(e.mandatory);
    }
  }), l = x(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return Sd(e.mandatory);
      case "leaf":
        return wd(e.mandatory);
      case "independent":
        return yr(e.mandatory);
      case "single-independent":
        return ts(e.mandatory);
      case "trunk":
        return kd(e.mandatory);
      case "classic":
      default:
        return ns(e.mandatory);
    }
  }), o = x(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return pd;
      case "single":
        return bd;
      case "multiple":
      default:
        return es;
    }
  }), s = Ee(e, "activated", e.activated, (m) => r.value.in(m, n.value, a.value), (m) => r.value.out(m, n.value, a.value)), u = Ee(e, "selected", e.selected, (m) => l.value.in(m, n.value, a.value), (m) => l.value.out(m, n.value, a.value));
  Qe(() => {
    t = !0;
  });
  function c(m) {
    const h = [];
    let y = m;
    for (; y != null; )
      h.unshift(y), y = a.value.get(y);
    return h;
  }
  const d = Fe("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: le(),
    root: {
      opened: i,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: x(() => {
        const m = [];
        for (const [h, y] of u.value.entries())
          y === "on" && m.push(h);
        return m;
      }),
      register: (m, h, y) => {
        if (f.has(m)) {
          const g = c(m).map(String).join(" -> "), p = c(h).concat(m).map(String).join(" -> ");
          co(`Multiple nodes with the same ID
	${g}
	${p}`);
          return;
        } else
          f.add(m);
        h && m !== h && a.value.set(m, h), y && n.value.set(m, []), h != null && n.value.set(h, [...n.value.get(h) || [], m]);
      },
      unregister: (m) => {
        if (t) return;
        f.delete(m), n.value.delete(m);
        const h = a.value.get(m);
        if (h) {
          const y = n.value.get(h) ?? [];
          n.value.set(h, y.filter((g) => g !== m));
        }
        a.value.delete(m);
      },
      open: (m, h, y) => {
        d.emit("click:open", {
          id: m,
          value: h,
          path: c(m),
          event: y
        });
        const g = o.value.open({
          id: m,
          value: h,
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        g && (i.value = g);
      },
      openOnSelect: (m, h, y) => {
        const g = o.value.select({
          id: m,
          value: h,
          selected: new Map(u.value),
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        g && (i.value = g);
      },
      select: (m, h, y) => {
        d.emit("click:select", {
          id: m,
          value: h,
          path: c(m),
          event: y
        });
        const g = l.value.select({
          id: m,
          value: h,
          selected: new Map(u.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        g && (u.value = g), v.root.openOnSelect(m, h, y);
      },
      activate: (m, h, y) => {
        if (!e.activatable)
          return v.root.select(m, !0, y);
        d.emit("click:activate", {
          id: m,
          value: h,
          path: c(m),
          event: y
        });
        const g = r.value.activate({
          id: m,
          value: h,
          activated: new Set(s.value),
          children: n.value,
          parents: a.value,
          event: y
        });
        if (g.size !== s.value.size)
          s.value = g;
        else {
          for (const p of g)
            if (!s.value.has(p)) {
              s.value = g;
              return;
            }
          for (const p of s.value)
            if (!g.has(p)) {
              s.value = g;
              return;
            }
        }
      },
      children: n,
      parents: a,
      getPath: c
    }
  };
  return at(On, v), v.root;
}, is = (e, t) => {
  const n = Ve(On, as), a = Symbol("nested item"), i = x(() => Lt(e) ?? a), r = {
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
  }), Qe(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && at(On, r), r;
}, xd = () => {
  const e = Ve(On, as);
  at(On, {
    ...e,
    isGroupActivator: !0
  });
}, Ed = Ct({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return xd(), () => {
      var a;
      return (a = n.default) == null ? void 0 : a.call(n);
    };
  }
}), Pd = U({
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
  ...ve(),
  ...$e()
}, "VListGroup"), rl = ee()({
  name: "VListGroup",
  props: Pd(),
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
    } = mc();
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
    return ae(() => E(e.tag, {
      class: G(["v-list-group", {
        "v-list-group--prepend": o == null ? void 0 : o.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": a.value
      }, e.class]),
      style: te(e.style)
    }, {
      default: () => [n.activator && E(Me, {
        defaults: f.value
      }, {
        default: () => [E(Ed, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: a.value
          })]
        })]
      }), E(Bt, {
        transition: {
          component: cc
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
}), Ad = U({
  opacity: [Number, String],
  ...ve(),
  ...$e()
}, "VListItemSubtitle"), Id = ee()({
  name: "VListItemSubtitle",
  props: Ad(),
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
}), Td = Pa("v-list-item-title"), Vd = U({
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
  onClick: Ke(),
  onClickOnce: Ke(),
  ...zt(),
  ...ve(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...st(),
  ...Ba(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "text"
  })
}, "VListItem"), Ln = ee()({
  name: "VListItem",
  directives: {
    vRipple: rt
  },
  props: Vd(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const r = Va(e, n), l = x(() => e.value === void 0 ? r.href.value : e.value), {
      activate: o,
      isActivated: s,
      select: u,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: m,
      parent: h,
      openOnSelect: y,
      id: g
    } = is(l, !1), p = Qo(), b = x(() => {
      var K;
      return e.active !== !1 && (e.active || ((K = r.isActive) == null ? void 0 : K.value) || (m.activatable.value ? s.value : d.value));
    }), w = R(() => e.link !== !1 && r.isLink.value), C = x(() => !!p && (m.selectable.value || m.activatable.value || e.value != null)), k = x(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || C.value)), P = R(() => e.rounded || e.nav), I = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: b.value ? I.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    re(() => {
      var K;
      return (K = r.isActive) == null ? void 0 : K.value;
    }, (K) => {
      K && j();
    }), wn(() => {
      var K;
      (K = r.isActive) != null && K.value && j();
    });
    function j() {
      h.value != null && m.open(h.value, !0), y(!0);
    }
    const {
      themeClasses: F
    } = We(e), {
      borderClasses: S
    } = Wt(e), {
      colorClasses: A,
      colorStyles: T,
      variantClasses: B
    } = Un(N), {
      densityClasses: M
    } = Mt(e), {
      dimensionStyles: Q
    } = xt(e), {
      elevationClasses: oe
    } = Dt(e), {
      roundedClasses: me
    } = ut(P), V = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = x(() => ({
      isActive: b.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(K) {
      var X, W;
      i("click", K), !["INPUT", "TEXTAREA"].includes((X = K.target) == null ? void 0 : X.tagName) && k.value && ((W = r.navigate) == null || W.call(r, K), !v && (m.activatable.value ? o(!s.value, K) : (m.selectable.value || e.value != null) && u(!d.value, K)));
    }
    function $(K) {
      const X = K.target;
      ["INPUT", "TEXTAREA"].includes(X.tagName) || (K.key === "Enter" || K.key === " ") && (K.preventDefault(), K.target.dispatchEvent(new MouseEvent("click", K)));
    }
    return ae(() => {
      const K = w.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, z = !!(e.appendAvatar || e.appendIcon), ue = !!(z || a.append), ge = !!(e.prependAvatar || e.prependIcon), Be = !!(ge || a.prepend);
      return p == null || p.updateHasPrepend(Be), e.activeColor && Uu("active-color", ["color", "base-color"]), je(E(K, Z({
        class: ["v-list-item", {
          "v-list-item--active": b.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Be && (p == null ? void 0 : p.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && b.value
        }, F.value, S.value, A.value, M.value, oe.value, V.value, me.value, B.value, e.class],
        style: [T.value, Q.value, e.style],
        tabindex: k.value ? p ? -2 : 0 : void 0,
        "aria-selected": C.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : b.value : void 0,
        onClick: L,
        onKeydown: k.value && !w.value && $
      }, r.linkProps), {
        default: () => {
          var _e;
          return [$n(k.value || b.value, "v-list-item"), Be && _("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? E(Me, {
            key: "prepend-defaults",
            disabled: !ge,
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
              var ye;
              return [(ye = a.prepend) == null ? void 0 : ye.call(a, O.value)];
            }
          }) : _(fe, null, [e.prependAvatar && E(an, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && E(Ce, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)]), _("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [X && E(Td, {
            key: "title"
          }, {
            default: () => {
              var ye;
              return [((ye = a.title) == null ? void 0 : ye.call(a, {
                title: e.title
              })) ?? ce(e.title)];
            }
          }), W && E(Id, {
            key: "subtitle"
          }, {
            default: () => {
              var ye;
              return [((ye = a.subtitle) == null ? void 0 : ye.call(a, {
                subtitle: e.subtitle
              })) ?? ce(e.subtitle)];
            }
          }), (_e = a.default) == null ? void 0 : _e.call(a, O.value)]), ue && _("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? E(Me, {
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
              var ye;
              return [(ye = a.append) == null ? void 0 : ye.call(a, O.value)];
            }
          }) : _(fe, null, [e.appendIcon && E(Ce, {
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
      }), [[rt, k.value && e.ripple]]);
    }), {
      activate: o,
      isActivated: s,
      isGroupActivator: v,
      isSelected: d,
      list: p,
      select: u,
      root: m,
      id: g,
      link: r
    };
  }
}), Bd = U({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ve(),
  ...$e()
}, "VListSubheader"), Od = ee()({
  name: "VListSubheader",
  props: Bd(),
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
          return [r && _("div", {
            class: "v-list-subheader__text"
          }, [((l = n.default) == null ? void 0 : l.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), Ld = U({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ve(),
  ...He()
}, "VDivider"), Nd = ee()({
  name: "VDivider",
  props: Ld(),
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
      return e.length && (s[e.vertical ? "height" : "width"] = ne(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = ne(e.thickness)), s;
    });
    return ae(() => {
      const s = _("hr", {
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
      return a.default ? _("div", {
        class: G(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [s, _("div", {
        class: "v-divider__content"
      }, [a.default()]), s]) : s;
    }), {};
  }
}), Rd = U({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), rs = ee()({
  name: "VListChildren",
  props: Rd(),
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
          })) ?? E(Nd, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? E(Od, o, null);
        const c = {
          subtitle: n.subtitle ? (m) => {
            var h;
            return (h = n.subtitle) == null ? void 0 : h.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          prepend: n.prepend ? (m) => {
            var h;
            return (h = n.prepend) == null ? void 0 : h.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          append: n.append ? (m) => {
            var h;
            return (h = n.append) == null ? void 0 : h.call(n, {
              ...m,
              item: u
            });
          } : void 0,
          title: n.title ? (m) => {
            var h;
            return (h = n.title) == null ? void 0 : h.call(n, {
              ...m,
              item: u
            });
          } : void 0
        }, d = rl.filterProps(o);
        return l ? E(rl, Z({
          value: o == null ? void 0 : o.value
        }, d), {
          activator: (m) => {
            let {
              props: h
            } = m;
            const y = {
              ...o,
              ...h,
              value: e.returnObject ? u : o.value
            };
            return n.header ? n.header({
              props: y
            }) : E(Ln, y, c);
          },
          default: () => E(rs, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(Ln, Z(o, {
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
function bi(e, t) {
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? jt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), l = {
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
  const n = Ea(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(bi(n, i));
  return a;
}
function Dd(e) {
  const t = x(() => os(e, e.items)), n = x(() => t.value.some((o) => o.value === null)), a = le(/* @__PURE__ */ new Map()), i = le([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (oo(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function r(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || dt, h = Ea(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const g of o) {
      if (!d && g === null) continue;
      if (f && typeof g == "string") {
        y.push(bi(h, g));
        continue;
      }
      const p = s.get(g);
      if (v || !p) {
        for (const b of v ? u : c)
          if (m(g, b.value)) {
            y.push(b);
            continue e;
          }
        y.push(bi(h, g));
        continue;
      }
      y.push(...p);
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
function Md(e, t) {
  const n = ht(t, e.itemType, "item"), a = oo(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), r = ht(t, e.itemChildren), l = e.itemProps === !0 ? jt(t, ["children"]) : ht(t, e.itemProps), o = {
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
    n.push(Md(e, a));
  return n;
}
function Fd(e) {
  return {
    items: x(() => ss(e, e.items))
  };
}
const Hd = U({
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
  "onClick:open": Ke(),
  "onClick:select": Ke(),
  "onUpdate:opened": Ke(),
  ...Cd({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...zt(),
  ...ve(),
  ...Et(),
  ..._t(),
  ...Rt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...ls(),
  ...st(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "text"
  })
}, "VList"), us = ee()({
  name: "VList",
  props: Hd(),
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
    } = Fd(e), {
      themeClasses: i
    } = We(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: l
    } = nt(() => e.bgColor), {
      borderClasses: o
    } = Wt(e), {
      densityClasses: s
    } = Mt(e), {
      dimensionStyles: u
    } = xt(e), {
      elevationClasses: c
    } = Dt(e), {
      roundedClasses: d
    } = ut(e), {
      children: f,
      open: v,
      parents: m,
      select: h,
      getPath: y
    } = _d(e), g = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), p = R(() => e.activeColor), b = R(() => e.baseColor), w = R(() => e.color);
    Zo(), ln({
      VListGroup: {
        activeColor: p,
        baseColor: b,
        color: w,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: p,
        baseColor: b,
        color: w,
        density: R(() => e.density),
        disabled: R(() => e.disabled),
        lines: R(() => e.lines),
        nav: R(() => e.nav),
        slim: R(() => e.slim),
        variant: R(() => e.variant)
      }
    });
    const C = le(!1), k = q();
    function P(A) {
      C.value = !0;
    }
    function I(A) {
      C.value = !1;
    }
    function N(A) {
      var T;
      !C.value && !(A.relatedTarget && ((T = k.value) != null && T.contains(A.relatedTarget))) && S();
    }
    function j(A) {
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
      C.value = !0;
    }
    function S(A) {
      if (k.value)
        return Pn(k.value, A);
    }
    return ae(() => E(e.tag, {
      ref: k,
      class: G(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, i.value, r.value, o.value, s.value, c.value, g.value, d.value, e.class]),
      style: te([l.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: P,
      onFocusout: I,
      onFocus: N,
      onKeydown: j,
      onMousedown: F
    }, {
      default: () => [E(rs, {
        items: a.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: h,
      focus: S,
      children: f,
      parents: m,
      getPath: y
    };
  }
});
function Xa(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function $d(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function ll(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: a
    } = e, i = a === "left" ? 0 : a === "center" ? t.width / 2 : a === "right" ? t.width : a, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return Xa({
      x: i,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, r = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return Xa({
      x: i,
      y: r
    }, t);
  }
  return Xa({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const cs = {
  static: jd,
  // specific viewport position, usually centered
  connected: Wd
  // connected to a certain element
}, Ud = U({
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
function Gd(e, t) {
  const n = q({}), a = q();
  Oe && nn(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    re(() => e.locationStrategy, o), Je(() => {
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
function jd() {
}
function zd(e, t) {
  const n = Qi(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Wd(e, t, n) {
  (Array.isArray(e.target.value) || rc(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: i,
    preferredOrigin: r
  } = Zi(() => {
    const g = di(t.location, e.isRtl.value), p = t.origin === "overlap" ? g : t.origin === "auto" ? Ga(g) : di(t.origin, e.isRtl.value);
    return g.side === p.side && g.align === ja(p).align ? {
      preferredAnchor: Br(g),
      preferredOrigin: Br(p)
    } : {
      preferredAnchor: g,
      preferredOrigin: p
    };
  }), [l, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((g) => x(() => {
    const p = parseFloat(t[g]);
    return isNaN(p) ? 1 / 0 : p;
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
  const v = new Eu(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((p) => {
      p !== f && v.clear(), requestAnimationFrame((b) => {
        f = b;
      });
    }), v.isFull) {
      const p = v.values();
      if (dt(p.at(-1), p.at(-3)))
        return;
    }
    const g = y();
    g && v.push(g.flipped);
  });
  re([e.target, e.contentEl], (g, p) => {
    let [b, w] = g, [C, k] = p;
    C && !Array.isArray(C) && m.unobserve(C), b && !Array.isArray(b) && m.observe(b), k && m.unobserve(k), w && m.observe(w);
  }, {
    immediate: !0
  }), Je(() => {
    m.disconnect();
  });
  let h = new yt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function y() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (h = uo(e.target.value));
    const g = zd(e.contentEl.value, e.isRtl.value), p = va(e.contentEl.value), b = 12;
    p.length || (p.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (g.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), g.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = p.reduce((A, T) => {
      const B = Bu(T);
      return A ? new yt({
        x: Math.max(A.left, B.left),
        y: Math.max(A.top, B.top),
        width: Math.min(A.right, B.right) - Math.max(A.left, B.left),
        height: Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top)
      }) : B;
    }, void 0);
    w.x += b, w.y += b, w.width -= b * 2, w.height -= b * 2;
    let C = {
      anchor: i.value,
      origin: r.value
    };
    function k(A) {
      const T = new yt(g), B = ll(A.anchor, h), M = ll(A.origin, T);
      let {
        x: Q,
        y: oe
      } = $d(B, M);
      switch (A.anchor.side) {
        case "top":
          oe -= c.value[0];
          break;
        case "bottom":
          oe += c.value[0];
          break;
        case "left":
          Q -= c.value[0];
          break;
        case "right":
          Q += c.value[0];
          break;
      }
      switch (A.anchor.align) {
        case "top":
          oe -= c.value[1];
          break;
        case "bottom":
          oe += c.value[1];
          break;
        case "left":
          Q -= c.value[1];
          break;
        case "right":
          Q += c.value[1];
          break;
      }
      return T.x += Q, T.y += oe, T.width = Math.min(T.width, s.value), T.height = Math.min(T.height, u.value), {
        overflows: Lr(T, w),
        x: Q,
        y: oe
      };
    }
    let P = 0, I = 0;
    const N = {
      x: 0,
      y: 0
    }, j = {
      x: !1,
      y: !1
    };
    let F = -1;
    for (; ; ) {
      if (F++ > 10) {
        co("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: A,
        y: T,
        overflows: B
      } = k(C);
      P += A, I += T, g.x += A, g.y += T;
      {
        const M = Or(C.anchor), Q = B.x.before || B.x.after, oe = B.y.before || B.y.after;
        let me = !1;
        if (["x", "y"].forEach((V) => {
          if (V === "x" && Q && !j.x || V === "y" && oe && !j.y) {
            const O = {
              anchor: {
                ...C.anchor
              },
              origin: {
                ...C.origin
              }
            }, L = V === "x" ? M === "y" ? ja : Ga : M === "y" ? Ga : ja;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: $
            } = k(O);
            ($[V].before <= B[V].before && $[V].after <= B[V].after || $[V].before + $[V].after < (B[V].before + B[V].after) / 2) && (C = O, me = j[V] = !0);
          }
        }), me) continue;
      }
      B.x.before && (P += B.x.before, g.x += B.x.before), B.x.after && (P -= B.x.after, g.x -= B.x.after), B.y.before && (I += B.y.before, g.y += B.y.before), B.y.after && (I -= B.y.after, g.y -= B.y.after);
      {
        const M = Lr(g, w);
        N.x = w.width - M.x.before - M.x.after, N.y = w.height - M.y.before - M.y.after, P += M.x.before, g.x += M.x.before, I += M.y.before, g.y += M.y.before;
      }
      break;
    }
    const S = Or(C.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${C.anchor.side} ${C.anchor.align}`,
      transformOrigin: `${C.origin.side} ${C.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ne(Ya(I)),
      left: e.isRtl.value ? void 0 : ne(Ya(P)),
      right: e.isRtl.value ? ne(Ya(-P)) : void 0,
      minWidth: ne(S === "y" ? Math.min(l.value, h.width) : l.value),
      maxWidth: ne(ol(Ue(N.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ne(ol(Ue(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: g,
      flipped: j
    };
  }
  return re(() => [i.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => y()), Ne(() => {
    const g = y();
    if (!g) return;
    const {
      available: p,
      contentBox: b
    } = g;
    b.height > p.y && requestAnimationFrame(() => {
      y(), requestAnimationFrame(() => {
        y();
      });
    });
  }), {
    updateLocation: y
  };
}
function Ya(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function ol(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let pi = !0;
const ga = [];
function qd(e) {
  !pi || ga.length ? (ga.push(e), wi()) : (pi = !1, e(), wi());
}
let sl = -1;
function wi() {
  cancelAnimationFrame(sl), sl = requestAnimationFrame(() => {
    const e = ga.shift();
    e && e(), ga.length ? wi() : pi = !0;
  });
}
const na = {
  none: null,
  close: Kd,
  block: Zd,
  reposition: Qd
}, Xd = U({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in na
  }
}, "VOverlay-scroll-strategies");
function Yd(e, t) {
  if (!Oe) return;
  let n;
  vt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Wi(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = na[e.scrollStrategy]) == null || a.call(na, t, e, n);
    }));
  }), Je(() => {
    n == null || n.stop();
  });
}
function Kd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  ds(e.targetEl.value ?? e.contentEl.value, t);
}
function Zd(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...va(e.targetEl.value, t.contained ? n : void 0), ...va(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => tr(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ne(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ne(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ne(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Je(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Qd(e, t, n) {
  let a = !1, i = -1, r = -1;
  function l(o) {
    qd(() => {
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
  }), Je(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(i);
  });
}
function ds(e, t) {
  const n = [document, ...va(e)];
  n.forEach((a) => {
    a.addEventListener("scroll", t, {
      passive: !0
    });
  }), Je(() => {
    n.forEach((a) => {
      a.removeEventListener("scroll", t);
    });
  });
}
const Si = Symbol.for("vuetify:v-menu"), Jd = U({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function ef(e, t) {
  let n = () => {
  };
  function a(l) {
    n == null || n();
    const o = Number(l ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = Au(o, () => {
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
const tf = U({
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
  ...Jd()
}, "VOverlay-activator");
function nf(e, t) {
  let {
    isActive: n,
    isTop: a,
    contentEl: i
  } = t;
  const r = Fe("useActivator"), l = q();
  let o = !1, s = !1, u = !0;
  const c = x(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = x(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = ef(e, (I) => {
    I === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== I && (u = !0), n.value = I);
  }), m = q(), h = {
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
      ua(I.target, ":focus-visible") !== !1 && (s = !0, I.stopPropagation(), l.value = I.currentTarget || I.target, f());
    },
    onBlur: (I) => {
      s = !1, I.stopPropagation(), v();
    }
  }, y = x(() => {
    const I = {};
    return d.value && (I.onClick = h.onClick), e.openOnHover && (I.onMouseenter = h.onMouseenter, I.onMouseleave = h.onMouseleave), c.value && (I.onFocus = h.onFocus, I.onBlur = h.onBlur), I;
  }), g = x(() => {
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
      const N = Ve(Si, null);
      I.onClick = () => {
        n.value = !1, N == null || N.closeParents();
      };
    }
    return I;
  }), p = x(() => {
    const I = {};
    return e.openOnHover && (I.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, I.onMouseleave = () => {
      o = !1, v();
    }), I;
  });
  re(a, (I) => {
    var N;
    I && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((N = i.value) != null && N.contains(document.activeElement)) && (n.value = !1);
  }), re(n, (I) => {
    I || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const b = ca();
  vt(() => {
    b.value && Ne(() => {
      l.value = b.el;
    });
  });
  const w = ca(), C = x(() => e.target === "cursor" && m.value ? m.value : w.value ? w.el : fs(e.target, r) || l.value), k = x(() => Array.isArray(C.value) ? void 0 : C.value);
  let P;
  return re(() => !!e.activator, (I) => {
    I && Oe ? (P = Wi(), P.run(() => {
      af(e, r, {
        activatorEl: l,
        activatorEvents: y
      });
    })) : P && P.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Je(() => {
    P == null || P.stop();
  }), {
    activatorEl: l,
    activatorRef: b,
    target: C,
    targetEl: k,
    targetRef: w,
    activatorEvents: y,
    contentEvents: g,
    scrimEvents: p
  };
}
function af(e, t, n) {
  let {
    activatorEl: a,
    activatorEvents: i
  } = n;
  re(() => e.activator, (s, u) => {
    if (u && s !== u) {
      const c = o(u);
      c && l(c);
    }
    s && Ne(() => r());
  }, {
    immediate: !0
  }), re(() => e.activatorProps, () => {
    r();
  }), Je(() => {
    l();
  });
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Ou(s, Z(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Lu(s, Z(i.value, u));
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
function rf() {
  if (!Oe) return le(!1);
  const {
    ssr: e
  } = hr();
  if (e) {
    const t = le(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return le(!0);
}
const lf = U({
  eager: Boolean
}, "lazy");
function of(e, t) {
  const n = le(!1), a = R(() => n.value || e.eager || t.value);
  re(t, () => n.value = !0);
  function i() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: a,
    onAfterLeave: i
  };
}
function Oa() {
  const t = Fe("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const ul = Symbol.for("vuetify:stack"), _n = en([]);
function sf(e, t, n) {
  const a = Fe("useStack"), i = !n, r = Ve(ul, void 0), l = en({
    activeChildren: /* @__PURE__ */ new Set()
  });
  at(ul, l);
  const o = le(Number(Lt(t)));
  nn(e, () => {
    var d;
    const c = (d = _n.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Lt(t)), i && _n.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Je(() => {
      if (i) {
        const f = Le(_n).findIndex((v) => v[0] === a.uid);
        _n.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = le(!0);
  i && vt(() => {
    var d;
    const c = ((d = _n.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = R(() => !l.activeChildren.size);
  return {
    globalTop: zi(s),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: o.value
    }))
  };
}
function uf(e) {
  return {
    teleportTarget: x(() => {
      const n = e();
      if (n === !0 || !Oe) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        _a(`Unable to locate target ${n}`);
        return;
      }
      let i = [...a.children].find((r) => r.matches(".v-overlay-container"));
      return i || (i = document.createElement("div"), i.className = "v-overlay-container", a.appendChild(i)), i;
    })
  };
}
function cf() {
  return !0;
}
function vs(e, t, n) {
  if (!e || hs(e, n) === !1) return !1;
  const a = go(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((r) => r == null ? void 0 : r.contains(e.target));
}
function hs(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || cf)(e);
}
function df(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && vs(e, t, n) && setTimeout(() => {
    hs(e, n) && a && a(e);
  }, 0);
}
function cl(e, t) {
  const n = go(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const dl = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => df(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = vs(i, e, t);
    };
    cl(e, (i) => {
      i.addEventListener("click", n, !0), i.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: a
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (cl(e, (n) => {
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
function ff(e) {
  const {
    modelValue: t,
    color: n,
    ...a
  } = e;
  return E(tn, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && _("div", Z({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const La = U({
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
  ...tf(),
  ...ve(),
  ..._t(),
  ...lf(),
  ...Ud(),
  ...Xd(),
  ...He(),
  ...Hn()
}, "VOverlay"), gn = ee()({
  name: "VOverlay",
  directives: {
    vClickOutside: dl
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...La()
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
    const r = Fe("VOverlay"), l = q(), o = q(), s = q(), u = Ee(e, "modelValue"), c = x({
      get: () => u.value,
      set: (z) => {
        z && e.disabled || (u.value = z);
      }
    }), {
      themeClasses: d
    } = We(e), {
      rtlClasses: f,
      isRtl: v
    } = ot(), {
      hasContent: m,
      onAfterLeave: h
    } = of(e, c), y = nt(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: g,
      localTop: p,
      stackStyles: b
    } = sf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: C,
      target: k,
      targetEl: P,
      targetRef: I,
      activatorEvents: N,
      contentEvents: j,
      scrimEvents: F
    } = nf(e, {
      isActive: c,
      isTop: p,
      contentEl: s
    }), {
      teleportTarget: S
    } = uf(() => {
      var ge, Be, _e;
      const z = e.attach || e.contained;
      if (z) return z;
      const ue = ((ge = w == null ? void 0 : w.value) == null ? void 0 : ge.getRootNode()) || ((_e = (Be = r.proxy) == null ? void 0 : Be.$el) == null ? void 0 : _e.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: A
    } = xt(e), T = rf(), {
      scopeId: B
    } = Oa();
    re(() => e.disabled, (z) => {
      z && (c.value = !1);
    });
    const {
      contentStyles: M,
      updateLocation: Q
    } = Gd(e, {
      isRtl: v,
      contentEl: s,
      target: k,
      isActive: c
    });
    Yd(e, {
      root: l,
      contentEl: s,
      targetEl: P,
      isActive: c,
      updateLocation: Q
    });
    function oe(z) {
      i("click:outside", z), e.persistent ? K() : c.value = !1;
    }
    function me(z) {
      return c.value && g.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || z.target === o.value || z instanceof MouseEvent && z.shadowTarget === o.value);
    }
    Oe && re(c, (z) => {
      z ? window.addEventListener("keydown", V) : window.removeEventListener("keydown", V);
    }, {
      immediate: !0
    }), Qe(() => {
      Oe && window.removeEventListener("keydown", V);
    });
    function V(z) {
      var ue, ge, Be;
      z.key === "Escape" && g.value && ((ue = s.value) != null && ue.contains(document.activeElement) || i("keydown", z), e.persistent ? K() : (c.value = !1, (ge = s.value) != null && ge.contains(document.activeElement) && ((Be = w.value) == null || Be.focus())));
    }
    function O(z) {
      z.key === "Escape" && !g.value || i("keydown", z);
    }
    const L = Lc();
    nn(() => e.closeOnBack, () => {
      Nc(L, (z) => {
        g.value && c.value ? (z(!1), e.persistent ? K() : c.value = !1) : z();
      });
    });
    const $ = q();
    re(() => c.value && (e.absolute || e.contained) && S.value == null, (z) => {
      if (z) {
        const ue = yo(l.value);
        ue && ue !== document.scrollingElement && ($.value = ue.scrollTop);
      }
    });
    function K() {
      e.noClickAnimation || s.value && fn(s.value, [{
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
      h(), i("afterLeave");
    }
    return ae(() => {
      var z;
      return _(fe, null, [(z = n.activator) == null ? void 0 : z.call(n, {
        isActive: c.value,
        targetRef: I,
        props: Z({
          ref: C
        }, N.value, e.activatorProps)
      }), T.value && m.value && E(gu, {
        disabled: !S.value,
        to: S.value
      }, {
        default: () => [_("div", Z({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [b.value, {
            "--v-overlay-opacity": e.opacity,
            top: ne($.value)
          }, e.style],
          ref: l,
          onKeydown: O
        }, B, a), [E(ff, Z({
          color: y,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, F.value), null), E(Bt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: k.value,
          onAfterEnter: X,
          onAfterLeave: W
        }, {
          default: () => {
            var ue;
            return [je(_("div", Z({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [A.value, M.value]
            }, j.value, e.contentProps), [(ue = n.default) == null ? void 0 : ue.call(n, {
              isActive: c
            })]), [[rn, c.value], [dl, {
              handler: oe,
              closeConditional: me,
              include: () => [w.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: w,
      scrimEl: o,
      target: k,
      animateClick: K,
      contentEl: s,
      globalTop: g,
      localTop: p,
      updateLocation: Q
    };
  }
}), Ka = Symbol("Forwarded refs");
function Za(e, t) {
  let n = e;
  for (; n; ) {
    const a = Reflect.getOwnPropertyDescriptor(n, t);
    if (a) return a;
    n = Object.getPrototypeOf(n);
  }
}
function zn(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[Ka] = n, new Proxy(e, {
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
          const u = Za(s.value, r) ?? ("_" in s.value ? Za((o = s.value._) == null ? void 0 : o.setupState, r) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Ka];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Za(d.value, r);
            if (f) return f;
            const v = d.value && d.value[Ka];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const vf = U({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...jt(La({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: nr
    }
  }), ["absolute"])
}, "VMenu"), Wn = ee()({
  name: "VMenu",
  props: vf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      scopeId: i
    } = Oa(), {
      isRtl: r
    } = ot(), l = Nt(), o = R(() => e.id || `v-menu-${l}`), s = q(), u = Ve(Si, null), c = le(/* @__PURE__ */ new Set());
    at(Si, {
      register() {
        c.value.add(l);
      },
      unregister() {
        c.value.delete(l);
      },
      closeParents(y) {
        setTimeout(() => {
          var g;
          !c.value.size && !e.persistent && (y == null || (g = s.value) != null && g.contentEl && !Iu(y, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), Qe(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), yu(() => a.value = !1);
    async function d(y) {
      var b, w, C;
      const g = y.relatedTarget, p = y.target;
      await Ne(), a.value && g !== p && ((b = s.value) != null && b.contentEl) && // We're the topmost menu
      ((w = s.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(p) && // It isn't inside the menu body
      !s.value.contentEl.contains(p) && ((C = An(s.value.contentEl)[0]) == null || C.focus());
    }
    re(a, (y) => {
      y ? (u == null || u.register(), Oe && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Oe && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(y) {
      u == null || u.closeParents(y);
    }
    function v(y) {
      var g, p, b, w, C;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), ro(An((g = s.value) == null ? void 0 : g.contentEl, !1), y.shiftKey ? "prev" : "next", (P) => P.tabIndex >= 0) || (a.value = !1, (b = (p = s.value) == null ? void 0 : p.activatorEl) == null || b.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (C = (w = s.value) == null ? void 0 : w.activatorEl) == null || C.focus());
    }
    function m(y) {
      var p;
      if (e.disabled) return;
      const g = (p = s.value) == null ? void 0 : p.contentEl;
      g && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), Pn(g, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), Pn(g, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), Pn(g, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => m(y))));
    }
    const h = x(() => Z({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ae(() => {
      const y = gn.filterProps(e);
      return E(gn, Z({
        ref: s,
        id: o.value,
        class: ["v-menu", e.class],
        style: e.style
      }, y, {
        modelValue: a.value,
        "onUpdate:modelValue": (g) => a.value = g,
        absolute: !0,
        activatorProps: h.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, i), {
        activator: n.activator,
        default: function() {
          for (var g = arguments.length, p = new Array(g), b = 0; b < g; b++)
            p[b] = arguments[b];
          return E(Me, {
            root: "VMenu"
          }, {
            default: () => {
              var w;
              return [(w = n.default) == null ? void 0 : w.call(n, ...p)];
            }
          });
        }
      });
    }), zn({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), hf = U({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...ve(),
  ...Hn({
    transition: {
      component: So
    }
  })
}, "VCounter"), mf = ee()({
  name: "VCounter",
  functional: !0,
  props: hf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ae(() => E(Bt, {
      transition: e.transition
    }, {
      default: () => [je(_("div", {
        class: G(["v-counter", {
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
}), gf = U({
  floating: Boolean,
  ...ve()
}, "VFieldLabel"), Jn = ee()({
  name: "VFieldLabel",
  props: gf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(cr, {
      class: G(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), yf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], ms = U({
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
    validator: (e) => yf.includes(e)
  },
  "onClick:clear": Ke(),
  "onClick:appendInner": Ke(),
  "onClick:prependInner": Ke(),
  ...ve(),
  ...lr(),
  ...st(),
  ...He()
}, "VField"), fl = ee()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...dr(),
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
    } = or(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = fr(e), {
      InputIcon: d
    } = zo(e), {
      roundedClasses: f
    } = ut(e), {
      rtlClasses: v
    } = ot(), m = R(() => e.dirty || e.active), h = R(() => !!(e.label || i.label)), y = R(() => !e.singleLine && h.value), g = Nt(), p = x(() => e.id || `input-${g}`), b = R(() => `${p.value}-messages`), w = q(), C = q(), k = q(), P = x(() => ["plain", "underlined"].includes(e.variant)), I = x(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), N = x(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? I.value : e.iconColor;
    }), {
      backgroundColorClasses: j,
      backgroundColorStyles: F
    } = nt(() => e.bgColor), {
      textColorClasses: S,
      textColorStyles: A
    } = pt(I);
    re(m, (M) => {
      if (y.value) {
        const Q = w.value.$el, oe = C.value.$el;
        requestAnimationFrame(() => {
          const me = Qi(Q), V = oe.getBoundingClientRect(), O = V.x - me.x, L = V.y - me.y - (me.height / 2 - V.height / 2), $ = V.width / 0.75, K = Math.abs($ - me.width) > 1 ? {
            maxWidth: ne($)
          } : void 0, X = getComputedStyle(Q), W = getComputedStyle(oe), z = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), ge = W.getPropertyValue("color");
          Q.style.visibility = "visible", oe.style.visibility = "hidden", fn(Q, {
            transform: `translate(${O}px, ${L}px) scale(${ue})`,
            color: ge,
            ...K
          }, {
            duration: z,
            easing: fa,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            Q.style.removeProperty("visibility"), oe.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const T = x(() => ({
      isActive: m,
      isFocused: s,
      controlRef: k,
      blur: c,
      focus: u
    }));
    function B(M) {
      M.target !== document.activeElement && M.preventDefault();
    }
    return ae(() => {
      var O, L, $;
      const M = e.variant === "outlined", Q = !!(i["prepend-inner"] || e.prependInnerIcon), oe = !!(e.clearable || i.clear) && !e.disabled, me = !!(i["append-inner"] || e.appendInnerIcon || oe), V = () => i.label ? i.label({
        ...T.value,
        label: e.label,
        props: {
          for: p.value
        }
      }) : e.label;
      return _("div", Z({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": me,
          "v-field--center-affix": e.centerAffix ?? !P.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": Q,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !V(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, j.value, o.value, l.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: B
      }, n), [_("div", {
        class: "v-field__overlay"
      }, null), E(Oo, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: i.loader
      }), Q && _("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && E(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: N.value
      }, null), (O = i["prepend-inner"]) == null ? void 0 : O.call(i, T.value)]), _("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(Jn, {
        key: "floating-label",
        ref: C,
        class: G([S.value]),
        floating: !0,
        for: p.value,
        style: te(A.value)
      }, {
        default: () => [V()]
      }), h.value && E(Jn, {
        key: "label",
        ref: w,
        for: p.value
      }, {
        default: () => [V()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...T.value,
        props: {
          id: p.value,
          class: "v-field__input",
          "aria-describedby": b.value
        },
        focus: u,
        blur: c
      })) ?? _("div", {
        id: p.value,
        class: "v-field__input",
        "aria-describedby": b.value
      }, null)]), oe && E(ko, {
        key: "clear"
      }, {
        default: () => [je(_("div", {
          class: "v-field__clearable",
          onMousedown: (K) => {
            K.preventDefault(), K.stopPropagation();
          }
        }, [E(Me, {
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
      }), me && _("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [($ = i["append-inner"]) == null ? void 0 : $.call(i, T.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), _("div", {
        class: G(["v-field__outline", S.value]),
        style: te(A.value)
      }, [M && _(fe, null, [_("div", {
        class: "v-field__outline__start"
      }, null), y.value && _("div", {
        class: "v-field__outline__notch"
      }, [E(Jn, {
        ref: C,
        floating: !0,
        for: p.value
      }, {
        default: () => [V()]
      })]), _("div", {
        class: "v-field__outline__end"
      }, null)]), P.value && y.value && E(Jn, {
        ref: C,
        floating: !0,
        for: p.value
      }, {
        default: () => [V()]
      })])]);
    }), {
      controlRef: k,
      fieldIconColor: N
    };
  }
}), bf = ["color", "file", "time", "date", "datetime-local", "week", "month"], gs = U({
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
  ...vr(),
  ...ms()
}, "VTextField"), Nn = ee()({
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
    const r = Ee(e, "modelValue"), {
      isFocused: l,
      focus: o,
      blur: s
    } = fr(e), u = x(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = x(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = x(() => ["plain", "underlined"].includes(e.variant));
    function f(k, P) {
      var I, N;
      !e.autofocus || !k || (N = (I = P[0].target) == null ? void 0 : I.focus) == null || N.call(I);
    }
    const v = q(), m = q(), h = q(), y = x(() => bf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function g() {
      l.value || o(), Ne(() => {
        var k;
        h.value !== document.activeElement && ((k = h.value) == null || k.focus());
      });
    }
    function p(k) {
      a("mousedown:control", k), k.target !== h.value && (g(), k.preventDefault());
    }
    function b(k) {
      a("click:control", k);
    }
    function w(k, P) {
      k.stopPropagation(), g(), Ne(() => {
        r.value = null, P(), io(e["onClick:clear"], k);
      });
    }
    function C(k) {
      var I;
      const P = k.target;
      if (r.value = P.value, (I = e.modelModifiers) != null && I.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [P.selectionStart, P.selectionEnd];
        Ne(() => {
          P.selectionStart = N[0], P.selectionEnd = N[1];
        });
      }
    }
    return ae(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), P = !!(k || i.details), [I, N] = to(n), {
        modelValue: j,
        ...F
      } = Vn.filterProps(e), S = fl.filterProps(e);
      return E(Vn, Z({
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
            isDisabled: B,
            isDirty: M,
            isReadonly: Q,
            isValid: oe,
            reset: me
          } = A;
          return E(fl, Z({
            ref: m,
            onMousedown: p,
            onClick: b,
            "onClick:clear": (V) => w(V, me),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, S, {
            id: T.value,
            active: y.value || M.value,
            dirty: M.value || e.dirty,
            disabled: B.value,
            focused: l.value,
            error: oe.value === !1
          }), {
            ...i,
            default: (V) => {
              let {
                props: {
                  class: O,
                  ...L
                }
              } = V;
              const $ = je(_("input", Z({
                ref: h,
                value: r.value,
                onInput: C,
                autofocus: e.autofocus,
                readonly: Q.value,
                disabled: B.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: g,
                onBlur: s
              }, L, N), null), [[ha, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return _(fe, null, [e.prefix && _("span", {
                class: "v-text-field__prefix"
              }, [_("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? _("div", {
                class: G(O),
                "data-no-activator": ""
              }, [i.default(), $]) : bu($, {
                class: O
              }), e.suffix && _("span", {
                class: "v-text-field__suffix"
              }, [_("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: P ? (A) => {
          var T;
          return _(fe, null, [(T = i.details) == null ? void 0 : T.call(i, A), k && _(fe, null, [_("span", null, null), E(mf, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), zn({}, v, m, h);
  }
}), pf = U({
  renderless: Boolean,
  ...ve()
}, "VVirtualScrollItem"), wf = ee()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: pf(),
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
    re(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ae(() => {
      var o, s;
      return e.renderless ? _(fe, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : _("div", Z({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), Sf = -1, kf = 1, Qa = 100, Cf = U({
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
function _f(e, t) {
  const n = hr(), a = le(0);
  vt(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = le(0), r = le(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), l = le(0), o = le(0), s = q(), u = q();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = mn();
  vt(() => {
    d.value = s.value;
  });
  const v = x(() => {
    var V;
    return s.value === document.documentElement ? n.height.value : ((V = f.value) == null ? void 0 : V.height) || parseInt(e.height) || 0;
  }), m = x(() => !!(s.value && u.value && v.value && a.value));
  let h = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const g = le(0);
  let p = -1;
  function b(V) {
    return h[V] || a.value;
  }
  const w = _u(() => {
    const V = performance.now();
    y[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      y[L] = (y[L - 1] || 0) + b(L - 1);
    g.value = Math.max(g.value, performance.now() - V);
  }, g), C = re(m, (V) => {
    V && (C(), c = u.value.offsetTop, w.immediate(), M(), ~p && Ne(() => {
      Oe && window.requestAnimationFrame(() => {
        oe(p), p = -1;
      });
    }));
  });
  Je(() => {
    w.clear();
  });
  function k(V, O) {
    const L = h[V], $ = a.value;
    a.value = $ ? Math.min(a.value, O) : O, (L !== O || $ !== a.value) && (h[V] = O, w());
  }
  function P(V) {
    return V = Ue(V, 0, t.value.length - 1), y[V] || 0;
  }
  function I(V) {
    return xf(y, V);
  }
  let N = 0, j = 0, F = 0;
  re(v, (V, O) => {
    O && (M(), V < O && requestAnimationFrame(() => {
      j = 0, M();
    }));
  });
  let S = -1;
  function A() {
    if (!s.value || !u.value) return;
    const V = s.value.scrollTop, O = performance.now();
    O - F > 500 ? (j = Math.sign(V - N), c = u.value.offsetTop) : j = V - N, N = V, F = O, window.clearTimeout(S), S = window.setTimeout(T, 500), M();
  }
  function T() {
    !s.value || !u.value || (j = 0, F = 0, window.clearTimeout(S), M());
  }
  let B = -1;
  function M() {
    cancelAnimationFrame(B), B = requestAnimationFrame(Q);
  }
  function Q() {
    if (!s.value || !v.value) return;
    const V = N - c, O = Math.sign(j), L = Math.max(0, V - Qa), $ = Ue(I(L), 0, t.value.length), K = V + v.value + Qa, X = Ue(I(K) + 1, $ + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== Sf || $ < i.value) && (O !== kf || X > r.value)
    ) {
      const W = P(i.value) - P($), z = P(X) - P(r.value);
      Math.max(W, z) > Qa ? (i.value = $, r.value = X) : ($ <= 0 && (i.value = $), X >= t.value.length && (r.value = X));
    }
    l.value = P(i.value), o.value = P(t.value.length) - P(r.value);
  }
  function oe(V) {
    const O = P(V);
    !s.value || V && !O ? p = V : s.value.scrollTop = O;
  }
  const me = x(() => t.value.slice(i.value, r.value).map((V, O) => {
    const L = O + i.value;
    return {
      raw: V,
      index: L,
      key: ht(V, e.itemKey, L)
    };
  }));
  return re(t, () => {
    h = Array.from({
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
    computedItems: me,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: oe,
    handleScroll: A,
    handleScrollend: T,
    handleItemResize: k
  };
}
function xf(e, t) {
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
const Ef = U({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...Cf(),
  ...ve(),
  ..._t()
}, "VVirtualScroll"), Pf = ee()({
  name: "VVirtualScroll",
  props: Ef(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Fe("VVirtualScroll"), {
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
    } = _f(e, R(() => e.items));
    return nn(() => e.renderless, () => {
      function h() {
        var p, b;
        const g = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        l.value === document.documentElement ? (document[g]("scroll", s, {
          passive: !0
        }), document[g]("scrollend", u)) : ((p = l.value) == null || p[g]("scroll", s, {
          passive: !0
        }), (b = l.value) == null || b[g]("scrollend", u));
      }
      St(() => {
        l.value = yo(a.vnode.el, !0), h(!0);
      }), Je(h);
    }), ae(() => {
      const h = m.value.map((y) => E(wf, {
        key: y.key,
        renderless: e.renderless,
        "onUpdate:height": (g) => c(y.index, g)
      }, {
        default: (g) => {
          var p;
          return (p = n.default) == null ? void 0 : p.call(n, {
            item: y.raw,
            index: y.index,
            ...g
          });
        }
      }));
      return e.renderless ? _(fe, null, [_("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: ne(f.value)
        }
      }, null), h, _("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: ne(v.value)
        }
      }, null)]) : _("div", {
        ref: l,
        class: G(["v-virtual-scroll", e.class]),
        onScrollPassive: s,
        onScrollend: u,
        style: te([i.value, e.style])
      }, [_("div", {
        ref: o,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: ne(f.value),
          paddingBottom: ne(v.value)
        }
      }, [h])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function Af(e, t) {
  const n = le(!1);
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
        const s = re(n, () => {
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
const If = U({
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
}, "Select"), Tf = U({
  ...If(),
  ...jt(gs({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Hn({
    transition: {
      component: nr
    }
  })
}, "VSelect"), Vf = ee()({
  name: "VSelect",
  props: Tf(),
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
    } = Dd(e), c = Ee(e, "modelValue", [], (V) => s(V === null ? [null] : tt(V)), (V) => {
      const O = u(V);
      return e.multiple ? O : O[0] ?? null;
    }), d = x(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Wo(e), v = x(() => c.value.map((V) => V.value)), m = le(!1);
    let h = "", y = -1, g;
    const p = x(() => e.hideSelected ? o.value.filter((V) => !c.value.some((O) => (e.valueComparator || dt)(O, V))) : o.value), b = x(() => e.hideNoData && !p.value.length || f.isReadonly.value || f.isDisabled.value), w = Ee(e, "menu"), C = x({
      get: () => w.value,
      set: (V) => {
        var O;
        w.value && !V && ((O = r.value) != null && O.ΨopenChildren.size) || V && b.value || (w.value = V);
      }
    }), k = R(() => C.value ? e.closeText : e.openText), P = x(() => {
      var V;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((V = e.menuProps) == null ? void 0 : V.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), I = q(), N = Af(I, i);
    function j(V) {
      e.openOnClear && (C.value = !0);
    }
    function F() {
      b.value || (C.value = !C.value);
    }
    function S(V) {
      Tr(V) && A(V);
    }
    function A(V) {
      var ge, Be, _e;
      if (!V.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(V.key) && V.preventDefault(), ["Enter", "ArrowDown", " "].includes(V.key) && (C.value = !0), ["Escape", "Tab"].includes(V.key) && (C.value = !1), V.key === "Home" ? (ge = I.value) == null || ge.focus("first") : V.key === "End" && ((Be = I.value) == null || Be.focus("last"));
      const O = 1e3;
      if (!Tr(V)) return;
      const L = performance.now();
      L - g > O && (h = "", y = -1), h += V.key.toLowerCase(), g = L;
      const $ = p.value;
      function K() {
        let ye = X();
        return ye || h.at(-1) === h.at(-2) && (h = h.slice(0, -1), ye = X(), ye) || (y = -1, ye = X(), ye) ? ye : (h = V.key.toLowerCase(), X());
      }
      function X() {
        for (let ye = y + 1; ye < $.length; ye++) {
          const Yt = $[ye];
          if (Yt.title.toLowerCase().startsWith(h))
            return [Yt, ye];
        }
      }
      const W = K();
      if (!W) return;
      const [z, ue] = W;
      y = ue, (_e = I.value) == null || _e.focus(ue), e.multiple || (c.value = [z]);
    }
    function T(V) {
      let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!V.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((K) => (e.valueComparator || dt)(K.value, V.value)), $ = O ?? !~L;
          if (~L) {
            const K = $ ? [...c.value, V] : [...c.value];
            K.splice(L, 1), c.value = K;
          } else $ && (c.value = [...c.value, V]);
        } else {
          const L = O !== !1;
          c.value = L ? [V] : [], Ne(() => {
            C.value = !1;
          });
        }
    }
    function B(V) {
      var O;
      (O = I.value) != null && O.$el.contains(V.relatedTarget) || (C.value = !1);
    }
    function M() {
      var V;
      e.eager && ((V = l.value) == null || V.calculateVisibleItems());
    }
    function Q() {
      var V;
      m.value && ((V = i.value) == null || V.focus());
    }
    function oe(V) {
      m.value = !0;
    }
    function me(V) {
      if (V == null) c.value = [];
      else if (ua(i.value, ":autofill") || ua(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === V);
        O && T(O);
      } else i.value && (i.value.value = "");
    }
    return re(C, () => {
      if (!e.hideSelected && C.value && c.value.length) {
        const V = p.value.findIndex((O) => c.value.some((L) => (e.valueComparator || dt)(L.value, O.value)));
        Oe && window.requestAnimationFrame(() => {
          var O;
          V >= 0 && ((O = l.value) == null || O.scrollToIndex(V));
        });
      }
    }), re(() => e.items, (V, O) => {
      C.value || m.value && !O.length && V.length && (C.value = !0);
    }), ae(() => {
      const V = !!(e.chips || n.chip), O = !!(!e.hideNoData || p.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, $ = Nn.filterProps(e), K = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Nn, Z({
        ref: i
      }, $, {
        modelValue: c.value.map((X) => X.props.value).join(", "),
        "onUpdate:modelValue": me,
        focused: m.value,
        "onUpdate:focused": (X) => m.value = X,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": C.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": c.value.length,
          "v-select--selection-slot": !!n.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: K,
        "onClick:clear": j,
        "onMousedown:control": F,
        onBlur: B,
        onKeydown: A,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...n,
        default: () => _(fe, null, [E(Wn, Z({
          ref: r,
          modelValue: C.value,
          "onUpdate:modelValue": (X) => C.value = X,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: b.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: M,
          onAfterLeave: Q
        }, P.value), {
          default: () => [O && E(us, Z({
            ref: I,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (X) => X.preventDefault(),
            onKeydown: S,
            onFocusin: oe,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, N, e.listProps), {
            default: () => {
              var X, W, z;
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !p.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? E(Ln, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(Pf, {
                ref: l,
                renderless: !0,
                items: p.value,
                itemKey: "value"
              }, {
                default: (ue) => {
                  var Xn;
                  let {
                    item: ge,
                    index: Be,
                    itemRef: _e
                  } = ue;
                  const ye = Tu(ge.props), Yt = Z(ge.props, {
                    ref: _e,
                    key: ge.value,
                    onClick: () => T(ge, null)
                  });
                  return ((Xn = n.item) == null ? void 0 : Xn.call(n, {
                    item: ge,
                    index: Be,
                    props: Yt
                  })) ?? E(Ln, Z(Yt, {
                    role: "option"
                  }), {
                    prepend: (Cn) => {
                      let {
                        isSelected: Yn
                      } = Cn;
                      return _(fe, null, [e.multiple && !e.hideSelected ? E(Xc, {
                        key: ge.value,
                        modelValue: Yn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, ye.prependAvatar && E(an, {
                        image: ye.prependAvatar
                      }, null), ye.prependIcon && E(Ce, {
                        icon: ye.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (z = n["append-item"]) == null ? void 0 : z.call(n)];
            }
          })]
        }), c.value.map((X, W) => {
          function z(_e) {
            _e.stopPropagation(), _e.preventDefault(), T(X, !1);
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
          }, ge = V ? !!n.chip : !!n.selection, Be = ge ? lo(V ? n.chip({
            item: X,
            index: W,
            props: ue
          }) : n.selection({
            item: X,
            index: W
          })) : void 0;
          if (!(ge && !Be))
            return _("div", {
              key: X.value,
              class: "v-select__selection"
            }, [V ? n.chip ? E(Me, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: X.title
                }
              }
            }, {
              default: () => [Be]
            }) : E(md, Z({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: X.title,
              disabled: X.props.disabled
            }, ue), null) : Be ?? _("span", {
              class: "v-select__selection-text"
            }, [X.title, e.multiple && W < c.value.length - 1 && _("span", {
              class: "v-select__selection-comma"
            }, [Xe(",")])])]);
        })]),
        "append-inner": function() {
          var ue, ge;
          for (var X = arguments.length, W = new Array(X), z = 0; z < X; z++)
            W[z] = arguments[z];
          return _(fe, null, [(ue = n["append-inner"]) == null ? void 0 : ue.call(n, ...W), e.menuIcon ? E(Ce, {
            class: "v-select__menu-icon",
            color: (ge = i.value) == null ? void 0 : ge.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), zn({
      isFocused: m,
      menu: C,
      select: T
    }, i);
  }
}), Bf = U({
  fullscreen: Boolean,
  retainFocus: {
    type: Boolean,
    default: !0
  },
  scrollable: Boolean,
  ...La({
    origin: "center center",
    scrollStrategy: "block",
    transition: {
      component: nr
    },
    zIndex: 2400
  })
}, "VDialog"), Of = ee()({
  name: "VDialog",
  props: Bf(),
  emits: {
    "update:modelValue": (e) => !0,
    afterEnter: () => !0,
    afterLeave: () => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Ee(e, "modelValue"), {
      scopeId: r
    } = Oa(), l = q();
    function o(c) {
      var v, m;
      const d = c.relatedTarget, f = c.target;
      if (d !== f && ((v = l.value) != null && v.contentEl) && // We're the topmost dialog
      ((m = l.value) != null && m.globalTop) && // It isn't the document or the dialog body
      ![document, l.value.contentEl].includes(f) && // It isn't inside the dialog body
      !l.value.contentEl.contains(f)) {
        const h = An(l.value.contentEl);
        if (!h.length) return;
        const y = h[0], g = h[h.length - 1];
        d === y ? g.focus() : y.focus();
      }
    }
    Qe(() => {
      document.removeEventListener("focusin", o);
    }), Oe && re(() => i.value && e.retainFocus, (c) => {
      c ? document.addEventListener("focusin", o) : document.removeEventListener("focusin", o);
    }, {
      immediate: !0
    });
    function s() {
      var c;
      n("afterEnter"), (e.scrim || e.retainFocus) && ((c = l.value) != null && c.contentEl) && !l.value.contentEl.contains(document.activeElement) && l.value.contentEl.focus({
        preventScroll: !0
      });
    }
    function u() {
      n("afterLeave");
    }
    return re(i, async (c) => {
      var d;
      c || (await Ne(), (d = l.value.activatorEl) == null || d.focus({
        preventScroll: !0
      }));
    }), ae(() => {
      const c = gn.filterProps(e), d = Z({
        "aria-haspopup": "dialog"
      }, e.activatorProps), f = Z({
        tabindex: -1
      }, e.contentProps);
      return E(gn, Z({
        ref: l,
        class: ["v-dialog", {
          "v-dialog--fullscreen": e.fullscreen,
          "v-dialog--scrollable": e.scrollable
        }, e.class],
        style: e.style
      }, c, {
        modelValue: i.value,
        "onUpdate:modelValue": (v) => i.value = v,
        "aria-modal": "true",
        activatorProps: d,
        contentProps: f,
        height: e.fullscreen ? void 0 : e.height,
        width: e.fullscreen ? void 0 : e.width,
        maxHeight: e.fullscreen ? void 0 : e.maxHeight,
        maxWidth: e.fullscreen ? void 0 : e.maxWidth,
        role: "dialog",
        onAfterEnter: s,
        onAfterLeave: u
      }, r), {
        activator: a.activator,
        default: function() {
          for (var v = arguments.length, m = new Array(v), h = 0; h < v; h++)
            m[h] = arguments[h];
          return E(Me, {
            root: "VDialog"
          }, {
            default: () => {
              var y;
              return [(y = a.default) == null ? void 0 : y.call(a, ...m)];
            }
          });
        }
      });
    }), zn({}, l);
  }
}), Lf = ee()({
  name: "VCardActions",
  props: ve(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ln({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ae(() => {
      var a;
      return _("div", {
        class: G(["v-card-actions", e.class]),
        style: te(e.style)
      }, [(a = n.default) == null ? void 0 : a.call(n)]);
    }), {};
  }
}), Nf = U({
  opacity: [Number, String],
  ...ve(),
  ...$e()
}, "VCardSubtitle"), Rf = ee()({
  name: "VCardSubtitle",
  props: Nf(),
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
}), Df = Pa("v-card-title"), Mf = U({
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
  ...ve(),
  ...Et()
}, "VCardItem"), Ff = ee()({
  name: "VCardItem",
  props: Mf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return _("div", {
        class: G(["v-card-item", e.class]),
        style: te(e.style)
      }, [i && _("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? E(Me, {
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
      }, n.prepend) : _(fe, null, [e.prependAvatar && E(an, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && E(Ce, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), _("div", {
        class: "v-card-item__content"
      }, [o && E(Df, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ce(e.title)];
        }
      }), s && E(Rf, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ce(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && _("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? E(Me, {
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
      }, n.append) : _(fe, null, [e.appendIcon && E(Ce, {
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
}), Hf = U({
  opacity: [Number, String],
  ...ve(),
  ...$e()
}, "VCardText"), ys = ee()({
  name: "VCardText",
  props: Hf(),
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
}), $f = U({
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
  ...zt(),
  ...ve(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...lr(),
  ...Ia(),
  ...sr(),
  ...st(),
  ...Ba(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "elevated"
  })
}, "VCard"), Uf = ee()({
  name: "VCard",
  directives: {
    vRipple: rt
  },
  props: $f(),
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
    } = Un(e), {
      densityClasses: u
    } = Mt(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Dt(e), {
      loaderClasses: f
    } = or(e), {
      locationStyles: v
    } = Ta(e), {
      positionClasses: m
    } = ur(e), {
      roundedClasses: h
    } = ut(e), y = Va(e, n);
    return ae(() => {
      const g = e.link !== !1 && y.isLink.value, p = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), b = g ? "a" : e.tag, w = !!(a.title || e.title != null), C = !!(a.subtitle || e.subtitle != null), k = w || C, P = !!(a.append || e.appendAvatar || e.appendIcon), I = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), j = k || I || P, F = !!(a.text || e.text != null);
      return je(E(b, Z({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": p
        }, i.value, r.value, l.value, u.value, d.value, f.value, m.value, h.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: p && y.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, y.linkProps), {
        default: () => {
          var S;
          return [N && _("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? E(Me, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, a.image) : E(xo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), E(Oo, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), j && E(Ff, {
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
          }), F && E(ys, {
            key: "text"
          }, {
            default: () => {
              var A;
              return [((A = a.text) == null ? void 0 : A.call(a)) ?? e.text];
            }
          }), (S = a.default) == null ? void 0 : S.call(a), a.actions && E(Lf, null, {
            default: a.actions
          }), $n(p, "v-card")];
        }
      }), [[rt, p && e.ripple]]);
    }), {};
  }
}), Gf = U({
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
  ...ve()
}, "VColorPickerCanvas"), jf = Ct({
  name: "VColorPickerCanvas",
  props: Gf(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = le(!1), i = q(), r = le(parseFloat(e.width)), l = le(parseFloat(e.height)), o = q({
      x: 0,
      y: 0
    }), s = x({
      get: () => o.value,
      set(y) {
        var b, w;
        if (!i.value) return;
        const {
          x: g,
          y: p
        } = y;
        o.value = y, n("update:color", {
          h: ((b = e.color) == null ? void 0 : b.h) ?? 0,
          s: Ue(g, 0, r.value) / r.value,
          v: 1 - Ue(p, 0, l.value) / l.value,
          a: ((w = e.color) == null ? void 0 : w.a) ?? 1
        });
      }
    }), u = x(() => {
      const {
        x: y,
        y: g
      } = s.value, p = parseInt(e.dotSize, 10) / 2;
      return {
        width: ne(e.dotSize),
        height: ne(e.dotSize),
        transform: `translate(${ne(y - p)}, ${ne(g - p)})`
      };
    }), {
      resizeRef: c
    } = mn((y) => {
      var b;
      if (!((b = c.el) != null && b.offsetParent)) return;
      const {
        width: g,
        height: p
      } = y[0].contentRect;
      r.value = g, l.value = p;
    });
    function d(y, g, p) {
      const {
        left: b,
        top: w,
        width: C,
        height: k
      } = p;
      s.value = {
        x: Ue(y - b, 0, C),
        y: Ue(g - w, 0, k)
      };
    }
    function f(y) {
      y.type === "mousedown" && y.preventDefault(), !e.disabled && (v(y), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(y) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const g = Pu(y);
      d(g.clientX, g.clientY, i.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", m);
    }
    function h() {
      var w;
      if (!i.value) return;
      const y = i.value, g = y.getContext("2d");
      if (!g) return;
      const p = g.createLinearGradient(0, 0, y.width, 0);
      p.addColorStop(0, "hsla(0, 0%, 100%, 1)"), p.addColorStop(1, `hsla(${((w = e.color) == null ? void 0 : w.h) ?? 0}, 100%, 50%, 1)`), g.fillStyle = p, g.fillRect(0, 0, y.width, y.height);
      const b = g.createLinearGradient(0, 0, 0, y.height);
      b.addColorStop(0, "hsla(0, 0%, 0%, 0)"), b.addColorStop(1, "hsla(0, 0%, 0%, 1)"), g.fillStyle = b, g.fillRect(0, 0, y.width, y.height);
    }
    return re(() => {
      var y;
      return (y = e.color) == null ? void 0 : y.h;
    }, h, {
      immediate: !0
    }), re(() => [r.value, l.value], (y, g) => {
      h(), o.value = {
        x: s.value.x * y[0] / g[0],
        y: s.value.y * y[1] / g[1]
      };
    }, {
      flush: "post"
    }), re(() => e.color, () => {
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
    }), St(() => h()), ae(() => _("div", {
      ref: c,
      class: G(["v-color-picker-canvas", e.class]),
      style: te(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [_("canvas", {
      ref: i,
      width: r.value,
      height: l.value
    }, null), e.color && _("div", {
      class: G(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: te(u.value)
    }, null)])), {};
  }
});
function zf(e, t) {
  if (t) {
    const {
      a: n,
      ...a
    } = e;
    return a;
  }
  return e;
}
function Wf(e, t) {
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
      } = vi(e);
      return `hsl(${i} ${Math.round(r * 100)} ${Math.round(l * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = mo(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Zt(t, ["r", "g", "b"]) ? n = bt(e) : Zt(t, ["h", "s", "l"]) ? n = vi(e) : Zt(t, ["h", "s", "v"]) && (n = e), zf(n, !Zt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const vn = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, ki = {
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
var $l;
const qf = {
  ...ki,
  inputs: ($l = ki.inputs) == null ? void 0 : $l.slice(0, 3)
}, Ci = {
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
  to: vi,
  from: Ji
}, Xf = {
  ...Ci,
  inputs: Ci.inputs.slice(0, 3)
}, bs = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: mo,
  from: Yu
}, Yf = {
  ...bs,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, Jt = {
  rgb: qf,
  rgba: ki,
  hsl: Xf,
  hsla: Ci,
  hex: Yf,
  hexa: bs
}, Kf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return _("div", {
    class: "v-color-picker-edit__input"
  }, [_("input", Wl(ql(n)), null), _("span", null, [t])]);
}, Zf = U({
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
  ...ve()
}, "VColorPickerEdit"), Qf = Ct({
  name: "VColorPickerEdit",
  props: Zf(),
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
            v && n("update:color", r.from(c(l ?? r.to(vn), v.value)));
          }
        };
      });
    });
    return ae(() => {
      var r;
      return _("div", {
        class: G(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(r = i.value) == null ? void 0 : r.map((l) => E(Kf, l, null)), a.value.length > 1 && E(mt, {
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
}), br = Symbol.for("vuetify:v-slider");
function Jf(e, t, n) {
  const a = n === "vertical", i = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return a ? r.clientY - (i.top + i.height / 2) : r.clientX - (i.left + i.width / 2);
}
function ev(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const tv = U({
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
  ...st(),
  ...Rt({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), nv = (e) => {
  const t = x(() => parseFloat(e.min)), n = x(() => parseFloat(e.max)), a = x(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = x(() => Math.max(Pr(a.value), Pr(t.value)));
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
}, av = (e) => {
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
  } = ot(), s = R(() => t.reverse), u = x(() => t.direction === "vertical"), c = x(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: h
  } = n, y = x(() => parseInt(t.thumbSize, 10)), g = x(() => parseInt(t.tickSize, 10)), p = x(() => parseInt(t.trackSize, 10)), b = x(() => (f.value - d.value) / v.value), w = R(() => t.disabled), C = x(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = x(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), P = x(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), I = le(!1), N = le(0), j = q(), F = q();
  function S(W) {
    var Yn;
    const z = (Yn = j.value) == null ? void 0 : Yn.$el;
    if (!z) return;
    const ue = t.direction === "vertical", ge = ue ? "top" : "left", Be = ue ? "height" : "width", _e = ue ? "clientY" : "clientX", {
      [ge]: ye,
      [Be]: Yt
    } = z.getBoundingClientRect(), Xn = ev(W, _e);
    let Cn = Ue((Xn - ye - N.value) / Yt) || 0;
    return (ue ? c.value : c.value !== o.value) && (Cn = 1 - Cn), h(d.value + Cn * (f.value - d.value));
  }
  const A = (W) => {
    const z = S(W);
    z != null && r({
      value: z
    }), I.value = !1, N.value = 0;
  }, T = (W) => {
    const z = S(W);
    F.value = l(W), F.value && (I.value = !0, F.value.contains(W.target) ? N.value = Jf(W, F.value, t.direction) : (N.value = 0, z != null && i({
      value: z
    })), z != null && a({
      value: z
    }), Ne(() => {
      var ue;
      return (ue = F.value) == null ? void 0 : ue.focus();
    }));
  }, B = {
    passive: !0,
    capture: !0
  };
  function M(W) {
    const z = S(W);
    z != null && i({
      value: z
    });
  }
  function Q(W) {
    W.stopPropagation(), W.preventDefault(), A(W), window.removeEventListener("mousemove", M, B), window.removeEventListener("mouseup", Q);
  }
  function oe(W) {
    var z;
    A(W), window.removeEventListener("touchmove", M, B), (z = W.target) == null || z.removeEventListener("touchend", oe);
  }
  function me(W) {
    var z;
    T(W), window.addEventListener("touchmove", M, B), (z = W.target) == null || z.addEventListener("touchend", oe, {
      passive: !1
    });
  }
  function V(W) {
    W.button === 0 && (W.preventDefault(), T(W), window.addEventListener("mousemove", M, B), window.addEventListener("mouseup", Q, {
      passive: !1
    }));
  }
  const O = (W) => {
    const z = (W - d.value) / (f.value - d.value) * 100;
    return Ue(isNaN(z) ? 0 : z, 0, 100);
  }, L = R(() => t.showTicks), $ = x(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((W) => ({
    value: W,
    position: O(W),
    label: W.toString()
  })) : Object.keys(t.ticks).map((W) => ({
    value: parseFloat(W),
    position: O(parseFloat(W)),
    label: t.ticks[W]
  })) : b.value !== 1 / 0 ? Ki(b.value + 1).map((W) => {
    const z = d.value + W * v.value;
    return {
      value: z,
      position: O(z)
    };
  }) : [] : []), K = x(() => $.value.some((W) => {
    let {
      label: z
    } = W;
    return !!z;
  })), X = {
    activeThumbRef: F,
    color: R(() => t.color),
    decimals: m,
    disabled: w,
    direction: R(() => t.direction),
    elevation: R(() => t.elevation),
    hasLabels: K,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: I,
    numTicks: b,
    onSliderMousedown: V,
    onSliderTouchstart: me,
    parsedTicks: $,
    parseMouseMove: S,
    position: O,
    readonly: R(() => t.readonly),
    rounded: R(() => t.rounded),
    roundValue: h,
    showTicks: L,
    startOffset: N,
    step: v,
    thumbSize: y,
    thumbColor: C,
    thumbLabel: R(() => t.thumbLabel),
    ticks: R(() => t.ticks),
    tickSize: g,
    trackColor: k,
    trackContainerRef: j,
    trackFillColor: P,
    trackSize: p,
    vertical: u
  };
  return at(br, X), X;
}, iv = U({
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
  ...ve()
}, "VSliderThumb"), rv = ee()({
  name: "VSliderThumb",
  directives: {
    vRipple: rt
  },
  props: iv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = Ve(br), {
      isRtl: r,
      rtlClasses: l
    } = ot();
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
      isReversed: h,
      vertical: y,
      readonly: g,
      elevation: p,
      mousePressed: b,
      decimals: w,
      indexFromEnd: C
    } = i, k = x(() => d.value ? void 0 : p.value), {
      elevationClasses: P
    } = Dt(k), {
      textColorClasses: I,
      textColorStyles: N
    } = pt(u), {
      pageup: j,
      pagedown: F,
      end: S,
      home: A,
      left: T,
      right: B,
      down: M,
      up: Q
    } = ku, oe = [j, F, S, A, T, B, M, Q], me = x(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function V(L, $) {
      if (!oe.includes(L.key)) return;
      L.preventDefault();
      const K = c.value || 0.1, X = (s.value - o.value) / K;
      if ([T, B, M, Q].includes(L.key)) {
        const z = (y.value ? [r.value ? T : B, h.value ? M : Q] : C.value !== r.value ? [T, Q] : [B, Q]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        z === -1 && $ === s.value && !ue && !Number.isInteger(X) ? $ = $ - X % 1 * K : $ = $ + z * K * me.value[ue];
      } else if (L.key === A)
        $ = o.value;
      else if (L.key === S)
        $ = s.value;
      else {
        const W = L.key === F ? 1 : -1;
        $ = $ - W * K * (X > 100 ? X / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, $));
    }
    function O(L) {
      const $ = V(L, e.modelValue);
      $ != null && a("update:modelValue", $);
    }
    return ae(() => {
      const L = ne(C.value ? 100 - e.position : e.position, "%");
      return _("div", {
        class: G(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && b.value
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
        "aria-readonly": !!g.value,
        "aria-orientation": m.value,
        onKeydown: g.value ? void 0 : O
      }, [_("div", {
        class: G(["v-slider-thumb__surface", I.value, P.value]),
        style: {
          ...N.value
        }
      }, null), je(_("div", {
        class: G(["v-slider-thumb__ripple", I.value]),
        style: te(N.value)
      }, null), [[rt, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(uc, {
        origin: "bottom center"
      }, {
        default: () => {
          var $;
          return [je(_("div", {
            class: "v-slider-thumb__label-container"
          }, [_("div", {
            class: G(["v-slider-thumb__label", I.value])
          }, [_("div", null, [(($ = n["thumb-label"]) == null ? void 0 : $.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? w.value : 1)])])]), [[rn, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), lv = U({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...ve()
}, "VSliderTrack"), ov = ee()({
  name: "VSliderTrack",
  props: lv(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ve(br);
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
      indexFromEnd: h
    } = a, {
      roundedClasses: y
    } = ut(l), {
      backgroundColorClasses: g,
      backgroundColorStyles: p
    } = nt(c), {
      backgroundColorClasses: b,
      backgroundColorStyles: w
    } = nt(u), C = x(() => `inset-${f.value ? "block" : "inline"}-${h.value ? "end" : "start"}`), k = x(() => f.value ? "height" : "width"), P = x(() => ({
      [C.value]: "0%",
      [k.value]: "100%"
    })), I = x(() => e.stop - e.start), N = x(() => ({
      [C.value]: ne(e.start, "%"),
      [k.value]: ne(I.value, "%")
    })), j = x(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((S, A) => {
      var B;
      const T = S.value !== v.value && S.value !== m.value ? ne(S.position, "%") : void 0;
      return _("div", {
        key: S.value,
        class: G(["v-slider-track__tick", {
          "v-slider-track__tick--filled": S.position >= e.start && S.position <= e.stop,
          "v-slider-track__tick--first": S.value === v.value,
          "v-slider-track__tick--last": S.value === m.value
        }]),
        style: {
          [C.value]: T
        }
      }, [(S.label || n["tick-label"]) && _("div", {
        class: "v-slider-track__tick-label"
      }, [((B = n["tick-label"]) == null ? void 0 : B.call(n, {
        tick: S,
        index: A
      })) ?? S.label])]);
    }) : []);
    return ae(() => _("div", {
      class: G(["v-slider-track", y.value, e.class]),
      style: te([{
        "--v-slider-track-size": ne(d.value),
        "--v-slider-tick-size": ne(s.value)
      }, e.style])
    }, [_("div", {
      class: G(["v-slider-track__background", b.value, {
        "v-slider-track__background--opacity": !!i.value || !c.value
      }]),
      style: {
        ...P.value,
        ...w.value
      }
    }, null), _("div", {
      class: G(["v-slider-track__fill", g.value]),
      style: {
        ...N.value,
        ...p.value
      }
    }, null), o.value && _("div", {
      class: G(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [j.value])])), {};
  }
}), sv = U({
  ...dr(),
  ...tv(),
  ...vr(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), vl = ee()({
  name: "VSlider",
  props: sv(),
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
    } = ot(), l = nv(e), o = Ee(e, "modelValue", void 0, (k) => l.roundValue(k ?? l.min.value)), {
      min: s,
      max: u,
      mousePressed: c,
      roundValue: d,
      onSliderMousedown: f,
      onSliderTouchstart: v,
      trackContainerRef: m,
      position: h,
      hasLabels: y,
      readonly: g
    } = av({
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
      isFocused: p,
      focus: b,
      blur: w
    } = fr(e), C = x(() => h(o.value));
    return ae(() => {
      const k = Vn.filterProps(e), P = !!(e.label || n.label || n.prepend);
      return E(Vn, Z({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || y.value,
          "v-slider--focused": p.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, r.value, e.class],
        style: e.style
      }, k, {
        focused: p.value
      }), {
        ...n,
        prepend: P ? (I) => {
          var N, j;
          return _(fe, null, [((N = n.label) == null ? void 0 : N.call(n, I)) ?? (e.label ? E(cr, {
            id: I.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (j = n.prepend) == null ? void 0 : j.call(n, I)]);
        } : void 0,
        default: (I) => {
          let {
            id: N,
            messagesId: j
          } = I;
          return _("div", {
            class: "v-slider__container",
            onMousedown: g.value ? void 0 : f,
            onTouchstartPassive: g.value ? void 0 : v
          }, [_("input", {
            id: N.value,
            name: e.name || N.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: o.value
          }, null), E(ov, {
            ref: m,
            start: 0,
            stop: C.value
          }, {
            "tick-label": n["tick-label"]
          }), E(rv, {
            ref: i,
            "aria-describedby": j.value,
            focused: p.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (F) => o.value = F,
            position: C.value,
            elevation: e.elevation,
            onFocus: b,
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
}), uv = U({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...ve()
}, "VColorPickerPreview"), cv = Ct({
  name: "VColorPickerPreview",
  props: uv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = new AbortController();
    Xi(() => a.abort());
    async function i() {
      if (!Sr || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const l = await r.open({
          signal: a.signal
        }), o = Mn(Vt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? vn,
          ...o
        });
      } catch {
      }
    }
    return ae(() => {
      var r, l;
      return _("div", {
        class: G(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [Sr && _("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [E(mt, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: i
      }, null)]), _("div", {
        class: "v-color-picker-preview__dot"
      }, [_("div", {
        style: {
          background: vo(e.color ?? vn)
        }
      }, null)]), _("div", {
        class: "v-color-picker-preview__sliders"
      }, [E(vl, {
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
      }, null), !e.hideAlpha && E(vl, {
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
}), dv = {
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
}, fv = {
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
}, vv = {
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
}, hv = {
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
}, mv = {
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
}, gv = {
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
}, yv = {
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
}, bv = {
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
}, pv = {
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
}, wv = {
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
}, Sv = {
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
}, kv = {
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
}, Cv = {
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
}, _v = {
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
}, xv = {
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
}, Ev = {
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
}, Pv = {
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
}, Av = {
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
}, Iv = {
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
}, Tv = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, Vv = {
  red: dv,
  pink: fv,
  purple: vv,
  deepPurple: hv,
  indigo: mv,
  blue: gv,
  lightBlue: yv,
  cyan: bv,
  teal: pv,
  green: wv,
  lightGreen: Sv,
  lime: kv,
  yellow: Cv,
  amber: _v,
  orange: xv,
  deepOrange: Ev,
  brown: Pv,
  blueGrey: Av,
  grey: Iv,
  shades: Tv
}, Bv = U({
  swatches: {
    type: Array,
    default: () => Ov(Vv)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...ve()
}, "VColorPickerSwatches");
function Ov(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Lv = Ct({
  name: "VColorPickerSwatches",
  props: Bv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ae(() => _("div", {
      class: G(["v-color-picker-swatches", e.class]),
      style: te([{
        maxHeight: ne(e.maxHeight)
      }, e.style])
    }, [_("div", null, [e.swatches.map((a) => _("div", {
      class: "v-color-picker-swatches__swatch"
    }, [a.map((i) => {
      const r = Vt(i), l = Mn(r), o = fo(r);
      return _("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [_("div", {
        style: {
          background: o
        }
      }, [e.color && dt(e.color, l) ? E(Ce, {
        size: "x-small",
        icon: "$success",
        color: Zu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Nv = Pa("v-picker-title"), ps = U({
  color: String,
  ...zt(),
  ...ve(),
  ..._t(),
  ...Rt(),
  ...Ia(),
  ...sr(),
  ...st(),
  ...$e(),
  ...He()
}, "VSheet"), _i = ee()({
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
    } = nt(() => e.color), {
      borderClasses: l
    } = Wt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Dt(e), {
      locationStyles: u
    } = Ta(e), {
      positionClasses: c
    } = ur(e), {
      roundedClasses: d
    } = ut(e);
    return ae(() => E(e.tag, {
      class: G(["v-sheet", a.value, i.value, l.value, s.value, c.value, d.value, e.class]),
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
}, "VPicker"), hl = ee()({
  name: "VPicker",
  props: ws(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = nt(() => e.color);
    return ae(() => {
      const r = _i.filterProps(e), l = !!(e.title || n.title);
      return E(_i, Z(r, {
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
            class: G([a.value]),
            style: te([i.value])
          }, [l && E(Nv, {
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(Me, {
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
}), Rv = Symbol.for("vuetify:date-options");
function Dv(e, t, n) {
  const a = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), i = [t];
  for (let r = 1; r < a; r++) {
    const l = e.addDays(t, r);
    i.push(l);
  }
  return n && i.push(e.endOfDay(n)), i;
}
function Mv(e, t) {
  const n = en(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return re(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Na() {
  const e = Ve(Rv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Fn();
  return Mv(e, t);
}
const Fv = U({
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
  ...ws({
    hideHeader: !0
  })
}, "VColorPicker"), Hv = Ct({
  name: "VColorPicker",
  props: Fv(),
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
        d = Mn(Vt(c));
      } catch (f) {
        return Ut(f), null;
      }
      return d;
    }, (c) => c ? Wf(c, e.modelValue) : null), l = x(() => r.value ? {
      ...r.value,
      h: i.value ?? r.value.h
    } : null), {
      rtlClasses: o
    } = ot();
    let s = !0;
    re(r, (c) => {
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
    }), ae(() => {
      const c = hl.filterProps(e);
      return E(hl, Z(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": vo({
            ...l.value ?? vn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => _(fe, null, [!e.hideCanvas && E(jf, {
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
        }, [!e.hideSliders && E(cv, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !a.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && E(Qf, {
          key: "edit",
          modes: e.modes,
          mode: a.value,
          "onUpdate:mode": (d) => a.value = d,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && E(Lv, {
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
}), $v = Pa("v-spacer", "div", "VSpacer"), Uv = U({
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
function Gv(e) {
  const t = Na(), n = Ee(e, "modelValue", [], (v) => tt(v).map((m) => t.date(m))), a = x(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Ee(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), r = Ee(e, "month", void 0, (v) => {
    const m = v != null ? Number(v) : t.getMonth(a.value), h = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(h, m);
  }, (v) => t.getMonth(v)), l = x(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((m) => (m + v) % 7);
  }), o = x(() => {
    const v = t.getWeekArray(r.value, e.firstDayOfWeek), m = v.flat(), h = 6 * 7;
    if (e.weeksInMonth === "static" && m.length < h) {
      const y = m[m.length - 1];
      let g = [];
      for (let p = 1; p <= h - m.length; p++)
        g.push(t.addDays(y, p)), p % 7 === 0 && (v.push(g), g = []);
    }
    return v;
  });
  function s(v, m) {
    return v.filter((h) => l.value.includes(t.toJsDate(h).getDay())).map((h, y) => {
      const g = t.toISO(h), p = !t.isSameMonth(h, r.value), b = t.isSameDay(h, t.startOfMonth(r.value)), w = t.isSameDay(h, t.endOfMonth(r.value)), C = t.isSameDay(h, r.value);
      return {
        date: h,
        formatted: t.format(h, "keyboardDate"),
        isAdjacent: p,
        isDisabled: f(h),
        isEnd: w,
        isHidden: p && !e.showAdjacentMonths,
        isSame: C,
        isSelected: n.value.some((k) => t.isSameDay(h, k)),
        isStart: b,
        isToday: t.isSameDay(h, m),
        isWeekEnd: y % 7 === 6,
        isWeekStart: y % 7 === 0,
        isoDate: g,
        localized: t.format(h, "dayOfMonth"),
        month: t.getMonth(h),
        year: t.getYear(h)
      };
    });
  }
  const u = x(() => {
    const v = t.startOfWeek(a.value, e.firstDayOfWeek), m = [];
    for (let y = 0; y <= 6; y++)
      m.push(t.addDays(v, y));
    const h = t.date();
    return s(m, h);
  }), c = x(() => {
    const v = o.value.flat(), m = t.date();
    return s(v, m);
  }), d = x(() => o.value.map((v) => v.length ? t.getWeek(v[0], e.firstDayOfWeek) : null));
  function f(v) {
    if (e.disabled) return !0;
    const m = t.date(v);
    return e.min && t.isAfter(t.date(e.min), m) || e.max && t.isAfter(m, t.date(e.max)) ? !0 : Array.isArray(e.allowedDates) && e.allowedDates.length > 0 ? !e.allowedDates.some((h) => t.isSameDay(t.date(h), m)) : typeof e.allowedDates == "function" ? !e.allowedDates(m) : !e.weekdays.includes(t.toJsDate(m).getDay());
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
const jv = U({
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
  ...jt(Uv(), ["displayValue"])
}, "VDatePickerMonth"), zv = ee()({
  name: "VDatePickerMonth",
  props: jv(),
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
    } = Gv(e), s = Na(), u = le(), c = le(), d = le(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && l.value.length > 0 && (u.value = l.value[0], l.value.length > 1 && (c.value = l.value[l.value.length - 1]));
    const v = x(() => {
      const g = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return l.value.length >= g;
    });
    re(r, (g, p) => {
      p && (d.value = s.isBefore(g[0].date, p[0].date));
    });
    function m(g) {
      const p = s.startOfDay(g);
      if (l.value.length === 0 ? u.value = void 0 : l.value.length === 1 && (u.value = l.value[0], c.value = void 0), !u.value)
        u.value = p, l.value = [u.value];
      else if (c.value)
        u.value = g, c.value = void 0, l.value = [u.value];
      else {
        if (s.isSameDay(p, u.value)) {
          u.value = void 0, l.value = [];
          return;
        } else s.isBefore(p, u.value) ? (c.value = s.endOfDay(u.value), u.value = p) : c.value = s.endOfDay(p);
        l.value = Dv(s, u.value, c.value);
      }
    }
    function h(g) {
      const p = l.value.findIndex((b) => s.isSameDay(b, g));
      if (p === -1)
        l.value = [...l.value, g];
      else {
        const b = [...l.value];
        b.splice(p, 1), l.value = b;
      }
    }
    function y(g) {
      e.multiple === "range" ? m(g) : e.multiple ? h(g) : l.value = [g];
    }
    ae(() => _("div", {
      class: "v-date-picker-month"
    }, [e.showWeek && _("div", {
      key: "weeks",
      class: "v-date-picker-month__weeks"
    }, [!e.hideWeekdays && _("div", {
      key: "hide-week-days",
      class: "v-date-picker-month__day"
    }, [Xe(" ")]), o.value.map((g) => _("div", {
      class: G(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
    }, [g]))]), E(Bt, {
      name: f.value
    }, {
      default: () => {
        var g;
        return [_("div", {
          ref: i,
          key: (g = r.value[0].date) == null ? void 0 : g.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((p) => _("div", {
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [p])), r.value.map((p, b) => {
          var C;
          const w = {
            props: {
              class: "v-date-picker-month__day-btn",
              color: p.isSelected || p.isToday ? e.color : void 0,
              disabled: p.isDisabled,
              icon: !0,
              ripple: !1,
              text: p.localized,
              variant: p.isSelected ? "flat" : p.isToday ? "outlined" : "text",
              onClick: () => y(p.date)
            },
            item: p,
            i: b
          };
          return v.value && !p.isSelected && (p.isDisabled = !0), _("div", {
            class: G(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": p.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": p.isHidden,
              "v-date-picker-month__day--selected": p.isSelected,
              "v-date-picker-month__day--week-end": p.isWeekEnd,
              "v-date-picker-month__day--week-start": p.isWeekStart
            }]),
            "data-v-date": p.isDisabled ? void 0 : p.isoDate
          }, [(e.showAdjacentMonths || !p.isAdjacent) && (((C = a.day) == null ? void 0 : C.call(a, w)) ?? E(mt, w.props, null))]);
        })])];
      }
    })]));
  }
}), Wv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), qv = ee()({
  name: "VDatePickerMonths",
  props: Wv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Na(), r = Ee(e, "modelValue"), l = x(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), Ki(12).map((u) => {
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
    return ae(() => _("div", {
      class: "v-date-picker-months",
      style: {
        height: ne(e.height)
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
      })) ?? E(mt, Z({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), Xv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), Yv = ee()({
  name: "VDatePickerYears",
  props: Xv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Na(), r = Ee(e, "modelValue"), l = x(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), Ki(d - c + 1, c).map((v) => {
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
      await Ne(), (u = o.el) == null || u.scrollIntoView({
        block: "center"
      });
    });
    function s(u) {
      return Array.isArray(e.allowedYears) && e.allowedYears.length ? e.allowedYears.includes(u) : typeof e.allowedYears == "function" ? e.allowedYears(u) : !0;
    }
    return ae(() => _("div", {
      class: "v-date-picker-years",
      style: {
        height: ne(e.height)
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
      })) ?? E(mt, Z({
        key: "month"
      }, d), null);
    })])])), {};
  }
}), Kv = {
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
function Zv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return _("div", {
    class: G(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function ml(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => Ra(t));
}
function Ra(e) {
  let t = [];
  if (!e) return t;
  const n = Kv[e];
  if (e !== n) {
    if (e.includes(",")) return gl(e);
    if (e.includes("@")) return ml(e);
    n.includes(",") ? t = gl(n) : n.includes("@") ? t = ml(n) : n && t.push(Ra(n));
  }
  return [Zv(e, t)];
}
function gl(e) {
  return e.replace(/\s/g, "").split(",").map(Ra);
}
const Qv = U({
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
  ...Rt(),
  ...He()
}, "VSkeletonLoader"), Jv = ee()({
  name: "VSkeletonLoader",
  props: Qv(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = nt(() => e.color), {
      dimensionStyles: r
    } = xt(e), {
      elevationClasses: l
    } = Dt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Fn(), u = x(() => Ra(tt(e.type).join(",")));
    return ae(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return _("div", Z({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, a.value, l.value],
        style: [i.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), eh = U({
  id: String,
  interactive: Boolean,
  text: String,
  ...jt(La({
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
}, "VTooltip"), th = ee()({
  name: "VTooltip",
  props: eh(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ee(e, "modelValue"), {
      scopeId: i
    } = Oa(), r = Nt(), l = R(() => e.id || `v-tooltip-${r}`), o = q(), s = x(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = x(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = x(() => Z({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ae(() => {
      const f = gn.filterProps(e);
      return E(gn, Z({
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
          for (var v = arguments.length, m = new Array(v), h = 0; h < v; h++)
            m[h] = arguments[h];
          return ((y = n.default) == null ? void 0 : y.call(n, ...m)) ?? e.text;
        }
      });
    }), zn({}, o);
  }
}), nh = { class: "d-flex" }, ah = { class: "gs-alert-bar__content" }, ih = { class: "gs-alert-bar__icon" }, rh = { class: "d-flex flex-column" }, lh = ["innerHTML"], oh = ["innerHTML"], sh = /* @__PURE__ */ Pe({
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
    return (a, i) => (H(), Y("div", {
      class: G(n.value),
      role: "alert"
    }, [
      _("div", nh, [
        _("div", ah, [
          _("div", ih, [
            E(de(Ce), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          _("div", rh, [
            e.title ? (H(), Y("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, lh)) : we("", !0),
            _("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, oh)
          ])
        ])
      ])
    ], 2));
  }
}), Re = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, i] of t)
    n[a] = i;
  return n;
}, uh = /* @__PURE__ */ Re(sh, [["__scopeId", "data-v-5fb92636"]]), ch = {
  key: 1,
  class: "text"
}, dh = /* @__PURE__ */ Pe({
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
    return (l, o) => je((H(), Ae(Sn(n.value), {
      class: G(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: he(() => [
        t.icon && !t.loading ? (H(), Ae(de(Ce), {
          key: 0,
          class: "icon"
        }, {
          default: he(() => [
            Xe(ce(t.icon), 1)
          ]),
          _: 1
        })) : we("", !0),
        l.$slots.default ? (H(), Y("span", ch, [
          Te(l.$slots, "default", {}, void 0, !0)
        ])) : we("", !0),
        t.loading ? (H(), Ae(de(Bo), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : we("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [rt, a.value]
    ]);
  }
}), fh = /* @__PURE__ */ Re(dh, [["__scopeId", "data-v-c9c252f8"]]);
var vh = Object.defineProperty, hh = Object.defineProperties, mh = Object.getOwnPropertyDescriptors, ya = Object.getOwnPropertySymbols, Ss = Object.prototype.hasOwnProperty, ks = Object.prototype.propertyIsEnumerable, yl = (e, t, n) => t in e ? vh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    Ss.call(t, n) && yl(e, n, t[n]);
  if (ya)
    for (var n of ya(t))
      ks.call(t, n) && yl(e, n, t[n]);
  return e;
}, gh = (e, t) => hh(e, mh(t)), Cs = (e, t) => {
  var n = {};
  for (var a in e)
    Ss.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ya)
    for (var a of ya(e))
      t.indexOf(a) < 0 && ks.call(e, a) && (n[a] = e[a]);
  return n;
}, bl;
function yh(e, t) {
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
function Da(e) {
  return !!(e && typeof e.then == "function");
}
function aa(e, t) {
  return Da(e) ? Promise.resolve(e).then(t) : t(e);
}
function Ja(e, t, n) {
  function a(i) {
    const r = t(i);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const i = n();
    return Da(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function pl(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function bh(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function _s(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ct(e) {
  return _s(e) || [];
}
function ph(e, t) {
  return bh(t) ? ct(t == null ? void 0 : t[e]) : ct(t);
}
function xi(e) {
  return Array.from(new Set(e));
}
function xs(e) {
  return e && e.replace(/\/+$/, "");
}
function wh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Sh = (e, t) => fetch(e, t);
function kh(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Es = (e = Sh) => (t, n) => {
  let a = kh(n == null ? void 0 : n.headers);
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
function Ch(e, t, n) {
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
        subscribeNs: (d) => (ct(d).forEach((f) => u.namespaces.add(f)), d === void 0 && u.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function _h(e, t) {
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
    onUpdate: Ch(a, e, t),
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
class wl extends Error {
  constructor(t, n, a = !1) {
    const { language: i, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = a, this.name = "RecordFetchError", this.language = i, this.namespace = r;
  }
}
class xh extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class Sl extends Error {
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
}, En = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, It = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Eh(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(h, y, g) {
    const p = It(h);
    s.set(p, {
      data: Ps(y),
      version: g
    }), e.onCacheChange.emit(h);
  }
  async function f(h) {
    function y(b) {
      const w = new wl(h, b);
      throw e.onError.emit(w), console.error(w), w;
    }
    const g = t(h);
    if (Da(g)) {
      const b = await g.catch(y);
      if (b !== void 0)
        return b;
    }
    const p = u[It(h)];
    if (typeof p == "function")
      try {
        return await p();
      } catch (b) {
        y(b);
      }
    else
      return p;
  }
  async function v(h, y) {
    let g;
    if (y)
      try {
        g = await n(h);
      } catch (p) {
        const b = new wl(h, p, !0);
        e.onError.emit(b), console.warn(b);
      }
    return g || (g = await f(h)), g;
  }
  const m = Object.freeze({
    addStaticData(h) {
      h && (u = Object.assign(Object.assign({}, u), h), Object.entries(h).forEach(([y, g]) => {
        if (typeof g != "function") {
          const p = En(y), b = s.get(y);
          (!b || b.version === 0) && d(p, g, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(h, y) {
      d(h, y, c);
    },
    exists(h, y = !1) {
      const g = s.get(It(h));
      return g && y ? g.version === c : !!g;
    },
    getRecord(h) {
      var y;
      return (y = s.get(It(a(h)))) === null || y === void 0 ? void 0 : y.data;
    },
    getTranslation(h, y) {
      var g;
      return (g = s.get(It(h))) === null || g === void 0 ? void 0 : g.data.get(y);
    },
    getTranslationNs(h, y, g) {
      var p;
      for (const b of h)
        for (const w of y) {
          const C = (p = s.get(It({ language: w, namespace: b }))) === null || p === void 0 ? void 0 : p.data.get(g);
          if (C != null)
            return [b];
        }
      return xi(h);
    },
    getTranslationFallback(h, y, g) {
      var p;
      for (const b of h)
        for (const w of y) {
          const C = (p = s.get(It({ language: w, namespace: b }))) === null || p === void 0 ? void 0 : p.data.get(g);
          if (C != null)
            return C;
        }
    },
    changeTranslation(h, y, g) {
      var p;
      const b = (p = s.get(It(h))) === null || p === void 0 ? void 0 : p.data;
      b == null || b.set(y, g), e.onCacheChange.emit(Object.assign(Object.assign({}, h), { key: y }));
    },
    isFetching(h) {
      if (i())
        return !0;
      if (h === void 0)
        return o.size > 0;
      const y = ct(h);
      return !!Array.from(o.keys()).find((g) => y.includes(En(g).namespace));
    },
    isLoading(h, y) {
      const g = ct(y);
      return !!(i() || Array.from(o.keys()).find((p) => {
        const b = En(p);
        return (!g.length || g.includes(b.namespace)) && !m.exists({
          namespace: b.namespace,
          language: h
        });
      }));
    },
    async loadRecords(h, y) {
      const g = h.map((b) => {
        const w = a(b), C = It(w), k = o.get(C);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: w,
            cacheKey: C
          };
        const P = v(w, y) || Promise.resolve(void 0);
        return o.set(C, P), {
          new: !0,
          promise: P,
          keyObject: w,
          cacheKey: C
        };
      });
      r.notify(), l.notify();
      const p = await Promise.all(g.map((b) => b.promise));
      return g.forEach((b, w) => {
        const C = o.get(b.cacheKey) !== b.promise;
        if (b.new && !C) {
          o.delete(b.cacheKey);
          const k = p[w];
          k ? m.addRecord(b.keyObject, k) : m.getRecord(b.keyObject) || m.addRecord(b.keyObject, {});
        }
      }), r.notify(), l.notify(), g.map((b) => m.getRecord(b.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, g]) => Object.assign(Object.assign({}, En(y)), { data: g.data }));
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
const Ph = {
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
}, Ei = "invalid", Ah = "https://app.tolgee.io", Ih = ({ key: e }) => e, Th = {
  defaultNs: "",
  observerOptions: Ph,
  observerType: "invisible",
  onFormatError: Ei,
  apiUrl: Ah,
  fetch: Es(),
  onTranslationMissing: Ih
}, Pi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function kl(e, t) {
  const n = Pi(Th, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = xs(n.apiUrl), e != null && e.fetch && (n.fetch = Es(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Vh(e, t, n, a, i, r, l, o) {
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
    const B = S.map(({ key: M, ns: Q, defaultValue: oe }) => ({
      key: M,
      defaultValue: oe,
      fallbackNamespaces: a(Q),
      namespace: i({ key: M, ns: Q })[0],
      translation: r({
        key: M,
        ns: Q
      })
    }));
    (T = u.ui) === null || T === void 0 || T.handleElementClick(B, A);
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
  function m(S) {
    u.observer = S == null ? void 0 : S();
  }
  function h() {
    return !!u.observer;
  }
  function y(S) {
    S && u.formatters.push(S);
  }
  function g(S) {
    u.finalFormatter = S;
  }
  function p(S) {
    s.ui = S;
  }
  function b() {
    return !!s.ui;
  }
  function w(S) {
    u.languageStorage = S;
  }
  function C(S) {
    u.languageDetector = S;
  }
  function k() {
    return Ja(o.onError, (S) => new Sl("Tolgee: Failed to load language", S), () => {
      var S;
      return (S = u.languageStorage) === null || S === void 0 ? void 0 : S.getLanguage(v());
    });
  }
  function P() {
    if (!u.languageDetector)
      return;
    const S = n();
    return Ja(o.onError, (A) => new xh("Tolgee: Failed to detect language", A), () => {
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
  function j(S, A) {
    const T = Object.freeze({
      setFinalFormatter: g,
      addFormatter: y,
      setObserver: m,
      hasObserver: h,
      setUi: p,
      hasUi: b,
      setDevBackend: N,
      addBackend: I,
      setLanguageDetector: C,
      setLanguageStorage: w
    });
    A(S, T);
  }
  const F = Object.freeze({
    addPlugin: j,
    findPositions: d,
    run() {
      var S, A;
      const { apiKey: T, apiUrl: B, projectId: M, observerOptions: Q, tagNewKeys: oe, filterTag: me } = t();
      u.ui = (S = s.ui) === null || S === void 0 ? void 0 : S.call(s, {
        apiKey: T,
        apiUrl: B,
        projectId: M,
        highlight: F.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (V) => o.onPermanentChange.emit(V),
        tagNewKeys: oe,
        filterTag: me
      }), (A = u.observer) === null || A === void 0 || A.run({
        mouseHighlight: !0,
        options: Q,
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
      return aa(A, (T) => (!S || S.includes(T)) && T ? T : P());
    },
    setStoredLanguage(S) {
      return Ja(o.onError, (A) => new Sl("Tolgee: Failed to store language", A), () => {
        var A;
        return (A = u.languageStorage) === null || A === void 0 ? void 0 : A.setLanguage(S, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: S, namespace: A }) => {
      for (const T of u.backends) {
        const B = await T.getRecord(Object.assign({
          language: S,
          namespace: A
        }, v()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: S, namespace: A }) => {
      var T;
      const { apiKey: B, apiUrl: M, projectId: Q, filterTag: oe } = t();
      return (T = u.devBackend) === null || T === void 0 ? void 0 : T.getRecord(Object.assign({
        apiKey: B,
        apiUrl: M,
        projectId: Q,
        language: S,
        namespace: A,
        filterTag: oe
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
      var T, B;
      return ((B = (T = u.observer) === null || T === void 0 ? void 0 : T.highlight) === null || B === void 0 ? void 0 : B.call(T, S, A)) || { unhighlight() {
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
      var A, { formatEnabled: T } = S, B = As(S, ["formatEnabled"]);
      const { key: M, translation: Q, defaultValue: oe, noWrap: me, params: V, ns: O, orEmpty: L } = B, $ = Q ?? oe;
      let K = "";
      Q == null && (K = t().onTranslationMissing(B));
      let X = $ ?? (L ? "" : K);
      const W = e(), z = T || !(!((A = u.observer) === null || A === void 0) && A.outputNotFormattable), ue = (ge) => u.observer && !me ? u.observer.wrap({
        key: M,
        translation: ge,
        defaultValue: oe,
        params: V,
        ns: O
      }) : ge;
      X = ue(X);
      try {
        if ($ && W && z)
          for (const ge of u.formatters)
            X = ge.format({
              translation: X,
              language: W,
              params: V
            });
        u.finalFormatter && $ && W && z && (X = u.finalFormatter.format({
          translation: X,
          language: W,
          params: V
        }));
      } catch (ge) {
        console.error(ge);
        const Be = wh(ge) || Ei, _e = t().onFormatError, ye = typeof _e;
        ye === "string" ? X = _e : ye === "function" ? X = _e(Be, B) : X = Ei, X = ue(X);
      }
      return X;
    }
  });
  return F;
}
const Cl = (e, t, n) => {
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
function Bh(e, t, n) {
  let a = kl(), i;
  const r = Object.freeze({
    init(l) {
      a = kl(l, a);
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
      ct(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 ? a.activeNamespaces.set(s, u + 1) : a.activeNamespaces.set(s, 1);
      });
    },
    removeActiveNs(l) {
      ct(l).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 && u > 1 ? a.activeNamespaces.set(s, u - 1) : a.activeNamespaces.delete(s);
      });
    },
    getRequiredNamespaces() {
      return xi([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...ct(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(l) {
      const o = l || r.getLanguage();
      return o ? xi([
        o,
        ...ph(o, a.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return ct(a.initialOptions.fallbackNs);
    },
    getDefaultNs(l) {
      return l === void 0 ? a.initialOptions.defaultNs : l;
    },
    getAvailableLanguages() {
      if (a.initialOptions.availableLanguages)
        return a.initialOptions.availableLanguages;
      if (a.initialOptions.staticData) {
        const l = Object.keys(a.initialOptions.staticData).map((o) => En(o).language);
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
function Oh(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: r } = e, l = As(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: r
  }), { params: Object.assign({}, l) });
}
const ba = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Oh(a)), n)), n;
};
function Lh({ options: e }) {
  const t = _h(s, u), n = Cl(!1, () => l.isFetching(), t.onFetchingChange.emit), a = Cl(!1, () => C.isLoading(), t.onLoadingChange.emit), i = Bh(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = Vh(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, g, f, t), l = Eh(t, r.getBackendRecord, r.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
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
    return [...ct(u(k)), ...s()];
  }
  function d(k) {
    return [
      ...ct(k ?? u()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(k, P, I) {
    const N = i.withDefaultNs(k), j = l.getTranslation(N, P);
    return l.changeTranslation(N, P, I), {
      revert() {
        l.changeTranslation(N, P, j);
      }
    };
  }
  function v(k) {
    i.init(k), l.addStaticData(i.getInitialOptions().staticData);
  }
  function m(k, P) {
    const I = i.getFallbackLangs(k), N = d(P), j = [];
    return I.forEach((F) => {
      N.forEach((S) => {
        l.exists({ language: F, namespace: S }, !0) || j.push({ language: F, namespace: S });
      });
    }), j;
  }
  function h(k, P) {
    const I = m(k, P);
    if (I.length)
      return aa(C.loadRecords(I), () => {
      });
  }
  function y({ key: k, ns: P }) {
    const I = i.getFallbackLangs(), N = c(P ?? void 0);
    return l.getTranslationNs(N, I, k);
  }
  function g({ key: k, ns: P, language: I }) {
    const N = c(P ?? void 0), j = i.getFallbackLangs(I);
    return l.getTranslationFallback(N, j, k);
  }
  function p() {
    const k = aa(b(), () => h());
    if (Da(k))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(k).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function b() {
    if (i.getLanguage())
      return;
    const P = r.getInitialLanguage();
    return aa(P, (I) => {
      const N = I || i.getInitialOptions().defaultLanguage;
      N && i.setLanguage(N);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(pl("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(pl(["defaultLanguage", "language"]));
  }
  const C = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
    init: v,
    getTranslation: g,
    changeTranslation: f,
    getTranslationNs: y,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(k) {
      i.getPendingLanguage() === k && i.getLanguage() === k || (i.setPendingLanguage(k), i.isRunning() && await h(k), k === i.getPendingLanguage() && (i.setLanguage(k), await r.setStoredLanguage(k)));
    },
    async addActiveNs(k, P) {
      P || i.addActiveNs(k), i.isRunning() && await h(void 0, k);
    },
    loadRecords(k) {
      return l.loadRecords(k, C.isDev());
    },
    async loadRecord(k) {
      return (await C.loadRecords([k]))[0];
    },
    isLoading(k) {
      return l.isLoading(i.getLanguage(), k);
    },
    isLoaded(k) {
      const P = i.getLanguage();
      if (!P)
        return !1;
      const I = i.getFallbackLangs(P), N = d(k), j = [];
      return I.forEach((F) => {
        N.forEach((S) => {
          l.exists({ language: F, namespace: S }) || j.push({ language: F, namespace: S });
        });
      }), j.length === 0;
    },
    t: (...k) => {
      const P = ba(...k), I = g(P);
      return r.formatTranslation(Object.assign(Object.assign({}, P), { translation: I }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return w(), i.isRunning() || (i.setRunning(!0), r.run(), o = p()), Promise.resolve(o);
    },
    stop() {
      i.isRunning() && (r.stop(), i.setRunning(!1));
    }
  }));
  return C;
}
function Nh(e) {
  const t = Lh({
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
const Rh = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Pi(e.options, n), t;
    },
    init(n) {
      const a = Nh(Pi(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, Is = 0, Ai = 1, Dh = 2;
let Mh = class extends Error {
  constructor(t, n, a) {
    let i, r = "";
    t === Is ? i = "Empty parameter" : t === Ai ? (i = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function _l(e) {
  return /\s/.test(e);
}
const Ft = 0, Ii = 1, ia = 2, ei = 3, ti = 4, Fh = /* @__PURE__ */ new Set([
  ia,
  Ii,
  Ft
]), Ti = "'", Hh = /* @__PURE__ */ new Set(["{", "}", Ti]), $h = (e) => /[0-9a-zA-Z_]/.test(e);
function Uh(e) {
  let t = Ft, n = "", a = "", i = "";
  const r = [], l = [];
  let o = 0;
  function s(f) {
    throw new Mh(f, o, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    $h(i) || s(Ai), a += i;
  }, d = () => {
    a === "" && s(Is), l.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case Ft:
        i === Ti ? (n += i, t = Ii) : i === "{" ? (u(), t = ei) : (n += i, t = Ft);
        break;
      case Ii:
        Hh.has(i) ? (n = n.slice(0, -1) + i, t = ia) : (n += i, t = Ft);
        break;
      case ia:
        i === Ti ? t = Ft : (n += i, t = ia);
        break;
      case ei:
        i === "}" ? (d(), t = Ft) : _l(i) ? a !== "" && (d(), t = ti) : (c(), t = ei);
        break;
      case ti:
        i == "}" ? t = Ft : _l(i) ? t = ti : s(Ai);
    }
  return Fh.has(t) || s(Dh), u(), [r, l];
}
function Gh(e, t) {
  const [n, a] = Uh(e), i = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const l = t == null ? void 0 : t[a[r - 1]];
    if (l === void 0)
      throw new Error(`Missing parameter "${a[r - 1]}" in "${e}"`);
    i.push(String(l)), i.push(n[r]);
  }
  return i.join("");
}
function jh() {
  return {
    format: ({ translation: e, params: t }) => Gh(e, t)
  };
}
const zh = () => (e, t) => (t.setFinalFormatter(jh()), e);
var ni = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, xl = {};
(function(e) {
  function t(g, p) {
    var b;
    return g instanceof Buffer ? b = g : b = Buffer.from(g.buffer, g.byteOffset, g.byteLength), b.toString(p);
  }
  var n = function(g) {
    return Buffer.from(g);
  };
  function a(g) {
    for (var p = 0, b = Math.min(256 * 256, g.length + 1), w = new Uint16Array(b), C = [], k = 0; ; ) {
      var P = p < g.length;
      if (!P || k >= b - 1) {
        var I = w.subarray(0, k), N = I;
        if (C.push(String.fromCharCode.apply(null, N)), !P)
          return C.join("");
        g = g.subarray(p), p = 0, k = 0;
      }
      var j = g[p++];
      if ((j & 128) === 0)
        w[k++] = j;
      else if ((j & 224) === 192) {
        var F = g[p++] & 63;
        w[k++] = (j & 31) << 6 | F;
      } else if ((j & 240) === 224) {
        var F = g[p++] & 63, S = g[p++] & 63;
        w[k++] = (j & 31) << 12 | F << 6 | S;
      } else if ((j & 248) === 240) {
        var F = g[p++] & 63, S = g[p++] & 63, A = g[p++] & 63, T = (j & 7) << 18 | F << 12 | S << 6 | A;
        T > 65535 && (T -= 65536, w[k++] = T >>> 10 & 1023 | 55296, T = 56320 | T & 1023), w[k++] = T;
      }
    }
  }
  function i(g) {
    for (var p = 0, b = g.length, w = 0, C = Math.max(32, b + (b >>> 1) + 7), k = new Uint8Array(C >>> 3 << 3); p < b; ) {
      var P = g.charCodeAt(p++);
      if (P >= 55296 && P <= 56319) {
        if (p < b) {
          var I = g.charCodeAt(p);
          (I & 64512) === 56320 && (++p, P = ((P & 1023) << 10) + (I & 1023) + 65536);
        }
        if (P >= 55296 && P <= 56319)
          continue;
      }
      if (w + 4 > k.length) {
        C += 8, C *= 1 + p / g.length * 2, C = C >>> 3 << 3;
        var N = new Uint8Array(C);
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
  var r = "Failed to ", l = function(g, p, b) {
    if (g)
      throw new Error("".concat(r).concat(p, ": the '").concat(b, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, s = o ? n : i;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(g, p) {
    return l(p && p.stream, "encode", "stream"), s(g);
  };
  function c(g) {
    var p;
    try {
      var b = new Blob([g], { type: "text/plain;charset=UTF-8" });
      p = URL.createObjectURL(b);
      var w = new XMLHttpRequest();
      return w.open("GET", p, !1), w.send(), w.responseText;
    } finally {
      p && URL.revokeObjectURL(p);
    }
  }
  var d = !o && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = a;
  o ? v = t : d && (v = function(g) {
    try {
      return c(g);
    } catch {
      return a(g);
    }
  });
  var m = "construct 'TextDecoder'", h = "".concat(r, " ").concat(m, ": the ");
  function y(g, p) {
    l(p && p.fatal, m, "fatal"), g = g || "utf-8";
    var b;
    if (o ? b = Buffer.isEncoding(g) : b = f.indexOf(g.toLowerCase()) !== -1, !b)
      throw new RangeError("".concat(h, " encoding label provided ('").concat(g, "') is invalid."));
    this.encoding = g, this.fatal = !1, this.ignoreBOM = !1;
  }
  y.prototype.decode = function(g, p) {
    l(p && p.stream, "decode", "stream");
    var b;
    return g instanceof Uint8Array ? b = g : g.buffer instanceof ArrayBuffer ? b = new Uint8Array(g.buffer) : b = new Uint8Array(g), v(b, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || y;
})(typeof window < "u" ? window : ni);
const Wh = /* @__PURE__ */ yh({
  __proto__: null,
  default: xl
}, [xl]);
(bl = console.assert) == null || bl.call(console, Wh);
function qh(e, t) {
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
function Xh({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: a = 1,
  timeout: i = 300
}) {
  let r = !1;
  const l = () => new Promise((s, u) => {
    const c = qh(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(m, i);
    function f(h) {
      clearTimeout(d), v(), s(h);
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
function Yh() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: a, promise: i } = Xh({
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
const Kh = "tolgee-in-context-tools.umd.min.js", Zh = "@tolgee/in-context-tools", Qh = "InContextTools", Jh = "https://cdn.jsdelivr.net/npm";
function em(e) {
  return new Promise((t, n) => {
    const a = document.createElement("script");
    a.src = e, a.addEventListener("load", () => t()), a.addEventListener("error", (i) => n(i.error)), document.head.appendChild(a);
  });
}
let ai = null;
function tm(e) {
  return ai || (ai = em(
    `${Jh}/@tolgee/web@${e}/dist/${Kh}`
  ).then(() => window[Zh][Qh])), ai;
}
const Ts = "__tolgee_apiKey", Vs = "__tolgee_apiUrl";
function El() {
  const e = sessionStorage.getItem(Ts) || void 0, t = sessionStorage.getItem(Vs) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function nm() {
  sessionStorage.removeItem(Ts), sessionStorage.removeItem(Vs);
}
function am(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Bs = () => (e) => e;
const im = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
im() && (Bs = () => (e) => {
  const t = Yh(), n = () => ({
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
    const r = await tm(
      "prerelease"
    );
    return (l) => {
      const o = El();
      return l.addPlugin(r({ credentials: o })), l;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && am(() => {
      t.update(n()).catch(nm);
    });
  }), El() && a().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const rm = (e, t, n, a) => {
  var i = a, { signal: r } = i, l = Cs(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, cn({ signal: o.signal }, l));
    let d = !1;
    function f(h) {
      !d && s(h), d = !0;
    }
    function v(h) {
      !d && u(h), d = !0;
    }
    function m() {
      const h = new Error(`TIMEOUT: ${t}`);
      o.abort(h), v(h);
    }
    if (r && r.addEventListener("abort", m), n !== void 0) {
      const h = setTimeout(m, n);
      c.finally(() => clearTimeout(h));
    }
    c.catch(v).then(f);
  });
};
function Pl(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const lm = ({ namespace: e, language: t, prefix: n }) => e ? `${Pl(n)}/${e}/${t}.json` : `${Pl(n)}/${t}.json`;
function om(e) {
  return e.json();
}
const Al = {
  prefix: "/i18n",
  getPath: lm,
  getData: om,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function sm(e) {
  const t = gh(cn(cn({}, Al), e), {
    headers: cn(cn({}, Al.headers), e == null ? void 0 : e.headers)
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
        const v = await rm(d, f, l, cn({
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
const um = (e) => (t, n) => (n.addBackend(sm(e)), t);
function cm() {
  return Rh().use(Bs());
}
const dm = () => (e) => e;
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
    const t = Ve("tolgeeContext");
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
    }), Xi(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Os = (e) => {
  const t = _s(e), n = Ve("tolgeeContext"), a = x(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), r = a.value.onNsUpdate(() => {
    i.value = s(), l.value = !a.value.isLoaded(t);
  });
  r.subscribeNs(t), a.value.addActiveNs(t), Xi(() => {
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
    const { t: e } = Os();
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
  const { t, isLoading: n } = Os(e);
  return { t: x(() => (...i) => {
    const r = ba(...i);
    return t.value(r);
  }), isLoading: n };
}, fm = {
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
        const s = ba(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ba(...o);
        return n.t(Object.assign(Object.assign({}, s), { noWrap: !0 }));
      } });
      i.value.tolgee = l(), re(() => i.value.isInitialRender, (o) => {
        o || (i.value.tolgee = r());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => i.value.tolgee.t(...r), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, vm = ["disabled", "aria-label"], hm = {
  key: 0,
  class: "gs-copy-button__label"
}, mm = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, gm = 2e3, ym = /* @__PURE__ */ Pe({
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
      r.value = m, clearTimeout(l), l = setTimeout(() => r.value = "idle", gm);
    }
    async function v() {
      var m;
      if (!s.value) {
        try {
          if (!((m = navigator.clipboard) != null && m.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (h) {
          if (o) return;
          f("failed"), a("error", h);
          return;
        }
        o || (f("copied"), a("copied"));
      }
    }
    return Qe(() => {
      o = !0, clearTimeout(l);
    }), (m, h) => (H(), Y("button", {
      type: "button",
      class: G([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${r.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: s.value,
      "aria-label": u.value ? de(i)("copy") : void 0,
      onClick: v
    }, [
      E(de(Ce), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: he(() => [
          Xe(ce(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? we("", !0) : (H(), Y("span", hm, [
        (H(!0), Y(fe, null, Ye(c.value, (y, g) => (H(), Y("span", {
          key: g,
          class: G([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": g === r.value }
          ])
        }, ce(y), 3))), 128))
      ])),
      _("span", mm, ce(r.value === "idle" ? "" : c.value[r.value]), 1)
    ], 10, vm));
  }
}), Ls = /* @__PURE__ */ Re(ym, [["__scopeId", "data-v-cca9e044"]]), bm = { class: "gs-code-block__header" }, pm = {
  key: 0,
  class: "gs-code-block__title"
}, wm = { class: "gs-code-block__pre" }, Sm = /* @__PURE__ */ Pe({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = kn();
    return (a, i) => (H(), Y("div", {
      class: G(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      _("div", bm, [
        t.title ? (H(), Y("span", pm, ce(t.title), 1)) : we("", !0),
        E(Ls, {
          class: "gs-code-block__copy",
          text: t.code,
          label: de(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      _("pre", wm, [
        _("code", null, ce(t.code), 1)
      ])
    ], 2));
  }
}), km = /* @__PURE__ */ Re(Sm, [["__scopeId", "data-v-0e5a9a88"]]), Cm = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], _m = {
  key: 0,
  class: "gs-color-picker-label"
}, xm = /* @__PURE__ */ Pe({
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
    return (f, v) => (H(), Ae(de(Wn), {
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
        _("div", Z({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, m, {
          onClick: v[1] || (v[1] = on(() => {
          }, ["stop"])),
          onKeydown: [
            dn(on(c, ["prevent"]), ["enter"]),
            dn(on(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (H(), Y("label", _m, ce(e.label), 1)) : we("", !0),
          E(de(Nn), {
            "aria-label": e.label || r.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (h) => a("update:modelValue", h))
          }, xa({
            prepend: he(() => [
              _("div", {
                style: te({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: he(() => [
                E(de(Ce), {
                  "aria-label": de(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Zt(d, ["stop"]),
                  onKeydown: [
                    dn(on(d, ["prevent", "stop"]), ["enter"]),
                    dn(on(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Cm)
      ]),
      default: he(() => [
        E(de(Uf), null, {
          default: he(() => [
            E(de(ys), { class: "pa-0" }, {
              default: he(() => [
                E(de(Hv), {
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
}), Em = /* @__PURE__ */ Re(xm, [["__scopeId", "data-v-3fb49d05"]]), Pm = {
  key: 0,
  class: "gs-amount-picker__header"
}, Am = {
  key: 0,
  class: "gs-amount-picker__label"
}, Im = ["aria-label"], Tm = ["aria-pressed", "disabled", "onClick"], Vm = ["aria-pressed", "aria-label", "disabled"], Bm = {
  key: 1,
  class: "gs-amount-picker__result"
}, Om = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Lm = { class: "gs-amount-picker__field" }, Nm = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby"], Rm = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Dm = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Mm = /* @__PURE__ */ Pe({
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
    const n = e, a = t, i = Xl(), { t: r } = kn(), l = (S) => n.presets.some((A) => A.value === S), o = q(n.modelValue > 0 && !l(n.modelValue)), s = x(() => n.otherLabel ?? r.value("amount_picker_other")), u = x(() => n.emptyText ?? r.value("amount_picker_empty")), c = x(() => !o.value && n.modelValue > 0 && !!i.result), d = x(() => !o.value && n.modelValue <= 0);
    function f(S) {
      return !o.value && S.value === n.modelValue;
    }
    function v(S) {
      if (n.disabled) return;
      const A = f(S);
      o.value = !1;
      const T = A ? 0 : S.value;
      a("update:model-value", T), T > 0 && a("select", { source: "preset", value: T });
    }
    const m = q(null), h = q(n.modelValue > 0 ? String(n.modelValue) : ""), y = q(null), g = (S) => {
      const A = S === "" ? 0 : Number(S);
      return Number.isNaN(A) ? 0 : A;
    }, p = x(() => n.rules), b = x(() => g(h.value));
    re(
      () => n.modelValue,
      (S) => {
        !o.value && S > 0 && !l(S) && (o.value = !0), g(h.value) !== S && (h.value = S > 0 ? String(S) : "");
      }
    );
    async function w() {
      var S;
      if (!n.disabled) {
        if (o.value) {
          o.value = !1, h.value = "", a("update:model-value", 0);
          return;
        }
        o.value = !0, a("update:model-value", n.modelValue), await Ne(), (S = m.value) == null || S.focus();
      }
    }
    function C(S) {
      if (n.disabled) return;
      const A = S.target.value;
      h.value = A, k = !0;
      const T = g(A);
      T < 0 || a("update:model-value", T);
    }
    let k = !1, P = !1;
    async function I(S) {
      var B;
      if (n.disabled || !k) return;
      const A = g(S.target.value);
      if (A <= 0) return;
      const T = await ((B = y.value) == null ? void 0 : B.validate());
      T != null && T.length || (k = !1, a("select", { source: "custom", value: A }));
    }
    function N() {
      P = document.activeElement === m.value;
    }
    function j(S) {
      if (P) {
        P = !1;
        return;
      }
      I(S);
    }
    function F(S) {
      document.activeElement === m.value && S.preventDefault();
    }
    return (S, A) => (H(), Y("div", {
      class: G(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || S.$slots["label-aside"] ? (H(), Y("div", Pm, [
        e.label ? (H(), Y("span", Am, ce(e.label), 1)) : we("", !0),
        Te(S.$slots, "label-aside", {}, void 0, !0)
      ])) : we("", !0),
      _("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: te({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: N
      }, [
        (H(!0), Y(fe, null, Ye(e.presets, (T) => (H(), Y("button", {
          key: T.value,
          type: "button",
          class: G([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": f(T) }
          ]),
          "aria-pressed": f(T),
          disabled: e.disabled,
          onClick: (B) => v(T)
        }, [
          _("span", null, ce(T.label), 1),
          Te(S.$slots, "option", {
            preset: T,
            selected: f(T)
          }, void 0, !0)
        ], 10, Tm))), 128)),
        _("button", {
          type: "button",
          class: G(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": s.value,
          disabled: e.disabled,
          onClick: w
        }, [
          E(de(Ce), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          _("span", null, ce(s.value), 1)
        ], 10, Vm)
      ], 44, Im),
      c.value ? (H(), Y("div", Bm, [
        Te(S.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (H(), Y("div", Om, [
        Te(S.$slots, "empty", {}, () => [
          Xe(ce(u.value), 1)
        ], !0)
      ])) : o.value ? (H(), Ae(de(Vn), {
        key: 3,
        ref_key: "field",
        ref: y,
        class: "gs-amount-picker__validator",
        "model-value": b.value,
        rules: p.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: he(({ messagesId: T, isValid: B }) => [
          _("div", Lm, [
            _("input", {
              ref_key: "input",
              ref: m,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: h.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel ?? e.label,
              "aria-invalid": B.value === !1 ? !0 : void 0,
              "aria-describedby": B.value === !1 ? T.value : void 0,
              onInput: C,
              onKeydown: dn(I, ["enter"]),
              onBlur: j,
              onWheel: F
            }, null, 40, Nm),
            e.unitLabel ? (H(), Y("span", Rm, ce(e.unitLabel), 1)) : we("", !0),
            S.$slots["field-aside"] ? (H(), Y("div", Dm, [
              Te(S.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : we("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : we("", !0)
    ], 2));
  }
}), Fm = /* @__PURE__ */ Re(Mm, [["__scopeId", "data-v-5a0d6154"]]), Hm = ["src", "alt"], $m = { class: "gs-media-card__title-row" }, Um = {
  key: 0,
  class: "gs-media-card__title-action"
}, Gm = {
  key: 1,
  class: "gs-media-card__media-extra"
}, jm = {
  key: 0,
  class: "gs-media-card__body"
}, zm = {
  key: 0,
  class: "gs-media-card__footer"
}, Wm = /* @__PURE__ */ Pe({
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
    return (t, n) => (H(), Y("article", {
      class: G(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      _("div", {
        class: "gs-media-card__band",
        style: te({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (H(), Y("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Hm)) : we("", !0),
        _("div", $m, [
          (H(), Ae(Sn(e.titleTag), { class: "gs-media-card__title" }, {
            default: he(() => [
              Xe(ce(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (H(), Y("div", Um, [
            Te(t.$slots, "title-action", {}, void 0, !0)
          ])) : we("", !0)
        ]),
        t.$slots["media-extra"] ? (H(), Y("div", Gm, [
          Te(t.$slots, "media-extra", {}, void 0, !0)
        ])) : we("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (H(), Y("div", jm, [
        Te(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (H(), Y("div", zm, [
          Te(t.$slots, "footer", {}, void 0, !0)
        ])) : we("", !0)
      ])) : we("", !0)
    ], 2));
  }
}), qm = /* @__PURE__ */ Re(Wm, [["__scopeId", "data-v-a78d424a"]]);
function pa(e) {
  return (e ?? []).some((t) => t.type === Gl ? !1 : t.type === zl ? typeof t.children == "string" && t.children.trim() !== "" : t.type === fe ? pa(t.children) : !0);
}
const wa = (e) => e.nodes ?? [];
wa.props = ["nodes"];
const Xm = { class: "gs-side-sheet__header" }, Ym = { class: "gs-side-sheet__heading" }, Km = ["id"], Zm = ["aria-label"], Qm = { class: "gs-side-sheet__body" }, Jm = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let Vi = null;
typeof document < "u" && document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    Vi = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null;
  },
  !0
);
const eg = /* @__PURE__ */ Pe({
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
  emits: ["update:modelValue", "close", "afterEnter", "afterLeave"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = kn(), r = Nt(), l = Yl(), o = q(null), s = () => ["gs-side-sheet", l.class, l.contentClass, l["content-class"]], u = (b) => b === "role" || b.startsWith("aria-"), c = () => Object.fromEntries(Object.entries(l).filter(([b]) => u(b))), d = () => {
      const b = ["class", "contentClass", "content-class"], w = Object.entries(l).filter(([C]) => !b.includes(C) && !u(C));
      return Z(Object.fromEntries(w), { onKeydown: h });
    };
    let f = null;
    function v() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function m(b) {
      b || v();
    }
    function h(b) {
      b.key === "Escape" && (b.isComposing || b.keyCode === 229 || b.defaultPrevented) && b.stopPropagation();
    }
    function y() {
      const b = document.activeElement, w = !b || b === document.body ? Vi : b;
      if (Vi = null, !(w instanceof HTMLElement) || !w.isConnected) return null;
      const C = w.closest(".v-overlay"), k = C != null && C.classList.contains("v-menu") ? C.id : "";
      return (k ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (I) => I.getAttribute("aria-controls") === k
      ) : void 0) ?? w;
    }
    function g(b) {
      if (typeof b.checkVisibility == "function" && !b.checkVisibility()) return !1;
      for (let w = b; w; w = w.parentElement)
        if (getComputedStyle(w).display === "none") return !1;
      return !0;
    }
    function p() {
      var k, P;
      const b = document.activeElement, w = !!(b != null && b.closest(".v-overlay")) && !b.closest(".v-overlay--active"), C = !b || b === document.body || !!((P = (k = o.value) == null ? void 0 : k.contentEl) != null && P.contains(b)) || w;
      f != null && f.isConnected && f !== document.body && g(f) && C && f.focus(), f = null;
    }
    return re(
      () => n.modelValue,
      async (b) => {
        if (b) {
          f = y();
          return;
        }
        await Ne(), p();
      },
      { immediate: !0 }
    ), Qe(() => Ne(p)), (b, w) => (H(), Ae(de(Of), Z({
      ref_key: "dialog",
      ref: o,
      class: "gs-side-sheet-root",
      "content-class": s(),
      "content-props": d(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !b.$slots.header ? de(r) : void 0,
      "aria-label": e.ariaLabel ?? (b.$slots.header ? e.title : void 0)
    }, c(), {
      "onUpdate:modelValue": m,
      onAfterEnter: w[0] || (w[0] = (C) => a("afterEnter")),
      onAfterLeave: w[1] || (w[1] = (C) => a("afterLeave"))
    }), {
      default: he(() => {
        var C, k;
        return [
          _("div", Xm, [
            _("div", Ym, [
              Te(b.$slots, "header", { close: v }, () => [
                e.title ? (H(), Y("h2", {
                  key: 0,
                  id: de(r),
                  class: "gs-side-sheet__title"
                }, ce(e.title), 9, Km)) : we("", !0)
              ])
            ]),
            _("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || de(i)("close"),
              onClick: v
            }, [
              E(de(Ce), { "aria-hidden": "true" }, {
                default: he(() => [...w[2] || (w[2] = [
                  Xe("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Zm)
          ]),
          _("div", Qm, [
            Te(b.$slots, "default")
          ]),
          (H(!0), Y(fe, null, Ye([(k = (C = b.$slots).footer) == null ? void 0 : k.call(C)], (P, I) => (H(), Y(fe, { key: I }, [
            de(pa)(P) ? (H(), Y("div", Jm, [
              E(de(wa), { nodes: P }, null, 8, ["nodes"])
            ])) : we("", !0)
          ], 64))), 128))
        ];
      }),
      _: 3
    }, 16, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
  }
}), tg = { class: "gs-empty-state" }, ng = {
  key: 0,
  class: "gs-empty-state__illustration"
}, ag = {
  key: 0,
  class: "gs-empty-state__text"
}, ig = {
  key: 0,
  class: "gs-empty-state__actions"
}, rg = /* @__PURE__ */ Pe({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => {
      var a, i, r, l;
      return H(), Y("div", tg, [
        (H(!0), Y(fe, null, Ye([(i = (a = t.$slots).illustration) == null ? void 0 : i.call(a)], (o, s) => (H(), Y(fe, { key: s }, [
          de(pa)(o) ? (H(), Y("div", ng, [
            E(de(wa), { nodes: o }, null, 8, ["nodes"])
          ])) : we("", !0)
        ], 64))), 128)),
        (H(), Ae(Sn(e.titleTag), { class: "gs-empty-state__title" }, {
          default: he(() => [
            Xe(ce(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (H(), Y("p", ag, ce(e.text), 1)) : we("", !0),
        (H(!0), Y(fe, null, Ye([(l = (r = t.$slots).actions) == null ? void 0 : l.call(r)], (o, s) => (H(), Y(fe, { key: s }, [
          de(pa)(o) ? (H(), Y("div", ig, [
            E(de(wa), { nodes: o }, null, 8, ["nodes"])
          ])) : we("", !0)
        ], 64))), 128))
      ]);
    };
  }
}), lg = /* @__PURE__ */ Re(rg, [["__scopeId", "data-v-575197b5"]]), og = { class: "gs-calendar__header" }, sg = { class: "gs-calendar__body" }, ug = 10, cg = 5, dg = /* @__PURE__ */ Pe({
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
      const T = typeof S == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(S) : null, B = T ? new Date(+T[1], +T[2] - 1, +T[3]) : new Date(S);
      if (!Number.isNaN(B.getTime()))
        return A === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const r = x(() => i(n.min, "start")), l = x(() => i(n.max, "end")), o = x(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = x(() => {
      const [S] = o.value, A = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const T = [];
      for (const B = new Date(S); B <= A; B.setDate(B.getDate() + 1))
        T.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return T;
    });
    function u() {
      const S = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && S < r.value ? r.value : l.value && S > l.value ? l.value : S;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = x(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), h = x(() => r.value ?? new Date(m - ug, 0, 1)), y = x(() => l.value ?? new Date(m + cg, 11, 31)), g = x(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), p = x(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function b(S, A) {
      if (!n.allowedDates) return !0;
      for (const T = new Date(S); T <= A; T.setDate(T.getDate() + 1))
        if (n.allowedDates(new Date(T))) return !0;
      return !1;
    }
    const w = (S) => b(new Date(d.value, S, 1), new Date(d.value, S + 1, 0)), C = (S) => b(new Date(S, 0, 1), new Date(S, 11, 31));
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
    function j(S) {
      S.stopPropagation();
    }
    function F(S) {
      const A = [].concat(S).map((B) => new Date(B));
      if (!n.range) {
        A[0] && a("update:modelValue", A[0]);
        return;
      }
      const [T] = o.value;
      if (!A.length && o.value.length === 1 && T) {
        const B = new Date(T.getFullYear(), T.getMonth(), T.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [T, B]);
      } else a("update:modelValue", A);
    }
    return (S, A) => (H(), Ae(_i, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: dn(j, ["enter"])
    }, {
      default: he(() => [
        _("div", og, [
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: A[0] || (A[0] = (T) => k("months"))
          }, {
            default: he(() => [
              Xe(ce(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: A[1] || (A[1] = (T) => k("years"))
          }, {
            default: he(() => [
              Xe(ce(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          E($v),
          _("div", {
            class: G(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            E(mt, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !g.value,
              onClick: A[2] || (A[2] = (T) => P(-1))
            }, null, 8, ["disabled"]),
            E(mt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !p.value,
              onClick: A[3] || (A[3] = (T) => P(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        _("div", sg, [
          f.value === "months" ? (H(), Ae(qv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": I
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (H(), Ae(Yv, {
            key: 1,
            "model-value": d.value,
            min: h.value,
            max: y.value,
            "allowed-years": C,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (H(), Ae(zv, {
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
}), Ns = /* @__PURE__ */ Re(dg, [["__scopeId", "data-v-8259688d"]]), fg = ["aria-busy"], vg = { class: "gs-filter__title" }, hg = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], mg = { class: "gs-filter__title" }, Il = 48, gg = /* @__PURE__ */ Pe({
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
    function i(b, w) {
      if (b.date) return c(b, w.currentTarget);
      b.value !== n.modelValue && a("update:modelValue", b.value);
    }
    const r = q(null), l = q(), o = q(null), s = x(() => n.categories.some((b) => b.date)), u = x({
      get: () => !!r.value,
      set: (b) => {
        b || (r.value = null);
      }
    });
    function c(b, w) {
      l.value = w, o.value = b.value === n.modelValue ? n.date : null, r.value = b;
    }
    re(r, (b, w) => {
      var C, k;
      b || !w || (C = document.activeElement) != null && C.closest(".gs-filter__calendar") && ((k = l.value) == null || k.focus({ preventScroll: !0 }));
    });
    function d(b) {
      const w = r.value;
      !w || !b || (o.value = b, !(w.date === "range" && (!Array.isArray(b) || b.length < 2)) && (a("update:date", b), w.value !== n.modelValue && a("update:modelValue", w.value), r.value = null));
    }
    const f = x(
      () => n.categories.length ? n.categories : [1, 2, 3].map((b) => ({ title: "", value: `placeholder-${b}` }))
    ), v = q(null), m = q(!1), h = q(!1);
    function y() {
      const b = v.value;
      b && (m.value = b.scrollLeft > 1, h.value = b.scrollLeft + b.clientWidth < b.scrollWidth - 1);
    }
    function g(b) {
      var I, N;
      const w = v.value, C = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !C) return;
      const k = C.offsetLeft, P = k + C.offsetWidth;
      k < w.scrollLeft ? (I = w.scrollTo) == null || I.call(w, { left: k - Il, behavior: b }) : P > w.scrollLeft + w.clientWidth && ((N = w.scrollTo) == null || N.call(w, { left: P + Il - w.clientWidth, behavior: b }));
    }
    let p;
    return St(() => {
      g("auto"), y(), typeof ResizeObserver < "u" && v.value && (p = new ResizeObserver(y), p.observe(v.value));
    }), Qe(() => p == null ? void 0 : p.disconnect()), re(
      () => n.modelValue,
      () => g("smooth"),
      { flush: "post" }
    ), re(() => n.categories, y, { flush: "post" }), re(
      () => n.loading,
      () => {
        g("auto"), y();
      },
      { flush: "post" }
    ), (b, w) => (H(), Y("div", {
      ref_key: "root",
      ref: v,
      class: G([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": m.value,
          "gs-filter--fade-end": h.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: y
    }, [
      e.loading ? (H(!0), Y(fe, { key: 0 }, Ye(f.value, (C) => (H(), Y("span", {
        key: C.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Te(b.$slots, "icon", {
          category: C,
          active: !1
        }, void 0, !0),
        _("span", vg, ce(C.title), 1)
      ]))), 128)) : (H(!0), Y(fe, { key: 1 }, Ye(e.categories, (C) => {
        var k;
        return H(), Y("button", {
          key: C.value,
          type: "button",
          class: G([
            "gs-filter__option",
            { "gs-filter__option--active": C.value === e.modelValue }
          ]),
          style: te(
            C.activeColor ? { "--gs-filter-active-bg": C.activeColor } : void 0
          ),
          disabled: C.disabled,
          "aria-pressed": C.value === e.modelValue,
          "aria-haspopup": C.date ? "dialog" : void 0,
          "aria-expanded": C.date ? ((k = r.value) == null ? void 0 : k.value) === C.value : void 0,
          onClick: (P) => i(C, P)
        }, [
          Te(b.$slots, "icon", {
            category: C,
            active: C.value === e.modelValue
          }, () => [
            C.date ? (H(), Ae(Ce, {
              key: 0,
              icon: C.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : we("", !0)
          ], !0),
          _("span", mg, ce(C.title), 1)
        ], 14, hg);
      }), 128)),
      s.value ? (H(), Ae(Wn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": w[0] || (w[0] = (C) => u.value = C),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: he(() => {
          var C;
          return [
            E(Ns, {
              "model-value": o.value,
              range: ((C = r.value) == null ? void 0 : C.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : we("", !0)
    ], 42, fg));
  }
}), yg = /* @__PURE__ */ Re(gg, [["__scopeId", "data-v-44304118"]]), bg = Pe({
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
}), pg = { class: "gs-tabs" }, wg = ["disabled", "onClick"];
function Sg(e, t, n, a, i, r) {
  return H(), Y("div", pg, [
    (H(!0), Y(fe, null, Ye(e.tabs, (l, o) => (H(), Y("button", {
      key: o,
      class: G(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ce(l.label), 11, wg))), 128))
  ]);
}
const kg = /* @__PURE__ */ Re(bg, [["render", Sg], ["__scopeId", "data-v-b020e60d"]]), Cg = ["src"], _g = /* @__PURE__ */ Pe({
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
    return (r, l) => (H(), Y("div", {
      style: te({
        backgroundColor: `${i.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: G(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (H(), Ae(Ce, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (H(), Y("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Cg)) : we("", !0),
      _("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ce(e.label), 5)
    ], 6));
  }
}), xg = /* @__PURE__ */ Re(_g, [["__scopeId", "data-v-7c530ce9"]]), Eg = /* @__PURE__ */ Pe({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (H(), Ae(Vf, Z({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), xa({ _: 2 }, [
      Ye(t.$slots, (a, i) => ({
        name: i,
        fn: he((r) => [
          Te(t.$slots, i, Wl(ql(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Pg = /* @__PURE__ */ Re(Eg, [["__scopeId", "data-v-8b972813"]]), Ag = /* @__PURE__ */ Pe({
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
    return (a, i) => (H(), Y("hr", {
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
}), Ig = /* @__PURE__ */ Re(Ag, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var hn = 9e15, Xt = 1e9, Bi = "0123456789abcdef", Sa = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ka = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Oi = {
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
}, Rs, Ot, se = !0, Ma = "[DecimalError] ", Gt = Ma + "Invalid argument: ", Ds = Ma + "Precision limit exceeded", Ms = Ma + "crypto unavailable", Fs = "[object Decimal]", ze = Math.floor, De = Math.pow, Tg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Vg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Bg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Hs = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, ie = 7, Og = 9007199254740991, Lg = Sa.length - 1, Li = ka.length - 1, D = { toStringTag: Fs };
D.absoluteValue = D.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), J(e);
};
D.ceil = function() {
  return J(new this.constructor(this), this.e + 1, 2);
};
D.clampedTo = D.clamp = function(e, t) {
  var n, a = this, i = a.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(Gt + t);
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
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Ng(a, zs(a, n)), a.precision = e, a.rounding = t, J(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
D.cubeRoot = D.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, r = c.s * De(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Ge(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = De(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = xe(u.plus(c).times(o), u.plus(s), l + 2, 1), Ge(o.d).slice(0, l) === (n = Ge(a.d)).slice(0, l))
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
D.decimalPlaces = D.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ze(this.e / ie)) * ie, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
D.dividedBy = D.div = function(e) {
  return xe(this, new this.constructor(e));
};
D.dividedToIntegerBy = D.divToInt = function(e) {
  var t = this, n = t.constructor;
  return J(xe(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
D.equals = D.eq = function(e) {
  return this.cmp(e) === 0;
};
D.floor = function() {
  return J(new this.constructor(this), this.e + 1, 3);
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
  n = l.precision, a = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, i = r.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ha(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = yn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return J(r, l.precision = n, l.rounding = a, !0);
};
D.hyperbolicSine = D.sinh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  if (!i.isFinite() || i.isZero()) return new r(i);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(i.e, i.sd()) + 4, r.rounding = 1, a = i.d.length, a < 3)
    i = yn(r, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ha(5, e)), i = yn(r, 2, i, i, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = i.times(i), i = i.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, J(i, t, n, !0);
};
D.hyperbolicTangent = D.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, xe(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
};
D.inverseCosine = D.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), a = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? gt(t, a, i) : new t(0) : new t(NaN) : e.isZero() ? gt(t, a + 4, i).times(0.5) : (t.precision = a + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = a, t.rounding = i, e.times(2));
};
D.inverseHyperbolicCosine = D.acosh = function() {
  var e, t, n = this, a = n.constructor;
  return n.lte(1) ? new a(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, a.rounding = 1, se = !1, n = n.times(n).minus(1).sqrt().plus(n), se = !0, a.precision = e, a.rounding = t, n.ln()) : new a(n);
};
D.inverseHyperbolicSine = D.asinh = function() {
  var e, t, n = this, a = n.constructor;
  return !n.isFinite() || n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, a.rounding = 1, se = !1, n = n.times(n).plus(1).sqrt().plus(n), se = !0, a.precision = e, a.rounding = t, n.ln());
};
D.inverseHyperbolicTangent = D.atanh = function() {
  var e, t, n, a, i = this, r = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? J(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = xe(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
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
    if (u.abs().eq(1) && d + 4 <= Li)
      return l = gt(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Li)
      return l = gt(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ie + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (se = !1, t = Math.ceil(o / ie), a = 1, s = u.times(u), l = new c(u), i = u; e !== -1; )
    if (i = i.times(s), r = l.minus(i.div(a += 2)), i = i.times(s), l = r.plus(i.div(a += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), se = !0, J(l, c.precision = d, c.rounding = f, !0);
};
D.isFinite = function() {
  return !!this.d;
};
D.isInteger = D.isInt = function() {
  return !!this.d && ze(this.e / ie) > this.d.length - 2;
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
  if (se = !1, o = d + v, l = $t(u, o), a = t ? Ca(c, o + 10) : $t(e, o), s = xe(l, a, o, 1), Rn(s.d, i = d, f))
    do
      if (o += 10, l = $t(u, o), a = t ? Ca(c, o + 10) : $t(e, o), s = xe(l, a, o, 1), !r) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = J(s, d + 1, 0));
        break;
      }
    while (Rn(s.d, i += 10, f));
  return se = !0, J(s, d, f);
};
D.minus = D.sub = function(e) {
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
  return u[0] ? (e.d = u, e.e = Fa(u, n), se ? J(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
D.modulo = D.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? J(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = xe(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = xe(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
D.naturalExponential = D.exp = function() {
  return Ni(this);
};
D.naturalLogarithm = D.ln = function() {
  return $t(this);
};
D.negated = D.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, J(e);
};
D.plus = D.add = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), se ? J(e, o, s) : e;
  if (r = ze(d.e / ie), a = ze(e.e / ie), u = u.slice(), i = r - a, i) {
    for (i < 0 ? (n = u, i = -i, l = c.length) : (n = c, a = r, l = u.length), r = Math.ceil(o / ie), l = r > l ? r + 1 : l + 1, i > l && (i = l, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, i = c.length, l - i < 0 && (i = l, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / ft | 0, u[i] %= ft;
  for (t && (u.unshift(t), ++a), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Fa(u, a), se ? J(e, o, s) : e;
};
D.precision = D.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Gt + e);
  return n.d ? (t = $s(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
D.round = function() {
  var e = this, t = e.constructor;
  return J(new t(e), e.e + 1, t.rounding);
};
D.sine = D.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Dg(a, zs(a, n)), a.precision = e, a.rounding = t, J(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.squareRoot = D.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (se = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(xe(l, r, n + 2, 1)).times(0.5), Ge(r.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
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
D.tangent = D.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = xe(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, J(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.times = D.mul = function(e) {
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
  return t ? ++n : r.shift(), e.d = r, e.e = Fa(r, n), se ? J(e, d.precision, d.rounding) : e;
};
D.toBinary = function(e, t) {
  return pr(this, 2, e, t);
};
D.toDecimalPlaces = D.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Ze(e, 0, Xt), t === void 0 ? t = a.rounding : Ze(t, 0, 8), J(n, e + n.e + 1, t));
};
D.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Ze(e, 0, Xt), t === void 0 ? t = i.rounding : Ze(t, 0, 8), a = J(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = wt(i) : (Ze(e, 0, Xt), t === void 0 ? t = r.rounding : Ze(t, 0, 8), a = J(new r(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
D.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.d, h = v.constructor;
  if (!m) return new h(v);
  if (u = n = new h(1), a = s = new h(0), t = new h(a), r = t.e = $s(m) - v.e - 1, l = r % ie, t.d[0] = De(10, l < 0 ? ie + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new h(e), !o.isInt() || o.lt(u)) throw Error(Gt + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (se = !1, o = new h(Ge(m)), c = h.precision, h.precision = r = m.length * ie * 2; d = xe(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = xe(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = xe(u, a, r, 1).minus(v).abs().cmp(xe(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], h.precision = c, se = !0, f;
};
D.toHexadecimal = D.toHex = function(e, t) {
  return pr(this, 16, e, t);
};
D.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Ze(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (se = !1, n = xe(n, e, 0, t, 1).times(e), se = !0, J(n)) : (e.s = n.s, n = e), n;
};
D.toNumber = function() {
  return +this;
};
D.toOctal = function(e, t) {
  return pr(this, 8, e, t);
};
D.toPower = D.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(De(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return J(o, a, r);
  if (t = ze(e.e / ie), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Og)
    return i = Us(s, o, n, a), e.s < 0 ? new s(1).div(i) : J(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = De(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Ni(e.times($t(o, a + n)), a), i.d && (i = J(i, a + 5, 1), Rn(i.d, a, r) && (t = a + 10, i = J(Ni(e.times($t(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = J(i, a + 1, 0)))), i.s = l, se = !0, s.rounding = r, J(i, a, r));
};
D.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Ze(e, 1, Xt), t === void 0 ? t = i.rounding : Ze(t, 0, 8), a = J(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toSignificantDigits = D.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Ze(e, 1, Xt), t === void 0 ? t = a.rounding : Ze(t, 0, 8)), J(new a(n), e, t);
};
D.toString = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
D.truncated = D.trunc = function() {
  return J(new this.constructor(this), this.e + 1, 1);
};
D.valueOf = D.toJSON = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Ge(e) {
  var t, n, a, i = e.length - 1, r = "", l = e[0];
  if (i > 0) {
    for (r += l, t = 1; t < i; t++)
      a = e[t] + "", n = ie - a.length, n && (r += Ht(n)), r += a;
    l = e[t], a = l + "", n = ie - a.length, n && (r += Ht(n));
  } else if (l === 0)
    return "0";
  for (; l % 10 === 0; ) l /= 10;
  return r + l;
}
function Ze(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Gt + e);
}
function Rn(e, t, n, a) {
  var i, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += ie, i = 0) : (i = Math.ceil((t + 1) / ie), t %= ie), r = De(10, ie - t), o = e[i] % r | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 100 | 0) == De(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[i + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : l = ((a || n < 4) && o + 1 == r || !a && n > 3 && o + 1 == r / 2) && (e[i + 1] / r / 1e3 | 0) == De(10, t - 3) - 1, l;
}
function ra(e, t, n) {
  for (var a, i = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = i.length; r--; ) i[r] *= t;
    for (i[0] += Bi.indexOf(e.charAt(l++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Ng(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ha(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = yn(e, 1, t.times(i), new e(1));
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
    var u, c, d, f, v, m, h, y, g, p, b, w, C, k, P, I, N, j, F, S, A = a.constructor, T = a.s == i.s ? 1 : -1, B = a.d, M = i.d;
    if (!B || !B[0] || !M || !M[0])
      return new A(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (B ? M && B[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !M ? T * 0 : T / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = ie, c = ze(a.e / v) - ze(i.e / v)), F = M.length, N = B.length, g = new A(T), p = g.d = [], d = 0; M[d] == (B[d] || 0); d++) ;
    if (M[d] > (B[d] || 0) && c--, r == null ? (k = r = A.precision, l = A.rounding) : o ? k = r + (a.e - i.e) + 1 : k = r, k < 0)
      p.push(1), m = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], k++; (d < N || f) && k--; d++)
          P = f * s + (B[d] || 0), p[d] = P / M | 0, f = P % M | 0;
        m = f || d < N;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), B = e(B, f, s), F = M.length, N = B.length), I = F, b = B.slice(0, F), w = b.length; w < F; ) b[w++] = 0;
        S = M.slice(), S.unshift(0), j = M[0], M[1] >= s / 2 && ++j;
        do
          f = 0, u = t(M, b, F, w), u < 0 ? (C = b[0], F != w && (C = C * s + (b[1] || 0)), f = C / j | 0, f > 1 ? (f >= s && (f = s - 1), h = e(M, f, s), y = h.length, w = b.length, u = t(h, b, y, w), u == 1 && (f--, n(h, F < y ? S : M, y, s))) : (f == 0 && (u = f = 1), h = M.slice()), y = h.length, y < w && h.unshift(0), n(b, h, w, s), u == -1 && (w = b.length, u = t(M, b, F, w), u < 1 && (f++, n(b, F < w ? S : M, w, s))), w = b.length) : u === 0 && (f++, b = [0]), p[d++] = f, u && b[0] ? b[w++] = B[I] || 0 : (b = [B[I]], w = 1);
        while ((I++ < N || b[0] !== void 0) && k--);
        m = b[0] !== void 0;
      }
      p[0] || p.shift();
    }
    if (v == 1)
      g.e = c, Rs = m;
    else {
      for (d = 1, f = p[0]; f >= 10; f /= 10) d++;
      g.e = d + c * v - 1, J(g, o ? r + g.e + 1 : r, l, m);
    }
    return g;
  };
}();
function J(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (r = t - i, r < 0)
      r += ie, l = t, c = d[f = 0], s = c / De(10, i - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / ie), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, r %= ie, l = r - ie + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      r %= ie, l = r - ie + i, s = l < 0 ? 0 : c / De(10, i - l - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % De(10, i - l - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / De(10, i - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = De(10, (ie - t % ie) % ie), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = De(10, ie - r), d[f] = l > 0 ? (c / De(10, i - l) % De(10, l) | 0) * o : 0), u)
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
function Fa(e, t) {
  var n = e[0];
  for (t *= ie; n >= 10; n /= 10) t++;
  return t;
}
function Ca(e, t, n) {
  if (t > Lg)
    throw se = !0, n && (e.precision = n), Error(Ds);
  return J(new e(Sa), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Li) throw Error(Ds);
  return J(new e(ka), t, n, !0);
}
function $s(e) {
  var t = e.length - 1, n = t * ie + 1;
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
  var i, r = new e(1), l = Math.ceil(a / ie + 4);
  for (se = !1; ; ) {
    if (n % 2 && (r = r.times(t), Vl(r.d, l) && (i = !0)), n = ze(n / 2), n === 0) {
      n = r.d.length - 1, i && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Vl(t.d, l);
  }
  return se = !0, r;
}
function Tl(e) {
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
function Ni(e, t) {
  var n, a, i, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (se = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(De(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = J(r.times(e), s, 1), n = n.times(++c), o = l.plus(xe(r, n, s, 1)), Ge(o.d).slice(0, s) === Ge(l.d).slice(0, s)) {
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
function $t(e, t) {
  var n, a, i, r, l, o, s, u, c, d, f, v = 1, m = 10, h = e, y = h.d, g = h.constructor, p = g.rounding, b = g.precision;
  if (h.s < 0 || !y || !y[0] || !h.e && y[0] == 1 && y.length == 1)
    return new g(y && !y[0] ? -1 / 0 : h.s != 1 ? NaN : y ? 0 : h);
  if (t == null ? (se = !1, c = b) : c = t, g.precision = c += m, n = Ge(y), a = n.charAt(0), Math.abs(r = h.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      h = h.times(e), n = Ge(h.d), a = n.charAt(0), v++;
    r = h.e, a > 1 ? (h = new g("0." + n), r++) : h = new g(a + "." + n.slice(1));
  } else
    return u = Ca(g, c + 2, b).times(r + ""), h = $t(new g(a + "." + n.slice(1)), c - m).plus(u), g.precision = b, t == null ? J(h, b, p, se = !0) : h;
  for (d = h, s = l = h = xe(h.minus(1), h.plus(1), c, 1), f = J(h.times(h), c, 1), i = 3; ; ) {
    if (l = J(l.times(f), c, 1), u = s.plus(xe(l, new g(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(Ca(g, c + 2, b).times(r + ""))), s = xe(s, new g(v), c, 1), t == null)
        if (Rn(s.d, c - m, p, o))
          g.precision = c += m, u = l = h = xe(d.minus(1), d.plus(1), c, 1), f = J(h.times(h), c, 1), i = o = 1;
        else
          return J(s, g.precision = b, p, se = !0);
      else
        return g.precision = b, s;
    s = u, i += 2;
  }
}
function js(e) {
  return String(e.s * e.s / 0);
}
function la(e, t) {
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
function Rg(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Hs.test(t)) return la(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Vg.test(t))
    n = 16, t = t.toLowerCase();
  else if (Tg.test(t))
    n = 2;
  else if (Bg.test(t))
    n = 8;
  else
    throw Error(Gt + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Us(a, new a(n), r, r * 2)), u = ra(t, n, ft), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Fa(u, c), e.d = u, se = !1, l && (e = xe(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? De(2, s) : qn.pow(2, s))), se = !0, e);
}
function Dg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : yn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ha(5, n)), t = yn(e, 2, t, t);
  for (var i, r = new e(5), l = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(r.plus(i.times(l.times(i).minus(o))));
  return t;
}
function yn(e, t, n, a, i) {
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
function Ha(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function zs(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), r = i.times(0.5);
  if (t = t.abs(), t.lte(r))
    return Ot = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ot = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(r))
      return Ot = Tl(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Ot = Tl(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function pr(e, t, n, a) {
  var i, r, l, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Ze(n, 1, Xt), a === void 0 ? a = v.rounding : Ze(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = js(e);
  else {
    for (c = wt(e), l = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = ra(wt(f), 10, i), f.e = f.d.length), d = ra(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = xe(e, f, n, a, 0, i), d = e.d, r = e.e, u = Rs), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += Bi.charAt(d[l]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = ra(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (l = 1, c = "1."; l < s; l++) c += Bi.charAt(d[l]);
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
function Vl(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Mg(e) {
  return new this(e).abs();
}
function Fg(e) {
  return new this(e).acos();
}
function Hg(e) {
  return new this(e).acosh();
}
function $g(e, t) {
  return new this(e).plus(t);
}
function Ug(e) {
  return new this(e).asin();
}
function Gg(e) {
  return new this(e).asinh();
}
function jg(e) {
  return new this(e).atan();
}
function zg(e) {
  return new this(e).atanh();
}
function Wg(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, r = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(xe(e, t, r, 1)), t = gt(this, r, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(xe(e, t, r, 1)), n;
}
function qg(e) {
  return new this(e).cbrt();
}
function Xg(e) {
  return J(e = new this(e), e.e + 1, 2);
}
function Yg(e, t, n) {
  return new this(e).clamp(t, n);
}
function Kg(e) {
  if (!e || typeof e != "object") throw Error(Ma + "Object expected");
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
    if (n = r[t], i && (this[n] = Oi[n]), (a = e[n]) !== void 0)
      if (ze(a) === a && a >= r[t + 1] && a <= r[t + 2]) this[n] = a;
      else throw Error(Gt + n + ": " + a);
  if (n = "crypto", i && (this[n] = Oi[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Ms);
      else
        this[n] = !1;
    else
      throw Error(Gt + n + ": " + a);
  return this;
}
function Zg(e) {
  return new this(e).cos();
}
function Qg(e) {
  return new this(e).cosh();
}
function Ws(e) {
  var t, n, a;
  function i(r) {
    var l, o, s, u = this;
    if (!(u instanceof i)) return new i(r);
    if (u.constructor = i, Bl(r)) {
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
      return la(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), Hs.test(r) ? la(u, r) : Rg(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, la(u, r.toString());
    throw Error(Gt + r);
  }
  if (i.prototype = D, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = Kg, i.clone = Ws, i.isDecimal = Bl, i.abs = Mg, i.acos = Fg, i.acosh = Hg, i.add = $g, i.asin = Ug, i.asinh = Gg, i.atan = jg, i.atanh = zg, i.atan2 = Wg, i.cbrt = qg, i.ceil = Xg, i.clamp = Yg, i.cos = Zg, i.cosh = Qg, i.div = Jg, i.exp = e0, i.floor = t0, i.hypot = n0, i.ln = a0, i.log = i0, i.log10 = l0, i.log2 = r0, i.max = o0, i.min = s0, i.mod = u0, i.mul = c0, i.pow = d0, i.random = f0, i.round = v0, i.sign = h0, i.sin = m0, i.sinh = g0, i.sqrt = y0, i.sub = b0, i.sum = p0, i.tan = w0, i.tanh = S0, i.trunc = k0, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function Jg(e, t) {
  return new this(e).div(t);
}
function e0(e) {
  return new this(e).exp();
}
function t0(e) {
  return J(e = new this(e), e.e + 1, 3);
}
function n0() {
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
function Bl(e) {
  return e instanceof qn || e && e.toStringTag === Fs || !1;
}
function a0(e) {
  return new this(e).ln();
}
function i0(e, t) {
  return new this(e).log(t);
}
function r0(e) {
  return new this(e).log(2);
}
function l0(e) {
  return new this(e).log(10);
}
function o0() {
  return Gs(this, arguments, -1);
}
function s0() {
  return Gs(this, arguments, 1);
}
function u0(e, t) {
  return new this(e).mod(t);
}
function c0(e, t) {
  return new this(e).mul(t);
}
function d0(e, t) {
  return new this(e).pow(t);
}
function f0(e) {
  var t, n, a, i, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ze(e, 1, Xt), a = Math.ceil(e / ie), this.crypto)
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
  for (a = o[--r], e %= ie, a && e && (i = De(10, ie - e), o[r] = (a / i | 0) * i); o[r] === 0; r--) o.pop();
  if (r < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ie) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < ie && (n -= ie - a);
  }
  return l.e = n, l.d = o, l;
}
function v0(e) {
  return J(e = new this(e), e.e + 1, this.rounding);
}
function h0(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function m0(e) {
  return new this(e).sin();
}
function g0(e) {
  return new this(e).sinh();
}
function y0(e) {
  return new this(e).sqrt();
}
function b0(e, t) {
  return new this(e).sub(t);
}
function p0() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (se = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return se = !0, J(n, this.precision, this.rounding);
}
function w0(e) {
  return new this(e).tan();
}
function S0(e) {
  return new this(e).tanh();
}
function k0(e) {
  return J(e = new this(e), e.e + 1, 1);
}
D[Symbol.for("nodejs.util.inspect.custom")] = D.toString;
D[Symbol.toStringTag] = "Decimal";
var qn = D.constructor = Ws(Oi);
Sa = new qn(Sa);
ka = new qn(ka);
var Ri = function(e, t) {
  return Ri = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Ri(e, t);
};
function $a(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Ri(e, t);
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
function C0(e, t) {
  var n = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
function ii(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, r; a < i; a++)
    (r || !(a in t)) && (r || (r = Array.prototype.slice.call(t, 0, a)), r[a] = t[a]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function ri(e, t) {
  var n = t && t.cache ? t.cache : I0, a = t && t.serializer ? t.serializer : A0, i = t && t.strategy ? t.strategy : E0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function _0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function x0(e, t, n, a) {
  var i = _0(a) ? a : n(a), r = t.get(i);
  return typeof r > "u" && (r = e.call(this, a), t.set(i, r)), r;
}
function qs(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function Xs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function E0(e, t) {
  var n = e.length === 1 ? x0 : qs;
  return Xs(e, this, n, t.cache.create(), t.serializer);
}
function P0(e, t) {
  return Xs(e, this, qs, t.cache.create(), t.serializer);
}
var A0 = function() {
  return JSON.stringify(arguments);
};
function wr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
wr.prototype.get = function(e) {
  return this.cache[e];
};
wr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var I0 = {
  create: function() {
    return new wr();
  }
}, li = {
  variadic: P0
}, be;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(be || (be = {}));
var Ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ie || (Ie = {}));
var bn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(bn || (bn = {}));
function Ol(e) {
  return e.type === Ie.literal;
}
function T0(e) {
  return e.type === Ie.argument;
}
function Ys(e) {
  return e.type === Ie.number;
}
function Ks(e) {
  return e.type === Ie.date;
}
function Zs(e) {
  return e.type === Ie.time;
}
function Qs(e) {
  return e.type === Ie.select;
}
function Js(e) {
  return e.type === Ie.plural;
}
function V0(e) {
  return e.type === Ie.pound;
}
function eu(e) {
  return e.type === Ie.tag;
}
function tu(e) {
  return !!(e && typeof e == "object" && e.type === bn.number);
}
function Di(e) {
  return !!(e && typeof e == "object" && e.type === bn.dateTime);
}
var nu = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, B0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function O0(e) {
  var t = {};
  return e.replace(B0, function(n) {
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
var L0 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function N0(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(L0).filter(function(f) {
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
function R0(e) {
  return e.replace(/^(.*?)-/, "");
}
var Ll = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, au = /^(@+)?(\+|#+)?[rs]?$/g, D0 = /(\*)(0+)|(#+)(0+)|(0+)/g, iu = /^(0+)$/;
function Nl(e) {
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
function M0(e) {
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
function Rl(e) {
  var t = {}, n = ru(e);
  return n || t;
}
function F0(e) {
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
        t.style = "unit", t.unit = R0(i.options[0]);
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
          return Se(Se({}, s), Rl(u));
        }, {}));
        continue;
      case "engineering":
        t = Se(Se(Se({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Rl(u));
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
        i.options[0].replace(D0, function(s, u, c, d, f, v) {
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
    if (Ll.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Ll, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = i.options[0];
      r === "w" ? t = Se(Se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = Se(Se({}, t), Nl(r)));
      continue;
    }
    if (au.test(i.stem)) {
      t = Se(Se({}, t), Nl(i.stem));
      continue;
    }
    var l = ru(i.stem);
    l && (t = Se(Se({}, t), l));
    var o = M0(i.stem);
    o && (t = Se(Se({}, t), o));
  }
  return t;
}
var ea = {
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
function H0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var r = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        r++, a++;
      var l = 1 + (r & 1), o = r < 2 ? 1 : 3 + (r >> 1), s = "a", u = $0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; l-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function $0(e) {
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
  var i = ea[a || ""] || ea[n || ""] || ea["".concat(n, "-001")] || ea["001"];
  return i[0];
}
var oi, U0 = new RegExp("^".concat(nu.source, "*")), G0 = new RegExp("".concat(nu.source, "*$"));
function pe(e, t) {
  return { start: e, end: t };
}
var j0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), z0 = !!String.fromCodePoint, W0 = !!Object.fromEntries, q0 = !!String.prototype.codePointAt, X0 = !!String.prototype.trimStart, Y0 = !!String.prototype.trimEnd, K0 = !!Number.isSafeInteger, Z0 = K0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Mi = !0;
try {
  var Q0 = ou("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Mi = ((oi = Q0.exec("a")) === null || oi === void 0 ? void 0 : oi[0]) === "a";
} catch {
  Mi = !1;
}
var Dl = j0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Fi = z0 ? String.fromCodePoint : (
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
), Ml = (
  // native
  W0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var r = i[a], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), lu = q0 ? (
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
), J0 = X0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(U0, "");
  }
), ey = Y0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(G0, "");
  }
);
function ou(e, t) {
  return new RegExp(e, t);
}
var Hi;
if (Mi) {
  var Fl = ou("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Hi = function(t, n) {
    var a;
    Fl.lastIndex = n;
    var i = Fl.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Hi = function(t, n) {
    for (var a = []; ; ) {
      var i = lu(t, n);
      if (i === void 0 || su(i) || iy(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Fi.apply(void 0, a);
  };
var ty = (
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
              type: Ie.pound,
              location: pe(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(be.UNMATCHED_CLOSING_TAG, pe(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && $i(this.peek() || 0)) {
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
            type: Ie.literal,
            value: "<".concat(i, "/>"),
            location: pe(a, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var l = r.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !$i(this.char()))
            return this.error(be.INVALID_TAG, pe(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(be.UNMATCHED_CLOSING_TAG, pe(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ie.tag,
              value: i,
              children: l,
              location: pe(a, this.clonePosition())
            },
            err: null
          } : this.error(be.INVALID_TAG, pe(o, this.clonePosition())));
        } else
          return this.error(be.UNCLOSED_TAG, pe(a, this.clonePosition()));
      } else
        return this.error(be.INVALID_TAG, pe(a, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && ay(this.char()); )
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
      var s = pe(a, this.clonePosition());
      return {
        val: { type: Ie.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ny(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Fi.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Fi(a));
    }, e.prototype.parseArgument = function(t, n) {
      var a = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(be.EXPECT_ARGUMENT_CLOSING_BRACE, pe(a, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(be.EMPTY_ARGUMENT, pe(a, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(be.MALFORMED_ARGUMENT, pe(a, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(be.EXPECT_ARGUMENT_CLOSING_BRACE, pe(a, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Ie.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: pe(a, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(be.EXPECT_ARGUMENT_CLOSING_BRACE, pe(a, this.clonePosition())) : this.parseArgumentOptions(t, n, i, a);
        default:
          return this.error(be.MALFORMED_ARGUMENT, pe(a, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), a = Hi(this.message, n), i = n + a.length;
      this.bumpTo(i);
      var r = this.clonePosition(), l = pe(t, r);
      return { value: a, location: l };
    }, e.prototype.parseArgumentOptions = function(t, n, a, i) {
      var r, l = this.clonePosition(), o = this.parseIdentifierIfPossible().value, s = this.clonePosition();
      switch (o) {
        case "":
          return this.error(be.EXPECT_ARGUMENT_TYPE, pe(l, s));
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
            var f = ey(d.val);
            if (f.length === 0)
              return this.error(be.EXPECT_ARGUMENT_STYLE, pe(this.clonePosition(), this.clonePosition()));
            var v = pe(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var h = pe(i, this.clonePosition());
          if (u && Dl(u == null ? void 0 : u.style, "::", 0)) {
            var y = J0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Ie.number, value: a, location: h, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(be.EXPECT_DATE_TIME_SKELETON, h);
              var g = y;
              this.locale && (g = H0(y, this.locale));
              var f = {
                type: bn.dateTime,
                pattern: g,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? O0(g) : {}
              }, p = o === "date" ? Ie.date : Ie.time;
              return {
                val: { type: p, value: a, location: h, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ie.number : o === "date" ? Ie.date : Ie.time,
              value: a,
              location: h,
              style: (r = u == null ? void 0 : u.style) !== null && r !== void 0 ? r : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var b = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(be.EXPECT_SELECT_ARGUMENT_OPTIONS, pe(b, Se({}, b)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), C = 0;
          if (o !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(be.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, pe(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(be.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, be.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), C = d.val;
          }
          var k = this.tryParsePluralOrSelectOptions(t, o, n, w);
          if (k.err)
            return k;
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var P = pe(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ie.select,
              value: a,
              options: Ml(k.val),
              location: P
            },
            err: null
          } : {
            val: {
              type: Ie.plural,
              value: a,
              options: Ml(k.val),
              offset: C,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: P
            },
            err: null
          };
        }
        default:
          return this.error(be.INVALID_ARGUMENT_TYPE, pe(l, s));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(be.EXPECT_ARGUMENT_CLOSING_BRACE, pe(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var a = this.char();
        switch (a) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(be.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, pe(i, this.clonePosition()));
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
        a = N0(t);
      } catch {
        return this.error(be.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: bn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? F0(a) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, a, i) {
      for (var r, l = !1, o = [], s = /* @__PURE__ */ new Set(), u = i.value, c = i.location; ; ) {
        if (u.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(be.EXPECT_PLURAL_ARGUMENT_SELECTOR, be.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = pe(d, this.clonePosition()), u = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (s.has(u))
          return this.error(n === "select" ? be.DUPLICATE_SELECT_ARGUMENT_SELECTOR : be.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        u === "other" && (l = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? be.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : be.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, pe(this.clonePosition(), this.clonePosition()));
        var m = this.parseMessage(t + 1, n, a);
        if (m.err)
          return m;
        var h = this.tryParseArgumentClose(v);
        if (h.err)
          return h;
        o.push([
          u,
          {
            value: m.val,
            location: pe(v, this.clonePosition())
          }
        ]), s.add(u), this.bumpSpace(), r = this.parseIdentifierIfPossible(), u = r.value, c = r.location;
      }
      return o.length === 0 ? this.error(n === "select" ? be.EXPECT_SELECT_ARGUMENT_SELECTOR : be.EXPECT_PLURAL_ARGUMENT_SELECTOR, pe(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !l ? this.error(be.MISSING_OTHER_CLAUSE, pe(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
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
      var s = pe(i, this.clonePosition());
      return r ? (l *= a, Z0(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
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
      if (Dl(this.message, t, this.offset())) {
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
function $i(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function ny(e) {
  return $i(e) || e === 47;
}
function ay(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function su(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function iy(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Ui(e) {
  e.forEach(function(t) {
    if (delete t.location, Qs(t) || Js(t))
      for (var n in t.options)
        delete t.options[n].location, Ui(t.options[n].value);
    else Ys(t) && tu(t.style) || (Ks(t) || Zs(t)) && Di(t.style) ? delete t.style.location : eu(t) && Ui(t.children);
  });
}
function ry(e, t) {
  t === void 0 && (t = {}), t = Se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new ty(e, t).parse();
  if (n.err) {
    var a = SyntaxError(be[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Ui(n.val), n.val;
}
var pn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(pn || (pn = {}));
var Ua = (
  /** @class */
  function(e) {
    $a(t, e);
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
    $a(t, e);
    function t(n, a, i, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), pn.INVALID_VALUE, r) || this;
    }
    return t;
  }(Ua)
), ly = (
  /** @class */
  function(e) {
    $a(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), pn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Ua)
), oy = (
  /** @class */
  function(e) {
    $a(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), pn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Ua)
), qe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(qe || (qe = {}));
function sy(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== qe.literal || n.type !== qe.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function uy(e) {
  return typeof e == "function";
}
function oa(e, t, n, a, i, r, l) {
  if (e.length === 1 && Ol(e[0]))
    return [
      {
        type: qe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Ol(c)) {
      o.push({
        type: qe.literal,
        value: c.value
      });
      continue;
    }
    if (V0(c)) {
      typeof r == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new oy(d, l);
    var f = i[d];
    if (T0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (Ks(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Di(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Zs(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Di(c.style) ? c.style.parsedOptions : a.time.medium;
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
      var m = c.children, h = c.value, y = i[h];
      if (!uy(y))
        throw new ly(h, "function", l);
      var g = oa(m, t, n, a, i, r), p = y(g.map(function(C) {
        return C.value;
      }));
      Array.isArray(p) || (p = [p]), o.push.apply(o, p.map(function(C) {
        return {
          type: typeof C == "string" ? qe.literal : qe.object,
          value: C
        };
      }));
    }
    if (Qs(c)) {
      var b = c.options[f] || c.options.other;
      if (!b)
        throw new Hl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, oa(b.value, t, n, a, i));
      continue;
    }
    if (Js(c)) {
      var b = c.options["=".concat(f)];
      if (!b) {
        if (!Intl.PluralRules)
          throw new Ua(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, pn.MISSING_INTL_API, l);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        b = c.options[w] || c.options.other;
      }
      if (!b)
        throw new Hl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, oa(b.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return sy(o);
}
function cy(e, t) {
  return t ? Se(Se(Se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = Se(Se({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function dy(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = cy(e[a], t[a]), n;
  }, Se({}, e)) : e;
}
function si(e) {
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
function fy(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: ri(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.NumberFormat).bind.apply(t, ii([void 0], n, !1)))();
    }, {
      cache: si(e.number),
      strategy: li.variadic
    }),
    getDateTimeFormat: ri(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, ii([void 0], n, !1)))();
    }, {
      cache: si(e.dateTime),
      strategy: li.variadic
    }),
    getPluralRules: ri(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, ii([void 0], n, !1)))();
    }, {
      cache: si(e.pluralRules),
      strategy: li.variadic
    })
  };
}
var vy = (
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
        return oa(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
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
        var o = C0(l, ["formatters"]);
        this.ast = e.__parse(t, Se(Se({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = dy(e.formats, a), this.formatters = i && i.formatters || fy(this.formatterCache);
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
    }, e.__parse = ry, e.formats = {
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
), hy = vy;
const my = () => {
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
    return new hy(i, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, gy = () => (e, t) => (t.setFinalFormatter(my()), e), yy = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, by = "Set your own", py = "Other", wy = "Pick an amount", Sy = "Close", ky = "Copy", Cy = "Copied", _y = "Copy failed", xy = "Select a color", Ey = "Color picker", Py = "Color picker for {label}", Ay = "Open color picker. Current color: {color}", Iy = "Open color picker. No color selected", Ty = "Clear color selection", Vy = {
  rules: yy,
  set_your_own: by,
  amount_picker_other: py,
  amount_picker_empty: wy,
  close: Sy,
  copy: ky,
  copied: Cy,
  copy_failed: _y,
  select_a_color: xy,
  color_picker: Ey,
  color_picker_for: Py,
  color_picker_open: Ay,
  color_picker_open_empty: Iy,
  clear_color: Ty
}, By = ["en"], Oy = [...By, "en-US"], Ly = {
  en: Vy
}, uu = cm().use(dm()).use(zh()).use(gy()), Ny = window.location.hostname.startsWith("deploy-preview");
Ny && uu.use(um({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const lt = uu.init({
  availableLanguages: [...Oy],
  language: "en",
  staticData: Ly
}), Ry = (e) => e == null ? !0 : Number(e) >= 0 && new qn(Number(e)).modulo(0.01).toNumber() === 0, Dy = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : lt.t("rules.positive_integer"), My = (e = 240) => (t) => (t || "").length <= e || lt.t("rules.max_length", { limit: e }), Fy = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || lt.t("rules.min_length", { limit: e }), Hy = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || lt.t("rules.max_value", { limit: e }), $y = (e = 0, t) => (n) => Number(n) >= e || t || lt.t("rules.min_value", { limit: e }), Uy = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || lt.t("rules.url");
  }
  return !e || lt.t("rules.required");
}, Gy = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, jy = (e) => !!e || lt.t("rules.required"), zy = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || lt.t("rules.email"), Wy = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, qy = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || lt.t("form_hint_password_complexity"), Xy = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, Yy = (e) => (t) => (t == null ? void 0 : t.length) >= e || lt.t("rules.array_min_length", { limit: e }), cu = Pe({
  data() {
    return {
      rules: {
        arrayMinLength: Yy,
        domain: Gy,
        email: zy,
        emailName: Wy,
        maxlength: My,
        maxTwoDecimal: Ry,
        maxValue: Hy,
        minlength: Fy,
        minValue: $y,
        password: qy,
        positiveInteger: Dy,
        required: jy,
        unique: Xy,
        url: Uy
      }
    };
  }
}), Ky = Pe({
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
function Zy(e, t, n, a, i, r) {
  return H(), Ae(Nn, Z({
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
  }), xa({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: he(() => [
        Te(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const du = /* @__PURE__ */ Re(Ky, [["render", Zy], ["__scopeId", "data-v-7750213e"]]), Qy = /* @__PURE__ */ Pe({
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
    return (c, d) => (H(), Ae(Wn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: he(({ props: f }) => [
        E(Nn, Z({ ...c.$attrs, ...f }, {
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
        E(Ns, {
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
}), Jy = { class: "gs-action-button__label" }, eb = { class: "gs-action-button__item-content" }, tb = { class: "gs-action-button__item-text" }, nb = { class: "gs-action-button__item-title" }, ab = { class: "gs-action-button__item-description" }, ib = /* @__PURE__ */ Pe({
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
    return (o, s) => (H(), Ae(de(Wn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: he(({ props: u }) => [
        E(de(mt), Z(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: he(() => [
            E(de(Ce), { size: "20" }, {
              default: he(() => [...s[0] || (s[0] = [
                Xe("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: he(() => [
            E(de(Ce), { size: "20" }, {
              default: he(() => [...s[1] || (s[1] = [
                Xe("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: he(() => [
            _("span", Jy, ce(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: he(() => [
        E(de(us), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: he(() => [
            (H(!0), Y(fe, null, Ye(n.items, (u, c) => (H(), Ae(de(Ln), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: he(() => [
                _("div", eb, [
                  E(de(Ce), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: he(() => [
                      Xe(ce(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  _("div", tb, [
                    _("span", nb, ce(u.title), 1),
                    _("span", ab, ce(u.text), 1)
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
}), rb = /* @__PURE__ */ Re(ib, [["__scopeId", "data-v-b5e0b226"]]), lb = ["aria-disabled", "aria-label"], ob = /* @__PURE__ */ Pe({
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
    return (l, o) => (H(), Y("div", {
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
      Te(l.$slots, "default", {}, void 0, !0)
    ], 14, lb));
  }
}), Gi = /* @__PURE__ */ Re(ob, [["__scopeId", "data-v-cc98c1b9"]]), sb = { class: "gs-tooltip" }, ub = { class: "gs-tooltip__popup" }, cb = /* @__PURE__ */ Pe({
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
    return (i, r) => (H(), Y("div", sb, [
      E(th, {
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
          i.$slots.activator ? Te(i.$slots, "activator", { props: l }, void 0, !0, 0) : (H(), Y("div", Z({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            E(Ce, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: he(() => [
          _("div", ub, ce(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), fu = /* @__PURE__ */ Re(cb, [["__scopeId", "data-v-f2322950"]]), db = { class: "gs-preset-input" }, fb = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, vb = { class: "gs-preset-input__card-content" }, hb = { class: "gs-preset-input__card-label" }, mb = { class: "gs-preset-input__card-value" }, gb = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, yb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, bb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, pb = /* @__PURE__ */ Pe({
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
    return (c, d) => (H(), Y("div", db, [
      _("div", fb, [
        (H(!0), Y(fe, null, Ye(a.presets, (f, v) => (H(), Ae(Gi, {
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
            _("div", vb, [
              _("div", hb, [
                Xe(ce(f.label) + " ", 1),
                f.info ? (H(), Ae(fu, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : we("", !0)
              ]),
              _("div", mb, ce(a.prefix || "") + ce(f.value) + ce(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        E(Gi, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: he(() => [
            _("div", gb, [
              _("div", yb, ce(de(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (H(), Y("div", bb, [
        E(du, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, xa({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: he(() => [
              _("strong", null, ce(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : we("", !0)
    ]));
  }
}), wb = /* @__PURE__ */ Re(pb, [["__scopeId", "data-v-4fa71879"]]), Sb = {
  key: 0,
  class: "simple-table__loading"
}, kb = { class: "simple-table__header" }, Cb = ["aria-hidden"], _b = {
  key: 2,
  class: "simple-table__empty"
}, xb = /* @__PURE__ */ Pe({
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
    return (l, o) => (H(), Y("div", {
      class: G(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (H(), Y("div", Sb, [
        (H(!0), Y(fe, null, Ye(e.skeletonRowCount, (s) => (H(), Ae(Jv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (H(), Y(fe, { key: 1 }, [
        _("div", kb, [
          (H(!0), Y(fe, null, Ye(e.columns, (s) => (H(), Y("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ce(s.label), 9, Cb))), 128))
        ]),
        (H(!0), Y(fe, null, Ye(e.items, (s) => (H(), Ae(Sn(e.rowsClickable ? "button" : "div"), Z({
          key: s.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: he(() => [
            Te(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (H(), Y("div", _b, [
        Te(l.$slots, "empty")
      ]))
    ], 6));
  }
}), Eb = {
  key: 1,
  class: "gs-layout-card__description"
}, Pb = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ab = {
  key: 1,
  class: "gs-layout-card__body"
}, Ib = {
  key: 2,
  class: "gs-layout-card__footer"
}, Tb = /* @__PURE__ */ Pe({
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
    const t = e, n = Yl(), a = Xl(), i = x(() => [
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
    return (l, o) => (H(), Y("section", Z({ class: i.value }, r.value), [
      e.title || e.description || l.$slots.header || l.$slots.actions ? (H(), Y("header", {
        key: 0,
        class: G([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        Te(l.$slots, "header", {}, () => [
          _("div", {
            class: G([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (H(), Ae(Sn(e.titleTag), {
              key: 0,
              class: G(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: he(() => [
                Xe(ce(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : we("", !0),
            e.description ? (H(), Y("p", Eb, ce(e.description), 1)) : we("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (H(), Y("div", Pb, [
          Te(l.$slots, "actions", {}, void 0, !0)
        ])) : we("", !0)
      ], 2)) : we("", !0),
      l.$slots.default ? (H(), Y("div", Ab, [
        Te(l.$slots, "default", {}, void 0, !0)
      ])) : we("", !0),
      l.$slots.footer ? (H(), Y("div", Ib, [
        Te(l.$slots, "footer", {}, void 0, !0)
      ])) : we("", !0)
    ], 16));
  }
}), Vb = /* @__PURE__ */ Re(Tb, [["__scopeId", "data-v-184a34e0"]]), Bb = {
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
}, Ob = pu({
  icons: {
    defaultSet: "mdi",
    aliases: Sc,
    sets: {
      mdi: kc
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Bb
    }
  }
});
function Lb(e) {
  e.use(fm, { tolgee: lt }).use(Ob);
}
const Nb = {
  GsButton: fh,
  GsAlertBar: uh,
  GsFilter: yg,
  GsMediaCard: qm,
  GsAmountPicker: Fm,
  GsSideSheet: eg,
  GsEmptyState: lg,
  GsCopyButton: Ls,
  GsCodeBlock: km,
  GsColorPicker: Em,
  GsTabs: kg,
  GsTag: xg,
  GsSelect: Pg,
  GsDivider: Ig,
  GsInput: du,
  GsDateInput: Qy,
  RulesMixin: cu,
  GsActionButton: rb,
  GsActionCard: Gi,
  GsTooltip: fu,
  GsPresetInput: wb,
  GsSimpleTable: xb,
  GsLayoutCard: Vb
}, Fb = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Lb(e);
    for (const [t, n] of Object.entries(Nb))
      e.component(t, n);
  }
};
export {
  rb as GsActionButton,
  Gi as GsActionCard,
  uh as GsAlertBar,
  Fm as GsAmountPicker,
  fh as GsButton,
  km as GsCodeBlock,
  Em as GsColorPicker,
  Ls as GsCopyButton,
  Qy as GsDateInput,
  Ig as GsDivider,
  lg as GsEmptyState,
  yg as GsFilter,
  du as GsInput,
  Vb as GsLayoutCard,
  qm as GsMediaCard,
  wb as GsPresetInput,
  Pg as GsSelect,
  eg as GsSideSheet,
  xb as GsSimpleTable,
  kg as GsTabs,
  xg as GsTag,
  fu as GsTooltip,
  cu as RulesMixin,
  Fb as default
};
