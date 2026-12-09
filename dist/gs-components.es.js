import { reactive as tn, watchEffect as vt, toRef as R, Fragment as we, shallowRef as re, capitalize as Ml, camelize as Fi, isVNode as su, Comment as uu, unref as pe, warn as Sa, getCurrentInstance as Fl, inject as Be, computed as x, provide as tt, ref as q, defineComponent as Pe, h as Nn, onBeforeUnmount as nt, watch as le, readonly as $i, onScopeDispose as Ze, effectScope as Hi, toRaw as Le, TransitionGroup as Ui, Transition as Lt, createVNode as E, mergeProps as J, toRefs as cu, createElementVNode as C, normalizeStyle as te, normalizeClass as G, toValue as Nt, isRef as ri, onBeforeMount as pn, nextTick as $e, withDirectives as je, vShow as rn, onMounted as St, onUpdated as du, useId as Rt, Text as fu, resolveDynamicComponent as wn, toDisplayString as ce, Teleport as $l, onDeactivated as vu, cloneVNode as hu, createTextVNode as Xe, normalizeProps as Hl, guardReactiveProps as Ul, onUnmounted as Gi, openBlock as H, createElementBlock as Y, createCommentVNode as ye, createBlock as Te, withCtx as fe, renderSlot as xe, renderList as ct, withKeys as dn, withModifiers as on, createSlots as ka, useSlots as Gl, useAttrs as mu } from "vue";
import { createVuetify as gu } from "vuetify";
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
}, "component"), Ne = typeof window < "u", ji = Ne && "IntersectionObserver" in window, yr = Ne && "EyeDropper" in window;
function br(e, t, n) {
  yu(e, t), t.set(e, n);
}
function yu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function pr(e, t, n) {
  return e.set(jl(e, t), n), n;
}
function Pt(e, t) {
  return e.get(jl(e, t));
}
function jl(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function zl(e, t, n) {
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
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), zl(e, t.split("."), n));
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
  if (Array.isArray(t)) return zl(e, t, n);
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
function Wl(e) {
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
function zt(e, t) {
  const n = {
    ...e
  };
  return t.forEach((a) => delete n[a]), n;
}
const ql = /^on[^a-z]/, Xl = (e) => ql.test(e), wu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Yl(e) {
  const [t, n] = kr(e, [ql]), a = zt(t, wu), [i, r] = kr(n, ["class", "style", "id", /^data-/]);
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
function Kl(e) {
  return e.map((t) => t.type === we ? Kl(t.children) : t).flat();
}
function Jt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Jt.cache.has(e)) return Jt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Jt.cache.set(e, t), t;
}
Jt.cache = /* @__PURE__ */ new Map();
function _n(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => _n(e, n)).flat(1);
  if (t.suspense)
    return _n(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => _n(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return _n(e, t.component.subTree).flat(1);
  }
  return [];
}
var sn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap();
class Cu {
  constructor(t) {
    br(this, sn, []), br(this, Zt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Zt, this)] = t, pr(Zt, this, (Pt(Zt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Zt, this)).concat(Pt(sn, this).slice(0, Pt(Zt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, pr(Zt, this, 0);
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
    n[a] = R(() => t[a]);
  return n;
}
function ra(e, t) {
  return e.includes(t);
}
function Zl(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ye = () => [Function, Array];
function xr(e, t) {
  return t = "on" + Ml(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Ql(e) {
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
function Jl(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    i += r, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function En(e, t) {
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
    const o = Jl(n, t);
    o ? o.focus() : En(e, t === "next" ? "first" : "last");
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
function eo(e) {
  return e.some((t) => su(t) ? t.type === uu ? !1 : t.type !== we || eo(t.children) : !0) ? e : null;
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
  const e = re(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Wl(e.value)
  }), t;
}
function Er(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function to(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Pu(e) {
  const t = {};
  for (const n in e)
    t[Fi(n)] = e[n];
  return t;
}
const no = ["top", "bottom"], Au = ["start", "end", "left", "right"];
function oi(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = ra(no, n) ? "start" : ra(Au, n) ? "top" : "center"), {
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
function $a(e) {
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
  return ra(no, e.side) ? "y" : "x";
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
function ao(e) {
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
    if (Xl(n)) {
      const a = Zl(n), i = Qn.get(e);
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
function Bu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Xl(n)) {
      const a = Zl(n), i = Qn.get(e);
      i == null || i.forEach((r) => {
        const [l, o] = r;
        l === a && (e.removeEventListener(a, o), i.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Br = 0.2126729, Vr = 0.7151522, Or = 0.072175, Vu = 0.55, Ou = 0.58, Lu = 0.57, Nu = 0.62, qn = 0.03, Lr = 1.45, Ru = 5e-4, Du = 1.25, Mu = 1.25, Nr = 0.078, Rr = 12.82051282051282, Xn = 0.06, Dr = 1e-3;
function Mr(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, r = (t.r / 255) ** un, l = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Br + a * Vr + i * Or, u = r * Br + l * Vr + o * Or;
  if (s <= qn && (s += (qn - s) ** Lr), u <= qn && (u += (qn - u) ** Lr), Math.abs(u - s) < Ru) return 0;
  let c;
  if (u > s) {
    const d = (u ** Vu - s ** Ou) * Du;
    c = d < Dr ? 0 : d < Nr ? d - d * Rr * Xn : d - Xn;
  } else {
    const d = (u ** Nu - s ** Lu) * Mu;
    c = d > -Dr ? 0 : d > -Nr ? d - d * Rr * Xn : d + Xn;
  }
  return c * 100;
}
function Gt(e) {
  Sa(`Vuetify: ${e}`);
}
function io(e) {
  Sa(`Vuetify error: ${e}`);
}
function Fu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, Sa(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const $u = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], Hu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Uu(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], r = Hu, l = $u;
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
  hsl: (e, t, n, a) => $r({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => $r({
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
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || Gt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Gt(`'${e}' is not a valid hex(a) color`), oo(t);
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
function $r(e) {
  return bt(Xi(e));
}
function Rn(e) {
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
function ro(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function lo(e) {
  return ro(bt(e));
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
function oo(e) {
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
  const t = oo(e);
  return Rn(t);
}
function so(e) {
  return zu(bt(e));
}
function qu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = _r(_r(e, 6), 8, "F")), e;
}
function Hr(e) {
  const t = Bt(e);
  return Uu(t)[1];
}
function Xu(e, t) {
  const n = Hr(e), a = Hr(t), i = Math.max(n, a), r = Math.min(n, a);
  return (i + 0.05) / (r + 0.05);
}
function Yu(e) {
  const t = Math.abs(Mr(Bt(0), Bt(e)));
  return Math.abs(Mr(Bt(16777215), Bt(e))) > Math.min(t, 50) ? "#fff" : "#000";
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
  const e = Be(ua);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function ln(e, t) {
  const n = Yi(), a = q(e), i = x(() => {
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
  }), l = re();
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
    tt(ua, x(() => l.value ? It((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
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
function ee() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Pe)(t);
}
function _a(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return ee()({
    name: n ?? Ml(Fi(e.replace(/__/g, "-"))),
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
        return Nn(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (l = r.default) == null ? void 0 : l.call(r));
      };
    }
  });
}
function uo(e) {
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
function co(e) {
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
    contentRect: $i(a)
  };
}
function an(e, t) {
  let n;
  function a() {
    n = Hi(), n.run(() => t.length ? t(() => {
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
const fo = Symbol.for("vuetify:locale");
function Dn() {
  const e = Be(fo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function lt() {
  const e = Be(fo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const ci = Symbol.for("vuetify:theme"), Me = U({
  theme: String
}, "theme");
function We(e) {
  De("provideTheme");
  const t = Be(ci, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), a = R(() => t.themes.value[n.value]), i = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return tt(ci, r), r;
}
function ac() {
  De("useTheme");
  const e = Be(ci, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const He = U({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), ic = U({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function at(e, t, n) {
  return ee()({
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
        const o = a.group ? Ui : Lt;
        return Nn(o, {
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
function vo(e, t) {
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
      const l = a.group ? Ui : Lt;
      return () => Nn(l, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, r.default);
    }
  });
}
function ho() {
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
const rc = U({
  target: [Object, Array]
}, "v-dialog-transition"), Ha = /* @__PURE__ */ new WeakMap(), mo = ee()({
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
        Ha.set(i, l);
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
        !Ha.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Gr(e.target, i) : l = Ha.get(i);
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
    return () => e.target ? E(Lt, J({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : E(Lt, {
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
  const n = ao(e), a = qi(t), [i, r] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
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
const jr = at("fade-transition"), lc = at("scale-transition");
at("scroll-x-transition");
at("scroll-x-reverse-transition");
at("scroll-y-transition");
at("scroll-y-reverse-transition");
at("slide-x-transition");
at("slide-x-reverse-transition");
const go = at("slide-y-transition");
at("slide-y-reverse-transition");
const oc = vo("expand-transition", ho()), yo = vo("expand-x-transition", ho("", !0)), sc = U({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Fe = ee(!1)({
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
    } = cu(e);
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
function uc(e) {
  return {
    aspectStyles: x(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const bo = U({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...de(),
  ..._t()
}, "VResponsive"), zr = ee()({
  name: "VResponsive",
  props: bo(),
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
    const t = Nt(e), n = [], a = {};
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
  } = Zi(() => ({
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
const Mn = U({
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
    component: o = r ? Ui : Lt,
    ...s
  } = li(a) ? a : {};
  let u;
  return li(a) ? u = J(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: r
  })), l) : u = J({
    name: i || !a ? "" : a
  }, l), Nn(o, u, n);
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
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? po(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: l
  }, l.observe(e);
}
function po(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const fa = {
  mounted: cc,
  unmounted: po
}, dc = U({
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
  ...bo(),
  ...de(),
  ...ot(),
  ...Mn()
}, "VImg"), wo = ee()({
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
    } = st(e), o = De("VImg"), s = re(""), u = q(), c = re(e.eager ? "loading" : "idle"), d = re(), f = re(), v = x(() => e.src && typeof e.src == "object" ? {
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
    }), le(m, (w, P) => {
      !w && P && u.value && S(u.value);
    }), pn(() => g());
    function g(w) {
      if (!(e.eager && w) && !(ji && !w && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const P = new Image();
          P.src = v.value.lazySrc, S(P, null);
        }
        v.value.src && $e(() => {
          var P;
          n("loadstart", ((P = u.value) == null ? void 0 : P.currentSrc) || v.value.src), setTimeout(() => {
            var I;
            if (!o.isUnmounted)
              if ((I = u.value) != null && I.complete) {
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
      let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const I = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: V,
          naturalWidth: M
        } = w;
        V || M ? (d.value = M, f.value = V) : !w.complete && c.value === "loading" && P != null ? p = window.setTimeout(I, P) : (w.currentSrc.endsWith(".svg") || w.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      I();
    }
    const _ = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var I;
      if (!v.value.src || c.value === "idle") return null;
      const w = C("img", {
        class: G(["v-img__img", _.value]),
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
      }, null), P = (I = a.sources) == null ? void 0 : I.call(a);
      return E(Vt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [je(P ? C("picture", {
          class: "v-img__picture"
        }, [P, w]) : w, [[ln, c.value === "loaded"]])]
      });
    }, A = () => E(Vt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && C("img", {
        class: G(["v-img__img", "v-img__img--preload", _.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), T = () => a.placeholder ? E(Vt, {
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
    }) : null, j = () => e.gradient ? C("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, F = re(!1);
    {
      const w = le(m, (P) => {
        P && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), w());
      });
    }
    return ae(() => {
      const w = zr.filterProps(e);
      return je(E(zr, J({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, i.value, l.value, e.class],
        style: [{
          width: ne(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, w, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(we, null, [E(k, null, null), E(A, null, null), E(j, null, null), E(T, null, null), E(N, null, null)]),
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
    elevationClasses: R(() => {
      const n = ri(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function fc() {
  const e = re(!1);
  return St(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: R(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: $i(e)
  };
}
const vc = [null, "default", "comfortable", "compact"], Et = U({
  density: {
    type: String,
    default: "default",
    validator: (e) => vc.includes(e)
  }
}, "density");
function Ft(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const hc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function Fn(e, t) {
  return C(we, null, [e && C("span", {
    key: "overlay",
    class: G(`${t}__overlay`)
  }, null), C("span", {
    key: "underlay",
    class: G(`${t}__underlay`)
  }, null)]);
}
const Xt = U({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => hc.includes(e)
  }
}, "variant");
function $n(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = R(() => {
    const {
      variant: r
    } = Nt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = Zi(() => {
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
const So = U({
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
}, "VBtnGroup"), Wr = ee()({
  name: "VBtnGroup",
  props: So(),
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
    on({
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
}), Qi = U({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), ko = U({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function Co(e, t) {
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
  const l = R(() => e.value), o = x(() => !!(r.disabled.value || e.disabled));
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
function Ji(e, t) {
  let n = !1;
  const a = tn([]), i = Ae(e, "modelValue", [], (f) => f == null ? [] : _o(a, Je(f)), (f) => {
    const v = gc(a, f);
    return e.multiple ? v : v[0];
  }), r = De("useGroup");
  function l(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = _n(g, r == null ? void 0 : r.vnode).indexOf(v);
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
  }), du(() => {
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
    disabled: R(() => e.disabled),
    prev: () => c(a.length - 1),
    next: () => c(1),
    isSelected: (f) => i.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => a),
    getItemIndex: (f) => mc(a, f)
  };
  return tt(t, d), d;
}
function mc(e, t) {
  const n = _o(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function _o(e, t) {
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
const xo = Symbol.for("vuetify:v-btn-toggle"), yc = U({
  ...So(),
  ...Qi()
}, "VBtnToggle");
ee()({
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
    } = Ji(e, xo);
    return ae(() => {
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
  component: (e) => Nn(kc, {
    ...e,
    class: "mdi"
  })
}, ke = [String, Function, Object, Array], wc = Symbol.for("vuetify:icons"), xa = U({
  icon: {
    type: ke
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), qr = ee()({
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
  const t = Be(wc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: x(() => {
      var s;
      const a = Nt(e);
      if (!a) return {
        component: qr
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || Gt(`Could not find aliased icon "${a}"`), Array.isArray(i))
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
}, _c = ["x-small", "small", "default", "large", "x-large"], Hn = U({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Un(e) {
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
const xc = U({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: ke,
  opacity: [String, Number],
  ...de(),
  ...Hn(),
  ...He({
    tag: "i"
  }),
  ...Me()
}, "VIcon"), Ce = ee()({
  name: "VIcon",
  props: xc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = re(), {
      themeClasses: r
    } = ac(), {
      iconData: l
    } = Cc(() => i.value || e.icon), {
      sizeClasses: o
    } = Un(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ae(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Kl(c).filter((m) => m.type === fu && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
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
function Eo(e, t) {
  const n = q(), a = re(!1);
  if (ji) {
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
const Ec = U({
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
  ...Hn(),
  ...He({
    tag: "div"
  }),
  ...Me()
}, "VProgressCircular"), Po = ee()({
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
    } = Un(e), {
      textColorClasses: u,
      textColorStyles: c
    } = pt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = pt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = Eo(), {
      resizeRef: g,
      contentRect: y
    } = mn(), h = R(() => Ue(parseFloat(e.modelValue), 0, 100)), b = R(() => Number(e.width)), p = R(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), S = R(() => a / (1 - b.value / p.value) * 2), _ = R(() => b.value / p.value * S.value), k = R(() => ne((100 - h.value) / 100 * i));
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
        viewBox: `0 0 ${S.value} ${S.value}`
      }, [C("circle", {
        class: G(["v-progress-circular__underlay", d.value]),
        style: te(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": _.value,
        "stroke-dasharray": i,
        "stroke-dashoffset": 0
      }, null), C("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: a,
        "stroke-width": _.value,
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
}, Ea = U({
  location: String
}, "location");
function Pa(e) {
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
const Pc = U({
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
  ...Ea({
    location: "top"
  }),
  ...ot(),
  ...He(),
  ...Me()
}, "VProgressLinear"), Ac = ee()({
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
    const a = Ae(e, "modelValue"), {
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
    } = Eo(), p = x(() => parseFloat(e.max)), S = x(() => parseFloat(e.height)), _ = x(() => Ue(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), k = x(() => Ue(parseFloat(a.value) / p.value * 100, 0, 100)), A = x(() => i.value !== e.reverse), T = x(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Ne && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
    function j(w) {
      if (!h.value) return;
      const {
        left: P,
        right: I,
        width: V
      } = h.value.getBoundingClientRect(), M = A.value ? V - w.clientX + (I - V) : w.clientX - P;
      a.value = Math.round(M / V * p.value);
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
        height: e.active ? ne(S.value) : 0,
        "--v-progress-linear-height": ne(S.value),
        ...e.absolute ? o.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(a.value), p.value),
      onClick: e.clickable && j
    }, {
      default: () => [e.stream && C("div", {
        key: "stream",
        class: G(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [A.value ? "left" : "right"]: ne(-S.value),
          borderTop: `${ne(S.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${ne(S.value / 4)})`,
          width: ne(100 - _.value, "%"),
          "--v-progress-linear-stream-to": ne(S.value * (A.value ? 1 : -1))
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
          width: ne(_.value, "%")
        }])
      }, null), E(Lt, {
        name: T.value
      }, {
        default: () => [e.indeterminate ? C("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((w) => C("div", {
          key: w,
          class: G(["v-progress-linear__indeterminate", w, N ? void 0 : m.value]),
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
        buffer: _.value
      })])]
    })), {};
  }
}), er = U({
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
function Ao(e, t) {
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
const Tc = ["static", "relative", "fixed", "absolute", "sticky"], nr = U({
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
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Ic() {
  const e = De("useRoute");
  return x(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Bc() {
  var e, t;
  return (t = (e = De("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Aa(e, t) {
  var c, d;
  const n = wn("RouterLink"), a = R(() => !!(e.href || e.to)), i = x(() => (a == null ? void 0 : a.value) || xr(t, "click") || xr(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = R(() => e.href);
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
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), l = x(() => e.to ? r : void 0), o = Ic(), s = x(() => {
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
      "aria-current": R(() => s.value ? "page" : void 0)
    })
  };
}
const Ta = U({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Ua = !1;
function Vc(e, t) {
  let n = !1, a, i;
  Ne && (e != null && e.beforeEach) && ($e(() => {
    window.addEventListener("popstate", r), a = e.beforeEach((l, o, s) => {
      Ua ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Ua = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Ua = !1;
    });
  }), Ze(() => {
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
    e.isLink.value && n && t && $e(() => {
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
function To(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Nc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!To(e)) {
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
function Io(e) {
  return typeof e > "u" || !!e;
}
function Pn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[di])) {
    if (e[di] = !0, fi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || To(e), n._ripple.class && (t.class = n._ripple.class), fi(e)) {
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
    }), va.hide(t);
  }
}
function Bo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let An = !1;
function Vo(e) {
  !An && (e.keyCode === Sr.enter || e.keyCode === Sr.space) && (An = !0, Pn(e));
}
function Oo(e) {
  An = !1, Qe(e);
}
function Lo(e) {
  An && (An = !1, Qe(e));
}
function No(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, r = Io(a);
  if (r || va.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = i.center, e._ripple.circle = i.circle, li(a) && a.class && (e._ripple.class = a.class), r && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Kr, {
        passive: !0
      }), e.addEventListener("mousedown", Kr);
      return;
    }
    e.addEventListener("touchstart", Pn, {
      passive: !0
    }), e.addEventListener("touchend", Qe, {
      passive: !0
    }), e.addEventListener("touchmove", Bo, {
      passive: !0
    }), e.addEventListener("touchcancel", Qe), e.addEventListener("mousedown", Pn), e.addEventListener("mouseup", Qe), e.addEventListener("mouseleave", Qe), e.addEventListener("keydown", Vo), e.addEventListener("keyup", Oo), e.addEventListener("blur", Lo), e.addEventListener("dragstart", Qe, {
      passive: !0
    });
  } else !r && n && Ro(e);
}
function Ro(e) {
  e.removeEventListener("mousedown", Pn), e.removeEventListener("touchstart", Pn), e.removeEventListener("touchend", Qe), e.removeEventListener("touchmove", Bo), e.removeEventListener("touchcancel", Qe), e.removeEventListener("mouseup", Qe), e.removeEventListener("mouseleave", Qe), e.removeEventListener("keydown", Vo), e.removeEventListener("keyup", Oo), e.removeEventListener("dragstart", Qe), e.removeEventListener("blur", Lo);
}
function Rc(e, t) {
  No(e, t, !1);
}
function Dc(e) {
  delete e._ripple, Ro(e);
}
function Mc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Io(t.oldValue);
  No(e, t, n);
}
const it = {
  mounted: Rc,
  unmounted: Dc,
  updated: Mc
}, Fc = U({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: xo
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
  ...ko(),
  ...er(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...Ta(),
  ...Hn(),
  ...He({
    tag: "button"
  }),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VBtn"), mt = ee()({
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
    } = qt(e), {
      densityClasses: l
    } = Ft(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Mt(e), {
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
    } = Un(e), g = Co(e, e.symbol, !1), y = Aa(e, n), h = x(() => {
      var F;
      return e.active !== void 0 ? e.active : y.isLink.value ? (F = y.isActive) == null ? void 0 : F.value : g == null ? void 0 : g.isSelected.value;
    }), b = R(() => h.value ? e.activeColor ?? e.color : e.color), p = x(() => {
      var w, P;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!y.isLink.value || ((w = y.isActive) == null ? void 0 : w.value)) || !g || ((P = y.isActive) == null ? void 0 : P.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: S,
      colorStyles: _,
      variantClasses: k
    } = $n(p), A = x(() => (g == null ? void 0 : g.disabled.value) || e.disabled), T = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = x(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function j(F) {
      var w;
      A.value || y.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((w = y.navigate) == null || w.call(y, F), g == null || g.toggle());
    }
    return Oc(y, g == null ? void 0 : g.select), ae(() => {
      const F = y.isLink.value ? "a" : e.tag, w = !!(e.prependIcon || a.prepend), P = !!(e.appendIcon || a.append), I = !!(e.icon && e.icon !== !0);
      return je(E(F, J({
        type: F === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": A.value,
          "v-btn--elevated": T.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, r.value, S.value, l.value, s.value, u.value, d.value, f.value, v.value, k.value, e.class],
        style: [_.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: A.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: j,
        value: N.value
      }, y.linkProps), {
        default: () => {
          var V;
          return [Fn(!0, "v-btn"), !e.icon && w && C("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [a.prepend ? E(Fe, {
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
          }, null)]), C("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!a.default && I ? E(Ce, {
            key: "content-icon",
            icon: e.icon
          }, null) : E(Fe, {
            key: "content-defaults",
            disabled: !I,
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
          })]), !e.icon && P && C("span", {
            key: "append",
            class: "v-btn__append"
          }, [a.append ? E(Fe, {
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
          }, null)]), !!e.loading && C("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((V = a.loader) == null ? void 0 : V.call(a)) ?? E(Po, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[it, !A.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), $c = U({
  start: Boolean,
  end: Boolean,
  icon: ke,
  image: String,
  text: String,
  ...Wt(),
  ...de(),
  ...Et(),
  ...ot(),
  ...Hn(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "flat"
  })
}, "VAvatar"), an = ee()({
  name: "VAvatar",
  props: $c(),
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
    } = $n(e), {
      densityClasses: s
    } = Ft(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Un(e);
    return ae(() => E(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? E(Fe, {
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
      }) : e.image ? E(wo, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? E(Ce, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, Fn(!1, "v-avatar")]
    })), {};
  }
}), Hc = U({
  text: String,
  onClick: Ye(),
  ...de(),
  ...Me()
}, "VLabel"), ir = ee()({
  name: "VLabel",
  props: Hc(),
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
}), Do = Symbol.for("vuetify:selection-control-group"), Mo = U({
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
}, "SelectionControlGroup"), Uc = U({
  ...Mo({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
ee()({
  name: "VSelectionControlGroup",
  props: Uc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), i = Rt(), r = R(() => e.id || `v-selection-control-group-${i}`), l = R(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return tt(Do, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ze(() => {
          o.delete(s);
        });
      }
    }), on({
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
const Fo = U({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...de(),
  ...Mo()
}, "VSelectionControl");
function Gc(e) {
  const t = Be(Do, void 0), {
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
const Zr = ee()({
  name: "VSelectionControl",
  directives: {
    vRipple: it
  },
  inheritAttrs: !1,
  props: Fo(),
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
    } = Gc(e), v = Rt(), m = re(!1), g = re(!1), y = q(), h = R(() => e.id || `input-${v}`), b = R(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(A) {
      b.value && (m.value = !0, oa(A.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function S() {
      m.value = !1, g.value = !1;
    }
    function _(A) {
      A.stopPropagation();
    }
    function k(A) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && $e(() => i.forceUpdate()), o.value = A.target.checked;
    }
    return ae(() => {
      var F, w;
      const A = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [T, N] = Yl(n), j = C("input", J({
        ref: y,
        checked: o.value,
        disabled: !!e.disabled,
        id: h.value,
        onBlur: S,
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
          "v-selection-control--focused": m.value,
          "v-selection-control--focus-visible": g.value,
          "v-selection-control--inline": e.inline
        }, r.value, e.class]
      }, T, {
        style: e.style
      }), [C("div", {
        class: G(["v-selection-control__wrapper", s.value]),
        style: te(u.value)
      }, [(F = a.default) == null ? void 0 : F.call(a, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), je(C("div", {
        class: G(["v-selection-control__input"])
      }, [((w = a.input) == null ? void 0 : w.call(a, {
        model: o,
        textColorClasses: s,
        textColorStyles: u,
        backgroundColorClasses: c,
        backgroundColorStyles: d,
        inputNode: j,
        icon: l.value,
        props: {
          onFocus: p,
          onBlur: S,
          id: h.value
        }
      })) ?? C(we, null, [l.value && E(Ce, {
        key: "icon",
        icon: l.value
      }, null), j])]), [[it, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), A && E(ir, {
        for: h.value,
        onClick: _
      }, {
        default: () => [A]
      })]);
    }), {
      isFocused: m,
      input: y
    };
  }
}), jc = U({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: ke,
    default: "$checkboxIndeterminate"
  },
  ...Fo({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), zc = ee()({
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
    const a = Ae(e, "indeterminate"), i = Ae(e, "modelValue");
    function r(s) {
      a.value && (a.value = !1);
    }
    const l = R(() => a.value ? e.indeterminateIcon : e.falseIcon), o = R(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ae(() => {
      const s = zt(Zr.filterProps(e), ["modelValue"]);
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
function $o(e) {
  const {
    t
  } = Dn();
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), Ql(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return E(Ce, J({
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
const Wc = U({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...de(),
  ...Mn({
    transition: {
      component: go,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), qc = ee()({
  name: "VMessages",
  props: Wc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = x(() => Je(e.messages)), {
      textColorClasses: i,
      textColorStyles: r
    } = pt(() => e.color);
    return ae(() => E(Vt, {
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
}), rr = U({
  focused: Boolean,
  "onUpdate:focused": Ye()
}, "focus");
function lr(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ae(e, "focused"), a = R(() => ({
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
function Ho(e) {
  const t = Be(Xc, null);
  return {
    ...t,
    isReadonly: x(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: x(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Yc = Symbol.for("vuetify:rules");
function Kc(e) {
  const t = Be(Yc, null);
  return t ? t(e) : R(e);
}
const Zc = U({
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
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rt();
  const a = Ae(e, "modelValue"), i = x(() => e.validationValue === void 0 ? a.value : e.validationValue), r = Ho(e), l = Kc(() => e.rules), o = q([]), s = re(!0), u = x(() => !!(Je(a.value === "" ? null : a.value).length || Je(i.value === "" ? null : i.value).length)), c = x(() => {
    var S;
    return (S = e.errorMessages) != null && S.length ? Je(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = x(() => {
    var k;
    let S = (e.validateOn ?? ((k = r.validateOn) == null ? void 0 : k.value)) || "input";
    S === "lazy" && (S = "input lazy"), S === "eager" && (S = "input eager");
    const _ = new Set((S == null ? void 0 : S.split(" ")) ?? []);
    return {
      input: _.has("input"),
      blur: _.has("blur") || _.has("input") || _.has("invalid-input"),
      invalidInput: _.has("invalid-input"),
      lazy: _.has("lazy"),
      eager: _.has("eager")
    };
  }), f = x(() => {
    var S;
    return e.error || (S = e.errorMessages) != null && S.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = re(!1), m = x(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = De("validation"), y = x(() => e.name ?? pe(n));
  pn(() => {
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
        const S = le(() => e.focused, (_) => {
          _ || p(), S();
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
    const _ = [];
    v.value = !0;
    for (const k of l.value) {
      if (_.length >= Number(e.maxErrors ?? 1))
        break;
      const T = await (typeof k == "function" ? k : () => k)(i.value);
      if (T !== !0) {
        if (T !== !1 && typeof T != "string") {
          console.warn(`${T} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        _.push(T || "");
      }
    }
    return o.value = _, v.value = !1, s.value = S, o.value;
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
const or = U({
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
  ...Ca(_t(), ["maxWidth", "minWidth", "width"]),
  ...Me(),
  ...Zc()
}, "VInput"), Tn = ee()({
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
    } = Ft(e), {
      dimensionStyles: l
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = lt(), {
      InputIcon: u
    } = $o(e), c = Rt(), d = x(() => e.id || `input-${c}`), f = x(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: S,
      resetValidation: _,
      validate: k,
      validationClasses: A
    } = Qc(e, "v-input", d), T = x(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: S,
      resetValidation: _,
      validate: k
    })), N = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), j = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), F = x(() => {
      var w;
      return (w = e.errorMessages) != null && w.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ae(() => {
      var M, Z, oe, ve;
      const w = !!(a.prepend || e.prependIcon), P = !!(a.append || e.appendIcon), I = F.value.length > 0, V = !e.hideDetails || e.hideDetails === "auto" && (I || !!a.details);
      return C("div", {
        class: G(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, A.value, e.class]),
        style: te([l.value, e.style])
      }, [w && C("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(M = a.prepend) == null ? void 0 : M.call(a, T.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: j.value
      }, null)]), a.default && C("div", {
        class: "v-input__control"
      }, [(Z = a.default) == null ? void 0 : Z.call(a, T.value)]), P && C("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: j.value
      }, null), (oe = a.append) == null ? void 0 : oe.call(a, T.value)]), V && C("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(qc, {
        active: I,
        messages: F.value
      }, {
        message: a.message
      }), (ve = a.details) == null ? void 0 : ve.call(a, T.value)])]);
    }), {
      reset: S,
      resetValidation: _,
      validate: k,
      isValid: b,
      errorMessages: v
    };
  }
}), Jc = Symbol.for("vuetify:display"), ed = U({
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
  const n = Be(Jc);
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
  return typeof e == "string" ? document.querySelector(e) : Wl(e);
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
      return Gt("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function id() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Be(td), {
    isRtl: n
  } = lt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: R(() => t.rtl.value || n.value)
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
  const r = In(i, n), l = Uo(i, a, n), o = In(i, t), s = Go(i, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function od(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = In(a, n), r = Go(a, t), l = In(a, t);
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
function Uo(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: i,
    scrollWidth: r
  } = n;
  return e ? t ? r - i + a : a : n.scrollTop;
}
function In(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Go(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const ud = Symbol.for("vuetify:v-slide-group"), jo = U({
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
  ...ed({
    mobile: null
  }),
  ...He(),
  ...Qi({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), el = ee()({
  name: "VSlideGroup",
  props: jo(),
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
    } = sr(e), l = Ji(e, e.symbol), o = re(!1), s = re(0), u = re(0), c = re(0), d = x(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = mn(), {
      resizeRef: m,
      contentRect: g
    } = mn(), y = id(), h = x(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[0]) : -1), p = x(() => l.selected.value.length ? l.items.value.findIndex((O) => O.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Ne) {
      let O = -1;
      le(() => [l.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(O), O = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (b.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            _(L, e.centerActive);
          }
        });
      });
    }
    const S = re(!1);
    function _(O, L) {
      let $ = 0;
      L ? $ = od({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : $ = ld({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), k($);
    }
    function k(O) {
      if (!Ne || !f.el) return;
      const L = In(d.value, f.el), $ = Uo(d.value, a.value, f.el);
      if (!(Jr(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(O - $) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: X,
            offsetWidth: W
          } = f.el;
          O = X - W - O;
        }
        d.value ? y.horizontal(O, h.value) : y(O, h.value);
      }
    }
    function A(O) {
      const {
        scrollTop: L,
        scrollLeft: $
      } = O.target;
      s.value = d.value ? $ : L;
    }
    function T(O) {
      if (S.value = !0, !(!o.value || !m.el)) {
        for (const L of O.composedPath())
          for (const $ of m.el.children)
            if ($ === L) {
              _($);
              return;
            }
      }
    }
    function N(O) {
      S.value = !1;
    }
    let j = !1;
    function F(O) {
      var L;
      !j && !S.value && !(O.relatedTarget && ((L = m.el) != null && L.contains(O.relatedTarget))) && V(), j = !1;
    }
    function w() {
      j = !0;
    }
    function P(O) {
      if (!m.el) return;
      function L($) {
        O.preventDefault(), V($);
      }
      d.value ? O.key === "ArrowRight" ? L(a.value ? "prev" : "next") : O.key === "ArrowLeft" && L(a.value ? "next" : "prev") : O.key === "ArrowDown" ? L("next") : O.key === "ArrowUp" && L("prev"), O.key === "Home" ? L("first") : O.key === "End" && L("last");
    }
    function I(O, L) {
      if (!O) return;
      let $ = O;
      do
        $ = $ == null ? void 0 : $[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while ($ != null && $.hasAttribute("disabled"));
      return $;
    }
    function V(O) {
      if (!m.el) return;
      let L;
      if (!O)
        L = la(m.el)[0];
      else if (O === "next") {
        if (L = I(m.el.querySelector(":focus"), O), !L) return V("first");
      } else if (O === "prev") {
        if (L = I(m.el.querySelector(":focus"), O), !L) return V("last");
      } else O === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = I(L, "next"))) : O === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = I(L, "prev")));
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
    const Z = x(() => ({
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
    }), ve = x(() => Math.abs(s.value) > 1), B = x(() => {
      if (!f.value) return !1;
      const O = Jr(d.value, f.el), L = sd(d.value, f.el);
      return O - L - Math.abs(s.value) > 1;
    });
    return ae(() => E(e.tag, {
      class: G(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": oe.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: S.value || l.selected.value.length ? -1 : 0,
      onFocus: F
    }, {
      default: () => {
        var O, L, $;
        return [oe.value && C("div", {
          key: "prev",
          class: G(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !ve.value
          }]),
          onMousedown: w,
          onClick: () => ve.value && M("prev")
        }, [((O = n.prev) == null ? void 0 : O.call(n, Z.value)) ?? E(jr, null, {
          default: () => [E(Ce, {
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
          onFocusin: T,
          onFocusout: N,
          onKeydown: P
        }, [(L = n.default) == null ? void 0 : L.call(n, Z.value)])]), oe.value && C("div", {
          key: "next",
          class: G(["v-slide-group__next", {
            "v-slide-group__next--disabled": !B.value
          }]),
          onMousedown: w,
          onClick: () => B.value && M("next")
        }, [(($ = n.next) == null ? void 0 : $.call(n, Z.value)) ?? E(jr, null, {
          default: () => [E(Ce, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: V,
      hasPrev: ve,
      hasNext: B
    };
  }
}), zo = Symbol.for("vuetify:v-chip-group"), cd = U({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...jo(),
  ...de(),
  ...Qi({
    selectedClass: "v-chip--selected"
  }),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "tonal"
  })
}, "VChipGroup");
ee()({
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
    } = Ji(e, zo);
    return ln({
      VChip: {
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        filter: R(() => e.filter),
        variant: R(() => e.variant)
      }
    }), ae(() => {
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
const dd = U({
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
  ...ko(),
  ...ot(),
  ...Ta(),
  ...Hn(),
  ...He({
    tag: "span"
  }),
  ...Me(),
  ...Xt({
    variant: "tonal"
  })
}, "VChip"), fd = ee()({
  name: "VChip",
  directives: {
    vRipple: it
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
    } = Dn(), {
      borderClasses: l
    } = qt(e), {
      densityClasses: o
    } = Ft(e), {
      elevationClasses: s
    } = Mt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c
    } = Un(e), {
      themeClasses: d
    } = We(e), f = Ae(e, "modelValue"), v = Co(e, zo, !1), m = Aa(e, n), g = R(() => e.link !== !1 && m.isLink.value), y = x(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = R(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(A) {
        A.preventDefault(), A.stopPropagation(), f.value = !1, a("click:close", A);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: S
    } = $n(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function _(A) {
      var T;
      a("click", A), y.value && ((T = m.navigate) == null || T.call(m, A), v == null || v.toggle());
    }
    function k(A) {
      (A.key === "Enter" || A.key === " ") && (A.preventDefault(), _(A));
    }
    return () => {
      var I;
      const A = m.isLink.value ? "a" : e.tag, T = !!(e.appendIcon || e.appendAvatar), N = !!(T || i.append), j = !!(i.close || e.closable), F = !!(i.filter || e.filter) && v, w = !!(e.prependIcon || e.prependAvatar), P = !!(w || i.prepend);
      return f.value && je(E(A, J({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((I = m.isActive) == null ? void 0 : I.value)
        }, d.value, l.value, b.value, o.value, s.value, u.value, c.value, S.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: _,
        onKeydown: y.value && !g.value && k
      }, m.linkProps), {
        default: () => {
          var V;
          return [Fn(y.value, "v-chip"), F && E(yo, {
            key: "filter"
          }, {
            default: () => [je(C("div", {
              class: "v-chip__filter"
            }, [i.filter ? E(Fe, {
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
            }, null)]), [[ln, v.isSelected.value]])]
          }), P && C("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? E(Fe, {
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
          }, i.prepend) : C(we, null, [e.prependIcon && E(Ce, {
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
          }, [((V = i.default) == null ? void 0 : V.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ce(e.text)]), N && C("div", {
            key: "append",
            class: "v-chip__append"
          }, [i.append ? E(Fe, {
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
          }, i.append) : C(we, null, [e.appendIcon && E(Ce, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(rn, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), j && C("button", J({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [i.close ? E(Fe, {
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
      }), [[it, y.value && e.ripple, null]]);
    };
  }
}), vi = Symbol.for("vuetify:list");
function Wo() {
  const e = Be(vi, {
    hasPrepend: re(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: re(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return tt(vi, t), e;
}
function qo() {
  return Be(vi, null);
}
const cr = (e) => {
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
}, Xo = (e) => {
  const t = cr(e);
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
}, hd = (e) => {
  const t = Xo(e);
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
}, Yo = {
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
  open: Yo.open,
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
}, Ko = (e) => {
  const t = dr(e);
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
}, bd = (e) => {
  const t = Ko(e);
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
}, Zo = (e) => {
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
}, pd = (e) => {
  const t = Zo(e);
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
}, Bn = Symbol.for("vuetify:nested"), Qo = {
  id: re(),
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
}, wd = U({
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
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Ae(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = x(() => {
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
        return Xo(e.mandatory);
    }
  }), l = x(() => {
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
        return Ko(e.mandatory);
      case "trunk":
        return pd(e.mandatory);
      case "classic":
      default:
        return Zo(e.mandatory);
    }
  }), o = x(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return gd;
      case "single":
        return md;
      case "multiple":
      default:
        return Yo;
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
    id: re(),
    root: {
      opened: i,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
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
          io(`Multiple nodes with the same ID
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
  return tt(Bn, v), v.root;
}, Jo = (e, t) => {
  const n = Be(Bn, Qo), a = Symbol("nested item"), i = x(() => Nt(e) ?? a), r = {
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
  return pn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), nt(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && tt(Bn, r), r;
}, kd = () => {
  const e = Be(Bn, Qo);
  tt(Bn, {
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
}), _d = U({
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
}, "VListGroup"), tl = ee()({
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
    } = Jo(() => e.value, !0), l = x(() => `v-list-group--id-${String(r.value)}`), o = qo(), {
      isBooted: s
    } = fc();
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
      default: () => [n.activator && E(Fe, {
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
}), xd = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VListItemSubtitle"), Ed = ee()({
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
}), Pd = _a("v-list-item-title"), Ad = U({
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
  ...Ta(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VListItem"), Vn = ee()({
  name: "VListItem",
  directives: {
    vRipple: it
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
    const r = Aa(e, n), l = x(() => e.value === void 0 ? r.href.value : e.value), {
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
    } = Jo(l, !1), b = qo(), p = x(() => {
      var K;
      return e.active !== !1 && (e.active || ((K = r.isActive) == null ? void 0 : K.value) || (m.activatable.value ? s.value : d.value));
    }), S = R(() => e.link !== !1 && r.isLink.value), _ = x(() => !!b && (m.selectable.value || m.activatable.value || e.value != null)), k = x(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || _.value)), A = R(() => e.rounded || e.nav), T = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: p.value ? T.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var K;
      return (K = r.isActive) == null ? void 0 : K.value;
    }, (K) => {
      K && j();
    }), pn(() => {
      var K;
      (K = r.isActive) != null && K.value && j();
    });
    function j() {
      g.value != null && m.open(g.value, !0), y(!0);
    }
    const {
      themeClasses: F
    } = We(e), {
      borderClasses: w
    } = qt(e), {
      colorClasses: P,
      colorStyles: I,
      variantClasses: V
    } = $n(N), {
      densityClasses: M
    } = Ft(e), {
      dimensionStyles: Z
    } = xt(e), {
      elevationClasses: oe
    } = Mt(e), {
      roundedClasses: ve
    } = st(A), B = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = x(() => ({
      isActive: p.value,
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
      const K = S.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, z = !!(e.appendAvatar || e.appendIcon), ue = !!(z || a.append), he = !!(e.prependAvatar || e.prependIcon), Ve = !!(he || a.prepend);
      return b == null || b.updateHasPrepend(Ve), e.activeColor && Fu("active-color", ["color", "base-color"]), je(E(K, J({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ve && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, F.value, w.value, P.value, M.value, oe.value, B.value, ve.value, V.value, e.class],
        style: [I.value, Z.value, e.style],
        tabindex: k.value ? b ? -2 : 0 : void 0,
        "aria-selected": _.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: k.value && !S.value && $
      }, r.linkProps), {
        default: () => {
          var _e;
          return [Fn(k.value || p.value, "v-list-item"), Ve && C("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? E(Fe, {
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
              return [(me = a.prepend) == null ? void 0 : me.call(a, O.value)];
            }
          }) : C(we, null, [e.prependAvatar && E(an, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && E(Ce, {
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
              })) ?? ce(e.title)];
            }
          }), W && E(Ed, {
            key: "subtitle"
          }, {
            default: () => {
              var me;
              return [((me = a.subtitle) == null ? void 0 : me.call(a, {
                subtitle: e.subtitle
              })) ?? ce(e.subtitle)];
            }
          }), (_e = a.default) == null ? void 0 : _e.call(a, O.value)]), ue && C("div", {
            key: "append",
            class: "v-list-item__append"
          }, [a.append ? E(Fe, {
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
              return [(me = a.append) == null ? void 0 : me.call(a, O.value)];
            }
          }) : C(we, null, [e.appendIcon && E(Ce, {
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
      }), [[it, k.value && e.ripple]]);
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
}), Td = U({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...de(),
  ...He()
}, "VListSubheader"), Id = ee()({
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
}), Bd = U({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...de(),
  ...Me()
}, "VDivider"), Vd = ee()({
  name: "VDivider",
  props: Bd(),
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
}), Od = U({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), es = ee()({
  name: "VListChildren",
  props: Od(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Wo(), () => {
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
        return l ? E(tl, J({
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
            }) : E(Vn, y, c);
          },
          default: () => E(es, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(Vn, J(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), ts = U({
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
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? zt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), l = {
    title: n,
    value: a,
    ...r
  };
  return {
    title: String(l.title ?? ""),
    value: l.value,
    props: l,
    children: Array.isArray(i) ? ns(e, i) : void 0,
    raw: t
  };
}
function ns(e, t) {
  const n = Ca(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(hi(n, i));
  return a;
}
function Ld(e) {
  const t = x(() => ns(e, e.items)), n = x(() => t.value.some((o) => o.value === null)), a = re(/* @__PURE__ */ new Map()), i = re([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (to(d.value) || d.value === null) {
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
  const n = ht(t, e.itemType, "item"), a = to(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), r = ht(t, e.itemChildren), l = e.itemProps === !0 ? zt(t, ["children"]) : ht(t, e.itemProps), o = {
    title: a,
    value: i,
    ...l
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && r ? as(e, r) : void 0,
    raw: t
  };
}
function as(e, t) {
  const n = [];
  for (const a of t)
    n.push(Nd(e, a));
  return n;
}
function Rd(e) {
  return {
    items: x(() => as(e, e.items))
  };
}
const Dd = U({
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
  ...wd({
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
  ...ts(),
  ...ot(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VList"), is = ee()({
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
    } = Sd(e), h = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = R(() => e.activeColor), p = R(() => e.baseColor), S = R(() => e.color);
    Wo(), ln({
      VListGroup: {
        activeColor: b,
        baseColor: p,
        color: S,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: b,
        baseColor: p,
        color: S,
        density: R(() => e.density),
        disabled: R(() => e.disabled),
        lines: R(() => e.lines),
        nav: R(() => e.nav),
        slim: R(() => e.slim),
        variant: R(() => e.variant)
      }
    });
    const _ = re(!1), k = q();
    function A(P) {
      _.value = !0;
    }
    function T(P) {
      _.value = !1;
    }
    function N(P) {
      var I;
      !_.value && !(P.relatedTarget && ((I = k.value) != null && I.contains(P.relatedTarget))) && w();
    }
    function j(P) {
      const I = P.target;
      if (!(!k.value || ["INPUT", "TEXTAREA"].includes(I.tagName))) {
        if (P.key === "ArrowDown")
          w("next");
        else if (P.key === "ArrowUp")
          w("prev");
        else if (P.key === "Home")
          w("first");
        else if (P.key === "End")
          w("last");
        else
          return;
        P.preventDefault();
      }
    }
    function F(P) {
      _.value = !0;
    }
    function w(P) {
      if (k.value)
        return En(k.value, P);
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
      onFocusout: T,
      onFocus: N,
      onKeydown: j,
      onMousedown: F
    }, {
      default: () => [E(es, {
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
const rs = {
  static: Hd,
  // specific viewport position, usually centered
  connected: Gd
  // connected to a certain element
}, Fd = U({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in rs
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
function $d(e, t) {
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
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = rs[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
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
    return h.side === b.side && h.align === $a(b).align ? {
      preferredAnchor: Ar(h),
      preferredOrigin: Ar(b)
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
    let [p, S] = h, [_, k] = b;
    _ && !Array.isArray(_) && m.unobserve(_), p && !Array.isArray(p) && m.observe(p), k && m.unobserve(k), S && m.observe(S);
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
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = ao(e.target.value));
    const h = Ud(e.contentEl.value, e.isRtl.value), b = da(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = b.reduce((P, I) => {
      const V = Tu(I);
      return P ? new yt({
        x: Math.max(P.left, V.left),
        y: Math.max(P.top, V.top),
        width: Math.min(P.right, V.right) - Math.max(P.left, V.left),
        height: Math.min(P.bottom, V.bottom) - Math.max(P.top, V.top)
      }) : V;
    }, void 0);
    S.x += p, S.y += p, S.width -= p * 2, S.height -= p * 2;
    let _ = {
      anchor: i.value,
      origin: r.value
    };
    function k(P) {
      const I = new yt(h), V = nl(P.anchor, g), M = nl(P.origin, I);
      let {
        x: Z,
        y: oe
      } = Md(V, M);
      switch (P.anchor.side) {
        case "top":
          oe -= c.value[0];
          break;
        case "bottom":
          oe += c.value[0];
          break;
        case "left":
          Z -= c.value[0];
          break;
        case "right":
          Z += c.value[0];
          break;
      }
      switch (P.anchor.align) {
        case "top":
          oe -= c.value[1];
          break;
        case "bottom":
          oe += c.value[1];
          break;
        case "left":
          Z -= c.value[1];
          break;
        case "right":
          Z += c.value[1];
          break;
      }
      return I.x += Z, I.y += oe, I.width = Math.min(I.width, s.value), I.height = Math.min(I.height, u.value), {
        overflows: Ir(I, S),
        x: Z,
        y: oe
      };
    }
    let A = 0, T = 0;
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
        io("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: P,
        y: I,
        overflows: V
      } = k(_);
      A += P, T += I, h.x += P, h.y += I;
      {
        const M = Tr(_.anchor), Z = V.x.before || V.x.after, oe = V.y.before || V.y.after;
        let ve = !1;
        if (["x", "y"].forEach((B) => {
          if (B === "x" && Z && !j.x || B === "y" && oe && !j.y) {
            const O = {
              anchor: {
                ..._.anchor
              },
              origin: {
                ..._.origin
              }
            }, L = B === "x" ? M === "y" ? $a : Fa : M === "y" ? Fa : $a;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: $
            } = k(O);
            ($[B].before <= V[B].before && $[B].after <= V[B].after || $[B].before + $[B].after < (V[B].before + V[B].after) / 2) && (_ = O, ve = j[B] = !0);
          }
        }), ve) continue;
      }
      V.x.before && (A += V.x.before, h.x += V.x.before), V.x.after && (A -= V.x.after, h.x -= V.x.after), V.y.before && (T += V.y.before, h.y += V.y.before), V.y.after && (T -= V.y.after, h.y -= V.y.after);
      {
        const M = Ir(h, S);
        N.x = S.width - M.x.before - M.x.after, N.y = S.height - M.y.before - M.y.after, A += M.x.before, h.x += M.x.before, T += M.y.before, h.y += M.y.before;
      }
      break;
    }
    const w = Tr(_.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${_.anchor.side} ${_.anchor.align}`,
      transformOrigin: `${_.origin.side} ${_.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ne(za(T)),
      left: e.isRtl.value ? void 0 : ne(za(A)),
      right: e.isRtl.value ? ne(za(-A)) : void 0,
      minWidth: ne(w === "y" ? Math.min(l.value, g.width) : l.value),
      maxWidth: ne(al(Ue(N.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: ne(al(Ue(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: h,
      flipped: j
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
}, zd = U({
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
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Hi(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = Jn[e.scrollStrategy]) == null || a.call(Jn, t, e, n);
    }));
  }), Ze(() => {
    n == null || n.stop();
  });
}
function qd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  ls(e.targetEl.value ?? e.contentEl.value, t);
}
function Xd(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, a = [.../* @__PURE__ */ new Set([...da(e.targetEl.value, t.contained ? n : void 0), ...da(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Ki(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ne(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ne(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ne(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ze(() => {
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
      ls(e.targetEl.value ?? e.contentEl.value, (o) => {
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
function ls(e, t) {
  const n = [document, ...da(e)];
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
const yi = Symbol.for("vuetify:v-menu"), Kd = U({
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
const Qd = U({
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
  const c = x(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = x(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Zd(e, (T) => {
    T === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== T && (u = !0), n.value = T);
  }), m = q(), g = {
    onClick: (T) => {
      T.stopPropagation(), l.value = T.currentTarget || T.target, n.value || (m.value = [T.clientX, T.clientY]), n.value = !n.value;
    },
    onMouseenter: (T) => {
      var N;
      (N = T.sourceCapabilities) != null && N.firesTouchEvents || (o = !0, l.value = T.currentTarget || T.target, f());
    },
    onMouseleave: (T) => {
      o = !1, v();
    },
    onFocus: (T) => {
      oa(T.target, ":focus-visible") !== !1 && (s = !0, T.stopPropagation(), l.value = T.currentTarget || T.target, f());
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
      const N = Be(yi, null);
      T.onClick = () => {
        n.value = !1, N == null || N.closeParents();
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
    var N;
    T && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((N = i.value) != null && N.contains(document.activeElement)) && (n.value = !1);
  }), le(n, (T) => {
    T || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = sa();
  vt(() => {
    p.value && $e(() => {
      l.value = p.el;
    });
  });
  const S = sa(), _ = x(() => e.target === "cursor" && m.value ? m.value : S.value ? S.el : os(e.target, r) || l.value), k = x(() => Array.isArray(_.value) ? void 0 : _.value);
  let A;
  return le(() => !!e.activator, (T) => {
    T && Ne ? (A = Hi(), A.run(() => {
      ef(e, r, {
        activatorEl: l,
        activatorEvents: y
      });
    })) : A && A.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ze(() => {
    A == null || A.stop();
  }), {
    activatorEl: l,
    activatorRef: p,
    target: _,
    targetEl: k,
    targetRef: S,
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
    s && Iu(s, J(i.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Bu(s, J(i.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = os(s, t);
    return a.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, a.value;
  }
}
function os(e, t) {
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
  if (!Ne) return re(!1);
  const {
    ssr: e
  } = sr();
  if (e) {
    const t = re(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return re(!0);
}
const nf = U({
  eager: Boolean
}, "lazy");
function af(e, t) {
  const n = re(!1), a = R(() => n.value || e.eager || t.value);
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
const rl = Symbol.for("vuetify:stack"), Cn = tn([]);
function rf(e, t, n) {
  const a = De("useStack"), i = !n, r = Be(rl, void 0), l = tn({
    activeChildren: /* @__PURE__ */ new Set()
  });
  tt(rl, l);
  const o = re(Number(Nt(t)));
  nn(e, () => {
    var d;
    const c = (d = Cn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Nt(t)), i && Cn.push([a.uid, o.value]), r == null || r.activeChildren.add(a.uid), Ze(() => {
      if (i) {
        const f = Le(Cn).findIndex((v) => v[0] === a.uid);
        Cn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(a.uid);
    });
  });
  const s = re(!0);
  i && vt(() => {
    var d;
    const c = ((d = Cn.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = R(() => !l.activeChildren.size);
  return {
    globalTop: $i(s),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: o.value
    }))
  };
}
function lf(e) {
  return {
    teleportTarget: x(() => {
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
function ss(e, t, n) {
  if (!e || us(e, n) === !1) return !1;
  const a = uo(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((r) => r == null ? void 0 : r.contains(e.target));
}
function us(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || of)(e);
}
function sf(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && ss(e, t, n) && setTimeout(() => {
    us(e, n) && a && a(e);
  }, 0);
}
function ll(e, t) {
  const n = uo(e);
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
      e._clickOutside.lastMousedownWasOutside = ss(i, e, t);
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
  return E(Lt, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && C("div", J({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const vr = U({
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
  ...de(),
  ..._t(),
  ...nf(),
  ...Fd(),
  ...zd(),
  ...Me(),
  ...Mn()
}, "VOverlay"), ma = ee()({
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
    } = af(e, c), y = et(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = rf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: S,
      activatorRef: _,
      target: k,
      targetEl: A,
      targetRef: T,
      activatorEvents: N,
      contentEvents: j,
      scrimEvents: F
    } = Jd(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: w
    } = lf(() => {
      var he, Ve, _e;
      const z = e.attach || e.contained;
      if (z) return z;
      const ue = ((he = S == null ? void 0 : S.value) == null ? void 0 : he.getRootNode()) || ((_e = (Ve = r.proxy) == null ? void 0 : Ve.$el) == null ? void 0 : _e.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: P
    } = xt(e), I = tf(), {
      scopeId: V
    } = fr();
    le(() => e.disabled, (z) => {
      z && (c.value = !1);
    });
    const {
      contentStyles: M,
      updateLocation: Z
    } = $d(e, {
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
      updateLocation: Z
    });
    function oe(z) {
      i("click:outside", z), e.persistent ? K() : c.value = !1;
    }
    function ve(z) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || z.target === o.value || z instanceof MouseEvent && z.shadowTarget === o.value);
    }
    Ne && le(c, (z) => {
      z ? window.addEventListener("keydown", B) : window.removeEventListener("keydown", B);
    }, {
      immediate: !0
    }), nt(() => {
      Ne && window.removeEventListener("keydown", B);
    });
    function B(z) {
      var ue, he, Ve;
      z.key === "Escape" && h.value && ((ue = s.value) != null && ue.contains(document.activeElement) || i("keydown", z), e.persistent ? K() : (c.value = !1, (he = s.value) != null && he.contains(document.activeElement) && ((Ve = S.value) == null || Ve.focus())));
    }
    function O(z) {
      z.key === "Escape" && !h.value || i("keydown", z);
    }
    const L = Bc();
    nn(() => e.closeOnBack, () => {
      Vc(L, (z) => {
        h.value && c.value ? (z(!1), e.persistent ? K() : c.value = !1) : z();
      });
    });
    const $ = q();
    le(() => c.value && (e.absolute || e.contained) && w.value == null, (z) => {
      if (z) {
        const ue = co(l.value);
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
      var z;
      return C(we, null, [(z = n.activator) == null ? void 0 : z.call(n, {
        isActive: c.value,
        targetRef: T,
        props: J({
          ref: _
        }, N.value, e.activatorProps)
      }), I.value && m.value && E($l, {
        disabled: !w.value,
        to: w.value
      }, {
        default: () => [C("div", J({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: ne($.value)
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
          onAfterEnter: X,
          onAfterLeave: W
        }, {
          default: () => {
            var ue;
            return [je(C("div", J({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [P.value, M.value]
            }, j.value, e.contentProps), [(ue = n.default) == null ? void 0 : ue.call(n, {
              isActive: c
            })]), [[rn, c.value], [ol, {
              handler: oe,
              closeConditional: ve,
              include: () => [S.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: S,
      scrimEl: o,
      target: k,
      animateClick: K,
      contentEl: s,
      globalTop: h,
      localTop: b,
      updateLocation: Z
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
const cf = U({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...zt(vr({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: mo
    }
  }), ["absolute"])
}, "VMenu"), Gn = ee()({
  name: "VMenu",
  props: cf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = fr(), {
      isRtl: r
    } = lt(), l = Rt(), o = R(() => e.id || `v-menu-${l}`), s = q(), u = Be(yi, null), c = re(/* @__PURE__ */ new Set());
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
    }), nt(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), vu(() => a.value = !1);
    async function d(y) {
      var p, S, _;
      const h = y.relatedTarget, b = y.target;
      await $e(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((S = s.value) != null && S.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((_ = la(s.value.contentEl)[0]) == null || _.focus());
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
      var h, b, p, S, _;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), Jl(la((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (A) => A.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (r.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (_ = (S = s.value) == null ? void 0 : S.activatorEl) == null || _.focus());
    }
    function m(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), En(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), En(h, "prev")) : e.submenu && (y.key === (r.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (r.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), En(h, "first"))) : (e.submenu ? y.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => m(y))));
    }
    const g = x(() => J({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ae(() => {
      const y = ma.filterProps(e);
      return E(ma, J({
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
          return E(Fe, {
            root: "VMenu"
          }, {
            default: () => {
              var S;
              return [(S = n.default) == null ? void 0 : S.call(n, ...b)];
            }
          });
        }
      });
    }), Ia({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), df = U({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...de(),
  ...Mn({
    transition: {
      component: go
    }
  })
}, "VCounter"), ff = ee()({
  name: "VCounter",
  functional: !0,
  props: df(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = R(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ae(() => E(Vt, {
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
}), vf = U({
  floating: Boolean,
  ...de()
}, "VFieldLabel"), Kn = ee()({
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
}), hf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], cs = U({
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
    validator: (e) => hf.includes(e)
  },
  "onClick:clear": Ye(),
  "onClick:appendInner": Ye(),
  "onClick:prependInner": Ye(),
  ...de(),
  ...er(),
  ...ot(),
  ...Me()
}, "VField"), sl = ee()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...rr(),
    ...cs()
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
    } = $o(e), {
      roundedClasses: f
    } = st(e), {
      rtlClasses: v
    } = lt(), m = R(() => e.dirty || e.active), g = R(() => !!(e.label || i.label)), y = R(() => !e.singleLine && g.value), h = Rt(), b = x(() => e.id || `input-${h}`), p = R(() => `${b.value}-messages`), S = q(), _ = q(), k = q(), A = x(() => ["plain", "underlined"].includes(e.variant)), T = x(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), N = x(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? T.value : e.iconColor;
    }), {
      backgroundColorClasses: j,
      backgroundColorStyles: F
    } = et(() => e.bgColor), {
      textColorClasses: w,
      textColorStyles: P
    } = pt(T);
    le(m, (M) => {
      if (y.value) {
        const Z = S.value.$el, oe = _.value.$el;
        requestAnimationFrame(() => {
          const ve = qi(Z), B = oe.getBoundingClientRect(), O = B.x - ve.x, L = B.y - ve.y - (ve.height / 2 - B.height / 2), $ = B.width / 0.75, K = Math.abs($ - ve.width) > 1 ? {
            maxWidth: ne($)
          } : void 0, X = getComputedStyle(Z), W = getComputedStyle(oe), z = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), he = W.getPropertyValue("color");
          Z.style.visibility = "visible", oe.style.visibility = "hidden", fn(Z, {
            transform: `translate(${O}px, ${L}px) scale(${ue})`,
            color: he,
            ...K
          }, {
            duration: z,
            easing: ca,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            Z.style.removeProperty("visibility"), oe.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const I = x(() => ({
      isActive: m,
      isFocused: s,
      controlRef: k,
      blur: c,
      focus: u
    }));
    function V(M) {
      M.target !== document.activeElement && M.preventDefault();
    }
    return ae(() => {
      var O, L, $;
      const M = e.variant === "outlined", Z = !!(i["prepend-inner"] || e.prependInnerIcon), oe = !!(e.clearable || i.clear) && !e.disabled, ve = !!(i["append-inner"] || e.appendInnerIcon || oe), B = () => i.label ? i.label({
        ...I.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return C("div", J({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": ve,
          "v-field--center-affix": e.centerAffix ?? !A.value,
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
          "v-field--no-label": !B(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, j.value, o.value, l.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: V
      }, n), [C("div", {
        class: "v-field__overlay"
      }, null), E(Ao, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: i.loader
      }), Z && C("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && E(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: N.value
      }, null), (O = i["prepend-inner"]) == null ? void 0 : O.call(i, I.value)]), C("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(Kn, {
        key: "floating-label",
        ref: _,
        class: G([w.value]),
        floating: !0,
        for: b.value,
        style: te(P.value)
      }, {
        default: () => [B()]
      }), g.value && E(Kn, {
        key: "label",
        ref: S,
        for: b.value
      }, {
        default: () => [B()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...I.value,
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
      }, null)]), oe && E(yo, {
        key: "clear"
      }, {
        default: () => [je(C("div", {
          class: "v-field__clearable",
          onMousedown: (K) => {
            K.preventDefault(), K.stopPropagation();
          }
        }, [E(Fe, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [i.clear ? i.clear({
            ...I.value,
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
      }), ve && C("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [($ = i["append-inner"]) == null ? void 0 : $.call(i, I.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), C("div", {
        class: G(["v-field__outline", w.value]),
        style: te(P.value)
      }, [M && C(we, null, [C("div", {
        class: "v-field__outline__start"
      }, null), y.value && C("div", {
        class: "v-field__outline__notch"
      }, [E(Kn, {
        ref: _,
        floating: !0,
        for: b.value
      }, {
        default: () => [B()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), A.value && y.value && E(Kn, {
        ref: _,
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
}), mf = ["color", "file", "time", "date", "datetime-local", "week", "month"], ds = U({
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
  ...cs()
}, "VTextField"), On = ee()({
  name: "VTextField",
  directives: {
    vIntersect: fa
  },
  inheritAttrs: !1,
  props: ds(),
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
    } = lr(e), u = x(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = x(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = x(() => ["plain", "underlined"].includes(e.variant));
    function f(k, A) {
      var T, N;
      !e.autofocus || !k || (N = (T = A[0].target) == null ? void 0 : T.focus) == null || N.call(T);
    }
    const v = q(), m = q(), g = q(), y = x(() => mf.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), $e(() => {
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
    function S(k, A) {
      k.stopPropagation(), h(), $e(() => {
        r.value = null, A(), Ql(e["onClick:clear"], k);
      });
    }
    function _(k) {
      var T;
      const A = k.target;
      if (r.value = A.value, (T = e.modelModifiers) != null && T.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [A.selectionStart, A.selectionEnd];
        $e(() => {
          A.selectionStart = N[0], A.selectionEnd = N[1];
        });
      }
    }
    return ae(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), A = !!(k || i.details), [T, N] = Yl(n), {
        modelValue: j,
        ...F
      } = Tn.filterProps(e), w = sl.filterProps(e);
      return E(Tn, J({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (P) => r.value = P,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, T, F, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...i,
        default: (P) => {
          let {
            id: I,
            isDisabled: V,
            isDirty: M,
            isReadonly: Z,
            isValid: oe,
            reset: ve
          } = P;
          return E(sl, J({
            ref: m,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (B) => S(B, ve),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, w, {
            id: I.value,
            active: y.value || M.value,
            dirty: M.value || e.dirty,
            disabled: V.value,
            focused: l.value,
            error: oe.value === !1
          }), {
            ...i,
            default: (B) => {
              let {
                props: {
                  class: O,
                  ...L
                }
              } = B;
              const $ = je(C("input", J({
                ref: g,
                value: r.value,
                onInput: _,
                autofocus: e.autofocus,
                readonly: Z.value,
                disabled: V.value,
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
              return C(we, null, [e.prefix && C("span", {
                class: "v-text-field__prefix"
              }, [C("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? C("div", {
                class: G(O),
                "data-no-activator": ""
              }, [i.default(), $]) : hu($, {
                class: O
              }), e.suffix && C("span", {
                class: "v-text-field__suffix"
              }, [C("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: A ? (P) => {
          var I;
          return C(we, null, [(I = i.details) == null ? void 0 : I.call(i, P), k && C(we, null, [C("span", null, null), E(ff, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Ia({}, v, m, g);
  }
}), gf = U({
  renderless: Boolean,
  ...de()
}, "VVirtualScrollItem"), yf = ee()({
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
      return e.renderless ? C(we, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: r
      })]) : C("div", J({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), bf = -1, pf = 1, Xa = 100, wf = U({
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
  const n = sr(), a = re(0);
  vt(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = re(0), r = re(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), l = re(0), o = re(0), s = q(), u = q();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = mn();
  vt(() => {
    d.value = s.value;
  });
  const v = x(() => {
    var B;
    return s.value === document.documentElement ? n.height.value : ((B = f.value) == null ? void 0 : B.height) || parseInt(e.height) || 0;
  }), m = x(() => !!(s.value && u.value && v.value && a.value));
  let g = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = re(0);
  let b = -1;
  function p(B) {
    return g[B] || a.value;
  }
  const S = Su(() => {
    const B = performance.now();
    y[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - B);
  }, h), _ = le(m, (B) => {
    B && (_(), c = u.value.offsetTop, S.immediate(), M(), ~b && $e(() => {
      Ne && window.requestAnimationFrame(() => {
        oe(b), b = -1;
      });
    }));
  });
  Ze(() => {
    S.clear();
  });
  function k(B, O) {
    const L = g[B], $ = a.value;
    a.value = $ ? Math.min(a.value, O) : O, (L !== O || $ !== a.value) && (g[B] = O, S());
  }
  function A(B) {
    return B = Ue(B, 0, t.value.length - 1), y[B] || 0;
  }
  function T(B) {
    return kf(y, B);
  }
  let N = 0, j = 0, F = 0;
  le(v, (B, O) => {
    O && (M(), B < O && requestAnimationFrame(() => {
      j = 0, M();
    }));
  });
  let w = -1;
  function P() {
    if (!s.value || !u.value) return;
    const B = s.value.scrollTop, O = performance.now();
    O - F > 500 ? (j = Math.sign(B - N), c = u.value.offsetTop) : j = B - N, N = B, F = O, window.clearTimeout(w), w = window.setTimeout(I, 500), M();
  }
  function I() {
    !s.value || !u.value || (j = 0, F = 0, window.clearTimeout(w), M());
  }
  let V = -1;
  function M() {
    cancelAnimationFrame(V), V = requestAnimationFrame(Z);
  }
  function Z() {
    if (!s.value || !v.value) return;
    const B = N - c, O = Math.sign(j), L = Math.max(0, B - Xa), $ = Ue(T(L), 0, t.value.length), K = B + v.value + Xa, X = Ue(T(K) + 1, $ + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== bf || $ < i.value) && (O !== pf || X > r.value)
    ) {
      const W = A(i.value) - A($), z = A(X) - A(r.value);
      Math.max(W, z) > Xa ? (i.value = $, r.value = X) : ($ <= 0 && (i.value = $), X >= t.value.length && (r.value = X));
    }
    l.value = A(i.value), o.value = A(t.value.length) - A(r.value);
  }
  function oe(B) {
    const O = A(B);
    !s.value || B && !O ? b = B : s.value.scrollTop = O;
  }
  const ve = x(() => t.value.slice(i.value, r.value).map((B, O) => {
    const L = O + i.value;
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
    }), S.immediate(), M();
  }, {
    deep: 1
  }), {
    calculateVisibleItems: M,
    containerRef: s,
    markerRef: u,
    computedItems: ve,
    paddingTop: l,
    paddingBottom: o,
    scrollToIndex: oe,
    handleScroll: P,
    handleScrollend: I,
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
const Cf = U({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...wf(),
  ...de(),
  ..._t()
}, "VVirtualScroll"), _f = ee()({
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
    } = Sf(e, R(() => e.items));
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
        l.value = co(a.vnode.el, !0), g(!0);
      }), Ze(g);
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
      return e.renderless ? C(we, null, [C("div", {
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
  const n = re(!1);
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
const Ef = U({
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
  ...ts({
    itemChildren: !1
  })
}, "Select"), Pf = U({
  ...Ef(),
  ...zt(ds({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Mn({
    transition: {
      component: mo
    }
  })
}, "VSelect"), Af = ee()({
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
    } = Dn(), i = q(), r = q(), l = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Ld(e), c = Ae(e, "modelValue", [], (B) => s(B === null ? [null] : Je(B)), (B) => {
      const O = u(B);
      return e.multiple ? O : O[0] ?? null;
    }), d = x(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Ho(e), v = x(() => c.value.map((B) => B.value)), m = re(!1);
    let g = "", y = -1, h;
    const b = x(() => e.hideSelected ? o.value.filter((B) => !c.value.some((O) => (e.valueComparator || dt)(O, B))) : o.value), p = x(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), S = Ae(e, "menu"), _ = x({
      get: () => S.value,
      set: (B) => {
        var O;
        S.value && !B && ((O = r.value) != null && O.ΨopenChildren.size) || B && p.value || (S.value = B);
      }
    }), k = R(() => _.value ? e.closeText : e.openText), A = x(() => {
      var B;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((B = e.menuProps) == null ? void 0 : B.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), T = q(), N = xf(T, i);
    function j(B) {
      e.openOnClear && (_.value = !0);
    }
    function F() {
      p.value || (_.value = !_.value);
    }
    function w(B) {
      Er(B) && P(B);
    }
    function P(B) {
      var he, Ve, _e;
      if (!B.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) && B.preventDefault(), ["Enter", "ArrowDown", " "].includes(B.key) && (_.value = !0), ["Escape", "Tab"].includes(B.key) && (_.value = !1), B.key === "Home" ? (he = T.value) == null || he.focus("first") : B.key === "End" && ((Ve = T.value) == null || Ve.focus("last"));
      const O = 1e3;
      if (!Er(B)) return;
      const L = performance.now();
      L - h > O && (g = "", y = -1), g += B.key.toLowerCase(), h = L;
      const $ = b.value;
      function K() {
        let me = X();
        return me || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), me = X(), me) || (y = -1, me = X(), me) ? me : (g = B.key.toLowerCase(), X());
      }
      function X() {
        for (let me = y + 1; me < $.length; me++) {
          const Kt = $[me];
          if (Kt.title.toLowerCase().startsWith(g))
            return [Kt, me];
        }
      }
      const W = K();
      if (!W) return;
      const [z, ue] = W;
      y = ue, (_e = T.value) == null || _e.focus(ue), e.multiple || (c.value = [z]);
    }
    function I(B) {
      let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!B.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((K) => (e.valueComparator || dt)(K.value, B.value)), $ = O ?? !~L;
          if (~L) {
            const K = $ ? [...c.value, B] : [...c.value];
            K.splice(L, 1), c.value = K;
          } else $ && (c.value = [...c.value, B]);
        } else {
          const L = O !== !1;
          c.value = L ? [B] : [], $e(() => {
            _.value = !1;
          });
        }
    }
    function V(B) {
      var O;
      (O = T.value) != null && O.$el.contains(B.relatedTarget) || (_.value = !1);
    }
    function M() {
      var B;
      e.eager && ((B = l.value) == null || B.calculateVisibleItems());
    }
    function Z() {
      var B;
      m.value && ((B = i.value) == null || B.focus());
    }
    function oe(B) {
      m.value = !0;
    }
    function ve(B) {
      if (B == null) c.value = [];
      else if (oa(i.value, ":autofill") || oa(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === B);
        O && I(O);
      } else i.value && (i.value.value = "");
    }
    return le(_, () => {
      if (!e.hideSelected && _.value && c.value.length) {
        const B = b.value.findIndex((O) => c.value.some((L) => (e.valueComparator || dt)(L.value, O.value)));
        Ne && window.requestAnimationFrame(() => {
          var O;
          B >= 0 && ((O = l.value) == null || O.scrollToIndex(B));
        });
      }
    }), le(() => e.items, (B, O) => {
      _.value || m.value && !O.length && B.length && (_.value = !0);
    }), ae(() => {
      const B = !!(e.chips || n.chip), O = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, $ = On.filterProps(e), K = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(On, J({
        ref: i
      }, $, {
        modelValue: c.value.map((X) => X.props.value).join(", "),
        "onUpdate:modelValue": ve,
        focused: m.value,
        "onUpdate:focused": (X) => m.value = X,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": _.value,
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
        onBlur: V,
        onKeydown: P,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...n,
        default: () => C(we, null, [E(Gn, J({
          ref: r,
          modelValue: _.value,
          "onUpdate:modelValue": (X) => _.value = X,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: M,
          onAfterLeave: Z
        }, A.value), {
          default: () => [O && E(is, J({
            ref: T,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (X) => X.preventDefault(),
            onKeydown: w,
            onFocusin: oe,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, N, e.listProps), {
            default: () => {
              var X, W, z;
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !b.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? E(Vn, {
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
                    item: he,
                    index: Ve,
                    itemRef: _e
                  } = ue;
                  const me = Pu(he.props), Kt = J(he.props, {
                    ref: _e,
                    key: he.value,
                    onClick: () => I(he, null)
                  });
                  return ((zn = n.item) == null ? void 0 : zn.call(n, {
                    item: he,
                    index: Ve,
                    props: Kt
                  })) ?? E(Vn, J(Kt, {
                    role: "option"
                  }), {
                    prepend: (kn) => {
                      let {
                        isSelected: Wn
                      } = kn;
                      return C(we, null, [e.multiple && !e.hideSelected ? E(zc, {
                        key: he.value,
                        modelValue: Wn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, me.prependAvatar && E(rn, {
                        image: me.prependAvatar
                      }, null), me.prependIcon && E(Ce, {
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
            _e.stopPropagation(), _e.preventDefault(), I(X, !1);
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
          }, he = B ? !!n.chip : !!n.selection, Ve = he ? eo(B ? n.chip({
            item: X,
            index: W,
            props: ue
          }) : n.selection({
            item: X,
            index: W
          })) : void 0;
          if (!(he && !Ve))
            return C("div", {
              key: X.value,
              class: "v-select__selection"
            }, [B ? n.chip ? E(Fe, {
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
            }) : E(fd, J({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: X.title,
              disabled: X.props.disabled
            }, ue), null) : Ve ?? C("span", {
              class: "v-select__selection-text"
            }, [X.title, e.multiple && W < c.value.length - 1 && C("span", {
              class: "v-select__selection-comma"
            }, [Xe(",")])])]);
        })]),
        "append-inner": function() {
          var ue, he;
          for (var X = arguments.length, W = new Array(X), z = 0; z < X; z++)
            W[z] = arguments[z];
          return C(we, null, [(ue = n["append-inner"]) == null ? void 0 : ue.call(n, ...W), e.menuIcon ? E(Ce, {
            class: "v-select__menu-icon",
            color: (he = i.value) == null ? void 0 : he.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Ia({
      isFocused: m,
      menu: _,
      select: I
    }, i);
  }
}), Tf = ee()({
  name: "VCardActions",
  props: de(),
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
}), If = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardSubtitle"), Bf = ee()({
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
}), Vf = _a("v-card-title"), Of = U({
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
}, "VCardItem"), Lf = ee()({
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
      }, [n.prepend ? E(Fe, {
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
      }, n.prepend) : C(we, null, [e.prependAvatar && E(an, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && E(Ce, {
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
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ce(e.title)];
        }
      }), s && E(Bf, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ce(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && C("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? E(Fe, {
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
      }, n.append) : C(we, null, [e.appendIcon && E(Ce, {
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
}), Nf = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardText"), fs = ee()({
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
}), Rf = U({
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
  ...er(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...Ta(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VCard"), Df = ee()({
  name: "VCard",
  directives: {
    vRipple: it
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
    } = qt(e), {
      colorClasses: l,
      colorStyles: o,
      variantClasses: s
    } = $n(e), {
      densityClasses: u
    } = Ft(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Mt(e), {
      loaderClasses: f
    } = tr(e), {
      locationStyles: v
    } = Pa(e), {
      positionClasses: m
    } = ar(e), {
      roundedClasses: g
    } = st(e), y = Aa(e, n);
    return ae(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, S = !!(a.title || e.title != null), _ = !!(a.subtitle || e.subtitle != null), k = S || _, A = !!(a.append || e.appendAvatar || e.appendIcon), T = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), j = k || T || A, F = !!(a.text || e.text != null);
      return je(E(p, J({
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
          return [N && C("div", {
            key: "image",
            class: "v-card__image"
          }, [a.image ? E(Fe, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, a.image) : E(wo, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), E(Ao, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), j && E(Lf, {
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
          }), F && E(fs, {
            key: "text"
          }, {
            default: () => {
              var P;
              return [((P = a.text) == null ? void 0 : P.call(a)) ?? e.text];
            }
          }), (w = a.default) == null ? void 0 : w.call(a), a.actions && E(Tf, null, {
            default: a.actions
          }), Fn(b, "v-card")];
        }
      }), [[it, b && e.ripple]]);
    }), {};
  }
}), Mf = U({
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
    const a = re(!1), i = q(), r = re(parseFloat(e.width)), l = re(parseFloat(e.height)), o = q({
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
        top: S,
        width: _,
        height: k
      } = b;
      s.value = {
        x: Ue(y - p, 0, _),
        y: Ue(h - S, 0, k)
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
function $f(e, t) {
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
    const a = so(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Qt(t, ["r", "g", "b"]) ? n = bt(e) : Qt(t, ["h", "s", "l"]) ? n = ui(e) : Qt(t, ["h", "s", "v"]) && (n = e), $f(n, !Qt(t, ["a"]) && e.a === 1);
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
  from: Rn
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
}, vs = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: so,
  from: Wu
}, jf = {
  ...vs,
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
  hexa: vs
}, zf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return C("div", {
    class: "v-color-picker-edit__input"
  }, [C("input", Hl(Ul(n)), null), C("span", null, [t])]);
}, Wf = U({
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
const Kf = U({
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
}, "Slider"), Zf = (e) => {
  const t = x(() => parseFloat(e.min)), n = x(() => parseFloat(e.max)), a = x(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = x(() => Math.max(Cr(a.value), Cr(t.value)));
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
  } = lt(), s = R(() => t.reverse), u = x(() => t.direction === "vertical"), c = x(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, y = x(() => parseInt(t.thumbSize, 10)), h = x(() => parseInt(t.tickSize, 10)), b = x(() => parseInt(t.trackSize, 10)), p = x(() => (f.value - d.value) / v.value), S = R(() => t.disabled), _ = x(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = x(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), A = x(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), T = re(!1), N = re(0), j = q(), F = q();
  function w(W) {
    var Wn;
    const z = (Wn = j.value) == null ? void 0 : Wn.$el;
    if (!z) return;
    const ue = t.direction === "vertical", he = ue ? "top" : "left", Ve = ue ? "height" : "width", _e = ue ? "clientY" : "clientX", {
      [he]: me,
      [Ve]: Kt
    } = z.getBoundingClientRect(), zn = Yf(W, _e);
    let kn = Ue((zn - me - N.value) / Kt) || 0;
    return (ue ? c.value : c.value !== o.value) && (kn = 1 - kn), g(d.value + kn * (f.value - d.value));
  }
  const P = (W) => {
    const z = w(W);
    z != null && r({
      value: z
    }), T.value = !1, N.value = 0;
  }, I = (W) => {
    const z = w(W);
    F.value = l(W), F.value && (T.value = !0, F.value.contains(W.target) ? N.value = Xf(W, F.value, t.direction) : (N.value = 0, z != null && i({
      value: z
    })), z != null && a({
      value: z
    }), $e(() => {
      var ue;
      return (ue = F.value) == null ? void 0 : ue.focus();
    }));
  }, V = {
    passive: !0,
    capture: !0
  };
  function M(W) {
    const z = w(W);
    z != null && i({
      value: z
    });
  }
  function Z(W) {
    W.stopPropagation(), W.preventDefault(), P(W), window.removeEventListener("mousemove", M, V), window.removeEventListener("mouseup", Z);
  }
  function oe(W) {
    var z;
    P(W), window.removeEventListener("touchmove", M, V), (z = W.target) == null || z.removeEventListener("touchend", oe);
  }
  function ve(W) {
    var z;
    I(W), window.addEventListener("touchmove", M, V), (z = W.target) == null || z.addEventListener("touchend", oe, {
      passive: !1
    });
  }
  function B(W) {
    W.button === 0 && (W.preventDefault(), I(W), window.addEventListener("mousemove", M, V), window.addEventListener("mouseup", Z, {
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
  })) : p.value !== 1 / 0 ? zi(p.value + 1).map((W) => {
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
    disabled: S,
    direction: R(() => t.direction),
    elevation: R(() => t.elevation),
    hasLabels: K,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: T,
    numTicks: p,
    onSliderMousedown: B,
    onSliderTouchstart: ve,
    parsedTicks: $,
    parseMouseMove: w,
    position: O,
    readonly: R(() => t.readonly),
    rounded: R(() => t.rounded),
    roundValue: g,
    showTicks: L,
    startOffset: N,
    step: v,
    thumbSize: y,
    thumbColor: _,
    thumbLabel: R(() => t.thumbLabel),
    ticks: R(() => t.ticks),
    tickSize: h,
    trackColor: k,
    trackContainerRef: j,
    trackFillColor: A,
    trackSize: b,
    vertical: u
  };
  return tt(hr, X), X;
}, Jf = U({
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
}, "VSliderThumb"), ev = ee()({
  name: "VSliderThumb",
  directives: {
    vRipple: it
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
    const i = Be(hr), {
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
      indexFromEnd: _
    } = i, k = x(() => d.value ? void 0 : b.value), {
      elevationClasses: A
    } = Mt(k), {
      textColorClasses: T,
      textColorStyles: N
    } = pt(u), {
      pageup: j,
      pagedown: F,
      end: w,
      home: P,
      left: I,
      right: V,
      down: M,
      up: Z
    } = pu, oe = [j, F, w, P, I, V, M, Z], ve = x(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function B(L, $) {
      if (!oe.includes(L.key)) return;
      L.preventDefault();
      const K = c.value || 0.1, X = (s.value - o.value) / K;
      if ([I, V, M, Z].includes(L.key)) {
        const z = (y.value ? [r.value ? I : V, g.value ? M : Z] : _.value !== r.value ? [I, Z] : [V, Z]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        z === -1 && $ === s.value && !ue && !Number.isInteger(X) ? $ = $ - X % 1 * K : $ = $ + z * K * ve.value[ue];
      } else if (L.key === P)
        $ = o.value;
      else if (L.key === w)
        $ = s.value;
      else {
        const W = L.key === F ? 1 : -1;
        $ = $ - W * K * (X > 100 ? X / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, $));
    }
    function O(L) {
      const $ = B(L, e.modelValue);
      $ != null && a("update:modelValue", $);
    }
    return ae(() => {
      const L = ne(_.value ? 100 - e.position : e.position, "%");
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
        onKeydown: h.value ? void 0 : O
      }, [C("div", {
        class: G(["v-slider-thumb__surface", T.value, A.value]),
        style: {
          ...N.value
        }
      }, null), je(C("div", {
        class: G(["v-slider-thumb__ripple", T.value]),
        style: te(N.value)
      }, null), [[it, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(lc, {
        origin: "bottom center"
      }, {
        default: () => {
          var $;
          return [je(C("div", {
            class: "v-slider-thumb__label-container"
          }, [C("div", {
            class: G(["v-slider-thumb__label", T.value])
          }, [C("div", null, [(($ = n["thumb-label"]) == null ? void 0 : $.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? S.value : 1)])])]), [[ln, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), tv = U({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...de()
}, "VSliderTrack"), nv = ee()({
  name: "VSliderTrack",
  props: tv(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Be(hr);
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
    } = et(u), _ = x(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), k = x(() => f.value ? "height" : "width"), A = x(() => ({
      [_.value]: "0%",
      [k.value]: "100%"
    })), T = x(() => e.stop - e.start), N = x(() => ({
      [_.value]: ne(e.start, "%"),
      [k.value]: ne(T.value, "%")
    })), j = x(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((w, P) => {
      var V;
      const I = w.value !== v.value && w.value !== m.value ? ne(w.position, "%") : void 0;
      return C("div", {
        key: w.value,
        class: G(["v-slider-track__tick", {
          "v-slider-track__tick--filled": w.position >= e.start && w.position <= e.stop,
          "v-slider-track__tick--first": w.value === v.value,
          "v-slider-track__tick--last": w.value === m.value
        }]),
        style: {
          [_.value]: I
        }
      }, [(w.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((V = n["tick-label"]) == null ? void 0 : V.call(n, {
        tick: w,
        index: P
      })) ?? w.label])]);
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
        ...S.value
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
    }, [j.value])])), {};
  }
}), av = U({
  ...rr(),
  ...Kf(),
  ...or(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), ul = ee()({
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
    } = lt(), l = Zf(e), o = Ae(e, "modelValue", void 0, (k) => l.roundValue(k ?? l.min.value)), {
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
        const T = d(A);
        o.value = T, a("end", T);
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
      blur: S
    } = lr(e), _ = x(() => g(o.value));
    return ae(() => {
      const k = Tn.filterProps(e), A = !!(e.label || n.label || n.prepend);
      return E(Tn, J({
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
        prepend: A ? (T) => {
          var N, j;
          return C(we, null, [((N = n.label) == null ? void 0 : N.call(n, T)) ?? (e.label ? E(ir, {
            id: T.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (j = n.prepend) == null ? void 0 : j.call(n, T)]);
        } : void 0,
        default: (T) => {
          let {
            id: N,
            messagesId: j
          } = T;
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
            stop: _.value
          }, {
            "tick-label": n["tick-label"]
          }), E(ev, {
            ref: i,
            "aria-describedby": j.value,
            focused: b.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (F) => o.value = F,
            position: _.value,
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
}), iv = U({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...de()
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
        }), o = Rn(Bt(l.sRGBHex));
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
          background: lo(e.color ?? vn)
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
}, Pv = U({
  swatches: {
    type: Array,
    default: () => Av(Ev)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...de()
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
      const r = Bt(i), l = Rn(r), o = ro(r);
      return C("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [C("div", {
        style: {
          background: o
        }
      }, [e.color && dt(e.color, l) ? E(Ce, {
        size: "x-small",
        icon: "$success",
        color: Xu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Iv = _a("v-picker-title"), hs = U({
  color: String,
  ...Wt(),
  ...de(),
  ..._t(),
  ...Dt(),
  ...Ea(),
  ...nr(),
  ...ot(),
  ...He(),
  ...Me()
}, "VSheet"), wi = ee()({
  name: "VSheet",
  props: hs(),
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
}), ms = U({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...hs()
}, "VPicker"), cl = ee()({
  name: "VPicker",
  props: ms(),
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(Fe, {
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
  const n = tn(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return le(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Ba() {
  const e = Be(Bv);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Dn();
  return Ov(e, t);
}
const Lv = U({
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
  ...ms({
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
    const a = Ae(e, "mode"), i = q(null), r = Ae(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = Rn(Bt(c));
      } catch (f) {
        return Gt(f), null;
      }
      return d;
    }, (c) => c ? Hf(c, e.modelValue) : null), l = x(() => r.value ? {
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
      return E(cl, J(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": lo({
            ...l.value ?? vn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => C(we, null, [!e.hideCanvas && E(Ff, {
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
}), Rv = _a("v-spacer", "div", "VSpacer"), Dv = U({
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
  const t = Ba(), n = Ae(e, "modelValue", [], (v) => Je(v).map((m) => t.date(m))), a = x(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Ae(e, "year", void 0, (v) => {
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
      const h = t.toISO(g), b = !t.isSameMonth(g, r.value), p = t.isSameDay(g, t.startOfMonth(r.value)), S = t.isSameDay(g, t.endOfMonth(r.value)), _ = t.isSameDay(g, r.value);
      return {
        date: g,
        formatted: t.format(g, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(g),
        isEnd: S,
        isHidden: b && !e.showAdjacentMonths,
        isSame: _,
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
const Fv = U({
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
  ...zt(Dv(), ["displayValue"])
}, "VDatePickerMonth"), $v = ee()({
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
    } = Mv(e), s = Ba(), u = re(), c = re(), d = re(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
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
        l.value = Vv(s, u.value, c.value);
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
    }, [Xe(" ")]), o.value.map((h) => C("div", {
      class: G(["v-date-picker-month__day", "v-date-picker-month__day--adjacent"])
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
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [b])), r.value.map((b, p) => {
          var _;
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
          return v.value && !b.isSelected && (b.isDisabled = !0), C("div", {
            class: G(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": b.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": b.isHidden,
              "v-date-picker-month__day--selected": b.isSelected,
              "v-date-picker-month__day--week-end": b.isWeekEnd,
              "v-date-picker-month__day--week-start": b.isWeekStart
            }]),
            "data-v-date": b.isDisabled ? void 0 : b.isoDate
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((_ = a.day) == null ? void 0 : _.call(a, S)) ?? E(mt, S.props, null))]);
        })])];
      }
    })]));
  }
}), Hv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), Uv = ee()({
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
    const i = Ba(), r = Ae(e, "modelValue"), l = x(() => {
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
      })) ?? E(mt, J({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), Gv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), jv = ee()({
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
    const i = Ba(), r = Ae(e, "modelValue"), l = x(() => {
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
      await $e(), (u = o.el) == null || u.scrollIntoView({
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
      })) ?? E(mt, J({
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
  }).map(() => Va(t));
}
function Va(e) {
  let t = [];
  if (!e) return t;
  const n = zv[e];
  if (e !== n) {
    if (e.includes(",")) return fl(e);
    if (e.includes("@")) return dl(e);
    n.includes(",") ? t = fl(n) : n.includes("@") ? t = dl(n) : n && t.push(Va(n));
  }
  return [Wv(e, t)];
}
function fl(e) {
  return e.replace(/\s/g, "").split(",").map(Va);
}
const qv = U({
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
}, "VSkeletonLoader"), Xv = ee()({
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
    } = Mt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Dn(), u = x(() => Va(Je(e.type).join(",")));
    return ae(() => {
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
}), Yv = U({
  id: String,
  interactive: Boolean,
  text: String,
  ...zt(vr({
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
}, "VTooltip"), Kv = ee()({
  name: "VTooltip",
  props: Yv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = fr(), r = Rt(), l = R(() => e.id || `v-tooltip-${r}`), o = q(), s = x(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = x(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = x(() => J({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ae(() => {
      const f = ma.filterProps(e);
      return E(ma, J({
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
      C("div", Zv, [
        C("div", Qv, [
          C("div", Jv, [
            E(pe(Ce), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", eh, [
            e.title ? (H(), Y("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, th)) : ye("", !0),
            C("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, nh)
          ])
        ])
      ])
    ], 2));
  }
}), Oe = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, i] of t)
    n[a] = i;
  return n;
}, ih = /* @__PURE__ */ Oe(ah, [["__scopeId", "data-v-5fb92636"]]), rh = {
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
    return (l, o) => je((H(), Te(wn(n.value), {
      class: G(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: fe(() => [
        t.icon && !t.loading ? (H(), Te(pe(Ce), {
          key: 0,
          class: "icon"
        }, {
          default: fe(() => [
            Xe(ce(t.icon), 1)
          ]),
          _: 1
        })) : ye("", !0),
        l.$slots.default ? (H(), Y("span", rh, [
          xe(l.$slots, "default", {}, void 0, !0)
        ])) : ye("", !0),
        t.loading ? (H(), Te(pe(Po), {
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
}), oh = /* @__PURE__ */ Oe(lh, [["__scopeId", "data-v-c9c252f8"]]);
var sh = Object.defineProperty, uh = Object.defineProperties, ch = Object.getOwnPropertyDescriptors, ga = Object.getOwnPropertySymbols, gs = Object.prototype.hasOwnProperty, ys = Object.prototype.propertyIsEnumerable, vl = (e, t, n) => t in e ? sh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    gs.call(t, n) && vl(e, n, t[n]);
  if (ga)
    for (var n of ga(t))
      ys.call(t, n) && vl(e, n, t[n]);
  return e;
}, dh = (e, t) => uh(e, ch(t)), bs = (e, t) => {
  var n = {};
  for (var a in e)
    gs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ga)
    for (var a of ga(e))
      t.indexOf(a) < 0 && ys.call(e, a) && (n[a] = e[a]);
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
function ps(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ut(e) {
  return ps(e) || [];
}
function hh(e, t) {
  return vh(t) ? ut(t == null ? void 0 : t[e]) : ut(t);
}
function Si(e) {
  return Array.from(new Set(e));
}
function ws(e) {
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
const Ss = (e = gh) => (t, n) => {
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
const ks = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        ks(a).forEach((i, r) => {
          t.set(n + "." + r, i);
        });
        return;
      }
      t.set(n, a);
    }
  }), t;
}, xn = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, Tt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Sh(e, t, n, a, i, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, y, h) {
    const b = Tt(g);
    s.set(b, {
      data: ks(y),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function y(p) {
      const S = new gl(g, p);
      throw e.onError.emit(S), console.error(S), S;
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
          const b = xn(y), p = s.get(y);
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
        for (const S of y) {
          const _ = (b = s.get(Tt({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (_ != null)
            return [p];
        }
      return Si(g);
    },
    getTranslationFallback(g, y, h) {
      var b;
      for (const p of g)
        for (const S of y) {
          const _ = (b = s.get(Tt({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (_ != null)
            return _;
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
      return !!Array.from(o.keys()).find((h) => y.includes(xn(h).namespace));
    },
    isLoading(g, y) {
      const h = ut(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = xn(b);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, y) {
      const h = g.map((p) => {
        const S = a(p), _ = Tt(S), k = o.get(_);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: S,
            cacheKey: _
          };
        const A = v(S, y) || Promise.resolve(void 0);
        return o.set(_, A), {
          new: !0,
          promise: A,
          keyObject: S,
          cacheKey: _
        };
      });
      r.notify(), l.notify();
      const b = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, S) => {
        const _ = o.get(p.cacheKey) !== p.promise;
        if (p.new && !_) {
          o.delete(p.cacheKey);
          const k = b[S];
          k ? m.addRecord(p.keyObject, k) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, xn(y)), { data: h.data }));
    }
  });
  return m;
}
function Cs(e, t) {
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
  fetch: Ss(),
  onTranslationMissing: _h
}, Ci = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function bl(e, t) {
  const n = Ci(xh, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = ws(n.apiUrl), e != null && e.fetch && (n.fetch = Ss(e.fetch)), {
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
  }, c = async ({ keysAndDefaults: w, target: P }) => {
    var I;
    const V = w.map(({ key: M, ns: Z, defaultValue: oe }) => ({
      key: M,
      defaultValue: oe,
      fallbackNamespaces: a(Z),
      namespace: i({ key: M, ns: Z })[0],
      translation: r({
        key: M,
        ns: Z
      })
    }));
    (I = u.ui) === null || I === void 0 || I.handleElementClick(V, P);
  }, d = (w, P) => {
    var I;
    return ((I = u.observer) === null || I === void 0 ? void 0 : I.findPositions(w, P)) || [];
  };
  function f(w) {
    const P = r({
      key: w.key,
      ns: w.ns
    });
    return F.formatTranslation(Object.assign(Object.assign({}, w), { translation: P, formatEnabled: !0 }));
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
  function _(w) {
    u.languageDetector = w;
  }
  function k() {
    return Ya(o.onError, (w) => new yl("Tolgee: Failed to load language", w), () => {
      var w;
      return (w = u.languageStorage) === null || w === void 0 ? void 0 : w.getLanguage(v());
    });
  }
  function A() {
    if (!u.languageDetector)
      return;
    const w = n();
    return Ya(o.onError, (P) => new wh("Tolgee: Failed to detect language", P), () => {
      var P;
      return (P = u.languageDetector) === null || P === void 0 ? void 0 : P.getLanguage(Object.assign({ availableLanguages: w }, v()));
    });
  }
  function T(w) {
    w && u.backends.push(w);
  }
  function N(w) {
    u.devBackend = w;
  }
  function j(w, P) {
    const I = Object.freeze({
      setFinalFormatter: h,
      addFormatter: y,
      setObserver: m,
      hasObserver: g,
      setUi: b,
      hasUi: p,
      setDevBackend: N,
      addBackend: T,
      setLanguageDetector: _,
      setLanguageStorage: S
    });
    P(w, I);
  }
  const F = Object.freeze({
    addPlugin: j,
    findPositions: d,
    run() {
      var w, P;
      const { apiKey: I, apiUrl: V, projectId: M, observerOptions: Z, tagNewKeys: oe, filterTag: ve } = t();
      u.ui = (w = s.ui) === null || w === void 0 ? void 0 : w.call(s, {
        apiKey: I,
        apiUrl: V,
        projectId: M,
        highlight: F.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (B) => o.onPermanentChange.emit(B),
        tagNewKeys: oe,
        filterTag: ve
      }), (P = u.observer) === null || P === void 0 || P.run({
        mouseHighlight: !0,
        options: Z,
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
      const w = n(), P = k();
      return ea(P, (I) => (!w || w.includes(I)) && I ? I : A());
    },
    setStoredLanguage(w) {
      return Ya(o.onError, (P) => new yl("Tolgee: Failed to store language", P), () => {
        var P;
        return (P = u.languageStorage) === null || P === void 0 ? void 0 : P.setLanguage(w, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: w, namespace: P }) => {
      for (const I of u.backends) {
        const V = await I.getRecord(Object.assign({
          language: w,
          namespace: P
        }, v()));
        if (V !== void 0)
          return V;
      }
    },
    getBackendDevRecord: async ({ language: w, namespace: P }) => {
      var I;
      const { apiKey: V, apiUrl: M, projectId: Z, filterTag: oe } = t();
      return (I = u.devBackend) === null || I === void 0 ? void 0 : I.getRecord(Object.assign({
        apiKey: V,
        apiUrl: M,
        projectId: Z,
        language: w,
        namespace: P,
        filterTag: oe
      }, v()));
    },
    getLanguageDetector() {
      return u.languageDetector;
    },
    retranslate() {
      var w;
      (w = u.observer) === null || w === void 0 || w.retranslate();
    },
    highlight: (w, P) => {
      var I, V;
      return ((V = (I = u.observer) === null || I === void 0 ? void 0 : I.highlight) === null || V === void 0 ? void 0 : V.call(I, w, P)) || { unhighlight() {
      } };
    },
    unwrap(w) {
      var P;
      return u.observer ? (P = u.observer) === null || P === void 0 ? void 0 : P.unwrap(w) : { text: w, keys: [] };
    },
    wrap(w) {
      var P;
      return u.observer ? (P = u.observer) === null || P === void 0 ? void 0 : P.wrap(w) : w.translation;
    },
    hasDevBackend() {
      return !!F.getDevBackend();
    },
    formatTranslation(w) {
      var P, { formatEnabled: I } = w, V = Cs(w, ["formatEnabled"]);
      const { key: M, translation: Z, defaultValue: oe, noWrap: ve, params: B, ns: O, orEmpty: L } = V, $ = Z ?? oe;
      let K = "";
      Z == null && (K = t().onTranslationMissing(V));
      let X = $ ?? (L ? "" : K);
      const W = e(), z = I || !(!((P = u.observer) === null || P === void 0) && P.outputNotFormattable), ue = (he) => u.observer && !ve ? u.observer.wrap({
        key: M,
        translation: he,
        defaultValue: oe,
        params: B,
        ns: O
      }) : he;
      X = ue(X);
      try {
        if ($ && W && z)
          for (const he of u.formatters)
            X = he.format({
              translation: X,
              language: W,
              params: B
            });
        u.finalFormatter && $ && W && z && (X = u.finalFormatter.format({
          translation: X,
          language: W,
          params: B
        }));
      } catch (he) {
        console.error(he);
        const Ve = mh(he) || ki, _e = t().onFormatError, me = typeof _e;
        me === "string" ? X = _e : me === "function" ? X = _e(Ve, V) : X = ki, X = ue(X);
      }
      return X;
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
        const l = Object.keys(a.initialOptions.staticData).map((o) => xn(o).language);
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
      l ? i = Object.assign(Object.assign({}, l), { apiUrl: ws(l.apiUrl) }) : i = void 0;
    }
  });
  return r;
}
function Ah(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: r } = e, l = Cs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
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
  const t = ph(s, u), n = pl(!1, () => l.isFetching(), t.onFetchingChange.emit), a = pl(!1, () => _.isLoading(), t.onLoadingChange.emit), i = Ph(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = Eh(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, h, f, t), l = Sh(t, r.getBackendRecord, r.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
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
  function f(k, A, T) {
    const N = i.withDefaultNs(k), j = l.getTranslation(N, A);
    return l.changeTranslation(N, A, T), {
      revert() {
        l.changeTranslation(N, A, j);
      }
    };
  }
  function v(k) {
    i.init(k), l.addStaticData(i.getInitialOptions().staticData);
  }
  function m(k, A) {
    const T = i.getFallbackLangs(k), N = d(A), j = [];
    return T.forEach((F) => {
      N.forEach((w) => {
        l.exists({ language: F, namespace: w }, !0) || j.push({ language: F, namespace: w });
      });
    }), j;
  }
  function g(k, A) {
    const T = m(k, A);
    if (T.length)
      return ea(_.loadRecords(T), () => {
      });
  }
  function y({ key: k, ns: A }) {
    const T = i.getFallbackLangs(), N = c(A ?? void 0);
    return l.getTranslationNs(N, T, k);
  }
  function h({ key: k, ns: A, language: T }) {
    const N = c(A ?? void 0), j = i.getFallbackLangs(T);
    return l.getTranslationFallback(N, j, k);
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
    return ea(A, (T) => {
      const N = T || i.getInitialOptions().defaultLanguage;
      N && i.setLanguage(N);
    });
  }
  function S() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(ml("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(ml(["defaultLanguage", "language"]));
  }
  const _ = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), r), l), {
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
      return l.loadRecords(k, _.isDev());
    },
    async loadRecord(k) {
      return (await _.loadRecords([k]))[0];
    },
    isLoading(k) {
      return l.isLoading(i.getLanguage(), k);
    },
    isLoaded(k) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const T = i.getFallbackLangs(A), N = d(k), j = [];
      return T.forEach((F) => {
        N.forEach((w) => {
          l.exists({ language: F, namespace: w }) || j.push({ language: F, namespace: w });
        });
      }), j.length === 0;
    },
    t: (...k) => {
      const A = ya(...k), T = h(A);
      return r.formatTranslation(Object.assign(Object.assign({}, A), { translation: T }));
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
  return _;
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
      const a = Ih(Ci(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, _s = 0, _i = 1, Vh = 2;
let Oh = class extends Error {
  constructor(t, n, a) {
    let i, r = "";
    t === _s ? i = "Empty parameter" : t === _i ? (i = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function wl(e) {
  return /\s/.test(e);
}
const $t = 0, xi = 1, ta = 2, Ka = 3, Za = 4, Lh = /* @__PURE__ */ new Set([
  ta,
  xi,
  $t
]), Ei = "'", Nh = /* @__PURE__ */ new Set(["{", "}", Ei]), Rh = (e) => /[0-9a-zA-Z_]/.test(e);
function Dh(e) {
  let t = $t, n = "", a = "", i = "";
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
    a === "" && s(_s), l.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case $t:
        i === Ei ? (n += i, t = xi) : i === "{" ? (u(), t = Ka) : (n += i, t = $t);
        break;
      case xi:
        Nh.has(i) ? (n = n.slice(0, -1) + i, t = ta) : (n += i, t = $t);
        break;
      case ta:
        i === Ei ? t = $t : (n += i, t = ta);
        break;
      case Ka:
        i === "}" ? (d(), t = $t) : wl(i) ? a !== "" && (d(), t = Za) : (c(), t = Ka);
        break;
      case Za:
        i == "}" ? t = $t : wl(i) ? t = Za : s(_i);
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
const $h = () => (e, t) => (t.setFinalFormatter(Fh()), e);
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
    for (var b = 0, p = Math.min(256 * 256, h.length + 1), S = new Uint16Array(p), _ = [], k = 0; ; ) {
      var A = b < h.length;
      if (!A || k >= p - 1) {
        var T = S.subarray(0, k), N = T;
        if (_.push(String.fromCharCode.apply(null, N)), !A)
          return _.join("");
        h = h.subarray(b), b = 0, k = 0;
      }
      var j = h[b++];
      if ((j & 128) === 0)
        S[k++] = j;
      else if ((j & 224) === 192) {
        var F = h[b++] & 63;
        S[k++] = (j & 31) << 6 | F;
      } else if ((j & 240) === 224) {
        var F = h[b++] & 63, w = h[b++] & 63;
        S[k++] = (j & 31) << 12 | F << 6 | w;
      } else if ((j & 248) === 240) {
        var F = h[b++] & 63, w = h[b++] & 63, P = h[b++] & 63, I = (j & 7) << 18 | F << 12 | w << 6 | P;
        I > 65535 && (I -= 65536, S[k++] = I >>> 10 & 1023 | 55296, I = 56320 | I & 1023), S[k++] = I;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, S = 0, _ = Math.max(32, p + (p >>> 1) + 7), k = new Uint8Array(_ >>> 3 << 3); b < p; ) {
      var A = h.charCodeAt(b++);
      if (A >= 55296 && A <= 56319) {
        if (b < p) {
          var T = h.charCodeAt(b);
          (T & 64512) === 56320 && (++b, A = ((A & 1023) << 10) + (T & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (S + 4 > k.length) {
        _ += 8, _ *= 1 + b / h.length * 2, _ = _ >>> 3 << 3;
        var N = new Uint8Array(_);
        N.set(k), k = N;
      }
      if ((A & 4294967168) === 0) {
        k[S++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        k[S++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        k[S++] = A >>> 12 & 15 | 224, k[S++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        k[S++] = A >>> 18 & 7 | 240, k[S++] = A >>> 12 & 63 | 128, k[S++] = A >>> 6 & 63 | 128;
      else
        continue;
      k[S++] = A & 63 | 128;
    }
    return k.slice ? k.slice(0, S) : k.subarray(0, S);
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
})(typeof window < "u" ? window : Qa);
const Hh = /* @__PURE__ */ fh({
  __proto__: null,
  default: Sl
}, [Sl]);
(hl = console.assert) == null || hl.call(console, Hh);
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
const xs = "__tolgee_apiKey", Es = "__tolgee_apiUrl";
function kl() {
  const e = sessionStorage.getItem(xs) || void 0, t = sessionStorage.getItem(Es) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Zh() {
  sessionStorage.removeItem(xs), sessionStorage.removeItem(Es);
}
function Qh(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Ps = () => (e) => e;
const Jh = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Jh() && (Ps = () => (e) => {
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
  var i = a, { signal: r } = i, l = bs(i, ["signal"]);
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
  } = t, s = bs(t, [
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
  return Bh().use(Ps());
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
const As = (e) => {
  const t = ps(e), n = Be("tolgeeContext"), a = x(() => n.value.tolgee);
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
    const { t: e } = As();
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
const Sn = (e) => {
  const { t, isLoading: n } = As(e);
  return { t: x(() => (...i) => {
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
    const n = e, a = t, { t: i } = Sn(), r = q("idle");
    let l, o = !1;
    const s = x(() => n.disabled || n.text === ""), u = x(() => !n.label), c = x(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = x(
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
    return nt(() => {
      o = !0, clearTimeout(l);
    }), (m, g) => (H(), Y("button", {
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
      E(pe(Ce), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: fe(() => [
          Xe(ce(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? ye("", !0) : (H(), Y("span", um, [
        (H(!0), Y(we, null, ct(c.value, (y, h) => (H(), Y("span", {
          key: h,
          class: G([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === r.value }
          ])
        }, ce(y), 3))), 128))
      ])),
      C("span", cm, ce(r.value === "idle" ? "" : c.value[r.value]), 1)
    ], 10, sm));
  }
}), Ts = /* @__PURE__ */ Oe(fm, [["__scopeId", "data-v-cca9e044"]]), vm = { class: "gs-code-block__header" }, hm = {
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
    const t = e, { t: n } = Sn();
    return (a, i) => (H(), Y("div", {
      class: G(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      C("div", vm, [
        t.title ? (H(), Y("span", hm, ce(t.title), 1)) : ye("", !0),
        E(Ts, {
          class: "gs-code-block__copy",
          text: t.code,
          label: pe(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (r) => a.$emit("copied")),
          onError: i[1] || (i[1] = (r) => a.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      C("pre", mm, [
        C("code", null, ce(t.code), 1)
      ])
    ], 2));
  }
}), ym = /* @__PURE__ */ Oe(gm, [["__scopeId", "data-v-0e5a9a88"]]), bm = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], pm = {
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
    const n = e, a = t, { t: i } = Sn(), r = x(() => n.placeholder ?? i.value("select_a_color")), l = x(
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
    return (f, v) => (H(), Te(pe(Gn), {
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
        C("div", J({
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
          e.label ? (H(), Y("label", pm, ce(e.label), 1)) : ye("", !0),
          E(pe(On), {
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
            prepend: fe(() => [
              C("div", {
                style: te({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: fe(() => [
                E(pe(Ce), {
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
      default: fe(() => [
        E(pe(Df), null, {
          default: fe(() => [
            E(pe(fs), { class: "pa-0" }, {
              default: fe(() => [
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
}), Sm = /* @__PURE__ */ Oe(wm, [["__scopeId", "data-v-3fb49d05"]]), km = {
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
}, Tm = { class: "gs-amount-picker__field" }, Im = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby"], Bm = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Vm = {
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
  emits: ["update:model-value", "select"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = Gl(), { t: r } = Sn(), l = (w) => n.presets.some((P) => P.value === w), o = q(n.modelValue > 0 && !l(n.modelValue)), s = x(() => n.otherLabel ?? r.value("amount_picker_other")), u = x(() => n.emptyText ?? r.value("amount_picker_empty")), c = x(() => !o.value && n.modelValue > 0 && !!i.result), d = x(() => !o.value && n.modelValue <= 0);
    function f(w) {
      return !o.value && w.value === n.modelValue;
    }
    function v(w) {
      if (n.disabled) return;
      const P = f(w);
      o.value = !1;
      const I = P ? 0 : w.value;
      a("update:model-value", I), I > 0 && a("select", { source: "preset", value: I });
    }
    const m = q(null), g = q(n.modelValue > 0 ? String(n.modelValue) : ""), y = q(null), h = (w) => {
      const P = w === "" ? 0 : Number(w);
      return Number.isNaN(P) ? 0 : P;
    }, b = x(() => n.rules), p = x(() => h(g.value));
    le(
      () => n.modelValue,
      (w) => {
        !o.value && w > 0 && !l(w) && (o.value = !0), !(o.value && document.activeElement === m.value) && h(g.value) !== w && (g.value = w > 0 ? String(w) : "");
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
    function _(w) {
      if (n.disabled) return;
      const P = w.target.value;
      g.value = P, k = !0;
      const I = h(P);
      I < 0 || a("update:model-value", I);
    }
    let k = !1, A = !1;
    async function T(w) {
      var V;
      if (n.disabled || !k) return;
      const P = h(w.target.value);
      if (P <= 0) return;
      const I = await ((V = y.value) == null ? void 0 : V.validate());
      I != null && I.length || (k = !1, a("select", { source: "custom", value: P }));
    }
    function N() {
      A = document.activeElement === m.value;
    }
    function j(w) {
      if (A) {
        A = !1;
        return;
      }
      T(w);
    }
    function F(w) {
      document.activeElement === m.value && w.preventDefault();
    }
    return (w, P) => (H(), Y("div", {
      class: G(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || w.$slots["label-aside"] ? (H(), Y("div", km, [
        e.label ? (H(), Y("span", Cm, ce(e.label), 1)) : ye("", !0),
        xe(w.$slots, "label-aside", {}, void 0, !0)
      ])) : ye("", !0),
      C("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: te({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: N
      }, [
        (H(!0), Y(we, null, ct(e.presets, (I) => (H(), Y("button", {
          key: I.value,
          type: "button",
          class: G([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": f(I) }
          ]),
          "aria-pressed": f(I),
          disabled: e.disabled,
          onClick: (V) => v(I)
        }, [
          C("span", null, ce(I.label), 1),
          xe(w.$slots, "option", {
            preset: I,
            selected: f(I)
          }, void 0, !0)
        ], 10, xm))), 128)),
        C("button", {
          type: "button",
          class: G(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": s.value,
          disabled: e.disabled,
          onClick: S
        }, [
          E(pe(Ce), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          C("span", null, ce(s.value), 1)
        ], 10, Em)
      ], 44, _m),
      c.value ? (H(), Y("div", Pm, [
        xe(w.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (H(), Y("div", Am, [
        xe(w.$slots, "empty", {}, () => [
          Xe(ce(u.value), 1)
        ], !0)
      ])) : o.value ? (H(), Te(pe(Tn), {
        key: 3,
        ref_key: "field",
        ref: y,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: b.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: fe(({ messagesId: I, isValid: V }) => [
          C("div", Tm, [
            C("input", {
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
              "aria-invalid": V.value === !1 ? !0 : void 0,
              "aria-describedby": V.value === !1 ? I.value : void 0,
              onInput: _,
              onKeydown: dn(T, ["enter"]),
              onBlur: j,
              onWheel: F
            }, null, 40, Im),
            e.unitLabel ? (H(), Y("span", Bm, ce(e.unitLabel), 1)) : ye("", !0),
            w.$slots["field-aside"] ? (H(), Y("div", Vm, [
              xe(w.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : ye("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : ye("", !0)
    ], 2));
  }
}), Lm = /* @__PURE__ */ Oe(Om, [["__scopeId", "data-v-5a0d6154"]]), Nm = ["src", "alt"], Rm = { class: "gs-media-card__title-row" }, Dm = {
  key: 0,
  class: "gs-media-card__title-action"
}, Mm = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Fm = {
  key: 0,
  class: "gs-media-card__body"
}, $m = {
  key: 0,
  class: "gs-media-card__footer"
}, Hm = /* @__PURE__ */ Pe({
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
      C("div", {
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
        }, null, 8, Nm)) : ye("", !0),
        C("div", Rm, [
          (H(), Te(wn(e.titleTag), { class: "gs-media-card__title" }, {
            default: fe(() => [
              Xe(ce(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (H(), Y("div", Dm, [
            xe(t.$slots, "title-action", {}, void 0, !0)
          ])) : ye("", !0)
        ]),
        t.$slots["media-extra"] ? (H(), Y("div", Mm, [
          xe(t.$slots, "media-extra", {}, void 0, !0)
        ])) : ye("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (H(), Y("div", Fm, [
        xe(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (H(), Y("div", $m, [
          xe(t.$slots, "footer", {}, void 0, !0)
        ])) : ye("", !0)
      ])) : ye("", !0)
    ], 2));
  }
}), Um = /* @__PURE__ */ Oe(Hm, [["__scopeId", "data-v-a78d424a"]]), Gm = ["aria-labelledby", "aria-label"], jm = { class: "gs-side-sheet__header" }, zm = { class: "gs-side-sheet__heading" }, Wm = ["id"], qm = ["aria-label"], Xm = { class: "gs-side-sheet__body" }, Ym = {
  key: 0,
  class: "gs-side-sheet__footer"
}, Km = 'a[href], button, input:not([type="hidden"]), select, textarea, [contenteditable="true"], [tabindex]', Zm = '[aria-haspopup][aria-expanded="true"]', Qm = /* @__PURE__ */ Pe({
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
    const n = e, a = t, { t: i } = Sn(), r = Rt(), l = q(null), o = x(
      () => typeof n.width == "number" ? `${n.width}px` : n.width
    );
    let s = null, u, c = !1;
    function d() {
      a("update:modelValue", !1), a("close");
    }
    function f() {
      const h = document.documentElement, { style: b } = h, p = {
        position: b.position,
        top: b.top,
        left: b.left,
        width: b.width,
        overflowY: b.overflowY
      }, S = window.scrollX, _ = window.scrollY, k = window.innerWidth > h.clientWidth;
      b.position = "fixed", b.top = `${-_}px`, b.left = `${-S}px`, b.width = "100%", k && (b.overflowY = "scroll"), u = () => {
        Object.assign(b, p);
        const { scrollBehavior: A } = b;
        b.scrollBehavior = "auto", window.scrollTo(S, _), b.scrollBehavior = A, u = void 0;
      };
    }
    function v() {
      u == null || u(), s != null && s.isConnected && s.focus(), s = null;
    }
    le(
      () => n.modelValue,
      async (h) => {
        var b;
        h ? (s = document.activeElement instanceof HTMLElement ? document.activeElement : null, f(), await $e(), (b = l.value) == null || b.focus()) : v();
      },
      { immediate: !0 }
    ), nt(v);
    function m(h) {
      return h.tabIndex >= 0 && !h.hasAttribute("disabled") && !h.closest("[inert]") && h.getClientRects().length > 0;
    }
    function g(h) {
      h.key === "Escape" && (c = h.target instanceof Element && !!h.target.closest(Zm));
    }
    function y(h) {
      if (h.key === "Escape") {
        const k = h.isComposing || h.keyCode === 229;
        !h.defaultPrevented && !k && !c && d();
        return;
      }
      if (h.key !== "Tab" || !l.value) return;
      const b = Array.from(l.value.querySelectorAll(Km)).filter(
        m
      ), p = b[0], S = b[b.length - 1], _ = document.activeElement;
      !p || !S ? (h.preventDefault(), l.value.focus()) : h.shiftKey && (_ === p || _ === l.value) ? (h.preventDefault(), S.focus()) : !h.shiftKey && _ === S && (h.preventDefault(), p.focus());
    }
    return (h, b) => (H(), Te($l, { to: "body" }, [
      E(Lt, { name: "gs-side-sheet-scrim" }, {
        default: fe(() => [
          e.modelValue ? (H(), Y("div", {
            key: 0,
            class: "gs-side-sheet__scrim",
            "aria-hidden": "true",
            onClick: d
          })) : ye("", !0)
        ]),
        _: 1
      }),
      E(Lt, { name: "gs-side-sheet" }, {
        default: fe(() => [
          e.modelValue ? (H(), Y("aside", J({
            key: 0,
            ref_key: "panel",
            ref: l
          }, h.$attrs, {
            class: "gs-side-sheet",
            style: { "--gs-side-sheet-width": o.value },
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": e.title && !e.ariaLabel && !h.$slots.header ? pe(r) : void 0,
            "aria-label": e.ariaLabel ?? (h.$slots.header ? e.title : void 0),
            tabindex: "-1",
            onKeydownCapture: g,
            onKeydown: y
          }), [
            C("div", jm, [
              C("div", zm, [
                xe(h.$slots, "header", { close: d }, () => [
                  e.title ? (H(), Y("h2", {
                    key: 0,
                    id: pe(r),
                    class: "gs-side-sheet__title"
                  }, ce(e.title), 9, Wm)) : ye("", !0)
                ], !0)
              ]),
              C("button", {
                type: "button",
                class: "gs-side-sheet__close",
                "aria-label": e.closeLabel || pe(i)("close"),
                onClick: d
              }, [
                E(pe(Ce), { "aria-hidden": "true" }, {
                  default: fe(() => [...b[0] || (b[0] = [
                    Xe("mdi-close", -1)
                  ])]),
                  _: 1
                })
              ], 8, qm)
            ]),
            C("div", Xm, [
              xe(h.$slots, "default", {}, void 0, !0)
            ]),
            h.$slots.footer ? (H(), Y("div", Ym, [
              xe(h.$slots, "footer", {}, void 0, !0)
            ])) : ye("", !0)
          ], 16, Gm)) : ye("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), Jm = /* @__PURE__ */ Oe(Qm, [["__scopeId", "data-v-2cb6ba7a"]]), eg = { class: "gs-empty-state" }, tg = {
  key: 0,
  class: "gs-empty-state__illustration"
}, ng = {
  key: 1,
  class: "gs-empty-state__text"
}, ag = {
  key: 2,
  class: "gs-empty-state__actions"
}, ig = /* @__PURE__ */ Pe({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => (H(), Y("div", eg, [
      t.$slots.illustration ? (H(), Y("div", tg, [
        xe(t.$slots, "illustration", {}, void 0, !0)
      ])) : ye("", !0),
      (H(), Te(wn(e.titleTag), { class: "gs-empty-state__title" }, {
        default: fe(() => [
          Xe(ce(e.title), 1)
        ]),
        _: 1
      })),
      e.text ? (H(), Y("p", ng, ce(e.text), 1)) : ye("", !0),
      t.$slots.actions ? (H(), Y("div", ag, [
        xe(t.$slots, "actions", {}, void 0, !0)
      ])) : ye("", !0)
    ]));
  }
}), rg = /* @__PURE__ */ Oe(ig, [["__scopeId", "data-v-adf945df"]]), lg = { class: "gs-calendar__header" }, og = { class: "gs-calendar__body" }, sg = 10, ug = 5, cg = /* @__PURE__ */ Pe({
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
    function i(w, P) {
      if (!w) return;
      const I = typeof w == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(w) : null, V = I ? new Date(+I[1], +I[2] - 1, +I[3]) : new Date(w);
      if (!Number.isNaN(V.getTime()))
        return P === "start" ? new Date(V.getFullYear(), V.getMonth(), V.getDate()) : new Date(V.getFullYear(), V.getMonth(), V.getDate(), 23, 59, 59, 999);
    }
    const r = x(() => i(n.min, "start")), l = x(() => i(n.max, "end")), o = x(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = x(() => {
      const [w] = o.value, P = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const I = [];
      for (const V = new Date(w); V <= P; V.setDate(V.getDate() + 1))
        I.push(new Date(V.getFullYear(), V.getMonth(), V.getDate()));
      return I;
    });
    function u() {
      const w = o.value[0] ?? /* @__PURE__ */ new Date();
      return r.value && w < r.value ? r.value : l.value && w > l.value ? l.value : w;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = x(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), g = x(() => r.value ?? new Date(m - sg, 0, 1)), y = x(() => l.value ?? new Date(m + ug, 11, 31)), h = x(
      () => !r.value || new Date(d.value, c.value, 1) > r.value
    ), b = x(
      () => !l.value || new Date(d.value, c.value + 1, 1) <= l.value
    );
    function p(w, P) {
      if (!n.allowedDates) return !0;
      for (const I = new Date(w); I <= P; I.setDate(I.getDate() + 1))
        if (n.allowedDates(new Date(I))) return !0;
      return !1;
    }
    const S = (w) => p(new Date(d.value, w, 1), new Date(d.value, w + 1, 0)), _ = (w) => p(new Date(w, 0, 1), new Date(w, 11, 31));
    function k(w) {
      f.value = f.value === w ? "days" : w;
    }
    function A(w) {
      const P = new Date(d.value, c.value + w, 1);
      c.value = P.getMonth(), d.value = P.getFullYear();
    }
    function T(w) {
      c.value = w, f.value = "days";
    }
    function N(w) {
      d.value = w, f.value = "days";
    }
    function j(w) {
      w.stopPropagation();
    }
    function F(w) {
      const P = [].concat(w).map((V) => new Date(V));
      if (!n.range) {
        P[0] && a("update:modelValue", P[0]);
        return;
      }
      const [I] = o.value;
      if (!P.length && o.value.length === 1 && I) {
        const V = new Date(I.getFullYear(), I.getMonth(), I.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [I, V]);
      } else a("update:modelValue", P);
    }
    return (w, P) => (H(), Te(wi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: dn(j, ["enter"])
    }, {
      default: fe(() => [
        C("div", lg, [
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: P[0] || (P[0] = (I) => k("months"))
          }, {
            default: fe(() => [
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
            onClick: P[1] || (P[1] = (I) => k("years"))
          }, {
            default: fe(() => [
              Xe(ce(d.value), 1)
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
              onClick: P[2] || (P[2] = (I) => A(-1))
            }, null, 8, ["disabled"]),
            E(mt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: P[3] || (P[3] = (I) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        C("div", og, [
          f.value === "months" ? (H(), Te(Uv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: r.value,
            max: l.value,
            "allowed-months": S,
            color: "green",
            "onUpdate:modelValue": T
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (H(), Te(jv, {
            key: 1,
            "model-value": d.value,
            min: g.value,
            max: y.value,
            "allowed-years": _,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (H(), Te($v, {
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
            "onUpdate:month": P[4] || (P[4] = (I) => c.value = I),
            "onUpdate:year": P[5] || (P[5] = (I) => d.value = I)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Is = /* @__PURE__ */ Oe(cg, [["__scopeId", "data-v-8259688d"]]), dg = ["aria-busy"], fg = { class: "gs-filter__title" }, vg = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], hg = { class: "gs-filter__title" }, xl = 48, mg = /* @__PURE__ */ Pe({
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
      var _, k;
      p || !S || (_ = document.activeElement) != null && _.closest(".gs-filter__calendar") && ((k = l.value) == null || k.focus({ preventScroll: !0 }));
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
      var T, N;
      const S = v.value, _ = S == null ? void 0 : S.querySelector(".gs-filter__option--active");
      if (!S || !_) return;
      const k = _.offsetLeft, A = k + _.offsetWidth;
      k < S.scrollLeft ? (T = S.scrollTo) == null || T.call(S, { left: k - xl, behavior: p }) : A > S.scrollLeft + S.clientWidth && ((N = S.scrollTo) == null || N.call(S, { left: A + xl - S.clientWidth, behavior: p }));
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
    ), (p, S) => (H(), Y("div", {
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
      e.loading ? (H(!0), Y(we, { key: 0 }, ct(f.value, (_) => (H(), Y("span", {
        key: _.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        xe(p.$slots, "icon", {
          category: _,
          active: !1
        }, void 0, !0),
        C("span", fg, ce(_.title), 1)
      ]))), 128)) : (H(!0), Y(we, { key: 1 }, ct(e.categories, (_) => {
        var k;
        return H(), Y("button", {
          key: _.value,
          type: "button",
          class: G([
            "gs-filter__option",
            { "gs-filter__option--active": _.value === e.modelValue }
          ]),
          style: te(
            _.activeColor ? { "--gs-filter-active-bg": _.activeColor } : void 0
          ),
          disabled: _.disabled,
          "aria-pressed": _.value === e.modelValue,
          "aria-haspopup": _.date ? "dialog" : void 0,
          "aria-expanded": _.date ? ((k = r.value) == null ? void 0 : k.value) === _.value : void 0,
          onClick: (A) => i(_, A)
        }, [
          xe(p.$slots, "icon", {
            category: _,
            active: _.value === e.modelValue
          }, () => [
            _.date ? (H(), Te(Ce, {
              key: 0,
              icon: _.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : ye("", !0)
          ], !0),
          C("span", hg, ce(_.title), 1)
        ], 14, vg);
      }), 128)),
      s.value ? (H(), Te(Gn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": S[0] || (S[0] = (_) => u.value = _),
        target: l.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: fe(() => {
          var _;
          return [
            E(Is, {
              "model-value": o.value,
              range: ((_ = r.value) == null ? void 0 : _.date) === "range",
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
    ], 42, dg));
  }
}), gg = /* @__PURE__ */ Oe(mg, [["__scopeId", "data-v-44304118"]]), yg = Pe({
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
}), bg = { class: "gs-tabs" }, pg = ["disabled", "onClick"];
function wg(e, t, n, a, i, r) {
  return H(), Y("div", bg, [
    (H(!0), Y(we, null, ct(e.tabs, (l, o) => (H(), Y("button", {
      key: o,
      class: G(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ce(l.label), 11, pg))), 128))
  ]);
}
const Sg = /* @__PURE__ */ Oe(yg, [["render", wg], ["__scopeId", "data-v-b020e60d"]]), kg = ["src"], Cg = /* @__PURE__ */ Pe({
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
      e.icon && e.icon.startsWith("mdi") ? (H(), Te(Ce, {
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
      }, null, 8, kg)) : ye("", !0),
      C("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ce(e.label), 5)
    ], 6));
  }
}), _g = /* @__PURE__ */ Oe(Cg, [["__scopeId", "data-v-7c530ce9"]]), xg = /* @__PURE__ */ Pe({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (H(), Te(Af, J({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ka({ _: 2 }, [
      ct(t.$slots, (a, i) => ({
        name: i,
        fn: fe((r) => [
          xe(t.$slots, i, Hl(Ul(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Eg = /* @__PURE__ */ Oe(xg, [["__scopeId", "data-v-8b972813"]]), Pg = /* @__PURE__ */ Pe({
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
}), Ag = /* @__PURE__ */ Oe(Pg, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var hn = 9e15, Yt = 1e9, Pi = "0123456789abcdef", ba = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", pa = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ai = {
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
}, Bs, Ot, se = !0, La = "[DecimalError] ", jt = La + "Invalid argument: ", Vs = La + "Precision limit exceeded", Os = La + "crypto unavailable", Ls = "[object Decimal]", ze = Math.floor, Re = Math.pow, Tg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Ig = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Bg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Ns = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, ie = 7, Vg = 9007199254740991, Og = ba.length - 1, Ti = pa.length - 1, D = { toStringTag: Ls };
D.absoluteValue = D.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), Q(e);
};
D.ceil = function() {
  return Q(new this.constructor(this), this.e + 1, 2);
};
D.clampedTo = D.clamp = function(e, t) {
  var n, a = this, i = a.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(jt + t);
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
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Lg(a, $s(a, n)), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
D.cubeRoot = D.cbrt = function() {
  var e, t, n, a, i, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, r = c.s * Re(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Ge(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Re(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = Ee(u.plus(c).times(o), u.plus(s), l + 2, 1), Ge(o.d).slice(0, l) === (n = Ge(a.d)).slice(0, l))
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
D.decimalPlaces = D.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ze(this.e / ie)) * ie, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
D.dividedBy = D.div = function(e) {
  return Ee(this, new this.constructor(e));
};
D.dividedToIntegerBy = D.divToInt = function(e) {
  var t = this, n = t.constructor;
  return Q(Ee(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
D.equals = D.eq = function(e) {
  return this.cmp(e) === 0;
};
D.floor = function() {
  return Q(new this.constructor(this), this.e + 1, 3);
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
  return Q(r, l.precision = n, l.rounding = a, !0);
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
  return r.precision = t, r.rounding = n, Q(i, t, n, !0);
};
D.hyperbolicTangent = D.tanh = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 7, a.rounding = 1, Ee(n.sinh(), n.cosh(), a.precision = e, a.rounding = t)) : new a(n.s);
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
  return i.isFinite() ? i.e >= 0 ? new r(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = r.precision, t = r.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? Q(new r(i), e, t, !0) : (r.precision = n = a - i.e, i = Ee(i.plus(1), new r(1).minus(i), n + e, 1), r.precision = e + 4, r.rounding = 1, i = i.ln(), r.precision = e, r.rounding = t, i.times(0.5))) : new r(NaN);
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
  if (se = !1, o = d + v, l = Ut(u, o), a = t ? wa(c, o + 10) : Ut(e, o), s = Ee(l, a, o, 1), Ln(s.d, i = d, f))
    do
      if (o += 10, l = Ut(u, o), a = t ? wa(c, o + 10) : Ut(e, o), s = Ee(l, a, o, 1), !r) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = Q(s, d + 1, 0));
        break;
      }
    while (Ln(s.d, i += 10, f));
  return se = !0, Q(s, d, f);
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
D.modulo = D.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? Q(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = Ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Ee(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
D.naturalExponential = D.exp = function() {
  return Ii(this);
};
D.naturalLogarithm = D.ln = function() {
  return Ut(this);
};
D.negated = D.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, Q(e);
};
D.plus = D.add = function(e) {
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
D.precision = D.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(jt + e);
  return n.d ? (t = Rs(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
D.round = function() {
  var e = this, t = e.constructor;
  return Q(new t(e), e.e + 1, t.rounding);
};
D.sine = D.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Rg(a, $s(a, n)), a.precision = e, a.rounding = t, Q(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.squareRoot = D.sqrt = function() {
  var e, t, n, a, i, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (se = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = a, a = r.plus(Ee(l, r, n + 2, 1)).times(0.5), Ge(r.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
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
D.tangent = D.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = Ee(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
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
  return t ? ++n : r.shift(), e.d = r, e.e = Na(r, n), se ? Q(e, d.precision, d.rounding) : e;
};
D.toBinary = function(e, t) {
  return mr(this, 2, e, t);
};
D.toDecimalPlaces = D.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Ke(e, 0, Yt), t === void 0 ? t = a.rounding : Ke(t, 0, 8), Q(n, e + n.e + 1, t));
};
D.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Ke(e, 0, Yt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = Q(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toFixed = function(e, t) {
  var n, a, i = this, r = i.constructor;
  return e === void 0 ? n = wt(i) : (Ke(e, 0, Yt), t === void 0 ? t = r.rounding : Ke(t, 0, 8), a = Q(new r(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
D.toFraction = function(e) {
  var t, n, a, i, r, l, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), a = s = new g(0), t = new g(a), r = t.e = Rs(m) - v.e - 1, l = r % ie, t.d[0] = Re(10, l < 0 ? ie + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error(jt + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (se = !1, o = new g(Ge(m)), c = g.precision, g.precision = r = m.length * ie * 2; d = Ee(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = Ee(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = Ee(u, a, r, 1).minus(v).abs().cmp(Ee(s, n, r, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], g.precision = c, se = !0, f;
};
D.toHexadecimal = D.toHex = function(e, t) {
  return mr(this, 16, e, t);
};
D.toNearest = function(e, t) {
  var n = this, a = n.constructor;
  if (n = new a(n), e == null) {
    if (!n.d) return n;
    e = new a(1), t = a.rounding;
  } else {
    if (e = new a(e), t === void 0 ? t = a.rounding : Ke(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (se = !1, n = Ee(n, e, 0, t, 1).times(e), se = !0, Q(n)) : (e.s = n.s, n = e), n;
};
D.toNumber = function() {
  return +this;
};
D.toOctal = function(e, t) {
  return mr(this, 8, e, t);
};
D.toPower = D.pow = function(e) {
  var t, n, a, i, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Re(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, r = s.rounding, e.eq(1)) return Q(o, a, r);
  if (t = ze(e.e / ie), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Vg)
    return i = Ds(s, o, n, a), e.s < 0 ? new s(1).div(i) : Q(i, a, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Re(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Ii(e.times(Ut(o, a + n)), a), i.d && (i = Q(i, a + 5, 1), Ln(i.d, a, r) && (t = a + 10, i = Q(Ii(e.times(Ut(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = Q(i, a + 1, 0)))), i.s = l, se = !0, s.rounding = r, Q(i, a, r));
};
D.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Ke(e, 1, Yt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = Q(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toSignificantDigits = D.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Ke(e, 1, Yt), t === void 0 ? t = a.rounding : Ke(t, 0, 8)), Q(new a(n), e, t);
};
D.toString = function() {
  var e = this, t = e.constructor, n = wt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
D.truncated = D.trunc = function() {
  return Q(new this.constructor(this), this.e + 1, 1);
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
function Ke(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(jt + e);
}
function Ln(e, t, n, a) {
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
function Lg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ra(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = gn(e, 1, t.times(i), new e(1));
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
    var u, c, d, f, v, m, g, y, h, b, p, S, _, k, A, T, N, j, F, w, P = a.constructor, I = a.s == i.s ? 1 : -1, V = a.d, M = i.d;
    if (!V || !V[0] || !M || !M[0])
      return new P(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (V ? M && V[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          V && V[0] == 0 || !M ? I * 0 : I / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = ie, c = ze(a.e / v) - ze(i.e / v)), F = M.length, N = V.length, h = new P(I), b = h.d = [], d = 0; M[d] == (V[d] || 0); d++) ;
    if (M[d] > (V[d] || 0) && c--, r == null ? (k = r = P.precision, l = P.rounding) : o ? k = r + (a.e - i.e) + 1 : k = r, k < 0)
      b.push(1), m = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], k++; (d < N || f) && k--; d++)
          A = f * s + (V[d] || 0), b[d] = A / M | 0, f = A % M | 0;
        m = f || d < N;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), V = e(V, f, s), F = M.length, N = V.length), T = F, p = V.slice(0, F), S = p.length; S < F; ) p[S++] = 0;
        w = M.slice(), w.unshift(0), j = M[0], M[1] >= s / 2 && ++j;
        do
          f = 0, u = t(M, p, F, S), u < 0 ? (_ = p[0], F != S && (_ = _ * s + (p[1] || 0)), f = _ / j | 0, f > 1 ? (f >= s && (f = s - 1), g = e(M, f, s), y = g.length, S = p.length, u = t(g, p, y, S), u == 1 && (f--, n(g, F < y ? w : M, y, s))) : (f == 0 && (u = f = 1), g = M.slice()), y = g.length, y < S && g.unshift(0), n(p, g, S, s), u == -1 && (S = p.length, u = t(M, p, F, S), u < 1 && (f++, n(p, F < S ? w : M, S, s))), S = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[S++] = V[T] || 0 : (p = [V[T]], S = 1);
        while ((T++ < N || p[0] !== void 0) && k--);
        m = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Bs = m;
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
  if (!e.isFinite()) return Fs(e);
  var a, i = e.e, r = Ge(e.d), l = r.length;
  return t ? (n && (a = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Ht(a) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (r = "0." + Ht(-i - 1) + r, n && (a = n - l) > 0 && (r += Ht(a))) : i >= l ? (r += Ht(i + 1 - l), n && (a = n - i - 1) > 0 && (r = r + "." + Ht(a))) : ((a = i + 1) < l && (r = r.slice(0, a) + "." + r.slice(a)), n && (a = n - l) > 0 && (i + 1 === l && (r += "."), r += Ht(a))), r;
}
function Na(e, t) {
  var n = e[0];
  for (t *= ie; n >= 10; n /= 10) t++;
  return t;
}
function wa(e, t, n) {
  if (t > Og)
    throw se = !0, n && (e.precision = n), Error(Vs);
  return Q(new e(ba), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Ti) throw Error(Vs);
  return Q(new e(pa), t, n, !0);
}
function Rs(e) {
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
function Ds(e, t, n, a) {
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
function Ms(e, t, n) {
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
    if (r = Q(r.times(e), s, 1), n = n.times(++c), o = l.plus(Ee(r, n, s, 1)), Ge(o.d).slice(0, s) === Ge(l.d).slice(0, s)) {
      for (i = d; i--; ) l = Q(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && Ln(l.d, s - a, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return Q(l, f.precision = m, v, se = !0);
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
    return u = wa(h, c + 2, p).times(r + ""), g = Ut(new h(a + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? Q(g, p, b, se = !0) : g;
  for (d = g, s = l = g = Ee(g.minus(1), g.plus(1), c, 1), f = Q(g.times(g), c, 1), i = 3; ; ) {
    if (l = Q(l.times(f), c, 1), u = s.plus(Ee(l, new h(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(wa(h, c + 2, p).times(r + ""))), s = Ee(s, new h(v), c, 1), t == null)
        if (Ln(s.d, c - m, b, o))
          h.precision = c += m, u = l = g = Ee(d.minus(1), d.plus(1), c, 1), f = Q(g.times(g), c, 1), i = o = 1;
        else
          return Q(s, h.precision = p, b, se = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Fs(e) {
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
function Ng(e, t) {
  var n, a, i, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Ns.test(t)) return aa(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Ig.test(t))
    n = 16, t = t.toLowerCase();
  else if (Tg.test(t))
    n = 2;
  else if (Bg.test(t))
    n = 8;
  else
    throw Error(jt + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, a = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, i = Ds(a, new a(n), r, r * 2)), u = na(t, n, ft), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new a(e.s * 0) : (e.e = Na(u, c), e.d = u, se = !1, l && (e = Ee(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Re(2, s) : jn.pow(2, s))), se = !0, e);
}
function Rg(e, t) {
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
    if (l = Ee(o.times(s), new e(t++ * t++), u, 1), o = i ? a.plus(l) : a.minus(l), a = Ee(l.times(s), new e(t++ * t++), u, 1), l = o.plus(a), l.d[c] !== void 0) {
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
function $s(e, t) {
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
  if (m ? (Ke(n, 1, Yt), a === void 0 ? a = v.rounding : Ke(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Fs(e);
  else {
    for (c = wt(e), l = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = na(wt(f), 10, i), f.e = f.d.length), d = na(c, 10, i), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = Ee(e, f, n, a, 0, i), d = e.d, r = e.e, u = Bs), l = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (l !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : l > o || l === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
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
function Dg(e) {
  return new this(e).abs();
}
function Mg(e) {
  return new this(e).acos();
}
function Fg(e) {
  return new this(e).acosh();
}
function $g(e, t) {
  return new this(e).plus(t);
}
function Hg(e) {
  return new this(e).asin();
}
function Ug(e) {
  return new this(e).asinh();
}
function Gg(e) {
  return new this(e).atan();
}
function jg(e) {
  return new this(e).atanh();
}
function zg(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, r = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(Ee(e, t, r, 1)), t = gt(this, r, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Ee(e, t, r, 1)), n;
}
function Wg(e) {
  return new this(e).cbrt();
}
function qg(e) {
  return Q(e = new this(e), e.e + 1, 2);
}
function Xg(e, t, n) {
  return new this(e).clamp(t, n);
}
function Yg(e) {
  if (!e || typeof e != "object") throw Error(La + "Object expected");
  var t, n, a, i = e.defaults === !0, r = [
    "precision",
    1,
    Yt,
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
      else throw Error(jt + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ai[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Os);
      else
        this[n] = !1;
    else
      throw Error(jt + n + ": " + a);
  return this;
}
function Kg(e) {
  return new this(e).cos();
}
function Zg(e) {
  return new this(e).cosh();
}
function Hs(e) {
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
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), Ns.test(r) ? aa(u, r) : Ng(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, aa(u, r.toString());
    throw Error(jt + r);
  }
  if (i.prototype = D, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = Yg, i.clone = Hs, i.isDecimal = Al, i.abs = Dg, i.acos = Mg, i.acosh = Fg, i.add = $g, i.asin = Hg, i.asinh = Ug, i.atan = Gg, i.atanh = jg, i.atan2 = zg, i.cbrt = Wg, i.ceil = qg, i.clamp = Xg, i.cos = Kg, i.cosh = Zg, i.div = Qg, i.exp = Jg, i.floor = e0, i.hypot = t0, i.ln = n0, i.log = a0, i.log10 = r0, i.log2 = i0, i.max = l0, i.min = o0, i.mod = s0, i.mul = u0, i.pow = c0, i.random = d0, i.round = f0, i.sign = v0, i.sin = h0, i.sinh = m0, i.sqrt = g0, i.sub = y0, i.sum = b0, i.tan = p0, i.tanh = w0, i.trunc = S0, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function Qg(e, t) {
  return new this(e).div(t);
}
function Jg(e) {
  return new this(e).exp();
}
function e0(e) {
  return Q(e = new this(e), e.e + 1, 3);
}
function t0() {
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
  return e instanceof jn || e && e.toStringTag === Ls || !1;
}
function n0(e) {
  return new this(e).ln();
}
function a0(e, t) {
  return new this(e).log(t);
}
function i0(e) {
  return new this(e).log(2);
}
function r0(e) {
  return new this(e).log(10);
}
function l0() {
  return Ms(this, arguments, -1);
}
function o0() {
  return Ms(this, arguments, 1);
}
function s0(e, t) {
  return new this(e).mod(t);
}
function u0(e, t) {
  return new this(e).mul(t);
}
function c0(e, t) {
  return new this(e).pow(t);
}
function d0(e) {
  var t, n, a, i, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ke(e, 1, Yt), a = Math.ceil(e / ie), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); r < a; )
        i = t[r], i >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : o[r++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); r < a; )
        i = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (o.push(i % 1e7), r += 4);
      r = a / 4;
    } else
      throw Error(Os);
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
function f0(e) {
  return Q(e = new this(e), e.e + 1, this.rounding);
}
function v0(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function h0(e) {
  return new this(e).sin();
}
function m0(e) {
  return new this(e).sinh();
}
function g0(e) {
  return new this(e).sqrt();
}
function y0(e, t) {
  return new this(e).sub(t);
}
function b0() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (se = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return se = !0, Q(n, this.precision, this.rounding);
}
function p0(e) {
  return new this(e).tan();
}
function w0(e) {
  return new this(e).tanh();
}
function S0(e) {
  return Q(e = new this(e), e.e + 1, 1);
}
D[Symbol.for("nodejs.util.inspect.custom")] = D.toString;
D[Symbol.toStringTag] = "Decimal";
var jn = D.constructor = Hs(Ai);
ba = new jn(ba);
pa = new jn(pa);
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
var Se = function() {
  return Se = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, Se.apply(this, arguments);
};
function k0(e, t) {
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
  var n = t && t.cache ? t.cache : A0, a = t && t.serializer ? t.serializer : P0, i = t && t.strategy ? t.strategy : x0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function C0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function _0(e, t, n, a) {
  var i = C0(a) ? a : n(a), r = t.get(i);
  return typeof r > "u" && (r = e.call(this, a), t.set(i, r)), r;
}
function Us(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), r = t.get(i);
  return typeof r > "u" && (r = e.apply(this, a), t.set(i, r)), r;
}
function Gs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function x0(e, t) {
  var n = e.length === 1 ? _0 : Us;
  return Gs(e, this, n, t.cache.create(), t.serializer);
}
function E0(e, t) {
  return Gs(e, this, Us, t.cache.create(), t.serializer);
}
var P0 = function() {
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
var A0 = {
  create: function() {
    return new gr();
  }
}, ni = {
  variadic: E0
}, ge;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ge || (ge = {}));
var Ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ie || (Ie = {}));
var yn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(yn || (yn = {}));
function Tl(e) {
  return e.type === Ie.literal;
}
function T0(e) {
  return e.type === Ie.argument;
}
function js(e) {
  return e.type === Ie.number;
}
function zs(e) {
  return e.type === Ie.date;
}
function Ws(e) {
  return e.type === Ie.time;
}
function qs(e) {
  return e.type === Ie.select;
}
function Xs(e) {
  return e.type === Ie.plural;
}
function I0(e) {
  return e.type === Ie.pound;
}
function Ys(e) {
  return e.type === Ie.tag;
}
function Ks(e) {
  return !!(e && typeof e == "object" && e.type === yn.number);
}
function Vi(e) {
  return !!(e && typeof e == "object" && e.type === yn.dateTime);
}
var Zs = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, B0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function V0(e) {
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
var O0 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function L0(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(O0).filter(function(f) {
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
function N0(e) {
  return e.replace(/^(.*?)-/, "");
}
var Il = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Qs = /^(@+)?(\+|#+)?[rs]?$/g, R0 = /(\*)(0+)|(#+)(0+)|(0+)/g, Js = /^(0+)$/;
function Bl(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Qs, function(n, a, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length) : i === "+" ? t.minimumSignificantDigits = a.length : a[0] === "#" ? t.maximumSignificantDigits = a.length : (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function eu(e) {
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
function D0(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Js.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Vl(e) {
  var t = {}, n = eu(e);
  return n || t;
}
function M0(e) {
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
        t.style = "unit", t.unit = N0(i.options[0]);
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
          return Se(Se({}, s), Vl(u));
        }, {}));
        continue;
      case "engineering":
        t = Se(Se(Se({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Vl(u));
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
        i.options[0].replace(R0, function(s, u, c, d, f, v) {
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
    if (Js.test(i.stem)) {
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
      r === "w" ? t = Se(Se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = Se(Se({}, t), Bl(r)));
      continue;
    }
    if (Qs.test(i.stem)) {
      t = Se(Se({}, t), Bl(i.stem));
      continue;
    }
    var l = eu(i.stem);
    l && (t = Se(Se({}, t), l));
    var o = D0(i.stem);
    o && (t = Se(Se({}, t), o));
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
function F0(e, t) {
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
  var i = Zn[a || ""] || Zn[n || ""] || Zn["".concat(n, "-001")] || Zn["001"];
  return i[0];
}
var ai, H0 = new RegExp("^".concat(Zs.source, "*")), U0 = new RegExp("".concat(Zs.source, "*$"));
function be(e, t) {
  return { start: e, end: t };
}
var G0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), j0 = !!String.fromCodePoint, z0 = !!Object.fromEntries, W0 = !!String.prototype.codePointAt, q0 = !!String.prototype.trimStart, X0 = !!String.prototype.trimEnd, Y0 = !!Number.isSafeInteger, K0 = Y0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Oi = !0;
try {
  var Z0 = nu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Oi = ((ai = Z0.exec("a")) === null || ai === void 0 ? void 0 : ai[0]) === "a";
} catch {
  Oi = !1;
}
var Ol = G0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Li = j0 ? String.fromCodePoint : (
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
  z0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var r = i[a], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), tu = W0 ? (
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
), Q0 = q0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(H0, "");
  }
), J0 = X0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(U0, "");
  }
);
function nu(e, t) {
  return new RegExp(e, t);
}
var Ni;
if (Oi) {
  var Nl = nu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ni = function(t, n) {
    var a;
    Nl.lastIndex = n;
    var i = Nl.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Ni = function(t, n) {
    for (var a = []; ; ) {
      var i = tu(t, n);
      if (i === void 0 || au(i) || ay(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Li.apply(void 0, a);
  };
var ey = (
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
              location: be(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(ge.UNMATCHED_CLOSING_TAG, be(this.clonePosition(), this.clonePosition()));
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
            type: Ie.literal,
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
          if (this.isEOF() || !Ri(this.char()))
            return this.error(ge.INVALID_TAG, be(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(ge.UNMATCHED_CLOSING_TAG, be(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ie.tag,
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
      for (this.bump(); !this.isEOF() && ny(this.char()); )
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
        val: { type: Ie.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ty(this.peek() || 0)) ? (this.bump(), "<") : null;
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
              type: Ie.argument,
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
      var t = this.clonePosition(), n = this.offset(), a = Ni(this.message, n), i = n + a.length;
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
            var f = J0(d.val);
            if (f.length === 0)
              return this.error(ge.EXPECT_ARGUMENT_STYLE, be(this.clonePosition(), this.clonePosition()));
            var v = be(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var g = be(i, this.clonePosition());
          if (u && Ol(u == null ? void 0 : u.style, "::", 0)) {
            var y = Q0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Ie.number, value: a, location: g, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(ge.EXPECT_DATE_TIME_SKELETON, g);
              var h = y;
              this.locale && (h = F0(y, this.locale));
              var f = {
                type: yn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? V0(h) : {}
              }, b = o === "date" ? Ie.date : Ie.time;
              return {
                val: { type: b, value: a, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ie.number : o === "date" ? Ie.date : Ie.time,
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
          var S = this.parseIdentifierIfPossible(), _ = 0;
          if (o !== "select" && S.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, be(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), S = this.parseIdentifierIfPossible(), _ = d.val;
          }
          var k = this.tryParsePluralOrSelectOptions(t, o, n, S);
          if (k.err)
            return k;
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var A = be(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ie.select,
              value: a,
              options: Ll(k.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: Ie.plural,
              value: a,
              options: Ll(k.val),
              offset: _,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: A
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
        a = L0(t);
      } catch {
        return this.error(ge.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: yn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? M0(a) : {}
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
      return r ? (l *= a, K0(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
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
      var n = tu(this.message, t);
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
      for (; !this.isEOF() && au(this.char()); )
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
function ty(e) {
  return Ri(e) || e === 47;
}
function ny(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function au(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function ay(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Di(e) {
  e.forEach(function(t) {
    if (delete t.location, qs(t) || Xs(t))
      for (var n in t.options)
        delete t.options[n].location, Di(t.options[n].value);
    else js(t) && Ks(t.style) || (zs(t) || Ws(t)) && Vi(t.style) ? delete t.style.location : Ys(t) && Di(t.children);
  });
}
function iy(e, t) {
  t === void 0 && (t = {}), t = Se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new ey(e, t).parse();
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
), ry = (
  /** @class */
  function(e) {
    Da(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), bn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Ma)
), ly = (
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
function oy(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== qe.literal || n.type !== qe.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function sy(e) {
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
    if (I0(c)) {
      typeof r == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new ly(d, l);
    var f = i[d];
    if (T0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (zs(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Vi(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Ws(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Vi(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (js(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : Ks(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: qe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (Ys(c)) {
      var m = c.children, g = c.value, y = i[g];
      if (!sy(y))
        throw new ry(g, "function", l);
      var h = ia(m, t, n, a, i, r), b = y(h.map(function(_) {
        return _.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(_) {
        return {
          type: typeof _ == "string" ? qe.literal : qe.object,
          value: _
        };
      }));
    }
    if (qs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ia(p.value, t, n, a, i));
      continue;
    }
    if (Xs(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Ma(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, bn.MISSING_INTL_API, l);
        var S = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[S] || c.options.other;
      }
      if (!p)
        throw new Rl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, ia(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return oy(o);
}
function uy(e, t) {
  return t ? Se(Se(Se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = Se(Se({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function cy(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = uy(e[a], t[a]), n;
  }, Se({}, e)) : e;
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
function dy(e) {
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
var fy = (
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
        var o = k0(l, ["formatters"]);
        this.ast = e.__parse(t, Se(Se({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = cy(e.formats, a), this.formatters = i && i.formatters || dy(this.formatterCache);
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
    }, e.__parse = iy, e.formats = {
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
), vy = fy;
const hy = () => {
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
    return new vy(i, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, my = () => (e, t) => (t.setFinalFormatter(hy()), e), gy = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, yy = "Set your own", by = "Other", py = "Pick an amount", wy = "Close", Sy = "Copy", ky = "Copied", Cy = "Copy failed", _y = "Select a color", xy = "Color picker", Ey = "Color picker for {label}", Py = "Open color picker. Current color: {color}", Ay = "Open color picker. No color selected", Ty = "Clear color selection", Iy = {
  rules: gy,
  set_your_own: yy,
  amount_picker_other: by,
  amount_picker_empty: py,
  close: wy,
  copy: Sy,
  copied: ky,
  copy_failed: Cy,
  select_a_color: _y,
  color_picker: xy,
  color_picker_for: Ey,
  color_picker_open: Py,
  color_picker_open_empty: Ay,
  clear_color: Ty
}, By = ["en"], Vy = [...By, "en-US"], Oy = {
  en: Iy
}, iu = rm().use(lm()).use($h()).use(my()), Ly = window.location.hostname.startsWith("deploy-preview");
Ly && iu.use(im({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const rt = iu.init({
  availableLanguages: [...Vy],
  language: "en",
  staticData: Oy
}), Ny = (e) => e == null ? !0 : Number(e) >= 0 && new jn(Number(e)).modulo(0.01).toNumber() === 0, Ry = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : rt.t("rules.positive_integer"), Dy = (e = 240) => (t) => (t || "").length <= e || rt.t("rules.max_length", { limit: e }), My = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || rt.t("rules.min_length", { limit: e }), Fy = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || rt.t("rules.max_value", { limit: e }), $y = (e = 0, t) => (n) => Number(n) >= e || t || rt.t("rules.min_value", { limit: e }), Hy = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || rt.t("rules.url");
  }
  return !e || rt.t("rules.required");
}, Uy = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Gy = (e) => !!e || rt.t("rules.required"), jy = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || rt.t("rules.email"), zy = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Wy = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || rt.t("form_hint_password_complexity"), qy = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, Xy = (e) => (t) => (t == null ? void 0 : t.length) >= e || rt.t("rules.array_min_length", { limit: e }), ru = Pe({
  data() {
    return {
      rules: {
        arrayMinLength: Xy,
        domain: Uy,
        email: jy,
        emailName: zy,
        maxlength: Dy,
        maxTwoDecimal: Ny,
        maxValue: Fy,
        minlength: My,
        minValue: $y,
        password: Wy,
        positiveInteger: Ry,
        required: Gy,
        unique: qy,
        url: Hy
      }
    };
  }
}), Yy = Pe({
  name: "GsInput",
  mixins: [ru],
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
function Ky(e, t, n, a, i, r) {
  return H(), Te(On, J({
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
      fn: fe(() => [
        xe(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const lu = /* @__PURE__ */ Oe(Yy, [["render", Ky], ["__scopeId", "data-v-7750213e"]]), Zy = /* @__PURE__ */ Pe({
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
    return (c, d) => (H(), Te(Gn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: fe(({ props: f }) => [
        E(On, J({ ...c.$attrs, ...f }, {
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
        E(Is, {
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
}), Qy = { class: "gs-action-button__label" }, Jy = { class: "gs-action-button__item-content" }, eb = { class: "gs-action-button__item-text" }, tb = { class: "gs-action-button__item-title" }, nb = { class: "gs-action-button__item-description" }, ab = /* @__PURE__ */ Pe({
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
    return (o, s) => (H(), Te(pe(Gn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: fe(({ props: u }) => [
        E(pe(mt), J(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: fe(() => [
            E(pe(Ce), { size: "20" }, {
              default: fe(() => [...s[0] || (s[0] = [
                Xe("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: fe(() => [
            E(pe(Ce), { size: "20" }, {
              default: fe(() => [...s[1] || (s[1] = [
                Xe("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: fe(() => [
            C("span", Qy, ce(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: fe(() => [
        E(pe(is), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: fe(() => [
            (H(!0), Y(we, null, ct(n.items, (u, c) => (H(), Te(pe(Vn), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: fe(() => [
                C("div", Jy, [
                  E(pe(Ce), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: fe(() => [
                      Xe(ce(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", eb, [
                    C("span", tb, ce(u.title), 1),
                    C("span", nb, ce(u.text), 1)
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
}), ib = /* @__PURE__ */ Oe(ab, [["__scopeId", "data-v-b5e0b226"]]), rb = ["aria-disabled", "aria-label"], lb = /* @__PURE__ */ Pe({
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
      xe(l.$slots, "default", {}, void 0, !0)
    ], 14, rb));
  }
}), Mi = /* @__PURE__ */ Oe(lb, [["__scopeId", "data-v-cc98c1b9"]]), ob = { class: "gs-tooltip" }, sb = { class: "gs-tooltip__popup" }, ub = /* @__PURE__ */ Pe({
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
    return (i, r) => (H(), Y("div", ob, [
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
        activator: fe(({ props: l }) => [
          i.$slots.activator ? xe(i.$slots, "activator", { props: l }, void 0, !0, 0) : (H(), Y("div", J({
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
        default: fe(() => [
          C("div", sb, ce(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), ou = /* @__PURE__ */ Oe(ub, [["__scopeId", "data-v-f2322950"]]), cb = { class: "gs-preset-input" }, db = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, fb = { class: "gs-preset-input__card-content" }, vb = { class: "gs-preset-input__card-label" }, hb = { class: "gs-preset-input__card-value" }, mb = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, gb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, yb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, bb = /* @__PURE__ */ Pe({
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
    const { t: n } = Sn(), a = e, i = x(() => a.presets.findIndex((c) => c.value === a.modelValue)), r = q(!1);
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
    return (c, d) => (H(), Y("div", cb, [
      C("div", db, [
        (H(!0), Y(we, null, ct(a.presets, (f, v) => (H(), Te(Mi, {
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
            C("div", fb, [
              C("div", vb, [
                Xe(ce(f.label) + " ", 1),
                f.info ? (H(), Te(ou, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : ye("", !0)
              ]),
              C("div", hb, ce(a.prefix || "") + ce(f.value) + ce(a.postfix || ""), 1)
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
          default: fe(() => [
            C("div", mb, [
              C("div", gb, ce(pe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (H(), Y("div", yb, [
        E(lu, {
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
            fn: fe(() => [
              C("strong", null, ce(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : ye("", !0)
    ]));
  }
}), pb = /* @__PURE__ */ Oe(bb, [["__scopeId", "data-v-4fa71879"]]), wb = {
  key: 0,
  class: "simple-table__loading"
}, Sb = { class: "simple-table__header" }, kb = ["aria-hidden"], Cb = {
  key: 2,
  class: "simple-table__empty"
}, _b = /* @__PURE__ */ Pe({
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
      e.loading ? (H(), Y("div", wb, [
        (H(!0), Y(we, null, ct(e.skeletonRowCount, (s) => (H(), Te(Xv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (H(), Y(we, { key: 1 }, [
        C("div", Sb, [
          (H(!0), Y(we, null, ct(e.columns, (s) => (H(), Y("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ce(s.label), 9, kb))), 128))
        ]),
        (H(!0), Y(we, null, ct(e.items, (s) => (H(), Te(wn(e.rowsClickable ? "button" : "div"), J({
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
      ], 64)) : (H(), Y("div", Cb, [
        xe(l.$slots, "empty")
      ]))
    ], 6));
  }
}), xb = {
  key: 1,
  class: "gs-layout-card__description"
}, Eb = {
  key: 0,
  class: "gs-layout-card__actions"
}, Pb = {
  key: 1,
  class: "gs-layout-card__body"
}, Ab = {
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
    const t = e, n = mu(), a = Gl(), i = x(() => [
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
    return (l, o) => (H(), Y("section", J({ class: i.value }, r.value), [
      e.title || e.description || l.$slots.header || l.$slots.actions ? (H(), Y("header", {
        key: 0,
        class: G([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        xe(l.$slots, "header", {}, () => [
          C("div", {
            class: G([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (H(), Te(wn(e.titleTag), {
              key: 0,
              class: G(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: fe(() => [
                Xe(ce(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : ye("", !0),
            e.description ? (H(), Y("p", xb, ce(e.description), 1)) : ye("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (H(), Y("div", Eb, [
          xe(l.$slots, "actions", {}, void 0, !0)
        ])) : ye("", !0)
      ], 2)) : ye("", !0),
      l.$slots.default ? (H(), Y("div", Pb, [
        xe(l.$slots, "default", {}, void 0, !0)
      ])) : ye("", !0),
      l.$slots.footer ? (H(), Y("div", Ab, [
        xe(l.$slots, "footer", {}, void 0, !0)
      ])) : ye("", !0)
    ], 16));
  }
}), Ib = /* @__PURE__ */ Oe(Tb, [["__scopeId", "data-v-184a34e0"]]), Bb = {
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
}, Vb = gu({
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
      greenspark: Bb
    }
  }
});
function Ob(e) {
  e.use(om, { tolgee: rt }).use(Vb);
}
const Lb = {
  GsButton: oh,
  GsAlertBar: ih,
  GsFilter: gg,
  GsMediaCard: Um,
  GsAmountPicker: Lm,
  GsSideSheet: Jm,
  GsEmptyState: rg,
  GsCopyButton: Ts,
  GsCodeBlock: ym,
  GsColorPicker: Sm,
  GsTabs: Sg,
  GsTag: _g,
  GsSelect: Eg,
  GsDivider: Ag,
  GsInput: lu,
  GsDateInput: Zy,
  RulesMixin: ru,
  GsActionButton: ib,
  GsActionCard: Mi,
  GsTooltip: ou,
  GsPresetInput: pb,
  GsSimpleTable: _b,
  GsLayoutCard: Ib
}, Mb = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Ob(e);
    for (const [t, n] of Object.entries(Lb))
      e.component(t, n);
  }
};
export {
  ib as GsActionButton,
  Mi as GsActionCard,
  ih as GsAlertBar,
  Lm as GsAmountPicker,
  oh as GsButton,
  ym as GsCodeBlock,
  Sm as GsColorPicker,
  Ts as GsCopyButton,
  Zy as GsDateInput,
  Ag as GsDivider,
  rg as GsEmptyState,
  gg as GsFilter,
  lu as GsInput,
  Ib as GsLayoutCard,
  Um as GsMediaCard,
  pb as GsPresetInput,
  Eg as GsSelect,
  Jm as GsSideSheet,
  _b as GsSimpleTable,
  Sg as GsTabs,
  _g as GsTag,
  ou as GsTooltip,
  ru as RulesMixin,
  Mb as default
};
