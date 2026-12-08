import { reactive as cn, watchEffect as At, toRef as N, shallowRef as re, capitalize as Ll, Fragment as pe, camelize as Oa, isVNode as tu, Comment as nu, unref as Ce, warn as fi, getCurrentInstance as Vl, inject as xe, computed as E, provide as Qe, ref as Z, defineComponent as Te, h as Pn, onBeforeUnmount as at, watch as oe, readonly as La, onScopeDispose as Ze, effectScope as Va, toRaw as Ie, TransitionGroup as Na, Transition as Qt, createVNode as k, mergeProps as ne, toRefs as iu, createElementVNode as _, normalizeStyle as Q, normalizeClass as z, toValue as Tt, isRef as Yi, onBeforeMount as gn, nextTick as ze, withDirectives as De, vShow as tn, onMounted as It, useId as Ut, onUpdated as au, Text as ru, resolveDynamicComponent as vi, toDisplayString as ye, Teleport as lu, onDeactivated as ou, cloneVNode as su, createTextVNode as Mt, normalizeProps as Nl, guardReactiveProps as Rl, onUnmounted as Ra, createElementBlock as ce, openBlock as Y, createCommentVNode as He, createBlock as We, withCtx as Se, renderSlot as et, withModifiers as fr, createSlots as hi, renderList as Ft, useSlots as Hl, useAttrs as uu } from "vue";
import { createVuetify as cu } from "vuetify";
function $(e, t) {
  return (n) => Object.keys(e).reduce((i, a) => {
    const l = typeof e[a] == "object" && e[a] != null && !Array.isArray(e[a]) ? e[a] : {
      type: e[a]
    };
    return n && a in n ? i[a] = {
      ...l,
      default: n[a]
    } : i[a] = l, t && !i[a].source && (i[a].source = t), i;
  }, {});
}
const ue = $({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Be = typeof window < "u", Ha = Be && "IntersectionObserver" in window, vr = Be && "EyeDropper" in window;
function hr(e, t, n) {
  du(e, t), t.set(e, n);
}
function du(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function gr(e, t, n) {
  return e.set(Ml(e, t), n), n;
}
function Ct(e, t) {
  return e.get(Ml(e, t));
}
function Ml(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Fl(e, t, n) {
  const i = t.length - 1;
  if (i < 0) return e === void 0 ? n : e;
  for (let a = 0; a < i; a++) {
    if (e == null)
      return n;
    e = e[t[a]];
  }
  return e == null || e[t[i]] === void 0 ? n : e[t[i]];
}
function ut(e, t) {
  if (e === t) return !0;
  if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t))
    return !1;
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every((i) => ut(e[i], t[i]));
}
function fu(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Fl(e, t.split("."), n));
}
function dt(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const a = t(e, n);
    return typeof a > "u" ? n : a;
  }
  if (typeof t == "string") return fu(e, t, n);
  if (Array.isArray(t)) return Fl(e, t, n);
  if (typeof t != "function") return n;
  const i = t(e, n);
  return typeof i > "u" ? n : i;
}
function vu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return Array.from({
    length: e
  }, (n, i) => t + i);
}
function te(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "px";
  if (e == null || e === "")
    return;
  const n = Number(e);
  return isNaN(n) ? String(e) : isFinite(n) ? `${n}${t}` : void 0;
}
function Qi(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function mr(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Dl(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const br = Object.freeze({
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
}), hu = Object.freeze({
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
function gi(e, t) {
  const n = {};
  for (const i of t)
    Object.prototype.hasOwnProperty.call(e, i) && (n[i] = e[i]);
  return n;
}
function yr(e, t, n) {
  const i = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  for (const r in e)
    t.some((l) => l instanceof RegExp ? l.test(r) : l === r) ? i[r] = e[r] : a[r] = e[r];
  return [i, a];
}
function nn(e, t) {
  const n = {
    ...e
  };
  return t.forEach((i) => delete n[i]), n;
}
const $l = /^on[^a-z]/, Ul = (e) => $l.test(e), gu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Gl(e) {
  const [t, n] = yr(e, [$l]), i = nn(t, gu), [a, r] = yr(n, ["class", "style", "id", /^data-/]);
  return Object.assign(a, t), Object.assign(r, i), [a, r];
}
function tt(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function mu(e, t) {
  let n = 0;
  const i = function() {
    for (var a = arguments.length, r = new Array(a), l = 0; l < a; l++)
      r[l] = arguments[l];
    clearTimeout(n), n = setTimeout(() => e(...r), Ce(t));
  };
  return i.clear = () => {
    clearTimeout(n);
  }, i.immediate = e, i;
}
function Me(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function pr(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function wr(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function bu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  const n = [];
  let i = 0;
  for (; i < e.length; )
    n.push(e.substr(i, t)), i += t;
  return n;
}
function Et() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const i = {};
  for (const a in e)
    i[a] = e[a];
  for (const a in t) {
    const r = e[a], l = t[a];
    if (mr(r) && mr(l)) {
      i[a] = Et(r, l, n);
      continue;
    }
    if (n && Array.isArray(r) && Array.isArray(l)) {
      i[a] = n(r, l);
      continue;
    }
    i[a] = l;
  }
  return i;
}
function jl(e) {
  return e.map((t) => t.type === pe ? jl(t.children) : t).flat();
}
function Kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Kt.cache.has(e)) return Kt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Kt.cache.set(e, t), t;
}
Kt.cache = /* @__PURE__ */ new Map();
function yn(e, t) {
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t))
    return t.map((n) => yn(e, n)).flat(1);
  if (t.suspense)
    return yn(e, t.ssContent);
  if (Array.isArray(t.children))
    return t.children.map((n) => yn(e, n)).flat(1);
  if (t.component) {
    if (Object.getOwnPropertySymbols(t.component.provides).includes(e))
      return [t.component];
    if (t.component.subTree)
      return yn(e, t.component.subTree).flat(1);
  }
  return [];
}
var rn = /* @__PURE__ */ new WeakMap(), Xt = /* @__PURE__ */ new WeakMap();
class yu {
  constructor(t) {
    hr(this, rn, []), hr(this, Xt, 0), this.size = t;
  }
  get isFull() {
    return Ct(rn, this).length === this.size;
  }
  push(t) {
    Ct(rn, this)[Ct(Xt, this)] = t, gr(Xt, this, (Ct(Xt, this) + 1) % this.size);
  }
  values() {
    return Ct(rn, this).slice(Ct(Xt, this)).concat(Ct(rn, this).slice(0, Ct(Xt, this)));
  }
  clear() {
    Ct(rn, this).length = 0, gr(Xt, this, 0);
  }
}
function pu(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function Ma(e) {
  const t = cn({});
  At(() => {
    const i = e();
    for (const a in i)
      t[a] = i[a];
  }, {
    flush: "sync"
  });
  const n = {};
  for (const i in t)
    n[i] = N(() => t[i]);
  return n;
}
function Zn(e, t) {
  return e.includes(t);
}
function zl(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const qe = () => [Function, Array];
function Sr(e, t) {
  return t = "on" + Ll(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Wl(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  if (Array.isArray(e))
    for (const a of e)
      a(...n);
  else typeof e == "function" && e(...n);
}
function Kn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((i) => `${i}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function ql(e, t, n) {
  let i, a = e.indexOf(document.activeElement);
  const r = t === "next" ? 1 : -1;
  do
    a += r, i = e[a];
  while ((!i || i.offsetParent == null || !((n == null ? void 0 : n(i)) ?? !0)) && a < e.length && a >= 0);
  return i;
}
function wn(e, t) {
  var i, a, r, l;
  const n = Kn(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((i = n[0]) == null || i.focus());
  else if (t === "first")
    (a = n[0]) == null || a.focus();
  else if (t === "last")
    (r = n.at(-1)) == null || r.focus();
  else if (typeof t == "number")
    (l = n[t]) == null || l.focus();
  else {
    const o = ql(n, t);
    o ? o.focus() : wn(e, t === "next" ? "first" : "last");
  }
}
function Yn(e, t) {
  if (!(Be && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function Xl(e) {
  return e.some((t) => tu(t) ? t.type === nu ? !1 : t.type !== pe || Xl(t.children) : !0) ? e : null;
}
function wu(e, t) {
  if (!Be || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Su(e, t) {
  const n = e.clientX, i = e.clientY, a = t.getBoundingClientRect(), r = a.left, l = a.top, o = a.right, s = a.bottom;
  return n >= r && n <= o && i >= l && i <= s;
}
function Ji() {
  const e = re(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Dl(e.value)
  }), t;
}
function Cr(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function Zl(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Cu(e) {
  const t = {};
  for (const n in e)
    t[Oa(n)] = e[n];
  return t;
}
const Kl = ["top", "bottom"], _u = ["start", "end", "left", "right"];
function ea(e, t) {
  let [n, i] = e.split(" ");
  return i || (i = Zn(Kl, n) ? "start" : Zn(_u, n) ? "top" : "center"), {
    side: _r(n, t),
    align: _r(i, t)
  };
}
function _r(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function Bi(e) {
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
function Oi(e) {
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
function kr(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Er(e) {
  return Zn(Kl, e.side) ? "y" : "x";
}
class vt {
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
function xr(e, t) {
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
function Yl(e) {
  return Array.isArray(e) ? new vt({
    x: e[0],
    y: e[1],
    width: 0,
    height: 0
  }) : e.getBoundingClientRect();
}
function ku(e) {
  if (e === document.documentElement)
    return visualViewport ? new vt({
      x: visualViewport.scale > 1 ? 0 : visualViewport.offsetLeft,
      y: visualViewport.scale > 1 ? 0 : visualViewport.offsetTop,
      width: visualViewport.width * visualViewport.scale,
      height: visualViewport.height * visualViewport.scale
    }) : new vt({
      x: 0,
      y: 0,
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight
    });
  {
    const t = e.getBoundingClientRect();
    return new vt({
      x: t.x,
      y: t.y,
      width: e.clientWidth,
      height: e.clientHeight
    });
  }
}
function Fa(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), i = n.transform;
  if (i) {
    let a, r, l, o, s;
    if (i.startsWith("matrix3d("))
      a = i.slice(9, -1).split(/, /), r = Number(a[0]), l = Number(a[5]), o = Number(a[12]), s = Number(a[13]);
    else if (i.startsWith("matrix("))
      a = i.slice(7, -1).split(/, /), r = Number(a[0]), l = Number(a[3]), o = Number(a[4]), s = Number(a[5]);
    else
      return new vt(t);
    const u = n.transformOrigin, c = t.x - o - (1 - r) * parseFloat(u), d = t.y - s - (1 - l) * parseFloat(u.slice(u.indexOf(" ") + 1)), f = r ? t.width / r : e.offsetWidth + 1, v = l ? t.height / l : e.offsetHeight + 1;
    return new vt({
      x: c,
      y: d,
      width: f,
      height: v
    });
  } else
    return new vt(t);
}
function sn(e, t, n) {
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
const Un = /* @__PURE__ */ new WeakMap();
function Eu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Ul(n)) {
      const i = zl(n), a = Un.get(e);
      if (t[n] == null)
        a == null || a.forEach((r) => {
          const [l, o] = r;
          l === i && (e.removeEventListener(i, o), a.delete(r));
        });
      else if (!a || ![...a].some((r) => r[0] === i && r[1] === t[n])) {
        e.addEventListener(i, t[n]);
        const r = a || /* @__PURE__ */ new Set();
        r.add([i, t[n]]), Un.has(e) || Un.set(e, r);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function xu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Ul(n)) {
      const i = zl(n), a = Un.get(e);
      a == null || a.forEach((r) => {
        const [l, o] = r;
        l === i && (e.removeEventListener(i, o), a.delete(r));
      });
    } else
      e.removeAttribute(n);
  });
}
const ln = 2.4, Pr = 0.2126729, Ar = 0.7151522, Tr = 0.072175, Pu = 0.55, Au = 0.58, Tu = 0.57, Iu = 0.62, Hn = 0.03, Ir = 1.45, Bu = 5e-4, Ou = 1.25, Lu = 1.25, Vu = 0.078, Br = 12.82051282051282, Mn = 0.06, Nu = 1e-3;
function Or(e, t) {
  const n = (e.r / 255) ** ln, i = (e.g / 255) ** ln, a = (e.b / 255) ** ln, r = (t.r / 255) ** ln, l = (t.g / 255) ** ln, o = (t.b / 255) ** ln;
  let s = n * Pr + i * Ar + a * Tr, u = r * Pr + l * Ar + o * Tr;
  if (s <= Hn && (s += (Hn - s) ** Ir), u <= Hn && (u += (Hn - u) ** Ir), Math.abs(u - s) < Bu) return 0;
  let c;
  if (u > s) {
    const d = (u ** Pu - s ** Au) * Ou;
    c = d < Nu ? 0 : d < Vu ? d - d * Br * Mn : d - Mn;
  } else {
    const d = (u ** Iu - s ** Tu) * Lu;
    c = d > -1e-3 ? 0 : d > -0.078 ? d - d * Br * Mn : d + Mn;
  }
  return c * 100;
}
function Dt(e) {
  fi(`Vuetify: ${e}`);
}
function Ql(e) {
  fi(`Vuetify error: ${e}`);
}
function Ru(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, fi(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Hu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], Mu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Fu(e) {
  let {
    r: t,
    g: n,
    b: i
  } = e;
  const a = [0, 0, 0], r = Mu, l = Hu;
  t = r(t / 255), n = r(n / 255), i = r(i / 255);
  for (let o = 0; o < 3; ++o)
    a[o] = l[o][0] * t + l[o][1] * n + l[o][2] * i;
  return a;
}
function ta(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Du(e) {
  return ta(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Lr = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, $u = {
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
  hsl: (e, t, n, i) => Vr({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsla: (e, t, n, i) => Vr({
    h: e,
    s: t,
    l: n,
    a: i
  }),
  hsv: (e, t, n, i) => ht({
    h: e,
    s: t,
    v: n,
    a: i
  }),
  hsva: (e, t, n, i) => ht({
    h: e,
    s: t,
    v: n,
    a: i
  })
};
function xt(e) {
  if (typeof e == "number")
    return (isNaN(e) || e < 0 || e > 16777215) && Dt(`'${e}' is not a valid hex color`), {
      r: (e & 16711680) >> 16,
      g: (e & 65280) >> 8,
      b: e & 255
    };
  if (typeof e == "string" && Lr.test(e)) {
    const {
      groups: t
    } = e.match(Lr), {
      fn: n,
      values: i
    } = t, a = i.split(/,\s*|\s*\/\s*|\s+/).map((r, l) => r.endsWith("%") || // unitless slv are %
    l > 0 && l < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(r) / 100 : parseFloat(r));
    return $u[n](...a);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((i) => i + i).join("") : [6, 8].includes(t.length) || Dt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Dt(`'${e}' is not a valid hex(a) color`), to(t);
  } else if (typeof e == "object") {
    if (Zt(e, ["r", "g", "b"]))
      return e;
    if (Zt(e, ["h", "s", "l"]))
      return ht(Da(e));
    if (Zt(e, ["h", "s", "v"]))
      return ht(e);
  }
  throw new TypeError(`Invalid color: ${e == null ? e : String(e) || e.constructor.name}
Expected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function ht(e) {
  const {
    h: t,
    s: n,
    v: i,
    a
  } = e, r = (o) => {
    const s = (o + t / 60) % 6;
    return i - i * n * Math.max(Math.min(s, 4 - s, 1), 0);
  }, l = [r(5), r(3), r(1)].map((o) => Math.round(o * 255));
  return {
    r: l[0],
    g: l[1],
    b: l[2],
    a
  };
}
function Vr(e) {
  return ht(Da(e));
}
function An(e) {
  if (!e) return {
    h: 0,
    s: 1,
    v: 1,
    a: 1
  };
  const t = e.r / 255, n = e.g / 255, i = e.b / 255, a = Math.max(t, n, i), r = Math.min(t, n, i);
  let l = 0;
  a !== r && (a === t ? l = 60 * (0 + (n - i) / (a - r)) : a === n ? l = 60 * (2 + (i - t) / (a - r)) : a === i && (l = 60 * (4 + (t - n) / (a - r)))), l < 0 && (l = l + 360);
  const o = a === 0 ? 0 : (a - r) / a, s = [l, o, a];
  return {
    h: s[0],
    s: s[1],
    v: s[2],
    a: e.a
  };
}
function na(e) {
  const {
    h: t,
    s: n,
    v: i,
    a
  } = e, r = i - i * n / 2, l = r === 1 || r === 0 ? 0 : (i - r) / Math.min(r, 1 - r);
  return {
    h: t,
    s: l,
    l: r,
    a
  };
}
function Da(e) {
  const {
    h: t,
    s: n,
    l: i,
    a
  } = e, r = i + n * Math.min(i, 1 - i), l = r === 0 ? 0 : 2 - 2 * i / r;
  return {
    h: t,
    s: l,
    v: r,
    a
  };
}
function Jl(e) {
  let {
    r: t,
    g: n,
    b: i,
    a
  } = e;
  return a === void 0 ? `rgb(${t}, ${n}, ${i})` : `rgba(${t}, ${n}, ${i}, ${a})`;
}
function eo(e) {
  return Jl(ht(e));
}
function Fn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function Uu(e) {
  let {
    r: t,
    g: n,
    b: i,
    a
  } = e;
  return `#${[Fn(t), Fn(n), Fn(i), a !== void 0 ? Fn(Math.round(a * 255)) : ""].join("")}`;
}
function to(e) {
  e = ju(e);
  let [t, n, i, a] = bu(e, 2).map((r) => parseInt(r, 16));
  return a = a === void 0 ? a : a / 255, {
    r: t,
    g: n,
    b: i,
    a
  };
}
function Gu(e) {
  const t = to(e);
  return An(t);
}
function no(e) {
  return Uu(ht(e));
}
function ju(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = wr(wr(e, 6), 8, "F")), e;
}
function Nr(e) {
  const t = xt(e);
  return Fu(t)[1];
}
function zu(e, t) {
  const n = Nr(e), i = Nr(t), a = Math.max(n, i), r = Math.min(n, i);
  return (a + 0.05) / (r + 0.05);
}
function Wu(e) {
  const t = Math.abs(Or(xt(0), xt(e)));
  return Math.abs(Or(xt(16777215), xt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Le(e, t) {
  const n = Vl();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function bt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Le(e).type;
  return Kt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function qu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Le("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const Qn = Symbol.for("vuetify:defaults");
function $a() {
  const e = xe(Qn);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function an(e, t) {
  const n = $a(), i = Z(e), a = E(() => {
    if (Ce(t == null ? void 0 : t.disabled)) return n.value;
    const l = Ce(t == null ? void 0 : t.scoped), o = Ce(t == null ? void 0 : t.reset), s = Ce(t == null ? void 0 : t.root);
    if (i.value == null && !(l || o || s)) return n.value;
    let u = Et(i.value, {
      prev: n.value
    });
    if (l) return u;
    if (o || s) {
      const c = Number(o || 1 / 0);
      for (let d = 0; d <= c && !(!u || !("prev" in u)); d++)
        u = u.prev;
      return u && typeof s == "string" && s in u && (u = Et(Et(u, {
        prev: u
      }), u[s])), u;
    }
    return u.prev ? Et(u.prev, u) : u;
  });
  return Qe(Qn, a), a;
}
function Xu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Kt(t)] < "u");
}
function Zu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : $a();
  const i = Le("useDefaults");
  if (t = t ?? i.type.name ?? i.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const a = E(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), r = new Proxy(e, {
    get(s, u) {
      var v, m, g, b;
      const c = Reflect.get(s, u);
      if (u === "class" || u === "style")
        return [(v = a.value) == null ? void 0 : v[u], c].filter((h) => h != null);
      if (Xu(i.vnode, u)) return c;
      const d = (m = a.value) == null ? void 0 : m[u];
      if (d !== void 0) return d;
      const f = (b = (g = n.value) == null ? void 0 : g.global) == null ? void 0 : b[u];
      return f !== void 0 ? f : c;
    }
  }), l = re();
  At(() => {
    if (a.value) {
      const s = Object.entries(a.value).filter((u) => {
        let [c] = u;
        return c.startsWith(c[0].toUpperCase());
      });
      l.value = s.length ? Object.fromEntries(s) : void 0;
    } else
      l.value = void 0;
  });
  function o() {
    const s = qu(Qn, i);
    Qe(Qn, E(() => l.value ? Et((s == null ? void 0 : s.value) ?? {}, l.value) : s == null ? void 0 : s.value));
  }
  return {
    props: r,
    provideSubDefaults: o
  };
}
function yt(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Dt("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = $(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(i) {
      return gi(i, t);
    }, e.props._as = String, e.setup = function(i, a) {
      const r = $a();
      if (!r.value) return e._setup(i, a);
      const {
        props: l,
        provideSubDefaults: o
      } = Zu(i, i._as ?? e.name, r), s = e._setup(l, a);
      return o(), s;
    };
  }
  return e;
}
function J() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? yt : Te)(t);
}
function Ua(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return J()({
    name: n ?? Ll(Oa(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...ue()
    },
    setup(i, a) {
      let {
        slots: r
      } = a;
      return () => {
        var l;
        return Pn(i.tag, {
          class: [e, i.class],
          style: i.style
        }, (l = r.default) == null ? void 0 : l.call(r));
      };
    }
  });
}
function io(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const Jn = "cubic-bezier(0.4, 0, 0.2, 1)", Ku = "cubic-bezier(0.0, 0, 0.2, 1)", Yu = "cubic-bezier(0.4, 0, 1, 1)";
function ao(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? Qu(e) : Ga(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function ei(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Ga(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Ga(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function Qu(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function Ju(e) {
  for (; e; ) {
    if (window.getComputedStyle(e).position === "fixed")
      return !0;
    e = e.offsetParent;
  }
  return !1;
}
function ie(e) {
  const t = Le("useRender");
  t.render = e;
}
function dn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = Ji(), i = Z();
  if (Be) {
    const a = new ResizeObserver((r) => {
      e == null || e(r, a), r.length && (t === "content" ? i.value = r[0].contentRect : i.value = r[0].target.getBoundingClientRect());
    });
    at(() => {
      a.disconnect();
    }), oe(() => n.el, (r, l) => {
      l && (a.unobserve(l), i.value = void 0), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: La(i)
  };
}
function Jt(e, t) {
  let n;
  function i() {
    n = Va(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), i();
    }) : t());
  }
  oe(e, (a) => {
    a && !n ? i() : a || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Ze(() => {
    n == null || n.stop();
  });
}
function Ae(e, t, n) {
  let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const r = Le("useProxiedModel"), l = Z(e[t] !== void 0 ? e[t] : n), o = Kt(t), u = o !== t ? E(() => {
    var d, f, v, m;
    return e[t], !!(((d = r.vnode.props) != null && d.hasOwnProperty(t) || (f = r.vnode.props) != null && f.hasOwnProperty(o)) && ((v = r.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = r.vnode.props) != null && m.hasOwnProperty(`onUpdate:${o}`)));
  }) : E(() => {
    var d, f;
    return e[t], !!((d = r.vnode.props) != null && d.hasOwnProperty(t) && ((f = r.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  Jt(() => !u.value, () => {
    oe(() => e[t], (d) => {
      l.value = d;
    });
  });
  const c = E({
    get() {
      const d = e[t];
      return i(u.value ? d : l.value);
    },
    set(d) {
      const f = a(d), v = Ie(u.value ? e[t] : l.value);
      v === f || i(v) === d || (l.value = f, r == null || r.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : l.value
  }), c;
}
const ro = Symbol.for("vuetify:locale");
function mi() {
  const e = xe(ro);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function rt() {
  const e = xe(ro);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const ia = Symbol.for("vuetify:theme"), Ve = $({
  theme: String
}, "theme");
function Ue(e) {
  Le("provideTheme");
  const t = xe(ia, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = N(() => e.theme ?? t.name.value), i = N(() => t.themes.value[n.value]), a = N(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), r = {
    ...t,
    name: n,
    current: i,
    themeClasses: a
  };
  return Qe(ia, r), r;
}
function ec() {
  Le("useTheme");
  const e = xe(ia, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const Re = $({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), tc = $({
  disabled: Boolean,
  group: Boolean,
  hideOnLeave: Boolean,
  leaveAbsolute: Boolean,
  mode: String,
  origin: String
}, "transition");
function Je(e, t, n) {
  return J()({
    name: e,
    props: tc({
      mode: n,
      origin: t
    }),
    setup(i, a) {
      let {
        slots: r
      } = a;
      const l = {
        onBeforeEnter(o) {
          i.origin && (o.style.transformOrigin = i.origin);
        },
        onLeave(o) {
          if (i.leaveAbsolute) {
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
          i.hideOnLeave && o.style.setProperty("display", "none", "important");
        },
        onAfterLeave(o) {
          if (i.leaveAbsolute && (o != null && o._transitionInitialStyles)) {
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
        const o = i.group ? Na : Qt;
        return Pn(o, {
          name: i.disabled ? "" : e,
          css: !i.disabled,
          ...i.group ? void 0 : {
            mode: i.mode
          },
          ...i.disabled ? {} : l
        }, r.default);
      };
    }
  });
}
function lo(e, t) {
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
    setup(i, a) {
      let {
        slots: r
      } = a;
      const l = i.group ? Na : Qt;
      return () => Pn(l, {
        name: i.disabled ? "" : e,
        css: !i.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...i.disabled ? {} : t
      }, r.default);
    }
  });
}
function oo() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", i = Oa(`offset-${n}`);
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
      const s = `${l[i]}px`;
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
      }, l.style.overflow = "hidden", l.style[n] = `${l[i]}px`, l.offsetHeight, requestAnimationFrame(() => l.style[n] = "0");
    },
    onAfterLeave: a,
    onLeaveCancelled: a
  };
  function a(l) {
    e && l._parent && l._parent.classList.remove(e), r(l);
  }
  function r(l) {
    if (!l._initialStyle) return;
    const o = l._initialStyle[n];
    l.style.overflow = l._initialStyle.overflow, o != null && (l.style[n] = o), delete l._initialStyle;
  }
}
const nc = $({
  target: [Object, Array]
}, "v-dialog-transition"), Li = /* @__PURE__ */ new WeakMap(), so = J()({
  name: "VDialogTransition",
  props: nc(),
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
        const l = Hr(e.target, a), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        Li.set(a, l);
        const f = sn(a, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Ku
        });
        (v = Rr(a)) == null || v.forEach((m) => {
          sn(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: Jn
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
        let l;
        !Li.has(a) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? l = Hr(e.target, a) : l = Li.get(a);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = l;
        sn(a, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: Yu
        }).finished.then(() => r()), (v = Rr(a)) == null || v.forEach((m) => {
          sn(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: Jn
          });
        });
      },
      onAfterLeave(a) {
        a.style.removeProperty("pointer-events");
      }
    };
    return () => e.target ? k(Qt, ne({
      name: "dialog-transition"
    }, i, {
      css: !1
    }), n) : k(Qt, {
      name: "dialog-transition"
    }, n);
  }
});
function Rr(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function Hr(e, t) {
  const n = Yl(e), i = Fa(t), [a, r] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [l, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = n.left + n.width / 2;
  l === "left" || o === "left" ? s -= n.width / 2 : (l === "right" || o === "right") && (s += n.width / 2);
  let u = n.top + n.height / 2;
  l === "top" || o === "top" ? u -= n.height / 2 : (l === "bottom" || o === "bottom") && (u += n.height / 2);
  const c = n.width / i.width, d = n.height / i.height, f = Math.max(1, c, d), v = c / f || 0, m = d / f || 0, g = i.width * i.height / (window.innerWidth * window.innerHeight), b = g > 0.12 ? Math.min(1.5, (g - 0.12) * 10 + 1) : 1;
  return {
    x: s - (a + i.left),
    y: u - (r + i.top),
    sx: v,
    sy: m,
    speed: b
  };
}
Je("fab-transition", "center center", "out-in");
Je("dialog-bottom-transition");
Je("dialog-top-transition");
const Mr = Je("fade-transition"), ic = Je("scale-transition");
Je("scroll-x-transition");
Je("scroll-x-reverse-transition");
Je("scroll-y-transition");
Je("scroll-y-reverse-transition");
Je("slide-x-transition");
Je("slide-x-reverse-transition");
const uo = Je("slide-y-transition");
Je("slide-y-reverse-transition");
const ac = lo("expand-transition", oo()), co = lo("expand-x-transition", oo("", !0)), rc = $({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Ne = J(!1)({
  name: "VDefaultsProvider",
  props: rc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      defaults: i,
      disabled: a,
      reset: r,
      root: l,
      scoped: o
    } = iu(e);
    return an(i, {
      reset: r,
      root: l,
      scoped: o,
      disabled: a
    }), () => {
      var s;
      return (s = n.default) == null ? void 0 : s.call(n);
    };
  }
}), pt = $({
  height: [Number, String],
  maxHeight: [Number, String],
  maxWidth: [Number, String],
  minHeight: [Number, String],
  minWidth: [Number, String],
  width: [Number, String]
}, "dimension");
function wt(e) {
  return {
    dimensionStyles: E(() => {
      const n = {}, i = te(e.height), a = te(e.maxHeight), r = te(e.maxWidth), l = te(e.minHeight), o = te(e.minWidth), s = te(e.width);
      return i != null && (n.height = i), a != null && (n.maxHeight = a), r != null && (n.maxWidth = r), l != null && (n.minHeight = l), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function lc(e) {
  return {
    aspectStyles: E(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const fo = $({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...ue(),
  ...pt()
}, "VResponsive"), Fr = J()({
  name: "VResponsive",
  props: fo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: i
    } = lc(e), {
      dimensionStyles: a
    } = wt(e);
    return ie(() => {
      var r;
      return _("div", {
        class: z(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: Q([a.value, e.style])
      }, [_("div", {
        class: "v-responsive__sizer",
        style: Q(i.value)
      }, null), (r = n.additional) == null ? void 0 : r.call(n), n.default && _("div", {
        class: z(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function ja(e) {
  return Ma(() => {
    const t = Tt(e), n = [], i = {};
    if (t.background)
      if (ta(t.background)) {
        if (i.backgroundColor = t.background, !t.text && Du(t.background)) {
          const a = xt(t.background);
          if (a.a == null || a.a === 1) {
            const r = Wu(a);
            i.color = r, i.caretColor = r;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (ta(t.text) ? (i.color = t.text, i.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: i
    };
  });
}
function gt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = ja(() => ({
    text: Tt(e)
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
  } = ja(() => ({
    background: Tt(e)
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
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return {
    roundedClasses: E(() => {
      const i = Yi(e) ? e.value : e.rounded, a = Yi(e) ? e.value : e.tile, r = [];
      if (i === !0 || i === "")
        r.push(`${t}--rounded`);
      else if (typeof i == "string" || i === 0)
        for (const l of String(i).split(" "))
          r.push(`rounded-${l}`);
      else (a || i === !1) && r.push("rounded-0");
      return r;
    })
  };
}
const Tn = $({
  transition: {
    type: null,
    default: "fade-transition",
    validator: (e) => e !== !0
  }
}, "transition"), Rt = (e, t) => {
  let {
    slots: n
  } = t;
  const {
    transition: i,
    disabled: a,
    group: r,
    ...l
  } = e, {
    component: o = r ? Na : Qt,
    ...s
  } = Qi(i) ? i : {};
  let u;
  return Qi(i) ? u = ne(s, JSON.parse(JSON.stringify({
    disabled: a,
    group: r
  })), l) : u = ne({
    name: a || !i ? "" : i
  }, l), Pn(o, u, n);
};
function oc(e, t) {
  if (!Ha) return;
  const n = t.modifiers || {}, i = t.value, {
    handler: a,
    options: r
  } = typeof i == "object" ? i : {
    handler: i,
    options: {}
  }, l = new IntersectionObserver(function() {
    var d;
    let o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], s = arguments.length > 1 ? arguments[1] : void 0;
    const u = (d = e._observe) == null ? void 0 : d[t.instance.$.uid];
    if (!u) return;
    const c = o.some((f) => f.isIntersecting);
    a && (!n.quiet || u.init) && (!n.once || c || u.init) && a(c, o, s), c && n.once ? vo(e, t) : u.init = !0;
  }, r);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: l
  }, l.observe(e);
}
function vo(e, t) {
  var i;
  const n = (i = e._observe) == null ? void 0 : i[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const ti = {
  mounted: oc,
  unmounted: vo
}, sc = $({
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
  ...fo(),
  ...ue(),
  ...lt(),
  ...Tn()
}, "VImg"), ho = J()({
  name: "VImg",
  directives: {
    vIntersect: ti
  },
  props: sc(),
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
      roundedClasses: l
    } = ot(e), o = Le("VImg"), s = re(""), u = Z(), c = re(e.eager ? "loading" : "idle"), d = re(), f = re(), v = E(() => e.src && typeof e.src == "object" ? {
      src: e.src.src,
      srcset: e.srcset || e.src.srcset,
      lazySrc: e.lazySrc || e.src.lazySrc,
      aspect: Number(e.aspectRatio || e.src.aspect || 0)
    } : {
      src: e.src,
      srcset: e.srcset,
      lazySrc: e.lazySrc,
      aspect: Number(e.aspectRatio || 0)
    }), m = E(() => v.value.aspect || d.value / f.value || 0);
    oe(() => e.src, () => {
      g(c.value !== "idle");
    }), oe(m, (C, T) => {
      !C && T && u.value && w(u.value);
    }), gn(() => g());
    function g(C) {
      if (!(e.eager && C) && !(Ha && !C && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const T = new Image();
          T.src = v.value.lazySrc, w(T, null);
        }
        v.value.src && ze(() => {
          var T;
          n("loadstart", ((T = u.value) == null ? void 0 : T.currentSrc) || v.value.src), setTimeout(() => {
            var O;
            if (!o.isUnmounted)
              if ((O = u.value) != null && O.complete) {
                if (u.value.naturalWidth || h(), c.value === "error") return;
                m.value || w(u.value, null), c.value === "loading" && b();
              } else
                m.value || w(u.value), y();
          });
        });
      }
    }
    function b() {
      var C;
      o.isUnmounted || (y(), w(u.value), c.value = "loaded", n("load", ((C = u.value) == null ? void 0 : C.currentSrc) || v.value.src));
    }
    function h() {
      var C;
      o.isUnmounted || (c.value = "error", n("error", ((C = u.value) == null ? void 0 : C.currentSrc) || v.value.src));
    }
    function y() {
      const C = u.value;
      C && (s.value = C.currentSrc || C.src);
    }
    let p = -1;
    at(() => {
      clearTimeout(p);
    });
    function w(C) {
      let T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const O = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: V,
          naturalWidth: M
        } = C;
        V || M ? (d.value = M, f.value = V) : !C.complete && c.value === "loading" && T != null ? p = window.setTimeout(O, T) : (C.currentSrc.endsWith(".svg") || C.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      O();
    }
    const P = N(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), S = () => {
      var O;
      if (!v.value.src || c.value === "idle") return null;
      const C = _("img", {
        class: z(["v-img__img", P.value]),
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
        onLoad: b,
        onError: h
      }, null), T = (O = i.sources) == null ? void 0 : O.call(i);
      return k(Rt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [De(T ? _("picture", {
          class: "v-img__picture"
        }, [T, C]) : C, [[tn, c.value === "loaded"]])]
      });
    }, x = () => k(Rt, {
      transition: e.transition
    }, {
      default: () => [v.value.lazySrc && c.value !== "loaded" && _("img", {
        class: z(["v-img__img", "v-img__img--preload", P.value]),
        style: {
          objectPosition: e.position
        },
        crossorigin: e.crossorigin,
        src: v.value.lazySrc,
        alt: e.alt,
        referrerpolicy: e.referrerpolicy,
        draggable: e.draggable
      }, null)]
    }), A = () => i.placeholder ? k(Rt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !i.error) && _("div", {
        class: "v-img__placeholder"
      }, [i.placeholder()])]
    }) : null, H = () => i.error ? k(Rt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [c.value === "error" && _("div", {
        class: "v-img__error"
      }, [i.error()])]
    }) : null, G = () => e.gradient ? _("div", {
      class: "v-img__gradient",
      style: {
        backgroundImage: `linear-gradient(${e.gradient})`
      }
    }, null) : null, F = re(!1);
    {
      const C = oe(m, (T) => {
        T && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), C());
      });
    }
    return ie(() => {
      const C = Fr.filterProps(e);
      return De(k(Fr, ne({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, a.value, l.value, e.class],
        style: [{
          width: te(e.width === "auto" ? d.value : e.width)
        }, r.value, e.style]
      }, C, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => _(pe, null, [k(S, null, null), k(x, null, null), k(G, null, null), k(A, null, null), k(H, null, null)]),
        default: i.default
      }), [[ti, {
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
}), Gt = $({
  border: [Boolean, Number, String]
}, "border");
function jt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return {
    borderClasses: E(() => {
      const i = e.border;
      return i === !0 || i === "" ? `${t}--border` : typeof i == "string" || i === 0 ? String(i).split(" ").map((a) => `border-${a}`) : [];
    })
  };
}
const Bt = $({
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
function Ot(e) {
  return {
    elevationClasses: N(() => {
      const n = Yi(e) ? e.value : e.elevation;
      return n == null ? [] : [`elevation-${n}`];
    })
  };
}
function uc() {
  const e = re(!1);
  return It(() => {
    window.requestAnimationFrame(() => {
      e.value = !0;
    });
  }), {
    ssrBootStyles: N(() => e.value ? void 0 : {
      transition: "none !important"
    }),
    isBooted: La(e)
  };
}
const cc = [null, "default", "comfortable", "compact"], St = $({
  density: {
    type: String,
    default: "default",
    validator: (e) => cc.includes(e)
  }
}, "density");
function Lt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return {
    densityClasses: N(() => `${t}--density-${e.density}`)
  };
}
const dc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function In(e, t) {
  return _(pe, null, [e && _("span", {
    key: "overlay",
    class: z(`${t}__overlay`)
  }, null), _("span", {
    key: "underlay",
    class: z(`${t}__underlay`)
  }, null)]);
}
const zt = $({
  color: String,
  variant: {
    type: String,
    default: "elevated",
    validator: (e) => dc.includes(e)
  }
}, "variant");
function Bn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  const n = N(() => {
    const {
      variant: r
    } = Tt(e);
    return `${t}--variant-${r}`;
  }), {
    colorClasses: i,
    colorStyles: a
  } = ja(() => {
    const {
      variant: r,
      color: l
    } = Tt(e);
    return {
      [["elevated", "flat"].includes(r) ? "background" : "text"]: l
    };
  });
  return {
    colorClasses: i,
    colorStyles: a,
    variantClasses: n
  };
}
const go = $({
  baseColor: String,
  divided: Boolean,
  ...Gt(),
  ...ue(),
  ...St(),
  ...Bt(),
  ...lt(),
  ...Re(),
  ...Ve(),
  ...zt()
}, "VBtnGroup"), Dr = J()({
  name: "VBtnGroup",
  props: go(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      densityClasses: a
    } = Lt(e), {
      borderClasses: r
    } = jt(e), {
      elevationClasses: l
    } = Ot(e), {
      roundedClasses: o
    } = ot(e);
    an({
      VBtn: {
        height: "auto",
        baseColor: N(() => e.baseColor),
        color: N(() => e.color),
        density: N(() => e.density),
        flat: !0,
        variant: N(() => e.variant)
      }
    }), ie(() => k(e.tag, {
      class: z(["v-btn-group", {
        "v-btn-group--divided": e.divided
      }, i.value, r.value, a.value, l.value, o.value, e.class]),
      style: Q(e.style)
    }, n));
  }
}), za = $({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), mo = $({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function bo(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const i = Le("useGroupItem");
  if (!i)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const a = Ut();
  Qe(Symbol.for(`${t.description}:id`), a);
  const r = xe(t, null);
  if (!r) {
    if (!n) return r;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const l = N(() => e.value), o = E(() => !!(r.disabled.value || e.disabled));
  r.register({
    id: a,
    value: l,
    disabled: o
  }, i), at(() => {
    r.unregister(a);
  });
  const s = E(() => r.isSelected(a)), u = E(() => r.items.value[0].id === a), c = E(() => r.items.value[r.items.value.length - 1].id === a), d = E(() => s.value && [r.selectedClass.value, e.selectedClass]);
  return oe(s, (f) => {
    i.emit("group:selected", {
      value: f
    });
  }, {
    flush: "sync"
  }), {
    id: a,
    isSelected: s,
    isFirst: u,
    isLast: c,
    toggle: () => r.select(a, !s.value),
    select: (f) => r.select(a, f),
    selectedClass: d,
    value: l,
    disabled: o,
    group: r
  };
}
function Wa(e, t) {
  let n = !1;
  const i = cn([]), a = Ae(e, "modelValue", [], (f) => f == null ? [] : yo(i, tt(f)), (f) => {
    const v = vc(i, f);
    return e.multiple ? v : v[0];
  }), r = Le("useGroup");
  function l(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = yn(g, r == null ? void 0 : r.vnode).indexOf(v);
    Ce(m.value) == null && (m.value = h, m.useIndexAsValue = !0), h > -1 ? i.splice(h, 0, m) : i.push(m);
  }
  function o(f) {
    if (n) return;
    s();
    const v = i.findIndex((m) => m.id === f);
    i.splice(v, 1);
  }
  function s() {
    const f = i.find((v) => !v.disabled);
    f && e.mandatory === "force" && !a.value.length && (a.value = [f.id]);
  }
  It(() => {
    s();
  }), at(() => {
    n = !0;
  }), au(() => {
    for (let f = 0; f < i.length; f++)
      i[f].useIndexAsValue && (i[f].value = f);
  });
  function u(f, v) {
    const m = i.find((g) => g.id === f);
    if (!(v && (m != null && m.disabled)))
      if (e.multiple) {
        const g = a.value.slice(), b = g.findIndex((y) => y === f), h = ~b;
        if (v = v ?? !h, h && e.mandatory && g.length <= 1 || !h && e.max != null && g.length + 1 > e.max) return;
        b < 0 && v ? g.push(f) : b >= 0 && !v && g.splice(b, 1), a.value = g;
      } else {
        const g = a.value.includes(f);
        if (e.mandatory && g) return;
        a.value = v ?? !g ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Dt('This method is not supported when using "multiple" prop'), a.value.length) {
      const v = a.value[0], m = i.findIndex((h) => h.id === v);
      let g = (m + f) % i.length, b = i[g];
      for (; b.disabled && g !== m; )
        g = (g + f) % i.length, b = i[g];
      if (b.disabled) return;
      a.value = [i[g].id];
    } else {
      const v = i.find((m) => !m.disabled);
      v && (a.value = [v.id]);
    }
  }
  const d = {
    register: l,
    unregister: o,
    selected: a,
    select: u,
    disabled: N(() => e.disabled),
    prev: () => c(i.length - 1),
    next: () => c(1),
    isSelected: (f) => a.value.includes(f),
    selectedClass: N(() => e.selectedClass),
    items: N(() => i),
    getItemIndex: (f) => fc(i, f)
  };
  return Qe(t, d), d;
}
function fc(e, t) {
  const n = yo(e, [t]);
  return n.length ? e.findIndex((i) => i.id === n[0]) : -1;
}
function yo(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.find((l) => ut(i, l.value)), r = e[i];
    (a == null ? void 0 : a.value) != null ? n.push(a.id) : r != null && n.push(r.id);
  }), n;
}
function vc(e, t) {
  const n = [];
  return t.forEach((i) => {
    const a = e.findIndex((r) => r.id === i);
    if (~a) {
      const r = e[a];
      n.push(r.value != null ? r.value : a);
    }
  }), n;
}
const po = Symbol.for("vuetify:v-btn-toggle"), hc = $({
  ...go(),
  ...za()
}, "VBtnToggle");
J()({
  name: "VBtnToggle",
  props: hc(),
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
      select: l,
      selected: o
    } = Wa(e, po);
    return ie(() => {
      const s = Dr.filterProps(e);
      return k(Dr, ne({
        class: ["v-btn-toggle", e.class]
      }, s, {
        style: e.style
      }), {
        default: () => {
          var u;
          return [(u = n.default) == null ? void 0 : u.call(n, {
            isSelected: i,
            next: a,
            prev: r,
            select: l,
            selected: o
          })];
        }
      });
    }), {
      next: a,
      prev: r,
      select: l
    };
  }
});
const gc = {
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
}, mc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => Pn(pc, {
    ...e,
    class: "mdi"
  })
}, be = [String, Function, Object, Array], bc = Symbol.for("vuetify:icons"), bi = $({
  icon: {
    type: be
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), $r = J()({
  name: "VComponentIcon",
  props: bi(),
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
}), yc = yt({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: bi(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => k(e.tag, ne(n, {
      style: null
    }), {
      default: () => [_("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((i) => Array.isArray(i) ? _("path", {
        d: i[0],
        "fill-opacity": i[1]
      }, null) : _("path", {
        d: i
      }, null)) : _("path", {
        d: e.icon
      }, null)])]
    });
  }
});
yt({
  name: "VLigatureIcon",
  props: bi(),
  setup(e) {
    return () => k(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const pc = yt({
  name: "VClassIcon",
  props: bi(),
  setup(e) {
    return () => k(e.tag, {
      class: z(e.icon)
    }, null);
  }
}), wc = (e) => {
  const t = xe(bc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: E(() => {
      var s;
      const i = Tt(e);
      if (!i) return {
        component: $r
      };
      let a = i;
      if (typeof a == "string" && (a = a.trim(), a.startsWith("$") && (a = (s = t.aliases) == null ? void 0 : s[a.slice(1)])), a || Dt(`Could not find aliased icon "${i}"`), Array.isArray(a))
        return {
          component: yc,
          icon: a
        };
      if (typeof a != "string")
        return {
          component: $r,
          icon: a
        };
      const r = Object.keys(t.sets).find((u) => typeof a == "string" && a.startsWith(`${u}:`)), l = r ? a.slice(r.length + 1) : a;
      return {
        component: t.sets[r ?? t.defaultSet].component,
        icon: l
      };
    })
  };
}, Sc = ["x-small", "small", "default", "large", "x-large"], On = $({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Ln(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return Ma(() => {
    const n = e.size;
    let i, a;
    return Zn(Sc, n) ? i = `${t}--size-${n}` : n && (a = {
      width: te(n),
      height: te(n)
    }), {
      sizeClasses: i,
      sizeStyles: a
    };
  });
}
const Cc = $({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: be,
  opacity: [String, Number],
  ...ue(),
  ...On(),
  ...Re({
    tag: "i"
  }),
  ...Ve()
}, "VIcon"), _e = J()({
  name: "VIcon",
  props: Cc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const a = re(), {
      themeClasses: r
    } = ec(), {
      iconData: l
    } = wc(() => a.value || e.icon), {
      sizeClasses: o
    } = Ln(e), {
      textColorClasses: s,
      textColorStyles: u
    } = gt(() => e.color);
    return ie(() => {
      var f, v;
      const c = (f = i.default) == null ? void 0 : f.call(i);
      c && (a.value = (v = jl(c).filter((m) => m.type === ru && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return k(l.value.component, {
        tag: e.tag,
        icon: l.value.icon,
        class: z(["v-icon", "notranslate", r.value, o.value, s.value, {
          "v-icon--clickable": d,
          "v-icon--disabled": e.disabled,
          "v-icon--start": e.start,
          "v-icon--end": e.end
        }, e.class]),
        style: Q([{
          "--v-icon-opacity": e.opacity
        }, o.value ? void 0 : {
          fontSize: te(e.size),
          height: te(e.size),
          width: te(e.size)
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
function wo(e, t) {
  const n = Z(), i = re(!1);
  if (Ha) {
    const a = new IntersectionObserver((r) => {
      i.value = !!r.find((l) => l.isIntersecting);
    }, t);
    at(() => {
      a.disconnect();
    }), oe(n, (r, l) => {
      l && (a.unobserve(l), i.value = !1), r && a.observe(r);
    }, {
      flush: "post"
    });
  }
  return {
    intersectionRef: n,
    isIntersecting: i
  };
}
const _c = $({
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
  ...ue(),
  ...On(),
  ...Re({
    tag: "div"
  }),
  ...Ve()
}, "VProgressCircular"), So = J()({
  name: "VProgressCircular",
  props: _c(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = 20, a = 2 * Math.PI * i, r = Z(), {
      themeClasses: l
    } = Ue(e), {
      sizeClasses: o,
      sizeStyles: s
    } = Ln(e), {
      textColorClasses: u,
      textColorStyles: c
    } = gt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = gt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = wo(), {
      resizeRef: g,
      contentRect: b
    } = dn(), h = N(() => Me(parseFloat(e.modelValue), 0, 100)), y = N(() => Number(e.width)), p = N(() => s.value ? Number(e.size) : b.value ? b.value.width : Math.max(y.value, 32)), w = N(() => i / (1 - y.value / p.value) * 2), P = N(() => y.value / p.value * w.value), S = N(() => te((100 - h.value) / 100 * a));
    return At(() => {
      v.value = r.value, g.value = r.value;
    }), ie(() => k(e.tag, {
      ref: r,
      class: z(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": m.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, l.value, o.value, u.value, e.class]),
      style: Q([s.value, c.value, e.style]),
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
        class: z(["v-progress-circular__underlay", d.value]),
        style: Q(f.value),
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": P.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": 0
      }, null), _("circle", {
        class: "v-progress-circular__overlay",
        fill: "transparent",
        cx: "50%",
        cy: "50%",
        r: i,
        "stroke-width": P.value,
        "stroke-dasharray": a,
        "stroke-dashoffset": S.value
      }, null)]), n.default && _("div", {
        class: "v-progress-circular__content"
      }, [n.default({
        value: h.value
      })])]
    })), {};
  }
}), Ur = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, yi = $({
  location: String
}, "location");
function pi(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: i
  } = rt();
  return {
    locationStyles: E(() => {
      if (!e.location) return {};
      const {
        side: r,
        align: l
      } = ea(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, i.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return r !== "center" && (t ? s[Ur[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0), l !== "center" ? t ? s[Ur[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0 : (r === "center" ? s.top = s.left = "50%" : s[{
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
const kc = $({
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
  ...ue(),
  ...yi({
    location: "top"
  }),
  ...lt(),
  ...Re(),
  ...Ve()
}, "VProgressLinear"), Ec = J()({
  name: "VProgressLinear",
  props: kc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    var F;
    let {
      slots: n
    } = t;
    const i = Ae(e, "modelValue"), {
      isRtl: a,
      rtlClasses: r
    } = rt(), {
      themeClasses: l
    } = Ue(e), {
      locationStyles: o
    } = pi(e), {
      textColorClasses: s,
      textColorStyles: u
    } = gt(() => e.color), {
      backgroundColorClasses: c,
      backgroundColorStyles: d
    } = Ye(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = Ye(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: m,
      backgroundColorStyles: g
    } = Ye(() => e.color), {
      roundedClasses: b
    } = ot(e), {
      intersectionRef: h,
      isIntersecting: y
    } = wo(), p = E(() => parseFloat(e.max)), w = E(() => parseFloat(e.height)), P = E(() => Me(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), S = E(() => Me(parseFloat(i.value) / p.value * 100, 0, 100)), x = E(() => a.value !== e.reverse), A = E(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), H = Be && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
    function G(C) {
      if (!h.value) return;
      const {
        left: T,
        right: O,
        width: V
      } = h.value.getBoundingClientRect(), M = x.value ? V - C.clientX + (O - V) : C.clientX - T;
      i.value = Math.round(M / V * p.value);
    }
    return ie(() => k(e.tag, {
      ref: h,
      class: z(["v-progress-linear", {
        "v-progress-linear--absolute": e.absolute,
        "v-progress-linear--active": e.active && y.value,
        "v-progress-linear--reverse": x.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, b.value, l.value, r.value, e.class]),
      style: Q([{
        bottom: e.location === "bottom" ? 0 : void 0,
        top: e.location === "top" ? 0 : void 0,
        height: e.active ? te(w.value) : 0,
        "--v-progress-linear-height": te(w.value),
        ...e.absolute ? o.value : {}
      }, e.style]),
      role: "progressbar",
      "aria-hidden": e.active ? "false" : "true",
      "aria-valuemin": "0",
      "aria-valuemax": e.max,
      "aria-valuenow": e.indeterminate ? void 0 : Math.min(parseFloat(i.value), p.value),
      onClick: e.clickable && G
    }, {
      default: () => [e.stream && _("div", {
        key: "stream",
        class: z(["v-progress-linear__stream", s.value]),
        style: {
          ...u.value,
          [x.value ? "left" : "right"]: te(-w.value),
          borderTop: `${te(w.value / 2)} dotted`,
          opacity: parseFloat(e.bufferOpacity),
          top: `calc(50% - ${te(w.value / 4)})`,
          width: te(100 - P.value, "%"),
          "--v-progress-linear-stream-to": te(w.value * (x.value ? 1 : -1))
        }
      }, null), _("div", {
        class: z(["v-progress-linear__background", H ? void 0 : c.value]),
        style: Q([d.value, {
          opacity: parseFloat(e.bgOpacity),
          width: e.stream ? 0 : void 0
        }])
      }, null), _("div", {
        class: z(["v-progress-linear__buffer", H ? void 0 : f.value]),
        style: Q([v.value, {
          opacity: parseFloat(e.bufferOpacity),
          width: te(P.value, "%")
        }])
      }, null), k(Qt, {
        name: A.value
      }, {
        default: () => [e.indeterminate ? _("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((C) => _("div", {
          key: C,
          class: z(["v-progress-linear__indeterminate", C, H ? void 0 : m.value]),
          style: Q(g.value)
        }, null))]) : _("div", {
          class: z(["v-progress-linear__determinate", H ? void 0 : m.value]),
          style: Q([g.value, {
            width: te(S.value, "%")
          }])
        }, null)]
      }), n.default && _("div", {
        class: "v-progress-linear__content"
      }, [n.default({
        value: S.value,
        buffer: P.value
      })])]
    })), {};
  }
}), qa = $({
  loading: [Boolean, String]
}, "loader");
function Xa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return {
    loaderClasses: N(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Co(e, t) {
  var i;
  let {
    slots: n
  } = t;
  return _("div", {
    class: z(`${e.name}__loader`)
  }, [((i = n.default) == null ? void 0 : i.call(n, {
    color: e.color,
    isActive: e.active
  })) || k(Ec, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const xc = ["static", "relative", "fixed", "absolute", "sticky"], Za = $({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => xc.includes(e)
    )
  }
}, "position");
function Ka(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  return {
    positionClasses: N(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Pc() {
  const e = Le("useRoute");
  return E(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Ac() {
  var e, t;
  return (t = (e = Le("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function wi(e, t) {
  var c, d;
  const n = vi("RouterLink"), i = N(() => !!(e.href || e.to)), a = E(() => (i == null ? void 0 : i.value) || Sr(t, "click") || Sr(e, "click"));
  if (typeof n == "string" || !("useLink" in n)) {
    const f = N(() => e.href);
    return {
      isLink: i,
      isClickable: a,
      href: f,
      linkProps: cn({
        href: f
      })
    };
  }
  const r = n.useLink({
    to: N(() => e.to || ""),
    replace: N(() => e.replace)
  }), l = E(() => e.to ? r : void 0), o = Pc(), s = E(() => {
    var f, v, m;
    return l.value ? e.exact ? o.value ? ((m = l.value.isExactActive) == null ? void 0 : m.value) && ut(l.value.route.value.query, o.value.query) : ((v = l.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = l.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), u = E(() => {
    var f;
    return e.to ? (f = l.value) == null ? void 0 : f.route.value.href : e.href;
  });
  return {
    isLink: i,
    isClickable: a,
    isActive: s,
    route: (c = l.value) == null ? void 0 : c.route,
    navigate: (d = l.value) == null ? void 0 : d.navigate,
    href: u,
    linkProps: cn({
      href: u,
      "aria-current": N(() => s.value ? "page" : void 0)
    })
  };
}
const Si = $({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Vi = !1;
function Tc(e, t) {
  let n = !1, i, a;
  Be && (e != null && e.beforeEach) && (ze(() => {
    window.addEventListener("popstate", r), i = e.beforeEach((l, o, s) => {
      Vi ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Vi = !0;
    }), a = e == null ? void 0 : e.afterEach(() => {
      Vi = !1;
    });
  }), Ze(() => {
    window.removeEventListener("popstate", r), i == null || i(), a == null || a();
  }));
  function r(l) {
    var o;
    (o = l.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Ic(e, t) {
  oe(() => {
    var n;
    return (n = e.isActive) == null ? void 0 : n.value;
  }, (n) => {
    e.isLink.value && n && t && ze(() => {
      t(!0);
    });
  }, {
    immediate: !0
  });
}
const aa = Symbol("rippleStop"), Bc = 80;
function Gr(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function ra(e) {
  return e.constructor.name === "TouchEvent";
}
function _o(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Oc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = 0, a = 0;
  if (!_o(e)) {
    const f = t.getBoundingClientRect(), v = ra(e) ? e.touches[e.touches.length - 1] : e;
    i = v.clientX - f.left, a = v.clientY - f.top;
  }
  let r = 0, l = 0.3;
  (d = t._ripple) != null && d.circle ? (l = 0.15, r = t.clientWidth / 2, r = n.center ? r : r + Math.sqrt((i - r) ** 2 + (a - r) ** 2) / 4) : r = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
  const o = `${(t.clientWidth - r * 2) / 2}px`, s = `${(t.clientHeight - r * 2) / 2}px`, u = n.center ? o : `${i - r}px`, c = n.center ? s : `${a - r}px`;
  return {
    radius: r,
    scale: l,
    x: u,
    y: c,
    centerX: o,
    centerY: s
  };
}, ni = {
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
      scale: l,
      x: o,
      y: s,
      centerX: u,
      centerY: c
    } = Oc(e, t, n), d = `${r * 2}px`;
    a.className = "v-ripple__animation", a.style.width = d, a.style.height = d, t.appendChild(i);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), a.classList.add("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--visible"), Gr(a, `translate(${o}, ${s}) scale3d(${l},${l},${l})`), a.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        a.classList.remove("v-ripple__animation--enter"), a.classList.add("v-ripple__animation--in"), Gr(a, `translate(${u}, ${c}) scale3d(1,1,1)`);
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
        var o;
        e.getElementsByClassName("v-ripple__animation").length === 1 && e.dataset.previousPosition && (e.style.position = e.dataset.previousPosition, delete e.dataset.previousPosition), ((o = n.parentNode) == null ? void 0 : o.parentNode) === e && e.removeChild(n.parentNode);
      }, 300);
    }, a);
  }
};
function ko(e) {
  return typeof e > "u" || !!e;
}
function Sn(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[aa])) {
    if (e[aa] = !0, ra(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || _o(e), n._ripple.class && (t.class = n._ripple.class), ra(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        ni.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var i;
        (i = n == null ? void 0 : n._ripple) != null && i.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Bc);
    } else
      ni.show(e, n, t);
  }
}
function jr(e) {
  e[aa] = !0;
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
    }), ni.hide(t);
  }
}
function Eo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let Cn = !1;
function xo(e) {
  !Cn && (e.keyCode === br.enter || e.keyCode === br.space) && (Cn = !0, Sn(e));
}
function Po(e) {
  Cn = !1, Ke(e);
}
function Ao(e) {
  Cn && (Cn = !1, Ke(e));
}
function To(e, t, n) {
  const {
    value: i,
    modifiers: a
  } = t, r = ko(i);
  if (r || ni.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = r, e._ripple.centered = a.center, e._ripple.circle = a.circle, Qi(i) && i.class && (e._ripple.class = i.class), r && !n) {
    if (a.stop) {
      e.addEventListener("touchstart", jr, {
        passive: !0
      }), e.addEventListener("mousedown", jr);
      return;
    }
    e.addEventListener("touchstart", Sn, {
      passive: !0
    }), e.addEventListener("touchend", Ke, {
      passive: !0
    }), e.addEventListener("touchmove", Eo, {
      passive: !0
    }), e.addEventListener("touchcancel", Ke), e.addEventListener("mousedown", Sn), e.addEventListener("mouseup", Ke), e.addEventListener("mouseleave", Ke), e.addEventListener("keydown", xo), e.addEventListener("keyup", Po), e.addEventListener("blur", Ao), e.addEventListener("dragstart", Ke, {
      passive: !0
    });
  } else !r && n && Io(e);
}
function Io(e) {
  e.removeEventListener("mousedown", Sn), e.removeEventListener("touchstart", Sn), e.removeEventListener("touchend", Ke), e.removeEventListener("touchmove", Eo), e.removeEventListener("touchcancel", Ke), e.removeEventListener("mouseup", Ke), e.removeEventListener("mouseleave", Ke), e.removeEventListener("keydown", xo), e.removeEventListener("keyup", Po), e.removeEventListener("dragstart", Ke), e.removeEventListener("blur", Ao);
}
function Lc(e, t) {
  To(e, t, !1);
}
function Vc(e) {
  delete e._ripple, Io(e);
}
function Nc(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = ko(t.oldValue);
  To(e, t, n);
}
const nt = {
  mounted: Lc,
  unmounted: Vc,
  updated: Nc
}, Rc = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: po
  },
  flat: Boolean,
  icon: [Boolean, String, Function, Object],
  prependIcon: be,
  appendIcon: be,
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
  ...ue(),
  ...St(),
  ...pt(),
  ...Bt(),
  ...mo(),
  ...qa(),
  ...yi(),
  ...Za(),
  ...lt(),
  ...Si(),
  ...On(),
  ...Re({
    tag: "button"
  }),
  ...Ve(),
  ...zt({
    variant: "elevated"
  })
}, "VBtn"), Ya = J()({
  name: "VBtn",
  props: Rc(),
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
    } = jt(e), {
      densityClasses: l
    } = Lt(e), {
      dimensionStyles: o
    } = wt(e), {
      elevationClasses: s
    } = Ot(e), {
      loaderClasses: u
    } = Xa(e), {
      locationStyles: c
    } = pi(e), {
      positionClasses: d
    } = Ka(e), {
      roundedClasses: f
    } = ot(e), {
      sizeClasses: v,
      sizeStyles: m
    } = Ln(e), g = bo(e, e.symbol, !1), b = wi(e, n), h = E(() => {
      var F;
      return e.active !== void 0 ? e.active : b.isLink.value ? (F = b.isActive) == null ? void 0 : F.value : g == null ? void 0 : g.isSelected.value;
    }), y = N(() => h.value ? e.activeColor ?? e.color : e.color), p = E(() => {
      var C, T;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!b.isLink.value || ((C = b.isActive) == null ? void 0 : C.value)) || !g || ((T = b.isActive) == null ? void 0 : T.value) ? y.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: w,
      colorStyles: P,
      variantClasses: S
    } = Bn(p), x = E(() => (g == null ? void 0 : g.disabled.value) || e.disabled), A = N(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), H = E(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function G(F) {
      var C;
      x.value || b.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((C = b.navigate) == null || C.call(b, F), g == null || g.toggle());
    }
    return Ic(b, g == null ? void 0 : g.select), ie(() => {
      const F = b.isLink.value ? "a" : e.tag, C = !!(e.prependIcon || i.prepend), T = !!(e.appendIcon || i.append), O = !!(e.icon && e.icon !== !0);
      return De(k(F, ne({
        type: F === "a" ? void 0 : "button",
        class: ["v-btn", g == null ? void 0 : g.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": x.value,
          "v-btn--elevated": A.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, a.value, r.value, w.value, l.value, s.value, u.value, d.value, f.value, v.value, S.value, e.class],
        style: [P.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: x.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: G,
        value: H.value
      }, b.linkProps), {
        default: () => {
          var V;
          return [In(!0, "v-btn"), !e.icon && C && _("span", {
            key: "prepend",
            class: "v-btn__prepend"
          }, [i.prepend ? k(Ne, {
            key: "prepend-defaults",
            disabled: !e.prependIcon,
            defaults: {
              VIcon: {
                icon: e.prependIcon
              }
            }
          }, i.prepend) : k(_e, {
            key: "prepend-icon",
            icon: e.prependIcon
          }, null)]), _("span", {
            class: "v-btn__content",
            "data-no-activator": ""
          }, [!i.default && O ? k(_e, {
            key: "content-icon",
            icon: e.icon
          }, null) : k(Ne, {
            key: "content-defaults",
            disabled: !O,
            defaults: {
              VIcon: {
                icon: e.icon
              }
            }
          }, {
            default: () => {
              var M;
              return [((M = i.default) == null ? void 0 : M.call(i)) ?? ye(e.text)];
            }
          })]), !e.icon && T && _("span", {
            key: "append",
            class: "v-btn__append"
          }, [i.append ? k(Ne, {
            key: "append-defaults",
            disabled: !e.appendIcon,
            defaults: {
              VIcon: {
                icon: e.appendIcon
              }
            }
          }, i.append) : k(_e, {
            key: "append-icon",
            icon: e.appendIcon
          }, null)]), !!e.loading && _("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((V = i.loader) == null ? void 0 : V.call(i)) ?? k(So, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[nt, !x.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: g
    };
  }
}), Hc = $({
  start: Boolean,
  end: Boolean,
  icon: be,
  image: String,
  text: String,
  ...Gt(),
  ...ue(),
  ...St(),
  ...lt(),
  ...On(),
  ...Re(),
  ...Ve(),
  ...zt({
    variant: "flat"
  })
}, "VAvatar"), en = J()({
  name: "VAvatar",
  props: Hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      borderClasses: a
    } = jt(e), {
      colorClasses: r,
      colorStyles: l,
      variantClasses: o
    } = Bn(e), {
      densityClasses: s
    } = Lt(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Ln(e);
    return ie(() => k(e.tag, {
      class: z(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, i.value, a.value, r.value, s.value, u.value, c.value, o.value, e.class]),
      style: Q([l.value, d.value, e.style])
    }, {
      default: () => [n.default ? k(Ne, {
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
      }) : e.image ? k(ho, {
        key: "image",
        src: e.image,
        alt: "",
        cover: !0
      }, null) : e.icon ? k(_e, {
        key: "icon",
        icon: e.icon
      }, null) : e.text, In(!1, "v-avatar")]
    })), {};
  }
}), Mc = $({
  text: String,
  onClick: qe(),
  ...ue(),
  ...Ve()
}, "VLabel"), Qa = J()({
  name: "VLabel",
  props: Mc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => {
      var i;
      return _("label", {
        class: z(["v-label", {
          "v-label--clickable": !!e.onClick
        }, e.class]),
        style: Q(e.style),
        onClick: e.onClick
      }, [e.text, (i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
}), Bo = Symbol.for("vuetify:selection-control-group"), Oo = $({
  color: String,
  disabled: {
    type: Boolean,
    default: null
  },
  defaultsTarget: String,
  error: Boolean,
  id: String,
  inline: Boolean,
  falseIcon: be,
  trueIcon: be,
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
    default: ut
  },
  ...ue(),
  ...St(),
  ...Ve()
}, "SelectionControlGroup"), Fc = $({
  ...Oo({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
J()({
  name: "VSelectionControlGroup",
  props: Fc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Ae(e, "modelValue"), a = Ut(), r = N(() => e.id || `v-selection-control-group-${a}`), l = N(() => e.name || r.value), o = /* @__PURE__ */ new Set();
    return Qe(Bo, {
      modelValue: i,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ze(() => {
          o.delete(s);
        });
      }
    }), an({
      [e.defaultsTarget]: {
        color: N(() => e.color),
        disabled: N(() => e.disabled),
        density: N(() => e.density),
        error: N(() => e.error),
        inline: N(() => e.inline),
        modelValue: i,
        multiple: N(() => !!e.multiple || e.multiple == null && Array.isArray(i.value)),
        name: l,
        falseIcon: N(() => e.falseIcon),
        trueIcon: N(() => e.trueIcon),
        readonly: N(() => e.readonly),
        ripple: N(() => e.ripple),
        type: N(() => e.type),
        valueComparator: N(() => e.valueComparator)
      }
    }), ie(() => {
      var s;
      return _("div", {
        class: z(["v-selection-control-group", {
          "v-selection-control-group--inline": e.inline
        }, e.class]),
        style: Q(e.style),
        role: e.type === "radio" ? "radiogroup" : void 0
      }, [(s = n.default) == null ? void 0 : s.call(n)]);
    }), {};
  }
});
const Lo = $({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...ue(),
  ...Oo()
}, "VSelectionControl");
function Dc(e) {
  const t = xe(Bo, void 0), {
    densityClasses: n
  } = Lt(e), i = Ae(e, "modelValue"), a = E(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), r = E(() => e.falseValue !== void 0 ? e.falseValue : !1), l = E(() => !!e.multiple || e.multiple == null && Array.isArray(i.value)), o = E({
    get() {
      const v = t ? t.modelValue.value : i.value;
      return l.value ? tt(v).some((m) => e.valueComparator(m, a.value)) : e.valueComparator(v, a.value);
    },
    set(v) {
      if (e.readonly) return;
      const m = v ? a.value : r.value;
      let g = m;
      l.value && (g = v ? [...tt(i.value), m] : tt(i.value).filter((b) => !e.valueComparator(b, a.value))), t ? t.modelValue.value = g : i.value = g;
    }
  }), {
    textColorClasses: s,
    textColorStyles: u
  } = gt(() => {
    if (!(e.error || e.disabled))
      return o.value ? e.color : e.baseColor;
  }), {
    backgroundColorClasses: c,
    backgroundColorStyles: d
  } = Ye(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = E(() => o.value ? e.trueIcon : e.falseIcon);
  return {
    group: t,
    densityClasses: n,
    trueValue: a,
    falseValue: r,
    model: o,
    textColorClasses: s,
    textColorStyles: u,
    backgroundColorClasses: c,
    backgroundColorStyles: d,
    icon: f
  };
}
const zr = J()({
  name: "VSelectionControl",
  directives: {
    vRipple: nt
  },
  inheritAttrs: !1,
  props: Lo(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      group: a,
      densityClasses: r,
      icon: l,
      model: o,
      textColorClasses: s,
      textColorStyles: u,
      backgroundColorClasses: c,
      backgroundColorStyles: d,
      trueValue: f
    } = Dc(e), v = Ut(), m = re(!1), g = re(!1), b = Z(), h = N(() => e.id || `input-${v}`), y = N(() => !e.disabled && !e.readonly);
    a == null || a.onForceUpdate(() => {
      b.value && (b.value.checked = o.value);
    });
    function p(x) {
      y.value && (m.value = !0, Yn(x.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function w() {
      m.value = !1, g.value = !1;
    }
    function P(x) {
      x.stopPropagation();
    }
    function S(x) {
      if (!y.value) {
        b.value && (b.value.checked = o.value);
        return;
      }
      e.readonly && a && ze(() => a.forceUpdate()), o.value = x.target.checked;
    }
    return ie(() => {
      var F, C;
      const x = i.label ? i.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [A, H] = Gl(n), G = _("input", ne({
        ref: b,
        checked: o.value,
        disabled: !!e.disabled,
        id: h.value,
        onBlur: w,
        onFocus: p,
        onInput: S,
        "aria-disabled": !!e.disabled,
        "aria-label": e.label,
        type: e.type,
        value: f.value,
        name: e.name,
        "aria-checked": e.type === "checkbox" ? o.value : void 0
      }, H), null);
      return _("div", ne({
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
        class: z(["v-selection-control__wrapper", s.value]),
        style: Q(u.value)
      }, [(F = i.default) == null ? void 0 : F.call(i, {
        backgroundColorClasses: c,
        backgroundColorStyles: d
      }), De(_("div", {
        class: z(["v-selection-control__input"])
      }, [((C = i.input) == null ? void 0 : C.call(i, {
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
      })) ?? _(pe, null, [l.value && k(_e, {
        key: "icon",
        icon: l.value
      }, null), G])]), [[nt, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), x && k(Qa, {
        for: h.value,
        onClick: P
      }, {
        default: () => [x]
      })]);
    }), {
      isFocused: m,
      input: b
    };
  }
}), $c = $({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: be,
    default: "$checkboxIndeterminate"
  },
  ...Lo({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), Uc = J()({
  name: "VCheckboxBtn",
  props: $c(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Ae(e, "indeterminate"), a = Ae(e, "modelValue");
    function r(s) {
      i.value && (i.value = !1);
    }
    const l = N(() => i.value ? e.indeterminateIcon : e.falseIcon), o = N(() => i.value ? e.indeterminateIcon : e.trueIcon);
    return ie(() => {
      const s = nn(zr.filterProps(e), ["modelValue"]);
      return k(zr, ne(s, {
        modelValue: a.value,
        "onUpdate:modelValue": [(u) => a.value = u, r],
        class: ["v-checkbox-btn", e.class],
        style: e.style,
        type: "checkbox",
        falseIcon: l.value,
        trueIcon: o.value,
        "aria-checked": i.value ? "mixed" : void 0
      }), n);
    }), {};
  }
});
function Vo(e) {
  const {
    t
  } = mi();
  function n(i) {
    let {
      name: a,
      color: r,
      ...l
    } = i;
    const o = {
      prepend: "prependAction",
      prependInner: "prependAction",
      append: "appendAction",
      appendInner: "appendAction",
      clear: "clear"
    }[a], s = e[`onClick:${a}`];
    function u(d) {
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), Wl(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return k(_e, ne({
      icon: e[`${a}Icon`],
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
const Gc = $({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...ue(),
  ...Tn({
    transition: {
      component: uo,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), jc = J()({
  name: "VMessages",
  props: Gc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = E(() => tt(e.messages)), {
      textColorClasses: a,
      textColorStyles: r
    } = gt(() => e.color);
    return ie(() => k(Rt, {
      transition: e.transition,
      tag: "div",
      class: z(["v-messages", a.value, e.class]),
      style: Q([r.value, e.style])
    }, {
      default: () => [e.active && i.value.map((l, o) => _("div", {
        class: "v-messages__message",
        key: `${o}-${i.value}`
      }, [n.message ? n.message({
        message: l
      }) : l]))]
    })), {};
  }
}), Ja = $({
  focused: Boolean,
  "onUpdate:focused": qe()
}, "focus");
function er(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  const n = Ae(e, "focused"), i = N(() => ({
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
const zc = Symbol.for("vuetify:form");
function No(e) {
  const t = xe(zc, null);
  return {
    ...t,
    isReadonly: E(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: E(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Wc = Symbol.for("vuetify:rules");
function qc(e) {
  const t = xe(Wc, null);
  return t ? t(e) : N(e);
}
const Xc = $({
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
  ...Ja()
}, "validation");
function Zc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ut();
  const i = Ae(e, "modelValue"), a = E(() => e.validationValue === void 0 ? i.value : e.validationValue), r = No(e), l = qc(() => e.rules), o = Z([]), s = re(!0), u = E(() => !!(tt(i.value === "" ? null : i.value).length || tt(a.value === "" ? null : a.value).length)), c = E(() => {
    var w;
    return (w = e.errorMessages) != null && w.length ? tt(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = E(() => {
    var S;
    let w = (e.validateOn ?? ((S = r.validateOn) == null ? void 0 : S.value)) || "input";
    w === "lazy" && (w = "input lazy"), w === "eager" && (w = "input eager");
    const P = new Set((w == null ? void 0 : w.split(" ")) ?? []);
    return {
      input: P.has("input"),
      blur: P.has("blur") || P.has("input") || P.has("invalid-input"),
      invalidInput: P.has("invalid-input"),
      lazy: P.has("lazy"),
      eager: P.has("eager")
    };
  }), f = E(() => {
    var w;
    return e.error || (w = e.errorMessages) != null && w.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = re(!1), m = E(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: r.isDisabled.value,
    [`${t}--readonly`]: r.isReadonly.value
  })), g = Le("validation"), b = E(() => e.name ?? Ce(n));
  gn(() => {
    var w;
    (w = r.register) == null || w.call(r, {
      id: b.value,
      vm: g,
      validate: p,
      reset: h,
      resetValidation: y
    });
  }), at(() => {
    var w;
    (w = r.unregister) == null || w.call(r, b.value);
  }), It(async () => {
    var w;
    d.value.lazy || await p(!d.value.eager), (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  }), Jt(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    oe(a, () => {
      if (a.value != null)
        p();
      else if (e.focused) {
        const w = oe(() => e.focused, (P) => {
          P || p(), w();
        });
      }
    });
  }), Jt(() => d.value.blur, () => {
    oe(() => e.focused, (w) => {
      w || p();
    });
  }), oe([f, c], () => {
    var w;
    (w = r.update) == null || w.call(r, b.value, f.value, c.value);
  });
  async function h() {
    i.value = null, await ze(), await y();
  }
  async function y() {
    s.value = !0, d.value.lazy ? o.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const P = [];
    v.value = !0;
    for (const S of l.value) {
      if (P.length >= Number(e.maxErrors ?? 1))
        break;
      const A = await (typeof S == "function" ? S : () => S)(a.value);
      if (A !== !0) {
        if (A !== !1 && typeof A != "string") {
          console.warn(`${A} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        P.push(A || "");
      }
    }
    return o.value = P, v.value = !1, s.value = w, o.value;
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
    resetValidation: y,
    validate: p,
    validationClasses: m
  };
}
const tr = $({
  id: String,
  appendIcon: be,
  baseColor: String,
  centerAffix: {
    type: Boolean,
    default: !0
  },
  color: String,
  glow: Boolean,
  iconColor: [Boolean, String],
  prependIcon: be,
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
  ...ue(),
  ...St(),
  ...gi(pt(), ["maxWidth", "minWidth", "width"]),
  ...Ve(),
  ...Xc()
}, "VInput"), ii = J()({
  name: "VInput",
  props: {
    ...tr()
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
    } = Lt(e), {
      dimensionStyles: l
    } = wt(e), {
      themeClasses: o
    } = Ue(e), {
      rtlClasses: s
    } = rt(), {
      InputIcon: u
    } = Vo(e), c = Ut(), d = E(() => e.id || `input-${c}`), f = E(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: h,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: P,
      validate: S,
      validationClasses: x
    } = Zc(e, "v-input", d), A = E(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: h,
      isValid: y,
      isValidating: p,
      reset: w,
      resetValidation: P,
      validate: S
    })), H = N(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), G = N(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? H.value : e.iconColor;
    }), F = E(() => {
      var C;
      return (C = e.errorMessages) != null && C.length || !h.value && v.value.length ? v.value : e.hint && (e.persistentHint || e.focused) ? e.hint : e.messages;
    });
    return ie(() => {
      var M, X, ae, de;
      const C = !!(i.prepend || e.prependIcon), T = !!(i.append || e.appendIcon), O = F.value.length > 0, V = !e.hideDetails || e.hideDetails === "auto" && (O || !!i.details);
      return _("div", {
        class: z(["v-input", `v-input--${e.direction}`, {
          "v-input--center-affix": e.centerAffix,
          "v-input--focused": e.focused,
          "v-input--glow": e.glow,
          "v-input--hide-spin-buttons": e.hideSpinButtons
        }, r.value, o.value, s.value, x.value, e.class]),
        style: Q([l.value, e.style])
      }, [C && _("div", {
        key: "prepend",
        class: "v-input__prepend"
      }, [(M = i.prepend) == null ? void 0 : M.call(i, A.value), e.prependIcon && k(u, {
        key: "prepend-icon",
        name: "prepend",
        color: G.value
      }, null)]), i.default && _("div", {
        class: "v-input__control"
      }, [(X = i.default) == null ? void 0 : X.call(i, A.value)]), T && _("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && k(u, {
        key: "append-icon",
        name: "append",
        color: G.value
      }, null), (ae = i.append) == null ? void 0 : ae.call(i, A.value)]), V && _("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [k(jc, {
        active: O,
        messages: F.value
      }, {
        message: i.message
      }), (de = i.details) == null ? void 0 : de.call(i, A.value)])]);
    }), {
      reset: w,
      resetValidation: P,
      validate: S,
      isValid: y,
      errorMessages: v
    };
  }
}), Kc = Symbol.for("vuetify:display"), Yc = $({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function nr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : bt();
  const n = xe(Kc);
  if (!n) throw new Error("Could not find Vuetify display injection");
  const i = E(() => e.mobile ? !0 : typeof e.mobileBreakpoint == "number" ? n.width.value < e.mobileBreakpoint : e.mobileBreakpoint ? n.width.value < n.thresholds.value[e.mobileBreakpoint] : e.mobile === null ? n.mobile.value : !1), a = N(() => t ? {
    [`${t}--mobile`]: i.value
  } : {});
  return {
    ...n,
    displayClasses: a,
    mobile: i
  };
}
const Qc = Symbol.for("vuetify:goto");
function Jc() {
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
function ed(e) {
  return ir(e) ?? (document.scrollingElement || document.body);
}
function ir(e) {
  return typeof e == "string" ? document.querySelector(e) : Dl(e);
}
function Ni(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let i = ir(e), a = 0;
  for (; i; )
    a += t ? i.offsetLeft : i.offsetTop, i = i.offsetParent;
  return a;
}
async function Wr(e, t, n, i) {
  const a = n ? "scrollLeft" : "scrollTop", r = Et((i == null ? void 0 : i.options) ?? Jc(), t), l = i == null ? void 0 : i.rtl.value, o = (typeof e == "number" ? e : ir(e)) ?? 0, s = r.container === "parent" && o instanceof HTMLElement ? o.parentElement : ed(r.container), u = typeof r.easing == "function" ? r.easing : r.patterns[r.easing];
  if (!u) throw new TypeError(`Easing function "${r.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = Ni(o, n, l);
  else if (c = Ni(o, n, l) - Ni(s, n, l), r.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += r.offset, c = nd(s, c, !!l, !!n);
  const d = s[a] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(g) {
    const h = (g - f) / r.duration, y = Math.floor(d + (c - d) * u(Me(h, 0, 1)));
    if (s[a] = y, h >= 1 && Math.abs(y - s[a]) < 10)
      return v(c);
    if (h > 2)
      return Dt("Scroll target is not reachable"), v(s[a]);
    requestAnimationFrame(m);
  }));
}
function td() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = xe(Qc), {
    isRtl: n
  } = rt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const i = {
    ...t,
    // can be set via VLocaleProvider
    rtl: N(() => t.rtl.value || n.value)
  };
  async function a(r, l) {
    return Wr(r, Et(e, l), !1, i);
  }
  return a.horizontal = async (r, l) => Wr(r, Et(e, l), !0, i), a;
}
function nd(e, t, n, i) {
  const {
    scrollWidth: a,
    scrollHeight: r
  } = e, [l, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return i ? n ? (s = -(a - l), u = 0) : (s = 0, u = a - l) : (s = 0, u = r + -o), Me(t, s, u);
}
function id(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: i,
    isHorizontal: a
  } = e;
  const r = _n(a, n), l = Ro(a, i, n), o = _n(a, t), s = Ho(a, t), u = o * 0.4;
  return l > s ? s - u : l + r < s + o ? s - r + o + u : l;
}
function ad(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: i
  } = e;
  const a = _n(i, n), r = Ho(i, t), l = _n(i, t);
  return r - a / 2 + l / 2;
}
function qr(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function rd(e, t) {
  const n = e ? "clientWidth" : "clientHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Ro(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: i,
    offsetWidth: a,
    scrollWidth: r
  } = n;
  return e ? t ? r - a + i : i : n.scrollTop;
}
function _n(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Ho(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const ld = Symbol.for("vuetify:v-slide-group"), Mo = $({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: ld
  },
  nextIcon: {
    type: be,
    default: "$next"
  },
  prevIcon: {
    type: be,
    default: "$prev"
  },
  showArrows: {
    type: [Boolean, String],
    validator: (e) => typeof e == "boolean" || ["always", "desktop", "mobile"].includes(e)
  },
  ...ue(),
  ...Yc({
    mobile: null
  }),
  ...Re(),
  ...za({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), Xr = J()({
  name: "VSlideGroup",
  props: Mo(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isRtl: i
    } = rt(), {
      displayClasses: a,
      mobile: r
    } = nr(e), l = Wa(e, e.symbol), o = re(!1), s = re(0), u = re(0), c = re(0), d = E(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = dn(), {
      resizeRef: m,
      contentRect: g
    } = dn(), b = td(), h = E(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), y = E(() => l.selected.value.length ? l.items.value.findIndex((B) => B.id === l.selected.value[0]) : -1), p = E(() => l.selected.value.length ? l.items.value.findIndex((B) => B.id === l.selected.value[l.selected.value.length - 1]) : -1);
    if (Be) {
      let B = -1;
      oe(() => [l.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(B), B = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (y.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            P(L, e.centerActive);
          }
        });
      });
    }
    const w = re(!1);
    function P(B, L) {
      let D = 0;
      L ? D = ad({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: B
      }) : D = id({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: i.value,
        selectedElement: B
      }), S(D);
    }
    function S(B) {
      if (!Be || !f.el) return;
      const L = _n(d.value, f.el), D = Ro(d.value, i.value, f.el);
      if (!(qr(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(B - D) < 16)) {
        if (d.value && i.value && f.el) {
          const {
            scrollWidth: W,
            offsetWidth: j
          } = f.el;
          B = W - j - B;
        }
        d.value ? b.horizontal(B, h.value) : b(B, h.value);
      }
    }
    function x(B) {
      const {
        scrollTop: L,
        scrollLeft: D
      } = B.target;
      s.value = d.value ? D : L;
    }
    function A(B) {
      if (w.value = !0, !(!o.value || !m.el)) {
        for (const L of B.composedPath())
          for (const D of m.el.children)
            if (D === L) {
              P(D);
              return;
            }
      }
    }
    function H(B) {
      w.value = !1;
    }
    let G = !1;
    function F(B) {
      var L;
      !G && !w.value && !(B.relatedTarget && ((L = m.el) != null && L.contains(B.relatedTarget))) && V(), G = !1;
    }
    function C() {
      G = !0;
    }
    function T(B) {
      if (!m.el) return;
      function L(D) {
        B.preventDefault(), V(D);
      }
      d.value ? B.key === "ArrowRight" ? L(i.value ? "prev" : "next") : B.key === "ArrowLeft" && L(i.value ? "next" : "prev") : B.key === "ArrowDown" ? L("next") : B.key === "ArrowUp" && L("prev"), B.key === "Home" ? L("first") : B.key === "End" && L("last");
    }
    function O(B, L) {
      if (!B) return;
      let D = B;
      do
        D = D == null ? void 0 : D[L === "next" ? "nextElementSibling" : "previousElementSibling"];
      while (D != null && D.hasAttribute("disabled"));
      return D;
    }
    function V(B) {
      if (!m.el) return;
      let L;
      if (!B)
        L = Kn(m.el)[0];
      else if (B === "next") {
        if (L = O(m.el.querySelector(":focus"), B), !L) return V("first");
      } else if (B === "prev") {
        if (L = O(m.el.querySelector(":focus"), B), !L) return V("last");
      } else B === "first" ? (L = m.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = O(L, "next"))) : B === "last" && (L = m.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = O(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function M(B) {
      const L = d.value && i.value ? -1 : 1, D = (B === "prev" ? -L : L) * u.value;
      let q = s.value + D;
      if (d.value && i.value && f.el) {
        const {
          scrollWidth: W,
          offsetWidth: j
        } = f.el;
        q += W - j;
      }
      S(q);
    }
    const X = E(() => ({
      next: l.next,
      prev: l.prev,
      select: l.select,
      isSelected: l.isSelected
    })), ae = E(() => {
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
    }), de = E(() => Math.abs(s.value) > 1), I = E(() => {
      if (!f.value) return !1;
      const B = qr(d.value, f.el), L = rd(d.value, f.el);
      return B - L - Math.abs(s.value) > 1;
    });
    return ie(() => k(e.tag, {
      class: z(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": ae.value,
        "v-slide-group--is-overflowing": o.value
      }, a.value, e.class]),
      style: Q(e.style),
      tabindex: w.value || l.selected.value.length ? -1 : 0,
      onFocus: F
    }, {
      default: () => {
        var B, L, D;
        return [ae.value && _("div", {
          key: "prev",
          class: z(["v-slide-group__prev", {
            "v-slide-group__prev--disabled": !de.value
          }]),
          onMousedown: C,
          onClick: () => de.value && M("prev")
        }, [((B = n.prev) == null ? void 0 : B.call(n, X.value)) ?? k(Mr, null, {
          default: () => [k(_e, {
            icon: i.value ? e.nextIcon : e.prevIcon
          }, null)]
        })]), _("div", {
          key: "container",
          ref: f,
          class: "v-slide-group__container",
          onScroll: x
        }, [_("div", {
          ref: m,
          class: "v-slide-group__content",
          onFocusin: A,
          onFocusout: H,
          onKeydown: T
        }, [(L = n.default) == null ? void 0 : L.call(n, X.value)])]), ae.value && _("div", {
          key: "next",
          class: z(["v-slide-group__next", {
            "v-slide-group__next--disabled": !I.value
          }]),
          onMousedown: C,
          onClick: () => I.value && M("next")
        }, [((D = n.next) == null ? void 0 : D.call(n, X.value)) ?? k(Mr, null, {
          default: () => [k(_e, {
            icon: i.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: l.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: V,
      hasPrev: de,
      hasNext: I
    };
  }
}), Fo = Symbol.for("vuetify:v-chip-group"), od = $({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: ut
  },
  ...Mo(),
  ...ue(),
  ...za({
    selectedClass: "v-chip--selected"
  }),
  ...Re(),
  ...Ve(),
  ...zt({
    variant: "tonal"
  })
}, "VChipGroup");
J()({
  name: "VChipGroup",
  props: od(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      isSelected: a,
      select: r,
      next: l,
      prev: o,
      selected: s
    } = Wa(e, Fo);
    return an({
      VChip: {
        baseColor: N(() => e.baseColor),
        color: N(() => e.color),
        disabled: N(() => e.disabled),
        filter: N(() => e.filter),
        variant: N(() => e.variant)
      }
    }), ie(() => {
      const u = Xr.filterProps(e);
      return k(Xr, ne(u, {
        class: ["v-chip-group", {
          "v-chip-group--column": e.column
        }, i.value, e.class],
        style: e.style
      }), {
        default: () => {
          var c;
          return [(c = n.default) == null ? void 0 : c.call(n, {
            isSelected: a,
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
const sd = $({
  activeClass: String,
  appendAvatar: String,
  appendIcon: be,
  baseColor: String,
  closable: Boolean,
  closeIcon: {
    type: be,
    default: "$delete"
  },
  closeLabel: {
    type: String,
    default: "$vuetify.close"
  },
  draggable: Boolean,
  filter: Boolean,
  filterIcon: {
    type: be,
    default: "$complete"
  },
  label: Boolean,
  link: {
    type: Boolean,
    default: void 0
  },
  pill: Boolean,
  prependAvatar: String,
  prependIcon: be,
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
  ...Gt(),
  ...ue(),
  ...St(),
  ...Bt(),
  ...mo(),
  ...lt(),
  ...Si(),
  ...On(),
  ...Re({
    tag: "span"
  }),
  ...Ve(),
  ...zt({
    variant: "tonal"
  })
}, "VChip"), ud = J()({
  name: "VChip",
  directives: {
    vRipple: nt
  },
  props: sd(),
  emits: {
    "click:close": (e) => !0,
    "update:modelValue": (e) => !0,
    "group:selected": (e) => !0,
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: i,
      slots: a
    } = t;
    const {
      t: r
    } = mi(), {
      borderClasses: l
    } = jt(e), {
      densityClasses: o
    } = Lt(e), {
      elevationClasses: s
    } = Ot(e), {
      roundedClasses: u
    } = ot(e), {
      sizeClasses: c
    } = Ln(e), {
      themeClasses: d
    } = Ue(e), f = Ae(e, "modelValue"), v = bo(e, Fo, !1), m = wi(e, n), g = N(() => e.link !== !1 && m.isLink.value), b = E(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = N(() => ({
      "aria-label": r(e.closeLabel),
      disabled: e.disabled,
      onClick(x) {
        x.preventDefault(), x.stopPropagation(), f.value = !1, i("click:close", x);
      }
    })), {
      colorClasses: y,
      colorStyles: p,
      variantClasses: w
    } = Bn(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function P(x) {
      var A;
      i("click", x), b.value && ((A = m.navigate) == null || A.call(m, x), v == null || v.toggle());
    }
    function S(x) {
      (x.key === "Enter" || x.key === " ") && (x.preventDefault(), P(x));
    }
    return () => {
      var O;
      const x = m.isLink.value ? "a" : e.tag, A = !!(e.appendIcon || e.appendAvatar), H = !!(A || a.append), G = !!(a.close || e.closable), F = !!(a.filter || e.filter) && v, C = !!(e.prependIcon || e.prependAvatar), T = !!(C || a.prepend);
      return f.value && De(k(x, ne({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": b.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((O = m.isActive) == null ? void 0 : O.value)
        }, d.value, l.value, y.value, o.value, s.value, u.value, c.value, w.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: b.value ? 0 : void 0,
        onClick: P,
        onKeydown: b.value && !g.value && S
      }, m.linkProps), {
        default: () => {
          var V;
          return [In(b.value, "v-chip"), F && k(co, {
            key: "filter"
          }, {
            default: () => [De(_("div", {
              class: "v-chip__filter"
            }, [a.filter ? k(Ne, {
              key: "filter-defaults",
              disabled: !e.filterIcon,
              defaults: {
                VIcon: {
                  icon: e.filterIcon
                }
              }
            }, a.filter) : k(_e, {
              key: "filter-icon",
              icon: e.filterIcon
            }, null)]), [[tn, v.isSelected.value]])]
          }), T && _("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [a.prepend ? k(Ne, {
            key: "prepend-defaults",
            disabled: !C,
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
          }, a.prepend) : _(pe, null, [e.prependIcon && k(_e, {
            key: "prepend-icon",
            icon: e.prependIcon,
            start: !0
          }, null), e.prependAvatar && k(en, {
            key: "prepend-avatar",
            image: e.prependAvatar,
            start: !0
          }, null)])]), _("div", {
            class: "v-chip__content",
            "data-no-activator": ""
          }, [((V = a.default) == null ? void 0 : V.call(a, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ye(e.text)]), H && _("div", {
            key: "append",
            class: "v-chip__append"
          }, [a.append ? k(Ne, {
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
          }, a.append) : _(pe, null, [e.appendIcon && k(_e, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && k(en, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), G && _("button", ne({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [a.close ? k(Ne, {
            key: "close-defaults",
            defaults: {
              VIcon: {
                icon: e.closeIcon,
                size: "x-small"
              }
            }
          }, a.close) : k(_e, {
            key: "close-icon",
            icon: e.closeIcon,
            size: "x-small"
          }, null)])];
        }
      }), [[nt, b.value && e.ripple, null]]);
    };
  }
}), la = Symbol.for("vuetify:list");
function Do() {
  const e = xe(la, {
    hasPrepend: re(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: re(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return Qe(la, t), e;
}
function $o() {
  return xe(la, null);
}
const ar = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: i,
        value: a,
        activated: r
      } = n;
      return i = Ie(i), e && !a && r.size === 1 && r.has(i) || (a ? r.add(i) : r.delete(i)), r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Set();
      if (n != null)
        for (const l of tt(n))
          r = t.activate({
            id: l,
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
}, Uo = (e) => {
  const t = ar(e);
  return {
    activate: (i) => {
      let {
        activated: a,
        id: r,
        ...l
      } = i;
      r = Ie(r);
      const o = a.has(r) ? /* @__PURE__ */ new Set([r]) : /* @__PURE__ */ new Set();
      return t.activate({
        ...l,
        id: r,
        activated: o
      });
    },
    in: (i, a, r) => {
      let l = /* @__PURE__ */ new Set();
      if (i != null) {
        const o = tt(i);
        o.length && (l = t.in(o.slice(0, 1), a, r));
      }
      return l;
    },
    out: (i, a, r) => t.out(i, a, r)
  };
}, cd = (e) => {
  const t = ar(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: l,
        ...o
      } = i;
      return a = Ie(a), l.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, dd = (e) => {
  const t = Uo(e);
  return {
    activate: (i) => {
      let {
        id: a,
        activated: r,
        children: l,
        ...o
      } = i;
      return a = Ie(a), l.has(a) ? r : t.activate({
        id: a,
        activated: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, fd = {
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
      let l = a.get(t);
      for (; l != null; )
        r.add(l), l = a.get(l);
      return r;
    } else
      return i.delete(t), i;
  },
  select: () => null
}, Go = {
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
}, vd = {
  open: Go.open,
  select: (e) => {
    let {
      id: t,
      value: n,
      opened: i,
      parents: a
    } = e;
    if (!n) return i;
    const r = [];
    let l = a.get(t);
    for (; l != null; )
      r.push(l), l = a.get(l);
    return new Set(r);
  }
}, rr = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r
      } = n;
      if (i = Ie(i), e && !a) {
        const l = Array.from(r.entries()).reduce((o, s) => {
          let [u, c] = s;
          return c === "on" && o.push(u), o;
        }, []);
        if (l.length === 1 && l[0] === i) return r;
      }
      return r.set(i, a ? "on" : "off"), r;
    },
    in: (n, i, a) => {
      const r = /* @__PURE__ */ new Map();
      for (const l of n || [])
        t.select({
          id: l,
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
}, jo = (e) => {
  const t = rr(e);
  return {
    select: (i) => {
      let {
        selected: a,
        id: r,
        ...l
      } = i;
      r = Ie(r);
      const o = a.has(r) ? /* @__PURE__ */ new Map([[r, a.get(r)]]) : /* @__PURE__ */ new Map();
      return t.select({
        ...l,
        id: r,
        selected: o
      });
    },
    in: (i, a, r) => i != null && i.length ? t.in(i.slice(0, 1), a, r) : /* @__PURE__ */ new Map(),
    out: (i, a, r) => t.out(i, a, r)
  };
}, hd = (e) => {
  const t = rr(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: l,
        ...o
      } = i;
      return a = Ie(a), l.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, gd = (e) => {
  const t = jo(e);
  return {
    select: (i) => {
      let {
        id: a,
        selected: r,
        children: l,
        ...o
      } = i;
      return a = Ie(a), l.has(a) ? r : t.select({
        id: a,
        selected: r,
        children: l,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, zo = (e) => {
  const t = {
    select: (n) => {
      let {
        id: i,
        value: a,
        selected: r,
        children: l,
        parents: o
      } = n;
      i = Ie(i);
      const s = new Map(r), u = [i];
      for (; u.length; ) {
        const d = u.shift();
        r.set(Ie(d), a ? "on" : "off"), l.has(d) && u.push(...l.get(d));
      }
      let c = Ie(o.get(i));
      for (; c; ) {
        const d = l.get(c), f = d.every((m) => r.get(Ie(m)) === "on"), v = d.every((m) => !r.has(Ie(m)) || r.get(Ie(m)) === "off");
        r.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Ie(o.get(c));
      }
      return e && !a && Array.from(r.entries()).reduce((f, v) => {
        let [m, g] = v;
        return g === "on" && f.push(m), f;
      }, []).length === 0 ? s : r;
    },
    in: (n, i, a) => {
      let r = /* @__PURE__ */ new Map();
      for (const l of n || [])
        r = t.select({
          id: l,
          value: !0,
          selected: r,
          children: i,
          parents: a
        });
      return r;
    },
    out: (n, i) => {
      const a = [];
      for (const [r, l] of n.entries())
        l === "on" && !i.has(r) && a.push(r);
      return a;
    }
  };
  return t;
}, md = (e) => {
  const t = zo(e);
  return {
    select: t.select,
    in: t.in,
    out: (i, a, r) => {
      const l = [];
      for (const [o, s] of i.entries())
        if (s === "on") {
          if (r.has(o)) {
            const u = r.get(o);
            if (i.get(u) === "on") continue;
          }
          l.push(o);
        }
      return l;
    }
  };
}, kn = Symbol.for("vuetify:nested"), Wo = {
  id: re(),
  root: {
    register: () => null,
    unregister: () => null,
    parents: Z(/* @__PURE__ */ new Map()),
    children: Z(/* @__PURE__ */ new Map()),
    open: () => null,
    openOnSelect: () => null,
    activate: () => null,
    select: () => null,
    activatable: Z(!1),
    selectable: Z(!1),
    opened: Z(/* @__PURE__ */ new Set()),
    activated: Z(/* @__PURE__ */ new Set()),
    selected: Z(/* @__PURE__ */ new Map()),
    selectedValues: Z([]),
    getPath: () => []
  }
}, bd = $({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), yd = (e) => {
  let t = !1;
  const n = Z(/* @__PURE__ */ new Map()), i = Z(/* @__PURE__ */ new Map()), a = Ae(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), r = E(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return cd(e.mandatory);
      case "single-leaf":
        return dd(e.mandatory);
      case "independent":
        return ar(e.mandatory);
      case "single-independent":
      default:
        return Uo(e.mandatory);
    }
  }), l = E(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return gd(e.mandatory);
      case "leaf":
        return hd(e.mandatory);
      case "independent":
        return rr(e.mandatory);
      case "single-independent":
        return jo(e.mandatory);
      case "trunk":
        return md(e.mandatory);
      case "classic":
      default:
        return zo(e.mandatory);
    }
  }), o = E(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return vd;
      case "single":
        return fd;
      case "multiple":
      default:
        return Go;
    }
  }), s = Ae(e, "activated", e.activated, (m) => r.value.in(m, n.value, i.value), (m) => r.value.out(m, n.value, i.value)), u = Ae(e, "selected", e.selected, (m) => l.value.in(m, n.value, i.value), (m) => l.value.out(m, n.value, i.value));
  at(() => {
    t = !0;
  });
  function c(m) {
    const g = [];
    let b = m;
    for (; b != null; )
      g.unshift(b), b = i.value.get(b);
    return g;
  }
  const d = Le("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: re(),
    root: {
      opened: a,
      activatable: N(() => e.activatable),
      selectable: N(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: E(() => {
        const m = [];
        for (const [g, b] of u.value.entries())
          b === "on" && m.push(g);
        return m;
      }),
      register: (m, g, b) => {
        if (f.has(m)) {
          const h = c(m).map(String).join(" -> "), y = c(g).concat(m).map(String).join(" -> ");
          Ql(`Multiple nodes with the same ID
	${h}
	${y}`);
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
          n.value.set(g, b.filter((h) => h !== m));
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
        const h = o.value.open({
          id: m,
          value: g,
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        h && (a.value = h);
      },
      openOnSelect: (m, g, b) => {
        const h = o.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          opened: new Set(a.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        h && (a.value = h);
      },
      select: (m, g, b) => {
        d.emit("click:select", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const h = l.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        h && (u.value = h), v.root.openOnSelect(m, g, b);
      },
      activate: (m, g, b) => {
        if (!e.activatable)
          return v.root.select(m, !0, b);
        d.emit("click:activate", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const h = r.value.activate({
          id: m,
          value: g,
          activated: new Set(s.value),
          children: n.value,
          parents: i.value,
          event: b
        });
        if (h.size !== s.value.size)
          s.value = h;
        else {
          for (const y of h)
            if (!s.value.has(y)) {
              s.value = h;
              return;
            }
          for (const y of s.value)
            if (!h.has(y)) {
              s.value = h;
              return;
            }
        }
      },
      children: n,
      parents: i,
      getPath: c
    }
  };
  return Qe(kn, v), v.root;
}, qo = (e, t) => {
  const n = xe(kn, Wo), i = Symbol("nested item"), a = E(() => Tt(e) ?? i), r = {
    ...n,
    id: a,
    open: (l, o) => n.root.open(a.value, l, o),
    openOnSelect: (l, o) => n.root.openOnSelect(a.value, l, o),
    isOpen: E(() => n.root.opened.value.has(a.value)),
    parent: E(() => n.root.parents.value.get(a.value)),
    activate: (l, o) => n.root.activate(a.value, l, o),
    isActivated: E(() => n.root.activated.value.has(Ie(a.value))),
    select: (l, o) => n.root.select(a.value, l, o),
    isSelected: E(() => n.root.selected.value.get(Ie(a.value)) === "on"),
    isIndeterminate: E(() => n.root.selected.value.get(Ie(a.value)) === "indeterminate"),
    isLeaf: E(() => !n.root.children.value.get(a.value)),
    isGroupActivator: n.isGroupActivator
  };
  return gn(() => {
    !n.isGroupActivator && n.root.register(a.value, n.id.value, t);
  }), at(() => {
    !n.isGroupActivator && n.root.unregister(a.value);
  }), t && Qe(kn, r), r;
}, pd = () => {
  const e = xe(kn, Wo);
  Qe(kn, {
    ...e,
    isGroupActivator: !0
  });
}, wd = yt({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return pd(), () => {
      var i;
      return (i = n.default) == null ? void 0 : i.call(n);
    };
  }
}), Sd = $({
  /* @deprecated */
  activeColor: String,
  baseColor: String,
  color: String,
  collapseIcon: {
    type: be,
    default: "$collapse"
  },
  expandIcon: {
    type: be,
    default: "$expand"
  },
  prependIcon: be,
  appendIcon: be,
  fluid: Boolean,
  subgroup: Boolean,
  title: String,
  value: null,
  ...ue(),
  ...Re()
}, "VListGroup"), Zr = J()({
  name: "VListGroup",
  props: Sd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: i,
      open: a,
      id: r
    } = qo(() => e.value, !0), l = E(() => `v-list-group--id-${String(r.value)}`), o = $o(), {
      isBooted: s
    } = uc();
    function u(v) {
      var m;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = v.target) == null ? void 0 : m.tagName) && a(!i.value, v);
    }
    const c = E(() => ({
      onClick: u,
      class: "v-list-group__header",
      id: l.value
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
    return ie(() => k(e.tag, {
      class: z(["v-list-group", {
        "v-list-group--prepend": o == null ? void 0 : o.hasPrepend.value,
        "v-list-group--fluid": e.fluid,
        "v-list-group--subgroup": e.subgroup,
        "v-list-group--open": i.value
      }, e.class]),
      style: Q(e.style)
    }, {
      default: () => [n.activator && k(Ne, {
        defaults: f.value
      }, {
        default: () => [k(wd, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: i.value
          })]
        })]
      }), k(Rt, {
        transition: {
          component: ac
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [De(_("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": l.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[tn, i.value]])];
        }
      })]
    })), {
      isOpen: i
    };
  }
}), Cd = $({
  opacity: [Number, String],
  ...ue(),
  ...Re()
}, "VListItemSubtitle"), _d = J()({
  name: "VListItemSubtitle",
  props: Cd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => k(e.tag, {
      class: z(["v-list-item-subtitle", e.class]),
      style: Q([{
        "--v-list-item-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), kd = Ua("v-list-item-title"), Ed = $({
  active: {
    type: Boolean,
    default: void 0
  },
  activeClass: String,
  /* @deprecated */
  activeColor: String,
  appendAvatar: String,
  appendIcon: be,
  baseColor: String,
  disabled: Boolean,
  lines: [Boolean, String],
  link: {
    type: Boolean,
    default: void 0
  },
  nav: Boolean,
  prependAvatar: String,
  prependIcon: be,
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
  ...Gt(),
  ...ue(),
  ...St(),
  ...pt(),
  ...Bt(),
  ...lt(),
  ...Si(),
  ...Re(),
  ...Ve(),
  ...zt({
    variant: "text"
  })
}, "VListItem"), En = J()({
  name: "VListItem",
  directives: {
    vRipple: nt
  },
  props: Ed(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: i,
      emit: a
    } = t;
    const r = wi(e, n), l = E(() => e.value === void 0 ? r.href.value : e.value), {
      activate: o,
      isActivated: s,
      select: u,
      isOpen: c,
      isSelected: d,
      isIndeterminate: f,
      isGroupActivator: v,
      root: m,
      parent: g,
      openOnSelect: b,
      id: h
    } = qo(l, !1), y = $o(), p = E(() => {
      var q;
      return e.active !== !1 && (e.active || ((q = r.isActive) == null ? void 0 : q.value) || (m.activatable.value ? s.value : d.value));
    }), w = N(() => e.link !== !1 && r.isLink.value), P = E(() => !!y && (m.selectable.value || m.activatable.value || e.value != null)), S = E(() => !e.disabled && e.link !== !1 && (e.link || r.isClickable.value || P.value)), x = N(() => e.rounded || e.nav), A = N(() => e.color ?? e.activeColor), H = N(() => ({
      color: p.value ? A.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    oe(() => {
      var q;
      return (q = r.isActive) == null ? void 0 : q.value;
    }, (q) => {
      q && G();
    }), gn(() => {
      var q;
      (q = r.isActive) != null && q.value && G();
    });
    function G() {
      g.value != null && m.open(g.value, !0), b(!0);
    }
    const {
      themeClasses: F
    } = Ue(e), {
      borderClasses: C
    } = jt(e), {
      colorClasses: T,
      colorStyles: O,
      variantClasses: V
    } = Bn(H), {
      densityClasses: M
    } = Lt(e), {
      dimensionStyles: X
    } = wt(e), {
      elevationClasses: ae
    } = Ot(e), {
      roundedClasses: de
    } = ot(x), I = N(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), B = E(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(q) {
      var W, j;
      a("click", q), !["INPUT", "TEXTAREA"].includes((W = q.target) == null ? void 0 : W.tagName) && S.value && ((j = r.navigate) == null || j.call(r, q), !v && (m.activatable.value ? o(!s.value, q) : (m.selectable.value || e.value != null) && u(!d.value, q)));
    }
    function D(q) {
      const W = q.target;
      ["INPUT", "TEXTAREA"].includes(W.tagName) || (q.key === "Enter" || q.key === " ") && (q.preventDefault(), q.target.dispatchEvent(new MouseEvent("click", q)));
    }
    return ie(() => {
      const q = w.value ? "a" : e.tag, W = i.title || e.title != null, j = i.subtitle || e.subtitle != null, U = !!(e.appendAvatar || e.appendIcon), se = !!(U || i.append), fe = !!(e.prependAvatar || e.prependIcon), Pe = !!(fe || i.prepend);
      return y == null || y.updateHasPrepend(Pe), e.activeColor && Ru("active-color", ["color", "base-color"]), De(k(q, ne({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": S.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Pe && (y == null ? void 0 : y.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, F.value, C.value, T.value, M.value, ae.value, I.value, de.value, V.value, e.class],
        style: [O.value, X.value, e.style],
        tabindex: S.value ? y ? -2 : 0 : void 0,
        "aria-selected": P.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: S.value && !w.value && D
      }, r.linkProps), {
        default: () => {
          var we;
          return [In(S.value || p.value, "v-list-item"), Pe && _("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [i.prepend ? k(Ne, {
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
              return [(ve = i.prepend) == null ? void 0 : ve.call(i, B.value)];
            }
          }) : _(pe, null, [e.prependAvatar && k(en, {
            key: "prepend-avatar",
            density: e.density,
            image: e.prependAvatar
          }, null), e.prependIcon && k(_e, {
            key: "prepend-icon",
            density: e.density,
            icon: e.prependIcon
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)]), _("div", {
            class: "v-list-item__content",
            "data-no-activator": ""
          }, [W && k(kd, {
            key: "title"
          }, {
            default: () => {
              var ve;
              return [((ve = i.title) == null ? void 0 : ve.call(i, {
                title: e.title
              })) ?? ye(e.title)];
            }
          }), j && k(_d, {
            key: "subtitle"
          }, {
            default: () => {
              var ve;
              return [((ve = i.subtitle) == null ? void 0 : ve.call(i, {
                subtitle: e.subtitle
              })) ?? ye(e.subtitle)];
            }
          }), (we = i.default) == null ? void 0 : we.call(i, B.value)]), se && _("div", {
            key: "append",
            class: "v-list-item__append"
          }, [i.append ? k(Ne, {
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
              return [(ve = i.append) == null ? void 0 : ve.call(i, B.value)];
            }
          }) : _(pe, null, [e.appendIcon && k(_e, {
            key: "append-icon",
            density: e.density,
            icon: e.appendIcon
          }, null), e.appendAvatar && k(en, {
            key: "append-avatar",
            density: e.density,
            image: e.appendAvatar
          }, null)]), _("div", {
            class: "v-list-item__spacer"
          }, null)])];
        }
      }), [[nt, S.value && e.ripple]]);
    }), {
      activate: o,
      isActivated: s,
      isGroupActivator: v,
      isSelected: d,
      list: y,
      select: u,
      root: m,
      id: h,
      link: r
    };
  }
}), xd = $({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...ue(),
  ...Re()
}, "VListSubheader"), Pd = J()({
  name: "VListSubheader",
  props: xd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      textColorClasses: i,
      textColorStyles: a
    } = gt(() => e.color);
    return ie(() => {
      const r = !!(n.default || e.title);
      return k(e.tag, {
        class: z(["v-list-subheader", {
          "v-list-subheader--inset": e.inset,
          "v-list-subheader--sticky": e.sticky
        }, i.value, e.class]),
        style: Q([{
          textColorStyles: a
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
}), Ad = $({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...ue(),
  ...Ve()
}, "VDivider"), Td = J()({
  name: "VDivider",
  props: Ad(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = Ue(e), {
      textColorClasses: r,
      textColorStyles: l
    } = gt(() => e.color), o = E(() => {
      const s = {};
      return e.length && (s[e.vertical ? "height" : "width"] = te(e.length)), e.thickness && (s[e.vertical ? "borderRightWidth" : "borderTopWidth"] = te(e.thickness)), s;
    });
    return ie(() => {
      const s = _("hr", {
        class: z([{
          "v-divider": !0,
          "v-divider--inset": e.inset,
          "v-divider--vertical": e.vertical
        }, a.value, r.value, e.class]),
        style: Q([o.value, l.value, {
          "--v-border-opacity": e.opacity
        }, e.style]),
        "aria-orientation": !n.role || n.role === "separator" ? e.vertical ? "vertical" : "horizontal" : void 0,
        role: `${n.role || "separator"}`
      }, null);
      return i.default ? _("div", {
        class: z(["v-divider__wrapper", {
          "v-divider__wrapper--vertical": e.vertical,
          "v-divider__wrapper--inset": e.inset
        }])
      }, [s, _("div", {
        class: "v-divider__content"
      }, [i.default()]), s]) : s;
    }), {};
  }
}), Id = $({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), Xo = J()({
  name: "VListChildren",
  props: Id(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Do(), () => {
      var i, a;
      return ((i = n.default) == null ? void 0 : i.call(n)) ?? ((a = e.items) == null ? void 0 : a.map((r) => {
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
          })) ?? k(Td, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? k(Pd, o, null);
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
        }, d = Zr.filterProps(o);
        return l ? k(Zr, ne({
          value: o == null ? void 0 : o.value
        }, d), {
          activator: (m) => {
            let {
              props: g
            } = m;
            const b = {
              ...o,
              ...g,
              value: e.returnObject ? u : o.value
            };
            return n.header ? n.header({
              props: b
            }) : k(En, b, c);
          },
          default: () => k(Xo, {
            items: l,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : k(En, ne(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), Zo = $({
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
function oa(e, t) {
  const n = dt(t, e.itemTitle, t), i = dt(t, e.itemValue, n), a = dt(t, e.itemChildren), r = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? nn(t, ["children"]) : t : void 0 : dt(t, e.itemProps), l = {
    title: n,
    value: i,
    ...r
  };
  return {
    title: String(l.title ?? ""),
    value: l.value,
    props: l,
    children: Array.isArray(a) ? Ko(e, a) : void 0,
    raw: t
  };
}
function Ko(e, t) {
  const n = gi(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), i = [];
  for (const a of t)
    i.push(oa(n, a));
  return i;
}
function Bd(e) {
  const t = E(() => Ko(e, e.items)), n = E(() => t.value.some((o) => o.value === null)), i = re(/* @__PURE__ */ new Map()), a = re([]);
  At(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (Zl(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    i.value = s, a.value = u;
  });
  function r(o) {
    const s = i.value, u = t.value, c = a.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || ut, g = gi(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), b = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        b.push(oa(g, h));
        continue;
      }
      const y = s.get(h);
      if (v || !y) {
        for (const p of v ? u : c)
          if (m(h, p.value)) {
            b.push(p);
            continue e;
          }
        b.push(oa(g, h));
        continue;
      }
      b.push(...y);
    }
    return b;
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
function Od(e, t) {
  const n = dt(t, e.itemType, "item"), i = Zl(t) ? t : dt(t, e.itemTitle), a = dt(t, e.itemValue, void 0), r = dt(t, e.itemChildren), l = e.itemProps === !0 ? nn(t, ["children"]) : dt(t, e.itemProps), o = {
    title: i,
    value: a,
    ...l
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && r ? Yo(e, r) : void 0,
    raw: t
  };
}
function Yo(e, t) {
  const n = [];
  for (const i of t)
    n.push(Od(e, i));
  return n;
}
function Ld(e) {
  return {
    items: E(() => Yo(e, e.items))
  };
}
const Vd = $({
  baseColor: String,
  /* @deprecated */
  activeColor: String,
  activeClass: String,
  bgColor: String,
  disabled: Boolean,
  expandIcon: be,
  collapseIcon: be,
  lines: {
    type: [Boolean, String],
    default: "one"
  },
  slim: Boolean,
  nav: Boolean,
  "onClick:open": qe(),
  "onClick:select": qe(),
  "onUpdate:opened": qe(),
  ...bd({
    selectStrategy: "single-leaf",
    openStrategy: "list"
  }),
  ...Gt(),
  ...ue(),
  ...St(),
  ...pt(),
  ...Bt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...Zo(),
  ...lt(),
  ...Re(),
  ...Ve(),
  ...zt({
    variant: "text"
  })
}, "VList"), Qo = J()({
  name: "VList",
  props: Vd(),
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
    } = Ld(e), {
      themeClasses: a
    } = Ue(e), {
      backgroundColorClasses: r,
      backgroundColorStyles: l
    } = Ye(() => e.bgColor), {
      borderClasses: o
    } = jt(e), {
      densityClasses: s
    } = Lt(e), {
      dimensionStyles: u
    } = wt(e), {
      elevationClasses: c
    } = Ot(e), {
      roundedClasses: d
    } = ot(e), {
      children: f,
      open: v,
      parents: m,
      select: g,
      getPath: b
    } = yd(e), h = N(() => e.lines ? `v-list--${e.lines}-line` : void 0), y = N(() => e.activeColor), p = N(() => e.baseColor), w = N(() => e.color);
    Do(), an({
      VListGroup: {
        activeColor: y,
        baseColor: p,
        color: w,
        expandIcon: N(() => e.expandIcon),
        collapseIcon: N(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: N(() => e.activeClass),
        activeColor: y,
        baseColor: p,
        color: w,
        density: N(() => e.density),
        disabled: N(() => e.disabled),
        lines: N(() => e.lines),
        nav: N(() => e.nav),
        slim: N(() => e.slim),
        variant: N(() => e.variant)
      }
    });
    const P = re(!1), S = Z();
    function x(T) {
      P.value = !0;
    }
    function A(T) {
      P.value = !1;
    }
    function H(T) {
      var O;
      !P.value && !(T.relatedTarget && ((O = S.value) != null && O.contains(T.relatedTarget))) && C();
    }
    function G(T) {
      const O = T.target;
      if (!(!S.value || ["INPUT", "TEXTAREA"].includes(O.tagName))) {
        if (T.key === "ArrowDown")
          C("next");
        else if (T.key === "ArrowUp")
          C("prev");
        else if (T.key === "Home")
          C("first");
        else if (T.key === "End")
          C("last");
        else
          return;
        T.preventDefault();
      }
    }
    function F(T) {
      P.value = !0;
    }
    function C(T) {
      if (S.value)
        return wn(S.value, T);
    }
    return ie(() => k(e.tag, {
      ref: S,
      class: z(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, a.value, r.value, o.value, s.value, c.value, h.value, d.value, e.class]),
      style: Q([l.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: x,
      onFocusout: A,
      onFocus: H,
      onKeydown: G,
      onMousedown: F
    }, {
      default: () => [k(Xo, {
        items: i.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: g,
      focus: C,
      children: f,
      parents: m,
      getPath: b
    };
  }
});
function Ri(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function Nd(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function Kr(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: i
    } = e, a = i === "left" ? 0 : i === "center" ? t.width / 2 : i === "right" ? t.width : i, r = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return Ri({
      x: a,
      y: r
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: i
    } = e, a = n === "left" ? 0 : n === "right" ? t.width : n, r = i === "top" ? 0 : i === "center" ? t.height / 2 : i === "bottom" ? t.height : i;
    return Ri({
      x: a,
      y: r
    }, t);
  }
  return Ri({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const Jo = {
  static: Md,
  // specific viewport position, usually centered
  connected: Dd
  // connected to a certain element
}, Rd = $({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in Jo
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
  const n = Z({}), i = Z();
  Be && Jt(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    oe(() => e.locationStrategy, o), Ze(() => {
      window.removeEventListener("resize", a), visualViewport == null || visualViewport.removeEventListener("resize", r), visualViewport == null || visualViewport.removeEventListener("scroll", l), i.value = void 0;
    }), window.addEventListener("resize", a, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", r, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", l, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? i.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : i.value = (u = Jo[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
  });
  function a(o) {
    var s;
    (s = i.value) == null || s.call(i, o);
  }
  function r(o) {
    var s;
    (s = i.value) == null || s.call(i, o);
  }
  function l(o) {
    var s;
    (s = i.value) == null || s.call(i, o);
  }
  return {
    contentStyles: n,
    updateLocation: i
  };
}
function Md() {
}
function Fd(e, t) {
  const n = Fa(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function Dd(e, t, n) {
  (Array.isArray(e.target.value) || Ju(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: a,
    preferredOrigin: r
  } = Ma(() => {
    const h = ea(t.location, e.isRtl.value), y = t.origin === "overlap" ? h : t.origin === "auto" ? Bi(h) : ea(t.origin, e.isRtl.value);
    return h.side === y.side && h.align === Oi(y).align ? {
      preferredAnchor: kr(h),
      preferredOrigin: kr(y)
    } : {
      preferredAnchor: h,
      preferredOrigin: y
    };
  }), [l, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((h) => E(() => {
    const y = parseFloat(t[h]);
    return isNaN(y) ? 1 / 0 : y;
  })), c = E(() => {
    if (Array.isArray(t.offset))
      return t.offset;
    if (typeof t.offset == "string") {
      const h = t.offset.split(" ").map(parseFloat);
      return h.length < 2 && h.push(0), h;
    }
    return typeof t.offset == "number" ? [t.offset, 0] : [0, 0];
  });
  let d = !1, f = -1;
  const v = new yu(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((y) => {
      y !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const y = v.values();
      if (ut(y.at(-1), y.at(-3)))
        return;
    }
    const h = b();
    h && v.push(h.flipped);
  });
  oe([e.target, e.contentEl], (h, y) => {
    let [p, w] = h, [P, S] = y;
    P && !Array.isArray(P) && m.unobserve(P), p && !Array.isArray(p) && m.observe(p), S && m.unobserve(S), w && m.observe(w);
  }, {
    immediate: !0
  }), Ze(() => {
    m.disconnect();
  });
  let g = new vt({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  function b() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = Yl(e.target.value));
    const h = Fd(e.contentEl.value, e.isRtl.value), y = ei(e.contentEl.value), p = 12;
    y.length || (y.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const w = y.reduce((T, O) => {
      const V = ku(O);
      return T ? new vt({
        x: Math.max(T.left, V.left),
        y: Math.max(T.top, V.top),
        width: Math.min(T.right, V.right) - Math.max(T.left, V.left),
        height: Math.min(T.bottom, V.bottom) - Math.max(T.top, V.top)
      }) : V;
    }, void 0);
    w.x += p, w.y += p, w.width -= p * 2, w.height -= p * 2;
    let P = {
      anchor: a.value,
      origin: r.value
    };
    function S(T) {
      const O = new vt(h), V = Kr(T.anchor, g), M = Kr(T.origin, O);
      let {
        x: X,
        y: ae
      } = Nd(V, M);
      switch (T.anchor.side) {
        case "top":
          ae -= c.value[0];
          break;
        case "bottom":
          ae += c.value[0];
          break;
        case "left":
          X -= c.value[0];
          break;
        case "right":
          X += c.value[0];
          break;
      }
      switch (T.anchor.align) {
        case "top":
          ae -= c.value[1];
          break;
        case "bottom":
          ae += c.value[1];
          break;
        case "left":
          X -= c.value[1];
          break;
        case "right":
          X += c.value[1];
          break;
      }
      return O.x += X, O.y += ae, O.width = Math.min(O.width, s.value), O.height = Math.min(O.height, u.value), {
        overflows: xr(O, w),
        x: X,
        y: ae
      };
    }
    let x = 0, A = 0;
    const H = {
      x: 0,
      y: 0
    }, G = {
      x: !1,
      y: !1
    };
    let F = -1;
    for (; ; ) {
      if (F++ > 10) {
        Ql("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: T,
        y: O,
        overflows: V
      } = S(P);
      x += T, A += O, h.x += T, h.y += O;
      {
        const M = Er(P.anchor), X = V.x.before || V.x.after, ae = V.y.before || V.y.after;
        let de = !1;
        if (["x", "y"].forEach((I) => {
          if (I === "x" && X && !G.x || I === "y" && ae && !G.y) {
            const B = {
              anchor: {
                ...P.anchor
              },
              origin: {
                ...P.origin
              }
            }, L = I === "x" ? M === "y" ? Oi : Bi : M === "y" ? Bi : Oi;
            B.anchor = L(B.anchor), B.origin = L(B.origin);
            const {
              overflows: D
            } = S(B);
            (D[I].before <= V[I].before && D[I].after <= V[I].after || D[I].before + D[I].after < (V[I].before + V[I].after) / 2) && (P = B, de = G[I] = !0);
          }
        }), de) continue;
      }
      V.x.before && (x += V.x.before, h.x += V.x.before), V.x.after && (x -= V.x.after, h.x -= V.x.after), V.y.before && (A += V.y.before, h.y += V.y.before), V.y.after && (A -= V.y.after, h.y -= V.y.after);
      {
        const M = xr(h, w);
        H.x = w.width - M.x.before - M.x.after, H.y = w.height - M.y.before - M.y.after, x += M.x.before, h.x += M.x.before, A += M.y.before, h.y += M.y.before;
      }
      break;
    }
    const C = Er(P.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${P.anchor.side} ${P.anchor.align}`,
      transformOrigin: `${P.origin.side} ${P.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: te(Hi(A)),
      left: e.isRtl.value ? void 0 : te(Hi(x)),
      right: e.isRtl.value ? te(Hi(-x)) : void 0,
      minWidth: te(C === "y" ? Math.min(l.value, g.width) : l.value),
      maxWidth: te(Yr(Me(H.x, l.value === 1 / 0 ? 0 : l.value, s.value))),
      maxHeight: te(Yr(Me(H.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: H,
      contentBox: h,
      flipped: G
    };
  }
  return oe(() => [a.value, r.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => b()), ze(() => {
    const h = b();
    if (!h) return;
    const {
      available: y,
      contentBox: p
    } = h;
    p.height > y.y && requestAnimationFrame(() => {
      b(), requestAnimationFrame(() => {
        b();
      });
    });
  }), {
    updateLocation: b
  };
}
function Hi(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function Yr(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let sa = !0;
const ai = [];
function $d(e) {
  !sa || ai.length ? (ai.push(e), ua()) : (sa = !1, e(), ua());
}
let Qr = -1;
function ua() {
  cancelAnimationFrame(Qr), Qr = requestAnimationFrame(() => {
    const e = ai.shift();
    e && e(), ai.length ? ua() : sa = !0;
  });
}
const Gn = {
  none: null,
  close: jd,
  block: zd,
  reposition: Wd
}, Ud = $({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in Gn
  }
}, "VOverlay-scroll-strategies");
function Gd(e, t) {
  if (!Be) return;
  let n;
  At(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Va(), await new Promise((i) => setTimeout(i)), n.active && n.run(() => {
      var i;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (i = Gn[e.scrollStrategy]) == null || i.call(Gn, t, e, n);
    }));
  }), Ze(() => {
    n == null || n.stop();
  });
}
function jd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  es(e.targetEl.value ?? e.contentEl.value, t);
}
function zd(e, t) {
  var l;
  const n = (l = e.root.value) == null ? void 0 : l.offsetParent, i = [.../* @__PURE__ */ new Set([...ei(e.targetEl.value, t.contained ? n : void 0), ...ei(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), a = window.innerWidth - document.documentElement.offsetWidth, r = ((o) => Ga(o) && o)(n || document.documentElement);
  r && e.root.value.classList.add("v-overlay--scroll-blocked"), i.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", te(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", te(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", te(a)), o.classList.add("v-overlay-scroll-blocked");
  }), Ze(() => {
    i.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), r && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Wd(e, t, n) {
  let i = !1, a = -1, r = -1;
  function l(o) {
    $d(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), i = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  r = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      es(e.targetEl.value ?? e.contentEl.value, (o) => {
        i ? (cancelAnimationFrame(a), a = requestAnimationFrame(() => {
          a = requestAnimationFrame(() => {
            l(o);
          });
        })) : l(o);
      });
    });
  }), Ze(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(r), cancelAnimationFrame(a);
  });
}
function es(e, t) {
  const n = [document, ...ei(e)];
  n.forEach((i) => {
    i.addEventListener("scroll", t, {
      passive: !0
    });
  }), Ze(() => {
    n.forEach((i) => {
      i.removeEventListener("scroll", t);
    });
  });
}
const ca = Symbol.for("vuetify:v-menu"), qd = $({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Xd(e, t) {
  let n = () => {
  };
  function i(l) {
    n == null || n();
    const o = Number(l ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = wu(o, () => {
        t == null || t(l), s(l);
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
const Zd = $({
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
  ...qd()
}, "VOverlay-activator");
function Kd(e, t) {
  let {
    isActive: n,
    isTop: i,
    contentEl: a
  } = t;
  const r = Le("useActivator"), l = Z();
  let o = !1, s = !1, u = !0;
  const c = E(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = E(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Xd(e, (A) => {
    A === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !i.value) && (n.value !== A && (u = !0), n.value = A);
  }), m = Z(), g = {
    onClick: (A) => {
      A.stopPropagation(), l.value = A.currentTarget || A.target, n.value || (m.value = [A.clientX, A.clientY]), n.value = !n.value;
    },
    onMouseenter: (A) => {
      var H;
      (H = A.sourceCapabilities) != null && H.firesTouchEvents || (o = !0, l.value = A.currentTarget || A.target, f());
    },
    onMouseleave: (A) => {
      o = !1, v();
    },
    onFocus: (A) => {
      Yn(A.target, ":focus-visible") !== !1 && (s = !0, A.stopPropagation(), l.value = A.currentTarget || A.target, f());
    },
    onBlur: (A) => {
      s = !1, A.stopPropagation(), v();
    }
  }, b = E(() => {
    const A = {};
    return d.value && (A.onClick = g.onClick), e.openOnHover && (A.onMouseenter = g.onMouseenter, A.onMouseleave = g.onMouseleave), c.value && (A.onFocus = g.onFocus, A.onBlur = g.onBlur), A;
  }), h = E(() => {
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
      const H = xe(ca, null);
      A.onClick = () => {
        n.value = !1, H == null || H.closeParents();
      };
    }
    return A;
  }), y = E(() => {
    const A = {};
    return e.openOnHover && (A.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, A.onMouseleave = () => {
      o = !1, v();
    }), A;
  });
  oe(i, (A) => {
    var H;
    A && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((H = a.value) != null && H.contains(document.activeElement)) && (n.value = !1);
  }), oe(n, (A) => {
    A || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = Ji();
  At(() => {
    p.value && ze(() => {
      l.value = p.el;
    });
  });
  const w = Ji(), P = E(() => e.target === "cursor" && m.value ? m.value : w.value ? w.el : ts(e.target, r) || l.value), S = E(() => Array.isArray(P.value) ? void 0 : P.value);
  let x;
  return oe(() => !!e.activator, (A) => {
    A && Be ? (x = Va(), x.run(() => {
      Yd(e, r, {
        activatorEl: l,
        activatorEvents: b
      });
    })) : x && x.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ze(() => {
    x == null || x.stop();
  }), {
    activatorEl: l,
    activatorRef: p,
    target: P,
    targetEl: S,
    targetRef: w,
    activatorEvents: b,
    contentEvents: h,
    scrimEvents: y
  };
}
function Yd(e, t, n) {
  let {
    activatorEl: i,
    activatorEvents: a
  } = n;
  oe(() => e.activator, (s, u) => {
    if (u && s !== u) {
      const c = o(u);
      c && l(c);
    }
    s && ze(() => r());
  }, {
    immediate: !0
  }), oe(() => e.activatorProps, () => {
    r();
  }), Ze(() => {
    l();
  });
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Eu(s, ne(a.value, u));
  }
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && xu(s, ne(a.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = ts(s, t);
    return i.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, i.value;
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
function Qd() {
  if (!Be) return re(!1);
  const {
    ssr: e
  } = nr();
  if (e) {
    const t = re(!1);
    return It(() => {
      t.value = !0;
    }), t;
  } else
    return re(!0);
}
const Jd = $({
  eager: Boolean
}, "lazy");
function ef(e, t) {
  const n = re(!1), i = N(() => n.value || e.eager || t.value);
  oe(t, () => n.value = !0);
  function a() {
    e.eager || (n.value = !1);
  }
  return {
    isBooted: n,
    hasContent: i,
    onAfterLeave: a
  };
}
function lr() {
  const t = Le("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const Jr = Symbol.for("vuetify:stack"), bn = cn([]);
function tf(e, t, n) {
  const i = Le("useStack"), a = !n, r = xe(Jr, void 0), l = cn({
    activeChildren: /* @__PURE__ */ new Set()
  });
  Qe(Jr, l);
  const o = re(Number(Tt(t)));
  Jt(e, () => {
    var d;
    const c = (d = bn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Tt(t)), a && bn.push([i.uid, o.value]), r == null || r.activeChildren.add(i.uid), Ze(() => {
      if (a) {
        const f = Ie(bn).findIndex((v) => v[0] === i.uid);
        bn.splice(f, 1);
      }
      r == null || r.activeChildren.delete(i.uid);
    });
  });
  const s = re(!0);
  a && At(() => {
    var d;
    const c = ((d = bn.at(-1)) == null ? void 0 : d[0]) === i.uid;
    setTimeout(() => s.value = c);
  });
  const u = N(() => !l.activeChildren.size);
  return {
    globalTop: La(s),
    localTop: u,
    stackStyles: N(() => ({
      zIndex: o.value
    }))
  };
}
function nf(e) {
  return {
    teleportTarget: E(() => {
      const n = e();
      if (n === !0 || !Be) return;
      const i = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (i == null) {
        fi(`Unable to locate target ${n}`);
        return;
      }
      let a = [...i.children].find((r) => r.matches(".v-overlay-container"));
      return a || (a = document.createElement("div"), a.className = "v-overlay-container", i.appendChild(a)), a;
    })
  };
}
function af() {
  return !0;
}
function ns(e, t, n) {
  if (!e || is(e, n) === !1) return !1;
  const i = io(t);
  if (typeof ShadowRoot < "u" && i instanceof ShadowRoot && i.host === e.target) return !1;
  const a = (typeof n.value == "object" && n.value.include || (() => []))();
  return a.push(t), !a.some((r) => r == null ? void 0 : r.contains(e.target));
}
function is(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || af)(e);
}
function rf(e, t, n) {
  const i = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && ns(e, t, n) && setTimeout(() => {
    is(e, n) && i && i(e);
  }, 0);
}
function el(e, t) {
  const n = io(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const tl = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (a) => rf(a, e, t), i = (a) => {
      e._clickOutside.lastMousedownWasOutside = ns(a, e, t);
    };
    el(e, (a) => {
      a.addEventListener("click", n, !0), a.addEventListener("mousedown", i, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: i
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (el(e, (n) => {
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
function lf(e) {
  const {
    modelValue: t,
    color: n,
    ...i
  } = e;
  return k(Qt, {
    name: "fade-transition",
    appear: !0
  }, {
    default: () => [e.modelValue && _("div", ne({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, i), null)]
  });
}
const or = $({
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
  ...Zd(),
  ...ue(),
  ...pt(),
  ...Jd(),
  ...Rd(),
  ...Ud(),
  ...Ve(),
  ...Tn()
}, "VOverlay"), ri = J()({
  name: "VOverlay",
  directives: {
    vClickOutside: tl
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...or()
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
    const r = Le("VOverlay"), l = Z(), o = Z(), s = Z(), u = Ae(e, "modelValue"), c = E({
      get: () => u.value,
      set: (U) => {
        U && e.disabled || (u.value = U);
      }
    }), {
      themeClasses: d
    } = Ue(e), {
      rtlClasses: f,
      isRtl: v
    } = rt(), {
      hasContent: m,
      onAfterLeave: g
    } = ef(e, c), b = Ye(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: y,
      stackStyles: p
    } = tf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: w,
      activatorRef: P,
      target: S,
      targetEl: x,
      targetRef: A,
      activatorEvents: H,
      contentEvents: G,
      scrimEvents: F
    } = Kd(e, {
      isActive: c,
      isTop: y,
      contentEl: s
    }), {
      teleportTarget: C
    } = nf(() => {
      var fe, Pe, we;
      const U = e.attach || e.contained;
      if (U) return U;
      const se = ((fe = w == null ? void 0 : w.value) == null ? void 0 : fe.getRootNode()) || ((we = (Pe = r.proxy) == null ? void 0 : Pe.$el) == null ? void 0 : we.getRootNode());
      return se instanceof ShadowRoot ? se : !1;
    }), {
      dimensionStyles: T
    } = wt(e), O = Qd(), {
      scopeId: V
    } = lr();
    oe(() => e.disabled, (U) => {
      U && (c.value = !1);
    });
    const {
      contentStyles: M,
      updateLocation: X
    } = Hd(e, {
      isRtl: v,
      contentEl: s,
      target: S,
      isActive: c
    });
    Gd(e, {
      root: l,
      contentEl: s,
      targetEl: x,
      isActive: c,
      updateLocation: X
    });
    function ae(U) {
      a("click:outside", U), e.persistent ? q() : c.value = !1;
    }
    function de(U) {
      return c.value && h.value && // If using scrim, only close if clicking on it rather than anything opened on top
      (!e.scrim || U.target === o.value || U instanceof MouseEvent && U.shadowTarget === o.value);
    }
    Be && oe(c, (U) => {
      U ? window.addEventListener("keydown", I) : window.removeEventListener("keydown", I);
    }, {
      immediate: !0
    }), at(() => {
      Be && window.removeEventListener("keydown", I);
    });
    function I(U) {
      var se, fe, Pe;
      U.key === "Escape" && h.value && ((se = s.value) != null && se.contains(document.activeElement) || a("keydown", U), e.persistent ? q() : (c.value = !1, (fe = s.value) != null && fe.contains(document.activeElement) && ((Pe = w.value) == null || Pe.focus())));
    }
    function B(U) {
      U.key === "Escape" && !h.value || a("keydown", U);
    }
    const L = Ac();
    Jt(() => e.closeOnBack, () => {
      Tc(L, (U) => {
        h.value && c.value ? (U(!1), e.persistent ? q() : c.value = !1) : U();
      });
    });
    const D = Z();
    oe(() => c.value && (e.absolute || e.contained) && C.value == null, (U) => {
      if (U) {
        const se = ao(l.value);
        se && se !== document.scrollingElement && (D.value = se.scrollTop);
      }
    });
    function q() {
      e.noClickAnimation || s.value && sn(s.value, [{
        transformOrigin: "center"
      }, {
        transform: "scale(1.03)"
      }, {
        transformOrigin: "center"
      }], {
        duration: 150,
        easing: Jn
      });
    }
    function W() {
      a("afterEnter");
    }
    function j() {
      g(), a("afterLeave");
    }
    return ie(() => {
      var U;
      return _(pe, null, [(U = n.activator) == null ? void 0 : U.call(n, {
        isActive: c.value,
        targetRef: A,
        props: ne({
          ref: P
        }, H.value, e.activatorProps)
      }), O.value && m.value && k(lu, {
        disabled: !C.value,
        to: C.value
      }, {
        default: () => [_("div", ne({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: te(D.value)
          }, e.style],
          ref: l,
          onKeydown: B
        }, V, i), [k(lf, ne({
          color: b,
          modelValue: c.value && !!e.scrim,
          ref: o
        }, F.value), null), k(Rt, {
          appear: !0,
          persisted: !0,
          transition: e.transition,
          target: S.value,
          onAfterEnter: W,
          onAfterLeave: j
        }, {
          default: () => {
            var se;
            return [De(_("div", ne({
              ref: s,
              class: ["v-overlay__content", e.contentClass],
              style: [T.value, M.value]
            }, G.value, e.contentProps), [(se = n.default) == null ? void 0 : se.call(n, {
              isActive: c
            })]), [[tn, c.value], [tl, {
              handler: ae,
              closeConditional: de,
              include: () => [w.value]
            }]])];
          }
        })])]
      })]);
    }), {
      activatorEl: w,
      scrimEl: o,
      target: S,
      animateClick: q,
      contentEl: s,
      globalTop: h,
      localTop: y,
      updateLocation: X
    };
  }
}), Mi = Symbol("Forwarded refs");
function Fi(e, t) {
  let n = e;
  for (; n; ) {
    const i = Reflect.getOwnPropertyDescriptor(n, t);
    if (i) return i;
    n = Object.getPrototypeOf(n);
  }
}
function Ci(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
    n[i - 1] = arguments[i];
  return e[Mi] = n, new Proxy(e, {
    get(a, r) {
      if (Reflect.has(a, r))
        return Reflect.get(a, r);
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const l of n)
          if (l.value && Reflect.has(l.value, r)) {
            const o = Reflect.get(l.value, r);
            return typeof o == "function" ? o.bind(l.value) : o;
          }
      }
    },
    has(a, r) {
      if (Reflect.has(a, r))
        return !0;
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const l of n)
        if (l.value && Reflect.has(l.value, r))
          return !0;
      return !1;
    },
    set(a, r, l) {
      if (Reflect.has(a, r))
        return Reflect.set(a, r, l);
      if (typeof r == "symbol" || r.startsWith("$") || r.startsWith("__")) return !1;
      for (const o of n)
        if (o.value && Reflect.has(o.value, r))
          return Reflect.set(o.value, r, l);
      return !1;
    },
    getOwnPropertyDescriptor(a, r) {
      var o;
      const l = Reflect.getOwnPropertyDescriptor(a, r);
      if (l) return l;
      if (!(typeof r == "symbol" || r.startsWith("$") || r.startsWith("__"))) {
        for (const s of n) {
          if (!s.value) continue;
          const u = Fi(s.value, r) ?? ("_" in s.value ? Fi((o = s.value._) == null ? void 0 : o.setupState, r) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Mi];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Fi(d.value, r);
            if (f) return f;
            const v = d.value && d.value[Mi];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const of = $({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...nn(or({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: so
    }
  }), ["absolute"])
}, "VMenu"), sr = J()({
  name: "VMenu",
  props: of(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Ae(e, "modelValue"), {
      scopeId: a
    } = lr(), {
      isRtl: r
    } = rt(), l = Ut(), o = N(() => e.id || `v-menu-${l}`), s = Z(), u = xe(ca, null), c = re(/* @__PURE__ */ new Set());
    Qe(ca, {
      register() {
        c.value.add(l);
      },
      unregister() {
        c.value.delete(l);
      },
      closeParents(b) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (b == null || (h = s.value) != null && h.contentEl && !Su(b, s.value.contentEl)) && (i.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), at(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), ou(() => i.value = !1);
    async function d(b) {
      var p, w, P;
      const h = b.relatedTarget, y = b.target;
      await ze(), i.value && h !== y && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((w = s.value) != null && w.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(y) && // It isn't inside the menu body
      !s.value.contentEl.contains(y) && ((P = Kn(s.value.contentEl)[0]) == null || P.focus());
    }
    oe(i, (b) => {
      b ? (u == null || u.register(), Be && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Be && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(b) {
      u == null || u.closeParents(b);
    }
    function v(b) {
      var h, y, p, w, P;
      if (!e.disabled)
        if (b.key === "Tab" || b.key === "Enter" && !e.closeOnContentClick) {
          if (b.key === "Enter" && (b.target instanceof HTMLTextAreaElement || b.target instanceof HTMLInputElement && b.target.closest("form"))) return;
          b.key === "Enter" && b.preventDefault(), ql(Kn((h = s.value) == null ? void 0 : h.contentEl, !1), b.shiftKey ? "prev" : "next", (x) => x.tabIndex >= 0) || (i.value = !1, (p = (y = s.value) == null ? void 0 : y.activatorEl) == null || p.focus());
        } else e.submenu && b.key === (r.value ? "ArrowRight" : "ArrowLeft") && (i.value = !1, (P = (w = s.value) == null ? void 0 : w.activatorEl) == null || P.focus());
    }
    function m(b) {
      var y;
      if (e.disabled) return;
      const h = (y = s.value) == null ? void 0 : y.contentEl;
      h && i.value ? b.key === "ArrowDown" ? (b.preventDefault(), b.stopImmediatePropagation(), wn(h, "next")) : b.key === "ArrowUp" ? (b.preventDefault(), b.stopImmediatePropagation(), wn(h, "prev")) : e.submenu && (b.key === (r.value ? "ArrowRight" : "ArrowLeft") ? i.value = !1 : b.key === (r.value ? "ArrowLeft" : "ArrowRight") && (b.preventDefault(), wn(h, "first"))) : (e.submenu ? b.key === (r.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(b.key)) && (i.value = !0, b.preventDefault(), setTimeout(() => setTimeout(() => m(b))));
    }
    const g = E(() => ne({
      "aria-haspopup": "menu",
      "aria-expanded": String(i.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ie(() => {
      const b = ri.filterProps(e);
      return k(ri, ne({
        ref: s,
        id: o.value,
        class: ["v-menu", e.class],
        style: e.style
      }, b, {
        modelValue: i.value,
        "onUpdate:modelValue": (h) => i.value = h,
        absolute: !0,
        activatorProps: g.value,
        location: e.location ?? (e.submenu ? "end" : "bottom"),
        "onClick:outside": f,
        onKeydown: v
      }, a), {
        activator: n.activator,
        default: function() {
          for (var h = arguments.length, y = new Array(h), p = 0; p < h; p++)
            y[p] = arguments[p];
          return k(Ne, {
            root: "VMenu"
          }, {
            default: () => {
              var w;
              return [(w = n.default) == null ? void 0 : w.call(n, ...y)];
            }
          });
        }
      });
    }), Ci({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), sf = $({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...ue(),
  ...Tn({
    transition: {
      component: uo
    }
  })
}, "VCounter"), uf = J()({
  name: "VCounter",
  functional: !0,
  props: sf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = N(() => e.max ? `${e.value} / ${e.max}` : String(e.value));
    return ie(() => k(Rt, {
      transition: e.transition
    }, {
      default: () => [De(_("div", {
        class: z(["v-counter", {
          "text-error": e.max && !e.disabled && parseFloat(e.value) > parseFloat(e.max)
        }, e.class]),
        style: Q(e.style)
      }, [n.default ? n.default({
        counter: i.value,
        max: e.max,
        value: e.value
      }) : i.value]), [[tn, e.active]])]
    })), {};
  }
}), cf = $({
  floating: Boolean,
  ...ue()
}, "VFieldLabel"), Dn = J()({
  name: "VFieldLabel",
  props: cf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => k(Qa, {
      class: z(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: Q(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), df = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], as = $({
  appendInnerIcon: be,
  bgColor: String,
  clearable: Boolean,
  clearIcon: {
    type: be,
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
  prependInnerIcon: be,
  reverse: Boolean,
  singleLine: Boolean,
  variant: {
    type: String,
    default: "filled",
    validator: (e) => df.includes(e)
  },
  "onClick:clear": qe(),
  "onClick:appendInner": qe(),
  "onClick:prependInner": qe(),
  ...ue(),
  ...qa(),
  ...lt(),
  ...Ve()
}, "VField"), nl = J()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...Ja(),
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
      loaderClasses: l
    } = Xa(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = er(e), {
      InputIcon: d
    } = Vo(e), {
      roundedClasses: f
    } = ot(e), {
      rtlClasses: v
    } = rt(), m = N(() => e.dirty || e.active), g = N(() => !!(e.label || a.label)), b = N(() => !e.singleLine && g.value), h = Ut(), y = E(() => e.id || `input-${h}`), p = N(() => `${y.value}-messages`), w = Z(), P = Z(), S = Z(), x = E(() => ["plain", "underlined"].includes(e.variant)), A = E(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), H = E(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? A.value : e.iconColor;
    }), {
      backgroundColorClasses: G,
      backgroundColorStyles: F
    } = Ye(() => e.bgColor), {
      textColorClasses: C,
      textColorStyles: T
    } = gt(A);
    oe(m, (M) => {
      if (b.value) {
        const X = w.value.$el, ae = P.value.$el;
        requestAnimationFrame(() => {
          const de = Fa(X), I = ae.getBoundingClientRect(), B = I.x - de.x, L = I.y - de.y - (de.height / 2 - I.height / 2), D = I.width / 0.75, q = Math.abs(D - de.width) > 1 ? {
            maxWidth: te(D)
          } : void 0, W = getComputedStyle(X), j = getComputedStyle(ae), U = parseFloat(W.transitionDuration) * 1e3 || 150, se = parseFloat(j.getPropertyValue("--v-field-label-scale")), fe = j.getPropertyValue("color");
          X.style.visibility = "visible", ae.style.visibility = "hidden", sn(X, {
            transform: `translate(${B}px, ${L}px) scale(${se})`,
            color: fe,
            ...q
          }, {
            duration: U,
            easing: Jn,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            X.style.removeProperty("visibility"), ae.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const O = E(() => ({
      isActive: m,
      isFocused: s,
      controlRef: S,
      blur: c,
      focus: u
    }));
    function V(M) {
      M.target !== document.activeElement && M.preventDefault();
    }
    return ie(() => {
      var B, L, D;
      const M = e.variant === "outlined", X = !!(a["prepend-inner"] || e.prependInnerIcon), ae = !!(e.clearable || a.clear) && !e.disabled, de = !!(a["append-inner"] || e.appendInnerIcon || ae), I = () => a.label ? a.label({
        ...O.value,
        label: e.label,
        props: {
          for: y.value
        }
      }) : e.label;
      return _("div", ne({
        class: ["v-field", {
          "v-field--active": m.value,
          "v-field--appended": de,
          "v-field--center-affix": e.centerAffix ?? !x.value,
          "v-field--disabled": e.disabled,
          "v-field--dirty": e.dirty,
          "v-field--error": e.error,
          "v-field--glow": e.glow,
          "v-field--flat": e.flat,
          "v-field--has-background": !!e.bgColor,
          "v-field--persistent-clear": e.persistentClear,
          "v-field--prepended": X,
          "v-field--reverse": e.reverse,
          "v-field--single-line": e.singleLine,
          "v-field--no-label": !I(),
          [`v-field--variant-${e.variant}`]: !0
        }, r.value, G.value, o.value, l.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: V
      }, n), [_("div", {
        class: "v-field__overlay"
      }, null), k(Co, {
        name: "v-field",
        active: !!e.loading,
        color: e.error ? "error" : typeof e.loading == "string" ? e.loading : e.color
      }, {
        default: a.loader
      }), X && _("div", {
        key: "prepend",
        class: "v-field__prepend-inner"
      }, [e.prependInnerIcon && k(d, {
        key: "prepend-icon",
        name: "prependInner",
        color: H.value
      }, null), (B = a["prepend-inner"]) == null ? void 0 : B.call(a, O.value)]), _("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && b.value && k(Dn, {
        key: "floating-label",
        ref: P,
        class: z([C.value]),
        floating: !0,
        for: y.value,
        style: Q(T.value)
      }, {
        default: () => [I()]
      }), g.value && k(Dn, {
        key: "label",
        ref: w,
        for: y.value
      }, {
        default: () => [I()]
      }), ((L = a.default) == null ? void 0 : L.call(a, {
        ...O.value,
        props: {
          id: y.value,
          class: "v-field__input",
          "aria-describedby": p.value
        },
        focus: u,
        blur: c
      })) ?? _("div", {
        id: y.value,
        class: "v-field__input",
        "aria-describedby": p.value
      }, null)]), ae && k(co, {
        key: "clear"
      }, {
        default: () => [De(_("div", {
          class: "v-field__clearable",
          onMousedown: (q) => {
            q.preventDefault(), q.stopPropagation();
          }
        }, [k(Ne, {
          defaults: {
            VIcon: {
              icon: e.clearIcon
            }
          }
        }, {
          default: () => [a.clear ? a.clear({
            ...O.value,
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
        })]), [[tn, e.dirty]])]
      }), de && _("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(D = a["append-inner"]) == null ? void 0 : D.call(a, O.value), e.appendInnerIcon && k(d, {
        key: "append-icon",
        name: "appendInner",
        color: H.value
      }, null)]), _("div", {
        class: z(["v-field__outline", C.value]),
        style: Q(T.value)
      }, [M && _(pe, null, [_("div", {
        class: "v-field__outline__start"
      }, null), b.value && _("div", {
        class: "v-field__outline__notch"
      }, [k(Dn, {
        ref: P,
        floating: !0,
        for: y.value
      }, {
        default: () => [I()]
      })]), _("div", {
        class: "v-field__outline__end"
      }, null)]), x.value && b.value && k(Dn, {
        ref: P,
        floating: !0,
        for: y.value
      }, {
        default: () => [I()]
      })])]);
    }), {
      controlRef: S,
      fieldIconColor: H
    };
  }
}), ff = ["color", "file", "time", "date", "datetime-local", "week", "month"], rs = $({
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
  ...tr(),
  ...as()
}, "VTextField"), li = J()({
  name: "VTextField",
  directives: {
    vIntersect: ti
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
    const r = Ae(e, "modelValue"), {
      isFocused: l,
      focus: o,
      blur: s
    } = er(e), u = E(() => typeof e.counterValue == "function" ? e.counterValue(r.value) : typeof e.counterValue == "number" ? e.counterValue : (r.value ?? "").toString().length), c = E(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = E(() => ["plain", "underlined"].includes(e.variant));
    function f(S, x) {
      var A, H;
      !e.autofocus || !S || (H = (A = x[0].target) == null ? void 0 : A.focus) == null || H.call(A);
    }
    const v = Z(), m = Z(), g = Z(), b = E(() => ff.includes(e.type) || e.persistentPlaceholder || l.value || e.active);
    function h() {
      l.value || o(), ze(() => {
        var S;
        g.value !== document.activeElement && ((S = g.value) == null || S.focus());
      });
    }
    function y(S) {
      i("mousedown:control", S), S.target !== g.value && (h(), S.preventDefault());
    }
    function p(S) {
      i("click:control", S);
    }
    function w(S, x) {
      S.stopPropagation(), h(), ze(() => {
        r.value = null, x(), Wl(e["onClick:clear"], S);
      });
    }
    function P(S) {
      var A;
      const x = S.target;
      if (r.value = x.value, (A = e.modelModifiers) != null && A.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const H = [x.selectionStart, x.selectionEnd];
        ze(() => {
          x.selectionStart = H[0], x.selectionEnd = H[1];
        });
      }
    }
    return ie(() => {
      const S = !!(a.counter || e.counter !== !1 && e.counter != null), x = !!(S || a.details), [A, H] = Gl(n), {
        modelValue: G,
        ...F
      } = ii.filterProps(e), C = nl.filterProps(e);
      return k(ii, ne({
        ref: v,
        modelValue: r.value,
        "onUpdate:modelValue": (T) => r.value = T,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, A, F, {
        centerAffix: !d.value,
        focused: l.value
      }), {
        ...a,
        default: (T) => {
          let {
            id: O,
            isDisabled: V,
            isDirty: M,
            isReadonly: X,
            isValid: ae,
            reset: de
          } = T;
          return k(nl, ne({
            ref: m,
            onMousedown: y,
            onClick: p,
            "onClick:clear": (I) => w(I, de),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, C, {
            id: O.value,
            active: b.value || M.value,
            dirty: M.value || e.dirty,
            disabled: V.value,
            focused: l.value,
            error: ae.value === !1
          }), {
            ...a,
            default: (I) => {
              let {
                props: {
                  class: B,
                  ...L
                }
              } = I;
              const D = De(_("input", ne({
                ref: g,
                value: r.value,
                onInput: P,
                autofocus: e.autofocus,
                readonly: X.value,
                disabled: V.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, H), null), [[ti, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return _(pe, null, [e.prefix && _("span", {
                class: "v-text-field__prefix"
              }, [_("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), a.default ? _("div", {
                class: z(B),
                "data-no-activator": ""
              }, [a.default(), D]) : su(D, {
                class: B
              }), e.suffix && _("span", {
                class: "v-text-field__suffix"
              }, [_("span", {
                class: "v-text-field__suffix__text"
              }, [e.suffix])])]);
            }
          });
        },
        details: x ? (T) => {
          var O;
          return _(pe, null, [(O = a.details) == null ? void 0 : O.call(a, T), S && _(pe, null, [_("span", null, null), k(uf, {
            active: e.persistentCounter || l.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, a.counter)])]);
        } : void 0
      });
    }), Ci({}, v, m, g);
  }
}), vf = $({
  renderless: Boolean,
  ...ue()
}, "VVirtualScrollItem"), hf = J()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: vf(),
  emits: {
    "update:height": (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      emit: i,
      slots: a
    } = t;
    const {
      resizeRef: r,
      contentRect: l
    } = dn(void 0, "border");
    oe(() => {
      var o;
      return (o = l.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && i("update:height", o);
    }), ie(() => {
      var o, s;
      return e.renderless ? _(pe, null, [(o = a.default) == null ? void 0 : o.call(a, {
        itemRef: r
      })]) : _("div", ne({
        ref: r,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = a.default) == null ? void 0 : s.call(a)]);
    });
  }
}), gf = -1, mf = 1, Di = 100, bf = $({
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
function yf(e, t) {
  const n = nr(), i = re(0);
  At(() => {
    i.value = parseFloat(e.itemHeight || 0);
  });
  const a = re(0), r = re(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (i.value || 16)
  ) || 1), l = re(0), o = re(0), s = Z(), u = Z();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = dn();
  At(() => {
    d.value = s.value;
  });
  const v = E(() => {
    var I;
    return s.value === document.documentElement ? n.height.value : ((I = f.value) == null ? void 0 : I.height) || parseInt(e.height) || 0;
  }), m = E(() => !!(s.value && u.value && v.value && i.value));
  let g = Array.from({
    length: t.value.length
  }), b = Array.from({
    length: t.value.length
  });
  const h = re(0);
  let y = -1;
  function p(I) {
    return g[I] || i.value;
  }
  const w = mu(() => {
    const I = performance.now();
    b[0] = 0;
    const B = t.value.length;
    for (let L = 1; L <= B - 1; L++)
      b[L] = (b[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - I);
  }, h), P = oe(m, (I) => {
    I && (P(), c = u.value.offsetTop, w.immediate(), M(), ~y && ze(() => {
      Be && window.requestAnimationFrame(() => {
        ae(y), y = -1;
      });
    }));
  });
  Ze(() => {
    w.clear();
  });
  function S(I, B) {
    const L = g[I], D = i.value;
    i.value = D ? Math.min(i.value, B) : B, (L !== B || D !== i.value) && (g[I] = B, w());
  }
  function x(I) {
    return I = Me(I, 0, t.value.length - 1), b[I] || 0;
  }
  function A(I) {
    return pf(b, I);
  }
  let H = 0, G = 0, F = 0;
  oe(v, (I, B) => {
    B && (M(), I < B && requestAnimationFrame(() => {
      G = 0, M();
    }));
  });
  let C = -1;
  function T() {
    if (!s.value || !u.value) return;
    const I = s.value.scrollTop, B = performance.now();
    B - F > 500 ? (G = Math.sign(I - H), c = u.value.offsetTop) : G = I - H, H = I, F = B, window.clearTimeout(C), C = window.setTimeout(O, 500), M();
  }
  function O() {
    !s.value || !u.value || (G = 0, F = 0, window.clearTimeout(C), M());
  }
  let V = -1;
  function M() {
    cancelAnimationFrame(V), V = requestAnimationFrame(X);
  }
  function X() {
    if (!s.value || !v.value) return;
    const I = H - c, B = Math.sign(G), L = Math.max(0, I - Di), D = Me(A(L), 0, t.value.length), q = I + v.value + Di, W = Me(A(q) + 1, D + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (B !== gf || D < a.value) && (B !== mf || W > r.value)
    ) {
      const j = x(a.value) - x(D), U = x(W) - x(r.value);
      Math.max(j, U) > Di ? (a.value = D, r.value = W) : (D <= 0 && (a.value = D), W >= t.value.length && (r.value = W));
    }
    l.value = x(a.value), o.value = x(t.value.length) - x(r.value);
  }
  function ae(I) {
    const B = x(I);
    !s.value || I && !B ? y = I : s.value.scrollTop = B;
  }
  const de = E(() => t.value.slice(a.value, r.value).map((I, B) => {
    const L = B + a.value;
    return {
      raw: I,
      index: L,
      key: dt(I, e.itemKey, L)
    };
  }));
  return oe(t, () => {
    g = Array.from({
      length: t.value.length
    }), b = Array.from({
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
    scrollToIndex: ae,
    handleScroll: T,
    handleScrollend: O,
    handleItemResize: S
  };
}
function pf(e, t) {
  let n = e.length - 1, i = 0, a = 0, r = null, l = -1;
  if (e[n] < t)
    return n;
  for (; i <= n; )
    if (a = i + n >> 1, r = e[a], r > t)
      n = a - 1;
    else if (r < t)
      l = a, i = a + 1;
    else return r === t ? a : i;
  return l;
}
const wf = $({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...bf(),
  ...ue(),
  ...pt()
}, "VVirtualScroll"), Sf = J()({
  name: "VVirtualScroll",
  props: wf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Le("VVirtualScroll"), {
      dimensionStyles: a
    } = wt(e), {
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
    } = yf(e, N(() => e.items));
    return Jt(() => e.renderless, () => {
      function g() {
        var y, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        l.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((y = l.value) == null || y[h]("scroll", s, {
          passive: !0
        }), (p = l.value) == null || p[h]("scrollend", u));
      }
      It(() => {
        l.value = ao(i.vnode.el, !0), g(!0);
      }), Ze(g);
    }), ie(() => {
      const g = m.value.map((b) => k(hf, {
        key: b.key,
        renderless: e.renderless,
        "onUpdate:height": (h) => c(b.index, h)
      }, {
        default: (h) => {
          var y;
          return (y = n.default) == null ? void 0 : y.call(n, {
            item: b.raw,
            index: b.index,
            ...h
          });
        }
      }));
      return e.renderless ? _(pe, null, [_("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: te(f.value)
        }
      }, null), g, _("div", {
        class: "v-virtual-scroll__spacer",
        style: {
          paddingBottom: te(v.value)
        }
      }, null)]) : _("div", {
        ref: l,
        class: z(["v-virtual-scroll", e.class]),
        onScrollPassive: s,
        onScrollend: u,
        style: Q([a.value, e.style])
      }, [_("div", {
        ref: o,
        class: "v-virtual-scroll__container",
        style: {
          paddingTop: te(f.value),
          paddingBottom: te(v.value)
        }
      }, [g])]);
    }), {
      calculateVisibleItems: r,
      scrollToIndex: d
    };
  }
});
function Cf(e, t) {
  const n = re(!1);
  let i;
  function a(o) {
    cancelAnimationFrame(i), n.value = !0, i = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        n.value = !1;
      });
    });
  }
  async function r() {
    await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => {
      if (n.value) {
        const s = oe(n, () => {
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
    onScrollPassive: a,
    onKeydown: l
  };
}
const _f = $({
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
    type: be,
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
  ...Zo({
    itemChildren: !1
  })
}, "Select"), kf = $({
  ..._f(),
  ...nn(rs({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Tn({
    transition: {
      component: so
    }
  })
}, "VSelect"), Ef = J()({
  name: "VSelect",
  props: kf(),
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
      t: i
    } = mi(), a = Z(), r = Z(), l = Z(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Bd(e), c = Ae(e, "modelValue", [], (I) => s(I === null ? [null] : tt(I)), (I) => {
      const B = u(I);
      return e.multiple ? B : B[0] ?? null;
    }), d = E(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = No(e), v = E(() => c.value.map((I) => I.value)), m = re(!1);
    let g = "", b = -1, h;
    const y = E(() => e.hideSelected ? o.value.filter((I) => !c.value.some((B) => (e.valueComparator || ut)(B, I))) : o.value), p = E(() => e.hideNoData && !y.value.length || f.isReadonly.value || f.isDisabled.value), w = Ae(e, "menu"), P = E({
      get: () => w.value,
      set: (I) => {
        var B;
        w.value && !I && ((B = r.value) != null && B.ΨopenChildren.size) || I && p.value || (w.value = I);
      }
    }), S = N(() => P.value ? e.closeText : e.openText), x = E(() => {
      var I;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((I = e.menuProps) == null ? void 0 : I.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), A = Z(), H = Cf(A, a);
    function G(I) {
      e.openOnClear && (P.value = !0);
    }
    function F() {
      p.value || (P.value = !P.value);
    }
    function C(I) {
      Cr(I) && T(I);
    }
    function T(I) {
      var fe, Pe, we;
      if (!I.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(I.key) && I.preventDefault(), ["Enter", "ArrowDown", " "].includes(I.key) && (P.value = !0), ["Escape", "Tab"].includes(I.key) && (P.value = !1), I.key === "Home" ? (fe = A.value) == null || fe.focus("first") : I.key === "End" && ((Pe = A.value) == null || Pe.focus("last"));
      const B = 1e3;
      if (!Cr(I)) return;
      const L = performance.now();
      L - h > B && (g = "", b = -1), g += I.key.toLowerCase(), h = L;
      const D = y.value;
      function q() {
        let ve = W();
        return ve || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), ve = W(), ve) || (b = -1, ve = W(), ve) ? ve : (g = I.key.toLowerCase(), W());
      }
      function W() {
        for (let ve = b + 1; ve < D.length; ve++) {
          const qt = D[ve];
          if (qt.title.toLowerCase().startsWith(g))
            return [qt, ve];
        }
      }
      const j = q();
      if (!j) return;
      const [U, se] = j;
      b = se, (we = A.value) == null || we.focus(se), e.multiple || (c.value = [U]);
    }
    function O(I) {
      let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      if (!I.props.disabled)
        if (e.multiple) {
          const L = c.value.findIndex((q) => (e.valueComparator || ut)(q.value, I.value)), D = B ?? !~L;
          if (~L) {
            const q = D ? [...c.value, I] : [...c.value];
            q.splice(L, 1), c.value = q;
          } else D && (c.value = [...c.value, I]);
        } else {
          const L = B !== !1;
          c.value = L ? [I] : [], ze(() => {
            P.value = !1;
          });
        }
    }
    function V(I) {
      var B;
      (B = A.value) != null && B.$el.contains(I.relatedTarget) || (P.value = !1);
    }
    function M() {
      var I;
      e.eager && ((I = l.value) == null || I.calculateVisibleItems());
    }
    function X() {
      var I;
      m.value && ((I = a.value) == null || I.focus());
    }
    function ae(I) {
      m.value = !0;
    }
    function de(I) {
      if (I == null) c.value = [];
      else if (Yn(a.value, ":autofill") || Yn(a.value, ":-webkit-autofill")) {
        const B = o.value.find((L) => L.title === I);
        B && O(B);
      } else a.value && (a.value.value = "");
    }
    return oe(P, () => {
      if (!e.hideSelected && P.value && c.value.length) {
        const I = y.value.findIndex((B) => c.value.some((L) => (e.valueComparator || ut)(L.value, B.value)));
        Be && window.requestAnimationFrame(() => {
          var B;
          I >= 0 && ((B = l.value) == null || B.scrollToIndex(I));
        });
      }
    }), oe(() => e.items, (I, B) => {
      P.value || m.value && !B.length && I.length && (P.value = !0);
    }), ie(() => {
      const I = !!(e.chips || n.chip), B = !!(!e.hideNoData || y.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, D = li.filterProps(e), q = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return k(li, ne({
        ref: a
      }, D, {
        modelValue: c.value.map((W) => W.props.value).join(", "),
        "onUpdate:modelValue": de,
        focused: m.value,
        "onUpdate:focused": (W) => m.value = W,
        validationValue: c.externalValue,
        counterValue: d.value,
        dirty: L,
        class: ["v-select", {
          "v-select--active-menu": P.value,
          "v-select--chips": !!e.chips,
          [`v-select--${e.multiple ? "multiple" : "single"}`]: !0,
          "v-select--selected": c.value.length,
          "v-select--selection-slot": !!n.selection
        }, e.class],
        style: e.style,
        inputmode: "none",
        placeholder: q,
        "onClick:clear": G,
        "onMousedown:control": F,
        onBlur: V,
        onKeydown: T,
        "aria-label": i(S.value),
        title: i(S.value)
      }), {
        ...n,
        default: () => _(pe, null, [k(sr, ne({
          ref: r,
          modelValue: P.value,
          "onUpdate:modelValue": (W) => P.value = W,
          activator: "parent",
          contentClass: "v-select__content",
          disabled: p.value,
          eager: e.eager,
          maxHeight: 310,
          openOnClick: !1,
          closeOnContentClick: !1,
          transition: e.transition,
          onAfterEnter: M,
          onAfterLeave: X
        }, x.value), {
          default: () => [B && k(Qo, ne({
            ref: A,
            selected: v.value,
            selectStrategy: e.multiple ? "independent" : "single-independent",
            onMousedown: (W) => W.preventDefault(),
            onKeydown: C,
            onFocusin: ae,
            tabindex: "-1",
            "aria-live": "polite",
            "aria-label": `${e.label}-list`,
            color: e.itemColor ?? e.color
          }, H, e.listProps), {
            default: () => {
              var W, j, U;
              return [(W = n["prepend-item"]) == null ? void 0 : W.call(n), !y.value.length && !e.hideNoData && (((j = n["no-data"]) == null ? void 0 : j.call(n)) ?? k(En, {
                key: "no-data",
                title: i(e.noDataText)
              }, null)), k(Sf, {
                ref: l,
                renderless: !0,
                items: y.value,
                itemKey: "value"
              }, {
                default: (se) => {
                  var Nn;
                  let {
                    item: fe,
                    index: Pe,
                    itemRef: we
                  } = se;
                  const ve = Cu(fe.props), qt = ne(fe.props, {
                    ref: we,
                    key: fe.value,
                    onClick: () => O(fe, null)
                  });
                  return ((Nn = n.item) == null ? void 0 : Nn.call(n, {
                    item: fe,
                    index: Pe,
                    props: qt
                  })) ?? k(En, ne(qt, {
                    role: "option"
                  }), {
                    prepend: (mn) => {
                      let {
                        isSelected: Rn
                      } = mn;
                      return _(pe, null, [e.multiple && !e.hideSelected ? k(Uc, {
                        key: fe.value,
                        modelValue: Rn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, ve.prependAvatar && k(en, {
                        image: ve.prependAvatar
                      }, null), ve.prependIcon && k(_e, {
                        icon: ve.prependIcon
                      }, null)]);
                    }
                  });
                }
              }), (U = n["append-item"]) == null ? void 0 : U.call(n)];
            }
          })]
        }), c.value.map((W, j) => {
          function U(we) {
            we.stopPropagation(), we.preventDefault(), O(W, !1);
          }
          const se = {
            "onClick:close": U,
            onKeydown(we) {
              we.key !== "Enter" && we.key !== " " || (we.preventDefault(), we.stopPropagation(), U(we));
            },
            onMousedown(we) {
              we.preventDefault(), we.stopPropagation();
            },
            modelValue: !0,
            "onUpdate:modelValue": void 0
          }, fe = I ? !!n.chip : !!n.selection, Pe = fe ? Xl(I ? n.chip({
            item: W,
            index: j,
            props: se
          }) : n.selection({
            item: W,
            index: j
          })) : void 0;
          if (!(fe && !Pe))
            return _("div", {
              key: W.value,
              class: "v-select__selection"
            }, [I ? n.chip ? k(Ne, {
              key: "chip-defaults",
              defaults: {
                VChip: {
                  closable: e.closableChips,
                  size: "small",
                  text: W.title
                }
              }
            }, {
              default: () => [Pe]
            }) : k(ud, ne({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: W.title,
              disabled: W.props.disabled
            }, se), null) : Pe ?? _("span", {
              class: "v-select__selection-text"
            }, [W.title, e.multiple && j < c.value.length - 1 && _("span", {
              class: "v-select__selection-comma"
            }, [Mt(",")])])]);
        })]),
        "append-inner": function() {
          var se, fe;
          for (var W = arguments.length, j = new Array(W), U = 0; U < W; U++)
            j[U] = arguments[U];
          return _(pe, null, [(se = n["append-inner"]) == null ? void 0 : se.call(n, ...j), e.menuIcon ? k(_e, {
            class: "v-select__menu-icon",
            color: (fe = a.value) == null ? void 0 : fe.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), Ci({
      isFocused: m,
      menu: P,
      select: O
    }, a);
  }
}), xf = J()({
  name: "VCardActions",
  props: ue(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return an({
      VBtn: {
        slim: !0,
        variant: "text"
      }
    }), ie(() => {
      var i;
      return _("div", {
        class: z(["v-card-actions", e.class]),
        style: Q(e.style)
      }, [(i = n.default) == null ? void 0 : i.call(n)]);
    }), {};
  }
}), Pf = $({
  opacity: [Number, String],
  ...ue(),
  ...Re()
}, "VCardSubtitle"), Af = J()({
  name: "VCardSubtitle",
  props: Pf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => k(e.tag, {
      class: z(["v-card-subtitle", e.class]),
      style: Q([{
        "--v-card-subtitle-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Tf = Ua("v-card-title"), If = $({
  appendAvatar: String,
  appendIcon: be,
  prependAvatar: String,
  prependIcon: be,
  subtitle: {
    type: [String, Number, Boolean],
    default: void 0
  },
  title: {
    type: [String, Number, Boolean],
    default: void 0
  },
  ...ue(),
  ...St()
}, "VCardItem"), Bf = J()({
  name: "VCardItem",
  props: If(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => {
      var u;
      const i = !!(e.prependAvatar || e.prependIcon), a = !!(i || n.prepend), r = !!(e.appendAvatar || e.appendIcon), l = !!(r || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
      return _("div", {
        class: z(["v-card-item", e.class]),
        style: Q(e.style)
      }, [a && _("div", {
        key: "prepend",
        class: "v-card-item__prepend"
      }, [n.prepend ? k(Ne, {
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
      }, n.prepend) : _(pe, null, [e.prependAvatar && k(en, {
        key: "prepend-avatar",
        density: e.density,
        image: e.prependAvatar
      }, null), e.prependIcon && k(_e, {
        key: "prepend-icon",
        density: e.density,
        icon: e.prependIcon
      }, null)])]), _("div", {
        class: "v-card-item__content"
      }, [o && k(Tf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ye(e.title)];
        }
      }), s && k(Af, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ye(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), l && _("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? k(Ne, {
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
      }, n.append) : _(pe, null, [e.appendIcon && k(_e, {
        key: "append-icon",
        density: e.density,
        icon: e.appendIcon
      }, null), e.appendAvatar && k(en, {
        key: "append-avatar",
        density: e.density,
        image: e.appendAvatar
      }, null)])])]);
    }), {};
  }
}), Of = $({
  opacity: [Number, String],
  ...ue(),
  ...Re()
}, "VCardText"), ls = J()({
  name: "VCardText",
  props: Of(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ie(() => k(e.tag, {
      class: z(["v-card-text", e.class]),
      style: Q([{
        "--v-card-text-opacity": e.opacity
      }, e.style])
    }, n)), {};
  }
}), Lf = $({
  appendAvatar: String,
  appendIcon: be,
  disabled: Boolean,
  flat: Boolean,
  hover: Boolean,
  image: String,
  link: {
    type: Boolean,
    default: void 0
  },
  prependAvatar: String,
  prependIcon: be,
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
  ...ue(),
  ...St(),
  ...pt(),
  ...Bt(),
  ...qa(),
  ...yi(),
  ...Za(),
  ...lt(),
  ...Si(),
  ...Re(),
  ...Ve(),
  ...zt({
    variant: "elevated"
  })
}, "VCard"), Vf = J()({
  name: "VCard",
  directives: {
    vRipple: nt
  },
  props: Lf(),
  setup(e, t) {
    let {
      attrs: n,
      slots: i
    } = t;
    const {
      themeClasses: a
    } = Ue(e), {
      borderClasses: r
    } = jt(e), {
      colorClasses: l,
      colorStyles: o,
      variantClasses: s
    } = Bn(e), {
      densityClasses: u
    } = Lt(e), {
      dimensionStyles: c
    } = wt(e), {
      elevationClasses: d
    } = Ot(e), {
      loaderClasses: f
    } = Xa(e), {
      locationStyles: v
    } = pi(e), {
      positionClasses: m
    } = Ka(e), {
      roundedClasses: g
    } = ot(e), b = wi(e, n);
    return ie(() => {
      const h = e.link !== !1 && b.isLink.value, y = !e.disabled && e.link !== !1 && (e.link || b.isClickable.value), p = h ? "a" : e.tag, w = !!(i.title || e.title != null), P = !!(i.subtitle || e.subtitle != null), S = w || P, x = !!(i.append || e.appendAvatar || e.appendIcon), A = !!(i.prepend || e.prependAvatar || e.prependIcon), H = !!(i.image || e.image), G = S || A || x, F = !!(i.text || e.text != null);
      return De(k(p, ne({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": y
        }, a.value, r.value, l.value, u.value, d.value, f.value, m.value, g.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: y && b.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, b.linkProps), {
        default: () => {
          var C;
          return [H && _("div", {
            key: "image",
            class: "v-card__image"
          }, [i.image ? k(Ne, {
            key: "image-defaults",
            disabled: !e.image,
            defaults: {
              VImg: {
                cover: !0,
                src: e.image
              }
            }
          }, i.image) : k(ho, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), k(Co, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: i.loader
          }), G && k(Bf, {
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
          }), F && k(ls, {
            key: "text"
          }, {
            default: () => {
              var T;
              return [((T = i.text) == null ? void 0 : T.call(i)) ?? e.text];
            }
          }), (C = i.default) == null ? void 0 : C.call(i), i.actions && k(xf, null, {
            default: i.actions
          }), In(y, "v-card")];
        }
      }), [[nt, y && e.ripple]]);
    }), {};
  }
}), Nf = $({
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
  ...ue()
}, "VColorPickerCanvas"), Rf = yt({
  name: "VColorPickerCanvas",
  props: Nf(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = re(!1), a = Z(), r = re(parseFloat(e.width)), l = re(parseFloat(e.height)), o = Z({
      x: 0,
      y: 0
    }), s = E({
      get: () => o.value,
      set(b) {
        var p, w;
        if (!a.value) return;
        const {
          x: h,
          y
        } = b;
        o.value = b, n("update:color", {
          h: ((p = e.color) == null ? void 0 : p.h) ?? 0,
          s: Me(h, 0, r.value) / r.value,
          v: 1 - Me(y, 0, l.value) / l.value,
          a: ((w = e.color) == null ? void 0 : w.a) ?? 1
        });
      }
    }), u = E(() => {
      const {
        x: b,
        y: h
      } = s.value, y = parseInt(e.dotSize, 10) / 2;
      return {
        width: te(e.dotSize),
        height: te(e.dotSize),
        transform: `translate(${te(b - y)}, ${te(h - y)})`
      };
    }), {
      resizeRef: c
    } = dn((b) => {
      var p;
      if (!((p = c.el) != null && p.offsetParent)) return;
      const {
        width: h,
        height: y
      } = b[0].contentRect;
      r.value = h, l.value = y;
    });
    function d(b, h, y) {
      const {
        left: p,
        top: w,
        width: P,
        height: S
      } = y;
      s.value = {
        x: Me(b - p, 0, P),
        y: Me(h - w, 0, S)
      };
    }
    function f(b) {
      b.type === "mousedown" && b.preventDefault(), !e.disabled && (v(b), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(b) {
      if (e.disabled || !a.value) return;
      i.value = !0;
      const h = pu(b);
      d(h.clientX, h.clientY, a.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", m);
    }
    function g() {
      var w;
      if (!a.value) return;
      const b = a.value, h = b.getContext("2d");
      if (!h) return;
      const y = h.createLinearGradient(0, 0, b.width, 0);
      y.addColorStop(0, "hsla(0, 0%, 100%, 1)"), y.addColorStop(1, `hsla(${((w = e.color) == null ? void 0 : w.h) ?? 0}, 100%, 50%, 1)`), h.fillStyle = y, h.fillRect(0, 0, b.width, b.height);
      const p = h.createLinearGradient(0, 0, 0, b.height);
      p.addColorStop(0, "hsla(0, 0%, 0%, 0)"), p.addColorStop(1, "hsla(0, 0%, 0%, 1)"), h.fillStyle = p, h.fillRect(0, 0, b.width, b.height);
    }
    return oe(() => {
      var b;
      return (b = e.color) == null ? void 0 : b.h;
    }, g, {
      immediate: !0
    }), oe(() => [r.value, l.value], (b, h) => {
      g(), o.value = {
        x: s.value.x * b[0] / h[0],
        y: s.value.y * b[1] / h[1]
      };
    }, {
      flush: "post"
    }), oe(() => e.color, () => {
      if (i.value) {
        i.value = !1;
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
    }), It(() => g()), ie(() => _("div", {
      ref: c,
      class: z(["v-color-picker-canvas", e.class]),
      style: Q(e.style),
      onMousedown: f,
      onTouchstartPassive: f
    }, [_("canvas", {
      ref: a,
      width: r.value,
      height: l.value
    }, null), e.color && _("div", {
      class: z(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: Q(u.value)
    }, null)])), {};
  }
});
function Hf(e, t) {
  if (t) {
    const {
      a: n,
      ...i
    } = e;
    return i;
  }
  return e;
}
function Mf(e, t) {
  if (t == null || typeof t == "string") {
    const n = e.a !== 1;
    if (t != null && t.startsWith("rgb(")) {
      const {
        r: a,
        g: r,
        b: l,
        a: o
      } = ht(e);
      return `rgb(${a} ${r} ${l}` + (n ? ` / ${o})` : ")");
    } else if (t != null && t.startsWith("hsl(")) {
      const {
        h: a,
        s: r,
        l,
        a: o
      } = na(e);
      return `hsl(${a} ${Math.round(r * 100)} ${Math.round(l * 100)}` + (n ? ` / ${o})` : ")");
    }
    const i = no(e);
    return e.a === 1 ? i.slice(0, 7) : i;
  }
  if (typeof t == "object") {
    let n;
    return Zt(t, ["r", "g", "b"]) ? n = ht(e) : Zt(t, ["h", "s", "l"]) ? n = na(e) : Zt(t, ["h", "s", "v"]) && (n = e), Hf(n, !Zt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const un = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, da = {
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
  to: ht,
  from: An
};
var Ol;
const Ff = {
  ...da,
  inputs: (Ol = da.inputs) == null ? void 0 : Ol.slice(0, 3)
}, fa = {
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
  to: na,
  from: Da
}, Df = {
  ...fa,
  inputs: fa.inputs.slice(0, 3)
}, os = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: no,
  from: Gu
}, $f = {
  ...os,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, Yt = {
  rgb: Ff,
  rgba: da,
  hsl: Df,
  hsla: fa,
  hex: $f,
  hexa: os
}, Uf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return _("div", {
    class: "v-color-picker-edit__input"
  }, [_("input", Nl(Rl(n)), null), _("span", null, [t])]);
}, Gf = $({
  color: Object,
  disabled: Boolean,
  mode: {
    type: String,
    default: "rgba",
    validator: (e) => Object.keys(Yt).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(Yt),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(Yt).includes(t))
  },
  ...ue()
}, "VColorPickerEdit"), jf = yt({
  name: "VColorPickerEdit",
  props: Gf(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = E(() => e.modes.map((r) => ({
      ...Yt[r],
      name: r
    }))), a = E(() => {
      var o;
      const r = i.value.find((s) => s.name === e.mode);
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
            v && n("update:color", r.from(c(l ?? r.to(un), v.value)));
          }
        };
      });
    });
    return ie(() => {
      var r;
      return _("div", {
        class: z(["v-color-picker-edit", e.class]),
        style: Q(e.style)
      }, [(r = a.value) == null ? void 0 : r.map((l) => k(Uf, l, null)), i.value.length > 1 && k(Ya, {
        icon: "$unfold",
        size: "x-small",
        variant: "plain",
        onClick: () => {
          const l = i.value.findIndex((o) => o.name === e.mode);
          n("update:mode", i.value[(l + 1) % i.value.length].name);
        }
      }, null)]);
    }), {};
  }
}), ur = Symbol.for("vuetify:v-slider");
function zf(e, t, n) {
  const i = n === "vertical", a = t.getBoundingClientRect(), r = "touches" in e ? e.touches[0] : e;
  return i ? r.clientY - (a.top + a.height / 2) : r.clientX - (a.left + a.width / 2);
}
function Wf(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const qf = $({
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
  ...Bt({
    elevation: 2
  }),
  ripple: {
    type: Boolean,
    default: !0
  }
}, "Slider"), Xf = (e) => {
  const t = E(() => parseFloat(e.min)), n = E(() => parseFloat(e.max)), i = E(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), a = E(() => Math.max(pr(i.value), pr(t.value)));
  function r(l) {
    if (l = parseFloat(l), i.value <= 0) return l;
    const o = Me(l, t.value, n.value), s = t.value % i.value;
    let u = Math.round((o - s) / i.value) * i.value + s;
    return o > u && u + i.value > n.value && (u = n.value), parseFloat(Math.min(u, n.value).toFixed(a.value));
  }
  return {
    min: t,
    max: n,
    step: i,
    decimals: a,
    roundValue: r
  };
}, Zf = (e) => {
  let {
    props: t,
    steps: n,
    onSliderStart: i,
    onSliderMove: a,
    onSliderEnd: r,
    getActiveThumb: l
  } = e;
  const {
    isRtl: o
  } = rt(), s = N(() => t.reverse), u = E(() => t.direction === "vertical"), c = E(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, b = E(() => parseInt(t.thumbSize, 10)), h = E(() => parseInt(t.tickSize, 10)), y = E(() => parseInt(t.trackSize, 10)), p = E(() => (f.value - d.value) / v.value), w = N(() => t.disabled), P = E(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), S = E(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), x = E(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), A = re(!1), H = re(0), G = Z(), F = Z();
  function C(j) {
    var Rn;
    const U = (Rn = G.value) == null ? void 0 : Rn.$el;
    if (!U) return;
    const se = t.direction === "vertical", fe = se ? "top" : "left", Pe = se ? "height" : "width", we = se ? "clientY" : "clientX", {
      [fe]: ve,
      [Pe]: qt
    } = U.getBoundingClientRect(), Nn = Wf(j, we);
    let mn = Me((Nn - ve - H.value) / qt) || 0;
    return (se ? c.value : c.value !== o.value) && (mn = 1 - mn), g(d.value + mn * (f.value - d.value));
  }
  const T = (j) => {
    const U = C(j);
    U != null && r({
      value: U
    }), A.value = !1, H.value = 0;
  }, O = (j) => {
    const U = C(j);
    F.value = l(j), F.value && (A.value = !0, F.value.contains(j.target) ? H.value = zf(j, F.value, t.direction) : (H.value = 0, U != null && a({
      value: U
    })), U != null && i({
      value: U
    }), ze(() => {
      var se;
      return (se = F.value) == null ? void 0 : se.focus();
    }));
  }, V = {
    passive: !0,
    capture: !0
  };
  function M(j) {
    const U = C(j);
    U != null && a({
      value: U
    });
  }
  function X(j) {
    j.stopPropagation(), j.preventDefault(), T(j), window.removeEventListener("mousemove", M, V), window.removeEventListener("mouseup", X);
  }
  function ae(j) {
    var U;
    T(j), window.removeEventListener("touchmove", M, V), (U = j.target) == null || U.removeEventListener("touchend", ae);
  }
  function de(j) {
    var U;
    O(j), window.addEventListener("touchmove", M, V), (U = j.target) == null || U.addEventListener("touchend", ae, {
      passive: !1
    });
  }
  function I(j) {
    j.button === 0 && (j.preventDefault(), O(j), window.addEventListener("mousemove", M, V), window.addEventListener("mouseup", X, {
      passive: !1
    }));
  }
  const B = (j) => {
    const U = (j - d.value) / (f.value - d.value) * 100;
    return Me(isNaN(U) ? 0 : U, 0, 100);
  }, L = N(() => t.showTicks), D = E(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((j) => ({
    value: j,
    position: B(j),
    label: j.toString()
  })) : Object.keys(t.ticks).map((j) => ({
    value: parseFloat(j),
    position: B(parseFloat(j)),
    label: t.ticks[j]
  })) : p.value !== 1 / 0 ? vu(p.value + 1).map((j) => {
    const U = d.value + j * v.value;
    return {
      value: U,
      position: B(U)
    };
  }) : [] : []), q = E(() => D.value.some((j) => {
    let {
      label: U
    } = j;
    return !!U;
  })), W = {
    activeThumbRef: F,
    color: N(() => t.color),
    decimals: m,
    disabled: w,
    direction: N(() => t.direction),
    elevation: N(() => t.elevation),
    hasLabels: q,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: A,
    numTicks: p,
    onSliderMousedown: I,
    onSliderTouchstart: de,
    parsedTicks: D,
    parseMouseMove: C,
    position: B,
    readonly: N(() => t.readonly),
    rounded: N(() => t.rounded),
    roundValue: g,
    showTicks: L,
    startOffset: H,
    step: v,
    thumbSize: b,
    thumbColor: P,
    thumbLabel: N(() => t.thumbLabel),
    ticks: N(() => t.ticks),
    tickSize: h,
    trackColor: S,
    trackContainerRef: G,
    trackFillColor: x,
    trackSize: y,
    vertical: u
  };
  return Qe(ur, W), W;
}, Kf = $({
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
  ...ue()
}, "VSliderThumb"), Yf = J()({
  name: "VSliderThumb",
  directives: {
    vRipple: nt
  },
  props: Kf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: i
    } = t;
    const a = xe(ur), {
      isRtl: r,
      rtlClasses: l
    } = rt();
    if (!a) throw new Error("[Vuetify] v-slider-thumb must be used inside v-slider or v-range-slider");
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
      vertical: b,
      readonly: h,
      elevation: y,
      mousePressed: p,
      decimals: w,
      indexFromEnd: P
    } = a, S = E(() => d.value ? void 0 : y.value), {
      elevationClasses: x
    } = Ot(S), {
      textColorClasses: A,
      textColorStyles: H
    } = gt(u), {
      pageup: G,
      pagedown: F,
      end: C,
      home: T,
      left: O,
      right: V,
      down: M,
      up: X
    } = hu, ae = [G, F, C, T, O, V, M, X], de = E(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function I(L, D) {
      if (!ae.includes(L.key)) return;
      L.preventDefault();
      const q = c.value || 0.1, W = (s.value - o.value) / q;
      if ([O, V, M, X].includes(L.key)) {
        const U = (b.value ? [r.value ? O : V, g.value ? M : X] : P.value !== r.value ? [O, X] : [V, X]).includes(L.key) ? 1 : -1, se = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        U === -1 && D === s.value && !se && !Number.isInteger(W) ? D = D - W % 1 * q : D = D + U * q * de.value[se];
      } else if (L.key === T)
        D = o.value;
      else if (L.key === C)
        D = s.value;
      else {
        const j = L.key === F ? 1 : -1;
        D = D - j * q * (W > 100 ? W / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, D));
    }
    function B(L) {
      const D = I(L, e.modelValue);
      D != null && i("update:modelValue", D);
    }
    return ie(() => {
      const L = te(P.value ? 100 - e.position : e.position, "%");
      return _("div", {
        class: z(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && p.value
        }, e.class, l.value]),
        style: Q([{
          "--v-slider-thumb-position": L,
          "--v-slider-thumb-size": te(f.value)
        }, e.style]),
        role: "slider",
        tabindex: d.value ? -1 : 0,
        "aria-label": e.name,
        "aria-valuemin": o.value,
        "aria-valuemax": s.value,
        "aria-valuenow": e.modelValue,
        "aria-readonly": !!h.value,
        "aria-orientation": m.value,
        onKeydown: h.value ? void 0 : B
      }, [_("div", {
        class: z(["v-slider-thumb__surface", A.value, x.value]),
        style: {
          ...H.value
        }
      }, null), De(_("div", {
        class: z(["v-slider-thumb__ripple", A.value]),
        style: Q(H.value)
      }, null), [[nt, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), k(ic, {
        origin: "bottom center"
      }, {
        default: () => {
          var D;
          return [De(_("div", {
            class: "v-slider-thumb__label-container"
          }, [_("div", {
            class: z(["v-slider-thumb__label", A.value])
          }, [_("div", null, [((D = n["thumb-label"]) == null ? void 0 : D.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? w.value : 1)])])]), [[tn, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), Qf = $({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...ue()
}, "VSliderTrack"), Jf = J()({
  name: "VSliderTrack",
  props: Qf(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = xe(ur);
    if (!i) throw new Error("[Vuetify] v-slider-track must be inside v-slider or v-range-slider");
    const {
      color: a,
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
    } = i, {
      roundedClasses: b
    } = ot(l), {
      backgroundColorClasses: h,
      backgroundColorStyles: y
    } = Ye(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: w
    } = Ye(u), P = E(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), S = E(() => f.value ? "height" : "width"), x = E(() => ({
      [P.value]: "0%",
      [S.value]: "100%"
    })), A = E(() => e.stop - e.start), H = E(() => ({
      [P.value]: te(e.start, "%"),
      [S.value]: te(A.value, "%")
    })), G = E(() => o.value ? (f.value ? r.value.slice().reverse() : r.value).map((C, T) => {
      var V;
      const O = C.value !== v.value && C.value !== m.value ? te(C.position, "%") : void 0;
      return _("div", {
        key: C.value,
        class: z(["v-slider-track__tick", {
          "v-slider-track__tick--filled": C.position >= e.start && C.position <= e.stop,
          "v-slider-track__tick--first": C.value === v.value,
          "v-slider-track__tick--last": C.value === m.value
        }]),
        style: {
          [P.value]: O
        }
      }, [(C.label || n["tick-label"]) && _("div", {
        class: "v-slider-track__tick-label"
      }, [((V = n["tick-label"]) == null ? void 0 : V.call(n, {
        tick: C,
        index: T
      })) ?? C.label])]);
    }) : []);
    return ie(() => _("div", {
      class: z(["v-slider-track", b.value, e.class]),
      style: Q([{
        "--v-slider-track-size": te(d.value),
        "--v-slider-tick-size": te(s.value)
      }, e.style])
    }, [_("div", {
      class: z(["v-slider-track__background", p.value, {
        "v-slider-track__background--opacity": !!a.value || !c.value
      }]),
      style: {
        ...x.value,
        ...w.value
      }
    }, null), _("div", {
      class: z(["v-slider-track__fill", h.value]),
      style: {
        ...H.value,
        ...y.value
      }
    }, null), o.value && _("div", {
      class: z(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [G.value])])), {};
  }
}), ev = $({
  ...Ja(),
  ...qf(),
  ...tr(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), il = J()({
  name: "VSlider",
  props: ev(),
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
    const a = Z(), {
      rtlClasses: r
    } = rt(), l = Xf(e), o = Ae(e, "modelValue", void 0, (S) => l.roundValue(S ?? l.min.value)), {
      min: s,
      max: u,
      mousePressed: c,
      roundValue: d,
      onSliderMousedown: f,
      onSliderTouchstart: v,
      trackContainerRef: m,
      position: g,
      hasLabels: b,
      readonly: h
    } = Zf({
      props: e,
      steps: l,
      onSliderStart: () => {
        i("start", o.value);
      },
      onSliderEnd: (S) => {
        let {
          value: x
        } = S;
        const A = d(x);
        o.value = A, i("end", A);
      },
      onSliderMove: (S) => {
        let {
          value: x
        } = S;
        return o.value = d(x);
      },
      getActiveThumb: () => {
        var S;
        return (S = a.value) == null ? void 0 : S.$el;
      }
    }), {
      isFocused: y,
      focus: p,
      blur: w
    } = er(e), P = E(() => g(o.value));
    return ie(() => {
      const S = ii.filterProps(e), x = !!(e.label || n.label || n.prepend);
      return k(ii, ne({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || b.value,
          "v-slider--focused": y.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, r.value, e.class],
        style: e.style
      }, S, {
        focused: y.value
      }), {
        ...n,
        prepend: x ? (A) => {
          var H, G;
          return _(pe, null, [((H = n.label) == null ? void 0 : H.call(n, A)) ?? (e.label ? k(Qa, {
            id: A.id.value,
            class: "v-slider__label",
            text: e.label
          }, null) : void 0), (G = n.prepend) == null ? void 0 : G.call(n, A)]);
        } : void 0,
        default: (A) => {
          let {
            id: H,
            messagesId: G
          } = A;
          return _("div", {
            class: "v-slider__container",
            onMousedown: h.value ? void 0 : f,
            onTouchstartPassive: h.value ? void 0 : v
          }, [_("input", {
            id: H.value,
            name: e.name || H.value,
            disabled: !!e.disabled,
            readonly: !!e.readonly,
            tabindex: "-1",
            value: o.value
          }, null), k(Jf, {
            ref: m,
            start: 0,
            stop: P.value
          }, {
            "tick-label": n["tick-label"]
          }), k(Yf, {
            ref: a,
            "aria-describedby": G.value,
            focused: y.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (F) => o.value = F,
            position: P.value,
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
}), tv = $({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...ue()
}, "VColorPickerPreview"), nv = yt({
  name: "VColorPickerPreview",
  props: tv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const i = new AbortController();
    Ra(() => i.abort());
    async function a() {
      if (!vr || e.disabled) return;
      const r = new window.EyeDropper();
      try {
        const l = await r.open({
          signal: i.signal
        }), o = An(xt(l.sRGBHex));
        n("update:color", {
          ...e.color ?? un,
          ...o
        });
      } catch {
      }
    }
    return ie(() => {
      var r, l;
      return _("div", {
        class: z(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: Q(e.style)
      }, [vr && _("div", {
        class: "v-color-picker-preview__eye-dropper",
        key: "eyeDropper"
      }, [k(Ya, {
        density: "comfortable",
        disabled: e.disabled,
        icon: "$eyeDropper",
        variant: "plain",
        onClick: a
      }, null)]), _("div", {
        class: "v-color-picker-preview__dot"
      }, [_("div", {
        style: {
          background: eo(e.color ?? un)
        }
      }, null)]), _("div", {
        class: "v-color-picker-preview__sliders"
      }, [k(il, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (r = e.color) == null ? void 0 : r.h,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? un,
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
      }, null), !e.hideAlpha && k(il, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((l = e.color) == null ? void 0 : l.a) ?? 1,
        "onUpdate:modelValue": (o) => n("update:color", {
          ...e.color ?? un,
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
}), iv = {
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
}, av = {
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
}, rv = {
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
}, lv = {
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
}, ov = {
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
}, sv = {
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
}, uv = {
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
}, cv = {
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
}, dv = {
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
}, fv = {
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
}, vv = {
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
}, hv = {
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
}, gv = {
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
}, mv = {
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
}, bv = {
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
}, yv = {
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
}, pv = {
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
}, wv = {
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
}, Sv = {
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
}, Cv = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, _v = {
  red: iv,
  pink: av,
  purple: rv,
  deepPurple: lv,
  indigo: ov,
  blue: sv,
  lightBlue: uv,
  cyan: cv,
  teal: dv,
  green: fv,
  lightGreen: vv,
  lime: hv,
  yellow: gv,
  amber: mv,
  orange: bv,
  deepOrange: yv,
  brown: pv,
  blueGrey: wv,
  grey: Sv,
  shades: Cv
}, kv = $({
  swatches: {
    type: Array,
    default: () => Ev(_v)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...ue()
}, "VColorPickerSwatches");
function Ev(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const xv = yt({
  name: "VColorPickerSwatches",
  props: kv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    return ie(() => _("div", {
      class: z(["v-color-picker-swatches", e.class]),
      style: Q([{
        maxHeight: te(e.maxHeight)
      }, e.style])
    }, [_("div", null, [e.swatches.map((i) => _("div", {
      class: "v-color-picker-swatches__swatch"
    }, [i.map((a) => {
      const r = xt(a), l = An(r), o = Jl(r);
      return _("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => l && n("update:color", l)
      }, [_("div", {
        style: {
          background: o
        }
      }, [e.color && ut(e.color, l) ? k(_e, {
        size: "x-small",
        icon: "$success",
        color: zu(a, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Pv = Ua("v-picker-title"), ss = $({
  color: String,
  ...Gt(),
  ...ue(),
  ...pt(),
  ...Bt(),
  ...yi(),
  ...Za(),
  ...lt(),
  ...Re(),
  ...Ve()
}, "VSheet"), al = J()({
  name: "VSheet",
  props: ss(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: i
    } = Ue(e), {
      backgroundColorClasses: a,
      backgroundColorStyles: r
    } = Ye(() => e.color), {
      borderClasses: l
    } = jt(e), {
      dimensionStyles: o
    } = wt(e), {
      elevationClasses: s
    } = Ot(e), {
      locationStyles: u
    } = pi(e), {
      positionClasses: c
    } = Ka(e), {
      roundedClasses: d
    } = ot(e);
    return ie(() => k(e.tag, {
      class: z(["v-sheet", i.value, a.value, l.value, s.value, c.value, d.value, e.class]),
      style: Q([r.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), us = $({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...ss()
}, "VPicker"), rl = J()({
  name: "VPicker",
  props: us(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = Ye(() => e.color);
    return ie(() => {
      const r = al.filterProps(e), l = !!(e.title || n.title);
      return k(al, ne(r, {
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
            class: z([i.value]),
            style: Q([a.value])
          }, [l && k(Pv, {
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && k(Ne, {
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
}), Av = $({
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
    validator: (e) => Object.keys(Yt).includes(e)
  },
  modes: {
    type: Array,
    default: () => Object.keys(Yt),
    validator: (e) => Array.isArray(e) && e.every((t) => Object.keys(Yt).includes(t))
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
  ...us({
    hideHeader: !0
  })
}, "VColorPicker"), Tv = yt({
  name: "VColorPicker",
  props: Av(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Ae(e, "mode"), a = Z(null), r = Ae(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = An(xt(c));
      } catch (f) {
        return Dt(f), null;
      }
      return d;
    }, (c) => c ? Mf(c, e.modelValue) : null), l = E(() => r.value ? {
      ...r.value,
      h: a.value ?? r.value.h
    } : null), {
      rtlClasses: o
    } = rt();
    let s = !0;
    oe(r, (c) => {
      if (!s) {
        s = !0;
        return;
      }
      c && (a.value = c.h);
    }, {
      immediate: !0
    });
    const u = (c) => {
      s = !1, a.value = c.h, r.value = c;
    };
    return gn(() => {
      e.modes.includes(i.value) || (i.value = e.modes[0]);
    }), an({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ie(() => {
      const c = rl.filterProps(e);
      return k(rl, ne(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": eo({
            ...l.value ?? un,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => _(pe, null, [!e.hideCanvas && k(Rf, {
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
        }, [!e.hideSliders && k(nv, {
          key: "preview",
          color: l.value,
          "onUpdate:color": u,
          hideAlpha: !i.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && k(jf, {
          key: "edit",
          modes: e.modes,
          mode: i.value,
          "onUpdate:mode": (d) => i.value = d,
          color: l.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && k(xv, {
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
}), Iv = {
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
function Bv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return _("div", {
    class: z(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function ll(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => _i(t));
}
function _i(e) {
  let t = [];
  if (!e) return t;
  const n = Iv[e];
  if (e !== n) {
    if (e.includes(",")) return ol(e);
    if (e.includes("@")) return ll(e);
    n.includes(",") ? t = ol(n) : n.includes("@") ? t = ll(n) : n && t.push(_i(n));
  }
  return [Bv(e, t)];
}
function ol(e) {
  return e.replace(/\s/g, "").split(",").map(_i);
}
const Ov = $({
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
  ...pt(),
  ...Bt(),
  ...Ve()
}, "VSkeletonLoader"), Lv = J()({
  name: "VSkeletonLoader",
  props: Ov(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: i,
      backgroundColorStyles: a
    } = Ye(() => e.color), {
      dimensionStyles: r
    } = wt(e), {
      elevationClasses: l
    } = Ot(e), {
      themeClasses: o
    } = Ue(e), {
      t: s
    } = mi(), u = E(() => _i(tt(e.type).join(",")));
    return ie(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return _("div", ne({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, i.value, l.value],
        style: [a.value, c ? r.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Vv = $({
  id: String,
  interactive: Boolean,
  text: String,
  ...nn(or({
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
}, "VTooltip"), Nv = J()({
  name: "VTooltip",
  props: Vv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const i = Ae(e, "modelValue"), {
      scopeId: a
    } = lr(), r = Ut(), l = N(() => e.id || `v-tooltip-${r}`), o = Z(), s = E(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = E(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = N(() => e.transition != null ? e.transition : i.value ? "scale-transition" : "fade-transition"), d = E(() => ne({
      "aria-describedby": l.value
    }, e.activatorProps));
    return ie(() => {
      const f = ri.filterProps(e);
      return k(ri, ne({
        ref: o,
        class: ["v-tooltip", {
          "v-tooltip--interactive": e.interactive
        }, e.class],
        style: e.style,
        id: l.value
      }, f, {
        modelValue: i.value,
        "onUpdate:modelValue": (v) => i.value = v,
        transition: c.value,
        absolute: !0,
        location: s.value,
        origin: u.value,
        persistent: !0,
        role: "tooltip",
        activatorProps: d.value,
        _disableGlobalStack: !0
      }, a), {
        activator: n.activator,
        default: function() {
          var b;
          for (var v = arguments.length, m = new Array(v), g = 0; g < v; g++)
            m[g] = arguments[g];
          return ((b = n.default) == null ? void 0 : b.call(n, ...m)) ?? e.text;
        }
      });
    }), Ci({}, o);
  }
}), Rv = { class: "d-flex" }, Hv = { class: "gs-alert-bar__content" }, Mv = { class: "gs-alert-bar__icon" }, Fv = { class: "d-flex flex-column" }, Dv = ["innerHTML"], $v = ["innerHTML"], Uv = /* @__PURE__ */ Te({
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
    return (i, a) => (Y(), ce("div", {
      class: z(n.value),
      role: "alert"
    }, [
      _("div", Rv, [
        _("div", Hv, [
          _("div", Mv, [
            k(Ce(_e), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          _("div", Fv, [
            i.title ? (Y(), ce("span", {
              key: 0,
              class: "title",
              innerHTML: i.title
            }, null, 8, Dv)) : He("", !0),
            _("span", {
              class: "message",
              innerHTML: i.message
            }, null, 8, $v)
          ])
        ])
      ])
    ], 2));
  }
}), Ge = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, a] of t)
    n[i] = a;
  return n;
}, Gv = /* @__PURE__ */ Ge(Uv, [["__scopeId", "data-v-5fb92636"]]), jv = {
  key: 1,
  class: "text"
}, zv = /* @__PURE__ */ Te({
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
    return (l, o) => De((Y(), We(vi(n.value), {
      class: z(a.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: Q({ width: l.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: Se(() => [
        t.icon && !t.loading ? (Y(), We(Ce(_e), {
          key: 0,
          class: "icon"
        }, {
          default: Se(() => [
            Mt(ye(t.icon), 1)
          ]),
          _: 1
        })) : He("", !0),
        l.$slots.default ? (Y(), ce("span", jv, [
          et(l.$slots, "default", {}, void 0, !0)
        ])) : He("", !0),
        t.loading ? (Y(), We(Ce(So), {
          key: 2,
          size: r.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : He("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [nt, i.value]
    ]);
  }
}), Wv = /* @__PURE__ */ Ge(zv, [["__scopeId", "data-v-c9c252f8"]]);
var qv = Object.defineProperty, Xv = Object.defineProperties, Zv = Object.getOwnPropertyDescriptors, oi = Object.getOwnPropertySymbols, cs = Object.prototype.hasOwnProperty, ds = Object.prototype.propertyIsEnumerable, sl = (e, t, n) => t in e ? qv(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, on = (e, t) => {
  for (var n in t || (t = {}))
    cs.call(t, n) && sl(e, n, t[n]);
  if (oi)
    for (var n of oi(t))
      ds.call(t, n) && sl(e, n, t[n]);
  return e;
}, Kv = (e, t) => Xv(e, Zv(t)), fs = (e, t) => {
  var n = {};
  for (var i in e)
    cs.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && oi)
    for (var i of oi(e))
      t.indexOf(i) < 0 && ds.call(e, i) && (n[i] = e[i]);
  return n;
}, ul;
function Yv(e, t) {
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
function ki(e) {
  return !!(e && typeof e.then == "function");
}
function jn(e, t) {
  return ki(e) ? Promise.resolve(e).then(t) : t(e);
}
function $i(e, t, n) {
  function i(a) {
    const r = t(a);
    throw e.emit(r), console.error(r), r;
  }
  try {
    const a = n();
    return ki(a) ? a.catch(i) : a;
  } catch (a) {
    i(a);
  }
}
function cl(e) {
  const t = (Array.isArray(e) ? e : [e]).map((r) => `'${r}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Qv(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function vs(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function st(e) {
  return vs(e) || [];
}
function Jv(e, t) {
  return Qv(t) ? st(t == null ? void 0 : t[e]) : st(t);
}
function va(e) {
  return Array.from(new Set(e));
}
function hs(e) {
  return e && e.replace(/\/+$/, "");
}
function eh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const th = (e, t) => fetch(e, t);
function nh(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const gs = (e = th) => (t, n) => {
  let i = nh(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function _t(e) {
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
function ih(e, t, n) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function r(s) {
    const u = new Set(t());
    a.forEach((c) => {
      (s === void 0 || (s == null ? void 0 : s.findIndex((f) => u.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let l = [];
  function o() {
    if (l.length === 0)
      return;
    const s = l;
    l = [], i.forEach((d) => {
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
      return i.add(s), {
        unsubscribe: () => {
          i.delete(s);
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
      a.add(u);
      const c = {
        unsubscribe: () => {
          a.delete(u);
        },
        subscribeNs: (d) => (st(d).forEach((f) => u.namespaces.add(f)), d === void 0 && u.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function ah(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const a = Object.freeze({
    onPendingLanguageChange: _t(i),
    onLanguageChange: _t(i),
    onLoadingChange: _t(i),
    onFetchingChange: _t(i),
    onInitialLoaded: _t(i),
    onRunningChange: _t(i),
    onCacheChange: _t(i),
    onUpdate: ih(i, e, t),
    onPermanentChange: _t(i),
    onError: _t(i),
    setEmitterActive(r) {
      n = r;
    },
    on: (r, l) => {
      switch (r) {
        case "pendingLanguage":
          return a.onPendingLanguageChange.listen(l);
        case "language":
          return a.onLanguageChange.listen(l);
        case "loading":
          return a.onLoadingChange.listen(l);
        case "fetching":
          return a.onFetchingChange.listen(l);
        case "initialLoad":
          return a.onInitialLoaded.listen(l);
        case "running":
          return a.onRunningChange.listen(l);
        case "cache":
          return a.onCacheChange.listen(l);
        case "update":
          return a.onUpdate.listen(l);
        case "permanentChange":
          return a.onPermanentChange.listen(l);
        case "error":
          return a.onError.listen(l);
      }
    }
  });
  return a.onInitialLoaded.listen(() => a.onUpdate.emit()), a.onLanguageChange.listen(() => a.onUpdate.emit()), a.onCacheChange.listen(({ value: r }) => a.onUpdate.emit([r.namespace], !0)), a;
}
class dl extends Error {
  constructor(t, n, i = !1) {
    const { language: a, namespace: r } = t;
    super(`Tolgee: Failed to fetch record for "${a}"${r && ` and "${r}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = a, this.namespace = r;
  }
}
class rh extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class fl extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const ms = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        ms(i).forEach((a, r) => {
          t.set(n + "." + r, a);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, pn = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, kt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function lh(e, t, n, i, a, r, l) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, b, h) {
    const y = kt(g);
    s.set(y, {
      data: ms(b),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function b(p) {
      const w = new dl(g, p);
      throw e.onError.emit(w), console.error(w), w;
    }
    const h = t(g);
    if (ki(h)) {
      const p = await h.catch(b);
      if (p !== void 0)
        return p;
    }
    const y = u[kt(g)];
    if (typeof y == "function")
      try {
        return await y();
      } catch (p) {
        b(p);
      }
    else
      return y;
  }
  async function v(g, b) {
    let h;
    if (b)
      try {
        h = await n(g);
      } catch (y) {
        const p = new dl(g, y, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(g)), h;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([b, h]) => {
        if (typeof h != "function") {
          const y = pn(b), p = s.get(b);
          (!p || p.version === 0) && d(y, h, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(g, b) {
      d(g, b, c);
    },
    exists(g, b = !1) {
      const h = s.get(kt(g));
      return h && b ? h.version === c : !!h;
    },
    getRecord(g) {
      var b;
      return (b = s.get(kt(i(g)))) === null || b === void 0 ? void 0 : b.data;
    },
    getTranslation(g, b) {
      var h;
      return (h = s.get(kt(g))) === null || h === void 0 ? void 0 : h.data.get(b);
    },
    getTranslationNs(g, b, h) {
      var y;
      for (const p of g)
        for (const w of b) {
          const P = (y = s.get(kt({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(h);
          if (P != null)
            return [p];
        }
      return va(g);
    },
    getTranslationFallback(g, b, h) {
      var y;
      for (const p of g)
        for (const w of b) {
          const P = (y = s.get(kt({ language: w, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(h);
          if (P != null)
            return P;
        }
    },
    changeTranslation(g, b, h) {
      var y;
      const p = (y = s.get(kt(g))) === null || y === void 0 ? void 0 : y.data;
      p == null || p.set(b, h), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: b }));
    },
    isFetching(g) {
      if (a())
        return !0;
      if (g === void 0)
        return o.size > 0;
      const b = st(g);
      return !!Array.from(o.keys()).find((h) => b.includes(pn(h).namespace));
    },
    isLoading(g, b) {
      const h = st(b);
      return !!(a() || Array.from(o.keys()).find((y) => {
        const p = pn(y);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, b) {
      const h = g.map((p) => {
        const w = i(p), P = kt(w), S = o.get(P);
        if (S)
          return {
            new: !1,
            promise: S,
            keyObject: w,
            cacheKey: P
          };
        const x = v(w, b) || Promise.resolve(void 0);
        return o.set(P, x), {
          new: !0,
          promise: x,
          keyObject: w,
          cacheKey: P
        };
      });
      r.notify(), l.notify();
      const y = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, w) => {
        const P = o.get(p.cacheKey) !== p.promise;
        if (p.new && !P) {
          o.delete(p.cacheKey);
          const S = y[w];
          S ? m.addRecord(p.keyObject, S) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), r.notify(), l.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([b, h]) => Object.assign(Object.assign({}, pn(b)), { data: h.data }));
    }
  });
  return m;
}
function bs(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
const oh = {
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
}, ha = "invalid", sh = "https://app.tolgee.io", uh = ({ key: e }) => e, ch = {
  defaultNs: "",
  observerOptions: oh,
  observerType: "invisible",
  onFormatError: ha,
  apiUrl: sh,
  fetch: gs(),
  onTranslationMissing: uh
}, ga = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function vl(e, t) {
  const n = ga(ch, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = hs(n.apiUrl), e != null && e.fetch && (n.fetch = gs(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function dh(e, t, n, i, a, r, l, o) {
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
  }, c = async ({ keysAndDefaults: C, target: T }) => {
    var O;
    const V = C.map(({ key: M, ns: X, defaultValue: ae }) => ({
      key: M,
      defaultValue: ae,
      fallbackNamespaces: i(X),
      namespace: a({ key: M, ns: X })[0],
      translation: r({
        key: M,
        ns: X
      })
    }));
    (O = u.ui) === null || O === void 0 || O.handleElementClick(V, T);
  }, d = (C, T) => {
    var O;
    return ((O = u.observer) === null || O === void 0 ? void 0 : O.findPositions(C, T)) || [];
  };
  function f(C) {
    const T = r({
      key: C.key,
      ns: C.ns
    });
    return F.formatTranslation(Object.assign(Object.assign({}, C), { translation: T, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function m(C) {
    u.observer = C == null ? void 0 : C();
  }
  function g() {
    return !!u.observer;
  }
  function b(C) {
    C && u.formatters.push(C);
  }
  function h(C) {
    u.finalFormatter = C;
  }
  function y(C) {
    s.ui = C;
  }
  function p() {
    return !!s.ui;
  }
  function w(C) {
    u.languageStorage = C;
  }
  function P(C) {
    u.languageDetector = C;
  }
  function S() {
    return $i(o.onError, (C) => new fl("Tolgee: Failed to load language", C), () => {
      var C;
      return (C = u.languageStorage) === null || C === void 0 ? void 0 : C.getLanguage(v());
    });
  }
  function x() {
    if (!u.languageDetector)
      return;
    const C = n();
    return $i(o.onError, (T) => new rh("Tolgee: Failed to detect language", T), () => {
      var T;
      return (T = u.languageDetector) === null || T === void 0 ? void 0 : T.getLanguage(Object.assign({ availableLanguages: C }, v()));
    });
  }
  function A(C) {
    C && u.backends.push(C);
  }
  function H(C) {
    u.devBackend = C;
  }
  function G(C, T) {
    const O = Object.freeze({
      setFinalFormatter: h,
      addFormatter: b,
      setObserver: m,
      hasObserver: g,
      setUi: y,
      hasUi: p,
      setDevBackend: H,
      addBackend: A,
      setLanguageDetector: P,
      setLanguageStorage: w
    });
    T(C, O);
  }
  const F = Object.freeze({
    addPlugin: G,
    findPositions: d,
    run() {
      var C, T;
      const { apiKey: O, apiUrl: V, projectId: M, observerOptions: X, tagNewKeys: ae, filterTag: de } = t();
      u.ui = (C = s.ui) === null || C === void 0 ? void 0 : C.call(s, {
        apiKey: O,
        apiUrl: V,
        projectId: M,
        highlight: F.highlight,
        changeTranslation: l,
        findPositions: d,
        onPermanentChange: (I) => o.onPermanentChange.emit(I),
        tagNewKeys: ae,
        filterTag: de
      }), (T = u.observer) === null || T === void 0 || T.run({
        mouseHighlight: !0,
        options: X,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var C;
      u.ui = void 0, (C = u.observer) === null || C === void 0 || C.stop();
    },
    getLanguageStorage() {
      return u.languageStorage;
    },
    getInitialLanguage() {
      const C = n(), T = S();
      return jn(T, (O) => (!C || C.includes(O)) && O ? O : x());
    },
    setStoredLanguage(C) {
      return $i(o.onError, (T) => new fl("Tolgee: Failed to store language", T), () => {
        var T;
        return (T = u.languageStorage) === null || T === void 0 ? void 0 : T.setLanguage(C, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: C, namespace: T }) => {
      for (const O of u.backends) {
        const V = await O.getRecord(Object.assign({
          language: C,
          namespace: T
        }, v()));
        if (V !== void 0)
          return V;
      }
    },
    getBackendDevRecord: async ({ language: C, namespace: T }) => {
      var O;
      const { apiKey: V, apiUrl: M, projectId: X, filterTag: ae } = t();
      return (O = u.devBackend) === null || O === void 0 ? void 0 : O.getRecord(Object.assign({
        apiKey: V,
        apiUrl: M,
        projectId: X,
        language: C,
        namespace: T,
        filterTag: ae
      }, v()));
    },
    getLanguageDetector() {
      return u.languageDetector;
    },
    retranslate() {
      var C;
      (C = u.observer) === null || C === void 0 || C.retranslate();
    },
    highlight: (C, T) => {
      var O, V;
      return ((V = (O = u.observer) === null || O === void 0 ? void 0 : O.highlight) === null || V === void 0 ? void 0 : V.call(O, C, T)) || { unhighlight() {
      } };
    },
    unwrap(C) {
      var T;
      return u.observer ? (T = u.observer) === null || T === void 0 ? void 0 : T.unwrap(C) : { text: C, keys: [] };
    },
    wrap(C) {
      var T;
      return u.observer ? (T = u.observer) === null || T === void 0 ? void 0 : T.wrap(C) : C.translation;
    },
    hasDevBackend() {
      return !!F.getDevBackend();
    },
    formatTranslation(C) {
      var T, { formatEnabled: O } = C, V = bs(C, ["formatEnabled"]);
      const { key: M, translation: X, defaultValue: ae, noWrap: de, params: I, ns: B, orEmpty: L } = V, D = X ?? ae;
      let q = "";
      X == null && (q = t().onTranslationMissing(V));
      let W = D ?? (L ? "" : q);
      const j = e(), U = O || !(!((T = u.observer) === null || T === void 0) && T.outputNotFormattable), se = (fe) => u.observer && !de ? u.observer.wrap({
        key: M,
        translation: fe,
        defaultValue: ae,
        params: I,
        ns: B
      }) : fe;
      W = se(W);
      try {
        if (D && j && U)
          for (const fe of u.formatters)
            W = fe.format({
              translation: W,
              language: j,
              params: I
            });
        u.finalFormatter && D && j && U && (W = u.finalFormatter.format({
          translation: W,
          language: j,
          params: I
        }));
      } catch (fe) {
        console.error(fe);
        const Pe = eh(fe) || ha, we = t().onFormatError, ve = typeof we;
        ve === "string" ? W = we : ve === "function" ? W = we(Pe, V) : W = ha, W = se(W);
      }
      return W;
    }
  });
  return F;
}
const hl = (e, t, n) => {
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
function fh(e, t, n) {
  let i = vl(), a;
  const r = Object.freeze({
    init(l) {
      i = vl(l, i);
    },
    isRunning() {
      return i.isRunning;
    },
    setRunning(l) {
      i.isRunning !== l && (i.isRunning = l, n.emit(l));
    },
    isInitialLoading() {
      return i.isInitialLoading;
    },
    setInitialLoading(l) {
      i.isInitialLoading = l;
    },
    getLanguage() {
      return i.language || i.initialOptions.language;
    },
    setLanguage(l) {
      i.language !== l && (i.language = l, e.emit(l));
    },
    getPendingLanguage() {
      return i.pendingLanguage || r.getLanguage();
    },
    setPendingLanguage(l) {
      i.pendingLanguage !== l && (i.pendingLanguage = l, t.emit(l));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, i.initialOptions), a);
    },
    addActiveNs(l) {
      st(l).forEach((s) => {
        const u = i.activeNamespaces.get(s);
        u !== void 0 ? i.activeNamespaces.set(s, u + 1) : i.activeNamespaces.set(s, 1);
      });
    },
    removeActiveNs(l) {
      st(l).forEach((s) => {
        const u = i.activeNamespaces.get(s);
        u !== void 0 && u > 1 ? i.activeNamespaces.set(s, u - 1) : i.activeNamespaces.delete(s);
      });
    },
    getRequiredNamespaces() {
      return va([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...st(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(l) {
      const o = l || r.getLanguage();
      return o ? va([
        o,
        ...Jv(o, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return st(i.initialOptions.fallbackNs);
    },
    getDefaultNs(l) {
      return l === void 0 ? i.initialOptions.defaultNs : l;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const l = Object.keys(i.initialOptions.staticData).map((o) => pn(o).language);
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
      l ? a = Object.assign(Object.assign({}, l), { apiUrl: hs(l.apiUrl) }) : a = void 0;
    }
  });
  return r;
}
function vh(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: a, language: r } = e, l = bs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: r
  }), { params: Object.assign({}, l) });
}
const si = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, vh(i)), n)), n;
};
function hh({ options: e }) {
  const t = ah(s, u), n = hl(!1, () => l.isFetching(), t.onFetchingChange.emit), i = hl(!1, () => P.isLoading(), t.onLoadingChange.emit), a = fh(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), r = dh(a.getLanguage, a.getInitialOptions, a.getAvailableLanguages, c, b, h, f, t), l = lh(t, r.getBackendRecord, r.getBackendDevRecord, a.withDefaultNs, a.isInitialLoading, n, i);
  e && v(e);
  let o;
  t.onUpdate.listen(() => {
    a.isRunning() && r.retranslate();
  });
  function s() {
    return a.getFallbackNs();
  }
  function u(S) {
    return a.getDefaultNs(S);
  }
  function c(S) {
    return [...st(u(S)), ...s()];
  }
  function d(S) {
    return [
      ...st(S ?? u()),
      ...a.getRequiredNamespaces()
    ];
  }
  function f(S, x, A) {
    const H = a.withDefaultNs(S), G = l.getTranslation(H, x);
    return l.changeTranslation(H, x, A), {
      revert() {
        l.changeTranslation(H, x, G);
      }
    };
  }
  function v(S) {
    a.init(S), l.addStaticData(a.getInitialOptions().staticData);
  }
  function m(S, x) {
    const A = a.getFallbackLangs(S), H = d(x), G = [];
    return A.forEach((F) => {
      H.forEach((C) => {
        l.exists({ language: F, namespace: C }, !0) || G.push({ language: F, namespace: C });
      });
    }), G;
  }
  function g(S, x) {
    const A = m(S, x);
    if (A.length)
      return jn(P.loadRecords(A), () => {
      });
  }
  function b({ key: S, ns: x }) {
    const A = a.getFallbackLangs(), H = c(x ?? void 0);
    return l.getTranslationNs(H, A, S);
  }
  function h({ key: S, ns: x, language: A }) {
    const H = c(x ?? void 0), G = a.getFallbackLangs(A);
    return l.getTranslationFallback(H, G, S);
  }
  function y() {
    const S = jn(p(), () => g());
    if (ki(S))
      return a.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(S).then(() => {
        a.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (a.getLanguage())
      return;
    const x = r.getInitialLanguage();
    return jn(x, (A) => {
      const H = A || a.getInitialOptions().defaultLanguage;
      H && a.setLanguage(H);
    });
  }
  function w() {
    if ((r.getLanguageDetector() || r.getLanguageStorage()) && !a.getAvailableLanguages())
      throw new Error(cl("availableLanguages"));
    if (!a.getLanguage() && !a.getInitialOptions().defaultLanguage)
      throw new Error(cl(["defaultLanguage", "language"]));
  }
  const P = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), a), r), l), {
    init: v,
    getTranslation: h,
    changeTranslation: f,
    getTranslationNs: b,
    getDefaultAndFallbackNs: c,
    findPositions: r.findPositions,
    getRequiredRecords: m,
    async changeLanguage(S) {
      a.getPendingLanguage() === S && a.getLanguage() === S || (a.setPendingLanguage(S), a.isRunning() && await g(S), S === a.getPendingLanguage() && (a.setLanguage(S), await r.setStoredLanguage(S)));
    },
    async addActiveNs(S, x) {
      x || a.addActiveNs(S), a.isRunning() && await g(void 0, S);
    },
    loadRecords(S) {
      return l.loadRecords(S, P.isDev());
    },
    async loadRecord(S) {
      return (await P.loadRecords([S]))[0];
    },
    isLoading(S) {
      return l.isLoading(a.getLanguage(), S);
    },
    isLoaded(S) {
      const x = a.getLanguage();
      if (!x)
        return !1;
      const A = a.getFallbackLangs(x), H = d(S), G = [];
      return A.forEach((F) => {
        H.forEach((C) => {
          l.exists({ language: F, namespace: C }) || G.push({ language: F, namespace: C });
        });
      }), G.length === 0;
    },
    t: (...S) => {
      const x = si(...S), A = h(x);
      return r.formatTranslation(Object.assign(Object.assign({}, x), { translation: A }));
    },
    isDev() {
      return !!(a.getInitialOptions().apiKey && a.getInitialOptions().apiUrl);
    },
    run() {
      return w(), a.isRunning() || (a.setRunning(!0), r.run(), o = y()), Promise.resolve(o);
    },
    stop() {
      a.isRunning() && (r.stop(), a.setRunning(!1));
    }
  }));
  return P;
}
function gh(e) {
  const t = hh({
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
const mh = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = ga(e.options, n), t;
    },
    init(n) {
      const i = gh(ga(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, ys = 0, ma = 1, bh = 2;
let yh = class extends Error {
  constructor(t, n, i) {
    let a, r = "";
    t === ys ? a = "Empty parameter" : t === ma ? (a = "Unexpected character", r = "Did you forget to use FormatIcu to render ICU message syntax?") : a = "Unexpected end", super(`Tolgee parser: ${a} at ${n} in "${i}"` + (r ? `
` + r : "")), this.code = t, this.index = n;
  }
};
function gl(e) {
  return /\s/.test(e);
}
const Vt = 0, ba = 1, zn = 2, Ui = 3, Gi = 4, ph = /* @__PURE__ */ new Set([
  zn,
  ba,
  Vt
]), ya = "'", wh = /* @__PURE__ */ new Set(["{", "}", ya]), Sh = (e) => /[0-9a-zA-Z_]/.test(e);
function Ch(e) {
  let t = Vt, n = "", i = "", a = "";
  const r = [], l = [];
  let o = 0;
  function s(f) {
    throw new yh(f, o, e);
  }
  const u = () => {
    r.push(n), n = "";
  }, c = () => {
    Sh(a) || s(ma), i += a;
  }, d = () => {
    i === "" && s(ys), l.push(i), i = "";
  };
  for (o = 0; o < e.length; o++)
    switch (a = e[o], t) {
      case Vt:
        a === ya ? (n += a, t = ba) : a === "{" ? (u(), t = Ui) : (n += a, t = Vt);
        break;
      case ba:
        wh.has(a) ? (n = n.slice(0, -1) + a, t = zn) : (n += a, t = Vt);
        break;
      case zn:
        a === ya ? t = Vt : (n += a, t = zn);
        break;
      case Ui:
        a === "}" ? (d(), t = Vt) : gl(a) ? i !== "" && (d(), t = Gi) : (c(), t = Ui);
        break;
      case Gi:
        a == "}" ? t = Vt : gl(a) ? t = Gi : s(ma);
    }
  return ph.has(t) || s(bh), u(), [r, l];
}
function _h(e, t) {
  const [n, i] = Ch(e), a = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const l = t == null ? void 0 : t[i[r - 1]];
    if (l === void 0)
      throw new Error(`Missing parameter "${i[r - 1]}" in "${e}"`);
    a.push(String(l)), a.push(n[r]);
  }
  return a.join("");
}
function kh() {
  return {
    format: ({ translation: e, params: t }) => _h(e, t)
  };
}
const Eh = () => (e, t) => (t.setFinalFormatter(kh()), e);
var ji = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, ml = {};
(function(e) {
  function t(h, y) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(y);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function i(h) {
    for (var y = 0, p = Math.min(256 * 256, h.length + 1), w = new Uint16Array(p), P = [], S = 0; ; ) {
      var x = y < h.length;
      if (!x || S >= p - 1) {
        var A = w.subarray(0, S), H = A;
        if (P.push(String.fromCharCode.apply(null, H)), !x)
          return P.join("");
        h = h.subarray(y), y = 0, S = 0;
      }
      var G = h[y++];
      if ((G & 128) === 0)
        w[S++] = G;
      else if ((G & 224) === 192) {
        var F = h[y++] & 63;
        w[S++] = (G & 31) << 6 | F;
      } else if ((G & 240) === 224) {
        var F = h[y++] & 63, C = h[y++] & 63;
        w[S++] = (G & 31) << 12 | F << 6 | C;
      } else if ((G & 248) === 240) {
        var F = h[y++] & 63, C = h[y++] & 63, T = h[y++] & 63, O = (G & 7) << 18 | F << 12 | C << 6 | T;
        O > 65535 && (O -= 65536, w[S++] = O >>> 10 & 1023 | 55296, O = 56320 | O & 1023), w[S++] = O;
      }
    }
  }
  function a(h) {
    for (var y = 0, p = h.length, w = 0, P = Math.max(32, p + (p >>> 1) + 7), S = new Uint8Array(P >>> 3 << 3); y < p; ) {
      var x = h.charCodeAt(y++);
      if (x >= 55296 && x <= 56319) {
        if (y < p) {
          var A = h.charCodeAt(y);
          (A & 64512) === 56320 && (++y, x = ((x & 1023) << 10) + (A & 1023) + 65536);
        }
        if (x >= 55296 && x <= 56319)
          continue;
      }
      if (w + 4 > S.length) {
        P += 8, P *= 1 + y / h.length * 2, P = P >>> 3 << 3;
        var H = new Uint8Array(P);
        H.set(S), S = H;
      }
      if ((x & 4294967168) === 0) {
        S[w++] = x;
        continue;
      } else if ((x & 4294965248) === 0)
        S[w++] = x >>> 6 & 31 | 192;
      else if ((x & 4294901760) === 0)
        S[w++] = x >>> 12 & 15 | 224, S[w++] = x >>> 6 & 63 | 128;
      else if ((x & 4292870144) === 0)
        S[w++] = x >>> 18 & 7 | 240, S[w++] = x >>> 12 & 63 | 128, S[w++] = x >>> 6 & 63 | 128;
      else
        continue;
      S[w++] = x & 63 | 128;
    }
    return S.slice ? S.slice(0, w) : S.subarray(0, w);
  }
  var r = "Failed to ", l = function(h, y, p) {
    if (h)
      throw new Error("".concat(r).concat(y, ": the '").concat(p, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, s = o ? n : a;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(h, y) {
    return l(y && y.stream, "encode", "stream"), s(h);
  };
  function c(h) {
    var y;
    try {
      var p = new Blob([h], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(p);
      var w = new XMLHttpRequest();
      return w.open("GET", y, !1), w.send(), w.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
    }
  }
  var d = !o && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = i;
  o ? v = t : d && (v = function(h) {
    try {
      return c(h);
    } catch {
      return i(h);
    }
  });
  var m = "construct 'TextDecoder'", g = "".concat(r, " ").concat(m, ": the ");
  function b(h, y) {
    l(y && y.fatal, m, "fatal"), h = h || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(h) : p = f.indexOf(h.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(g, " encoding label provided ('").concat(h, "') is invalid."));
    this.encoding = h, this.fatal = !1, this.ignoreBOM = !1;
  }
  b.prototype.decode = function(h, y) {
    l(y && y.stream, "decode", "stream");
    var p;
    return h instanceof Uint8Array ? p = h : h.buffer instanceof ArrayBuffer ? p = new Uint8Array(h.buffer) : p = new Uint8Array(h), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || b;
})(typeof window < "u" ? window : ji);
const xh = /* @__PURE__ */ Yv({
  __proto__: null,
  default: ml
}, [ml]);
(ul = console.assert) == null || ul.call(console, xh);
function Ph(e, t) {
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
function Ah({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: a = 300
}) {
  let r = !1;
  const l = () => new Promise((s, u) => {
    const c = Ph(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(m, a);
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
      for (let s = 0; s < i; s++) {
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
function Th() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: a } = Ah({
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
const Ih = "tolgee-in-context-tools.umd.min.js", Bh = "@tolgee/in-context-tools", Oh = "InContextTools", Lh = "https://cdn.jsdelivr.net/npm";
function Vh(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (a) => n(a.error)), document.head.appendChild(i);
  });
}
let zi = null;
function Nh(e) {
  return zi || (zi = Vh(
    `${Lh}/@tolgee/web@${e}/dist/${Ih}`
  ).then(() => window[Bh][Oh])), zi;
}
const ps = "__tolgee_apiKey", ws = "__tolgee_apiUrl";
function bl() {
  const e = sessionStorage.getItem(ps) || void 0, t = sessionStorage.getItem(ws) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Rh() {
  sessionStorage.removeItem(ps), sessionStorage.removeItem(ws);
}
function Hh(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Ss = () => (e) => e;
const Mh = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Mh() && (Ss = () => (e) => {
  const t = Th(), n = () => ({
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
    const r = await Nh(
      "prerelease"
    );
    return (l) => {
      const o = bl();
      return l.addPlugin(r({ credentials: o })), l;
    };
  };
  return e.on("running", ({ value: r }) => {
    r && Hh(() => {
      t.update(n()).catch(Rh);
    });
  }), bl() && i().then((r) => {
    e.addPlugin(r);
  }).catch((r) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(r);
  }), e;
});
const Fh = (e, t, n, i) => {
  var a = i, { signal: r } = a, l = fs(a, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, on({ signal: o.signal }, l));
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
function yl(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const Dh = ({ namespace: e, language: t, prefix: n }) => e ? `${yl(n)}/${e}/${t}.json` : `${yl(n)}/${t}.json`;
function $h(e) {
  return e.json();
}
const pl = {
  prefix: "/i18n",
  getPath: Dh,
  getData: $h,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function Uh(e) {
  const t = Kv(on(on({}, pl), e), {
    headers: on(on({}, pl.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: a,
    headers: r,
    timeout: l,
    fallbackOnFail: o
  } = t, s = fs(t, [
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
        const v = await Fh(d, f, l, on({
          headers: r
        }, s));
        if (!v.ok)
          throw new Error(`${v.url} ${v.status}`);
        return await a(v);
      } catch (v) {
        if (o)
          return;
        throw v;
      }
    }
  };
}
const Gh = (e) => (t, n) => (n.addBackend(Uh(e)), t);
function jh() {
  return mh().use(Ss());
}
const zh = () => (e) => e;
Te({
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
    const t = xe("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = E(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const a = n.value.getRequiredRecords(e.language).map(({ namespace: r, language: l }) => r ? `${r}:${l}` : l).filter((r) => {
          var l;
          return !(!((l = e.staticData) === null || l === void 0) && l[r]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${a.map((r) => `"${r}"`).join(", ")}`);
      }
    }
    It(() => {
      t.value.isInitialRender = !1;
    });
    const i = Z(!n.value.isLoaded());
    return gn(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Ra(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Cs = (e) => {
  const t = vs(e), n = xe("tolgeeContext"), i = E(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const a = Z(s()), r = i.value.onNsUpdate(() => {
    a.value = s(), l.value = !i.value.isLoaded(t);
  });
  r.subscribeNs(t), i.value.addActiveNs(t), Ra(() => {
    r == null || r.unsubscribe(), i.value.removeActiveNs(t);
  });
  const l = Z(!i.value.isLoaded(t)), o = (u) => {
    r.subscribeNs(u);
  };
  function s() {
    return (u) => {
      var c;
      const d = (c = u.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return o(d), i.value.t(Object.assign(Object.assign({}, u), { ns: d }));
    };
  }
  return { t: a, isLoading: l };
};
Te({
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
    const { t: e } = Cs();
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
const Ei = (e) => {
  const { t, isLoading: n } = Cs(e);
  return { t: E(() => (...a) => {
    const r = si(...a);
    return t.value(r);
  }), isLoading: n };
}, Wh = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), a = Z({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", a), i) {
      const r = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...o) => {
        const s = si(...o);
        return n.t(Object.assign({}, s));
      } }), l = () => Object.assign(Object.assign({}, a.value.tolgee), { t: (...o) => {
        const s = si(...o);
        return n.t(Object.assign(Object.assign({}, s), { noWrap: !0 }));
      } });
      a.value.tolgee = l(), oe(() => a.value.isInitialRender, (o) => {
        o || (a.value.tolgee = r());
      });
    }
    a.value.tolgee.on("cache", () => {
      a.value.tolgee = Object.freeze(Object.assign({}, a.value.tolgee));
    }), e.config.globalProperties.$t = (...r) => a.value.tolgee.t(...r), e.config.globalProperties.$tolgee = a.value.tolgee;
  }
}, qh = ["disabled", "aria-label"], Xh = {
  key: 0,
  class: "gs-copy-button__label"
}, Zh = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, Kh = 2e3, Yh = /* @__PURE__ */ Te({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: a } = Ei(), r = Z(!1);
    let l;
    const o = E(() => n.disabled || n.text === ""), s = E(() => r.value ? a.value("copied") : n.label ?? a.value("copy"));
    async function u() {
      var c;
      if (!o.value) {
        try {
          if (!((c = navigator.clipboard) != null && c.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (d) {
          i("error", d);
          return;
        }
        r.value = !0, clearTimeout(l), l = setTimeout(() => r.value = !1, Kh), i("copied");
      }
    }
    return at(() => clearTimeout(l)), (c, d) => (Y(), ce("button", {
      type: "button",
      class: z([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        { "gs-copy-button--icon-only": !n.label, "gs-copy-button--copied": r.value }
      ]),
      disabled: o.value,
      "aria-label": n.label ? void 0 : s.value,
      onClick: u
    }, [
      k(Ce(_e), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: Se(() => [
          Mt(ye(r.value ? "mdi-check" : "mdi-content-copy"), 1)
        ]),
        _: 1
      }),
      n.label ? (Y(), ce("span", Xh, ye(s.value), 1)) : He("", !0),
      _("span", Zh, ye(r.value ? Ce(a)("copied") : ""), 1)
    ], 10, qh));
  }
}), _s = /* @__PURE__ */ Ge(Yh, [["__scopeId", "data-v-8b524231"]]), Qh = { class: "gs-code-block__header" }, Jh = {
  key: 0,
  class: "gs-code-block__title"
}, eg = { class: "gs-code-block__pre" }, tg = /* @__PURE__ */ Te({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Ei();
    return (i, a) => (Y(), ce("div", {
      class: z(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      _("div", Qh, [
        t.title ? (Y(), ce("span", Jh, ye(t.title), 1)) : He("", !0),
        k(_s, {
          class: "gs-code-block__copy",
          text: t.code,
          label: Ce(n)("copy"),
          size: "small",
          onCopied: a[0] || (a[0] = (r) => i.$emit("copied")),
          onError: a[1] || (a[1] = (r) => i.$emit("error", r))
        }, null, 8, ["text", "label"])
      ]),
      _("pre", eg, [
        _("code", null, ye(t.code), 1)
      ])
    ], 2));
  }
}), ng = /* @__PURE__ */ Ge(tg, [["__scopeId", "data-v-e96395c3"]]), ig = ["aria-label"], ag = {
  key: 0,
  class: "gs-color-picker-label"
}, rg = { class: "sr-only" }, lg = /* @__PURE__ */ Te({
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
    const n = e, i = t, { t: a } = Ei(), r = E(() => n.placeholder ?? a.value("select_a_color")), l = E(
      () => {
        var o;
        return (o = n.colorModes) != null && o.length ? n.colorModes : ["hex"];
      }
    );
    return (o, s) => (Y(), We(Ce(sr), {
      "close-on-content-click": !1,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: Se(({ props: u }) => [
        _("div", ne({
          "aria-label": `Open color picker. Current color: ${o.modelValue || "white"}`,
          class: ["gs-color-picker", { "gs-color-picker-disabled": o.disabled }],
          role: "button",
          tabindex: "0"
        }, u, {
          onClick: s[2] || (s[2] = fr(() => {
          }, ["stop"]))
        }), [
          o.label ? (Y(), ce("label", ag, ye(o.label), 1)) : He("", !0),
          k(Ce(li), {
            "aria-label": o.label || r.value,
            disabled: o.disabled,
            "model-value": o.modelValue,
            placeholder: r.value,
            flat: "",
            readonly: "",
            variant: "outlined",
            "onUpdate:modelValue": s[1] || (s[1] = (c) => i("update:modelValue", c))
          }, hi({
            prepend: Se(() => [
              _("div", {
                style: Q({ backgroundColor: o.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, [
                _("span", rg, ye(o.modelValue || "white"), 1)
              ], 4)
            ]),
            _: 2
          }, [
            o.clearable && o.modelValue && !o.disabled ? {
              name: "append",
              fn: Se(() => [
                k(Ce(_e), {
                  "aria-label": "Clear color selection",
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: s[0] || (s[0] = fr((c) => i("update:modelValue", ""), ["stop"]))
                })
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, ig)
      ]),
      default: Se(() => [
        k(Ce(Vf), null, {
          default: Se(() => [
            k(Ce(ls), { class: "pa-0" }, {
              default: Se(() => [
                k(Ce(Tv), {
                  "aria-label": `Color picker for ${o.label || "color selection"}`,
                  "model-value": o.modelValue,
                  modes: l.value,
                  "onUpdate:modelValue": s[3] || (s[3] = (u) => i("update:modelValue", u))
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
}), og = /* @__PURE__ */ Ge(lg, [["__scopeId", "data-v-bc7772c6"]]), sg = ["disabled", "aria-pressed", "aria-label", "title", "onClick"], ug = {
  key: 0,
  class: "gs-filter__title"
}, wl = 48, cg = /* @__PURE__ */ Te({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    iconOnly: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, i = t;
    function a(d) {
      d.value !== n.modelValue && i("update:modelValue", d.value);
    }
    const r = Z(null), l = Z(!1), o = Z(!1);
    function s() {
      const d = r.value;
      d && (l.value = d.scrollLeft > 1, o.value = d.scrollLeft + d.clientWidth < d.scrollWidth - 1);
    }
    function u(d) {
      var b, h;
      const f = r.value, v = f == null ? void 0 : f.querySelector(".gs-filter__option--active");
      if (!f || !v) return;
      const m = v.offsetLeft, g = m + v.offsetWidth;
      m < f.scrollLeft ? (b = f.scrollTo) == null || b.call(f, { left: m - wl, behavior: d }) : g > f.scrollLeft + f.clientWidth && ((h = f.scrollTo) == null || h.call(f, { left: g + wl - f.clientWidth, behavior: d }));
    }
    let c;
    return It(() => {
      u("auto"), s(), typeof ResizeObserver < "u" && r.value && (c = new ResizeObserver(s), c.observe(r.value));
    }), at(() => c == null ? void 0 : c.disconnect()), oe(
      () => n.modelValue,
      () => u("smooth"),
      { flush: "post" }
    ), oe(() => n.categories, s, { flush: "post" }), (d, f) => (Y(), ce("div", {
      ref_key: "root",
      ref: r,
      class: z([
        "gs-filter",
        `gs-filter--${d.variant}`,
        { "gs-filter--icon-only": d.iconOnly },
        { "gs-filter--fade-start": l.value, "gs-filter--fade-end": o.value }
      ]),
      role: "group",
      onScrollPassive: s
    }, [
      (Y(!0), ce(pe, null, Ft(d.categories, (v) => (Y(), ce("button", {
        key: v.value,
        type: "button",
        class: z(["gs-filter__option", { "gs-filter__option--active": v.value === d.modelValue }]),
        style: Q(v.activeColor ? { "--gs-filter-active-bg": v.activeColor } : void 0),
        disabled: v.disabled,
        "aria-pressed": v.value === d.modelValue,
        "aria-label": d.iconOnly ? v.title : void 0,
        title: d.iconOnly ? v.title : void 0,
        onClick: (m) => a(v)
      }, [
        et(d.$slots, "icon", {
          category: v,
          active: v.value === d.modelValue
        }, void 0, !0),
        d.iconOnly ? He("", !0) : (Y(), ce("span", ug, ye(v.title), 1))
      ], 14, sg))), 128))
    ], 34));
  }
}), dg = /* @__PURE__ */ Ge(cg, [["__scopeId", "data-v-3656d202"]]), fg = Te({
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
}), vg = { class: "gs-tabs" }, hg = ["disabled", "onClick"];
function gg(e, t, n, i, a, r) {
  return Y(), ce("div", vg, [
    (Y(!0), ce(pe, null, Ft(e.tabs, (l, o) => (Y(), ce("button", {
      key: o,
      class: z(["gs-tab", { active: e.modelValue === l.value }]),
      disabled: l.disabled,
      onClick: (s) => e.selectTab(l)
    }, ye(l.label), 11, hg))), 128))
  ]);
}
const mg = /* @__PURE__ */ Ge(fg, [["render", gg], ["__scopeId", "data-v-b020e60d"]]), bg = ["src"], yg = /* @__PURE__ */ Te({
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
    return (r, l) => (Y(), ce("div", {
      style: Q({
        backgroundColor: `${a.value}`,
        gap: r.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      r.icon && r.icon.startsWith("mdi") ? (Y(), We(_e, {
        key: 0,
        icon: r.icon,
        size: "16px",
        style: Q({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : r.icon && !r.icon.startsWith("mdi") ? (Y(), ce("img", {
        key: 1,
        src: r.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, bg)) : He("", !0),
      _("span", {
        style: Q({ color: n.value, fontWeight: r.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ye(r.label), 5)
    ], 4));
  }
}), pg = /* @__PURE__ */ Ge(yg, [["__scopeId", "data-v-6b4861a9"]]), wg = /* @__PURE__ */ Te({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    const t = Object.keys(Hl());
    return (n, i) => (Y(), We(Ef, ne({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, n.$attrs), hi({ _: 2 }, [
      Ft(Ce(t), (a) => ({
        name: a,
        fn: Se((r) => [
          et(n.$slots, a, Nl(Rl(r ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Sg = /* @__PURE__ */ Ge(wg, [["__scopeId", "data-v-6bd0f20a"]]), Cg = /* @__PURE__ */ Te({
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
    return (i, a) => (Y(), ce("hr", {
      style: Q({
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
}), _g = /* @__PURE__ */ Ge(Cg, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var pa = 9e15, Wt = 1e9, wa = "0123456789abcdef", ui = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ci = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Sa = {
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
  maxE: pa,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, ks, Pt, le = !0, xi = "[DecimalError] ", $t = xi + "Invalid argument: ", Es = xi + "Precision limit exceeded", xs = xi + "crypto unavailable", Ps = "[object Decimal]", $e = Math.floor, Oe = Math.pow, kg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Eg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, xg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, As = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ct = 1e7, ee = 7, Pg = 9007199254740991, Ag = ui.length - 1, Ca = ci.length - 1, R = { toStringTag: Ps };
R.absoluteValue = R.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), K(e);
};
R.ceil = function() {
  return K(new this.constructor(this), this.e + 1, 2);
};
R.clampedTo = R.clamp = function(e, t) {
  var n, i = this, a = i.constructor;
  if (e = new a(e), t = new a(t), !e.s || !t.s) return new a(NaN);
  if (e.gt(t)) throw Error($t + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new a(i);
};
R.comparedTo = R.cmp = function(e) {
  var t, n, i, a, r = this, l = r.d, o = (e = new r.constructor(e)).d, s = r.s, u = e.s;
  if (!l || !o)
    return !s || !u ? NaN : s !== u ? s : l === o ? 0 : !l ^ s < 0 ? 1 : -1;
  if (!l[0] || !o[0]) return l[0] ? s : o[0] ? -u : 0;
  if (s !== u) return s;
  if (r.e !== e.e) return r.e > e.e ^ s < 0 ? 1 : -1;
  for (i = l.length, a = o.length, t = 0, n = i < a ? i : a; t < n; ++t)
    if (l[t] !== o[t]) return l[t] > o[t] ^ s < 0 ? 1 : -1;
  return i === a ? 0 : i > a ^ s < 0 ? 1 : -1;
};
R.cosine = R.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + ee, i.rounding = 1, n = Tg(i, Ls(i, n)), i.precision = e, i.rounding = t, K(Pt == 2 || Pt == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
R.cubeRoot = R.cbrt = function() {
  var e, t, n, i, a, r, l, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (le = !1, r = c.s * Oe(c.s * c, 1 / 3), !r || Math.abs(r) == 1 / 0 ? (n = Fe(c.d), e = c.e, (r = (e - n.length + 1) % 3) && (n += r == 1 || r == -2 ? "0" : "00"), r = Oe(n, 1 / 3), e = $e((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), r == 1 / 0 ? n = "5e" + e : (n = r.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(r.toString()), l = (e = d.precision) + 3; ; )
    if (o = i, s = o.times(o).times(o), u = s.plus(c), i = ke(u.plus(c).times(o), u.plus(s), l + 2, 1), Fe(o.d).slice(0, l) === (n = Fe(i.d)).slice(0, l))
      if (n = n.slice(l - 3, l + 1), n == "9999" || !a && n == "4999") {
        if (!a && (K(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          i = o;
          break;
        }
        l += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (K(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return le = !0, K(i, e, d.rounding, t);
};
R.decimalPlaces = R.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - $e(this.e / ee)) * ee, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
R.dividedBy = R.div = function(e) {
  return ke(this, new this.constructor(e));
};
R.dividedToIntegerBy = R.divToInt = function(e) {
  var t = this, n = t.constructor;
  return K(ke(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
R.equals = R.eq = function(e) {
  return this.cmp(e) === 0;
};
R.floor = function() {
  return K(new this.constructor(this), this.e + 1, 3);
};
R.greaterThan = R.gt = function(e) {
  return this.cmp(e) > 0;
};
R.greaterThanOrEqualTo = R.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
R.hyperbolicCosine = R.cosh = function() {
  var e, t, n, i, a, r = this, l = r.constructor, o = new l(1);
  if (!r.isFinite()) return new l(r.s ? 1 / 0 : NaN);
  if (r.isZero()) return o;
  n = l.precision, i = l.rounding, l.precision = n + Math.max(r.e, r.sd()) + 4, l.rounding = 1, a = r.d.length, a < 32 ? (e = Math.ceil(a / 3), t = (1 / Ai(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), r = fn(l, 1, r.times(t), new l(1), !0);
  for (var s, u = e, c = new l(8); u--; )
    s = r.times(r), r = o.minus(s.times(c.minus(s.times(c))));
  return K(r, l.precision = n, l.rounding = i, !0);
};
R.hyperbolicSine = R.sinh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  if (!a.isFinite() || a.isZero()) return new r(a);
  if (t = r.precision, n = r.rounding, r.precision = t + Math.max(a.e, a.sd()) + 4, r.rounding = 1, i = a.d.length, i < 3)
    a = fn(r, 2, a, a, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, a = a.times(1 / Ai(5, e)), a = fn(r, 2, a, a, !0);
    for (var l, o = new r(5), s = new r(16), u = new r(20); e--; )
      l = a.times(a), a = a.times(o.plus(l.times(s.times(l).plus(u))));
  }
  return r.precision = t, r.rounding = n, K(a, t, n, !0);
};
R.hyperbolicTangent = R.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, ke(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
R.inverseCosine = R.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, a = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ft(t, i, a) : new t(0) : new t(NaN) : e.isZero() ? ft(t, i + 4, a).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = a, e.times(2));
};
R.inverseHyperbolicCosine = R.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, le = !1, n = n.times(n).minus(1).sqrt().plus(n), le = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
R.inverseHyperbolicSine = R.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, le = !1, n = n.times(n).plus(1).sqrt().plus(n), le = !0, i.precision = e, i.rounding = t, n.ln());
};
R.inverseHyperbolicTangent = R.atanh = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isFinite() ? a.e >= 0 ? new r(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (e = r.precision, t = r.rounding, i = a.sd(), Math.max(i, e) < 2 * -a.e - 1 ? K(new r(a), e, t, !0) : (r.precision = n = i - a.e, a = ke(a.plus(1), new r(1).minus(a), n + e, 1), r.precision = e + 4, r.rounding = 1, a = a.ln(), r.precision = e, r.rounding = t, a.times(0.5))) : new r(NaN);
};
R.inverseSine = R.asin = function() {
  var e, t, n, i, a = this, r = a.constructor;
  return a.isZero() ? new r(a) : (t = a.abs().cmp(1), n = r.precision, i = r.rounding, t !== -1 ? t === 0 ? (e = ft(r, n + 4, i).times(0.5), e.s = a.s, e) : new r(NaN) : (r.precision = n + 6, r.rounding = 1, a = a.div(new r(1).minus(a.times(a)).sqrt().plus(1)).atan(), r.precision = n, r.rounding = i, a.times(2)));
};
R.inverseTangent = R.atan = function() {
  var e, t, n, i, a, r, l, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding;
  if (u.isFinite()) {
    if (u.isZero())
      return new c(u);
    if (u.abs().eq(1) && d + 4 <= Ca)
      return l = ft(c, d + 4, f).times(0.25), l.s = u.s, l;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Ca)
      return l = ft(c, d + 4, f).times(0.5), l.s = u.s, l;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ee + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (le = !1, t = Math.ceil(o / ee), i = 1, s = u.times(u), l = new c(u), a = u; e !== -1; )
    if (a = a.times(s), r = l.minus(a.div(i += 2)), a = a.times(s), l = r.plus(a.div(i += 2)), l.d[t] !== void 0) for (e = t; l.d[e] === r.d[e] && e--; ) ;
  return n && (l = l.times(2 << n - 1)), le = !0, K(l, c.precision = d, c.rounding = f, !0);
};
R.isFinite = function() {
  return !!this.d;
};
R.isInteger = R.isInt = function() {
  return !!this.d && $e(this.e / ee) > this.d.length - 2;
};
R.isNaN = function() {
  return !this.s;
};
R.isNegative = R.isNeg = function() {
  return this.s < 0;
};
R.isPositive = R.isPos = function() {
  return this.s > 0;
};
R.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
R.lessThan = R.lt = function(e) {
  return this.cmp(e) < 0;
};
R.lessThanOrEqualTo = R.lte = function(e) {
  return this.cmp(e) < 1;
};
R.logarithm = R.log = function(e) {
  var t, n, i, a, r, l, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding, v = 5;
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
  if (le = !1, o = d + v, l = Ht(u, o), i = t ? di(c, o + 10) : Ht(e, o), s = ke(l, i, o, 1), xn(s.d, a = d, f))
    do
      if (o += 10, l = Ht(u, o), i = t ? di(c, o + 10) : Ht(e, o), s = ke(l, i, o, 1), !r) {
        +Fe(s.d).slice(a + 1, a + 15) + 1 == 1e14 && (s = K(s, d + 1, 0));
        break;
      }
    while (xn(s.d, a += 10, f));
  return le = !0, K(s, d, f);
};
R.minus = R.sub = function(e) {
  var t, n, i, a, r, l, o, s, u, c, d, f, v = this, m = v.constructor;
  if (e = new m(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new m(NaN) : v.d ? e.s = -e.s : e = new m(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (u = v.d, f = e.d, o = m.precision, s = m.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new m(v);
    else return new m(s === 3 ? -0 : 0);
    return le ? K(e, o, s) : e;
  }
  if (n = $e(e.e / ee), c = $e(v.e / ee), u = u.slice(), r = c - n, r) {
    for (d = r < 0, d ? (t = u, r = -r, l = f.length) : (t = f, n = c, l = u.length), i = Math.max(Math.ceil(o / ee), l) + 2, r > i && (r = i, t.length = 1), t.reverse(), i = r; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = u.length, l = f.length, d = i < l, d && (l = i), i = 0; i < l; i++)
      if (u[i] != f[i]) {
        d = u[i] < f[i];
        break;
      }
    r = 0;
  }
  for (d && (t = u, u = f, f = t, e.s = -e.s), l = u.length, i = f.length - l; i > 0; --i) u[l++] = 0;
  for (i = f.length; i > r; ) {
    if (u[--i] < f[i]) {
      for (a = i; a && u[--a] === 0; ) u[a] = ct - 1;
      --u[a], u[i] += ct;
    }
    u[i] -= f[i];
  }
  for (; u[--l] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (e.d = u, e.e = Pi(u, n), le ? K(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
R.modulo = R.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? K(new i(n), i.precision, i.rounding) : (le = !1, i.modulo == 9 ? (t = ke(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = ke(n, e, 0, i.modulo, 1), t = t.times(e), le = !0, n.minus(t));
};
R.naturalExponential = R.exp = function() {
  return _a(this);
};
R.naturalLogarithm = R.ln = function() {
  return Ht(this);
};
R.negated = R.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, K(e);
};
R.plus = R.add = function(e) {
  var t, n, i, a, r, l, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), le ? K(e, o, s) : e;
  if (r = $e(d.e / ee), i = $e(e.e / ee), u = u.slice(), a = r - i, a) {
    for (a < 0 ? (n = u, a = -a, l = c.length) : (n = c, i = r, l = u.length), r = Math.ceil(o / ee), l = r > l ? r + 1 : l + 1, a > l && (a = l, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (l = u.length, a = c.length, l - a < 0 && (a = l, n = c, c = u, u = n), t = 0; a; )
    t = (u[--a] = u[a] + c[a] + t) / ct | 0, u[a] %= ct;
  for (t && (u.unshift(t), ++i), l = u.length; u[--l] == 0; ) u.pop();
  return e.d = u, e.e = Pi(u, i), le ? K(e, o, s) : e;
};
R.precision = R.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error($t + e);
  return n.d ? (t = Ts(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
R.round = function() {
  var e = this, t = e.constructor;
  return K(new t(e), e.e + 1, t.rounding);
};
R.sine = R.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + ee, i.rounding = 1, n = Bg(i, Ls(i, n)), i.precision = e, i.rounding = t, K(Pt > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
R.squareRoot = R.sqrt = function() {
  var e, t, n, i, a, r, l = this, o = l.d, s = l.e, u = l.s, c = l.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? l : 1 / 0);
  for (le = !1, u = Math.sqrt(+l), u == 0 || u == 1 / 0 ? (t = Fe(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = $e((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), i = new c(t)) : i = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (r = i, i = r.plus(ke(l, r, n + 2, 1)).times(0.5), Fe(r.d).slice(0, n) === (t = Fe(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !a && t == "4999") {
        if (!a && (K(r, s + 1, 0), r.times(r).eq(l))) {
          i = r;
          break;
        }
        n += 4, a = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (K(i, s + 1, 1), e = !i.times(i).eq(l));
        break;
      }
  return le = !0, K(i, s, c.rounding, e);
};
R.tangent = R.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = ke(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, K(Pt == 2 || Pt == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
R.times = R.mul = function(e) {
  var t, n, i, a, r, l, o, s, u, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = $e(c.e / ee) + $e(e.e / ee), s = f.length, u = v.length, s < u && (r = f, f = v, v = r, l = s, s = u, u = l), r = [], l = s + u, i = l; i--; ) r.push(0);
  for (i = u; --i >= 0; ) {
    for (t = 0, a = s + i; a > i; )
      o = r[a] + v[i] * f[a - i - 1] + t, r[a--] = o % ct | 0, t = o / ct | 0;
    r[a] = (r[a] + t) % ct | 0;
  }
  for (; !r[--l]; ) r.pop();
  return t ? ++n : r.shift(), e.d = r, e.e = Pi(r, n), le ? K(e, d.precision, d.rounding) : e;
};
R.toBinary = function(e, t) {
  return cr(this, 2, e, t);
};
R.toDecimalPlaces = R.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (Xe(e, 0, Wt), t === void 0 ? t = i.rounding : Xe(t, 0, 8), K(n, e + n.e + 1, t));
};
R.toExponential = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = mt(i, !0) : (Xe(e, 0, Wt), t === void 0 ? t = a.rounding : Xe(t, 0, 8), i = K(new a(i), e + 1, t), n = mt(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
R.toFixed = function(e, t) {
  var n, i, a = this, r = a.constructor;
  return e === void 0 ? n = mt(a) : (Xe(e, 0, Wt), t === void 0 ? t = r.rounding : Xe(t, 0, 8), i = K(new r(a), e + a.e + 1, t), n = mt(i, !1, e + i.e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
R.toFraction = function(e) {
  var t, n, i, a, r, l, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), i = s = new g(0), t = new g(i), r = t.e = Ts(m) - v.e - 1, l = r % ee, t.d[0] = Oe(10, l < 0 ? ee + l : l), e == null)
    e = r > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error($t + o);
    e = o.gt(t) ? r > 0 ? t : u : o;
  }
  for (le = !1, o = new g(Fe(m)), c = g.precision, g.precision = r = m.length * ee * 2; d = ke(o, t, 0, 1, 1), a = n.plus(d.times(i)), a.cmp(e) != 1; )
    n = i, i = a, a = u, u = s.plus(d.times(a)), s = a, a = t, t = o.minus(d.times(a)), o = a;
  return a = ke(e.minus(n), i, 0, 1, 1), s = s.plus(a.times(u)), n = n.plus(a.times(i)), s.s = u.s = v.s, f = ke(u, i, r, 1).minus(v).abs().cmp(ke(s, n, r, 1).minus(v).abs()) < 1 ? [u, i] : [s, n], g.precision = c, le = !0, f;
};
R.toHexadecimal = R.toHex = function(e, t) {
  return cr(this, 16, e, t);
};
R.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : Xe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (le = !1, n = ke(n, e, 0, t, 1).times(e), le = !0, K(n)) : (e.s = n.s, n = e), n;
};
R.toNumber = function() {
  return +this;
};
R.toOctal = function(e, t) {
  return cr(this, 8, e, t);
};
R.toPower = R.pow = function(e) {
  var t, n, i, a, r, l, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Oe(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (i = s.precision, r = s.rounding, e.eq(1)) return K(o, i, r);
  if (t = $e(e.e / ee), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Pg)
    return a = Is(s, o, n, i), e.s < 0 ? new s(1).div(a) : K(a, i, r);
  if (l = o.s, l < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (l = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = l, o;
  }
  return n = Oe(+o, u), t = n == 0 || !isFinite(n) ? $e(u * (Math.log("0." + Fe(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? l / 0 : 0) : (le = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), a = _a(e.times(Ht(o, i + n)), i), a.d && (a = K(a, i + 5, 1), xn(a.d, i, r) && (t = i + 10, a = K(_a(e.times(Ht(o, t + n)), t), t + 5, 1), +Fe(a.d).slice(i + 1, i + 15) + 1 == 1e14 && (a = K(a, i + 1, 0)))), a.s = l, le = !0, s.rounding = r, K(a, i, r));
};
R.toPrecision = function(e, t) {
  var n, i = this, a = i.constructor;
  return e === void 0 ? n = mt(i, i.e <= a.toExpNeg || i.e >= a.toExpPos) : (Xe(e, 1, Wt), t === void 0 ? t = a.rounding : Xe(t, 0, 8), i = K(new a(i), e, t), n = mt(i, e <= i.e || i.e <= a.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
R.toSignificantDigits = R.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (Xe(e, 1, Wt), t === void 0 ? t = i.rounding : Xe(t, 0, 8)), K(new i(n), e, t);
};
R.toString = function() {
  var e = this, t = e.constructor, n = mt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
R.truncated = R.trunc = function() {
  return K(new this.constructor(this), this.e + 1, 1);
};
R.valueOf = R.toJSON = function() {
  var e = this, t = e.constructor, n = mt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function Fe(e) {
  var t, n, i, a = e.length - 1, r = "", l = e[0];
  if (a > 0) {
    for (r += l, t = 1; t < a; t++)
      i = e[t] + "", n = ee - i.length, n && (r += Nt(n)), r += i;
    l = e[t], i = l + "", n = ee - i.length, n && (r += Nt(n));
  } else if (l === 0)
    return "0";
  for (; l % 10 === 0; ) l /= 10;
  return r + l;
}
function Xe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error($t + e);
}
function xn(e, t, n, i) {
  var a, r, l, o;
  for (r = e[0]; r >= 10; r /= 10) --t;
  return --t < 0 ? (t += ee, a = 0) : (a = Math.ceil((t + 1) / ee), t %= ee), r = Oe(10, ee - t), o = e[a] % r | 0, i == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), l = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : l = (n < 4 && o + 1 == r || n > 3 && o + 1 == r / 2) && (e[a + 1] / r / 100 | 0) == Oe(10, t - 2) - 1 || (o == r / 2 || o == 0) && (e[a + 1] / r / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), l = (i || n < 4) && o == 9999 || !i && n > 3 && o == 4999) : l = ((i || n < 4) && o + 1 == r || !i && n > 3 && o + 1 == r / 2) && (e[a + 1] / r / 1e3 | 0) == Oe(10, t - 3) - 1, l;
}
function Wn(e, t, n) {
  for (var i, a = [0], r, l = 0, o = e.length; l < o; ) {
    for (r = a.length; r--; ) a[r] *= t;
    for (a[0] += wa.indexOf(e.charAt(l++)), i = 0; i < a.length; i++)
      a[i] > n - 1 && (a[i + 1] === void 0 && (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
  }
  return a.reverse();
}
function Tg(e, t) {
  var n, i, a;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), a = (1 / Ai(4, n)).toString()) : (n = 16, a = "2.3283064365386962890625e-10"), e.precision += n, t = fn(e, 1, t.times(a), new e(1));
  for (var r = n; r--; ) {
    var l = t.times(t);
    t = l.times(l).minus(l).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var ke = /* @__PURE__ */ function() {
  function e(i, a, r) {
    var l, o = 0, s = i.length;
    for (i = i.slice(); s--; )
      l = i[s] * a + o, i[s] = l % r | 0, o = l / r | 0;
    return o && i.unshift(o), i;
  }
  function t(i, a, r, l) {
    var o, s;
    if (r != l)
      s = r > l ? 1 : -1;
    else
      for (o = s = 0; o < r; o++)
        if (i[o] != a[o]) {
          s = i[o] > a[o] ? 1 : -1;
          break;
        }
    return s;
  }
  function n(i, a, r, l) {
    for (var o = 0; r--; )
      i[r] -= o, o = i[r] < a[r] ? 1 : 0, i[r] = o * l + i[r] - a[r];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, a, r, l, o, s) {
    var u, c, d, f, v, m, g, b, h, y, p, w, P, S, x, A, H, G, F, C, T = i.constructor, O = i.s == a.s ? 1 : -1, V = i.d, M = a.d;
    if (!V || !V[0] || !M || !M[0])
      return new T(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !a.s || (V ? M && V[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          V && V[0] == 0 || !M ? O * 0 : O / 0
        )
      );
    for (s ? (v = 1, c = i.e - a.e) : (s = ct, v = ee, c = $e(i.e / v) - $e(a.e / v)), F = M.length, H = V.length, h = new T(O), y = h.d = [], d = 0; M[d] == (V[d] || 0); d++) ;
    if (M[d] > (V[d] || 0) && c--, r == null ? (S = r = T.precision, l = T.rounding) : o ? S = r + (i.e - a.e) + 1 : S = r, S < 0)
      y.push(1), m = !0;
    else {
      if (S = S / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], S++; (d < H || f) && S--; d++)
          x = f * s + (V[d] || 0), y[d] = x / M | 0, f = x % M | 0;
        m = f || d < H;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), V = e(V, f, s), F = M.length, H = V.length), A = F, p = V.slice(0, F), w = p.length; w < F; ) p[w++] = 0;
        C = M.slice(), C.unshift(0), G = M[0], M[1] >= s / 2 && ++G;
        do
          f = 0, u = t(M, p, F, w), u < 0 ? (P = p[0], F != w && (P = P * s + (p[1] || 0)), f = P / G | 0, f > 1 ? (f >= s && (f = s - 1), g = e(M, f, s), b = g.length, w = p.length, u = t(g, p, b, w), u == 1 && (f--, n(g, F < b ? C : M, b, s))) : (f == 0 && (u = f = 1), g = M.slice()), b = g.length, b < w && g.unshift(0), n(p, g, w, s), u == -1 && (w = p.length, u = t(M, p, F, w), u < 1 && (f++, n(p, F < w ? C : M, w, s))), w = p.length) : u === 0 && (f++, p = [0]), y[d++] = f, u && p[0] ? p[w++] = V[A] || 0 : (p = [V[A]], w = 1);
        while ((A++ < H || p[0] !== void 0) && S--);
        m = p[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (v == 1)
      h.e = c, ks = m;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, K(h, o ? r + h.e + 1 : r, l, m);
    }
    return h;
  };
}();
function K(e, t, n, i) {
  var a, r, l, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
    if (r = t - a, r < 0)
      r += ee, l = t, c = d[f = 0], s = c / Oe(10, a - l - 1) % 10 | 0;
    else if (f = Math.ceil((r + 1) / ee), o = d.length, f >= o)
      if (i) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, a = 1, r %= ee, l = r - ee + 1;
      } else
        break e;
    else {
      for (c = o = d[f], a = 1; o >= 10; o /= 10) a++;
      r %= ee, l = r - ee + a, s = l < 0 ? 0 : c / Oe(10, a - l - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (l < 0 ? c : c % Oe(10, a - l - 1)), u = n < 4 ? (s || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (r > 0 ? l > 0 ? c / Oe(10, a - l) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Oe(10, (ee - t % ee) % ee), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (r == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Oe(10, ee - r), d[f] = l > 0 ? (c / Oe(10, a - l) % Oe(10, l) | 0) * o : 0), u)
      for (; ; )
        if (f == 0) {
          for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
          for (l = d[0] += o, o = 1; l >= 10; l /= 10) o++;
          r != o && (e.e++, d[0] == ct && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != ct) break;
          d[f--] = 0, o = 1;
        }
    for (r = d.length; d[--r] === 0; ) d.pop();
  }
  return le && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function mt(e, t, n) {
  if (!e.isFinite()) return Os(e);
  var i, a = e.e, r = Fe(e.d), l = r.length;
  return t ? (n && (i = n - l) > 0 ? r = r.charAt(0) + "." + r.slice(1) + Nt(i) : l > 1 && (r = r.charAt(0) + "." + r.slice(1)), r = r + (e.e < 0 ? "e" : "e+") + e.e) : a < 0 ? (r = "0." + Nt(-a - 1) + r, n && (i = n - l) > 0 && (r += Nt(i))) : a >= l ? (r += Nt(a + 1 - l), n && (i = n - a - 1) > 0 && (r = r + "." + Nt(i))) : ((i = a + 1) < l && (r = r.slice(0, i) + "." + r.slice(i)), n && (i = n - l) > 0 && (a + 1 === l && (r += "."), r += Nt(i))), r;
}
function Pi(e, t) {
  var n = e[0];
  for (t *= ee; n >= 10; n /= 10) t++;
  return t;
}
function di(e, t, n) {
  if (t > Ag)
    throw le = !0, n && (e.precision = n), Error(Es);
  return K(new e(ui), t, 1, !0);
}
function ft(e, t, n) {
  if (t > Ca) throw Error(Es);
  return K(new e(ci), t, n, !0);
}
function Ts(e) {
  var t = e.length - 1, n = t * ee + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Nt(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Is(e, t, n, i) {
  var a, r = new e(1), l = Math.ceil(i / ee + 4);
  for (le = !1; ; ) {
    if (n % 2 && (r = r.times(t), Cl(r.d, l) && (a = !0)), n = $e(n / 2), n === 0) {
      n = r.d.length - 1, a && r.d[n] === 0 && ++r.d[n];
      break;
    }
    t = t.times(t), Cl(t.d, l);
  }
  return le = !0, r;
}
function Sl(e) {
  return e.d[e.d.length - 1] & 1;
}
function Bs(e, t, n) {
  for (var i, a, r = new e(t[0]), l = 0; ++l < t.length; ) {
    if (a = new e(t[l]), !a.s) {
      r = a;
      break;
    }
    i = r.cmp(a), (i === n || i === 0 && r.s === n) && (r = a);
  }
  return r;
}
function _a(e, t) {
  var n, i, a, r, l, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (le = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (i = Math.log(Oe(2, d)) / Math.LN10 * 2 + 5 | 0, s += i, n = r = l = new f(1), f.precision = s; ; ) {
    if (r = K(r.times(e), s, 1), n = n.times(++c), o = l.plus(ke(r, n, s, 1)), Fe(o.d).slice(0, s) === Fe(l.d).slice(0, s)) {
      for (a = d; a--; ) l = K(l.times(l), s, 1);
      if (t == null)
        if (u < 3 && xn(l.d, s - i, v, u))
          f.precision = s += 10, n = r = o = new f(1), c = 0, u++;
        else
          return K(l, f.precision = m, v, le = !0);
      else
        return f.precision = m, l;
    }
    l = o;
  }
}
function Ht(e, t) {
  var n, i, a, r, l, o, s, u, c, d, f, v = 1, m = 10, g = e, b = g.d, h = g.constructor, y = h.rounding, p = h.precision;
  if (g.s < 0 || !b || !b[0] || !g.e && b[0] == 1 && b.length == 1)
    return new h(b && !b[0] ? -1 / 0 : g.s != 1 ? NaN : b ? 0 : g);
  if (t == null ? (le = !1, c = p) : c = t, h.precision = c += m, n = Fe(b), i = n.charAt(0), Math.abs(r = g.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = Fe(g.d), i = n.charAt(0), v++;
    r = g.e, i > 1 ? (g = new h("0." + n), r++) : g = new h(i + "." + n.slice(1));
  } else
    return u = di(h, c + 2, p).times(r + ""), g = Ht(new h(i + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? K(g, p, y, le = !0) : g;
  for (d = g, s = l = g = ke(g.minus(1), g.plus(1), c, 1), f = K(g.times(g), c, 1), a = 3; ; ) {
    if (l = K(l.times(f), c, 1), u = s.plus(ke(l, new h(a), c, 1)), Fe(u.d).slice(0, c) === Fe(s.d).slice(0, c))
      if (s = s.times(2), r !== 0 && (s = s.plus(di(h, c + 2, p).times(r + ""))), s = ke(s, new h(v), c, 1), t == null)
        if (xn(s.d, c - m, y, o))
          h.precision = c += m, u = l = g = ke(d.minus(1), d.plus(1), c, 1), f = K(g.times(g), c, 1), a = o = 1;
        else
          return K(s, h.precision = p, y, le = !0);
      else
        return h.precision = p, s;
    s = u, a += 2;
  }
}
function Os(e) {
  return String(e.s * e.s / 0);
}
function qn(e, t) {
  var n, i, a;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (a = t.length; t.charCodeAt(a - 1) === 48; --a) ;
  if (t = t.slice(i, a), t) {
    if (a -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % ee, n < 0 && (i += ee), i < a) {
      for (i && e.d.push(+t.slice(0, i)), a -= ee; i < a; ) e.d.push(+t.slice(i, i += ee));
      t = t.slice(i), i = ee - t.length;
    } else
      i -= a;
    for (; i--; ) t += "0";
    e.d.push(+t), le && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Ig(e, t) {
  var n, i, a, r, l, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), As.test(t)) return qn(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Eg.test(t))
    n = 16, t = t.toLowerCase();
  else if (kg.test(t))
    n = 2;
  else if (xg.test(t))
    n = 8;
  else
    throw Error($t + t);
  for (r = t.search(/p/i), r > 0 ? (s = +t.slice(r + 1), t = t.substring(2, r)) : t = t.slice(2), r = t.indexOf("."), l = r >= 0, i = e.constructor, l && (t = t.replace(".", ""), o = t.length, r = o - r, a = Is(i, new i(n), r, r * 2)), u = Wn(t, n, ct), c = u.length - 1, r = c; u[r] === 0; --r) u.pop();
  return r < 0 ? new i(e.s * 0) : (e.e = Pi(u, c), e.d = u, le = !1, l && (e = ke(e, a, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Oe(2, s) : Vn.pow(2, s))), le = !0, e);
}
function Bg(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : fn(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ai(5, n)), t = fn(e, 2, t, t);
  for (var a, r = new e(5), l = new e(16), o = new e(20); n--; )
    a = t.times(t), t = t.times(r.plus(a.times(l.times(a).minus(o))));
  return t;
}
function fn(e, t, n, i, a) {
  var r, l, o, s, u = e.precision, c = Math.ceil(u / ee);
  for (le = !1, s = n.times(n), o = new e(i); ; ) {
    if (l = ke(o.times(s), new e(t++ * t++), u, 1), o = a ? i.plus(l) : i.minus(l), i = ke(l.times(s), new e(t++ * t++), u, 1), l = o.plus(i), l.d[c] !== void 0) {
      for (r = c; l.d[r] === o.d[r] && r--; ) ;
      if (r == -1) break;
    }
    r = o, o = i, i = l, l = r;
  }
  return le = !0, l.d.length = c + 1, l;
}
function Ai(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Ls(e, t) {
  var n, i = t.s < 0, a = ft(e, e.precision, 1), r = a.times(0.5);
  if (t = t.abs(), t.lte(r))
    return Pt = i ? 4 : 1, t;
  if (n = t.divToInt(a), n.isZero())
    Pt = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(a)), t.lte(r))
      return Pt = Sl(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    Pt = Sl(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(a).abs();
}
function cr(e, t, n, i) {
  var a, r, l, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Xe(n, 1, Wt), i === void 0 ? i = v.rounding : Xe(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = Os(e);
  else {
    for (c = mt(e), l = c.indexOf("."), m ? (a = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : a = t, l >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - l, f.d = Wn(mt(f), 10, a), f.e = f.d.length), d = Wn(c, 10, a), r = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (l < 0 ? r-- : (e = new v(e), e.d = d, e.e = r, e = ke(e, f, n, i, 0, a), d = e.d, r = e.e, u = ks), l = d[n], o = a / 2, u = u || d[n + 1] !== void 0, u = i < 4 ? (l !== void 0 || u) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : l > o || l === o && (i === 4 || u || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > a - 1; )
          d[n] = 0, n || (++r, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (l = 0, c = ""; l < s; l++) c += wa.charAt(d[l]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (l = t == 16 ? 4 : 3, --s; s % l; s++) c += "0";
            for (d = Wn(c, a, t), s = d.length; !d[s - 1]; --s) ;
            for (l = 1, c = "1."; l < s; l++) c += wa.charAt(d[l]);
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
function Cl(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Og(e) {
  return new this(e).abs();
}
function Lg(e) {
  return new this(e).acos();
}
function Vg(e) {
  return new this(e).acosh();
}
function Ng(e, t) {
  return new this(e).plus(t);
}
function Rg(e) {
  return new this(e).asin();
}
function Hg(e) {
  return new this(e).asinh();
}
function Mg(e) {
  return new this(e).atan();
}
function Fg(e) {
  return new this(e).atanh();
}
function Dg(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, a = this.rounding, r = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ft(this, r, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ft(this, i, a) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ft(this, r, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = r, this.rounding = 1, n = this.atan(ke(e, t, r, 1)), t = ft(this, r, 1), this.precision = i, this.rounding = a, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(ke(e, t, r, 1)), n;
}
function $g(e) {
  return new this(e).cbrt();
}
function Ug(e) {
  return K(e = new this(e), e.e + 1, 2);
}
function Gg(e, t, n) {
  return new this(e).clamp(t, n);
}
function jg(e) {
  if (!e || typeof e != "object") throw Error(xi + "Object expected");
  var t, n, i, a = e.defaults === !0, r = [
    "precision",
    1,
    Wt,
    "rounding",
    0,
    8,
    "toExpNeg",
    -9e15,
    0,
    "toExpPos",
    0,
    pa,
    "maxE",
    0,
    pa,
    "minE",
    -9e15,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < r.length; t += 3)
    if (n = r[t], a && (this[n] = Sa[n]), (i = e[n]) !== void 0)
      if ($e(i) === i && i >= r[t + 1] && i <= r[t + 2]) this[n] = i;
      else throw Error($t + n + ": " + i);
  if (n = "crypto", a && (this[n] = Sa[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(xs);
      else
        this[n] = !1;
    else
      throw Error($t + n + ": " + i);
  return this;
}
function zg(e) {
  return new this(e).cos();
}
function Wg(e) {
  return new this(e).cosh();
}
function Vs(e) {
  var t, n, i;
  function a(r) {
    var l, o, s, u = this;
    if (!(u instanceof a)) return new a(r);
    if (u.constructor = a, _l(r)) {
      u.s = r.s, le ? !r.d || r.e > a.maxE ? (u.e = NaN, u.d = null) : r.e < a.minE ? (u.e = 0, u.d = [0]) : (u.e = r.e, u.d = r.d.slice()) : (u.e = r.e, u.d = r.d ? r.d.slice() : r.d);
      return;
    }
    if (s = typeof r, s === "number") {
      if (r === 0) {
        u.s = 1 / r < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (r < 0 ? (r = -r, u.s = -1) : u.s = 1, r === ~~r && r < 1e7) {
        for (l = 0, o = r; o >= 10; o /= 10) l++;
        le ? l > a.maxE ? (u.e = NaN, u.d = null) : l < a.minE ? (u.e = 0, u.d = [0]) : (u.e = l, u.d = [r]) : (u.e = l, u.d = [r]);
        return;
      }
      if (r * 0 !== 0) {
        r || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return qn(u, r.toString());
    }
    if (s === "string")
      return (o = r.charCodeAt(0)) === 45 ? (r = r.slice(1), u.s = -1) : (o === 43 && (r = r.slice(1)), u.s = 1), As.test(r) ? qn(u, r) : Ig(u, r);
    if (s === "bigint")
      return r < 0 ? (r = -r, u.s = -1) : u.s = 1, qn(u, r.toString());
    throw Error($t + r);
  }
  if (a.prototype = R, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = jg, a.clone = Vs, a.isDecimal = _l, a.abs = Og, a.acos = Lg, a.acosh = Vg, a.add = Ng, a.asin = Rg, a.asinh = Hg, a.atan = Mg, a.atanh = Fg, a.atan2 = Dg, a.cbrt = $g, a.ceil = Ug, a.clamp = Gg, a.cos = zg, a.cosh = Wg, a.div = qg, a.exp = Xg, a.floor = Zg, a.hypot = Kg, a.ln = Yg, a.log = Qg, a.log10 = em, a.log2 = Jg, a.max = tm, a.min = nm, a.mod = im, a.mul = am, a.pow = rm, a.random = lm, a.round = om, a.sign = sm, a.sin = um, a.sinh = cm, a.sqrt = dm, a.sub = fm, a.sum = vm, a.tan = hm, a.tanh = gm, a.trunc = mm, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return a.config(e), a;
}
function qg(e, t) {
  return new this(e).div(t);
}
function Xg(e) {
  return new this(e).exp();
}
function Zg(e) {
  return K(e = new this(e), e.e + 1, 3);
}
function Kg() {
  var e, t, n = new this(0);
  for (le = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return le = !0, new this(1 / 0);
      n = t;
    }
  return le = !0, n.sqrt();
}
function _l(e) {
  return e instanceof Vn || e && e.toStringTag === Ps || !1;
}
function Yg(e) {
  return new this(e).ln();
}
function Qg(e, t) {
  return new this(e).log(t);
}
function Jg(e) {
  return new this(e).log(2);
}
function em(e) {
  return new this(e).log(10);
}
function tm() {
  return Bs(this, arguments, -1);
}
function nm() {
  return Bs(this, arguments, 1);
}
function im(e, t) {
  return new this(e).mod(t);
}
function am(e, t) {
  return new this(e).mul(t);
}
function rm(e, t) {
  return new this(e).pow(t);
}
function lm(e) {
  var t, n, i, a, r = 0, l = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Xe(e, 1, Wt), i = Math.ceil(e / ee), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); r < i; )
        a = t[r], a >= 429e7 ? t[r] = crypto.getRandomValues(new Uint32Array(1))[0] : o[r++] = a % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); r < i; )
        a = t[r] + (t[r + 1] << 8) + (t[r + 2] << 16) + ((t[r + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(t, r) : (o.push(a % 1e7), r += 4);
      r = i / 4;
    } else
      throw Error(xs);
  else for (; r < i; ) o[r++] = Math.random() * 1e7 | 0;
  for (i = o[--r], e %= ee, i && e && (a = Oe(10, ee - e), o[r] = (i / a | 0) * a); o[r] === 0; r--) o.pop();
  if (r < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ee) o.shift();
    for (i = 1, a = o[0]; a >= 10; a /= 10) i++;
    i < ee && (n -= ee - i);
  }
  return l.e = n, l.d = o, l;
}
function om(e) {
  return K(e = new this(e), e.e + 1, this.rounding);
}
function sm(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function um(e) {
  return new this(e).sin();
}
function cm(e) {
  return new this(e).sinh();
}
function dm(e) {
  return new this(e).sqrt();
}
function fm(e, t) {
  return new this(e).sub(t);
}
function vm() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (le = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return le = !0, K(n, this.precision, this.rounding);
}
function hm(e) {
  return new this(e).tan();
}
function gm(e) {
  return new this(e).tanh();
}
function mm(e) {
  return K(e = new this(e), e.e + 1, 1);
}
R[Symbol.for("nodejs.util.inspect.custom")] = R.toString;
R[Symbol.toStringTag] = "Decimal";
var Vn = R.constructor = Vs(Sa);
ui = new Vn(ui);
ci = new Vn(ci);
var ka = function(e, t) {
  return ka = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (n[a] = i[a]);
  }, ka(e, t);
};
function Ti(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  ka(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var me = function() {
  return me = Object.assign || function(t) {
    for (var n, i = 1, a = arguments.length; i < a; i++) {
      n = arguments[i];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r]);
    }
    return t;
  }, me.apply(this, arguments);
};
function bm(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, i = Object.getOwnPropertySymbols(e); a < i.length; a++)
      t.indexOf(i[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[a]) && (n[i[a]] = e[i[a]]);
  return n;
}
function Wi(e, t, n) {
  if (arguments.length === 2) for (var i = 0, a = t.length, r; i < a; i++)
    (r || !(i in t)) && (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
  return e.concat(r || Array.prototype.slice.call(t));
}
function qi(e, t) {
  var n = t && t.cache ? t.cache : _m, i = t && t.serializer ? t.serializer : Cm, a = t && t.strategy ? t.strategy : wm;
  return a(e, {
    cache: n,
    serializer: i
  });
}
function ym(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function pm(e, t, n, i) {
  var a = ym(i) ? i : n(i), r = t.get(a);
  return typeof r > "u" && (r = e.call(this, i), t.set(a, r)), r;
}
function Ns(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), a = n(i), r = t.get(a);
  return typeof r > "u" && (r = e.apply(this, i), t.set(a, r)), r;
}
function Rs(e, t, n, i, a) {
  return n.bind(t, e, i, a);
}
function wm(e, t) {
  var n = e.length === 1 ? pm : Ns;
  return Rs(e, this, n, t.cache.create(), t.serializer);
}
function Sm(e, t) {
  return Rs(e, this, Ns, t.cache.create(), t.serializer);
}
var Cm = function() {
  return JSON.stringify(arguments);
};
function dr() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
dr.prototype.get = function(e) {
  return this.cache[e];
};
dr.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var _m = {
  create: function() {
    return new dr();
  }
}, Xi = {
  variadic: Sm
}, he;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(he || (he = {}));
var Ee;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ee || (Ee = {}));
var vn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(vn || (vn = {}));
function kl(e) {
  return e.type === Ee.literal;
}
function km(e) {
  return e.type === Ee.argument;
}
function Hs(e) {
  return e.type === Ee.number;
}
function Ms(e) {
  return e.type === Ee.date;
}
function Fs(e) {
  return e.type === Ee.time;
}
function Ds(e) {
  return e.type === Ee.select;
}
function $s(e) {
  return e.type === Ee.plural;
}
function Em(e) {
  return e.type === Ee.pound;
}
function Us(e) {
  return e.type === Ee.tag;
}
function Gs(e) {
  return !!(e && typeof e == "object" && e.type === vn.number);
}
function Ea(e) {
  return !!(e && typeof e == "object" && e.type === vn.dateTime);
}
var js = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, xm = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Pm(e) {
  var t = {};
  return e.replace(xm, function(n) {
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
var Am = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Tm(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Am).filter(function(f) {
    return f.length > 0;
  }), n = [], i = 0, a = t; i < a.length; i++) {
    var r = a[i], l = r.split("/");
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
function Im(e) {
  return e.replace(/^(.*?)-/, "");
}
var El = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, zs = /^(@+)?(\+|#+)?[rs]?$/g, Bm = /(\*)(0+)|(#+)(0+)|(0+)/g, Ws = /^(0+)$/;
function xl(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(zs, function(n, i, a) {
    return typeof a != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : a === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof a == "string" ? a.length : 0)), "";
  }), t;
}
function qs(e) {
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
function Om(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Ws.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Pl(e) {
  var t = {}, n = qs(e);
  return n || t;
}
function Lm(e) {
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
        t.style = "unit", t.unit = Im(a.options[0]);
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
        t = me(me(me({}, t), { notation: "scientific" }), a.options.reduce(function(s, u) {
          return me(me({}, s), Pl(u));
        }, {}));
        continue;
      case "engineering":
        t = me(me(me({}, t), { notation: "engineering" }), a.options.reduce(function(s, u) {
          return me(me({}, s), Pl(u));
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
        a.options[0].replace(Bm, function(s, u, c, d, f, v) {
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
    if (Ws.test(a.stem)) {
      t.minimumIntegerDigits = a.stem.length;
      continue;
    }
    if (El.test(a.stem)) {
      if (a.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      a.stem.replace(El, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var r = a.options[0];
      r === "w" ? t = me(me({}, t), { trailingZeroDisplay: "stripIfInteger" }) : r && (t = me(me({}, t), xl(r)));
      continue;
    }
    if (zs.test(a.stem)) {
      t = me(me({}, t), xl(a.stem));
      continue;
    }
    var l = qs(a.stem);
    l && (t = me(me({}, t), l));
    var o = Om(a.stem);
    o && (t = me(me({}, t), o));
  }
  return t;
}
var $n = {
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
function Vm(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var a = e.charAt(i);
    if (a === "j") {
      for (var r = 0; i + 1 < e.length && e.charAt(i + 1) === a; )
        r++, i++;
      var l = 1 + (r & 1), o = r < 2 ? 1 : 3 + (r >> 1), s = "a", u = Nm(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; l-- > 0; )
        n = u + n;
    } else a === "J" ? n += "H" : n += a;
  }
  return n;
}
function Nm(e) {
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
  var a = $n[i || ""] || $n[n || ""] || $n["".concat(n, "-001")] || $n["001"];
  return a[0];
}
var Zi, Rm = new RegExp("^".concat(js.source, "*")), Hm = new RegExp("".concat(js.source, "*$"));
function ge(e, t) {
  return { start: e, end: t };
}
var Mm = !!String.prototype.startsWith && "_a".startsWith("a", 1), Fm = !!String.fromCodePoint, Dm = !!Object.fromEntries, $m = !!String.prototype.codePointAt, Um = !!String.prototype.trimStart, Gm = !!String.prototype.trimEnd, jm = !!Number.isSafeInteger, zm = jm ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, xa = !0;
try {
  var Wm = Zs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  xa = ((Zi = Wm.exec("a")) === null || Zi === void 0 ? void 0 : Zi[0]) === "a";
} catch {
  xa = !1;
}
var Al = Mm ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Pa = Fm ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var i = "", a = t.length, r = 0, l; a > r; ) {
      if (l = t[r++], l > 1114111)
        throw RangeError(l + " is not a valid code point");
      i += l < 65536 ? String.fromCharCode(l) : String.fromCharCode(((l -= 65536) >> 10) + 55296, l % 1024 + 56320);
    }
    return i;
  }
), Tl = (
  // native
  Dm ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, a = t; i < a.length; i++) {
        var r = a[i], l = r[0], o = r[1];
        n[l] = o;
      }
      return n;
    }
  )
), Xs = $m ? (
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
), qm = Um ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Rm, "");
  }
), Xm = Gm ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Hm, "");
  }
);
function Zs(e, t) {
  return new RegExp(e, t);
}
var Aa;
if (xa) {
  var Il = Zs("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Aa = function(t, n) {
    var i;
    Il.lastIndex = n;
    var a = Il.exec(t);
    return (i = a[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Aa = function(t, n) {
    for (var i = []; ; ) {
      var a = Xs(t, n);
      if (a === void 0 || Ks(a) || Qm(a))
        break;
      i.push(a), n += a >= 65536 ? 2 : 1;
    }
    return Pa.apply(void 0, i);
  };
var Zm = (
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
          var l = this.parseArgument(t, i);
          if (l.err)
            return l;
          a.push(l.val);
        } else {
          if (r === 125 && t > 0)
            break;
          if (r === 35 && (n === "plural" || n === "selectordinal")) {
            var o = this.clonePosition();
            this.bump(), a.push({
              type: Ee.pound,
              location: ge(o, this.clonePosition())
            });
          } else if (r === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(he.UNMATCHED_CLOSING_TAG, ge(this.clonePosition(), this.clonePosition()));
          } else if (r === 60 && !this.ignoreTag && Ta(this.peek() || 0)) {
            var l = this.parseTag(t, n);
            if (l.err)
              return l;
            a.push(l.val);
          } else {
            var l = this.parseLiteral(t, n);
            if (l.err)
              return l;
            a.push(l.val);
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
            type: Ee.literal,
            value: "<".concat(a, "/>"),
            location: ge(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var r = this.parseMessage(t + 1, n, !0);
        if (r.err)
          return r;
        var l = r.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Ta(this.char()))
            return this.error(he.INVALID_TAG, ge(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return a !== u ? this.error(he.UNMATCHED_CLOSING_TAG, ge(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ee.tag,
              value: a,
              children: l,
              location: ge(i, this.clonePosition())
            },
            err: null
          } : this.error(he.INVALID_TAG, ge(o, this.clonePosition())));
        } else
          return this.error(he.UNCLOSED_TAG, ge(i, this.clonePosition()));
      } else
        return this.error(he.INVALID_TAG, ge(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && Ym(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var i = this.clonePosition(), a = ""; ; ) {
        var r = this.tryParseQuote(n);
        if (r) {
          a += r;
          continue;
        }
        var l = this.tryParseUnquoted(t, n);
        if (l) {
          a += l;
          continue;
        }
        var o = this.tryParseLeftAngleBracket();
        if (o) {
          a += o;
          continue;
        }
        break;
      }
      var s = ge(i, this.clonePosition());
      return {
        val: { type: Ee.literal, value: a, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !Km(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Pa.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), Pa(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(he.EMPTY_ARGUMENT, ge(i, this.clonePosition()));
      var a = this.parseIdentifierIfPossible().value;
      if (!a)
        return this.error(he.MALFORMED_ARGUMENT, ge(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Ee.argument,
              // value does not include the opening and closing braces.
              value: a,
              location: ge(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(he.EXPECT_ARGUMENT_CLOSING_BRACE, ge(i, this.clonePosition())) : this.parseArgumentOptions(t, n, a, i);
        default:
          return this.error(he.MALFORMED_ARGUMENT, ge(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = Aa(this.message, n), a = n + i.length;
      this.bumpTo(a);
      var r = this.clonePosition(), l = ge(t, r);
      return { value: i, location: l };
    }, e.prototype.parseArgumentOptions = function(t, n, i, a) {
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
            var f = Xm(d.val);
            if (f.length === 0)
              return this.error(he.EXPECT_ARGUMENT_STYLE, ge(this.clonePosition(), this.clonePosition()));
            var v = ge(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var g = ge(a, this.clonePosition());
          if (u && Al(u == null ? void 0 : u.style, "::", 0)) {
            var b = qm(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(b, u.styleLocation);
              return d.err ? d : {
                val: { type: Ee.number, value: i, location: g, style: d.val },
                err: null
              };
            } else {
              if (b.length === 0)
                return this.error(he.EXPECT_DATE_TIME_SKELETON, g);
              var h = b;
              this.locale && (h = Vm(b, this.locale));
              var f = {
                type: vn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Pm(h) : {}
              }, y = o === "date" ? Ee.date : Ee.time;
              return {
                val: { type: y, value: i, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ee.number : o === "date" ? Ee.date : Ee.time,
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
          var p = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(he.EXPECT_SELECT_ARGUMENT_OPTIONS, ge(p, me({}, p)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), P = 0;
          if (o !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(he.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, he.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), P = d.val;
          }
          var S = this.tryParsePluralOrSelectOptions(t, o, n, w);
          if (S.err)
            return S;
          var m = this.tryParseArgumentClose(a);
          if (m.err)
            return m;
          var x = ge(a, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Ee.select,
              value: i,
              options: Tl(S.val),
              location: x
            },
            err: null
          } : {
            val: {
              type: Ee.plural,
              value: i,
              options: Tl(S.val),
              offset: P,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: x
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
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var a = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(he.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, ge(a, this.clonePosition()));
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
        i = Tm(t);
      } catch {
        return this.error(he.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: vn.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Lm(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, a) {
      for (var r, l = !1, o = [], s = /* @__PURE__ */ new Set(), u = a.value, c = a.location; ; ) {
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
        var m = this.parseMessage(t + 1, n, i);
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
      var i = 1, a = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var r = !1, l = 0; !this.isEOF(); ) {
        var o = this.char();
        if (o >= 48 && o <= 57)
          r = !0, l = l * 10 + (o - 48), this.bump();
        else
          break;
      }
      var s = ge(a, this.clonePosition());
      return r ? (l *= i, zm(l) ? { val: l, err: null } : this.error(n, s)) : this.error(t, s);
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
      var n = Xs(this.message, t);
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
      if (Al(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && Ks(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function Ta(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function Km(e) {
  return Ta(e) || e === 47;
}
function Ym(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function Ks(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function Qm(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Ia(e) {
  e.forEach(function(t) {
    if (delete t.location, Ds(t) || $s(t))
      for (var n in t.options)
        delete t.options[n].location, Ia(t.options[n].value);
    else Hs(t) && Gs(t.style) || (Ms(t) || Fs(t)) && Ea(t.style) ? delete t.style.location : Us(t) && Ia(t.children);
  });
}
function Jm(e, t) {
  t === void 0 && (t = {}), t = me({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Zm(e, t).parse();
  if (n.err) {
    var i = SyntaxError(he[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || Ia(n.val), n.val;
}
var hn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(hn || (hn = {}));
var Ii = (
  /** @class */
  function(e) {
    Ti(t, e);
    function t(n, i, a) {
      var r = e.call(this, n) || this;
      return r.code = i, r.originalMessage = a, r;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Bl = (
  /** @class */
  function(e) {
    Ti(t, e);
    function t(n, i, a, r) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(a).join('", "'), '"'), hn.INVALID_VALUE, r) || this;
    }
    return t;
  }(Ii)
), e0 = (
  /** @class */
  function(e) {
    Ti(t, e);
    function t(n, i, a) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), hn.INVALID_VALUE, a) || this;
    }
    return t;
  }(Ii)
), t0 = (
  /** @class */
  function(e) {
    Ti(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), hn.MISSING_VALUE, i) || this;
    }
    return t;
  }(Ii)
), je;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(je || (je = {}));
function n0(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== je.literal || n.type !== je.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function i0(e) {
  return typeof e == "function";
}
function Xn(e, t, n, i, a, r, l) {
  if (e.length === 1 && kl(e[0]))
    return [
      {
        type: je.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (kl(c)) {
      o.push({
        type: je.literal,
        value: c.value
      });
      continue;
    }
    if (Em(c)) {
      typeof r == "number" && o.push({
        type: je.literal,
        value: n.getNumberFormat(t).format(r)
      });
      continue;
    }
    var d = c.value;
    if (!(a && d in a))
      throw new t0(d, l);
    var f = a[d];
    if (km(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? je.literal : je.object,
        value: f
      });
      continue;
    }
    if (Ms(c)) {
      var v = typeof c.style == "string" ? i.date[c.style] : Ea(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: je.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Fs(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : Ea(c.style) ? c.style.parsedOptions : i.time.medium;
      o.push({
        type: je.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Hs(c)) {
      var v = typeof c.style == "string" ? i.number[c.style] : Gs(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: je.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (Us(c)) {
      var m = c.children, g = c.value, b = a[g];
      if (!i0(b))
        throw new e0(g, "function", l);
      var h = Xn(m, t, n, i, a, r), y = b(h.map(function(P) {
        return P.value;
      }));
      Array.isArray(y) || (y = [y]), o.push.apply(o, y.map(function(P) {
        return {
          type: typeof P == "string" ? je.literal : je.object,
          value: P
        };
      }));
    }
    if (Ds(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Bl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, Xn(p.value, t, n, i, a));
      continue;
    }
    if ($s(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Ii(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, hn.MISSING_INTL_API, l);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[w] || c.options.other;
      }
      if (!p)
        throw new Bl(c.value, f, Object.keys(c.options), l);
      o.push.apply(o, Xn(p.value, t, n, i, a, f - (c.offset || 0)));
      continue;
    }
  }
  return n0(o);
}
function a0(e, t) {
  return t ? me(me(me({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = me(me({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function r0(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = a0(e[i], t[i]), n;
  }, me({}, e)) : e;
}
function Ki(e) {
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
function l0(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: qi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Wi([void 0], n, !1)))();
    }, {
      cache: Ki(e.number),
      strategy: Xi.variadic
    }),
    getDateTimeFormat: qi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Wi([void 0], n, !1)))();
    }, {
      cache: Ki(e.dateTime),
      strategy: Xi.variadic
    }),
    getPluralRules: qi(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Wi([void 0], n, !1)))();
    }, {
      cache: Ki(e.pluralRules),
      strategy: Xi.variadic
    })
  };
}
var o0 = (
  /** @class */
  function() {
    function e(t, n, i, a) {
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
          return !d.length || f.type !== je.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(s) {
        return Xn(r.ast, r.locales, r.formatters, r.formats, s, void 0, r.message);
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
        var l = a || {};
        l.formatters;
        var o = bm(l, ["formatters"]);
        this.ast = e.__parse(t, me(me({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = r0(e.formats, i), this.formatters = a && a.formatters || l0(this.formatterCache);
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
    }, e.__parse = Jm, e.formats = {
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
), s0 = o0;
const u0 = () => {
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
  return Object.freeze({ getLanguage: n, format: ({ translation: a, language: r, params: l }) => {
    const o = !Object.values(l || {}).find((u) => typeof u == "function"), s = n(r);
    return new s0(a, s, void 0, {
      ignoreTag: o
    }).format(l);
  } });
}, c0 = () => (e, t) => (t.setFinalFormatter(u0()), e), d0 = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, f0 = "Set your own", v0 = "Copy", h0 = "Copied", g0 = "Select a color", m0 = {
  rules: d0,
  set_your_own: f0,
  copy: v0,
  copied: h0,
  select_a_color: g0
}, b0 = ["en"], y0 = [...b0, "en-US"], p0 = {
  en: m0
}, Ys = jh().use(zh()).use(Eh()).use(c0()), w0 = window.location.hostname.startsWith("deploy-preview");
w0 && Ys.use(Gh({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const it = Ys.init({
  availableLanguages: [...y0],
  language: "en",
  staticData: p0
}), S0 = (e) => e == null ? !0 : Number(e) >= 0 && new Vn(Number(e)).modulo(0.01).toNumber() === 0, C0 = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : it.t("rules.positive_integer"), _0 = (e = 240) => (t) => (t || "").length <= e || it.t("rules.max_length", { limit: e }), k0 = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || it.t("rules.min_length", { limit: e }), E0 = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || it.t("rules.max_value", { limit: e }), x0 = (e = 0, t) => (n) => Number(n) >= e || t || it.t("rules.min_value", { limit: e }), P0 = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || it.t("rules.url");
  }
  return !e || it.t("rules.required");
}, A0 = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, T0 = (e) => !!e || it.t("rules.required"), I0 = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || it.t("rules.email"), B0 = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, O0 = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || it.t("form_hint_password_complexity"), L0 = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, a) => i === t && a !== n);
}, V0 = (e) => (t) => (t == null ? void 0 : t.length) >= e || it.t("rules.array_min_length", { limit: e }), Qs = Te({
  data() {
    return {
      rules: {
        arrayMinLength: V0,
        domain: A0,
        email: I0,
        emailName: B0,
        maxlength: _0,
        maxTwoDecimal: S0,
        maxValue: E0,
        minlength: k0,
        minValue: x0,
        password: O0,
        positiveInteger: C0,
        required: T0,
        unique: L0,
        url: P0
      }
    };
  }
}), N0 = Te({
  name: "GsInput",
  mixins: [Qs],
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
function R0(e, t, n, i, a, r) {
  return Y(), We(li, ne({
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
  }), hi({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: Se(() => [
        et(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Js = /* @__PURE__ */ Ge(N0, [["render", R0], ["__scopeId", "data-v-7750213e"]]), H0 = { class: "gs-action-button__label" }, M0 = { class: "gs-action-button__item-content" }, F0 = { class: "gs-action-button__item-text" }, D0 = { class: "gs-action-button__item-title" }, $0 = { class: "gs-action-button__item-description" }, U0 = /* @__PURE__ */ Te({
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
    const n = e, i = t, a = (l = Vl()) == null ? void 0 : l.appContext.config.globalProperties.$router;
    function r(o, s) {
      o.to && a && a.push(o.to), i("select", o, s);
    }
    return (o, s) => (Y(), We(Ce(sr), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: Se(({ props: u }) => [
        k(Ce(Ya), ne(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: Se(() => [
            k(Ce(_e), { size: "20" }, {
              default: Se(() => s[0] || (s[0] = [
                Mt("mdi-plus")
              ])),
              _: 1
            })
          ]),
          append: Se(() => [
            k(Ce(_e), { size: "20" }, {
              default: Se(() => s[1] || (s[1] = [
                Mt("mdi-chevron-down")
              ])),
              _: 1
            })
          ]),
          default: Se(() => [
            _("span", H0, ye(n.label), 1)
          ]),
          _: 2
        }, 1040, ["class", "style", "disabled"])
      ]),
      default: Se(() => [
        k(Ce(Qo), {
          class: "gs-action-button__menu",
          style: Q(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: Se(() => [
            (Y(!0), ce(pe, null, Ft(n.items, (u, c) => (Y(), We(Ce(En), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => r(u, c)
            }, {
              default: Se(() => [
                _("div", M0, [
                  k(Ce(_e), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: Se(() => [
                      Mt(ye(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  _("div", F0, [
                    _("span", D0, ye(u.title), 1),
                    _("span", $0, ye(u.text), 1)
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
}), G0 = /* @__PURE__ */ Ge(U0, [["__scopeId", "data-v-b5e0b226"]]), j0 = ["aria-disabled", "aria-label"], z0 = /* @__PURE__ */ Te({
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
    ]), r = (l) => {
      n.disabled || i("click", l);
    };
    return (l, o) => (Y(), ce("div", {
      "aria-disabled": l.disabled,
      "aria-label": l.ariaLabel,
      class: z(a.value),
      style: Q({
        padding: l.padding,
        width: l.width,
        height: l.height
      }),
      role: "button",
      onClick: r
    }, [
      et(l.$slots, "default", {}, void 0, !0)
    ], 14, j0));
  }
}), Ba = /* @__PURE__ */ Ge(z0, [["__scopeId", "data-v-cc98c1b9"]]), W0 = { class: "gs-tooltip" }, q0 = { class: "gs-tooltip__popup" }, X0 = /* @__PURE__ */ Te({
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
    return (a, r) => (Y(), ce("div", W0, [
      k(Nv, {
        class: z([n.value]),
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
        activator: Se(({ props: l }) => [
          a.$slots.activator ? et(a.$slots, "activator", {
            key: 0,
            props: l
          }, void 0, !0) : (Y(), ce("div", ne({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, l), [
            k(_e, {
              icon: "mdi-information-outline",
              size: a.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: Se(() => [
          _("div", q0, ye(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), eu = /* @__PURE__ */ Ge(X0, [["__scopeId", "data-v-f2322950"]]), Z0 = { class: "gs-preset-input" }, K0 = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Y0 = { class: "gs-preset-input__card-content" }, Q0 = { class: "gs-preset-input__card-label" }, J0 = { class: "gs-preset-input__card-value" }, eb = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, tb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, nb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, ib = /* @__PURE__ */ Te({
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
    const { t: n } = Ei(), i = e, a = E(() => i.presets.findIndex((c) => c.value === i.modelValue)), r = Z(!1);
    It(() => {
      r.value = i.modelValue ? a.value === -1 : !1;
    });
    const l = t;
    function o(c) {
      const d = typeof c == "number" ? c : Number(c);
      l("update:model-value", d);
    }
    function s(c) {
      r.value = !1, l("update:model-value", i.presets[c].value);
    }
    function u() {
      r.value = !0, l("update:model-value", 0);
    }
    return (c, d) => (Y(), ce("div", Z0, [
      _("div", K0, [
        (Y(!0), ce(pe, null, Ft(i.presets, (f, v) => (Y(), We(Ba, {
          key: f.value,
          "aria-label": f.label,
          selected: a.value === v && !r.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => s(v)
        }, {
          default: Se(() => [
            _("div", Y0, [
              _("div", Q0, [
                Mt(ye(f.label) + " ", 1),
                f.info ? (Y(), We(eu, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : He("", !0)
              ]),
              _("div", J0, ye(i.prefix || "") + ye(f.value) + ye(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        k(Ba, {
          "aria-label": c.$t("set_your_own"),
          selected: r.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: Se(() => [
            _("div", eb, [
              _("div", tb, ye(Ce(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      r.value ? (Y(), ce("div", nb, [
        k(Js, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, hi({ _: 2 }, [
          c.prependInner ? {
            name: "prepend-inner",
            fn: Se(() => [
              _("strong", null, ye(c.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : He("", !0)
    ]));
  }
}), ab = /* @__PURE__ */ Ge(ib, [["__scopeId", "data-v-4fa71879"]]), rb = {
  key: 0,
  class: "simple-table__loading"
}, lb = { class: "simple-table__header" }, ob = ["aria-hidden"], sb = {
  key: 2,
  class: "simple-table__empty"
}, ub = /* @__PURE__ */ Te({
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
    })), r = (l) => {
      n.rowsClickable && i("row-click", l);
    };
    return (l, o) => (Y(), ce("div", {
      class: z(["simple-table", { "simple-table--clickable": l.rowsClickable }]),
      style: Q(a.value)
    }, [
      l.loading ? (Y(), ce("div", rb, [
        (Y(!0), ce(pe, null, Ft(l.skeletonRowCount, (s) => (Y(), We(Lv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : l.items.length ? (Y(), ce(pe, { key: 1 }, [
        _("div", lb, [
          (Y(!0), ce(pe, null, Ft(l.columns, (s) => (Y(), ce("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ye(s.label), 9, ob))), 128))
        ]),
        (Y(!0), ce(pe, null, Ft(l.items, (s) => (Y(), We(vi(l.rowsClickable ? "button" : "div"), ne({
          key: s.key,
          class: "simple-table__row",
          ref_for: !0
        }, l.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => r(s)
        }), {
          default: Se(() => [
            et(l.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (Y(), ce("div", sb, [
        et(l.$slots, "empty")
      ]))
    ], 6));
  }
}), cb = {
  key: 1,
  class: "gs-layout-card__description"
}, db = {
  key: 0,
  class: "gs-layout-card__actions"
}, fb = {
  key: 1,
  class: "gs-layout-card__body"
}, vb = {
  key: 2,
  class: "gs-layout-card__footer"
}, hb = /* @__PURE__ */ Te({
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
    const t = e, n = uu(), i = Hl(), a = E(() => [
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
      const l = { ...n };
      return delete l.class, l;
    });
    return (l, o) => (Y(), ce("section", ne({ class: a.value }, r.value), [
      l.title || l.description || l.$slots.header || l.$slots.actions ? (Y(), ce("header", {
        key: 0,
        class: z([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": l.$slots.actions }
        ])
      }, [
        et(l.$slots, "header", {}, () => [
          _("div", {
            class: z([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": l.description }
            ])
          }, [
            l.title ? (Y(), We(vi(l.titleTag), {
              key: 0,
              class: z(["gs-layout-card__title", `gs-layout-card__title--${l.titleSize}`])
            }, {
              default: Se(() => [
                Mt(ye(l.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : He("", !0),
            l.description ? (Y(), ce("p", cb, ye(l.description), 1)) : He("", !0)
          ], 2)
        ], !0),
        l.$slots.actions ? (Y(), ce("div", db, [
          et(l.$slots, "actions", {}, void 0, !0)
        ])) : He("", !0)
      ], 2)) : He("", !0),
      l.$slots.default ? (Y(), ce("div", fb, [
        et(l.$slots, "default", {}, void 0, !0)
      ])) : He("", !0),
      l.$slots.footer ? (Y(), ce("div", vb, [
        et(l.$slots, "footer", {}, void 0, !0)
      ])) : He("", !0)
    ], 16));
  }
}), gb = /* @__PURE__ */ Ge(hb, [["__scopeId", "data-v-184a34e0"]]), mb = {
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
}, bb = cu({
  icons: {
    defaultSet: "mdi",
    aliases: gc,
    sets: {
      mdi: mc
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
  e.use(Wh, { tolgee: it }).use(bb);
}
const pb = {
  GsButton: Wv,
  GsAlertBar: Gv,
  GsFilter: dg,
  GsCopyButton: _s,
  GsCodeBlock: ng,
  GsColorPicker: og,
  GsTabs: mg,
  GsTag: pg,
  GsSelect: Sg,
  GsDivider: _g,
  GsInput: Js,
  RulesMixin: Qs,
  GsActionButton: G0,
  GsActionCard: Ba,
  GsTooltip: eu,
  GsPresetInput: ab,
  GsSimpleTable: ub,
  GsLayoutCard: gb
}, _b = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    yb(e);
    for (const [t, n] of Object.entries(pb))
      e.component(t, n);
  }
};
export {
  G0 as GsActionButton,
  Ba as GsActionCard,
  Gv as GsAlertBar,
  Wv as GsButton,
  ng as GsCodeBlock,
  og as GsColorPicker,
  _s as GsCopyButton,
  _g as GsDivider,
  dg as GsFilter,
  Js as GsInput,
  gb as GsLayoutCard,
  ab as GsPresetInput,
  Sg as GsSelect,
  ub as GsSimpleTable,
  mg as GsTabs,
  pg as GsTag,
  eu as GsTooltip,
  Qs as RulesMixin,
  _b as default
};
