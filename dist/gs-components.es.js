import { reactive as tn, watchEffect as vt, toRef as R, Fragment as we, shallowRef as le, capitalize as $r, camelize as $i, isVNode as cu, Comment as du, unref as pe, warn as ka, getCurrentInstance as Hr, inject as Be, computed as _, provide as tt, ref as q, defineComponent as Pe, h as Rn, onBeforeUnmount as nt, watch as re, readonly as Hi, onScopeDispose as Ze, effectScope as Ui, toRaw as Le, TransitionGroup as Gi, Transition as Lt, createVNode as E, mergeProps as J, toRefs as fu, createElementVNode as C, normalizeStyle as te, normalizeClass as G, toValue as Nt, isRef as ri, onBeforeMount as pn, nextTick as $e, withDirectives as je, vShow as ln, onMounted as St, onUpdated as vu, useId as Rt, Text as hu, resolveDynamicComponent as wn, toDisplayString as ce, Teleport as Ur, onDeactivated as mu, cloneVNode as gu, createTextVNode as Xe, normalizeProps as Gr, guardReactiveProps as jr, onUnmounted as ji, openBlock as H, createElementBlock as Y, createCommentVNode as ye, createBlock as Te, withCtx as fe, renderSlot as xe, renderList as ct, withKeys as dn, withModifiers as on, createSlots as Ca, useSlots as zr, useAttrs as yu } from "vue";
import { createVuetify as bu } from "vuetify";
function U(e, t) {
  return (n) => Object.keys(e).reduce((a, i) => {
    const r = typeof e[i] == "object" && e[i] != null && !Array.isArray(e[i]) ? e[i] : {
      type: e[i]
    };
    return n && i in n ? a[i] = {
      ...r,
      default: n[i]
    } : a[i] = r, t && !a[i].source && (a[i].source = t), a;
  }, {});
}
const de = U({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Ne = typeof window < "u", zi = Ne && "IntersectionObserver" in window, bl = Ne && "EyeDropper" in window;
function pl(e, t, n) {
  pu(e, t), t.set(e, n);
}
function pu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function wl(e, t, n) {
  return e.set(Wr(e, t), n), n;
}
function Pt(e, t) {
  return e.get(Wr(e, t));
}
function Wr(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function qr(e, t, n) {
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
function wu(e, t, n) {
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), qr(e, t.split("."), n));
}
function ht(e, t, n) {
  if (t === !0) return e === void 0 ? n : e;
  if (t == null || typeof t == "boolean") return n;
  if (e !== Object(e)) {
    if (typeof t != "function") return n;
    const i = t(e, n);
    return typeof i > "u" ? n : i;
  }
  if (typeof t == "string") return wu(e, t, n);
  if (Array.isArray(t)) return qr(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function Wi(e) {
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
function oi(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Sl(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Xr(e) {
  if (e && "$el" in e) {
    const t = e.$el;
    return (t == null ? void 0 : t.nodeType) === Node.TEXT_NODE ? t.nextElementSibling : t;
  }
  return e;
}
const kl = Object.freeze({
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
}), Su = Object.freeze({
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
function _a(e, t) {
  const n = {};
  for (const a of t)
    Object.prototype.hasOwnProperty.call(e, a) && (n[a] = e[a]);
  return n;
}
function Cl(e, t, n) {
  const a = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  for (const l in e)
    t.some((r) => r instanceof RegExp ? r.test(l) : r === l) ? a[l] = e[l] : i[l] = e[l];
  return [a, i];
}
function zt(e, t) {
  const n = {
    ...e
  };
  return t.forEach((a) => delete n[a]), n;
}
const Yr = /^on[^a-z]/, Kr = (e) => Yr.test(e), ku = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Zr(e) {
  const [t, n] = Cl(e, [Yr]), a = zt(t, ku), [i, l] = Cl(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(l, a), [i, l];
}
function Je(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Cu(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
      l[r] = arguments[r];
    clearTimeout(n), n = setTimeout(() => e(...l), pe(t));
  };
  return a.clear = () => {
    clearTimeout(n);
  }, a.immediate = e, a;
}
function Ue(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return Math.max(t, Math.min(n, e));
}
function _l(e) {
  const t = e.toString().trim();
  return t.includes(".") ? t.length - t.indexOf(".") - 1 : 0;
}
function xl(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "0";
  return e + n.repeat(Math.max(0, t - e.length));
}
function _u(e) {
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
    const l = e[i], r = t[i];
    if (Sl(l) && Sl(r)) {
      a[i] = It(l, r, n);
      continue;
    }
    if (n && Array.isArray(l) && Array.isArray(r)) {
      a[i] = n(l, r);
      continue;
    }
    a[i] = r;
  }
  return a;
}
function Qr(e) {
  return e.map((t) => t.type === we ? Qr(t.children) : t).flat();
}
function Jt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (Jt.cache.has(e)) return Jt.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return Jt.cache.set(e, t), t;
}
Jt.cache = /* @__PURE__ */ new Map();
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
var sn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap();
class xu {
  constructor(t) {
    pl(this, sn, []), pl(this, Zt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Zt, this)] = t, wl(Zt, this, (Pt(Zt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Zt, this)).concat(Pt(sn, this).slice(0, Pt(Zt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, wl(Zt, this, 0);
  }
}
function Eu(e) {
  return "touches" in e ? {
    clientX: e.touches[0].clientX,
    clientY: e.touches[0].clientY
  } : {
    clientX: e.clientX,
    clientY: e.clientY
  };
}
function qi(e) {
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
function Jr(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ye = () => [Function, Array];
function El(e, t) {
  return t = "on" + $r(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function eo(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  if (Array.isArray(e))
    for (const i of e)
      i(...n);
  else typeof e == "function" && e(...n);
}
function oa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  const n = ["button", "[href]", 'input:not([type="hidden"])', "select", "textarea", "[tabindex]"].map((a) => `${a}${t ? ':not([tabindex="-1"])' : ""}:not([disabled])`).join(", ");
  return [...e.querySelectorAll(n)];
}
function to(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const l = t === "next" ? 1 : -1;
  do
    i += l, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function Pn(e, t) {
  var a, i, l, r;
  const n = oa(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (l = n.at(-1)) == null || l.focus();
  else if (typeof t == "number")
    (r = n[t]) == null || r.focus();
  else {
    const o = to(n, t);
    o ? o.focus() : Pn(e, t === "next" ? "first" : "last");
  }
}
function sa(e, t) {
  if (!(Ne && typeof CSS < "u" && typeof CSS.supports < "u" && CSS.supports(`selector(${t})`))) return null;
  try {
    return !!e && e.matches(t);
  } catch {
    return null;
  }
}
function no(e) {
  return e.some((t) => cu(t) ? t.type === du ? !1 : t.type !== we || no(t.children) : !0) ? e : null;
}
function Pu(e, t) {
  if (!Ne || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Au(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), l = i.left, r = i.top, o = i.right, s = i.bottom;
  return n >= l && n <= o && a >= r && a <= s;
}
function ua() {
  const e = le(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => Xr(e.value)
  }), t;
}
function Pl(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function ao(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Tu(e) {
  const t = {};
  for (const n in e)
    t[$i(n)] = e[n];
  return t;
}
const io = ["top", "bottom"], Iu = ["start", "end", "left", "right"];
function si(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = ra(io, n) ? "start" : ra(Iu, n) ? "top" : "center"), {
    side: Al(n, t),
    align: Al(a, t)
  };
}
function Al(e, t) {
  return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
function $a(e) {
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
function Tl(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Il(e) {
  return ra(io, e.side) ? "y" : "x";
}
class yt {
  constructor(t) {
    let {
      x: n,
      y: a,
      width: i,
      height: l
    } = t;
    this.x = n, this.y = a, this.width = i, this.height = l;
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
function Bl(e, t) {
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
function lo(e) {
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
function Xi(e) {
  const t = e.getBoundingClientRect(), n = getComputedStyle(e), a = n.transform;
  if (a) {
    let i, l, r, o, s;
    if (a.startsWith("matrix3d("))
      i = a.slice(9, -1).split(/, /), l = Number(i[0]), r = Number(i[5]), o = Number(i[12]), s = Number(i[13]);
    else if (a.startsWith("matrix("))
      i = a.slice(7, -1).split(/, /), l = Number(i[0]), r = Number(i[3]), o = Number(i[4]), s = Number(i[5]);
    else
      return new yt(t);
    const u = n.transformOrigin, c = t.x - o - (1 - l) * parseFloat(u), d = t.y - s - (1 - r) * parseFloat(u.slice(u.indexOf(" ") + 1)), f = l ? t.width / l : e.offsetWidth + 1, v = r ? t.height / r : e.offsetHeight + 1;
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
const Jn = /* @__PURE__ */ new WeakMap();
function Vu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Kr(n)) {
      const a = Jr(n), i = Jn.get(e);
      if (t[n] == null)
        i == null || i.forEach((l) => {
          const [r, o] = l;
          r === a && (e.removeEventListener(a, o), i.delete(l));
        });
      else if (!i || ![...i].some((l) => l[0] === a && l[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const l = i || /* @__PURE__ */ new Set();
        l.add([a, t[n]]), Jn.has(e) || Jn.set(e, l);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Ou(e, t) {
  Object.keys(t).forEach((n) => {
    if (Kr(n)) {
      const a = Jr(n), i = Jn.get(e);
      i == null || i.forEach((l) => {
        const [r, o] = l;
        r === a && (e.removeEventListener(a, o), i.delete(l));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Vl = 0.2126729, Ol = 0.7151522, Ll = 0.072175, Lu = 0.55, Nu = 0.58, Ru = 0.57, Du = 0.62, Xn = 0.03, Nl = 1.45, Mu = 5e-4, Fu = 1.25, $u = 1.25, Rl = 0.078, Dl = 12.82051282051282, Yn = 0.06, Ml = 1e-3;
function Fl(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, l = (t.r / 255) ** un, r = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Vl + a * Ol + i * Ll, u = l * Vl + r * Ol + o * Ll;
  if (s <= Xn && (s += (Xn - s) ** Nl), u <= Xn && (u += (Xn - u) ** Nl), Math.abs(u - s) < Mu) return 0;
  let c;
  if (u > s) {
    const d = (u ** Lu - s ** Nu) * Fu;
    c = d < Ml ? 0 : d < Rl ? d - d * Dl * Yn : d - Yn;
  } else {
    const d = (u ** Du - s ** Ru) * $u;
    c = d > -Ml ? 0 : d > -Rl ? d - d * Dl * Yn : d + Yn;
  }
  return c * 100;
}
function Gt(e) {
  ka(`Vuetify: ${e}`);
}
function ro(e) {
  ka(`Vuetify error: ${e}`);
}
function Hu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, ka(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Uu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], Gu = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function ju(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], l = Gu, r = Uu;
  t = l(t / 255), n = l(n / 255), a = l(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = r[o][0] * t + r[o][1] * n + r[o][2] * a;
  return i;
}
function ui(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function zu(e) {
  return ui(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const $l = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, Wu = {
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
  hsl: (e, t, n, a) => Hl({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => Hl({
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
  if (typeof e == "string" && $l.test(e)) {
    const {
      groups: t
    } = e.match($l), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((l, r) => l.endsWith("%") || // unitless slv are %
    r > 0 && r < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(l) / 100 : parseFloat(l));
    return Wu[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || Gt(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Gt(`'${e}' is not a valid hex(a) color`), uo(t);
  } else if (typeof e == "object") {
    if (Qt(e, ["r", "g", "b"]))
      return e;
    if (Qt(e, ["h", "s", "l"]))
      return bt(Yi(e));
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
  } = e, l = (o) => {
    const s = (o + t / 60) % 6;
    return a - a * n * Math.max(Math.min(s, 4 - s, 1), 0);
  }, r = [l(5), l(3), l(1)].map((o) => Math.round(o * 255));
  return {
    r: r[0],
    g: r[1],
    b: r[2],
    a: i
  };
}
function Hl(e) {
  return bt(Yi(e));
}
function Dn(e) {
  if (!e) return {
    h: 0,
    s: 1,
    v: 1,
    a: 1
  };
  const t = e.r / 255, n = e.g / 255, a = e.b / 255, i = Math.max(t, n, a), l = Math.min(t, n, a);
  let r = 0;
  i !== l && (i === t ? r = 60 * (0 + (n - a) / (i - l)) : i === n ? r = 60 * (2 + (a - t) / (i - l)) : i === a && (r = 60 * (4 + (t - n) / (i - l)))), r < 0 && (r = r + 360);
  const o = i === 0 ? 0 : (i - l) / i, s = [r, o, i];
  return {
    h: s[0],
    s: s[1],
    v: s[2],
    a: e.a
  };
}
function ci(e) {
  const {
    h: t,
    s: n,
    v: a,
    a: i
  } = e, l = a - a * n / 2, r = l === 1 || l === 0 ? 0 : (a - l) / Math.min(l, 1 - l);
  return {
    h: t,
    s: r,
    l,
    a: i
  };
}
function Yi(e) {
  const {
    h: t,
    s: n,
    l: a,
    a: i
  } = e, l = a + n * Math.min(a, 1 - a), r = l === 0 ? 0 : 2 - 2 * a / l;
  return {
    h: t,
    s: r,
    v: l,
    a: i
  };
}
function oo(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function so(e) {
  return oo(bt(e));
}
function Kn(e) {
  const t = Math.round(e).toString(16);
  return ("00".substr(0, 2 - t.length) + t).toUpperCase();
}
function qu(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return `#${[Kn(t), Kn(n), Kn(a), i !== void 0 ? Kn(Math.round(i * 255)) : ""].join("")}`;
}
function uo(e) {
  e = Yu(e);
  let [t, n, a, i] = _u(e, 2).map((l) => parseInt(l, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function Xu(e) {
  const t = uo(e);
  return Dn(t);
}
function co(e) {
  return qu(bt(e));
}
function Yu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = xl(xl(e, 6), 8, "F")), e;
}
function Ul(e) {
  const t = Bt(e);
  return ju(t)[1];
}
function Ku(e, t) {
  const n = Ul(e), a = Ul(t), i = Math.max(n, a), l = Math.min(n, a);
  return (i + 0.05) / (l + 0.05);
}
function Zu(e) {
  const t = Math.abs(Fl(Bt(0), Bt(e)));
  return Math.abs(Fl(Bt(16777215), Bt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function De(e, t) {
  const n = Hr();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = De(e).type;
  return Jt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Qu(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : De("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const ca = Symbol.for("vuetify:defaults");
function Ki() {
  const e = Be(ca);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function rn(e, t) {
  const n = Ki(), a = q(e), i = _(() => {
    if (pe(t == null ? void 0 : t.disabled)) return n.value;
    const r = pe(t == null ? void 0 : t.scoped), o = pe(t == null ? void 0 : t.reset), s = pe(t == null ? void 0 : t.root);
    if (a.value == null && !(r || o || s)) return n.value;
    let u = It(a.value, {
      prev: n.value
    });
    if (r) return u;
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
  return tt(ca, i), i;
}
function Ju(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Jt(t)] < "u");
}
function ec() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ki();
  const a = De("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = _(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), l = new Proxy(e, {
    get(s, u) {
      var v, m, g, b;
      const c = Reflect.get(s, u);
      if (u === "class" || u === "style")
        return [(v = i.value) == null ? void 0 : v[u], c].filter((h) => h != null);
      if (Ju(a.vnode, u)) return c;
      const d = (m = i.value) == null ? void 0 : m[u];
      if (d !== void 0) return d;
      const f = (b = (g = n.value) == null ? void 0 : g.global) == null ? void 0 : b[u];
      return f !== void 0 ? f : c;
    }
  }), r = le();
  vt(() => {
    if (i.value) {
      const s = Object.entries(i.value).filter((u) => {
        let [c] = u;
        return c.startsWith(c[0].toUpperCase());
      });
      r.value = s.length ? Object.fromEntries(s) : void 0;
    } else
      r.value = void 0;
  });
  function o() {
    const s = Qu(ca, a);
    tt(ca, _(() => r.value ? It((s == null ? void 0 : s.value) ?? {}, r.value) : s == null ? void 0 : s.value));
  }
  return {
    props: l,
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
      return _a(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const l = Ki();
      if (!l.value) return e._setup(a, i);
      const {
        props: r,
        provideSubDefaults: o
      } = ec(a, a._as ?? e.name, l), s = e._setup(r, i);
      return o(), s;
    };
  }
  return e;
}
function ee() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Pe)(t);
}
function xa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return ee()({
    name: n ?? $r($i(e.replace(/__/g, "-"))),
    props: {
      tag: {
        type: String,
        default: t
      },
      ...de()
    },
    setup(a, i) {
      let {
        slots: l
      } = i;
      return () => {
        var r;
        return Rn(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (r = l.default) == null ? void 0 : r.call(l));
      };
    }
  });
}
function fo(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const da = "cubic-bezier(0.4, 0, 0.2, 1)", tc = "cubic-bezier(0.0, 0, 0.2, 1)", nc = "cubic-bezier(0.4, 0, 1, 1)";
function vo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? ac(e) : Zi(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function fa(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Zi(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Zi(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return t.overflowY === "scroll" || t.overflowY === "auto" && e.scrollHeight > e.clientHeight;
}
function ac(e) {
  if (!e || e.nodeType !== Node.ELEMENT_NODE) return !1;
  const t = window.getComputedStyle(e);
  return ["scroll", "auto"].includes(t.overflowY);
}
function ic(e) {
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
  const n = ua(), a = q();
  if (Ne) {
    const i = new ResizeObserver((l) => {
      e == null || e(l, i), l.length && (t === "content" ? a.value = l[0].contentRect : a.value = l[0].target.getBoundingClientRect());
    });
    nt(() => {
      i.disconnect();
    }), re(() => n.el, (l, r) => {
      r && (i.unobserve(r), a.value = void 0), l && i.observe(l);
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
    n = Ui(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), a();
    }) : t());
  }
  re(e, (i) => {
    i && !n ? a() : i || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Ze(() => {
    n == null || n.stop();
  });
}
function Ae(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const l = De("useProxiedModel"), r = q(e[t] !== void 0 ? e[t] : n), o = Jt(t), u = o !== t ? _(() => {
    var d, f, v, m;
    return e[t], !!(((d = l.vnode.props) != null && d.hasOwnProperty(t) || (f = l.vnode.props) != null && f.hasOwnProperty(o)) && ((v = l.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (m = l.vnode.props) != null && m.hasOwnProperty(`onUpdate:${o}`)));
  }) : _(() => {
    var d, f;
    return e[t], !!((d = l.vnode.props) != null && d.hasOwnProperty(t) && ((f = l.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  nn(() => !u.value, () => {
    re(() => e[t], (d) => {
      r.value = d;
    });
  });
  const c = _({
    get() {
      const d = e[t];
      return a(u.value ? d : r.value);
    },
    set(d) {
      const f = i(d), v = Le(u.value ? e[t] : r.value);
      v === f || a(v) === d || (r.value = f, l == null || l.emit(`update:${t}`, f));
    }
  });
  return Object.defineProperty(c, "externalValue", {
    get: () => u.value ? e[t] : r.value
  }), c;
}
const ho = Symbol.for("vuetify:locale");
function Mn() {
  const e = Be(ho);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function rt() {
  const e = Be(ho);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const di = Symbol.for("vuetify:theme"), Me = U({
  theme: String
}, "theme");
function We(e) {
  De("provideTheme");
  const t = Be(di, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), a = R(() => t.themes.value[n.value]), i = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), l = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return tt(di, l), l;
}
function lc() {
  De("useTheme");
  const e = Be(di, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const He = U({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag"), rc = U({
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
    props: rc({
      mode: n,
      origin: t
    }),
    setup(a, i) {
      let {
        slots: l
      } = i;
      const r = {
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
        const o = a.group ? Gi : Lt;
        return Rn(o, {
          name: a.disabled ? "" : e,
          css: !a.disabled,
          ...a.group ? void 0 : {
            mode: a.mode
          },
          ...a.disabled ? {} : r
        }, l.default);
      };
    }
  });
}
function mo(e, t) {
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
        slots: l
      } = i;
      const r = a.group ? Gi : Lt;
      return () => Rn(r, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, l.default);
    }
  });
}
function go() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  const n = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1) ? "width" : "height", a = $i(`offset-${n}`);
  return {
    onBeforeEnter(r) {
      r._parent = r.parentNode, r._initialStyle = {
        transition: r.style.transition,
        overflow: r.style.overflow,
        [n]: r.style[n]
      };
    },
    onEnter(r) {
      const o = r._initialStyle;
      if (!o) return;
      r.style.setProperty("transition", "none", "important"), r.style.overflow = "hidden";
      const s = `${r[a]}px`;
      r.style[n] = "0", r.offsetHeight, r.style.transition = o.transition, e && r._parent && r._parent.classList.add(e), requestAnimationFrame(() => {
        r.style[n] = s;
      });
    },
    onAfterEnter: l,
    onEnterCancelled: l,
    onLeave(r) {
      r._initialStyle = {
        transition: "",
        overflow: r.style.overflow,
        [n]: r.style[n]
      }, r.style.overflow = "hidden", r.style[n] = `${r[a]}px`, r.offsetHeight, requestAnimationFrame(() => r.style[n] = "0");
    },
    onAfterLeave: i,
    onLeaveCancelled: i
  };
  function i(r) {
    e && r._parent && r._parent.classList.remove(e), l(r);
  }
  function l(r) {
    if (!r._initialStyle) return;
    const o = r._initialStyle[n];
    r.style.overflow = r._initialStyle.overflow, o != null && (r.style[n] = o), delete r._initialStyle;
  }
}
const oc = U({
  target: [Object, Array]
}, "v-dialog-transition"), Ua = /* @__PURE__ */ new WeakMap(), yo = ee()({
  name: "VDialogTransition",
  props: oc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = {
      onBeforeEnter(i) {
        i.style.pointerEvents = "none", i.style.visibility = "hidden";
      },
      async onEnter(i, l) {
        var v;
        await new Promise((m) => requestAnimationFrame(m)), await new Promise((m) => requestAnimationFrame(m)), i.style.visibility = "";
        const r = jl(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = r;
        Ua.set(i, r);
        const f = fn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: tc
        });
        (v = Gl(i)) == null || v.forEach((m) => {
          fn(m, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: da
          });
        }), f.finished.then(() => l());
      },
      onAfterEnter(i) {
        i.style.removeProperty("pointer-events");
      },
      onBeforeLeave(i) {
        i.style.pointerEvents = "none";
      },
      async onLeave(i, l) {
        var v;
        await new Promise((m) => requestAnimationFrame(m));
        let r;
        !Ua.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? r = jl(e.target, i) : r = Ua.get(i);
        const {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = r;
        fn(i, [{}, {
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }], {
          duration: 125 * d,
          easing: nc
        }).finished.then(() => l()), (v = Gl(i)) == null || v.forEach((m) => {
          fn(m, [{}, {
            opacity: 0,
            offset: 0.2
          }, {
            opacity: 0
          }], {
            duration: 125 * 2 * d,
            easing: da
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
function Gl(e) {
  var n;
  const t = (n = e.querySelector(":scope > .v-card, :scope > .v-sheet, :scope > .v-list")) == null ? void 0 : n.children;
  return t && [...t];
}
function jl(e, t) {
  const n = lo(e), a = Xi(t), [i, l] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [r, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = n.left + n.width / 2;
  r === "left" || o === "left" ? s -= n.width / 2 : (r === "right" || o === "right") && (s += n.width / 2);
  let u = n.top + n.height / 2;
  r === "top" || o === "top" ? u -= n.height / 2 : (r === "bottom" || o === "bottom") && (u += n.height / 2);
  const c = n.width / a.width, d = n.height / a.height, f = Math.max(1, c, d), v = c / f || 0, m = d / f || 0, g = a.width * a.height / (window.innerWidth * window.innerHeight), b = g > 0.12 ? Math.min(1.5, (g - 0.12) * 10 + 1) : 1;
  return {
    x: s - (i + a.left),
    y: u - (l + a.top),
    sx: v,
    sy: m,
    speed: b
  };
}
at("fab-transition", "center center", "out-in");
at("dialog-bottom-transition");
at("dialog-top-transition");
const zl = at("fade-transition"), sc = at("scale-transition");
at("scroll-x-transition");
at("scroll-x-reverse-transition");
at("scroll-y-transition");
at("scroll-y-reverse-transition");
at("slide-x-transition");
at("slide-x-reverse-transition");
const bo = at("slide-y-transition");
at("slide-y-reverse-transition");
const uc = mo("expand-transition", go()), po = mo("expand-x-transition", go("", !0)), cc = U({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Fe = ee(!1)({
  name: "VDefaultsProvider",
  props: cc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      defaults: a,
      disabled: i,
      reset: l,
      root: r,
      scoped: o
    } = fu(e);
    return rn(a, {
      reset: l,
      root: r,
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
    dimensionStyles: _(() => {
      const n = {}, a = ne(e.height), i = ne(e.maxHeight), l = ne(e.maxWidth), r = ne(e.minHeight), o = ne(e.minWidth), s = ne(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), l != null && (n.maxWidth = l), r != null && (n.minHeight = r), o != null && (n.minWidth = o), s != null && (n.width = s), n;
    })
  };
}
function dc(e) {
  return {
    aspectStyles: _(() => {
      const t = Number(e.aspectRatio);
      return t ? {
        paddingBottom: String(1 / t * 100) + "%"
      } : void 0;
    })
  };
}
const wo = U({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...de(),
  ..._t()
}, "VResponsive"), Wl = ee()({
  name: "VResponsive",
  props: wo(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      aspectStyles: a
    } = dc(e), {
      dimensionStyles: i
    } = xt(e);
    return ae(() => {
      var l;
      return C("div", {
        class: G(["v-responsive", {
          "v-responsive--inline": e.inline
        }, e.class]),
        style: te([i.value, e.style])
      }, [C("div", {
        class: "v-responsive__sizer",
        style: te(a.value)
      }, null), (l = n.additional) == null ? void 0 : l.call(n), n.default && C("div", {
        class: G(["v-responsive__content", e.contentClass])
      }, [n.default()])]);
    }), {};
  }
});
function Qi(e) {
  return qi(() => {
    const t = Nt(e), n = [], a = {};
    if (t.background)
      if (ui(t.background)) {
        if (a.backgroundColor = t.background, !t.text && zu(t.background)) {
          const i = Bt(t.background);
          if (i.a == null || i.a === 1) {
            const l = Zu(i);
            a.color = l, a.caretColor = l;
          }
        }
      } else
        n.push(`bg-${t.background}`);
    return t.text && (ui(t.text) ? (a.color = t.text, a.caretColor = t.text) : n.push(`text-${t.text}`)), {
      colorClasses: n,
      colorStyles: a
    };
  });
}
function pt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = Qi(() => ({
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
  } = Qi(() => ({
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
    roundedClasses: _(() => {
      const a = ri(e) ? e.value : e.rounded, i = ri(e) ? e.value : e.tile, l = [];
      if (a === !0 || a === "")
        l.push(`${t}--rounded`);
      else if (typeof a == "string" || a === 0)
        for (const r of String(a).split(" "))
          l.push(`rounded-${r}`);
      else (i || a === !1) && l.push("rounded-0");
      return l;
    })
  };
}
const Fn = U({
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
    group: l,
    ...r
  } = e, {
    component: o = l ? Gi : Lt,
    ...s
  } = oi(a) ? a : {};
  let u;
  return oi(a) ? u = J(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: l
  })), r) : u = J({
    name: i || !a ? "" : a
  }, r), Rn(o, u, n);
};
function fc(e, t) {
  if (!zi) return;
  const n = t.modifiers || {}, a = t.value, {
    handler: i,
    options: l
  } = typeof a == "object" ? a : {
    handler: a,
    options: {}
  }, r = new IntersectionObserver(function() {
    var d;
    let o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], s = arguments.length > 1 ? arguments[1] : void 0;
    const u = (d = e._observe) == null ? void 0 : d[t.instance.$.uid];
    if (!u) return;
    const c = o.some((f) => f.isIntersecting);
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? So(e, t) : u.init = !0;
  }, l);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: r
  }, r.observe(e);
}
function So(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const va = {
  mounted: fc,
  unmounted: So
}, vc = U({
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
  ...wo(),
  ...de(),
  ...ot(),
  ...Fn()
}, "VImg"), ko = ee()({
  name: "VImg",
  directives: {
    vIntersect: va
  },
  props: vc(),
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
      backgroundColorStyles: l
    } = et(() => e.color), {
      roundedClasses: r
    } = st(e), o = De("VImg"), s = le(""), u = q(), c = le(e.eager ? "loading" : "idle"), d = le(), f = le(), v = _(() => e.src && typeof e.src == "object" ? {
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
    re(() => e.src, () => {
      g(c.value !== "idle");
    }), re(m, (w, P) => {
      !w && P && u.value && S(u.value);
    }), pn(() => g());
    function g(w) {
      if (!(e.eager && w) && !(zi && !w && !e.eager)) {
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
                m.value || S(u.value, null), c.value === "loading" && b();
              } else
                m.value || S(u.value), y();
          });
        });
      }
    }
    function b() {
      var w;
      o.isUnmounted || (y(), S(u.value), c.value = "loaded", n("load", ((w = u.value) == null ? void 0 : w.currentSrc) || v.value.src));
    }
    function h() {
      var w;
      o.isUnmounted || (c.value = "error", n("error", ((w = u.value) == null ? void 0 : w.currentSrc) || v.value.src));
    }
    function y() {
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
    const x = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var I;
      if (!v.value.src || c.value === "idle") return null;
      const w = C("img", {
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
        onLoad: b,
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
    }, null) : null, F = le(!1);
    {
      const w = re(m, (P) => {
        P && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), w());
      });
    }
    return ae(() => {
      const w = Wl.filterProps(e);
      return je(E(Wl, J({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, i.value, r.value, e.class],
        style: [{
          width: ne(e.width === "auto" ? d.value : e.width)
        }, l.value, e.style]
      }, w, {
        aspectRatio: m.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(we, null, [E(k, null, null), E(A, null, null), E(j, null, null), E(T, null, null), E(N, null, null)]),
        default: a.default
      }), [[va, {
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
    borderClasses: _(() => {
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
function hc() {
  const e = le(!1);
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
const mc = [null, "default", "comfortable", "compact"], Et = U({
  density: {
    type: String,
    default: "default",
    validator: (e) => mc.includes(e)
  }
}, "density");
function Ft(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const gc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function $n(e, t) {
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
    validator: (e) => gc.includes(e)
  }
}, "variant");
function Hn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = R(() => {
    const {
      variant: l
    } = Nt(e);
    return `${t}--variant-${l}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = Qi(() => {
    const {
      variant: l,
      color: r
    } = Nt(e);
    return {
      [["elevated", "flat"].includes(l) ? "background" : "text"]: r
    };
  });
  return {
    colorClasses: a,
    colorStyles: i,
    variantClasses: n
  };
}
const Co = U({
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
}, "VBtnGroup"), ql = ee()({
  name: "VBtnGroup",
  props: Co(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      densityClasses: i
    } = Ft(e), {
      borderClasses: l
    } = qt(e), {
      elevationClasses: r
    } = Mt(e), {
      roundedClasses: o
    } = st(e);
    rn({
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
      }, a.value, l.value, i.value, r.value, o.value, e.class]),
      style: te(e.style)
    }, n));
  }
}), Ji = U({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), _o = U({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function xo(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = De("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Rt();
  tt(Symbol.for(`${t.description}:id`), i);
  const l = Be(t, null);
  if (!l) {
    if (!n) return l;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const r = R(() => e.value), o = _(() => !!(l.disabled.value || e.disabled));
  l.register({
    id: i,
    value: r,
    disabled: o
  }, a), nt(() => {
    l.unregister(i);
  });
  const s = _(() => l.isSelected(i)), u = _(() => l.items.value[0].id === i), c = _(() => l.items.value[l.items.value.length - 1].id === i), d = _(() => s.value && [l.selectedClass.value, e.selectedClass]);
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
    toggle: () => l.select(i, !s.value),
    select: (f) => l.select(i, f),
    selectedClass: d,
    value: r,
    disabled: o,
    group: l
  };
}
function el(e, t) {
  let n = !1;
  const a = tn([]), i = Ae(e, "modelValue", [], (f) => f == null ? [] : Eo(a, Je(f)), (f) => {
    const v = bc(a, f);
    return e.multiple ? v : v[0];
  }), l = De("useGroup");
  function r(f, v) {
    const m = f, g = Symbol.for(`${t.description}:id`), h = xn(g, l == null ? void 0 : l.vnode).indexOf(v);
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
  }), vu(() => {
    for (let f = 0; f < a.length; f++)
      a[f].useIndexAsValue && (a[f].value = f);
  });
  function u(f, v) {
    const m = a.find((g) => g.id === f);
    if (!(v && (m != null && m.disabled)))
      if (e.multiple) {
        const g = i.value.slice(), b = g.findIndex((y) => y === f), h = ~b;
        if (v = v ?? !h, h && e.mandatory && g.length <= 1 || !h && e.max != null && g.length + 1 > e.max) return;
        b < 0 && v ? g.push(f) : b >= 0 && !v && g.splice(b, 1), i.value = g;
      } else {
        const g = i.value.includes(f);
        if (e.mandatory && g) return;
        i.value = v ?? !g ? [f] : [];
      }
  }
  function c(f) {
    if (e.multiple && Gt('This method is not supported when using "multiple" prop'), i.value.length) {
      const v = i.value[0], m = a.findIndex((h) => h.id === v);
      let g = (m + f) % a.length, b = a[g];
      for (; b.disabled && g !== m; )
        g = (g + f) % a.length, b = a[g];
      if (b.disabled) return;
      i.value = [a[g].id];
    } else {
      const v = a.find((m) => !m.disabled);
      v && (i.value = [v.id]);
    }
  }
  const d = {
    register: r,
    unregister: o,
    selected: i,
    select: u,
    disabled: R(() => e.disabled),
    prev: () => c(a.length - 1),
    next: () => c(1),
    isSelected: (f) => i.value.includes(f),
    selectedClass: R(() => e.selectedClass),
    items: R(() => a),
    getItemIndex: (f) => yc(a, f)
  };
  return tt(t, d), d;
}
function yc(e, t) {
  const n = Eo(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function Eo(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((r) => dt(a, r.value)), l = e[a];
    (i == null ? void 0 : i.value) != null ? n.push(i.id) : l != null && n.push(l.id);
  }), n;
}
function bc(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.findIndex((l) => l.id === a);
    if (~i) {
      const l = e[i];
      n.push(l.value != null ? l.value : i);
    }
  }), n;
}
const Po = Symbol.for("vuetify:v-btn-toggle"), pc = U({
  ...Co(),
  ...Ji()
}, "VBtnToggle");
ee()({
  name: "VBtnToggle",
  props: pc(),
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
      prev: l,
      select: r,
      selected: o
    } = el(e, Po);
    return ae(() => {
      const s = ql.filterProps(e);
      return E(ql, J({
        class: ["v-btn-toggle", e.class]
      }, s, {
        style: e.style
      }), {
        default: () => {
          var u;
          return [(u = n.default) == null ? void 0 : u.call(n, {
            isSelected: a,
            next: i,
            prev: l,
            select: r,
            selected: o
          })];
        }
      });
    }), {
      next: i,
      prev: l,
      select: r
    };
  }
});
const wc = {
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
}, Sc = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => Rn(_c, {
    ...e,
    class: "mdi"
  })
}, ke = [String, Function, Object, Array], kc = Symbol.for("vuetify:icons"), Ea = U({
  icon: {
    type: ke
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon"), Xl = ee()({
  name: "VComponentIcon",
  props: Ea(),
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
}), Cc = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Ea(),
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
  props: Ea(),
  setup(e) {
    return () => E(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const _c = Ct({
  name: "VClassIcon",
  props: Ea(),
  setup(e) {
    return () => E(e.tag, {
      class: G(e.icon)
    }, null);
  }
}), xc = (e) => {
  const t = Be(kc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: _(() => {
      var s;
      const a = Nt(e);
      if (!a) return {
        component: Xl
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || Gt(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: Cc,
          icon: i
        };
      if (typeof i != "string")
        return {
          component: Xl,
          icon: i
        };
      const l = Object.keys(t.sets).find((u) => typeof i == "string" && i.startsWith(`${u}:`)), r = l ? i.slice(l.length + 1) : i;
      return {
        component: t.sets[l ?? t.defaultSet].component,
        icon: r
      };
    })
  };
}, Ec = ["x-small", "small", "default", "large", "x-large"], Un = U({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function Gn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return qi(() => {
    const n = e.size;
    let a, i;
    return ra(Ec, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ne(n),
      height: ne(n)
    }), {
      sizeClasses: a,
      sizeStyles: i
    };
  });
}
const Pc = U({
  color: String,
  disabled: Boolean,
  start: Boolean,
  end: Boolean,
  icon: ke,
  opacity: [String, Number],
  ...de(),
  ...Un(),
  ...He({
    tag: "i"
  }),
  ...Me()
}, "VIcon"), Ce = ee()({
  name: "VIcon",
  props: Pc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = le(), {
      themeClasses: l
    } = lc(), {
      iconData: r
    } = xc(() => i.value || e.icon), {
      sizeClasses: o
    } = Gn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ae(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Qr(c).filter((m) => m.type === hu && m.children && typeof m.children == "string")[0]) == null ? void 0 : v.children);
      const d = !!(n.onClick || n.onClickOnce);
      return E(r.value.component, {
        tag: e.tag,
        icon: r.value.icon,
        class: G(["v-icon", "notranslate", l.value, o.value, s.value, {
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
function Ao(e, t) {
  const n = q(), a = le(!1);
  if (zi) {
    const i = new IntersectionObserver((l) => {
      a.value = !!l.find((r) => r.isIntersecting);
    }, t);
    nt(() => {
      i.disconnect();
    }), re(n, (l, r) => {
      r && (i.unobserve(r), a.value = !1), l && i.observe(l);
    }, {
      flush: "post"
    });
  }
  return {
    intersectionRef: n,
    isIntersecting: a
  };
}
const Ac = U({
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
  ...Un(),
  ...He({
    tag: "div"
  }),
  ...Me()
}, "VProgressCircular"), To = ee()({
  name: "VProgressCircular",
  props: Ac(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, l = q(), {
      themeClasses: r
    } = We(e), {
      sizeClasses: o,
      sizeStyles: s
    } = Gn(e), {
      textColorClasses: u,
      textColorStyles: c
    } = pt(() => e.color), {
      textColorClasses: d,
      textColorStyles: f
    } = pt(() => e.bgColor), {
      intersectionRef: v,
      isIntersecting: m
    } = Ao(), {
      resizeRef: g,
      contentRect: b
    } = mn(), h = R(() => Ue(parseFloat(e.modelValue), 0, 100)), y = R(() => Number(e.width)), p = R(() => s.value ? Number(e.size) : b.value ? b.value.width : Math.max(y.value, 32)), S = R(() => a / (1 - y.value / p.value) * 2), x = R(() => y.value / p.value * S.value), k = R(() => ne((100 - h.value) / 100 * i));
    return vt(() => {
      v.value = l.value, g.value = l.value;
    }), ae(() => E(e.tag, {
      ref: l,
      class: G(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": m.value,
        "v-progress-circular--disable-shrink": e.indeterminate === "disable-shrink"
      }, r.value, o.value, u.value, e.class]),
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
}), Yl = {
  center: "center",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Pa = U({
  location: String
}, "location");
function Aa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, n = arguments.length > 2 ? arguments[2] : void 0;
  const {
    isRtl: a
  } = rt();
  return {
    locationStyles: _(() => {
      if (!e.location) return {};
      const {
        side: l,
        align: r
      } = si(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
      function o(u) {
        return n ? n(u) : 0;
      }
      const s = {};
      return l !== "center" && (t ? s[Yl[l]] = `calc(100% - ${o(l)}px)` : s[l] = 0), r !== "center" ? t ? s[Yl[r]] = `calc(100% - ${o(r)}px)` : s[r] = 0 : (l === "center" ? s.top = s.left = "50%" : s[{
        top: "left",
        bottom: "left",
        left: "top",
        right: "top"
      }[l]] = "50%", s.transform = {
        top: "translateX(-50%)",
        bottom: "translateX(-50%)",
        left: "translateY(-50%)",
        right: "translateY(-50%)",
        center: "translate(-50%, -50%)"
      }[l]), s;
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
  ...de(),
  ...Pa({
    location: "top"
  }),
  ...ot(),
  ...He(),
  ...Me()
}, "VProgressLinear"), Ic = ee()({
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
    const a = Ae(e, "modelValue"), {
      isRtl: i,
      rtlClasses: l
    } = rt(), {
      themeClasses: r
    } = We(e), {
      locationStyles: o
    } = Aa(e), {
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
      roundedClasses: b
    } = st(e), {
      intersectionRef: h,
      isIntersecting: y
    } = Ao(), p = _(() => parseFloat(e.max)), S = _(() => parseFloat(e.height)), x = _(() => Ue(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), k = _(() => Ue(parseFloat(a.value) / p.value * 100, 0, 100)), A = _(() => i.value !== e.reverse), T = _(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Ne && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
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
        "v-progress-linear--active": e.active && y.value,
        "v-progress-linear--reverse": A.value,
        "v-progress-linear--rounded": e.rounded,
        "v-progress-linear--rounded-bar": e.roundedBar,
        "v-progress-linear--striped": e.striped
      }, b.value, r.value, l.value, e.class]),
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
          width: ne(100 - x.value, "%"),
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
          width: ne(x.value, "%")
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
        buffer: x.value
      })])]
    })), {};
  }
}), tl = U({
  loading: [Boolean, String]
}, "loader");
function nl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    loaderClasses: R(() => ({
      [`${t}--loading`]: e.loading
    }))
  };
}
function Io(e, t) {
  var a;
  let {
    slots: n
  } = t;
  return C("div", {
    class: G(`${e.name}__loader`)
  }, [((a = n.default) == null ? void 0 : a.call(n, {
    color: e.color,
    isActive: e.active
  })) || E(Ic, {
    absolute: e.absolute,
    active: e.active,
    color: e.color,
    height: "2",
    indeterminate: !0
  }, null)]);
}
const Bc = ["static", "relative", "fixed", "absolute", "sticky"], al = U({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Bc.includes(e)
    )
  }
}, "position");
function il(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Vc() {
  const e = De("useRoute");
  return _(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Oc() {
  var e, t;
  return (t = (e = De("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Ta(e, t) {
  var c, d;
  const n = wn("RouterLink"), a = R(() => !!(e.href || e.to)), i = _(() => (a == null ? void 0 : a.value) || El(t, "click") || El(e, "click"));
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
  const l = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), r = _(() => e.to ? l : void 0), o = Vc(), s = _(() => {
    var f, v, m;
    return r.value ? e.exact ? o.value ? ((m = r.value.isExactActive) == null ? void 0 : m.value) && dt(r.value.route.value.query, o.value.query) : ((v = r.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = r.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
  }), u = _(() => {
    var f;
    return e.to ? (f = r.value) == null ? void 0 : f.route.value.href : e.href;
  });
  return {
    isLink: a,
    isClickable: i,
    isActive: s,
    route: (c = r.value) == null ? void 0 : c.route,
    navigate: (d = r.value) == null ? void 0 : d.navigate,
    href: u,
    linkProps: tn({
      href: u,
      "aria-current": R(() => s.value ? "page" : void 0)
    })
  };
}
const Ia = U({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let Ga = !1;
function Lc(e, t) {
  let n = !1, a, i;
  Ne && (e != null && e.beforeEach) && ($e(() => {
    window.addEventListener("popstate", l), a = e.beforeEach((r, o, s) => {
      Ga ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), Ga = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      Ga = !1;
    });
  }), Ze(() => {
    window.removeEventListener("popstate", l), a == null || a(), i == null || i();
  }));
  function l(r) {
    var o;
    (o = r.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Nc(e, t) {
  re(() => {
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
const fi = Symbol("rippleStop"), Rc = 80;
function Kl(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function vi(e) {
  return e.constructor.name === "TouchEvent";
}
function Bo(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Dc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!Bo(e)) {
    const f = t.getBoundingClientRect(), v = vi(e) ? e.touches[e.touches.length - 1] : e;
    a = v.clientX - f.left, i = v.clientY - f.top;
  }
  let l = 0, r = 0.3;
  (d = t._ripple) != null && d.circle ? (r = 0.15, l = t.clientWidth / 2, l = n.center ? l : l + Math.sqrt((a - l) ** 2 + (i - l) ** 2) / 4) : l = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
  const o = `${(t.clientWidth - l * 2) / 2}px`, s = `${(t.clientHeight - l * 2) / 2}px`, u = n.center ? o : `${a - l}px`, c = n.center ? s : `${i - l}px`;
  return {
    radius: l,
    scale: r,
    x: u,
    y: c,
    centerX: o,
    centerY: s
  };
}, ha = {
  /* eslint-disable max-statements */
  show(e, t) {
    var v;
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (!((v = t == null ? void 0 : t._ripple) != null && v.enabled))
      return;
    const a = document.createElement("span"), i = document.createElement("span");
    a.appendChild(i), a.className = "v-ripple__container", n.class && (a.className += ` ${n.class}`);
    const {
      radius: l,
      scale: r,
      x: o,
      y: s,
      centerX: u,
      centerY: c
    } = Dc(e, t, n), d = `${l * 2}px`;
    i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(a);
    const f = window.getComputedStyle(t);
    f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), Kl(i, `translate(${o}, ${s}) scale3d(${r},${r},${r})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), Kl(i, `translate(${u}, ${c}) scale3d(1,1,1)`);
      });
    });
  },
  hide(e) {
    var l;
    if (!((l = e == null ? void 0 : e._ripple) != null && l.enabled)) return;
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
function Vo(e) {
  return typeof e > "u" || !!e;
}
function An(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[fi])) {
    if (e[fi] = !0, vi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Bo(e), n._ripple.class && (t.class = n._ripple.class), vi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        ha.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Rc);
    } else
      ha.show(e, n, t);
  }
}
function Zl(e) {
  e[fi] = !0;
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
    }), ha.hide(t);
  }
}
function Oo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let Tn = !1;
function Lo(e) {
  !Tn && (e.keyCode === kl.enter || e.keyCode === kl.space) && (Tn = !0, An(e));
}
function No(e) {
  Tn = !1, Qe(e);
}
function Ro(e) {
  Tn && (Tn = !1, Qe(e));
}
function Do(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, l = Vo(a);
  if (l || ha.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = l, e._ripple.centered = i.center, e._ripple.circle = i.circle, oi(a) && a.class && (e._ripple.class = a.class), l && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Zl, {
        passive: !0
      }), e.addEventListener("mousedown", Zl);
      return;
    }
    e.addEventListener("touchstart", An, {
      passive: !0
    }), e.addEventListener("touchend", Qe, {
      passive: !0
    }), e.addEventListener("touchmove", Oo, {
      passive: !0
    }), e.addEventListener("touchcancel", Qe), e.addEventListener("mousedown", An), e.addEventListener("mouseup", Qe), e.addEventListener("mouseleave", Qe), e.addEventListener("keydown", Lo), e.addEventListener("keyup", No), e.addEventListener("blur", Ro), e.addEventListener("dragstart", Qe, {
      passive: !0
    });
  } else !l && n && Mo(e);
}
function Mo(e) {
  e.removeEventListener("mousedown", An), e.removeEventListener("touchstart", An), e.removeEventListener("touchend", Qe), e.removeEventListener("touchmove", Oo), e.removeEventListener("touchcancel", Qe), e.removeEventListener("mouseup", Qe), e.removeEventListener("mouseleave", Qe), e.removeEventListener("keydown", Lo), e.removeEventListener("keyup", No), e.removeEventListener("dragstart", Qe), e.removeEventListener("blur", Ro);
}
function Mc(e, t) {
  Do(e, t, !1);
}
function Fc(e) {
  delete e._ripple, Mo(e);
}
function $c(e, t) {
  if (t.value === t.oldValue)
    return;
  const n = Vo(t.oldValue);
  Do(e, t, n);
}
const it = {
  mounted: Mc,
  unmounted: Fc,
  updated: $c
}, Hc = U({
  active: {
    type: Boolean,
    default: void 0
  },
  activeColor: String,
  baseColor: String,
  symbol: {
    type: null,
    default: Po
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
  ..._o(),
  ...tl(),
  ...Pa(),
  ...al(),
  ...ot(),
  ...Ia(),
  ...Un(),
  ...He({
    tag: "button"
  }),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VBtn"), mt = ee()({
  name: "VBtn",
  props: Hc(),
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
      borderClasses: l
    } = qt(e), {
      densityClasses: r
    } = Ft(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Mt(e), {
      loaderClasses: u
    } = nl(e), {
      locationStyles: c
    } = Aa(e), {
      positionClasses: d
    } = il(e), {
      roundedClasses: f
    } = st(e), {
      sizeClasses: v,
      sizeStyles: m
    } = Gn(e), g = xo(e, e.symbol, !1), b = Ta(e, n), h = _(() => {
      var F;
      return e.active !== void 0 ? e.active : b.isLink.value ? (F = b.isActive) == null ? void 0 : F.value : g == null ? void 0 : g.isSelected.value;
    }), y = R(() => h.value ? e.activeColor ?? e.color : e.color), p = _(() => {
      var w, P;
      return {
        color: (g == null ? void 0 : g.isSelected.value) && (!b.isLink.value || ((w = b.isActive) == null ? void 0 : w.value)) || !g || ((P = b.isActive) == null ? void 0 : P.value) ? y.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: S,
      colorStyles: x,
      variantClasses: k
    } = Hn(p), A = _(() => (g == null ? void 0 : g.disabled.value) || e.disabled), T = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = _(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function j(F) {
      var w;
      A.value || b.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((w = b.navigate) == null || w.call(b, F), g == null || g.toggle());
    }
    return Nc(b, g == null ? void 0 : g.select), ae(() => {
      const F = b.isLink.value ? "a" : e.tag, w = !!(e.prependIcon || a.prepend), P = !!(e.appendIcon || a.append), I = !!(e.icon && e.icon !== !0);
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
        }, i.value, l.value, S.value, r.value, s.value, u.value, d.value, f.value, v.value, k.value, e.class],
        style: [x.value, o.value, c.value, m.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: A.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: j,
        value: N.value
      }, b.linkProps), {
        default: () => {
          var V;
          return [$n(!0, "v-btn"), !e.icon && w && C("span", {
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
          }, [((V = a.loader) == null ? void 0 : V.call(a)) ?? E(To, {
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
}), Uc = U({
  start: Boolean,
  end: Boolean,
  icon: ke,
  image: String,
  text: String,
  ...Wt(),
  ...de(),
  ...Et(),
  ...ot(),
  ...Un(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "flat"
  })
}, "VAvatar"), an = ee()({
  name: "VAvatar",
  props: Uc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      borderClasses: i
    } = qt(e), {
      colorClasses: l,
      colorStyles: r,
      variantClasses: o
    } = Hn(e), {
      densityClasses: s
    } = Ft(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c,
      sizeStyles: d
    } = Gn(e);
    return ae(() => E(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, l.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([r.value, d.value, e.style])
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
      }) : e.image ? E(ko, {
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
}), Gc = U({
  text: String,
  onClick: Ye(),
  ...de(),
  ...Me()
}, "VLabel"), ll = ee()({
  name: "VLabel",
  props: Gc(),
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
}), Fo = Symbol.for("vuetify:selection-control-group"), $o = U({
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
}, "SelectionControlGroup"), jc = U({
  ...$o({
    defaultsTarget: "VSelectionControl"
  })
}, "VSelectionControlGroup");
ee()({
  name: "VSelectionControlGroup",
  props: jc(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), i = Rt(), l = R(() => e.id || `v-selection-control-group-${i}`), r = R(() => e.name || l.value), o = /* @__PURE__ */ new Set();
    return tt(Fo, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Ze(() => {
          o.delete(s);
        });
      }
    }), rn({
      [e.defaultsTarget]: {
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        density: R(() => e.density),
        error: R(() => e.error),
        inline: R(() => e.inline),
        modelValue: a,
        multiple: R(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)),
        name: r,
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
const Ho = U({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...de(),
  ...$o()
}, "VSelectionControl");
function zc(e) {
  const t = Be(Fo, void 0), {
    densityClasses: n
  } = Ft(e), a = Ae(e, "modelValue"), i = _(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), l = _(() => e.falseValue !== void 0 ? e.falseValue : !1), r = _(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = _({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return r.value ? Je(v).some((m) => e.valueComparator(m, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const m = v ? i.value : l.value;
      let g = m;
      r.value && (g = v ? [...Je(a.value), m] : Je(a.value).filter((b) => !e.valueComparator(b, i.value))), t ? t.modelValue.value = g : a.value = g;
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
    falseValue: l,
    model: o,
    textColorClasses: s,
    textColorStyles: u,
    backgroundColorClasses: c,
    backgroundColorStyles: d,
    icon: f
  };
}
const Ql = ee()({
  name: "VSelectionControl",
  directives: {
    vRipple: it
  },
  inheritAttrs: !1,
  props: Ho(),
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
      densityClasses: l,
      icon: r,
      model: o,
      textColorClasses: s,
      textColorStyles: u,
      backgroundColorClasses: c,
      backgroundColorStyles: d,
      trueValue: f
    } = zc(e), v = Rt(), m = le(!1), g = le(!1), b = q(), h = R(() => e.id || `input-${v}`), y = R(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      b.value && (b.value.checked = o.value);
    });
    function p(A) {
      y.value && (m.value = !0, sa(A.target, ":focus-visible") !== !1 && (g.value = !0));
    }
    function S() {
      m.value = !1, g.value = !1;
    }
    function x(A) {
      A.stopPropagation();
    }
    function k(A) {
      if (!y.value) {
        b.value && (b.value.checked = o.value);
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
      }) : e.label, [T, N] = Zr(n), j = C("input", J({
        ref: b,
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
        }, l.value, e.class]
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
        icon: r.value,
        props: {
          onFocus: p,
          onBlur: S,
          id: h.value
        }
      })) ?? C(we, null, [r.value && E(Ce, {
        key: "icon",
        icon: r.value
      }, null), j])]), [[it, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), A && E(ll, {
        for: h.value,
        onClick: x
      }, {
        default: () => [A]
      })]);
    }), {
      isFocused: m,
      input: b
    };
  }
}), Wc = U({
  indeterminate: Boolean,
  indeterminateIcon: {
    type: ke,
    default: "$checkboxIndeterminate"
  },
  ...Ho({
    falseIcon: "$checkboxOff",
    trueIcon: "$checkboxOn"
  })
}, "VCheckboxBtn"), qc = ee()({
  name: "VCheckboxBtn",
  props: Wc(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:indeterminate": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "indeterminate"), i = Ae(e, "modelValue");
    function l(s) {
      a.value && (a.value = !1);
    }
    const r = R(() => a.value ? e.indeterminateIcon : e.falseIcon), o = R(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ae(() => {
      const s = zt(Ql.filterProps(e), ["modelValue"]);
      return E(Ql, J(s, {
        modelValue: i.value,
        "onUpdate:modelValue": [(u) => i.value = u, l],
        class: ["v-checkbox-btn", e.class],
        style: e.style,
        type: "checkbox",
        falseIcon: r.value,
        trueIcon: o.value,
        "aria-checked": a.value ? "mixed" : void 0
      }), n);
    }), {};
  }
});
function Uo(e) {
  const {
    t
  } = Mn();
  function n(a) {
    let {
      name: i,
      color: l,
      ...r
    } = a;
    const o = {
      prepend: "prependAction",
      prependInner: "prependAction",
      append: "appendAction",
      appendInner: "appendAction",
      clear: "clear"
    }[i], s = e[`onClick:${i}`];
    function u(d) {
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), eo(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return E(Ce, J({
      icon: e[`${i}Icon`],
      "aria-label": c,
      onClick: s,
      onKeydown: u,
      color: l
    }, r), null);
  }
  return {
    InputIcon: n
  };
}
const Xc = U({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...de(),
  ...Fn({
    transition: {
      component: bo,
      leaveAbsolute: !0,
      group: !0
    }
  })
}, "VMessages"), Yc = ee()({
  name: "VMessages",
  props: Xc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = _(() => Je(e.messages)), {
      textColorClasses: i,
      textColorStyles: l
    } = pt(() => e.color);
    return ae(() => E(Vt, {
      transition: e.transition,
      tag: "div",
      class: G(["v-messages", i.value, e.class]),
      style: te([l.value, e.style])
    }, {
      default: () => [e.active && a.value.map((r, o) => C("div", {
        class: "v-messages__message",
        key: `${o}-${a.value}`
      }, [n.message ? n.message({
        message: r
      }) : r]))]
    })), {};
  }
}), rl = U({
  focused: Boolean,
  "onUpdate:focused": Ye()
}, "focus");
function ol(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ae(e, "focused"), a = R(() => ({
    [`${t}--focused`]: n.value
  }));
  function i() {
    n.value = !0;
  }
  function l() {
    n.value = !1;
  }
  return {
    focusClasses: a,
    isFocused: n,
    focus: i,
    blur: l
  };
}
const Kc = Symbol.for("vuetify:form");
function Go(e) {
  const t = Be(Kc, null);
  return {
    ...t,
    isReadonly: _(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: _(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Zc = Symbol.for("vuetify:rules");
function Qc(e) {
  const t = Be(Zc, null);
  return t ? t(e) : R(e);
}
const Jc = U({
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
  ...rl()
}, "validation");
function ed(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rt();
  const a = Ae(e, "modelValue"), i = _(() => e.validationValue === void 0 ? a.value : e.validationValue), l = Go(e), r = Qc(() => e.rules), o = q([]), s = le(!0), u = _(() => !!(Je(a.value === "" ? null : a.value).length || Je(i.value === "" ? null : i.value).length)), c = _(() => {
    var S;
    return (S = e.errorMessages) != null && S.length ? Je(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
  }), d = _(() => {
    var k;
    let S = (e.validateOn ?? ((k = l.validateOn) == null ? void 0 : k.value)) || "input";
    S === "lazy" && (S = "input lazy"), S === "eager" && (S = "input eager");
    const x = new Set((S == null ? void 0 : S.split(" ")) ?? []);
    return {
      input: x.has("input"),
      blur: x.has("blur") || x.has("input") || x.has("invalid-input"),
      invalidInput: x.has("invalid-input"),
      lazy: x.has("lazy"),
      eager: x.has("eager")
    };
  }), f = _(() => {
    var S;
    return e.error || (S = e.errorMessages) != null && S.length ? !1 : e.rules.length ? s.value ? o.value.length || d.value.lazy ? null : !0 : !o.value.length : !0;
  }), v = le(!1), m = _(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: l.isDisabled.value,
    [`${t}--readonly`]: l.isReadonly.value
  })), g = De("validation"), b = _(() => e.name ?? pe(n));
  pn(() => {
    var S;
    (S = l.register) == null || S.call(l, {
      id: b.value,
      vm: g,
      validate: p,
      reset: h,
      resetValidation: y
    });
  }), nt(() => {
    var S;
    (S = l.unregister) == null || S.call(l, b.value);
  }), St(async () => {
    var S;
    d.value.lazy || await p(!d.value.eager), (S = l.update) == null || S.call(l, b.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    re(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const S = re(() => e.focused, (x) => {
          x || p(), S();
        });
      }
    });
  }), nn(() => d.value.blur, () => {
    re(() => e.focused, (S) => {
      S || p();
    });
  }), re([f, c], () => {
    var S;
    (S = l.update) == null || S.call(l, b.value, f.value, c.value);
  });
  async function h() {
    a.value = null, await $e(), await y();
  }
  async function y() {
    s.value = !0, d.value.lazy ? o.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const x = [];
    v.value = !0;
    for (const k of r.value) {
      if (x.length >= Number(e.maxErrors ?? 1))
        break;
      const T = await (typeof k == "function" ? k : () => k)(i.value);
      if (T !== !0) {
        if (T !== !1 && typeof T != "string") {
          console.warn(`${T} is not a valid value. Rule functions must return boolean true or a string.`);
          continue;
        }
        x.push(T || "");
      }
    }
    return o.value = x, v.value = !1, s.value = S, o.value;
  }
  return {
    errorMessages: c,
    isDirty: u,
    isDisabled: l.isDisabled,
    isReadonly: l.isReadonly,
    isPristine: s,
    isValid: f,
    isValidating: v,
    reset: h,
    resetValidation: y,
    validate: p,
    validationClasses: m
  };
}
const sl = U({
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
  ..._a(_t(), ["maxWidth", "minWidth", "width"]),
  ...Me(),
  ...Jc()
}, "VInput"), In = ee()({
  name: "VInput",
  props: {
    ...sl()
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
      densityClasses: l
    } = Ft(e), {
      dimensionStyles: r
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = rt(), {
      InputIcon: u
    } = Uo(e), c = Rt(), d = _(() => e.id || `input-${c}`), f = _(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: h,
      isValid: y,
      isValidating: p,
      reset: S,
      resetValidation: x,
      validate: k,
      validationClasses: A
    } = ed(e, "v-input", d), T = _(() => ({
      id: d,
      messagesId: f,
      isDirty: m,
      isDisabled: g,
      isReadonly: b,
      isPristine: h,
      isValid: y,
      isValidating: p,
      reset: S,
      resetValidation: x,
      validate: k
    })), N = R(() => e.error || e.disabled ? void 0 : e.focused ? e.color : e.baseColor), j = R(() => {
      if (e.iconColor)
        return e.iconColor === !0 ? N.value : e.iconColor;
    }), F = _(() => {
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
        }, l.value, o.value, s.value, A.value, e.class]),
        style: te([r.value, e.style])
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
      }, [E(Yc, {
        active: I,
        messages: F.value
      }, {
        message: a.message
      }), (ve = a.details) == null ? void 0 : ve.call(a, T.value)])]);
    }), {
      reset: S,
      resetValidation: x,
      validate: k,
      isValid: y,
      errorMessages: v
    };
  }
}), td = Symbol.for("vuetify:display"), nd = U({
  mobile: {
    type: Boolean,
    default: !1
  },
  mobileBreakpoint: [Number, String]
}, "display");
function ul() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Be(td);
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
const ad = Symbol.for("vuetify:goto");
function id() {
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
  return cl(e) ?? (document.scrollingElement || document.body);
}
function cl(e) {
  return typeof e == "string" ? document.querySelector(e) : Xr(e);
}
function ja(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = cl(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function Jl(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", l = It((a == null ? void 0 : a.options) ?? id(), t), r = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : cl(e)) ?? 0, s = l.container === "parent" && o instanceof HTMLElement ? o.parentElement : ld(l.container), u = typeof l.easing == "function" ? l.easing : l.patterns[l.easing];
  if (!u) throw new TypeError(`Easing function "${l.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = ja(o, n, r);
  else if (c = ja(o, n, r) - ja(s, n, r), l.layout) {
    const m = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    m && (c -= parseInt(m, 10));
  }
  c += l.offset, c = od(s, c, !!r, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function m(g) {
    const h = (g - f) / l.duration, y = Math.floor(d + (c - d) * u(Ue(h, 0, 1)));
    if (s[i] = y, h >= 1 && Math.abs(y - s[i]) < 10)
      return v(c);
    if (h > 2)
      return Gt("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(m);
  }));
}
function rd() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Be(ad), {
    isRtl: n
  } = rt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: R(() => t.rtl.value || n.value)
  };
  async function i(l, r) {
    return Jl(l, It(e, r), !1, a);
  }
  return i.horizontal = async (l, r) => Jl(l, It(e, r), !0, a), i;
}
function od(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: l
  } = e, [r, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - r), u = 0) : (s = 0, u = i - r) : (s = 0, u = l + -o), Ue(t, s, u);
}
function sd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const l = Bn(i, n), r = jo(i, a, n), o = Bn(i, t), s = zo(i, t), u = o * 0.4;
  return r > s ? s - u : r + l < s + o ? s - l + o + u : r;
}
function ud(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = Bn(a, n), l = zo(a, t), r = Bn(a, t);
  return l - i / 2 + r / 2;
}
function er(e, t) {
  const n = e ? "scrollWidth" : "scrollHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function cd(e, t) {
  const n = e ? "clientWidth" : "clientHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function jo(e, t, n) {
  if (!n)
    return 0;
  const {
    scrollLeft: a,
    offsetWidth: i,
    scrollWidth: l
  } = n;
  return e ? t ? l - i + a : a : n.scrollTop;
}
function Bn(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function zo(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const dd = Symbol.for("vuetify:v-slide-group"), Wo = U({
  centerActive: Boolean,
  direction: {
    type: String,
    default: "horizontal"
  },
  symbol: {
    type: null,
    default: dd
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
  ...nd({
    mobile: null
  }),
  ...He(),
  ...Ji({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), tr = ee()({
  name: "VSlideGroup",
  props: Wo(),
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
      mobile: l
    } = ul(e), r = el(e, e.symbol), o = le(!1), s = le(0), u = le(0), c = le(0), d = _(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = mn(), {
      resizeRef: m,
      contentRect: g
    } = mn(), b = rd(), h = _(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), y = _(() => r.selected.value.length ? r.items.value.findIndex((O) => O.id === r.selected.value[0]) : -1), p = _(() => r.selected.value.length ? r.items.value.findIndex((O) => O.id === r.selected.value[r.selected.value.length - 1]) : -1);
    if (Ne) {
      let O = -1;
      re(() => [r.selected.value, v.value, g.value, d.value], () => {
        cancelAnimationFrame(O), O = requestAnimationFrame(() => {
          if (v.value && g.value) {
            const L = d.value ? "width" : "height";
            u.value = v.value[L], c.value = g.value[L], o.value = u.value + 1 < c.value;
          }
          if (y.value >= 0 && m.el) {
            const L = m.el.children[p.value];
            x(L, e.centerActive);
          }
        });
      });
    }
    const S = le(!1);
    function x(O, L) {
      let $ = 0;
      L ? $ = ud({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : $ = sd({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), k($);
    }
    function k(O) {
      if (!Ne || !f.el) return;
      const L = Bn(d.value, f.el), $ = jo(d.value, a.value, f.el);
      if (!(er(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(O - $) < 16)) {
        if (d.value && a.value && f.el) {
          const {
            scrollWidth: X,
            offsetWidth: W
          } = f.el;
          O = X - W - O;
        }
        d.value ? b.horizontal(O, h.value) : b(O, h.value);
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
              x($);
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
        L = oa(m.el)[0];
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
    const Z = _(() => ({
      next: r.next,
      prev: r.prev,
      select: r.select,
      isSelected: r.isSelected
    })), oe = _(() => {
      switch (e.showArrows) {
        // Always show arrows on desktop & mobile
        case "always":
          return !0;
        // Always show arrows on desktop
        case "desktop":
          return !l.value;
        // Show arrows on mobile when overflowing.
        // This matches the default 2.2 behavior
        case !0:
          return o.value || Math.abs(s.value) > 0;
        // Always show on mobile
        case "mobile":
          return l.value || o.value || Math.abs(s.value) > 0;
        // https://material.io/components/tabs#scrollable-tabs
        // Always show arrows when
        // overflowed on desktop
        default:
          return !l.value && (o.value || Math.abs(s.value) > 0);
      }
    }), ve = _(() => Math.abs(s.value) > 1), B = _(() => {
      if (!f.value) return !1;
      const O = er(d.value, f.el), L = cd(d.value, f.el);
      return O - L - Math.abs(s.value) > 1;
    });
    return ae(() => E(e.tag, {
      class: G(["v-slide-group", {
        "v-slide-group--vertical": !d.value,
        "v-slide-group--has-affixes": oe.value,
        "v-slide-group--is-overflowing": o.value
      }, i.value, e.class]),
      style: te(e.style),
      tabindex: S.value || r.selected.value.length ? -1 : 0,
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
        }, [((O = n.prev) == null ? void 0 : O.call(n, Z.value)) ?? E(zl, null, {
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
        }, [(($ = n.next) == null ? void 0 : $.call(n, Z.value)) ?? E(zl, null, {
          default: () => [E(Ce, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: r.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: V,
      hasPrev: ve,
      hasNext: B
    };
  }
}), qo = Symbol.for("vuetify:v-chip-group"), fd = U({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...Wo(),
  ...de(),
  ...Ji({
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
  props: fd(),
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
      select: l,
      next: r,
      prev: o,
      selected: s
    } = el(e, qo);
    return rn({
      VChip: {
        baseColor: R(() => e.baseColor),
        color: R(() => e.color),
        disabled: R(() => e.disabled),
        filter: R(() => e.filter),
        variant: R(() => e.variant)
      }
    }), ae(() => {
      const u = tr.filterProps(e);
      return E(tr, J(u, {
        class: ["v-chip-group", {
          "v-chip-group--column": e.column
        }, a.value, e.class],
        style: e.style
      }), {
        default: () => {
          var c;
          return [(c = n.default) == null ? void 0 : c.call(n, {
            isSelected: i,
            select: l,
            next: r,
            prev: o,
            selected: s.value
          })];
        }
      });
    }), {};
  }
});
const vd = U({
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
  ..._o(),
  ...ot(),
  ...Ia(),
  ...Un(),
  ...He({
    tag: "span"
  }),
  ...Me(),
  ...Xt({
    variant: "tonal"
  })
}, "VChip"), hd = ee()({
  name: "VChip",
  directives: {
    vRipple: it
  },
  props: vd(),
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
      t: l
    } = Mn(), {
      borderClasses: r
    } = qt(e), {
      densityClasses: o
    } = Ft(e), {
      elevationClasses: s
    } = Mt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c
    } = Gn(e), {
      themeClasses: d
    } = We(e), f = Ae(e, "modelValue"), v = xo(e, qo, !1), m = Ta(e, n), g = R(() => e.link !== !1 && m.isLink.value), b = _(() => !e.disabled && e.link !== !1 && (!!v || e.link || m.isClickable.value)), h = R(() => ({
      "aria-label": l(e.closeLabel),
      disabled: e.disabled,
      onClick(A) {
        A.preventDefault(), A.stopPropagation(), f.value = !1, a("click:close", A);
      }
    })), {
      colorClasses: y,
      colorStyles: p,
      variantClasses: S
    } = Hn(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function x(A) {
      var T;
      a("click", A), b.value && ((T = m.navigate) == null || T.call(m, A), v == null || v.toggle());
    }
    function k(A) {
      (A.key === "Enter" || A.key === " ") && (A.preventDefault(), x(A));
    }
    return () => {
      var I;
      const A = m.isLink.value ? "a" : e.tag, T = !!(e.appendIcon || e.appendAvatar), N = !!(T || i.append), j = !!(i.close || e.closable), F = !!(i.filter || e.filter) && v, w = !!(e.prependIcon || e.prependAvatar), P = !!(w || i.prepend);
      return f.value && je(E(A, J({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": b.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((I = m.isActive) == null ? void 0 : I.value)
        }, d.value, r.value, y.value, o.value, s.value, u.value, c.value, S.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: b.value ? 0 : void 0,
        onClick: x,
        onKeydown: b.value && !g.value && k
      }, m.linkProps), {
        default: () => {
          var V;
          return [$n(b.value, "v-chip"), F && E(po, {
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
      }), [[it, b.value && e.ripple, null]]);
    };
  }
}), hi = Symbol.for("vuetify:list");
function Xo() {
  const e = Be(hi, {
    hasPrepend: le(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: le(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return tt(hi, t), e;
}
function Yo() {
  return Be(hi, null);
}
const dl = (e) => {
  const t = {
    activate: (n) => {
      let {
        id: a,
        value: i,
        activated: l
      } = n;
      return a = Le(a), e && !i && l.size === 1 && l.has(a) || (i ? l.add(a) : l.delete(a)), l;
    },
    in: (n, a, i) => {
      let l = /* @__PURE__ */ new Set();
      if (n != null)
        for (const r of Je(n))
          l = t.activate({
            id: r,
            value: !0,
            activated: new Set(l),
            children: a,
            parents: i
          });
      return l;
    },
    out: (n) => Array.from(n)
  };
  return t;
}, Ko = (e) => {
  const t = dl(e);
  return {
    activate: (a) => {
      let {
        activated: i,
        id: l,
        ...r
      } = a;
      l = Le(l);
      const o = i.has(l) ? /* @__PURE__ */ new Set([l]) : /* @__PURE__ */ new Set();
      return t.activate({
        ...r,
        id: l,
        activated: o
      });
    },
    in: (a, i, l) => {
      let r = /* @__PURE__ */ new Set();
      if (a != null) {
        const o = Je(a);
        o.length && (r = t.in(o.slice(0, 1), i, l));
      }
      return r;
    },
    out: (a, i, l) => t.out(a, i, l)
  };
}, md = (e) => {
  const t = dl(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: l,
        children: r,
        ...o
      } = a;
      return i = Le(i), r.has(i) ? l : t.activate({
        id: i,
        activated: l,
        children: r,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, gd = (e) => {
  const t = Ko(e);
  return {
    activate: (a) => {
      let {
        id: i,
        activated: l,
        children: r,
        ...o
      } = a;
      return i = Le(i), r.has(i) ? l : t.activate({
        id: i,
        activated: l,
        children: r,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, yd = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (n) {
      const l = /* @__PURE__ */ new Set();
      l.add(t);
      let r = i.get(t);
      for (; r != null; )
        l.add(r), r = i.get(r);
      return l;
    } else
      return a.delete(t), a;
  },
  select: () => null
}, Zo = {
  open: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (n) {
      let l = i.get(t);
      for (a.add(t); l != null && l !== t; )
        a.add(l), l = i.get(l);
      return a;
    } else
      a.delete(t);
    return a;
  },
  select: () => null
}, bd = {
  open: Zo.open,
  select: (e) => {
    let {
      id: t,
      value: n,
      opened: a,
      parents: i
    } = e;
    if (!n) return a;
    const l = [];
    let r = i.get(t);
    for (; r != null; )
      l.push(r), r = i.get(r);
    return new Set(l);
  }
}, fl = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: l
      } = n;
      if (a = Le(a), e && !i) {
        const r = Array.from(l.entries()).reduce((o, s) => {
          let [u, c] = s;
          return c === "on" && o.push(u), o;
        }, []);
        if (r.length === 1 && r[0] === a) return l;
      }
      return l.set(a, i ? "on" : "off"), l;
    },
    in: (n, a, i) => {
      const l = /* @__PURE__ */ new Map();
      for (const r of n || [])
        t.select({
          id: r,
          value: !0,
          selected: l,
          children: a,
          parents: i
        });
      return l;
    },
    out: (n) => {
      const a = [];
      for (const [i, l] of n.entries())
        l === "on" && a.push(i);
      return a;
    }
  };
  return t;
}, Qo = (e) => {
  const t = fl(e);
  return {
    select: (a) => {
      let {
        selected: i,
        id: l,
        ...r
      } = a;
      l = Le(l);
      const o = i.has(l) ? /* @__PURE__ */ new Map([[l, i.get(l)]]) : /* @__PURE__ */ new Map();
      return t.select({
        ...r,
        id: l,
        selected: o
      });
    },
    in: (a, i, l) => a != null && a.length ? t.in(a.slice(0, 1), i, l) : /* @__PURE__ */ new Map(),
    out: (a, i, l) => t.out(a, i, l)
  };
}, pd = (e) => {
  const t = fl(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: l,
        children: r,
        ...o
      } = a;
      return i = Le(i), r.has(i) ? l : t.select({
        id: i,
        selected: l,
        children: r,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, wd = (e) => {
  const t = Qo(e);
  return {
    select: (a) => {
      let {
        id: i,
        selected: l,
        children: r,
        ...o
      } = a;
      return i = Le(i), r.has(i) ? l : t.select({
        id: i,
        selected: l,
        children: r,
        ...o
      });
    },
    in: t.in,
    out: t.out
  };
}, Jo = (e) => {
  const t = {
    select: (n) => {
      let {
        id: a,
        value: i,
        selected: l,
        children: r,
        parents: o
      } = n;
      a = Le(a);
      const s = new Map(l), u = [a];
      for (; u.length; ) {
        const d = u.shift();
        l.set(Le(d), i ? "on" : "off"), r.has(d) && u.push(...r.get(d));
      }
      let c = Le(o.get(a));
      for (; c; ) {
        const d = r.get(c), f = d.every((m) => l.get(Le(m)) === "on"), v = d.every((m) => !l.has(Le(m)) || l.get(Le(m)) === "off");
        l.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Le(o.get(c));
      }
      return e && !i && Array.from(l.entries()).reduce((f, v) => {
        let [m, g] = v;
        return g === "on" && f.push(m), f;
      }, []).length === 0 ? s : l;
    },
    in: (n, a, i) => {
      let l = /* @__PURE__ */ new Map();
      for (const r of n || [])
        l = t.select({
          id: r,
          value: !0,
          selected: l,
          children: a,
          parents: i
        });
      return l;
    },
    out: (n, a) => {
      const i = [];
      for (const [l, r] of n.entries())
        r === "on" && !a.has(l) && i.push(l);
      return i;
    }
  };
  return t;
}, Sd = (e) => {
  const t = Jo(e);
  return {
    select: t.select,
    in: t.in,
    out: (a, i, l) => {
      const r = [];
      for (const [o, s] of a.entries())
        if (s === "on") {
          if (l.has(o)) {
            const u = l.get(o);
            if (a.get(u) === "on") continue;
          }
          r.push(o);
        }
      return r;
    }
  };
}, Vn = Symbol.for("vuetify:nested"), es = {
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
}, kd = U({
  activatable: Boolean,
  selectable: Boolean,
  activeStrategy: [String, Function, Object],
  selectStrategy: [String, Function, Object],
  openStrategy: [String, Object],
  opened: null,
  activated: null,
  selected: null,
  mandatory: Boolean
}, "nested"), Cd = (e) => {
  let t = !1;
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Ae(e, "opened", e.opened, (m) => new Set(m), (m) => [...m.values()]), l = _(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return md(e.mandatory);
      case "single-leaf":
        return gd(e.mandatory);
      case "independent":
        return dl(e.mandatory);
      case "single-independent":
      default:
        return Ko(e.mandatory);
    }
  }), r = _(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return wd(e.mandatory);
      case "leaf":
        return pd(e.mandatory);
      case "independent":
        return fl(e.mandatory);
      case "single-independent":
        return Qo(e.mandatory);
      case "trunk":
        return Sd(e.mandatory);
      case "classic":
      default:
        return Jo(e.mandatory);
    }
  }), o = _(() => {
    if (typeof e.openStrategy == "object") return e.openStrategy;
    switch (e.openStrategy) {
      case "list":
        return bd;
      case "single":
        return yd;
      case "multiple":
      default:
        return Zo;
    }
  }), s = Ae(e, "activated", e.activated, (m) => l.value.in(m, n.value, a.value), (m) => l.value.out(m, n.value, a.value)), u = Ae(e, "selected", e.selected, (m) => r.value.in(m, n.value, a.value), (m) => r.value.out(m, n.value, a.value));
  nt(() => {
    t = !0;
  });
  function c(m) {
    const g = [];
    let b = m;
    for (; b != null; )
      g.unshift(b), b = a.value.get(b);
    return g;
  }
  const d = De("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: le(),
    root: {
      opened: i,
      activatable: R(() => e.activatable),
      selectable: R(() => e.selectable),
      activated: s,
      selected: u,
      selectedValues: _(() => {
        const m = [];
        for (const [g, b] of u.value.entries())
          b === "on" && m.push(g);
        return m;
      }),
      register: (m, g, b) => {
        if (f.has(m)) {
          const h = c(m).map(String).join(" -> "), y = c(g).concat(m).map(String).join(" -> ");
          ro(`Multiple nodes with the same ID
	${h}
	${y}`);
          return;
        } else
          f.add(m);
        g && m !== g && a.value.set(m, g), b && n.value.set(m, []), g != null && n.value.set(g, [...n.value.get(g) || [], m]);
      },
      unregister: (m) => {
        if (t) return;
        f.delete(m), n.value.delete(m);
        const g = a.value.get(m);
        if (g) {
          const b = n.value.get(g) ?? [];
          n.value.set(g, b.filter((h) => h !== m));
        }
        a.value.delete(m);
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
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: b
        });
        h && (i.value = h);
      },
      openOnSelect: (m, g, b) => {
        const h = o.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          opened: new Set(i.value),
          children: n.value,
          parents: a.value,
          event: b
        });
        h && (i.value = h);
      },
      select: (m, g, b) => {
        d.emit("click:select", {
          id: m,
          value: g,
          path: c(m),
          event: b
        });
        const h = r.value.select({
          id: m,
          value: g,
          selected: new Map(u.value),
          children: n.value,
          parents: a.value,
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
        const h = l.value.activate({
          id: m,
          value: g,
          activated: new Set(s.value),
          children: n.value,
          parents: a.value,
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
      parents: a,
      getPath: c
    }
  };
  return tt(Vn, v), v.root;
}, ts = (e, t) => {
  const n = Be(Vn, es), a = Symbol("nested item"), i = _(() => Nt(e) ?? a), l = {
    ...n,
    id: i,
    open: (r, o) => n.root.open(i.value, r, o),
    openOnSelect: (r, o) => n.root.openOnSelect(i.value, r, o),
    isOpen: _(() => n.root.opened.value.has(i.value)),
    parent: _(() => n.root.parents.value.get(i.value)),
    activate: (r, o) => n.root.activate(i.value, r, o),
    isActivated: _(() => n.root.activated.value.has(Le(i.value))),
    select: (r, o) => n.root.select(i.value, r, o),
    isSelected: _(() => n.root.selected.value.get(Le(i.value)) === "on"),
    isIndeterminate: _(() => n.root.selected.value.get(Le(i.value)) === "indeterminate"),
    isLeaf: _(() => !n.root.children.value.get(i.value)),
    isGroupActivator: n.isGroupActivator
  };
  return pn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), nt(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && tt(Vn, l), l;
}, _d = () => {
  const e = Be(Vn, es);
  tt(Vn, {
    ...e,
    isGroupActivator: !0
  });
}, xd = Ct({
  name: "VListGroupActivator",
  setup(e, t) {
    let {
      slots: n
    } = t;
    return _d(), () => {
      var a;
      return (a = n.default) == null ? void 0 : a.call(n);
    };
  }
}), Ed = U({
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
}, "VListGroup"), nr = ee()({
  name: "VListGroup",
  props: Ed(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: a,
      open: i,
      id: l
    } = ts(() => e.value, !0), r = _(() => `v-list-group--id-${String(l.value)}`), o = Yo(), {
      isBooted: s
    } = hc();
    function u(v) {
      var m;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((m = v.target) == null ? void 0 : m.tagName) && i(!a.value, v);
    }
    const c = _(() => ({
      onClick: u,
      class: "v-list-group__header",
      id: r.value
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
      default: () => [n.activator && E(Fe, {
        defaults: f.value
      }, {
        default: () => [E(xd, null, {
          default: () => [n.activator({
            props: c.value,
            isOpen: a.value
          })]
        })]
      }), E(Vt, {
        transition: {
          component: uc
        },
        disabled: !s.value
      }, {
        default: () => {
          var v;
          return [je(C("div", {
            class: "v-list-group__items",
            role: "group",
            "aria-labelledby": r.value
          }, [(v = n.default) == null ? void 0 : v.call(n)]), [[ln, a.value]])];
        }
      })]
    })), {
      isOpen: a
    };
  }
}), Pd = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VListItemSubtitle"), Ad = ee()({
  name: "VListItemSubtitle",
  props: Pd(),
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
}), Td = xa("v-list-item-title"), Id = U({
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
  ...Ia(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VListItem"), On = ee()({
  name: "VListItem",
  directives: {
    vRipple: it
  },
  props: Id(),
  emits: {
    click: (e) => !0
  },
  setup(e, t) {
    let {
      attrs: n,
      slots: a,
      emit: i
    } = t;
    const l = Ta(e, n), r = _(() => e.value === void 0 ? l.href.value : e.value), {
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
    } = ts(r, !1), y = Yo(), p = _(() => {
      var K;
      return e.active !== !1 && (e.active || ((K = l.isActive) == null ? void 0 : K.value) || (m.activatable.value ? s.value : d.value));
    }), S = R(() => e.link !== !1 && l.isLink.value), x = _(() => !!y && (m.selectable.value || m.activatable.value || e.value != null)), k = _(() => !e.disabled && e.link !== !1 && (e.link || l.isClickable.value || x.value)), A = R(() => e.rounded || e.nav), T = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: p.value ? T.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    re(() => {
      var K;
      return (K = l.isActive) == null ? void 0 : K.value;
    }, (K) => {
      K && j();
    }), pn(() => {
      var K;
      (K = l.isActive) != null && K.value && j();
    });
    function j() {
      g.value != null && m.open(g.value, !0), b(!0);
    }
    const {
      themeClasses: F
    } = We(e), {
      borderClasses: w
    } = qt(e), {
      colorClasses: P,
      colorStyles: I,
      variantClasses: V
    } = Hn(N), {
      densityClasses: M
    } = Ft(e), {
      dimensionStyles: Z
    } = xt(e), {
      elevationClasses: oe
    } = Mt(e), {
      roundedClasses: ve
    } = st(A), B = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = _(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(K) {
      var X, W;
      i("click", K), !["INPUT", "TEXTAREA"].includes((X = K.target) == null ? void 0 : X.tagName) && k.value && ((W = l.navigate) == null || W.call(l, K), !v && (m.activatable.value ? o(!s.value, K) : (m.selectable.value || e.value != null) && u(!d.value, K)));
    }
    function $(K) {
      const X = K.target;
      ["INPUT", "TEXTAREA"].includes(X.tagName) || (K.key === "Enter" || K.key === " ") && (K.preventDefault(), K.target.dispatchEvent(new MouseEvent("click", K)));
    }
    return ae(() => {
      const K = S.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, z = !!(e.appendAvatar || e.appendIcon), ue = !!(z || a.append), he = !!(e.prependAvatar || e.prependIcon), Ve = !!(he || a.prepend);
      return y == null || y.updateHasPrepend(Ve), e.activeColor && Hu("active-color", ["color", "base-color"]), je(E(K, J({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Ve && (y == null ? void 0 : y.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, F.value, w.value, P.value, M.value, oe.value, B.value, ve.value, V.value, e.class],
        style: [I.value, Z.value, e.style],
        tabindex: k.value ? y ? -2 : 0 : void 0,
        "aria-selected": x.value ? m.activatable.value ? s.value : m.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: k.value && !S.value && $
      }, l.linkProps), {
        default: () => {
          var _e;
          return [$n(k.value || p.value, "v-list-item"), Ve && C("div", {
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
          }, [X && E(Td, {
            key: "title"
          }, {
            default: () => {
              var me;
              return [((me = a.title) == null ? void 0 : me.call(a, {
                title: e.title
              })) ?? ce(e.title)];
            }
          }), W && E(Ad, {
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
      list: y,
      select: u,
      root: m,
      id: h,
      link: l
    };
  }
}), Bd = U({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...de(),
  ...He()
}, "VListSubheader"), Vd = ee()({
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
      const l = !!(n.default || e.title);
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
          var r;
          return [l && C("div", {
            class: "v-list-subheader__text"
          }, [((r = n.default) == null ? void 0 : r.call(n)) ?? e.title])];
        }
      });
    }), {};
  }
}), Od = U({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...de(),
  ...Me()
}, "VDivider"), Ld = ee()({
  name: "VDivider",
  props: Od(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      textColorClasses: l,
      textColorStyles: r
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
        }, i.value, l.value, e.class]),
        style: te([o.value, r.value, {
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
}), Nd = U({
  items: Array,
  returnObject: Boolean
}, "VListChildren"), ns = ee()({
  name: "VListChildren",
  props: Nd(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return Xo(), () => {
      var a, i;
      return ((a = n.default) == null ? void 0 : a.call(n)) ?? ((i = e.items) == null ? void 0 : i.map((l) => {
        var f, v;
        let {
          children: r,
          props: o,
          type: s,
          raw: u
        } = l;
        if (s === "divider")
          return ((f = n.divider) == null ? void 0 : f.call(n, {
            props: o
          })) ?? E(Ld, o, null);
        if (s === "subheader")
          return ((v = n.subheader) == null ? void 0 : v.call(n, {
            props: o
          })) ?? E(Vd, o, null);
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
        }, d = nr.filterProps(o);
        return r ? E(nr, J({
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
            }) : E(On, b, c);
          },
          default: () => E(ns, {
            items: r,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(On, J(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), as = U({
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
function mi(e, t) {
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), l = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? zt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), r = {
    title: n,
    value: a,
    ...l
  };
  return {
    title: String(r.title ?? ""),
    value: r.value,
    props: r,
    children: Array.isArray(i) ? is(e, i) : void 0,
    raw: t
  };
}
function is(e, t) {
  const n = _a(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(mi(n, i));
  return a;
}
function Rd(e) {
  const t = _(() => is(e, e.items)), n = _(() => t.value.some((o) => o.value === null)), a = le(/* @__PURE__ */ new Map()), i = le([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (ao(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function l(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, m = e.valueComparator || dt, g = _a(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), b = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        b.push(mi(g, h));
        continue;
      }
      const y = s.get(h);
      if (v || !y) {
        for (const p of v ? u : c)
          if (m(h, p.value)) {
            b.push(p);
            continue e;
          }
        b.push(mi(g, h));
        continue;
      }
      b.push(...y);
    }
    return b;
  }
  function r(o) {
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
    transformIn: l,
    transformOut: r
  };
}
function Dd(e, t) {
  const n = ht(t, e.itemType, "item"), a = ao(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), l = ht(t, e.itemChildren), r = e.itemProps === !0 ? zt(t, ["children"]) : ht(t, e.itemProps), o = {
    title: a,
    value: i,
    ...r
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && l ? ls(e, l) : void 0,
    raw: t
  };
}
function ls(e, t) {
  const n = [];
  for (const a of t)
    n.push(Dd(e, a));
  return n;
}
function Md(e) {
  return {
    items: _(() => ls(e, e.items))
  };
}
const Fd = U({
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
  ...kd({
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
  ...as(),
  ...ot(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "text"
  })
}, "VList"), rs = ee()({
  name: "VList",
  props: Fd(),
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
    } = Md(e), {
      themeClasses: i
    } = We(e), {
      backgroundColorClasses: l,
      backgroundColorStyles: r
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
      getPath: b
    } = Cd(e), h = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), y = R(() => e.activeColor), p = R(() => e.baseColor), S = R(() => e.color);
    Xo(), rn({
      VListGroup: {
        activeColor: y,
        baseColor: p,
        color: S,
        expandIcon: R(() => e.expandIcon),
        collapseIcon: R(() => e.collapseIcon)
      },
      VListItem: {
        activeClass: R(() => e.activeClass),
        activeColor: y,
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
    const x = le(!1), k = q();
    function A(P) {
      x.value = !0;
    }
    function T(P) {
      x.value = !1;
    }
    function N(P) {
      var I;
      !x.value && !(P.relatedTarget && ((I = k.value) != null && I.contains(P.relatedTarget))) && w();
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
      x.value = !0;
    }
    function w(P) {
      if (k.value)
        return Pn(k.value, P);
    }
    return ae(() => E(e.tag, {
      ref: k,
      class: G(["v-list", {
        "v-list--disabled": e.disabled,
        "v-list--nav": e.nav,
        "v-list--slim": e.slim
      }, i.value, l.value, o.value, s.value, c.value, h.value, d.value, e.class]),
      style: te([r.value, u.value, e.style]),
      tabindex: e.disabled ? -1 : 0,
      role: "listbox",
      "aria-activedescendant": void 0,
      onFocusin: A,
      onFocusout: T,
      onFocus: N,
      onKeydown: j,
      onMousedown: F
    }, {
      default: () => [E(ns, {
        items: a.value,
        returnObject: e.returnObject
      }, n)]
    })), {
      open: v,
      select: g,
      focus: w,
      children: f,
      parents: m,
      getPath: b
    };
  }
});
function za(e, t) {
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
function ar(e, t) {
  if (e.side === "top" || e.side === "bottom") {
    const {
      side: n,
      align: a
    } = e, i = a === "left" ? 0 : a === "center" ? t.width / 2 : a === "right" ? t.width : a, l = n === "top" ? 0 : n === "bottom" ? t.height : n;
    return za({
      x: i,
      y: l
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, l = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return za({
      x: i,
      y: l
    }, t);
  }
  return za({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const os = {
  static: Gd,
  // specific viewport position, usually centered
  connected: zd
  // connected to a certain element
}, Hd = U({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in os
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
function Ud(e, t) {
  const n = q({}), a = q();
  Ne && nn(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    re(() => e.locationStrategy, o), Ze(() => {
      window.removeEventListener("resize", i), visualViewport == null || visualViewport.removeEventListener("resize", l), visualViewport == null || visualViewport.removeEventListener("scroll", r), a.value = void 0;
    }), window.addEventListener("resize", i, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", l, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", r, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = os[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
  });
  function i(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  function l(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  function r(o) {
    var s;
    (s = a.value) == null || s.call(a, o);
  }
  return {
    contentStyles: n,
    updateLocation: a
  };
}
function Gd() {
}
function jd(e, t) {
  const n = Xi(e);
  return t ? n.x += parseFloat(e.style.right || 0) : n.x -= parseFloat(e.style.left || 0), n.y -= parseFloat(e.style.top || 0), n;
}
function zd(e, t, n) {
  (Array.isArray(e.target.value) || ic(e.target.value)) && Object.assign(n.value, {
    position: "fixed",
    top: 0,
    [e.isRtl.value ? "right" : "left"]: 0
  });
  const {
    preferredAnchor: i,
    preferredOrigin: l
  } = qi(() => {
    const h = si(t.location, e.isRtl.value), y = t.origin === "overlap" ? h : t.origin === "auto" ? $a(h) : si(t.origin, e.isRtl.value);
    return h.side === y.side && h.align === Ha(y).align ? {
      preferredAnchor: Tl(h),
      preferredOrigin: Tl(y)
    } : {
      preferredAnchor: h,
      preferredOrigin: y
    };
  }), [r, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((h) => _(() => {
    const y = parseFloat(t[h]);
    return isNaN(y) ? 1 / 0 : y;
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
  const v = new xu(4), m = new ResizeObserver(() => {
    if (!d) return;
    if (requestAnimationFrame((y) => {
      y !== f && v.clear(), requestAnimationFrame((p) => {
        f = p;
      });
    }), v.isFull) {
      const y = v.values();
      if (dt(y.at(-1), y.at(-3)))
        return;
    }
    const h = b();
    h && v.push(h.flipped);
  });
  re([e.target, e.contentEl], (h, y) => {
    let [p, S] = h, [x, k] = y;
    x && !Array.isArray(x) && m.unobserve(x), p && !Array.isArray(p) && m.observe(p), k && m.unobserve(k), S && m.observe(S);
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
  function b() {
    if (d = !1, requestAnimationFrame(() => d = !0), !e.target.value || !e.contentEl.value) return;
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (g = lo(e.target.value));
    const h = jd(e.contentEl.value, e.isRtl.value), y = fa(e.contentEl.value), p = 12;
    y.length || (y.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = y.reduce((P, I) => {
      const V = Bu(I);
      return P ? new yt({
        x: Math.max(P.left, V.left),
        y: Math.max(P.top, V.top),
        width: Math.min(P.right, V.right) - Math.max(P.left, V.left),
        height: Math.min(P.bottom, V.bottom) - Math.max(P.top, V.top)
      }) : V;
    }, void 0);
    S.x += p, S.y += p, S.width -= p * 2, S.height -= p * 2;
    let x = {
      anchor: i.value,
      origin: l.value
    };
    function k(P) {
      const I = new yt(h), V = ar(P.anchor, g), M = ar(P.origin, I);
      let {
        x: Z,
        y: oe
      } = $d(V, M);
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
        overflows: Bl(I, S),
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
        ro("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: P,
        y: I,
        overflows: V
      } = k(x);
      A += P, T += I, h.x += P, h.y += I;
      {
        const M = Il(x.anchor), Z = V.x.before || V.x.after, oe = V.y.before || V.y.after;
        let ve = !1;
        if (["x", "y"].forEach((B) => {
          if (B === "x" && Z && !j.x || B === "y" && oe && !j.y) {
            const O = {
              anchor: {
                ...x.anchor
              },
              origin: {
                ...x.origin
              }
            }, L = B === "x" ? M === "y" ? Ha : $a : M === "y" ? $a : Ha;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: $
            } = k(O);
            ($[B].before <= V[B].before && $[B].after <= V[B].after || $[B].before + $[B].after < (V[B].before + V[B].after) / 2) && (x = O, ve = j[B] = !0);
          }
        }), ve) continue;
      }
      V.x.before && (A += V.x.before, h.x += V.x.before), V.x.after && (A -= V.x.after, h.x -= V.x.after), V.y.before && (T += V.y.before, h.y += V.y.before), V.y.after && (T -= V.y.after, h.y -= V.y.after);
      {
        const M = Bl(h, S);
        N.x = S.width - M.x.before - M.x.after, N.y = S.height - M.y.before - M.y.after, A += M.x.before, h.x += M.x.before, T += M.y.before, h.y += M.y.before;
      }
      break;
    }
    const w = Il(x.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${x.anchor.side} ${x.anchor.align}`,
      transformOrigin: `${x.origin.side} ${x.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ne(Wa(T)),
      left: e.isRtl.value ? void 0 : ne(Wa(A)),
      right: e.isRtl.value ? ne(Wa(-A)) : void 0,
      minWidth: ne(w === "y" ? Math.min(r.value, g.width) : r.value),
      maxWidth: ne(ir(Ue(N.x, r.value === 1 / 0 ? 0 : r.value, s.value))),
      maxHeight: ne(ir(Ue(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: h,
      flipped: j
    };
  }
  return re(() => [i.value, l.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => b()), $e(() => {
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
function Wa(e) {
  return Math.round(e * devicePixelRatio) / devicePixelRatio;
}
function ir(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let gi = !0;
const ma = [];
function Wd(e) {
  !gi || ma.length ? (ma.push(e), yi()) : (gi = !1, e(), yi());
}
let lr = -1;
function yi() {
  cancelAnimationFrame(lr), lr = requestAnimationFrame(() => {
    const e = ma.shift();
    e && e(), ma.length ? yi() : gi = !0;
  });
}
const ea = {
  none: null,
  close: Yd,
  block: Kd,
  reposition: Zd
}, qd = U({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in ea
  }
}, "VOverlay-scroll-strategies");
function Xd(e, t) {
  if (!Ne) return;
  let n;
  vt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Ui(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = ea[e.scrollStrategy]) == null || a.call(ea, t, e, n);
    }));
  }), Ze(() => {
    n == null || n.stop();
  });
}
function Yd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  ss(e.targetEl.value ?? e.contentEl.value, t);
}
function Kd(e, t) {
  var r;
  const n = (r = e.root.value) == null ? void 0 : r.offsetParent, a = [.../* @__PURE__ */ new Set([...fa(e.targetEl.value, t.contained ? n : void 0), ...fa(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, l = ((o) => Zi(o) && o)(n || document.documentElement);
  l && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ne(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ne(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ne(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Ze(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), l && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Zd(e, t, n) {
  let a = !1, i = -1, l = -1;
  function r(o) {
    Wd(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  l = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      ss(e.targetEl.value ?? e.contentEl.value, (o) => {
        a ? (cancelAnimationFrame(i), i = requestAnimationFrame(() => {
          i = requestAnimationFrame(() => {
            r(o);
          });
        })) : r(o);
      });
    });
  }), Ze(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(l), cancelAnimationFrame(i);
  });
}
function ss(e, t) {
  const n = [document, ...fa(e)];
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
const bi = Symbol.for("vuetify:v-menu"), Qd = U({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Jd(e, t) {
  let n = () => {
  };
  function a(r) {
    n == null || n();
    const o = Number(r ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = Pu(o, () => {
        t == null || t(r), s(r);
      });
    });
  }
  function i() {
    return a(!0);
  }
  function l() {
    return a(!1);
  }
  return {
    clearDelay: n,
    runOpenDelay: i,
    runCloseDelay: l
  };
}
const ef = U({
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
  ...Qd()
}, "VOverlay-activator");
function tf(e, t) {
  let {
    isActive: n,
    isTop: a,
    contentEl: i
  } = t;
  const l = De("useActivator"), r = q();
  let o = !1, s = !1, u = !0;
  const c = _(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = _(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Jd(e, (T) => {
    T === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== T && (u = !0), n.value = T);
  }), m = q(), g = {
    onClick: (T) => {
      T.stopPropagation(), r.value = T.currentTarget || T.target, n.value || (m.value = [T.clientX, T.clientY]), n.value = !n.value;
    },
    onMouseenter: (T) => {
      var N;
      (N = T.sourceCapabilities) != null && N.firesTouchEvents || (o = !0, r.value = T.currentTarget || T.target, f());
    },
    onMouseleave: (T) => {
      o = !1, v();
    },
    onFocus: (T) => {
      sa(T.target, ":focus-visible") !== !1 && (s = !0, T.stopPropagation(), r.value = T.currentTarget || T.target, f());
    },
    onBlur: (T) => {
      s = !1, T.stopPropagation(), v();
    }
  }, b = _(() => {
    const T = {};
    return d.value && (T.onClick = g.onClick), e.openOnHover && (T.onMouseenter = g.onMouseenter, T.onMouseleave = g.onMouseleave), c.value && (T.onFocus = g.onFocus, T.onBlur = g.onBlur), T;
  }), h = _(() => {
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
      const N = Be(bi, null);
      T.onClick = () => {
        n.value = !1, N == null || N.closeParents();
      };
    }
    return T;
  }), y = _(() => {
    const T = {};
    return e.openOnHover && (T.onMouseenter = () => {
      u && (o = !0, u = !1, f());
    }, T.onMouseleave = () => {
      o = !1, v();
    }), T;
  });
  re(a, (T) => {
    var N;
    T && (e.openOnHover && !o && (!c.value || !s) || c.value && !s && (!e.openOnHover || !o)) && !((N = i.value) != null && N.contains(document.activeElement)) && (n.value = !1);
  }), re(n, (T) => {
    T || setTimeout(() => {
      m.value = void 0;
    });
  }, {
    flush: "post"
  });
  const p = ua();
  vt(() => {
    p.value && $e(() => {
      r.value = p.el;
    });
  });
  const S = ua(), x = _(() => e.target === "cursor" && m.value ? m.value : S.value ? S.el : us(e.target, l) || r.value), k = _(() => Array.isArray(x.value) ? void 0 : x.value);
  let A;
  return re(() => !!e.activator, (T) => {
    T && Ne ? (A = Ui(), A.run(() => {
      nf(e, l, {
        activatorEl: r,
        activatorEvents: b
      });
    })) : A && A.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Ze(() => {
    A == null || A.stop();
  }), {
    activatorEl: r,
    activatorRef: p,
    target: x,
    targetEl: k,
    targetRef: S,
    activatorEvents: b,
    contentEvents: h,
    scrimEvents: y
  };
}
function nf(e, t, n) {
  let {
    activatorEl: a,
    activatorEvents: i
  } = n;
  re(() => e.activator, (s, u) => {
    if (u && s !== u) {
      const c = o(u);
      c && r(c);
    }
    s && $e(() => l());
  }, {
    immediate: !0
  }), re(() => e.activatorProps, () => {
    l();
  }), Ze(() => {
    r();
  });
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Vu(s, J(i.value, u));
  }
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Ou(s, J(i.value, u));
  }
  function o() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : e.activator;
    const u = us(s, t);
    return a.value = (u == null ? void 0 : u.nodeType) === Node.ELEMENT_NODE ? u : void 0, a.value;
  }
}
function us(e, t) {
  var a, i;
  if (!e) return;
  let n;
  if (e === "parent") {
    let l = (i = (a = t == null ? void 0 : t.proxy) == null ? void 0 : a.$el) == null ? void 0 : i.parentNode;
    for (; l != null && l.hasAttribute("data-no-activator"); )
      l = l.parentNode;
    n = l;
  } else typeof e == "string" ? n = document.querySelector(e) : "$el" in e ? n = e.$el : n = e;
  return n;
}
function af() {
  if (!Ne) return le(!1);
  const {
    ssr: e
  } = ul();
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
function rf(e, t) {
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
function vl() {
  const t = De("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const rr = Symbol.for("vuetify:stack"), Cn = tn([]);
function of(e, t, n) {
  const a = De("useStack"), i = !n, l = Be(rr, void 0), r = tn({
    activeChildren: /* @__PURE__ */ new Set()
  });
  tt(rr, r);
  const o = le(Number(Nt(t)));
  nn(e, () => {
    var d;
    const c = (d = Cn.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Nt(t)), i && Cn.push([a.uid, o.value]), l == null || l.activeChildren.add(a.uid), Ze(() => {
      if (i) {
        const f = Le(Cn).findIndex((v) => v[0] === a.uid);
        Cn.splice(f, 1);
      }
      l == null || l.activeChildren.delete(a.uid);
    });
  });
  const s = le(!0);
  i && vt(() => {
    var d;
    const c = ((d = Cn.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = R(() => !r.activeChildren.size);
  return {
    globalTop: Hi(s),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: o.value
    }))
  };
}
function sf(e) {
  return {
    teleportTarget: _(() => {
      const n = e();
      if (n === !0 || !Ne) return;
      const a = n === !1 ? document.body : typeof n == "string" ? document.querySelector(n) : n;
      if (a == null) {
        ka(`Unable to locate target ${n}`);
        return;
      }
      let i = [...a.children].find((l) => l.matches(".v-overlay-container"));
      return i || (i = document.createElement("div"), i.className = "v-overlay-container", a.appendChild(i)), i;
    })
  };
}
function uf() {
  return !0;
}
function cs(e, t, n) {
  if (!e || ds(e, n) === !1) return !1;
  const a = fo(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((l) => l == null ? void 0 : l.contains(e.target));
}
function ds(e, t) {
  return (typeof t.value == "object" && t.value.closeConditional || uf)(e);
}
function cf(e, t, n) {
  const a = typeof n.value == "function" ? n.value : n.value.handler;
  e.shadowTarget = e.target, t._clickOutside.lastMousedownWasOutside && cs(e, t, n) && setTimeout(() => {
    ds(e, n) && a && a(e);
  }, 0);
}
function or(e, t) {
  const n = fo(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const sr = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => cf(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = cs(i, e, t);
    };
    or(e, (i) => {
      i.addEventListener("click", n, !0), i.addEventListener("mousedown", a, !0);
    }), e._clickOutside || (e._clickOutside = {
      lastMousedownWasOutside: !1
    }), e._clickOutside[t.instance.$.uid] = {
      onClick: n,
      onMousedown: a
    };
  },
  beforeUnmount(e, t) {
    e._clickOutside && (or(e, (n) => {
      var l;
      if (!n || !((l = e._clickOutside) != null && l[t.instance.$.uid])) return;
      const {
        onClick: a,
        onMousedown: i
      } = e._clickOutside[t.instance.$.uid];
      n.removeEventListener("click", a, !0), n.removeEventListener("mousedown", i, !0);
    }), delete e._clickOutside[t.instance.$.uid]);
  }
};
function df(e) {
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
const hl = U({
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
  ...ef(),
  ...de(),
  ..._t(),
  ...lf(),
  ...Hd(),
  ...qd(),
  ...Me(),
  ...Fn()
}, "VOverlay"), ga = ee()({
  name: "VOverlay",
  directives: {
    vClickOutside: sr
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...hl()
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
    const l = De("VOverlay"), r = q(), o = q(), s = q(), u = Ae(e, "modelValue"), c = _({
      get: () => u.value,
      set: (z) => {
        z && e.disabled || (u.value = z);
      }
    }), {
      themeClasses: d
    } = We(e), {
      rtlClasses: f,
      isRtl: v
    } = rt(), {
      hasContent: m,
      onAfterLeave: g
    } = rf(e, c), b = et(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: y,
      stackStyles: p
    } = of(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: S,
      activatorRef: x,
      target: k,
      targetEl: A,
      targetRef: T,
      activatorEvents: N,
      contentEvents: j,
      scrimEvents: F
    } = tf(e, {
      isActive: c,
      isTop: y,
      contentEl: s
    }), {
      teleportTarget: w
    } = sf(() => {
      var he, Ve, _e;
      const z = e.attach || e.contained;
      if (z) return z;
      const ue = ((he = S == null ? void 0 : S.value) == null ? void 0 : he.getRootNode()) || ((_e = (Ve = l.proxy) == null ? void 0 : Ve.$el) == null ? void 0 : _e.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: P
    } = xt(e), I = af(), {
      scopeId: V
    } = vl();
    re(() => e.disabled, (z) => {
      z && (c.value = !1);
    });
    const {
      contentStyles: M,
      updateLocation: Z
    } = Ud(e, {
      isRtl: v,
      contentEl: s,
      target: k,
      isActive: c
    });
    Xd(e, {
      root: r,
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
    Ne && re(c, (z) => {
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
    const L = Oc();
    nn(() => e.closeOnBack, () => {
      Lc(L, (z) => {
        h.value && c.value ? (z(!1), e.persistent ? K() : c.value = !1) : z();
      });
    });
    const $ = q();
    re(() => c.value && (e.absolute || e.contained) && w.value == null, (z) => {
      if (z) {
        const ue = vo(r.value);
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
        easing: da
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
          ref: x
        }, N.value, e.activatorProps)
      }), I.value && m.value && E(Ur, {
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
          ref: r,
          onKeydown: O
        }, V, a), [E(df, J({
          color: b,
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
            })]), [[ln, c.value], [sr, {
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
      localTop: y,
      updateLocation: Z
    };
  }
}), qa = Symbol("Forwarded refs");
function Xa(e, t) {
  let n = e;
  for (; n; ) {
    const a = Reflect.getOwnPropertyDescriptor(n, t);
    if (a) return a;
    n = Object.getPrototypeOf(n);
  }
}
function Ba(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[qa] = n, new Proxy(e, {
    get(i, l) {
      if (Reflect.has(i, l))
        return Reflect.get(i, l);
      if (!(typeof l == "symbol" || l.startsWith("$") || l.startsWith("__"))) {
        for (const r of n)
          if (r.value && Reflect.has(r.value, l)) {
            const o = Reflect.get(r.value, l);
            return typeof o == "function" ? o.bind(r.value) : o;
          }
      }
    },
    has(i, l) {
      if (Reflect.has(i, l))
        return !0;
      if (typeof l == "symbol" || l.startsWith("$") || l.startsWith("__")) return !1;
      for (const r of n)
        if (r.value && Reflect.has(r.value, l))
          return !0;
      return !1;
    },
    set(i, l, r) {
      if (Reflect.has(i, l))
        return Reflect.set(i, l, r);
      if (typeof l == "symbol" || l.startsWith("$") || l.startsWith("__")) return !1;
      for (const o of n)
        if (o.value && Reflect.has(o.value, l))
          return Reflect.set(o.value, l, r);
      return !1;
    },
    getOwnPropertyDescriptor(i, l) {
      var o;
      const r = Reflect.getOwnPropertyDescriptor(i, l);
      if (r) return r;
      if (!(typeof l == "symbol" || l.startsWith("$") || l.startsWith("__"))) {
        for (const s of n) {
          if (!s.value) continue;
          const u = Xa(s.value, l) ?? ("_" in s.value ? Xa((o = s.value._) == null ? void 0 : o.setupState, l) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[qa];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Xa(d.value, l);
            if (f) return f;
            const v = d.value && d.value[qa];
            v && c.push(...v);
          }
        }
      }
    }
  });
}
const ff = U({
  // TODO
  // disableKeys: Boolean,
  id: String,
  submenu: Boolean,
  ...zt(hl({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: yo
    }
  }), ["absolute"])
}, "VMenu"), jn = ee()({
  name: "VMenu",
  props: ff(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = vl(), {
      isRtl: l
    } = rt(), r = Rt(), o = R(() => e.id || `v-menu-${r}`), s = q(), u = Be(bi, null), c = le(/* @__PURE__ */ new Set());
    tt(bi, {
      register() {
        c.value.add(r);
      },
      unregister() {
        c.value.delete(r);
      },
      closeParents(b) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (b == null || (h = s.value) != null && h.contentEl && !Au(b, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), nt(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), mu(() => a.value = !1);
    async function d(b) {
      var p, S, x;
      const h = b.relatedTarget, y = b.target;
      await $e(), a.value && h !== y && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((S = s.value) != null && S.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(y) && // It isn't inside the menu body
      !s.value.contentEl.contains(y) && ((x = oa(s.value.contentEl)[0]) == null || x.focus());
    }
    re(a, (b) => {
      b ? (u == null || u.register(), Ne && document.addEventListener("focusin", d, {
        once: !0
      })) : (u == null || u.unregister(), Ne && document.removeEventListener("focusin", d));
    }, {
      immediate: !0
    });
    function f(b) {
      u == null || u.closeParents(b);
    }
    function v(b) {
      var h, y, p, S, x;
      if (!e.disabled)
        if (b.key === "Tab" || b.key === "Enter" && !e.closeOnContentClick) {
          if (b.key === "Enter" && (b.target instanceof HTMLTextAreaElement || b.target instanceof HTMLInputElement && b.target.closest("form"))) return;
          b.key === "Enter" && b.preventDefault(), to(oa((h = s.value) == null ? void 0 : h.contentEl, !1), b.shiftKey ? "prev" : "next", (A) => A.tabIndex >= 0) || (a.value = !1, (p = (y = s.value) == null ? void 0 : y.activatorEl) == null || p.focus());
        } else e.submenu && b.key === (l.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (x = (S = s.value) == null ? void 0 : S.activatorEl) == null || x.focus());
    }
    function m(b) {
      var y;
      if (e.disabled) return;
      const h = (y = s.value) == null ? void 0 : y.contentEl;
      h && a.value ? b.key === "ArrowDown" ? (b.preventDefault(), b.stopImmediatePropagation(), Pn(h, "next")) : b.key === "ArrowUp" ? (b.preventDefault(), b.stopImmediatePropagation(), Pn(h, "prev")) : e.submenu && (b.key === (l.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : b.key === (l.value ? "ArrowLeft" : "ArrowRight") && (b.preventDefault(), Pn(h, "first"))) : (e.submenu ? b.key === (l.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(b.key)) && (a.value = !0, b.preventDefault(), setTimeout(() => setTimeout(() => m(b))));
    }
    const g = _(() => J({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: m
    }, e.activatorProps));
    return ae(() => {
      const b = ga.filterProps(e);
      return E(ga, J({
        ref: s,
        id: o.value,
        class: ["v-menu", e.class],
        style: e.style
      }, b, {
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
          for (var h = arguments.length, y = new Array(h), p = 0; p < h; p++)
            y[p] = arguments[p];
          return E(Fe, {
            root: "VMenu"
          }, {
            default: () => {
              var S;
              return [(S = n.default) == null ? void 0 : S.call(n, ...y)];
            }
          });
        }
      });
    }), Ba({
      id: o,
      ΨopenChildren: c
    }, s);
  }
}), vf = U({
  active: Boolean,
  disabled: Boolean,
  max: [Number, String],
  value: {
    type: [Number, String],
    default: 0
  },
  ...de(),
  ...Fn({
    transition: {
      component: bo
    }
  })
}, "VCounter"), hf = ee()({
  name: "VCounter",
  functional: !0,
  props: vf(),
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
}), mf = U({
  floating: Boolean,
  ...de()
}, "VFieldLabel"), Zn = ee()({
  name: "VFieldLabel",
  props: mf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(ll, {
      class: G(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), gf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], fs = U({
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
    validator: (e) => gf.includes(e)
  },
  "onClick:clear": Ye(),
  "onClick:appendInner": Ye(),
  "onClick:prependInner": Ye(),
  ...de(),
  ...tl(),
  ...ot(),
  ...Me()
}, "VField"), ur = ee()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...rl(),
    ...fs()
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
      themeClasses: l
    } = We(e), {
      loaderClasses: r
    } = nl(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = ol(e), {
      InputIcon: d
    } = Uo(e), {
      roundedClasses: f
    } = st(e), {
      rtlClasses: v
    } = rt(), m = R(() => e.dirty || e.active), g = R(() => !!(e.label || i.label)), b = R(() => !e.singleLine && g.value), h = Rt(), y = _(() => e.id || `input-${h}`), p = R(() => `${y.value}-messages`), S = q(), x = q(), k = q(), A = _(() => ["plain", "underlined"].includes(e.variant)), T = _(() => e.error || e.disabled ? void 0 : m.value && s.value ? e.color : e.baseColor), N = _(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? T.value : e.iconColor;
    }), {
      backgroundColorClasses: j,
      backgroundColorStyles: F
    } = et(() => e.bgColor), {
      textColorClasses: w,
      textColorStyles: P
    } = pt(T);
    re(m, (M) => {
      if (b.value) {
        const Z = S.value.$el, oe = x.value.$el;
        requestAnimationFrame(() => {
          const ve = Xi(Z), B = oe.getBoundingClientRect(), O = B.x - ve.x, L = B.y - ve.y - (ve.height / 2 - B.height / 2), $ = B.width / 0.75, K = Math.abs($ - ve.width) > 1 ? {
            maxWidth: ne($)
          } : void 0, X = getComputedStyle(Z), W = getComputedStyle(oe), z = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), he = W.getPropertyValue("color");
          Z.style.visibility = "visible", oe.style.visibility = "hidden", fn(Z, {
            transform: `translate(${O}px, ${L}px) scale(${ue})`,
            color: he,
            ...K
          }, {
            duration: z,
            easing: da,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            Z.style.removeProperty("visibility"), oe.style.removeProperty("visibility");
          });
        });
      }
    }, {
      flush: "post"
    });
    const I = _(() => ({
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
          for: y.value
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
        }, l.value, j.value, o.value, r.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: V
      }, n), [C("div", {
        class: "v-field__overlay"
      }, null), E(Io, {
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
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && b.value && E(Zn, {
        key: "floating-label",
        ref: x,
        class: G([w.value]),
        floating: !0,
        for: y.value,
        style: te(P.value)
      }, {
        default: () => [B()]
      }), g.value && E(Zn, {
        key: "label",
        ref: S,
        for: y.value
      }, {
        default: () => [B()]
      }), ((L = i.default) == null ? void 0 : L.call(i, {
        ...I.value,
        props: {
          id: y.value,
          class: "v-field__input",
          "aria-describedby": p.value
        },
        focus: u,
        blur: c
      })) ?? C("div", {
        id: y.value,
        class: "v-field__input",
        "aria-describedby": p.value
      }, null)]), oe && E(po, {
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
        })]), [[ln, e.dirty]])]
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
      }, null), b.value && C("div", {
        class: "v-field__outline__notch"
      }, [E(Zn, {
        ref: x,
        floating: !0,
        for: y.value
      }, {
        default: () => [B()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), A.value && b.value && E(Zn, {
        ref: x,
        floating: !0,
        for: y.value
      }, {
        default: () => [B()]
      })])]);
    }), {
      controlRef: k,
      fieldIconColor: N
    };
  }
}), yf = ["color", "file", "time", "date", "datetime-local", "week", "month"], vs = U({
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
  ...sl(),
  ...fs()
}, "VTextField"), Ln = ee()({
  name: "VTextField",
  directives: {
    vIntersect: va
  },
  inheritAttrs: !1,
  props: vs(),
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
    const l = Ae(e, "modelValue"), {
      isFocused: r,
      focus: o,
      blur: s
    } = ol(e), u = _(() => typeof e.counterValue == "function" ? e.counterValue(l.value) : typeof e.counterValue == "number" ? e.counterValue : (l.value ?? "").toString().length), c = _(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = _(() => ["plain", "underlined"].includes(e.variant));
    function f(k, A) {
      var T, N;
      !e.autofocus || !k || (N = (T = A[0].target) == null ? void 0 : T.focus) == null || N.call(T);
    }
    const v = q(), m = q(), g = q(), b = _(() => yf.includes(e.type) || e.persistentPlaceholder || r.value || e.active);
    function h() {
      r.value || o(), $e(() => {
        var k;
        g.value !== document.activeElement && ((k = g.value) == null || k.focus());
      });
    }
    function y(k) {
      a("mousedown:control", k), k.target !== g.value && (h(), k.preventDefault());
    }
    function p(k) {
      a("click:control", k);
    }
    function S(k, A) {
      k.stopPropagation(), h(), $e(() => {
        l.value = null, A(), eo(e["onClick:clear"], k);
      });
    }
    function x(k) {
      var T;
      const A = k.target;
      if (l.value = A.value, (T = e.modelModifiers) != null && T.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [A.selectionStart, A.selectionEnd];
        $e(() => {
          A.selectionStart = N[0], A.selectionEnd = N[1];
        });
      }
    }
    return ae(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), A = !!(k || i.details), [T, N] = Zr(n), {
        modelValue: j,
        ...F
      } = In.filterProps(e), w = ur.filterProps(e);
      return E(In, J({
        ref: v,
        modelValue: l.value,
        "onUpdate:modelValue": (P) => l.value = P,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, T, F, {
        centerAffix: !d.value,
        focused: r.value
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
          return E(ur, J({
            ref: m,
            onMousedown: y,
            onClick: p,
            "onClick:clear": (B) => S(B, ve),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, w, {
            id: I.value,
            active: b.value || M.value,
            dirty: M.value || e.dirty,
            disabled: V.value,
            focused: r.value,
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
                value: l.value,
                onInput: x,
                autofocus: e.autofocus,
                readonly: Z.value,
                disabled: V.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, N), null), [[va, {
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
              }, [i.default(), $]) : gu($, {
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
          return C(we, null, [(I = i.details) == null ? void 0 : I.call(i, P), k && C(we, null, [C("span", null, null), E(hf, {
            active: e.persistentCounter || r.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), Ba({}, v, m, g);
  }
}), bf = U({
  renderless: Boolean,
  ...de()
}, "VVirtualScrollItem"), pf = ee()({
  name: "VVirtualScrollItem",
  inheritAttrs: !1,
  props: bf(),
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
      resizeRef: l,
      contentRect: r
    } = mn(void 0, "border");
    re(() => {
      var o;
      return (o = r.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ae(() => {
      var o, s;
      return e.renderless ? C(we, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: l
      })]) : C("div", J({
        ref: l,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), wf = -1, Sf = 1, Ya = 100, kf = U({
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
function Cf(e, t) {
  const n = ul(), a = le(0);
  vt(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = le(0), l = le(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), r = le(0), o = le(0), s = q(), u = q();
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
  }), b = Array.from({
    length: t.value.length
  });
  const h = le(0);
  let y = -1;
  function p(B) {
    return g[B] || a.value;
  }
  const S = Cu(() => {
    const B = performance.now();
    b[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      b[L] = (b[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - B);
  }, h), x = re(m, (B) => {
    B && (x(), c = u.value.offsetTop, S.immediate(), M(), ~y && $e(() => {
      Ne && window.requestAnimationFrame(() => {
        oe(y), y = -1;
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
    return B = Ue(B, 0, t.value.length - 1), b[B] || 0;
  }
  function T(B) {
    return _f(b, B);
  }
  let N = 0, j = 0, F = 0;
  re(v, (B, O) => {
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
    const B = N - c, O = Math.sign(j), L = Math.max(0, B - Ya), $ = Ue(T(L), 0, t.value.length), K = B + v.value + Ya, X = Ue(T(K) + 1, $ + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== wf || $ < i.value) && (O !== Sf || X > l.value)
    ) {
      const W = A(i.value) - A($), z = A(X) - A(l.value);
      Math.max(W, z) > Ya ? (i.value = $, l.value = X) : ($ <= 0 && (i.value = $), X >= t.value.length && (l.value = X));
    }
    r.value = A(i.value), o.value = A(t.value.length) - A(l.value);
  }
  function oe(B) {
    const O = A(B);
    !s.value || B && !O ? y = B : s.value.scrollTop = O;
  }
  const ve = _(() => t.value.slice(i.value, l.value).map((B, O) => {
    const L = O + i.value;
    return {
      raw: B,
      index: L,
      key: ht(B, e.itemKey, L)
    };
  }));
  return re(t, () => {
    g = Array.from({
      length: t.value.length
    }), b = Array.from({
      length: t.value.length
    }), S.immediate(), M();
  }, {
    deep: 1
  }), {
    calculateVisibleItems: M,
    containerRef: s,
    markerRef: u,
    computedItems: ve,
    paddingTop: r,
    paddingBottom: o,
    scrollToIndex: oe,
    handleScroll: P,
    handleScrollend: I,
    handleItemResize: k
  };
}
function _f(e, t) {
  let n = e.length - 1, a = 0, i = 0, l = null, r = -1;
  if (e[n] < t)
    return n;
  for (; a <= n; )
    if (i = a + n >> 1, l = e[i], l > t)
      n = i - 1;
    else if (l < t)
      r = i, a = i + 1;
    else return l === t ? i : a;
  return r;
}
const xf = U({
  items: {
    type: Array,
    default: () => []
  },
  renderless: Boolean,
  ...kf(),
  ...de(),
  ..._t()
}, "VVirtualScroll"), Ef = ee()({
  name: "VVirtualScroll",
  props: xf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = De("VVirtualScroll"), {
      dimensionStyles: i
    } = xt(e), {
      calculateVisibleItems: l,
      containerRef: r,
      markerRef: o,
      handleScroll: s,
      handleScrollend: u,
      handleItemResize: c,
      scrollToIndex: d,
      paddingTop: f,
      paddingBottom: v,
      computedItems: m
    } = Cf(e, R(() => e.items));
    return nn(() => e.renderless, () => {
      function g() {
        var y, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        r.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((y = r.value) == null || y[h]("scroll", s, {
          passive: !0
        }), (p = r.value) == null || p[h]("scrollend", u));
      }
      St(() => {
        r.value = vo(a.vnode.el, !0), g(!0);
      }), Ze(g);
    }), ae(() => {
      const g = m.value.map((b) => E(pf, {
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
        ref: r,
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
      calculateVisibleItems: l,
      scrollToIndex: d
    };
  }
});
function Pf(e, t) {
  const n = le(!1);
  let a;
  function i(o) {
    cancelAnimationFrame(a), n.value = !0, a = requestAnimationFrame(() => {
      a = requestAnimationFrame(() => {
        n.value = !1;
      });
    });
  }
  async function l() {
    await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => {
      if (n.value) {
        const s = re(n, () => {
          s(), o();
        });
      } else o();
    });
  }
  async function r(o) {
    var c, d;
    if (o.key === "Tab" && ((c = t.value) == null || c.focus()), !["PageDown", "PageUp", "Home", "End"].includes(o.key)) return;
    const s = (d = e.value) == null ? void 0 : d.$el;
    if (!s) return;
    (o.key === "Home" || o.key === "End") && s.scrollTo({
      top: o.key === "Home" ? 0 : s.scrollHeight,
      behavior: "smooth"
    }), await l();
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
    onKeydown: r
  };
}
const Af = U({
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
  ...as({
    itemChildren: !1
  })
}, "Select"), Tf = U({
  ...Af(),
  ...zt(vs({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Fn({
    transition: {
      component: yo
    }
  })
}, "VSelect"), If = ee()({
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
    } = Mn(), i = q(), l = q(), r = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Rd(e), c = Ae(e, "modelValue", [], (B) => s(B === null ? [null] : Je(B)), (B) => {
      const O = u(B);
      return e.multiple ? O : O[0] ?? null;
    }), d = _(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = Go(e), v = _(() => c.value.map((B) => B.value)), m = le(!1);
    let g = "", b = -1, h;
    const y = _(() => e.hideSelected ? o.value.filter((B) => !c.value.some((O) => (e.valueComparator || dt)(O, B))) : o.value), p = _(() => e.hideNoData && !y.value.length || f.isReadonly.value || f.isDisabled.value), S = Ae(e, "menu"), x = _({
      get: () => S.value,
      set: (B) => {
        var O;
        S.value && !B && ((O = l.value) != null && O.ΨopenChildren.size) || B && p.value || (S.value = B);
      }
    }), k = R(() => x.value ? e.closeText : e.openText), A = _(() => {
      var B;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((B = e.menuProps) == null ? void 0 : B.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), T = q(), N = Pf(T, i);
    function j(B) {
      e.openOnClear && (x.value = !0);
    }
    function F() {
      p.value || (x.value = !x.value);
    }
    function w(B) {
      Pl(B) && P(B);
    }
    function P(B) {
      var he, Ve, _e;
      if (!B.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) && B.preventDefault(), ["Enter", "ArrowDown", " "].includes(B.key) && (x.value = !0), ["Escape", "Tab"].includes(B.key) && (x.value = !1), B.key === "Home" ? (he = T.value) == null || he.focus("first") : B.key === "End" && ((Ve = T.value) == null || Ve.focus("last"));
      const O = 1e3;
      if (!Pl(B)) return;
      const L = performance.now();
      L - h > O && (g = "", b = -1), g += B.key.toLowerCase(), h = L;
      const $ = y.value;
      function K() {
        let me = X();
        return me || g.at(-1) === g.at(-2) && (g = g.slice(0, -1), me = X(), me) || (b = -1, me = X(), me) ? me : (g = B.key.toLowerCase(), X());
      }
      function X() {
        for (let me = b + 1; me < $.length; me++) {
          const Kt = $[me];
          if (Kt.title.toLowerCase().startsWith(g))
            return [Kt, me];
        }
      }
      const W = K();
      if (!W) return;
      const [z, ue] = W;
      b = ue, (_e = T.value) == null || _e.focus(ue), e.multiple || (c.value = [z]);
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
            x.value = !1;
          });
        }
    }
    function V(B) {
      var O;
      (O = T.value) != null && O.$el.contains(B.relatedTarget) || (x.value = !1);
    }
    function M() {
      var B;
      e.eager && ((B = r.value) == null || B.calculateVisibleItems());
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
      else if (sa(i.value, ":autofill") || sa(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === B);
        O && I(O);
      } else i.value && (i.value.value = "");
    }
    return re(x, () => {
      if (!e.hideSelected && x.value && c.value.length) {
        const B = y.value.findIndex((O) => c.value.some((L) => (e.valueComparator || dt)(L.value, O.value)));
        Ne && window.requestAnimationFrame(() => {
          var O;
          B >= 0 && ((O = r.value) == null || O.scrollToIndex(B));
        });
      }
    }), re(() => e.items, (B, O) => {
      x.value || m.value && !O.length && B.length && (x.value = !0);
    }), ae(() => {
      const B = !!(e.chips || n.chip), O = !!(!e.hideNoData || y.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, $ = Ln.filterProps(e), K = L || !m.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Ln, J({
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
          "v-select--active-menu": x.value,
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
        default: () => C(we, null, [E(jn, J({
          ref: l,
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
          onAfterEnter: M,
          onAfterLeave: Z
        }, A.value), {
          default: () => [O && E(rs, J({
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
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !y.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? E(On, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(Ef, {
                ref: r,
                renderless: !0,
                items: y.value,
                itemKey: "value"
              }, {
                default: (ue) => {
                  var Wn;
                  let {
                    item: he,
                    index: Ve,
                    itemRef: _e
                  } = ue;
                  const me = Tu(he.props), Kt = J(he.props, {
                    ref: _e,
                    key: he.value,
                    onClick: () => I(he, null)
                  });
                  return ((Wn = n.item) == null ? void 0 : Wn.call(n, {
                    item: he,
                    index: Ve,
                    props: Kt
                  })) ?? E(On, J(Kt, {
                    role: "option"
                  }), {
                    prepend: (kn) => {
                      let {
                        isSelected: qn
                      } = kn;
                      return C(we, null, [e.multiple && !e.hideSelected ? E(qc, {
                        key: he.value,
                        modelValue: qn,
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
          }, he = B ? !!n.chip : !!n.selection, Ve = he ? no(B ? n.chip({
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
            }) : E(hd, J({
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
    }), Ba({
      isFocused: m,
      menu: x,
      select: I
    }, i);
  }
}), Bf = ee()({
  name: "VCardActions",
  props: de(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return rn({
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
}), Vf = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardSubtitle"), Of = ee()({
  name: "VCardSubtitle",
  props: Vf(),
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
}), Lf = xa("v-card-title"), Nf = U({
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
}, "VCardItem"), Rf = ee()({
  name: "VCardItem",
  props: Nf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => {
      var u;
      const a = !!(e.prependAvatar || e.prependIcon), i = !!(a || n.prepend), l = !!(e.appendAvatar || e.appendIcon), r = !!(l || n.append), o = !!(e.title != null || n.title), s = !!(e.subtitle != null || n.subtitle);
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
      }, [o && E(Lf, {
        key: "title"
      }, {
        default: () => {
          var c;
          return [((c = n.title) == null ? void 0 : c.call(n)) ?? ce(e.title)];
        }
      }), s && E(Of, {
        key: "subtitle"
      }, {
        default: () => {
          var c;
          return [((c = n.subtitle) == null ? void 0 : c.call(n)) ?? ce(e.subtitle)];
        }
      }), (u = n.default) == null ? void 0 : u.call(n)]), r && C("div", {
        key: "append",
        class: "v-card-item__append"
      }, [n.append ? E(Fe, {
        key: "append-defaults",
        disabled: !l,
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
}), Df = U({
  opacity: [Number, String],
  ...de(),
  ...He()
}, "VCardText"), hs = ee()({
  name: "VCardText",
  props: Df(),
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
}), Mf = U({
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
  ...tl(),
  ...Pa(),
  ...al(),
  ...ot(),
  ...Ia(),
  ...He(),
  ...Me(),
  ...Xt({
    variant: "elevated"
  })
}, "VCard"), Ff = ee()({
  name: "VCard",
  directives: {
    vRipple: it
  },
  props: Mf(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const {
      themeClasses: i
    } = We(e), {
      borderClasses: l
    } = qt(e), {
      colorClasses: r,
      colorStyles: o,
      variantClasses: s
    } = Hn(e), {
      densityClasses: u
    } = Ft(e), {
      dimensionStyles: c
    } = xt(e), {
      elevationClasses: d
    } = Mt(e), {
      loaderClasses: f
    } = nl(e), {
      locationStyles: v
    } = Aa(e), {
      positionClasses: m
    } = il(e), {
      roundedClasses: g
    } = st(e), b = Ta(e, n);
    return ae(() => {
      const h = e.link !== !1 && b.isLink.value, y = !e.disabled && e.link !== !1 && (e.link || b.isClickable.value), p = h ? "a" : e.tag, S = !!(a.title || e.title != null), x = !!(a.subtitle || e.subtitle != null), k = S || x, A = !!(a.append || e.appendAvatar || e.appendIcon), T = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), j = k || T || A, F = !!(a.text || e.text != null);
      return je(E(p, J({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": y
        }, i.value, l.value, r.value, u.value, d.value, f.value, m.value, g.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: y && b.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, b.linkProps), {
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
          }, a.image) : E(ko, {
            key: "image-img",
            cover: !0,
            src: e.image
          }, null)]), E(Io, {
            name: "v-card",
            active: !!e.loading,
            color: typeof e.loading == "boolean" ? void 0 : e.loading
          }, {
            default: a.loader
          }), j && E(Rf, {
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
          }), F && E(hs, {
            key: "text"
          }, {
            default: () => {
              var P;
              return [((P = a.text) == null ? void 0 : P.call(a)) ?? e.text];
            }
          }), (w = a.default) == null ? void 0 : w.call(a), a.actions && E(Bf, null, {
            default: a.actions
          }), $n(y, "v-card")];
        }
      }), [[it, y && e.ripple]]);
    }), {};
  }
}), $f = U({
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
}, "VColorPickerCanvas"), Hf = Ct({
  name: "VColorPickerCanvas",
  props: $f(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = le(!1), i = q(), l = le(parseFloat(e.width)), r = le(parseFloat(e.height)), o = q({
      x: 0,
      y: 0
    }), s = _({
      get: () => o.value,
      set(b) {
        var p, S;
        if (!i.value) return;
        const {
          x: h,
          y
        } = b;
        o.value = b, n("update:color", {
          h: ((p = e.color) == null ? void 0 : p.h) ?? 0,
          s: Ue(h, 0, l.value) / l.value,
          v: 1 - Ue(y, 0, r.value) / r.value,
          a: ((S = e.color) == null ? void 0 : S.a) ?? 1
        });
      }
    }), u = _(() => {
      const {
        x: b,
        y: h
      } = s.value, y = parseInt(e.dotSize, 10) / 2;
      return {
        width: ne(e.dotSize),
        height: ne(e.dotSize),
        transform: `translate(${ne(b - y)}, ${ne(h - y)})`
      };
    }), {
      resizeRef: c
    } = mn((b) => {
      var p;
      if (!((p = c.el) != null && p.offsetParent)) return;
      const {
        width: h,
        height: y
      } = b[0].contentRect;
      l.value = h, r.value = y;
    });
    function d(b, h, y) {
      const {
        left: p,
        top: S,
        width: x,
        height: k
      } = y;
      s.value = {
        x: Ue(b - p, 0, x),
        y: Ue(h - S, 0, k)
      };
    }
    function f(b) {
      b.type === "mousedown" && b.preventDefault(), !e.disabled && (v(b), window.addEventListener("mousemove", v), window.addEventListener("mouseup", m), window.addEventListener("touchmove", v), window.addEventListener("touchend", m));
    }
    function v(b) {
      if (e.disabled || !i.value) return;
      a.value = !0;
      const h = Eu(b);
      d(h.clientX, h.clientY, i.value.getBoundingClientRect());
    }
    function m() {
      window.removeEventListener("mousemove", v), window.removeEventListener("mouseup", m), window.removeEventListener("touchmove", v), window.removeEventListener("touchend", m);
    }
    function g() {
      var S;
      if (!i.value) return;
      const b = i.value, h = b.getContext("2d");
      if (!h) return;
      const y = h.createLinearGradient(0, 0, b.width, 0);
      y.addColorStop(0, "hsla(0, 0%, 100%, 1)"), y.addColorStop(1, `hsla(${((S = e.color) == null ? void 0 : S.h) ?? 0}, 100%, 50%, 1)`), h.fillStyle = y, h.fillRect(0, 0, b.width, b.height);
      const p = h.createLinearGradient(0, 0, 0, b.height);
      p.addColorStop(0, "hsla(0, 0%, 0%, 0)"), p.addColorStop(1, "hsla(0, 0%, 0%, 1)"), h.fillStyle = p, h.fillRect(0, 0, b.width, b.height);
    }
    return re(() => {
      var b;
      return (b = e.color) == null ? void 0 : b.h;
    }, g, {
      immediate: !0
    }), re(() => [l.value, r.value], (b, h) => {
      g(), o.value = {
        x: s.value.x * b[0] / h[0],
        y: s.value.y * b[1] / h[1]
      };
    }, {
      flush: "post"
    }), re(() => e.color, () => {
      if (a.value) {
        a.value = !1;
        return;
      }
      o.value = e.color ? {
        x: e.color.s * l.value,
        y: (1 - e.color.v) * r.value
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
      width: l.value,
      height: r.value
    }, null), e.color && C("div", {
      class: G(["v-color-picker-canvas__dot", {
        "v-color-picker-canvas__dot--disabled": e.disabled
      }]),
      style: te(u.value)
    }, null)])), {};
  }
});
function Uf(e, t) {
  if (t) {
    const {
      a: n,
      ...a
    } = e;
    return a;
  }
  return e;
}
function Gf(e, t) {
  if (t == null || typeof t == "string") {
    const n = e.a !== 1;
    if (t != null && t.startsWith("rgb(")) {
      const {
        r: i,
        g: l,
        b: r,
        a: o
      } = bt(e);
      return `rgb(${i} ${l} ${r}` + (n ? ` / ${o})` : ")");
    } else if (t != null && t.startsWith("hsl(")) {
      const {
        h: i,
        s: l,
        l: r,
        a: o
      } = ci(e);
      return `hsl(${i} ${Math.round(l * 100)} ${Math.round(r * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = co(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Qt(t, ["r", "g", "b"]) ? n = bt(e) : Qt(t, ["h", "s", "l"]) ? n = ci(e) : Qt(t, ["h", "s", "v"]) && (n = e), Uf(n, !Qt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const vn = {
  h: 0,
  s: 0,
  v: 0,
  a: 1
}, pi = {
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
  from: Dn
};
var Fr;
const jf = {
  ...pi,
  inputs: (Fr = pi.inputs) == null ? void 0 : Fr.slice(0, 3)
}, wi = {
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
  to: ci,
  from: Yi
}, zf = {
  ...wi,
  inputs: wi.inputs.slice(0, 3)
}, ms = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: co,
  from: Xu
}, Wf = {
  ...ms,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, en = {
  rgb: jf,
  rgba: pi,
  hsl: zf,
  hsla: wi,
  hex: Wf,
  hexa: ms
}, qf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return C("div", {
    class: "v-color-picker-edit__input"
  }, [C("input", Gr(jr(n)), null), C("span", null, [t])]);
}, Xf = U({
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
}, "VColorPickerEdit"), Yf = Ct({
  name: "VColorPickerEdit",
  props: Xf(),
  emits: {
    "update:color": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = _(() => e.modes.map((l) => ({
      ...en[l],
      name: l
    }))), i = _(() => {
      var o;
      const l = a.value.find((s) => s.name === e.mode);
      if (!l) return [];
      const r = e.color ? l.to(e.color) : null;
      return (o = l.inputs) == null ? void 0 : o.map((s) => {
        let {
          getValue: u,
          getColor: c,
          ...d
        } = s;
        return {
          ...l.inputProps,
          ...d,
          disabled: e.disabled,
          value: r && u(r),
          onChange: (f) => {
            const v = f.target;
            v && n("update:color", l.from(c(r ?? l.to(vn), v.value)));
          }
        };
      });
    });
    return ae(() => {
      var l;
      return C("div", {
        class: G(["v-color-picker-edit", e.class]),
        style: te(e.style)
      }, [(l = i.value) == null ? void 0 : l.map((r) => E(qf, r, null)), a.value.length > 1 && E(mt, {
        icon: "$unfold",
        size: "x-small",
        variant: "plain",
        onClick: () => {
          const r = a.value.findIndex((o) => o.name === e.mode);
          n("update:mode", a.value[(r + 1) % a.value.length].name);
        }
      }, null)]);
    }), {};
  }
}), ml = Symbol.for("vuetify:v-slider");
function Kf(e, t, n) {
  const a = n === "vertical", i = t.getBoundingClientRect(), l = "touches" in e ? e.touches[0] : e;
  return a ? l.clientY - (i.top + i.height / 2) : l.clientX - (i.left + i.width / 2);
}
function Zf(e, t) {
  return "touches" in e && e.touches.length ? e.touches[0][t] : "changedTouches" in e && e.changedTouches.length ? e.changedTouches[0][t] : e[t];
}
const Qf = U({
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
}, "Slider"), Jf = (e) => {
  const t = _(() => parseFloat(e.min)), n = _(() => parseFloat(e.max)), a = _(() => Number(e.step) > 0 ? parseFloat(e.step) : 0), i = _(() => Math.max(_l(a.value), _l(t.value)));
  function l(r) {
    if (r = parseFloat(r), a.value <= 0) return r;
    const o = Ue(r, t.value, n.value), s = t.value % a.value;
    let u = Math.round((o - s) / a.value) * a.value + s;
    return o > u && u + a.value > n.value && (u = n.value), parseFloat(Math.min(u, n.value).toFixed(i.value));
  }
  return {
    min: t,
    max: n,
    step: a,
    decimals: i,
    roundValue: l
  };
}, ev = (e) => {
  let {
    props: t,
    steps: n,
    onSliderStart: a,
    onSliderMove: i,
    onSliderEnd: l,
    getActiveThumb: r
  } = e;
  const {
    isRtl: o
  } = rt(), s = R(() => t.reverse), u = _(() => t.direction === "vertical"), c = _(() => u.value !== s.value), {
    min: d,
    max: f,
    step: v,
    decimals: m,
    roundValue: g
  } = n, b = _(() => parseInt(t.thumbSize, 10)), h = _(() => parseInt(t.tickSize, 10)), y = _(() => parseInt(t.trackSize, 10)), p = _(() => (f.value - d.value) / v.value), S = R(() => t.disabled), x = _(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = _(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), A = _(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), T = le(!1), N = le(0), j = q(), F = q();
  function w(W) {
    var qn;
    const z = (qn = j.value) == null ? void 0 : qn.$el;
    if (!z) return;
    const ue = t.direction === "vertical", he = ue ? "top" : "left", Ve = ue ? "height" : "width", _e = ue ? "clientY" : "clientX", {
      [he]: me,
      [Ve]: Kt
    } = z.getBoundingClientRect(), Wn = Zf(W, _e);
    let kn = Ue((Wn - me - N.value) / Kt) || 0;
    return (ue ? c.value : c.value !== o.value) && (kn = 1 - kn), g(d.value + kn * (f.value - d.value));
  }
  const P = (W) => {
    const z = w(W);
    z != null && l({
      value: z
    }), T.value = !1, N.value = 0;
  }, I = (W) => {
    const z = w(W);
    F.value = r(W), F.value && (T.value = !0, F.value.contains(W.target) ? N.value = Kf(W, F.value, t.direction) : (N.value = 0, z != null && i({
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
  }, L = R(() => t.showTicks), $ = _(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((W) => ({
    value: W,
    position: O(W),
    label: W.toString()
  })) : Object.keys(t.ticks).map((W) => ({
    value: parseFloat(W),
    position: O(parseFloat(W)),
    label: t.ticks[W]
  })) : p.value !== 1 / 0 ? Wi(p.value + 1).map((W) => {
    const z = d.value + W * v.value;
    return {
      value: z,
      position: O(z)
    };
  }) : [] : []), K = _(() => $.value.some((W) => {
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
    thumbSize: b,
    thumbColor: x,
    thumbLabel: R(() => t.thumbLabel),
    ticks: R(() => t.ticks),
    tickSize: h,
    trackColor: k,
    trackContainerRef: j,
    trackFillColor: A,
    trackSize: y,
    vertical: u
  };
  return tt(ml, X), X;
}, tv = U({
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
}, "VSliderThumb"), nv = ee()({
  name: "VSliderThumb",
  directives: {
    vRipple: it
  },
  props: tv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n,
      emit: a
    } = t;
    const i = Be(ml), {
      isRtl: l,
      rtlClasses: r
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
      vertical: b,
      readonly: h,
      elevation: y,
      mousePressed: p,
      decimals: S,
      indexFromEnd: x
    } = i, k = _(() => d.value ? void 0 : y.value), {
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
    } = Su, oe = [j, F, w, P, I, V, M, Z], ve = _(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function B(L, $) {
      if (!oe.includes(L.key)) return;
      L.preventDefault();
      const K = c.value || 0.1, X = (s.value - o.value) / K;
      if ([I, V, M, Z].includes(L.key)) {
        const z = (b.value ? [l.value ? I : V, g.value ? M : Z] : x.value !== l.value ? [I, Z] : [V, Z]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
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
      const L = ne(x.value ? 100 - e.position : e.position, "%");
      return C("div", {
        class: G(["v-slider-thumb", {
          "v-slider-thumb--focused": e.focused,
          "v-slider-thumb--pressed": e.focused && p.value
        }, e.class, r.value]),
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
      }]]), E(sc, {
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
}), av = U({
  start: {
    type: Number,
    required: !0
  },
  stop: {
    type: Number,
    required: !0
  },
  ...de()
}, "VSliderTrack"), iv = ee()({
  name: "VSliderTrack",
  props: av(),
  emits: {},
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Be(ml);
    if (!a) throw new Error("[Vuetify] v-slider-track must be inside v-slider or v-range-slider");
    const {
      color: i,
      parsedTicks: l,
      rounded: r,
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
      roundedClasses: b
    } = st(r), {
      backgroundColorClasses: h,
      backgroundColorStyles: y
    } = et(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: S
    } = et(u), x = _(() => `inset-${f.value ? "block" : "inline"}-${g.value ? "end" : "start"}`), k = _(() => f.value ? "height" : "width"), A = _(() => ({
      [x.value]: "0%",
      [k.value]: "100%"
    })), T = _(() => e.stop - e.start), N = _(() => ({
      [x.value]: ne(e.start, "%"),
      [k.value]: ne(T.value, "%")
    })), j = _(() => o.value ? (f.value ? l.value.slice().reverse() : l.value).map((w, P) => {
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
          [x.value]: I
        }
      }, [(w.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((V = n["tick-label"]) == null ? void 0 : V.call(n, {
        tick: w,
        index: P
      })) ?? w.label])]);
    }) : []);
    return ae(() => C("div", {
      class: G(["v-slider-track", b.value, e.class]),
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
        ...y.value
      }
    }, null), o.value && C("div", {
      class: G(["v-slider-track__ticks", {
        "v-slider-track__ticks--always-show": o.value === "always"
      }])
    }, [j.value])])), {};
  }
}), lv = U({
  ...rl(),
  ...Qf(),
  ...sl(),
  modelValue: {
    type: [Number, String],
    default: 0
  }
}, "VSlider"), cr = ee()({
  name: "VSlider",
  props: lv(),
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
      rtlClasses: l
    } = rt(), r = Jf(e), o = Ae(e, "modelValue", void 0, (k) => r.roundValue(k ?? r.min.value)), {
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
    } = ev({
      props: e,
      steps: r,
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
      isFocused: y,
      focus: p,
      blur: S
    } = ol(e), x = _(() => g(o.value));
    return ae(() => {
      const k = In.filterProps(e), A = !!(e.label || n.label || n.prepend);
      return E(In, J({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || b.value,
          "v-slider--focused": y.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, l.value, e.class],
        style: e.style
      }, k, {
        focused: y.value
      }), {
        ...n,
        prepend: A ? (T) => {
          var N, j;
          return C(we, null, [((N = n.label) == null ? void 0 : N.call(n, T)) ?? (e.label ? E(ll, {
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
          }, null), E(iv, {
            ref: m,
            start: 0,
            stop: x.value
          }, {
            "tick-label": n["tick-label"]
          }), E(nv, {
            ref: i,
            "aria-describedby": j.value,
            focused: y.value,
            min: s.value,
            max: u.value,
            modelValue: o.value,
            "onUpdate:modelValue": (F) => o.value = F,
            position: x.value,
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
}), rv = U({
  color: {
    type: Object
  },
  disabled: Boolean,
  hideAlpha: Boolean,
  ...de()
}, "VColorPickerPreview"), ov = Ct({
  name: "VColorPickerPreview",
  props: rv(),
  emits: {
    "update:color": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = new AbortController();
    ji(() => a.abort());
    async function i() {
      if (!bl || e.disabled) return;
      const l = new window.EyeDropper();
      try {
        const r = await l.open({
          signal: a.signal
        }), o = Dn(Bt(r.sRGBHex));
        n("update:color", {
          ...e.color ?? vn,
          ...o
        });
      } catch {
      }
    }
    return ae(() => {
      var l, r;
      return C("div", {
        class: G(["v-color-picker-preview", {
          "v-color-picker-preview--hide-alpha": e.hideAlpha
        }, e.class]),
        style: te(e.style)
      }, [bl && C("div", {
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
          background: so(e.color ?? vn)
        }
      }, null)]), C("div", {
        class: "v-color-picker-preview__sliders"
      }, [E(cr, {
        class: "v-color-picker-preview__track v-color-picker-preview__hue",
        modelValue: (l = e.color) == null ? void 0 : l.h,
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
      }, null), !e.hideAlpha && E(cr, {
        class: "v-color-picker-preview__track v-color-picker-preview__alpha",
        modelValue: ((r = e.color) == null ? void 0 : r.a) ?? 1,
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
}), sv = {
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
}, uv = {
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
}, cv = {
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
}, dv = {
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
}, fv = {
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
}, vv = {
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
}, hv = {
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
}, mv = {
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
}, gv = {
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
}, yv = {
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
}, bv = {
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
}, pv = {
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
}, wv = {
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
}, Sv = {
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
}, kv = {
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
}, Cv = {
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
}, _v = {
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
}, xv = {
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
}, Ev = {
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
}, Pv = {
  black: "#000000",
  white: "#ffffff",
  transparent: "#ffffff00"
}, Av = {
  red: sv,
  pink: uv,
  purple: cv,
  deepPurple: dv,
  indigo: fv,
  blue: vv,
  lightBlue: hv,
  cyan: mv,
  teal: gv,
  green: yv,
  lightGreen: bv,
  lime: pv,
  yellow: wv,
  amber: Sv,
  orange: kv,
  deepOrange: Cv,
  brown: _v,
  blueGrey: xv,
  grey: Ev,
  shades: Pv
}, Tv = U({
  swatches: {
    type: Array,
    default: () => Iv(Av)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...de()
}, "VColorPickerSwatches");
function Iv(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Bv = Ct({
  name: "VColorPickerSwatches",
  props: Tv(),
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
      const l = Bt(i), r = Dn(l), o = oo(l);
      return C("div", {
        class: "v-color-picker-swatches__color",
        onClick: () => r && n("update:color", r)
      }, [C("div", {
        style: {
          background: o
        }
      }, [e.color && dt(e.color, r) ? E(Ce, {
        size: "x-small",
        icon: "$success",
        color: Ku(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Vv = xa("v-picker-title"), gs = U({
  color: String,
  ...Wt(),
  ...de(),
  ..._t(),
  ...Dt(),
  ...Pa(),
  ...al(),
  ...ot(),
  ...He(),
  ...Me()
}, "VSheet"), Si = ee()({
  name: "VSheet",
  props: gs(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      backgroundColorClasses: i,
      backgroundColorStyles: l
    } = et(() => e.color), {
      borderClasses: r
    } = qt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Mt(e), {
      locationStyles: u
    } = Aa(e), {
      positionClasses: c
    } = il(e), {
      roundedClasses: d
    } = st(e);
    return ae(() => E(e.tag, {
      class: G(["v-sheet", a.value, i.value, r.value, s.value, c.value, d.value, e.class]),
      style: te([l.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), ys = U({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...gs()
}, "VPicker"), dr = ee()({
  name: "VPicker",
  props: ys(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = et(() => e.color);
    return ae(() => {
      const l = Si.filterProps(e), r = !!(e.title || n.title);
      return E(Si, J(l, {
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
          }, [r && E(Vv, {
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
}), Ov = Symbol.for("vuetify:date-options");
function Lv(e, t, n) {
  const a = e.getDiff(e.endOfDay(n ?? t), e.startOfDay(t), "days"), i = [t];
  for (let l = 1; l < a; l++) {
    const r = e.addDays(t, l);
    i.push(r);
  }
  return n && i.push(e.endOfDay(n)), i;
}
function Nv(e, t) {
  const n = tn(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return re(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Va() {
  const e = Be(Ov);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Mn();
  return Nv(e, t);
}
const Rv = U({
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
  ...ys({
    hideHeader: !0
  })
}, "VColorPicker"), Dv = Ct({
  name: "VColorPicker",
  props: Rv(),
  emits: {
    "update:modelValue": (e) => !0,
    "update:mode": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "mode"), i = q(null), l = Ae(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = Dn(Bt(c));
      } catch (f) {
        return Gt(f), null;
      }
      return d;
    }, (c) => c ? Gf(c, e.modelValue) : null), r = _(() => l.value ? {
      ...l.value,
      h: i.value ?? l.value.h
    } : null), {
      rtlClasses: o
    } = rt();
    let s = !0;
    re(l, (c) => {
      if (!s) {
        s = !0;
        return;
      }
      c && (i.value = c.h);
    }, {
      immediate: !0
    });
    const u = (c) => {
      s = !1, i.value = c.h, l.value = c;
    };
    return pn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), rn({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ae(() => {
      const c = dr.filterProps(e);
      return E(dr, J(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": so({
            ...r.value ?? vn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => C(we, null, [!e.hideCanvas && E(Hf, {
          key: "canvas",
          color: r.value,
          "onUpdate:color": u,
          disabled: e.disabled,
          dotSize: e.dotSize,
          width: e.width,
          height: e.canvasHeight
        }, null), (!e.hideSliders || !e.hideInputs) && C("div", {
          key: "controls",
          class: "v-color-picker__controls"
        }, [!e.hideSliders && E(ov, {
          key: "preview",
          color: r.value,
          "onUpdate:color": u,
          hideAlpha: !a.value.endsWith("a"),
          disabled: e.disabled
        }, null), !e.hideInputs && E(Yf, {
          key: "edit",
          modes: e.modes,
          mode: a.value,
          "onUpdate:mode": (d) => a.value = d,
          color: r.value,
          "onUpdate:color": u,
          disabled: e.disabled
        }, null)]), e.showSwatches && E(Bv, {
          key: "swatches",
          color: r.value,
          "onUpdate:color": u,
          maxHeight: e.swatchesMaxHeight,
          swatches: e.swatches,
          disabled: e.disabled
        }, null)])
      });
    }), {};
  }
}), Mv = xa("v-spacer", "div", "VSpacer"), Fv = U({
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
function $v(e) {
  const t = Va(), n = Ae(e, "modelValue", [], (v) => Je(v).map((m) => t.date(m))), a = _(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Ae(e, "year", void 0, (v) => {
    const m = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), m));
  }, (v) => t.getYear(v)), l = Ae(e, "month", void 0, (v) => {
    const m = v != null ? Number(v) : t.getMonth(a.value), g = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(g, m);
  }, (v) => t.getMonth(v)), r = _(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((m) => (m + v) % 7);
  }), o = _(() => {
    const v = t.getWeekArray(l.value, e.firstDayOfWeek), m = v.flat(), g = 6 * 7;
    if (e.weeksInMonth === "static" && m.length < g) {
      const b = m[m.length - 1];
      let h = [];
      for (let y = 1; y <= g - m.length; y++)
        h.push(t.addDays(b, y)), y % 7 === 0 && (v.push(h), h = []);
    }
    return v;
  });
  function s(v, m) {
    return v.filter((g) => r.value.includes(t.toJsDate(g).getDay())).map((g, b) => {
      const h = t.toISO(g), y = !t.isSameMonth(g, l.value), p = t.isSameDay(g, t.startOfMonth(l.value)), S = t.isSameDay(g, t.endOfMonth(l.value)), x = t.isSameDay(g, l.value);
      return {
        date: g,
        formatted: t.format(g, "keyboardDate"),
        isAdjacent: y,
        isDisabled: f(g),
        isEnd: S,
        isHidden: y && !e.showAdjacentMonths,
        isSame: x,
        isSelected: n.value.some((k) => t.isSameDay(g, k)),
        isStart: p,
        isToday: t.isSameDay(g, m),
        isWeekEnd: b % 7 === 6,
        isWeekStart: b % 7 === 0,
        isoDate: h,
        localized: t.format(g, "dayOfMonth"),
        month: t.getMonth(g),
        year: t.getYear(g)
      };
    });
  }
  const u = _(() => {
    const v = t.startOfWeek(a.value, e.firstDayOfWeek), m = [];
    for (let b = 0; b <= 6; b++)
      m.push(t.addDays(v, b));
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
    weekDays: r,
    weekNumbers: d
  };
}
const Hv = U({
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
  ...zt(Fv(), ["displayValue"])
}, "VDatePickerMonth"), Uv = ee()({
  name: "VDatePickerMonth",
  props: Hv(),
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
      daysInMonth: l,
      model: r,
      weekNumbers: o
    } = $v(e), s = Va(), u = le(), c = le(), d = le(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && r.value.length > 0 && (u.value = r.value[0], r.value.length > 1 && (c.value = r.value[r.value.length - 1]));
    const v = _(() => {
      const h = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return r.value.length >= h;
    });
    re(l, (h, y) => {
      y && (d.value = s.isBefore(h[0].date, y[0].date));
    });
    function m(h) {
      const y = s.startOfDay(h);
      if (r.value.length === 0 ? u.value = void 0 : r.value.length === 1 && (u.value = r.value[0], c.value = void 0), !u.value)
        u.value = y, r.value = [u.value];
      else if (c.value)
        u.value = h, c.value = void 0, r.value = [u.value];
      else {
        if (s.isSameDay(y, u.value)) {
          u.value = void 0, r.value = [];
          return;
        } else s.isBefore(y, u.value) ? (c.value = s.endOfDay(u.value), u.value = y) : c.value = s.endOfDay(y);
        r.value = Lv(s, u.value, c.value);
      }
    }
    function g(h) {
      const y = r.value.findIndex((p) => s.isSameDay(p, h));
      if (y === -1)
        r.value = [...r.value, h];
      else {
        const p = [...r.value];
        p.splice(y, 1), r.value = p;
      }
    }
    function b(h) {
      e.multiple === "range" ? m(h) : e.multiple ? g(h) : r.value = [h];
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
          key: (h = l.value[0].date) == null ? void 0 : h.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((y) => C("div", {
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [y])), l.value.map((y, p) => {
          var x;
          const S = {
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
          return v.value && !y.isSelected && (y.isDisabled = !0), C("div", {
            class: G(["v-date-picker-month__day", {
              "v-date-picker-month__day--adjacent": y.isAdjacent,
              "v-date-picker-month__day--hide-adjacent": y.isHidden,
              "v-date-picker-month__day--selected": y.isSelected,
              "v-date-picker-month__day--week-end": y.isWeekEnd,
              "v-date-picker-month__day--week-start": y.isWeekStart
            }]),
            "data-v-date": y.isDisabled ? void 0 : y.isoDate
          }, [(e.showAdjacentMonths || !y.isAdjacent) && (((x = a.day) == null ? void 0 : x.call(a, S)) ?? E(mt, S.props, null))]);
        })])];
      }
    })]));
  }
}), Gv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  year: Number,
  allowedMonths: [Array, Function]
}, "VDatePickerMonths"), jv = ee()({
  name: "VDatePickerMonths",
  props: Gv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), l = Ae(e, "modelValue"), r = _(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), Wi(12).map((u) => {
        const c = i.format(s, "monthShort"), d = !!(!o(u) || e.min && i.isAfter(i.startOfMonth(i.date(e.min)), s) || e.max && i.isAfter(s, i.startOfMonth(i.date(e.max))));
        return s = i.getNextMonth(s), {
          isDisabled: d,
          text: c,
          value: u
        };
      });
    });
    vt(() => {
      l.value = l.value ?? i.getMonth(i.date());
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
    }, [r.value.map((s, u) => {
      var f;
      const c = {
        active: l.value === u,
        color: l.value === u ? e.color : void 0,
        disabled: s.isDisabled,
        rounded: !0,
        text: s.text,
        variant: l.value === s.value ? "flat" : "text",
        onClick: () => d(u)
      };
      function d(v) {
        if (l.value === v) {
          n("update:modelValue", l.value);
          return;
        }
        l.value = v;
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
}), zv = U({
  color: String,
  height: [String, Number],
  min: null,
  max: null,
  modelValue: Number,
  allowedYears: [Array, Function]
}, "VDatePickerYears"), Wv = ee()({
  name: "VDatePickerYears",
  props: zv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n,
      slots: a
    } = t;
    const i = Va(), l = Ae(e, "modelValue"), r = _(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), Wi(d - c + 1, c).map((v) => {
        const m = i.format(f, "year");
        return f = i.setYear(f, i.getYear(f) + 1), {
          text: m,
          value: v,
          isDisabled: !s(v)
        };
      });
    });
    vt(() => {
      l.value = l.value ?? i.getYear(i.date());
    });
    const o = ua();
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
    }, [r.value.map((u, c) => {
      var f;
      const d = {
        ref: l.value === u.value ? o : void 0,
        active: l.value === u.value,
        color: l.value === u.value ? e.color : void 0,
        rounded: !0,
        text: u.text,
        disabled: u.isDisabled,
        variant: l.value === u.value ? "flat" : "text",
        onClick: () => {
          if (l.value === u.value) {
            n("update:modelValue", l.value);
            return;
          }
          l.value = u.value;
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
}), qv = {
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
function Xv(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
  return C("div", {
    class: G(["v-skeleton-loader__bone", `v-skeleton-loader__${e}`])
  }, [t]);
}
function fr(e) {
  const [t, n] = e.split("@");
  return Array.from({
    length: n
  }).map(() => Oa(t));
}
function Oa(e) {
  let t = [];
  if (!e) return t;
  const n = qv[e];
  if (e !== n) {
    if (e.includes(",")) return vr(e);
    if (e.includes("@")) return fr(e);
    n.includes(",") ? t = vr(n) : n.includes("@") ? t = fr(n) : n && t.push(Oa(n));
  }
  return [Xv(e, t)];
}
function vr(e) {
  return e.replace(/\s/g, "").split(",").map(Oa);
}
const Yv = U({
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
}, "VSkeletonLoader"), Kv = ee()({
  name: "VSkeletonLoader",
  props: Yv(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = et(() => e.color), {
      dimensionStyles: l
    } = xt(e), {
      elevationClasses: r
    } = Mt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Mn(), u = _(() => Oa(Je(e.type).join(",")));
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
        }, o.value, a.value, r.value],
        style: [i.value, c ? l.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Zv = U({
  id: String,
  interactive: Boolean,
  text: String,
  ...zt(hl({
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
}, "VTooltip"), Qv = ee()({
  name: "VTooltip",
  props: Zv(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Ae(e, "modelValue"), {
      scopeId: i
    } = vl(), l = Rt(), r = R(() => e.id || `v-tooltip-${l}`), o = q(), s = _(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = _(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = _(() => J({
      "aria-describedby": r.value
    }, e.activatorProps));
    return ae(() => {
      const f = ga.filterProps(e);
      return E(ga, J({
        ref: o,
        class: ["v-tooltip", {
          "v-tooltip--interactive": e.interactive
        }, e.class],
        style: e.style,
        id: r.value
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
          var b;
          for (var v = arguments.length, m = new Array(v), g = 0; g < v; g++)
            m[g] = arguments[g];
          return ((b = n.default) == null ? void 0 : b.call(n, ...m)) ?? e.text;
        }
      });
    }), Ba({}, o);
  }
}), Jv = { class: "d-flex" }, eh = { class: "gs-alert-bar__content" }, th = { class: "gs-alert-bar__icon" }, nh = { class: "d-flex flex-column" }, ah = ["innerHTML"], ih = ["innerHTML"], lh = /* @__PURE__ */ Pe({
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
    return (a, i) => (H(), Y("div", {
      class: G(n.value),
      role: "alert"
    }, [
      C("div", Jv, [
        C("div", eh, [
          C("div", th, [
            E(pe(Ce), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", nh, [
            e.title ? (H(), Y("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, ah)) : ye("", !0),
            C("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, ih)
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
}, rh = /* @__PURE__ */ Oe(lh, [["__scopeId", "data-v-5fb92636"]]), oh = {
  key: 1,
  class: "text"
}, sh = /* @__PURE__ */ Pe({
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
    ]), l = _(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (r, o) => je((H(), Te(wn(n.value), {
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
        r.$slots.default ? (H(), Y("span", oh, [
          xe(r.$slots, "default", {}, void 0, !0)
        ])) : ye("", !0),
        t.loading ? (H(), Te(pe(To), {
          key: 2,
          size: l.value,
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
}), uh = /* @__PURE__ */ Oe(sh, [["__scopeId", "data-v-c9c252f8"]]);
var ch = Object.defineProperty, dh = Object.defineProperties, fh = Object.getOwnPropertyDescriptors, ya = Object.getOwnPropertySymbols, bs = Object.prototype.hasOwnProperty, ps = Object.prototype.propertyIsEnumerable, hr = (e, t, n) => t in e ? ch(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    bs.call(t, n) && hr(e, n, t[n]);
  if (ya)
    for (var n of ya(t))
      ps.call(t, n) && hr(e, n, t[n]);
  return e;
}, vh = (e, t) => dh(e, fh(t)), ws = (e, t) => {
  var n = {};
  for (var a in e)
    bs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ya)
    for (var a of ya(e))
      t.indexOf(a) < 0 && ps.call(e, a) && (n[a] = e[a]);
  return n;
}, mr;
function hh(e, t) {
  for (var n = 0; n < t.length; n++) {
    const a = t[n];
    if (typeof a != "string" && !Array.isArray(a)) {
      for (const i in a)
        if (i !== "default" && !(i in e)) {
          const l = Object.getOwnPropertyDescriptor(a, i);
          l && Object.defineProperty(e, i, l.get ? l : {
            enumerable: !0,
            get: () => a[i]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function La(e) {
  return !!(e && typeof e.then == "function");
}
function ta(e, t) {
  return La(e) ? Promise.resolve(e).then(t) : t(e);
}
function Ka(e, t, n) {
  function a(i) {
    const l = t(i);
    throw e.emit(l), console.error(l), l;
  }
  try {
    const i = n();
    return La(i) ? i.catch(a) : i;
  } catch (i) {
    a(i);
  }
}
function gr(e) {
  const t = (Array.isArray(e) ? e : [e]).map((l) => `'${l}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function mh(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Ss(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ut(e) {
  return Ss(e) || [];
}
function gh(e, t) {
  return mh(t) ? ut(t == null ? void 0 : t[e]) : ut(t);
}
function ki(e) {
  return Array.from(new Set(e));
}
function ks(e) {
  return e && e.replace(/\/+$/, "");
}
function yh(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const bh = (e, t) => fetch(e, t);
function ph(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Cs = (e = bh) => (t, n) => {
  let a = ph(n == null ? void 0 : n.headers);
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
function wh(e, t, n) {
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  function l(s) {
    const u = new Set(t());
    i.forEach((c) => {
      (s === void 0 || (s == null ? void 0 : s.findIndex((f) => u.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let r = [];
  function o() {
    if (r.length === 0)
      return;
    const s = r;
    r = [], a.forEach((d) => {
      d({ value: void 0 });
    });
    let u = /* @__PURE__ */ new Set();
    s.forEach((d) => {
      d === void 0 ? u = void 0 : u !== void 0 && d.forEach((f) => u.add(f));
    });
    const c = u ? Array.from(u.keys()) : void 0;
    l(c);
  }
  return Object.freeze({
    emit(s, u) {
      e() && (r.push(s), u ? setTimeout(o, 0) : o());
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
function Sh(e, t) {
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
    onUpdate: wh(a, e, t),
    onPermanentChange: At(a),
    onError: At(a),
    setEmitterActive(l) {
      n = l;
    },
    on: (l, r) => {
      switch (l) {
        case "pendingLanguage":
          return i.onPendingLanguageChange.listen(r);
        case "language":
          return i.onLanguageChange.listen(r);
        case "loading":
          return i.onLoadingChange.listen(r);
        case "fetching":
          return i.onFetchingChange.listen(r);
        case "initialLoad":
          return i.onInitialLoaded.listen(r);
        case "running":
          return i.onRunningChange.listen(r);
        case "cache":
          return i.onCacheChange.listen(r);
        case "update":
          return i.onUpdate.listen(r);
        case "permanentChange":
          return i.onPermanentChange.listen(r);
        case "error":
          return i.onError.listen(r);
      }
    }
  });
  return i.onInitialLoaded.listen(() => i.onUpdate.emit()), i.onLanguageChange.listen(() => i.onUpdate.emit()), i.onCacheChange.listen(({ value: l }) => i.onUpdate.emit([l.namespace], !0)), i;
}
class yr extends Error {
  constructor(t, n, a = !1) {
    const { language: i, namespace: l } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${l && ` and "${l}"`}`), this.cause = n, this.isDev = a, this.name = "RecordFetchError", this.language = i, this.namespace = l;
  }
}
class kh extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class br extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const _s = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        _s(a).forEach((i, l) => {
          t.set(n + "." + l, i);
        });
        return;
      }
      t.set(n, a);
    }
  }), t;
}, En = (e) => {
  const [t, ...n] = e.split(":"), a = n.join(":");
  return { language: t, namespace: a || "" };
}, Tt = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Ch(e, t, n, a, i, l, r) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(g, b, h) {
    const y = Tt(g);
    s.set(y, {
      data: _s(b),
      version: h
    }), e.onCacheChange.emit(g);
  }
  async function f(g) {
    function b(p) {
      const S = new yr(g, p);
      throw e.onError.emit(S), console.error(S), S;
    }
    const h = t(g);
    if (La(h)) {
      const p = await h.catch(b);
      if (p !== void 0)
        return p;
    }
    const y = u[Tt(g)];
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
        const p = new yr(g, y, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(g)), h;
  }
  const m = Object.freeze({
    addStaticData(g) {
      g && (u = Object.assign(Object.assign({}, u), g), Object.entries(g).forEach(([b, h]) => {
        if (typeof h != "function") {
          const y = En(b), p = s.get(b);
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
      const h = s.get(Tt(g));
      return h && b ? h.version === c : !!h;
    },
    getRecord(g) {
      var b;
      return (b = s.get(Tt(a(g)))) === null || b === void 0 ? void 0 : b.data;
    },
    getTranslation(g, b) {
      var h;
      return (h = s.get(Tt(g))) === null || h === void 0 ? void 0 : h.data.get(b);
    },
    getTranslationNs(g, b, h) {
      var y;
      for (const p of g)
        for (const S of b) {
          const x = (y = s.get(Tt({ language: S, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(h);
          if (x != null)
            return [p];
        }
      return ki(g);
    },
    getTranslationFallback(g, b, h) {
      var y;
      for (const p of g)
        for (const S of b) {
          const x = (y = s.get(Tt({ language: S, namespace: p }))) === null || y === void 0 ? void 0 : y.data.get(h);
          if (x != null)
            return x;
        }
    },
    changeTranslation(g, b, h) {
      var y;
      const p = (y = s.get(Tt(g))) === null || y === void 0 ? void 0 : y.data;
      p == null || p.set(b, h), e.onCacheChange.emit(Object.assign(Object.assign({}, g), { key: b }));
    },
    isFetching(g) {
      if (i())
        return !0;
      if (g === void 0)
        return o.size > 0;
      const b = ut(g);
      return !!Array.from(o.keys()).find((h) => b.includes(En(h).namespace));
    },
    isLoading(g, b) {
      const h = ut(b);
      return !!(i() || Array.from(o.keys()).find((y) => {
        const p = En(y);
        return (!h.length || h.includes(p.namespace)) && !m.exists({
          namespace: p.namespace,
          language: g
        });
      }));
    },
    async loadRecords(g, b) {
      const h = g.map((p) => {
        const S = a(p), x = Tt(S), k = o.get(x);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: S,
            cacheKey: x
          };
        const A = v(S, b) || Promise.resolve(void 0);
        return o.set(x, A), {
          new: !0,
          promise: A,
          keyObject: S,
          cacheKey: x
        };
      });
      l.notify(), r.notify();
      const y = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, S) => {
        const x = o.get(p.cacheKey) !== p.promise;
        if (p.new && !x) {
          o.delete(p.cacheKey);
          const k = y[S];
          k ? m.addRecord(p.keyObject, k) : m.getRecord(p.keyObject) || m.addRecord(p.keyObject, {});
        }
      }), l.notify(), r.notify(), h.map((p) => m.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([b, h]) => Object.assign(Object.assign({}, En(b)), { data: h.data }));
    }
  });
  return m;
}
function xs(e, t) {
  var n = {};
  for (var a in e)
    Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
const _h = {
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
}, Ci = "invalid", xh = "https://app.tolgee.io", Eh = ({ key: e }) => e, Ph = {
  defaultNs: "",
  observerOptions: _h,
  observerType: "invisible",
  onFormatError: Ci,
  apiUrl: xh,
  fetch: Cs(),
  onTranslationMissing: Eh
}, _i = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function pr(e, t) {
  const n = _i(Ph, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = ks(n.apiUrl), e != null && e.fetch && (n.fetch = Cs(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Ah(e, t, n, a, i, l, r, o) {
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
      translation: l({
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
    const P = l({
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
  function b(w) {
    w && u.formatters.push(w);
  }
  function h(w) {
    u.finalFormatter = w;
  }
  function y(w) {
    s.ui = w;
  }
  function p() {
    return !!s.ui;
  }
  function S(w) {
    u.languageStorage = w;
  }
  function x(w) {
    u.languageDetector = w;
  }
  function k() {
    return Ka(o.onError, (w) => new br("Tolgee: Failed to load language", w), () => {
      var w;
      return (w = u.languageStorage) === null || w === void 0 ? void 0 : w.getLanguage(v());
    });
  }
  function A() {
    if (!u.languageDetector)
      return;
    const w = n();
    return Ka(o.onError, (P) => new kh("Tolgee: Failed to detect language", P), () => {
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
      addFormatter: b,
      setObserver: m,
      hasObserver: g,
      setUi: y,
      hasUi: p,
      setDevBackend: N,
      addBackend: T,
      setLanguageDetector: x,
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
        changeTranslation: r,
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
      return ta(P, (I) => (!w || w.includes(I)) && I ? I : A());
    },
    setStoredLanguage(w) {
      return Ka(o.onError, (P) => new br("Tolgee: Failed to store language", P), () => {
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
      var P, { formatEnabled: I } = w, V = xs(w, ["formatEnabled"]);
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
        const Ve = yh(he) || Ci, _e = t().onFormatError, me = typeof _e;
        me === "string" ? X = _e : me === "function" ? X = _e(Ve, V) : X = Ci, X = ue(X);
      }
      return X;
    }
  });
  return F;
}
const wr = (e, t, n) => {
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
function Th(e, t, n) {
  let a = pr(), i;
  const l = Object.freeze({
    init(r) {
      a = pr(r, a);
    },
    isRunning() {
      return a.isRunning;
    },
    setRunning(r) {
      a.isRunning !== r && (a.isRunning = r, n.emit(r));
    },
    isInitialLoading() {
      return a.isInitialLoading;
    },
    setInitialLoading(r) {
      a.isInitialLoading = r;
    },
    getLanguage() {
      return a.language || a.initialOptions.language;
    },
    setLanguage(r) {
      a.language !== r && (a.language = r, e.emit(r));
    },
    getPendingLanguage() {
      return a.pendingLanguage || l.getLanguage();
    },
    setPendingLanguage(r) {
      a.pendingLanguage !== r && (a.pendingLanguage = r, t.emit(r));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, a.initialOptions), i);
    },
    addActiveNs(r) {
      ut(r).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 ? a.activeNamespaces.set(s, u + 1) : a.activeNamespaces.set(s, 1);
      });
    },
    removeActiveNs(r) {
      ut(r).forEach((s) => {
        const u = a.activeNamespaces.get(s);
        u !== void 0 && u > 1 ? a.activeNamespaces.set(s, u - 1) : a.activeNamespaces.delete(s);
      });
    },
    getRequiredNamespaces() {
      return ki([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...ut(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(r) {
      const o = r || l.getLanguage();
      return o ? ki([
        o,
        ...gh(o, a.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return ut(a.initialOptions.fallbackNs);
    },
    getDefaultNs(r) {
      return r === void 0 ? a.initialOptions.defaultNs : r;
    },
    getAvailableLanguages() {
      if (a.initialOptions.availableLanguages)
        return a.initialOptions.availableLanguages;
      if (a.initialOptions.staticData) {
        const r = Object.keys(a.initialOptions.staticData).map((o) => En(o).language);
        return Array.from(new Set(r));
      }
    },
    withDefaultNs(r) {
      return {
        namespace: r.namespace === void 0 ? l.getInitialOptions().defaultNs : r.namespace,
        language: r.language
      };
    },
    overrideCredentials(r) {
      r ? i = Object.assign(Object.assign({}, r), { apiUrl: ks(r.apiUrl) }) : i = void 0;
    }
  });
  return l;
}
function Ih(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: l } = e, r = xs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: l
  }), { params: Object.assign({}, r) });
}
const ba = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Ih(a)), n)), n;
};
function Bh({ options: e }) {
  const t = Sh(s, u), n = wr(!1, () => r.isFetching(), t.onFetchingChange.emit), a = wr(!1, () => x.isLoading(), t.onLoadingChange.emit), i = Th(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), l = Ah(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, b, h, f, t), r = Ch(t, l.getBackendRecord, l.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
  e && v(e);
  let o;
  t.onUpdate.listen(() => {
    i.isRunning() && l.retranslate();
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
    const N = i.withDefaultNs(k), j = r.getTranslation(N, A);
    return r.changeTranslation(N, A, T), {
      revert() {
        r.changeTranslation(N, A, j);
      }
    };
  }
  function v(k) {
    i.init(k), r.addStaticData(i.getInitialOptions().staticData);
  }
  function m(k, A) {
    const T = i.getFallbackLangs(k), N = d(A), j = [];
    return T.forEach((F) => {
      N.forEach((w) => {
        r.exists({ language: F, namespace: w }, !0) || j.push({ language: F, namespace: w });
      });
    }), j;
  }
  function g(k, A) {
    const T = m(k, A);
    if (T.length)
      return ta(x.loadRecords(T), () => {
      });
  }
  function b({ key: k, ns: A }) {
    const T = i.getFallbackLangs(), N = c(A ?? void 0);
    return r.getTranslationNs(N, T, k);
  }
  function h({ key: k, ns: A, language: T }) {
    const N = c(A ?? void 0), j = i.getFallbackLangs(T);
    return r.getTranslationFallback(N, j, k);
  }
  function y() {
    const k = ta(p(), () => g());
    if (La(k))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(k).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const A = l.getInitialLanguage();
    return ta(A, (T) => {
      const N = T || i.getInitialOptions().defaultLanguage;
      N && i.setLanguage(N);
    });
  }
  function S() {
    if ((l.getLanguageDetector() || l.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(gr("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(gr(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), l), r), {
    init: v,
    getTranslation: h,
    changeTranslation: f,
    getTranslationNs: b,
    getDefaultAndFallbackNs: c,
    findPositions: l.findPositions,
    getRequiredRecords: m,
    async changeLanguage(k) {
      i.getPendingLanguage() === k && i.getLanguage() === k || (i.setPendingLanguage(k), i.isRunning() && await g(k), k === i.getPendingLanguage() && (i.setLanguage(k), await l.setStoredLanguage(k)));
    },
    async addActiveNs(k, A) {
      A || i.addActiveNs(k), i.isRunning() && await g(void 0, k);
    },
    loadRecords(k) {
      return r.loadRecords(k, x.isDev());
    },
    async loadRecord(k) {
      return (await x.loadRecords([k]))[0];
    },
    isLoading(k) {
      return r.isLoading(i.getLanguage(), k);
    },
    isLoaded(k) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const T = i.getFallbackLangs(A), N = d(k), j = [];
      return T.forEach((F) => {
        N.forEach((w) => {
          r.exists({ language: F, namespace: w }) || j.push({ language: F, namespace: w });
        });
      }), j.length === 0;
    },
    t: (...k) => {
      const A = ba(...k), T = h(A);
      return l.formatTranslation(Object.assign(Object.assign({}, A), { translation: T }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return S(), i.isRunning() || (i.setRunning(!0), l.run(), o = y()), Promise.resolve(o);
    },
    stop() {
      i.isRunning() && (l.stop(), i.setRunning(!1));
    }
  }));
  return x;
}
function Vh(e) {
  const t = Bh({
    options: e
  });
  t.isDev() && t.invalidate();
  function n(i) {
    const l = t.isRunning();
    l && t.stop(), i(), t.isDev() && t.invalidate(), l && t.run();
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
const Oh = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = _i(e.options, n), t;
    },
    init(n) {
      const a = Vh(_i(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, Es = 0, xi = 1, Lh = 2;
let Nh = class extends Error {
  constructor(t, n, a) {
    let i, l = "";
    t === Es ? i = "Empty parameter" : t === xi ? (i = "Unexpected character", l = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (l ? `
` + l : "")), this.code = t, this.index = n;
  }
};
function Sr(e) {
  return /\s/.test(e);
}
const $t = 0, Ei = 1, na = 2, Za = 3, Qa = 4, Rh = /* @__PURE__ */ new Set([
  na,
  Ei,
  $t
]), Pi = "'", Dh = /* @__PURE__ */ new Set(["{", "}", Pi]), Mh = (e) => /[0-9a-zA-Z_]/.test(e);
function Fh(e) {
  let t = $t, n = "", a = "", i = "";
  const l = [], r = [];
  let o = 0;
  function s(f) {
    throw new Nh(f, o, e);
  }
  const u = () => {
    l.push(n), n = "";
  }, c = () => {
    Mh(i) || s(xi), a += i;
  }, d = () => {
    a === "" && s(Es), r.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case $t:
        i === Pi ? (n += i, t = Ei) : i === "{" ? (u(), t = Za) : (n += i, t = $t);
        break;
      case Ei:
        Dh.has(i) ? (n = n.slice(0, -1) + i, t = na) : (n += i, t = $t);
        break;
      case na:
        i === Pi ? t = $t : (n += i, t = na);
        break;
      case Za:
        i === "}" ? (d(), t = $t) : Sr(i) ? a !== "" && (d(), t = Qa) : (c(), t = Za);
        break;
      case Qa:
        i == "}" ? t = $t : Sr(i) ? t = Qa : s(xi);
    }
  return Rh.has(t) || s(Lh), u(), [l, r];
}
function $h(e, t) {
  const [n, a] = Fh(e), i = [n[0]];
  for (let l = 1; l < n.length; l++) {
    const r = t == null ? void 0 : t[a[l - 1]];
    if (r === void 0)
      throw new Error(`Missing parameter "${a[l - 1]}" in "${e}"`);
    i.push(String(r)), i.push(n[l]);
  }
  return i.join("");
}
function Hh() {
  return {
    format: ({ translation: e, params: t }) => $h(e, t)
  };
}
const Uh = () => (e, t) => (t.setFinalFormatter(Hh()), e);
var Ja = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, kr = {};
(function(e) {
  function t(h, y) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(y);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function a(h) {
    for (var y = 0, p = Math.min(256 * 256, h.length + 1), S = new Uint16Array(p), x = [], k = 0; ; ) {
      var A = y < h.length;
      if (!A || k >= p - 1) {
        var T = S.subarray(0, k), N = T;
        if (x.push(String.fromCharCode.apply(null, N)), !A)
          return x.join("");
        h = h.subarray(y), y = 0, k = 0;
      }
      var j = h[y++];
      if ((j & 128) === 0)
        S[k++] = j;
      else if ((j & 224) === 192) {
        var F = h[y++] & 63;
        S[k++] = (j & 31) << 6 | F;
      } else if ((j & 240) === 224) {
        var F = h[y++] & 63, w = h[y++] & 63;
        S[k++] = (j & 31) << 12 | F << 6 | w;
      } else if ((j & 248) === 240) {
        var F = h[y++] & 63, w = h[y++] & 63, P = h[y++] & 63, I = (j & 7) << 18 | F << 12 | w << 6 | P;
        I > 65535 && (I -= 65536, S[k++] = I >>> 10 & 1023 | 55296, I = 56320 | I & 1023), S[k++] = I;
      }
    }
  }
  function i(h) {
    for (var y = 0, p = h.length, S = 0, x = Math.max(32, p + (p >>> 1) + 7), k = new Uint8Array(x >>> 3 << 3); y < p; ) {
      var A = h.charCodeAt(y++);
      if (A >= 55296 && A <= 56319) {
        if (y < p) {
          var T = h.charCodeAt(y);
          (T & 64512) === 56320 && (++y, A = ((A & 1023) << 10) + (T & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (S + 4 > k.length) {
        x += 8, x *= 1 + y / h.length * 2, x = x >>> 3 << 3;
        var N = new Uint8Array(x);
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
  var l = "Failed to ", r = function(h, y, p) {
    if (h)
      throw new Error("".concat(l).concat(y, ": the '").concat(p, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, s = o ? n : i;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(h, y) {
    return r(y && y.stream, "encode", "stream"), s(h);
  };
  function c(h) {
    var y;
    try {
      var p = new Blob([h], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(p);
      var S = new XMLHttpRequest();
      return S.open("GET", y, !1), S.send(), S.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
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
  var m = "construct 'TextDecoder'", g = "".concat(l, " ").concat(m, ": the ");
  function b(h, y) {
    r(y && y.fatal, m, "fatal"), h = h || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(h) : p = f.indexOf(h.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(g, " encoding label provided ('").concat(h, "') is invalid."));
    this.encoding = h, this.fatal = !1, this.ignoreBOM = !1;
  }
  b.prototype.decode = function(h, y) {
    r(y && y.stream, "decode", "stream");
    var p;
    return h instanceof Uint8Array ? p = h : h.buffer instanceof ArrayBuffer ? p = new Uint8Array(h.buffer) : p = new Uint8Array(h), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || b;
})(typeof window < "u" ? window : Ja);
const Gh = /* @__PURE__ */ hh({
  __proto__: null,
  default: kr
}, [kr]);
(mr = console.assert) == null || mr.call(console, Gh);
function jh(e, t) {
  const n = (a) => {
    var i, l;
    e.includes((i = a.data) == null ? void 0 : i.type) && t((l = a.data) == null ? void 0 : l.data);
  };
  return window.addEventListener("message", n, !1), {
    unsubscribe() {
      window.removeEventListener("message", n);
    }
  };
}
function zh({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: a = 1,
  timeout: i = 300
}) {
  let l = !1;
  const r = () => new Promise((s, u) => {
    const c = jh(t, f);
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
      l = !0;
    },
    promise: (async () => {
      for (let s = 0; s < a; s++) {
        if (l)
          return new Promise(() => {
          });
        try {
          return await r();
        } catch {
          continue;
        }
      }
      if (!l)
        throw `Didn't recieve ${t.join(" or ")} in time.`;
      return new Promise(() => {
      });
    })()
  };
}
function Wh() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: a, promise: i } = zh({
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
const qh = "tolgee-in-context-tools.umd.min.js", Xh = "@tolgee/in-context-tools", Yh = "InContextTools", Kh = "https://cdn.jsdelivr.net/npm";
function Zh(e) {
  return new Promise((t, n) => {
    const a = document.createElement("script");
    a.src = e, a.addEventListener("load", () => t()), a.addEventListener("error", (i) => n(i.error)), document.head.appendChild(a);
  });
}
let ei = null;
function Qh(e) {
  return ei || (ei = Zh(
    `${Kh}/@tolgee/web@${e}/dist/${qh}`
  ).then(() => window[Xh][Yh])), ei;
}
const Ps = "__tolgee_apiKey", As = "__tolgee_apiUrl";
function Cr() {
  const e = sessionStorage.getItem(Ps) || void 0, t = sessionStorage.getItem(As) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Jh() {
  sessionStorage.removeItem(Ps), sessionStorage.removeItem(As);
}
function em(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Ts = () => (e) => e;
const tm = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
tm() && (Ts = () => (e) => {
  const t = Wh(), n = () => ({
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
    const l = await Qh(
      "prerelease"
    );
    return (r) => {
      const o = Cr();
      return r.addPlugin(l({ credentials: o })), r;
    };
  };
  return e.on("running", ({ value: l }) => {
    l && em(() => {
      t.update(n()).catch(Jh);
    });
  }), Cr() && a().then((l) => {
    e.addPlugin(l);
  }).catch((l) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(l);
  }), e;
});
const nm = (e, t, n, a) => {
  var i = a, { signal: l } = i, r = ws(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, cn({ signal: o.signal }, r));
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
    if (l && l.addEventListener("abort", m), n !== void 0) {
      const g = setTimeout(m, n);
      c.finally(() => clearTimeout(g));
    }
    c.catch(v).then(f);
  });
};
function _r(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const am = ({ namespace: e, language: t, prefix: n }) => e ? `${_r(n)}/${e}/${t}.json` : `${_r(n)}/${t}.json`;
function im(e) {
  return e.json();
}
const xr = {
  prefix: "/i18n",
  getPath: am,
  getData: im,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function lm(e) {
  const t = vh(cn(cn({}, xr), e), {
    headers: cn(cn({}, xr.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: a,
    getData: i,
    headers: l,
    timeout: r,
    fallbackOnFail: o
  } = t, s = ws(t, [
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
        const v = await nm(d, f, r, cn({
          headers: l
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
const rm = (e) => (t, n) => (n.addBackend(lm(e)), t);
function om() {
  return Oh().use(Ts());
}
const sm = () => (e) => e;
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
    const n = _(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const i = n.value.getRequiredRecords(e.language).map(({ namespace: l, language: r }) => l ? `${l}:${r}` : r).filter((l) => {
          var r;
          return !(!((r = e.staticData) === null || r === void 0) && r[l]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${i.map((l) => `"${l}"`).join(", ")}`);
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
    }), ji(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Is = (e) => {
  const t = Ss(e), n = Be("tolgeeContext"), a = _(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), l = a.value.onNsUpdate(() => {
    i.value = s(), r.value = !a.value.isLoaded(t);
  });
  l.subscribeNs(t), a.value.addActiveNs(t), ji(() => {
    l == null || l.unsubscribe(), a.value.removeActiveNs(t);
  });
  const r = q(!a.value.isLoaded(t)), o = (u) => {
    l.subscribeNs(u);
  };
  function s() {
    return (u) => {
      var c;
      const d = (c = u.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return o(d), a.value.t(Object.assign(Object.assign({}, u), { ns: d }));
    };
  }
  return { t: i, isLoading: r };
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
    const { t: e } = Is();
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
  const { t, isLoading: n } = Is(e);
  return { t: _(() => (...i) => {
    const l = ba(...i);
    return t.value(l);
  }), isLoading: n };
}, um = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const a = !!(t != null && t.enableSSR), i = q({
      tolgee: n,
      isInitialRender: a
    });
    if (e.provide("tolgeeContext", i), a) {
      const l = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ba(...o);
        return n.t(Object.assign({}, s));
      } }), r = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...o) => {
        const s = ba(...o);
        return n.t(Object.assign(Object.assign({}, s), { noWrap: !0 }));
      } });
      i.value.tolgee = r(), re(() => i.value.isInitialRender, (o) => {
        o || (i.value.tolgee = l());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...l) => i.value.tolgee.t(...l), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, cm = ["disabled", "aria-label"], dm = {
  key: 0,
  class: "gs-copy-button__label"
}, fm = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, vm = 2e3, hm = /* @__PURE__ */ Pe({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = Sn(), l = q("idle");
    let r, o = !1;
    const s = _(() => n.disabled || n.text === ""), u = _(() => !n.label), c = _(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = _(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[l.value]
    );
    function f(m) {
      l.value = m, clearTimeout(r), r = setTimeout(() => l.value = "idle", vm);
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
      o = !0, clearTimeout(r);
    }), (m, g) => (H(), Y("button", {
      type: "button",
      class: G([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${l.value}`,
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
      u.value ? ye("", !0) : (H(), Y("span", dm, [
        (H(!0), Y(we, null, ct(c.value, (b, h) => (H(), Y("span", {
          key: h,
          class: G([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === l.value }
          ])
        }, ce(b), 3))), 128))
      ])),
      C("span", fm, ce(l.value === "idle" ? "" : c.value[l.value]), 1)
    ], 10, cm));
  }
}), Bs = /* @__PURE__ */ Oe(hm, [["__scopeId", "data-v-cca9e044"]]), mm = { class: "gs-code-block__header" }, gm = {
  key: 0,
  class: "gs-code-block__title"
}, ym = { class: "gs-code-block__pre" }, bm = /* @__PURE__ */ Pe({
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
      C("div", mm, [
        t.title ? (H(), Y("span", gm, ce(t.title), 1)) : ye("", !0),
        E(Bs, {
          class: "gs-code-block__copy",
          text: t.code,
          label: pe(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (l) => a.$emit("copied")),
          onError: i[1] || (i[1] = (l) => a.$emit("error", l))
        }, null, 8, ["text", "label"])
      ]),
      C("pre", ym, [
        C("code", null, ce(t.code), 1)
      ])
    ], 2));
  }
}), pm = /* @__PURE__ */ Oe(bm, [["__scopeId", "data-v-0e5a9a88"]]), wm = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Sm = {
  key: 0,
  class: "gs-color-picker-label"
}, km = /* @__PURE__ */ Pe({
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
    const n = e, a = t, { t: i } = Sn(), l = _(() => n.placeholder ?? i.value("select_a_color")), r = _(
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
    return (f, v) => (H(), Te(pe(jn), {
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
          e.label ? (H(), Y("label", Sm, ce(e.label), 1)) : ye("", !0),
          E(pe(Ln), {
            "aria-label": e.label || l.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: l.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (g) => a("update:modelValue", g))
          }, Ca({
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
        ], 16, wm)
      ]),
      default: fe(() => [
        E(pe(Ff), null, {
          default: fe(() => [
            E(pe(hs), { class: "pa-0" }, {
              default: fe(() => [
                E(pe(Dv), {
                  "aria-label": s.value,
                  "model-value": e.modelValue,
                  modes: r.value,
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
}), Cm = /* @__PURE__ */ Oe(km, [["__scopeId", "data-v-3fb49d05"]]), _m = {
  key: 0,
  class: "gs-amount-picker__header"
}, xm = {
  key: 0,
  class: "gs-amount-picker__label"
}, Em = ["aria-label"], Pm = ["aria-pressed", "disabled", "onClick"], Am = ["aria-pressed", "aria-label", "disabled"], Tm = {
  key: 1,
  class: "gs-amount-picker__result"
}, Im = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Bm = { class: "gs-amount-picker__field" }, Vm = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby"], Om = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Lm = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Nm = /* @__PURE__ */ Pe({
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
    const n = e, a = t, i = zr(), { t: l } = Sn(), r = (w) => n.presets.some((P) => P.value === w), o = q(n.modelValue > 0 && !r(n.modelValue)), s = _(() => n.otherLabel ?? l.value("amount_picker_other")), u = _(() => n.emptyText ?? l.value("amount_picker_empty")), c = _(() => !o.value && n.modelValue > 0 && !!i.result), d = _(() => !o.value && n.modelValue <= 0);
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
    const m = q(null), g = q(n.modelValue > 0 ? String(n.modelValue) : ""), b = q(null), h = (w) => {
      const P = w === "" ? 0 : Number(w);
      return Number.isNaN(P) ? 0 : P;
    }, y = _(() => n.rules), p = _(() => h(g.value));
    re(
      () => n.modelValue,
      (w) => {
        !o.value && w > 0 && !r(w) && (o.value = !0), h(g.value) !== w && (g.value = w > 0 ? String(w) : "");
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
    function x(w) {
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
      const I = await ((V = b.value) == null ? void 0 : V.validate());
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
      e.label || w.$slots["label-aside"] ? (H(), Y("div", _m, [
        e.label ? (H(), Y("span", xm, ce(e.label), 1)) : ye("", !0),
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
        ], 10, Pm))), 128)),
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
        ], 10, Am)
      ], 44, Em),
      c.value ? (H(), Y("div", Tm, [
        xe(w.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (H(), Y("div", Im, [
        xe(w.$slots, "empty", {}, () => [
          Xe(ce(u.value), 1)
        ], !0)
      ])) : o.value ? (H(), Te(pe(In), {
        key: 3,
        ref_key: "field",
        ref: b,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: y.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: fe(({ messagesId: I, isValid: V }) => [
          C("div", Bm, [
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
              onInput: x,
              onKeydown: dn(T, ["enter"]),
              onBlur: j,
              onWheel: F
            }, null, 40, Vm),
            e.unitLabel ? (H(), Y("span", Om, ce(e.unitLabel), 1)) : ye("", !0),
            w.$slots["field-aside"] ? (H(), Y("div", Lm, [
              xe(w.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : ye("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : ye("", !0)
    ], 2));
  }
}), Rm = /* @__PURE__ */ Oe(Nm, [["__scopeId", "data-v-5a0d6154"]]), Dm = ["src", "alt"], Mm = { class: "gs-media-card__title-row" }, Fm = {
  key: 0,
  class: "gs-media-card__title-action"
}, $m = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Hm = {
  key: 0,
  class: "gs-media-card__body"
}, Um = {
  key: 0,
  class: "gs-media-card__footer"
}, Gm = /* @__PURE__ */ Pe({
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
        }, null, 8, Dm)) : ye("", !0),
        C("div", Mm, [
          (H(), Te(wn(e.titleTag), { class: "gs-media-card__title" }, {
            default: fe(() => [
              Xe(ce(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (H(), Y("div", Fm, [
            xe(t.$slots, "title-action", {}, void 0, !0)
          ])) : ye("", !0)
        ]),
        t.$slots["media-extra"] ? (H(), Y("div", $m, [
          xe(t.$slots, "media-extra", {}, void 0, !0)
        ])) : ye("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (H(), Y("div", Hm, [
        xe(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (H(), Y("div", Um, [
          xe(t.$slots, "footer", {}, void 0, !0)
        ])) : ye("", !0)
      ])) : ye("", !0)
    ], 2));
  }
}), jm = /* @__PURE__ */ Oe(Gm, [["__scopeId", "data-v-a78d424a"]]), zm = ["aria-labelledby", "aria-label"], Wm = { class: "gs-side-sheet__header" }, qm = { class: "gs-side-sheet__heading" }, Xm = ["id"], Ym = ["aria-label"], Km = { class: "gs-side-sheet__body" }, Zm = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let Er = 0, _n;
function Qm() {
  if (Er++ === 0) {
    const t = document.documentElement, { style: n } = t, a = {
      position: n.position,
      top: n.top,
      left: n.left,
      width: n.width,
      overflowY: n.overflowY
    }, i = t.classList.contains("v-overlay-scroll-blocked"), l = (u) => -parseFloat(n.getPropertyValue(u)) || 0, r = i ? l("--v-body-scroll-x") : window.scrollX, o = i ? l("--v-body-scroll-y") : window.scrollY, s = window.innerWidth > t.clientWidth;
    n.position = "fixed", n.top = `${-o}px`, n.left = `${-r}px`, n.width = "100%", s && (n.overflowY = "scroll"), _n = () => {
      Object.assign(n, a);
      const { scrollBehavior: u } = n;
      n.scrollBehavior = "auto", window.scrollTo(r, o), n.scrollBehavior = u;
    };
  }
  let e = !0;
  return () => {
    e && (e = !1, --Er === 0 && (_n == null || _n(), _n = void 0));
  };
}
const Jm = /* @__PURE__ */ Pe({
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
    const n = e, a = t, i = 'a[href], button, input:not([type="hidden"]), select, textarea, [contenteditable="true"], [tabindex]', l = '[aria-haspopup][aria-expanded="true"]', { t: r } = Sn(), o = Rt(), s = q(null), u = _(
      () => typeof n.width == "number" ? `${n.width}px` : n.width
    );
    let c = null, d, f = !1;
    function v() {
      a("update:modelValue", !1), a("close");
    }
    function m() {
      d == null || d(), d = void 0, c != null && c.isConnected && c.focus(), c = null;
    }
    re(
      () => n.modelValue,
      async (y) => {
        var p;
        y ? (c = document.activeElement instanceof HTMLElement ? document.activeElement : null, d = Qm(), await $e(), (p = s.value) == null || p.focus()) : m();
      },
      { immediate: !0 }
    ), nt(m);
    function g(y) {
      return y.tabIndex >= 0 && !y.hasAttribute("disabled") && !y.closest("[inert]") && // A control hidden with `visibility` keeps its box but cannot take focus.
      !["hidden", "collapse"].includes(getComputedStyle(y).visibility) && y.getClientRects().length > 0;
    }
    function b(y) {
      var p;
      y.key === "Escape" && (f = y.target instanceof Element && !!y.target.closest(l) || !!((p = s.value) != null && p.querySelector(l)));
    }
    function h(y) {
      if (y.key === "Escape") {
        const A = y.isComposing || y.keyCode === 229;
        !y.defaultPrevented && !A && !f && v();
        return;
      }
      if (y.key !== "Tab" || !s.value) return;
      const p = Array.from(s.value.querySelectorAll(i)).filter(
        g
      ), S = p[0], x = p[p.length - 1], k = document.activeElement;
      !S || !x ? (y.preventDefault(), s.value.focus()) : y.shiftKey && (k === S || k === s.value) ? (y.preventDefault(), x.focus()) : !y.shiftKey && k === x && (y.preventDefault(), S.focus());
    }
    return (y, p) => (H(), Te(Ur, { to: "body" }, [
      E(Lt, { name: "gs-side-sheet-scrim" }, {
        default: fe(() => [
          e.modelValue ? (H(), Y("div", {
            key: 0,
            class: "gs-side-sheet__scrim",
            "aria-hidden": "true",
            onClick: v
          })) : ye("", !0)
        ]),
        _: 1
      }),
      E(Lt, { name: "gs-side-sheet" }, {
        default: fe(() => [
          e.modelValue ? (H(), Y("aside", J({
            key: 0,
            ref_key: "panel",
            ref: s
          }, y.$attrs, {
            class: "gs-side-sheet",
            style: { "--gs-side-sheet-width": u.value },
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": e.title && !e.ariaLabel && !y.$slots.header ? pe(o) : void 0,
            "aria-label": e.ariaLabel ?? (y.$slots.header ? e.title : void 0),
            tabindex: "-1",
            onKeydownCapture: b,
            onKeydown: h
          }), [
            C("div", Wm, [
              C("div", qm, [
                xe(y.$slots, "header", { close: v }, () => [
                  e.title ? (H(), Y("h2", {
                    key: 0,
                    id: pe(o),
                    class: "gs-side-sheet__title"
                  }, ce(e.title), 9, Xm)) : ye("", !0)
                ], !0)
              ]),
              C("button", {
                type: "button",
                class: "gs-side-sheet__close",
                "aria-label": e.closeLabel || pe(r)("close"),
                onClick: v
              }, [
                E(pe(Ce), { "aria-hidden": "true" }, {
                  default: fe(() => [...p[0] || (p[0] = [
                    Xe("mdi-close", -1)
                  ])]),
                  _: 1
                })
              ], 8, Ym)
            ]),
            C("div", Km, [
              xe(y.$slots, "default", {}, void 0, !0)
            ]),
            y.$slots.footer ? (H(), Y("div", Zm, [
              xe(y.$slots, "footer", {}, void 0, !0)
            ])) : ye("", !0)
          ], 16, zm)) : ye("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), eg = /* @__PURE__ */ Oe(Jm, [["__scopeId", "data-v-46f8f79a"]]), tg = { class: "gs-empty-state" }, ng = {
  key: 0,
  class: "gs-empty-state__illustration"
}, ag = {
  key: 1,
  class: "gs-empty-state__text"
}, ig = {
  key: 2,
  class: "gs-empty-state__actions"
}, lg = /* @__PURE__ */ Pe({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => (H(), Y("div", tg, [
      t.$slots.illustration ? (H(), Y("div", ng, [
        xe(t.$slots, "illustration", {}, void 0, !0)
      ])) : ye("", !0),
      (H(), Te(wn(e.titleTag), { class: "gs-empty-state__title" }, {
        default: fe(() => [
          Xe(ce(e.title), 1)
        ]),
        _: 1
      })),
      e.text ? (H(), Y("p", ag, ce(e.text), 1)) : ye("", !0),
      t.$slots.actions ? (H(), Y("div", ig, [
        xe(t.$slots, "actions", {}, void 0, !0)
      ])) : ye("", !0)
    ]));
  }
}), rg = /* @__PURE__ */ Oe(lg, [["__scopeId", "data-v-adf945df"]]), og = { class: "gs-calendar__header" }, sg = { class: "gs-calendar__body" }, ug = 10, cg = 5, dg = /* @__PURE__ */ Pe({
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
    const l = _(() => i(n.min, "start")), r = _(() => i(n.max, "end")), o = _(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = _(() => {
      const [w] = o.value, P = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const I = [];
      for (const V = new Date(w); V <= P; V.setDate(V.getDate() + 1))
        I.push(new Date(V.getFullYear(), V.getMonth(), V.getDate()));
      return I;
    });
    function u() {
      const w = o.value[0] ?? /* @__PURE__ */ new Date();
      return l.value && w < l.value ? l.value : r.value && w > r.value ? r.value : w;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = _(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), m = (/* @__PURE__ */ new Date()).getFullYear(), g = _(() => l.value ?? new Date(m - ug, 0, 1)), b = _(() => r.value ?? new Date(m + cg, 11, 31)), h = _(
      () => !l.value || new Date(d.value, c.value, 1) > l.value
    ), y = _(
      () => !r.value || new Date(d.value, c.value + 1, 1) <= r.value
    );
    function p(w, P) {
      if (!n.allowedDates) return !0;
      for (const I = new Date(w); I <= P; I.setDate(I.getDate() + 1))
        if (n.allowedDates(new Date(I))) return !0;
      return !1;
    }
    const S = (w) => p(new Date(d.value, w, 1), new Date(d.value, w + 1, 0)), x = (w) => p(new Date(w, 0, 1), new Date(w, 11, 31));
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
    return (w, P) => (H(), Te(Si, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: dn(j, ["enter"])
    }, {
      default: fe(() => [
        C("div", og, [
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
          E(Mv),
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
              disabled: !y.value,
              onClick: P[3] || (P[3] = (I) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        C("div", sg, [
          f.value === "months" ? (H(), Te(jv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: l.value,
            max: r.value,
            "allowed-months": S,
            color: "green",
            "onUpdate:modelValue": T
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (H(), Te(Wv, {
            key: 1,
            "model-value": d.value,
            min: g.value,
            max: b.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (H(), Te(Uv, {
            key: 2,
            "model-value": s.value,
            month: c.value,
            year: d.value,
            min: l.value,
            max: r.value,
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
}), Vs = /* @__PURE__ */ Oe(dg, [["__scopeId", "data-v-8259688d"]]), fg = ["aria-busy"], vg = { class: "gs-filter__title" }, hg = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], mg = { class: "gs-filter__title" }, Pr = 48, gg = /* @__PURE__ */ Pe({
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
    const l = q(null), r = q(), o = q(null), s = _(() => n.categories.some((p) => p.date)), u = _({
      get: () => !!l.value,
      set: (p) => {
        p || (l.value = null);
      }
    });
    function c(p, S) {
      r.value = S, o.value = p.value === n.modelValue ? n.date : null, l.value = p;
    }
    re(l, (p, S) => {
      var x, k;
      p || !S || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((k = r.value) == null || k.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const S = l.value;
      !S || !p || (o.value = p, !(S.date === "range" && (!Array.isArray(p) || p.length < 2)) && (a("update:date", p), S.value !== n.modelValue && a("update:modelValue", S.value), l.value = null));
    }
    const f = _(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = q(null), m = q(!1), g = q(!1);
    function b() {
      const p = v.value;
      p && (m.value = p.scrollLeft > 1, g.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function h(p) {
      var T, N;
      const S = v.value, x = S == null ? void 0 : S.querySelector(".gs-filter__option--active");
      if (!S || !x) return;
      const k = x.offsetLeft, A = k + x.offsetWidth;
      k < S.scrollLeft ? (T = S.scrollTo) == null || T.call(S, { left: k - Pr, behavior: p }) : A > S.scrollLeft + S.clientWidth && ((N = S.scrollTo) == null || N.call(S, { left: A + Pr - S.clientWidth, behavior: p }));
    }
    let y;
    return St(() => {
      h("auto"), b(), typeof ResizeObserver < "u" && v.value && (y = new ResizeObserver(b), y.observe(v.value));
    }), nt(() => y == null ? void 0 : y.disconnect()), re(
      () => n.modelValue,
      () => h("smooth"),
      { flush: "post" }
    ), re(() => n.categories, b, { flush: "post" }), re(
      () => n.loading,
      () => {
        h("auto"), b();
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
      onScrollPassive: b
    }, [
      e.loading ? (H(!0), Y(we, { key: 0 }, ct(f.value, (x) => (H(), Y("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        xe(p.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        C("span", vg, ce(x.title), 1)
      ]))), 128)) : (H(!0), Y(we, { key: 1 }, ct(e.categories, (x) => {
        var k;
        return H(), Y("button", {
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
          "aria-expanded": x.date ? ((k = l.value) == null ? void 0 : k.value) === x.value : void 0,
          onClick: (A) => i(x, A)
        }, [
          xe(p.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (H(), Te(Ce, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : ye("", !0)
          ], !0),
          C("span", mg, ce(x.title), 1)
        ], 14, hg);
      }), 128)),
      s.value ? (H(), Te(jn, {
        key: 2,
        modelValue: u.value,
        "onUpdate:modelValue": S[0] || (S[0] = (x) => u.value = x),
        target: r.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: fe(() => {
          var x;
          return [
            E(Vs, {
              "model-value": o.value,
              range: ((x = l.value) == null ? void 0 : x.date) === "range",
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
    ], 42, fg));
  }
}), yg = /* @__PURE__ */ Oe(gg, [["__scopeId", "data-v-44304118"]]), bg = Pe({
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
function Sg(e, t, n, a, i, l) {
  return H(), Y("div", pg, [
    (H(!0), Y(we, null, ct(e.tabs, (r, o) => (H(), Y("button", {
      key: o,
      class: G(["gs-tab", { active: e.modelValue === r.value }]),
      disabled: r.disabled,
      onClick: (s) => e.selectTab(r)
    }, ce(r.label), 11, wg))), 128))
  ]);
}
const kg = /* @__PURE__ */ Oe(bg, [["render", Sg], ["__scopeId", "data-v-b020e60d"]]), Cg = ["src"], _g = /* @__PURE__ */ Pe({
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
    const t = e, n = _(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "soft-red":
          return "#b3261e";
        default:
          return "var(--ui-black)";
      }
    }), a = _(() => {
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
        case "soft-red":
          return "var(--ui-red-soft)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (l, r) => (H(), Y("div", {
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
      }, null, 8, Cg)) : ye("", !0),
      C("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ce(e.label), 5)
    ], 6));
  }
}), xg = /* @__PURE__ */ Oe(_g, [["__scopeId", "data-v-7c530ce9"]]), Eg = /* @__PURE__ */ Pe({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (H(), Te(If, J({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), Ca({ _: 2 }, [
      ct(t.$slots, (a, i) => ({
        name: i,
        fn: fe((l) => [
          xe(t.$slots, i, Gr(jr(l ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Pg = /* @__PURE__ */ Oe(Eg, [["__scopeId", "data-v-8b972813"]]), Ag = /* @__PURE__ */ Pe({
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
}), Tg = /* @__PURE__ */ Oe(Ag, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var hn = 9e15, Yt = 1e9, Ai = "0123456789abcdef", pa = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", wa = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ti = {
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
}, Os, Ot, se = !0, Na = "[DecimalError] ", jt = Na + "Invalid argument: ", Ls = Na + "Precision limit exceeded", Ns = Na + "crypto unavailable", Rs = "[object Decimal]", ze = Math.floor, Re = Math.pow, Ig = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Bg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Vg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Ds = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, ie = 7, Og = 9007199254740991, Lg = pa.length - 1, Ii = wa.length - 1, D = { toStringTag: Rs };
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
  var t, n, a, i, l = this, r = l.d, o = (e = new l.constructor(e)).d, s = l.s, u = e.s;
  if (!r || !o)
    return !s || !u ? NaN : s !== u ? s : r === o ? 0 : !r ^ s < 0 ? 1 : -1;
  if (!r[0] || !o[0]) return r[0] ? s : o[0] ? -u : 0;
  if (s !== u) return s;
  if (l.e !== e.e) return l.e > e.e ^ s < 0 ? 1 : -1;
  for (a = r.length, i = o.length, t = 0, n = a < i ? a : i; t < n; ++t)
    if (r[t] !== o[t]) return r[t] > o[t] ^ s < 0 ? 1 : -1;
  return a === i ? 0 : a > i ^ s < 0 ? 1 : -1;
};
D.cosine = D.cos = function() {
  var e, t, n = this, a = n.constructor;
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Ng(a, Us(a, n)), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
D.cubeRoot = D.cbrt = function() {
  var e, t, n, a, i, l, r, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, l = c.s * Re(c.s * c, 1 / 3), !l || Math.abs(l) == 1 / 0 ? (n = Ge(c.d), e = c.e, (l = (e - n.length + 1) % 3) && (n += l == 1 || l == -2 ? "0" : "00"), l = Re(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), l == 1 / 0 ? n = "5e" + e : (n = l.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(l.toString()), r = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = Ee(u.plus(c).times(o), u.plus(s), r + 2, 1), Ge(o.d).slice(0, r) === (n = Ge(a.d)).slice(0, r))
      if (n = n.slice(r - 3, r + 1), n == "9999" || !i && n == "4999") {
        if (!i && (Q(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        r += 4, i = 1;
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
  var e, t, n, a, i, l = this, r = l.constructor, o = new r(1);
  if (!l.isFinite()) return new r(l.s ? 1 / 0 : NaN);
  if (l.isZero()) return o;
  n = r.precision, a = r.rounding, r.precision = n + Math.max(l.e, l.sd()) + 4, r.rounding = 1, i = l.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Da(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), l = gn(r, 1, l.times(t), new r(1), !0);
  for (var s, u = e, c = new r(8); u--; )
    s = l.times(l), l = o.minus(s.times(c.minus(s.times(c))));
  return Q(l, r.precision = n, r.rounding = a, !0);
};
D.hyperbolicSine = D.sinh = function() {
  var e, t, n, a, i = this, l = i.constructor;
  if (!i.isFinite() || i.isZero()) return new l(i);
  if (t = l.precision, n = l.rounding, l.precision = t + Math.max(i.e, i.sd()) + 4, l.rounding = 1, a = i.d.length, a < 3)
    i = gn(l, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Da(5, e)), i = gn(l, 2, i, i, !0);
    for (var r, o = new l(5), s = new l(16), u = new l(20); e--; )
      r = i.times(i), i = i.times(o.plus(r.times(s.times(r).plus(u))));
  }
  return l.precision = t, l.rounding = n, Q(i, t, n, !0);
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
  var e, t, n, a, i = this, l = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new l(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = l.precision, t = l.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? Q(new l(i), e, t, !0) : (l.precision = n = a - i.e, i = Ee(i.plus(1), new l(1).minus(i), n + e, 1), l.precision = e + 4, l.rounding = 1, i = i.ln(), l.precision = e, l.rounding = t, i.times(0.5))) : new l(NaN);
};
D.inverseSine = D.asin = function() {
  var e, t, n, a, i = this, l = i.constructor;
  return i.isZero() ? new l(i) : (t = i.abs().cmp(1), n = l.precision, a = l.rounding, t !== -1 ? t === 0 ? (e = gt(l, n + 4, a).times(0.5), e.s = i.s, e) : new l(NaN) : (l.precision = n + 6, l.rounding = 1, i = i.div(new l(1).minus(i.times(i)).sqrt().plus(1)).atan(), l.precision = n, l.rounding = a, i.times(2)));
};
D.inverseTangent = D.atan = function() {
  var e, t, n, a, i, l, r, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding;
  if (u.isFinite()) {
    if (u.isZero())
      return new c(u);
    if (u.abs().eq(1) && d + 4 <= Ii)
      return r = gt(c, d + 4, f).times(0.25), r.s = u.s, r;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Ii)
      return r = gt(c, d + 4, f).times(0.5), r.s = u.s, r;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ie + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (se = !1, t = Math.ceil(o / ie), a = 1, s = u.times(u), r = new c(u), i = u; e !== -1; )
    if (i = i.times(s), l = r.minus(i.div(a += 2)), i = i.times(s), r = l.plus(i.div(a += 2)), r.d[t] !== void 0) for (e = t; r.d[e] === l.d[e] && e--; ) ;
  return n && (r = r.times(2 << n - 1)), se = !0, Q(r, c.precision = d, c.rounding = f, !0);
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
  var t, n, a, i, l, r, o, s, u = this, c = u.constructor, d = c.precision, f = c.rounding, v = 5;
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
      l = !0;
    else {
      for (i = n[0]; i % 10 === 0; ) i /= 10;
      l = i !== 1;
    }
  if (se = !1, o = d + v, r = Ut(u, o), a = t ? Sa(c, o + 10) : Ut(e, o), s = Ee(r, a, o, 1), Nn(s.d, i = d, f))
    do
      if (o += 10, r = Ut(u, o), a = t ? Sa(c, o + 10) : Ut(e, o), s = Ee(r, a, o, 1), !l) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = Q(s, d + 1, 0));
        break;
      }
    while (Nn(s.d, i += 10, f));
  return se = !0, Q(s, d, f);
};
D.minus = D.sub = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d, f, v = this, m = v.constructor;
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
  if (n = ze(e.e / ie), c = ze(v.e / ie), u = u.slice(), l = c - n, l) {
    for (d = l < 0, d ? (t = u, l = -l, r = f.length) : (t = f, n = c, r = u.length), a = Math.max(Math.ceil(o / ie), r) + 2, l > a && (l = a, t.length = 1), t.reverse(), a = l; a--; ) t.push(0);
    t.reverse();
  } else {
    for (a = u.length, r = f.length, d = a < r, d && (r = a), a = 0; a < r; a++)
      if (u[a] != f[a]) {
        d = u[a] < f[a];
        break;
      }
    l = 0;
  }
  for (d && (t = u, u = f, f = t, e.s = -e.s), r = u.length, a = f.length - r; a > 0; --a) u[r++] = 0;
  for (a = f.length; a > l; ) {
    if (u[--a] < f[a]) {
      for (i = a; i && u[--i] === 0; ) u[i] = ft - 1;
      --u[i], u[a] += ft;
    }
    u[a] -= f[a];
  }
  for (; u[--r] === 0; ) u.pop();
  for (; u[0] === 0; u.shift()) --n;
  return u[0] ? (e.d = u, e.e = Ra(u, n), se ? Q(e, o, s) : e) : new m(s === 3 ? -0 : 0);
};
D.modulo = D.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? Q(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = Ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Ee(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
D.naturalExponential = D.exp = function() {
  return Bi(this);
};
D.naturalLogarithm = D.ln = function() {
  return Ut(this);
};
D.negated = D.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, Q(e);
};
D.plus = D.add = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), se ? Q(e, o, s) : e;
  if (l = ze(d.e / ie), a = ze(e.e / ie), u = u.slice(), i = l - a, i) {
    for (i < 0 ? (n = u, i = -i, r = c.length) : (n = c, a = l, r = u.length), l = Math.ceil(o / ie), r = l > r ? l + 1 : r + 1, i > r && (i = r, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (r = u.length, i = c.length, r - i < 0 && (i = r, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / ft | 0, u[i] %= ft;
  for (t && (u.unshift(t), ++a), r = u.length; u[--r] == 0; ) u.pop();
  return e.d = u, e.e = Ra(u, a), se ? Q(e, o, s) : e;
};
D.precision = D.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(jt + e);
  return n.d ? (t = Ms(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
D.round = function() {
  var e = this, t = e.constructor;
  return Q(new t(e), e.e + 1, t.rounding);
};
D.sine = D.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Dg(a, Us(a, n)), a.precision = e, a.rounding = t, Q(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.squareRoot = D.sqrt = function() {
  var e, t, n, a, i, l, r = this, o = r.d, s = r.e, u = r.s, c = r.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? r : 1 / 0);
  for (se = !1, u = Math.sqrt(+r), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (l = a, a = l.plus(Ee(r, l, n + 2, 1)).times(0.5), Ge(l.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (Q(l, s + 1, 0), l.times(l).eq(r))) {
          a = l;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (Q(a, s + 1, 1), e = !a.times(a).eq(r));
        break;
      }
  return se = !0, Q(a, s, c.rounding, e);
};
D.tangent = D.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = Ee(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, Q(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.times = D.mul = function(e) {
  var t, n, a, i, l, r, o, s, u, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = ze(c.e / ie) + ze(e.e / ie), s = f.length, u = v.length, s < u && (l = f, f = v, v = l, r = s, s = u, u = r), l = [], r = s + u, a = r; a--; ) l.push(0);
  for (a = u; --a >= 0; ) {
    for (t = 0, i = s + a; i > a; )
      o = l[i] + v[a] * f[i - a - 1] + t, l[i--] = o % ft | 0, t = o / ft | 0;
    l[i] = (l[i] + t) % ft | 0;
  }
  for (; !l[--r]; ) l.pop();
  return t ? ++n : l.shift(), e.d = l, e.e = Ra(l, n), se ? Q(e, d.precision, d.rounding) : e;
};
D.toBinary = function(e, t) {
  return gl(this, 2, e, t);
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
  var n, a, i = this, l = i.constructor;
  return e === void 0 ? n = wt(i) : (Ke(e, 0, Yt), t === void 0 ? t = l.rounding : Ke(t, 0, 8), a = Q(new l(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
D.toFraction = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d, f, v = this, m = v.d, g = v.constructor;
  if (!m) return new g(v);
  if (u = n = new g(1), a = s = new g(0), t = new g(a), l = t.e = Ms(m) - v.e - 1, r = l % ie, t.d[0] = Re(10, r < 0 ? ie + r : r), e == null)
    e = l > 0 ? t : u;
  else {
    if (o = new g(e), !o.isInt() || o.lt(u)) throw Error(jt + o);
    e = o.gt(t) ? l > 0 ? t : u : o;
  }
  for (se = !1, o = new g(Ge(m)), c = g.precision, g.precision = l = m.length * ie * 2; d = Ee(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = Ee(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = Ee(u, a, l, 1).minus(v).abs().cmp(Ee(s, n, l, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], g.precision = c, se = !0, f;
};
D.toHexadecimal = D.toHex = function(e, t) {
  return gl(this, 16, e, t);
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
  return gl(this, 8, e, t);
};
D.toPower = D.pow = function(e) {
  var t, n, a, i, l, r, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(Re(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, l = s.rounding, e.eq(1)) return Q(o, a, l);
  if (t = ze(e.e / ie), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Og)
    return i = Fs(s, o, n, a), e.s < 0 ? new s(1).div(i) : Q(i, a, l);
  if (r = o.s, r < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (r = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = r, o;
  }
  return n = Re(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? r / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Bi(e.times(Ut(o, a + n)), a), i.d && (i = Q(i, a + 5, 1), Nn(i.d, a, l) && (t = a + 10, i = Q(Bi(e.times(Ut(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = Q(i, a + 1, 0)))), i.s = r, se = !0, s.rounding = l, Q(i, a, l));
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
  var t, n, a, i = e.length - 1, l = "", r = e[0];
  if (i > 0) {
    for (l += r, t = 1; t < i; t++)
      a = e[t] + "", n = ie - a.length, n && (l += Ht(n)), l += a;
    r = e[t], a = r + "", n = ie - a.length, n && (l += Ht(n));
  } else if (r === 0)
    return "0";
  for (; r % 10 === 0; ) r /= 10;
  return l + r;
}
function Ke(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(jt + e);
}
function Nn(e, t, n, a) {
  var i, l, r, o;
  for (l = e[0]; l >= 10; l /= 10) --t;
  return --t < 0 ? (t += ie, i = 0) : (i = Math.ceil((t + 1) / ie), t %= ie), l = Re(10, ie - t), o = e[i] % l | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), r = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : r = (n < 4 && o + 1 == l || n > 3 && o + 1 == l / 2) && (e[i + 1] / l / 100 | 0) == Re(10, t - 2) - 1 || (o == l / 2 || o == 0) && (e[i + 1] / l / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), r = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : r = ((a || n < 4) && o + 1 == l || !a && n > 3 && o + 1 == l / 2) && (e[i + 1] / l / 1e3 | 0) == Re(10, t - 3) - 1, r;
}
function aa(e, t, n) {
  for (var a, i = [0], l, r = 0, o = e.length; r < o; ) {
    for (l = i.length; l--; ) i[l] *= t;
    for (i[0] += Ai.indexOf(e.charAt(r++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Ng(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Da(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = gn(e, 1, t.times(i), new e(1));
  for (var l = n; l--; ) {
    var r = t.times(t);
    t = r.times(r).minus(r).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var Ee = /* @__PURE__ */ function() {
  function e(a, i, l) {
    var r, o = 0, s = a.length;
    for (a = a.slice(); s--; )
      r = a[s] * i + o, a[s] = r % l | 0, o = r / l | 0;
    return o && a.unshift(o), a;
  }
  function t(a, i, l, r) {
    var o, s;
    if (l != r)
      s = l > r ? 1 : -1;
    else
      for (o = s = 0; o < l; o++)
        if (a[o] != i[o]) {
          s = a[o] > i[o] ? 1 : -1;
          break;
        }
    return s;
  }
  function n(a, i, l, r) {
    for (var o = 0; l--; )
      a[l] -= o, o = a[l] < i[l] ? 1 : 0, a[l] = o * r + a[l] - i[l];
    for (; !a[0] && a.length > 1; ) a.shift();
  }
  return function(a, i, l, r, o, s) {
    var u, c, d, f, v, m, g, b, h, y, p, S, x, k, A, T, N, j, F, w, P = a.constructor, I = a.s == i.s ? 1 : -1, V = a.d, M = i.d;
    if (!V || !V[0] || !M || !M[0])
      return new P(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (V ? M && V[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          V && V[0] == 0 || !M ? I * 0 : I / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = ie, c = ze(a.e / v) - ze(i.e / v)), F = M.length, N = V.length, h = new P(I), y = h.d = [], d = 0; M[d] == (V[d] || 0); d++) ;
    if (M[d] > (V[d] || 0) && c--, l == null ? (k = l = P.precision, r = P.rounding) : o ? k = l + (a.e - i.e) + 1 : k = l, k < 0)
      y.push(1), m = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], k++; (d < N || f) && k--; d++)
          A = f * s + (V[d] || 0), y[d] = A / M | 0, f = A % M | 0;
        m = f || d < N;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), V = e(V, f, s), F = M.length, N = V.length), T = F, p = V.slice(0, F), S = p.length; S < F; ) p[S++] = 0;
        w = M.slice(), w.unshift(0), j = M[0], M[1] >= s / 2 && ++j;
        do
          f = 0, u = t(M, p, F, S), u < 0 ? (x = p[0], F != S && (x = x * s + (p[1] || 0)), f = x / j | 0, f > 1 ? (f >= s && (f = s - 1), g = e(M, f, s), b = g.length, S = p.length, u = t(g, p, b, S), u == 1 && (f--, n(g, F < b ? w : M, b, s))) : (f == 0 && (u = f = 1), g = M.slice()), b = g.length, b < S && g.unshift(0), n(p, g, S, s), u == -1 && (S = p.length, u = t(M, p, F, S), u < 1 && (f++, n(p, F < S ? w : M, S, s))), S = p.length) : u === 0 && (f++, p = [0]), y[d++] = f, u && p[0] ? p[S++] = V[T] || 0 : (p = [V[T]], S = 1);
        while ((T++ < N || p[0] !== void 0) && k--);
        m = p[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (v == 1)
      h.e = c, Os = m;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, Q(h, o ? l + h.e + 1 : l, r, m);
    }
    return h;
  };
}();
function Q(e, t, n, a) {
  var i, l, r, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (l = t - i, l < 0)
      l += ie, r = t, c = d[f = 0], s = c / Re(10, i - r - 1) % 10 | 0;
    else if (f = Math.ceil((l + 1) / ie), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, l %= ie, r = l - ie + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      l %= ie, r = l - ie + i, s = r < 0 ? 0 : c / Re(10, i - r - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (r < 0 ? c : c % Re(10, i - r - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (l > 0 ? r > 0 ? c / Re(10, i - r) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = Re(10, (ie - t % ie) % ie), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (l == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = Re(10, ie - l), d[f] = r > 0 ? (c / Re(10, i - r) % Re(10, r) | 0) * o : 0), u)
      for (; ; )
        if (f == 0) {
          for (l = 1, r = d[0]; r >= 10; r /= 10) l++;
          for (r = d[0] += o, o = 1; r >= 10; r /= 10) o++;
          l != o && (e.e++, d[0] == ft && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != ft) break;
          d[f--] = 0, o = 1;
        }
    for (l = d.length; d[--l] === 0; ) d.pop();
  }
  return se && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function wt(e, t, n) {
  if (!e.isFinite()) return Hs(e);
  var a, i = e.e, l = Ge(e.d), r = l.length;
  return t ? (n && (a = n - r) > 0 ? l = l.charAt(0) + "." + l.slice(1) + Ht(a) : r > 1 && (l = l.charAt(0) + "." + l.slice(1)), l = l + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (l = "0." + Ht(-i - 1) + l, n && (a = n - r) > 0 && (l += Ht(a))) : i >= r ? (l += Ht(i + 1 - r), n && (a = n - i - 1) > 0 && (l = l + "." + Ht(a))) : ((a = i + 1) < r && (l = l.slice(0, a) + "." + l.slice(a)), n && (a = n - r) > 0 && (i + 1 === r && (l += "."), l += Ht(a))), l;
}
function Ra(e, t) {
  var n = e[0];
  for (t *= ie; n >= 10; n /= 10) t++;
  return t;
}
function Sa(e, t, n) {
  if (t > Lg)
    throw se = !0, n && (e.precision = n), Error(Ls);
  return Q(new e(pa), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Ii) throw Error(Ls);
  return Q(new e(wa), t, n, !0);
}
function Ms(e) {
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
function Fs(e, t, n, a) {
  var i, l = new e(1), r = Math.ceil(a / ie + 4);
  for (se = !1; ; ) {
    if (n % 2 && (l = l.times(t), Tr(l.d, r) && (i = !0)), n = ze(n / 2), n === 0) {
      n = l.d.length - 1, i && l.d[n] === 0 && ++l.d[n];
      break;
    }
    t = t.times(t), Tr(t.d, r);
  }
  return se = !0, l;
}
function Ar(e) {
  return e.d[e.d.length - 1] & 1;
}
function $s(e, t, n) {
  for (var a, i, l = new e(t[0]), r = 0; ++r < t.length; ) {
    if (i = new e(t[r]), !i.s) {
      l = i;
      break;
    }
    a = l.cmp(i), (a === n || a === 0 && l.s === n) && (l = i);
  }
  return l;
}
function Bi(e, t) {
  var n, a, i, l, r, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (se = !1, s = m) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(Re(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = l = r = new f(1), f.precision = s; ; ) {
    if (l = Q(l.times(e), s, 1), n = n.times(++c), o = r.plus(Ee(l, n, s, 1)), Ge(o.d).slice(0, s) === Ge(r.d).slice(0, s)) {
      for (i = d; i--; ) r = Q(r.times(r), s, 1);
      if (t == null)
        if (u < 3 && Nn(r.d, s - a, v, u))
          f.precision = s += 10, n = l = o = new f(1), c = 0, u++;
        else
          return Q(r, f.precision = m, v, se = !0);
      else
        return f.precision = m, r;
    }
    r = o;
  }
}
function Ut(e, t) {
  var n, a, i, l, r, o, s, u, c, d, f, v = 1, m = 10, g = e, b = g.d, h = g.constructor, y = h.rounding, p = h.precision;
  if (g.s < 0 || !b || !b[0] || !g.e && b[0] == 1 && b.length == 1)
    return new h(b && !b[0] ? -1 / 0 : g.s != 1 ? NaN : b ? 0 : g);
  if (t == null ? (se = !1, c = p) : c = t, h.precision = c += m, n = Ge(b), a = n.charAt(0), Math.abs(l = g.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      g = g.times(e), n = Ge(g.d), a = n.charAt(0), v++;
    l = g.e, a > 1 ? (g = new h("0." + n), l++) : g = new h(a + "." + n.slice(1));
  } else
    return u = Sa(h, c + 2, p).times(l + ""), g = Ut(new h(a + "." + n.slice(1)), c - m).plus(u), h.precision = p, t == null ? Q(g, p, y, se = !0) : g;
  for (d = g, s = r = g = Ee(g.minus(1), g.plus(1), c, 1), f = Q(g.times(g), c, 1), i = 3; ; ) {
    if (r = Q(r.times(f), c, 1), u = s.plus(Ee(r, new h(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), l !== 0 && (s = s.plus(Sa(h, c + 2, p).times(l + ""))), s = Ee(s, new h(v), c, 1), t == null)
        if (Nn(s.d, c - m, y, o))
          h.precision = c += m, u = r = g = Ee(d.minus(1), d.plus(1), c, 1), f = Q(g.times(g), c, 1), i = o = 1;
        else
          return Q(s, h.precision = p, y, se = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Hs(e) {
  return String(e.s * e.s / 0);
}
function ia(e, t) {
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
  var n, a, i, l, r, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Ds.test(t)) return ia(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Bg.test(t))
    n = 16, t = t.toLowerCase();
  else if (Ig.test(t))
    n = 2;
  else if (Vg.test(t))
    n = 8;
  else
    throw Error(jt + t);
  for (l = t.search(/p/i), l > 0 ? (s = +t.slice(l + 1), t = t.substring(2, l)) : t = t.slice(2), l = t.indexOf("."), r = l >= 0, a = e.constructor, r && (t = t.replace(".", ""), o = t.length, l = o - l, i = Fs(a, new a(n), l, l * 2)), u = aa(t, n, ft), c = u.length - 1, l = c; u[l] === 0; --l) u.pop();
  return l < 0 ? new a(e.s * 0) : (e.e = Ra(u, c), e.d = u, se = !1, r && (e = Ee(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? Re(2, s) : zn.pow(2, s))), se = !0, e);
}
function Dg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : gn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Da(5, n)), t = gn(e, 2, t, t);
  for (var i, l = new e(5), r = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(l.plus(i.times(r.times(i).minus(o))));
  return t;
}
function gn(e, t, n, a, i) {
  var l, r, o, s, u = e.precision, c = Math.ceil(u / ie);
  for (se = !1, s = n.times(n), o = new e(a); ; ) {
    if (r = Ee(o.times(s), new e(t++ * t++), u, 1), o = i ? a.plus(r) : a.minus(r), a = Ee(r.times(s), new e(t++ * t++), u, 1), r = o.plus(a), r.d[c] !== void 0) {
      for (l = c; r.d[l] === o.d[l] && l--; ) ;
      if (l == -1) break;
    }
    l = o, o = a, a = r, r = l;
  }
  return se = !0, r.d.length = c + 1, r;
}
function Da(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Us(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), l = i.times(0.5);
  if (t = t.abs(), t.lte(l))
    return Ot = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ot = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(l))
      return Ot = Ar(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Ot = Ar(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function gl(e, t, n, a) {
  var i, l, r, o, s, u, c, d, f, v = e.constructor, m = n !== void 0;
  if (m ? (Ke(n, 1, Yt), a === void 0 ? a = v.rounding : Ke(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Hs(e);
  else {
    for (c = wt(e), r = c.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, r >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - r, f.d = aa(wt(f), 10, i), f.e = f.d.length), d = aa(c, 10, i), l = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = m ? "0p+0" : "0";
    else {
      if (r < 0 ? l-- : (e = new v(e), e.d = d, e.e = l, e = Ee(e, f, n, a, 0, i), d = e.d, l = e.e, u = Os), r = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (r !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : r > o || r === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++l, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (r = 0, c = ""; r < s; r++) c += Ai.charAt(d[r]);
      if (m) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (r = t == 16 ? 4 : 3, --s; s % r; s++) c += "0";
            for (d = aa(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (r = 1, c = "1."; r < s; r++) c += Ai.charAt(d[r]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (l < 0 ? "p" : "p+") + l;
      } else if (l < 0) {
        for (; ++l; ) c = "0" + c;
        c = "0." + c;
      } else if (++l > s) for (l -= s; l--; ) c += "0";
      else l < s && (c = c.slice(0, l) + "." + c.slice(l));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function Tr(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Mg(e) {
  return new this(e).abs();
}
function Fg(e) {
  return new this(e).acos();
}
function $g(e) {
  return new this(e).acosh();
}
function Hg(e, t) {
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
  var n, a = this.precision, i = this.rounding, l = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, l, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, l, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = l, this.rounding = 1, n = this.atan(Ee(e, t, l, 1)), t = gt(this, l, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Ee(e, t, l, 1)), n;
}
function qg(e) {
  return new this(e).cbrt();
}
function Xg(e) {
  return Q(e = new this(e), e.e + 1, 2);
}
function Yg(e, t, n) {
  return new this(e).clamp(t, n);
}
function Kg(e) {
  if (!e || typeof e != "object") throw Error(Na + "Object expected");
  var t, n, a, i = e.defaults === !0, l = [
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
  for (t = 0; t < l.length; t += 3)
    if (n = l[t], i && (this[n] = Ti[n]), (a = e[n]) !== void 0)
      if (ze(a) === a && a >= l[t + 1] && a <= l[t + 2]) this[n] = a;
      else throw Error(jt + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ti[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Ns);
      else
        this[n] = !1;
    else
      throw Error(jt + n + ": " + a);
  return this;
}
function Zg(e) {
  return new this(e).cos();
}
function Qg(e) {
  return new this(e).cosh();
}
function Gs(e) {
  var t, n, a;
  function i(l) {
    var r, o, s, u = this;
    if (!(u instanceof i)) return new i(l);
    if (u.constructor = i, Ir(l)) {
      u.s = l.s, se ? !l.d || l.e > i.maxE ? (u.e = NaN, u.d = null) : l.e < i.minE ? (u.e = 0, u.d = [0]) : (u.e = l.e, u.d = l.d.slice()) : (u.e = l.e, u.d = l.d ? l.d.slice() : l.d);
      return;
    }
    if (s = typeof l, s === "number") {
      if (l === 0) {
        u.s = 1 / l < 0 ? -1 : 1, u.e = 0, u.d = [0];
        return;
      }
      if (l < 0 ? (l = -l, u.s = -1) : u.s = 1, l === ~~l && l < 1e7) {
        for (r = 0, o = l; o >= 10; o /= 10) r++;
        se ? r > i.maxE ? (u.e = NaN, u.d = null) : r < i.minE ? (u.e = 0, u.d = [0]) : (u.e = r, u.d = [l]) : (u.e = r, u.d = [l]);
        return;
      }
      if (l * 0 !== 0) {
        l || (u.s = NaN), u.e = NaN, u.d = null;
        return;
      }
      return ia(u, l.toString());
    }
    if (s === "string")
      return (o = l.charCodeAt(0)) === 45 ? (l = l.slice(1), u.s = -1) : (o === 43 && (l = l.slice(1)), u.s = 1), Ds.test(l) ? ia(u, l) : Rg(u, l);
    if (s === "bigint")
      return l < 0 ? (l = -l, u.s = -1) : u.s = 1, ia(u, l.toString());
    throw Error(jt + l);
  }
  if (i.prototype = D, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = Kg, i.clone = Gs, i.isDecimal = Ir, i.abs = Mg, i.acos = Fg, i.acosh = $g, i.add = Hg, i.asin = Ug, i.asinh = Gg, i.atan = jg, i.atanh = zg, i.atan2 = Wg, i.cbrt = qg, i.ceil = Xg, i.clamp = Yg, i.cos = Zg, i.cosh = Qg, i.div = Jg, i.exp = e0, i.floor = t0, i.hypot = n0, i.ln = a0, i.log = i0, i.log10 = r0, i.log2 = l0, i.max = o0, i.min = s0, i.mod = u0, i.mul = c0, i.pow = d0, i.random = f0, i.round = v0, i.sign = h0, i.sin = m0, i.sinh = g0, i.sqrt = y0, i.sub = b0, i.sum = p0, i.tan = w0, i.tanh = S0, i.trunc = k0, e === void 0 && (e = {}), e && e.defaults !== !0)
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
  return Q(e = new this(e), e.e + 1, 3);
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
function Ir(e) {
  return e instanceof zn || e && e.toStringTag === Rs || !1;
}
function a0(e) {
  return new this(e).ln();
}
function i0(e, t) {
  return new this(e).log(t);
}
function l0(e) {
  return new this(e).log(2);
}
function r0(e) {
  return new this(e).log(10);
}
function o0() {
  return $s(this, arguments, -1);
}
function s0() {
  return $s(this, arguments, 1);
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
  var t, n, a, i, l = 0, r = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ke(e, 1, Yt), a = Math.ceil(e / ie), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); l < a; )
        i = t[l], i >= 429e7 ? t[l] = crypto.getRandomValues(new Uint32Array(1))[0] : o[l++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); l < a; )
        i = t[l] + (t[l + 1] << 8) + (t[l + 2] << 16) + ((t[l + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, l) : (o.push(i % 1e7), l += 4);
      l = a / 4;
    } else
      throw Error(Ns);
  else for (; l < a; ) o[l++] = Math.random() * 1e7 | 0;
  for (a = o[--l], e %= ie, a && e && (i = Re(10, ie - e), o[l] = (a / i | 0) * i); o[l] === 0; l--) o.pop();
  if (l < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ie) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < ie && (n -= ie - a);
  }
  return r.e = n, r.d = o, r;
}
function v0(e) {
  return Q(e = new this(e), e.e + 1, this.rounding);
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
  return se = !0, Q(n, this.precision, this.rounding);
}
function w0(e) {
  return new this(e).tan();
}
function S0(e) {
  return new this(e).tanh();
}
function k0(e) {
  return Q(e = new this(e), e.e + 1, 1);
}
D[Symbol.for("nodejs.util.inspect.custom")] = D.toString;
D[Symbol.toStringTag] = "Decimal";
var zn = D.constructor = Gs(Ti);
pa = new zn(pa);
wa = new zn(wa);
var Vi = function(e, t) {
  return Vi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Vi(e, t);
};
function Ma(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Vi(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var Se = function() {
  return Se = Object.assign || function(t) {
    for (var n, a = 1, i = arguments.length; a < i; a++) {
      n = arguments[a];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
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
function ti(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, l; a < i; a++)
    (l || !(a in t)) && (l || (l = Array.prototype.slice.call(t, 0, a)), l[a] = t[a]);
  return e.concat(l || Array.prototype.slice.call(t));
}
function ni(e, t) {
  var n = t && t.cache ? t.cache : T0, a = t && t.serializer ? t.serializer : A0, i = t && t.strategy ? t.strategy : E0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function _0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function x0(e, t, n, a) {
  var i = _0(a) ? a : n(a), l = t.get(i);
  return typeof l > "u" && (l = e.call(this, a), t.set(i, l)), l;
}
function js(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), l = t.get(i);
  return typeof l > "u" && (l = e.apply(this, a), t.set(i, l)), l;
}
function zs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function E0(e, t) {
  var n = e.length === 1 ? x0 : js;
  return zs(e, this, n, t.cache.create(), t.serializer);
}
function P0(e, t) {
  return zs(e, this, js, t.cache.create(), t.serializer);
}
var A0 = function() {
  return JSON.stringify(arguments);
};
function yl() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
yl.prototype.get = function(e) {
  return this.cache[e];
};
yl.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var T0 = {
  create: function() {
    return new yl();
  }
}, ai = {
  variadic: P0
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
function Br(e) {
  return e.type === Ie.literal;
}
function I0(e) {
  return e.type === Ie.argument;
}
function Ws(e) {
  return e.type === Ie.number;
}
function qs(e) {
  return e.type === Ie.date;
}
function Xs(e) {
  return e.type === Ie.time;
}
function Ys(e) {
  return e.type === Ie.select;
}
function Ks(e) {
  return e.type === Ie.plural;
}
function B0(e) {
  return e.type === Ie.pound;
}
function Zs(e) {
  return e.type === Ie.tag;
}
function Qs(e) {
  return !!(e && typeof e == "object" && e.type === yn.number);
}
function Oi(e) {
  return !!(e && typeof e == "object" && e.type === yn.dateTime);
}
var Js = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, V0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function O0(e) {
  var t = {};
  return e.replace(V0, function(n) {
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
    var l = i[a], r = l.split("/");
    if (r.length === 0)
      throw new Error("Invalid number skeleton");
    for (var o = r[0], s = r.slice(1), u = 0, c = s; u < c.length; u++) {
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
var Vr = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, eu = /^(@+)?(\+|#+)?[rs]?$/g, D0 = /(\*)(0+)|(#+)(0+)|(0+)/g, tu = /^(0+)$/;
function Or(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(eu, function(n, a, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length) : i === "+" ? t.minimumSignificantDigits = a.length : a[0] === "#" ? t.maximumSignificantDigits = a.length : (t.minimumSignificantDigits = a.length, t.maximumSignificantDigits = a.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function nu(e) {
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
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !tu.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Lr(e) {
  var t = {}, n = nu(e);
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
          return Se(Se({}, s), Lr(u));
        }, {}));
        continue;
      case "engineering":
        t = Se(Se(Se({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Lr(u));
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
    if (tu.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (Vr.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Vr, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var l = i.options[0];
      l === "w" ? t = Se(Se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : l && (t = Se(Se({}, t), Or(l)));
      continue;
    }
    if (eu.test(i.stem)) {
      t = Se(Se({}, t), Or(i.stem));
      continue;
    }
    var r = nu(i.stem);
    r && (t = Se(Se({}, t), r));
    var o = M0(i.stem);
    o && (t = Se(Se({}, t), o));
  }
  return t;
}
var Qn = {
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
function $0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var l = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        l++, a++;
      var r = 1 + (l & 1), o = l < 2 ? 1 : 3 + (l >> 1), s = "a", u = H0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; r-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function H0(e) {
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
  var i = Qn[a || ""] || Qn[n || ""] || Qn["".concat(n, "-001")] || Qn["001"];
  return i[0];
}
var ii, U0 = new RegExp("^".concat(Js.source, "*")), G0 = new RegExp("".concat(Js.source, "*$"));
function be(e, t) {
  return { start: e, end: t };
}
var j0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), z0 = !!String.fromCodePoint, W0 = !!Object.fromEntries, q0 = !!String.prototype.codePointAt, X0 = !!String.prototype.trimStart, Y0 = !!String.prototype.trimEnd, K0 = !!Number.isSafeInteger, Z0 = K0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Li = !0;
try {
  var Q0 = iu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Li = ((ii = Q0.exec("a")) === null || ii === void 0 ? void 0 : ii[0]) === "a";
} catch {
  Li = !1;
}
var Nr = j0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Ni = z0 ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var a = "", i = t.length, l = 0, r; i > l; ) {
      if (r = t[l++], r > 1114111)
        throw RangeError(r + " is not a valid code point");
      a += r < 65536 ? String.fromCharCode(r) : String.fromCharCode(((r -= 65536) >> 10) + 55296, r % 1024 + 56320);
    }
    return a;
  }
), Rr = (
  // native
  W0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var l = i[a], r = l[0], o = l[1];
        n[r] = o;
      }
      return n;
    }
  )
), au = q0 ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var a = t.length;
    if (!(n < 0 || n >= a)) {
      var i = t.charCodeAt(n), l;
      return i < 55296 || i > 56319 || n + 1 === a || (l = t.charCodeAt(n + 1)) < 56320 || l > 57343 ? i : (i - 55296 << 10) + (l - 56320) + 65536;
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
function iu(e, t) {
  return new RegExp(e, t);
}
var Ri;
if (Li) {
  var Dr = iu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ri = function(t, n) {
    var a;
    Dr.lastIndex = n;
    var i = Dr.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Ri = function(t, n) {
    for (var a = []; ; ) {
      var i = au(t, n);
      if (i === void 0 || lu(i) || iy(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Ni.apply(void 0, a);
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
        var l = this.char();
        if (l === 123) {
          var r = this.parseArgument(t, a);
          if (r.err)
            return r;
          i.push(r.val);
        } else {
          if (l === 125 && t > 0)
            break;
          if (l === 35 && (n === "plural" || n === "selectordinal")) {
            var o = this.clonePosition();
            this.bump(), i.push({
              type: Ie.pound,
              location: be(o, this.clonePosition())
            });
          } else if (l === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(ge.UNMATCHED_CLOSING_TAG, be(this.clonePosition(), this.clonePosition()));
          } else if (l === 60 && !this.ignoreTag && Di(this.peek() || 0)) {
            var r = this.parseTag(t, n);
            if (r.err)
              return r;
            i.push(r.val);
          } else {
            var r = this.parseLiteral(t, n);
            if (r.err)
              return r;
            i.push(r.val);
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
        var l = this.parseMessage(t + 1, n, !0);
        if (l.err)
          return l;
        var r = l.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Di(this.char()))
            return this.error(ge.INVALID_TAG, be(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(ge.UNMATCHED_CLOSING_TAG, be(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ie.tag,
              value: i,
              children: r,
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
      for (this.bump(); !this.isEOF() && ay(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var a = this.clonePosition(), i = ""; ; ) {
        var l = this.tryParseQuote(n);
        if (l) {
          i += l;
          continue;
        }
        var r = this.tryParseUnquoted(t, n);
        if (r) {
          i += r;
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
      return Ni.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Ni(a));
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
      var t = this.clonePosition(), n = this.offset(), a = Ri(this.message, n), i = n + a.length;
      this.bumpTo(i);
      var l = this.clonePosition(), r = be(t, l);
      return { value: a, location: r };
    }, e.prototype.parseArgumentOptions = function(t, n, a, i) {
      var l, r = this.clonePosition(), o = this.parseIdentifierIfPossible().value, s = this.clonePosition();
      switch (o) {
        case "":
          return this.error(ge.EXPECT_ARGUMENT_TYPE, be(r, s));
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
              return this.error(ge.EXPECT_ARGUMENT_STYLE, be(this.clonePosition(), this.clonePosition()));
            var v = be(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var m = this.tryParseArgumentClose(i);
          if (m.err)
            return m;
          var g = be(i, this.clonePosition());
          if (u && Nr(u == null ? void 0 : u.style, "::", 0)) {
            var b = J0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(b, u.styleLocation);
              return d.err ? d : {
                val: { type: Ie.number, value: a, location: g, style: d.val },
                err: null
              };
            } else {
              if (b.length === 0)
                return this.error(ge.EXPECT_DATE_TIME_SKELETON, g);
              var h = b;
              this.locale && (h = $0(b, this.locale));
              var f = {
                type: yn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? O0(h) : {}
              }, y = o === "date" ? Ie.date : Ie.time;
              return {
                val: { type: y, value: a, location: g, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Ie.number : o === "date" ? Ie.date : Ie.time,
              value: a,
              location: g,
              style: (l = u == null ? void 0 : u.style) !== null && l !== void 0 ? l : null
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
          var S = this.parseIdentifierIfPossible(), x = 0;
          if (o !== "select" && S.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, be(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(ge.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ge.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), S = this.parseIdentifierIfPossible(), x = d.val;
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
              options: Rr(k.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: Ie.plural,
              value: a,
              options: Rr(k.val),
              offset: x,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(ge.INVALID_ARGUMENT_TYPE, be(r, s));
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
        a = N0(t);
      } catch {
        return this.error(ge.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: yn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? F0(a) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, a, i) {
      for (var l, r = !1, o = [], s = /* @__PURE__ */ new Set(), u = i.value, c = i.location; ; ) {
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
        u === "other" && (r = !0), this.bumpSpace();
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
        ]), s.add(u), this.bumpSpace(), l = this.parseIdentifierIfPossible(), u = l.value, c = l.location;
      }
      return o.length === 0 ? this.error(n === "select" ? ge.EXPECT_SELECT_ARGUMENT_SELECTOR : ge.EXPECT_PLURAL_ARGUMENT_SELECTOR, be(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !r ? this.error(ge.MISSING_OTHER_CLAUSE, be(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var a = 1, i = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (a = -1);
      for (var l = !1, r = 0; !this.isEOF(); ) {
        var o = this.char();
        if (o >= 48 && o <= 57)
          l = !0, r = r * 10 + (o - 48), this.bump();
        else
          break;
      }
      var s = be(i, this.clonePosition());
      return l ? (r *= a, Z0(r) ? { val: r, err: null } : this.error(n, s)) : this.error(t, s);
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
      var n = au(this.message, t);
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
      if (Nr(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && lu(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), a = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return a ?? null;
    }, e;
  }()
);
function Di(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function ny(e) {
  return Di(e) || e === 47;
}
function ay(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function lu(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function iy(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Mi(e) {
  e.forEach(function(t) {
    if (delete t.location, Ys(t) || Ks(t))
      for (var n in t.options)
        delete t.options[n].location, Mi(t.options[n].value);
    else Ws(t) && Qs(t.style) || (qs(t) || Xs(t)) && Oi(t.style) ? delete t.style.location : Zs(t) && Mi(t.children);
  });
}
function ly(e, t) {
  t === void 0 && (t = {}), t = Se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new ty(e, t).parse();
  if (n.err) {
    var a = SyntaxError(ge[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Mi(n.val), n.val;
}
var bn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(bn || (bn = {}));
var Fa = (
  /** @class */
  function(e) {
    Ma(t, e);
    function t(n, a, i) {
      var l = e.call(this, n) || this;
      return l.code = a, l.originalMessage = i, l;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Mr = (
  /** @class */
  function(e) {
    Ma(t, e);
    function t(n, a, i, l) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), bn.INVALID_VALUE, l) || this;
    }
    return t;
  }(Fa)
), ry = (
  /** @class */
  function(e) {
    Ma(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), bn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Fa)
), oy = (
  /** @class */
  function(e) {
    Ma(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), bn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Fa)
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
function la(e, t, n, a, i, l, r) {
  if (e.length === 1 && Br(e[0]))
    return [
      {
        type: qe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Br(c)) {
      o.push({
        type: qe.literal,
        value: c.value
      });
      continue;
    }
    if (B0(c)) {
      typeof l == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(l)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new oy(d, r);
    var f = i[d];
    if (I0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (qs(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Oi(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Xs(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Oi(c.style) ? c.style.parsedOptions : a.time.medium;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Ws(c)) {
      var v = typeof c.style == "string" ? a.number[c.style] : Qs(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: qe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (Zs(c)) {
      var m = c.children, g = c.value, b = i[g];
      if (!uy(b))
        throw new ry(g, "function", r);
      var h = la(m, t, n, a, i, l), y = b(h.map(function(x) {
        return x.value;
      }));
      Array.isArray(y) || (y = [y]), o.push.apply(o, y.map(function(x) {
        return {
          type: typeof x == "string" ? qe.literal : qe.object,
          value: x
        };
      }));
    }
    if (Ys(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Mr(c.value, f, Object.keys(c.options), r);
      o.push.apply(o, la(p.value, t, n, a, i));
      continue;
    }
    if (Ks(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Fa(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, bn.MISSING_INTL_API, r);
        var S = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[S] || c.options.other;
      }
      if (!p)
        throw new Mr(c.value, f, Object.keys(c.options), r);
      o.push.apply(o, la(p.value, t, n, a, i, f - (c.offset || 0)));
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
function fy(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: ni(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.NumberFormat).bind.apply(t, ti([void 0], n, !1)))();
    }, {
      cache: li(e.number),
      strategy: ai.variadic
    }),
    getDateTimeFormat: ni(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, ti([void 0], n, !1)))();
    }, {
      cache: li(e.dateTime),
      strategy: ai.variadic
    }),
    getPluralRules: ni(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, ti([void 0], n, !1)))();
    }, {
      cache: li(e.pluralRules),
      strategy: ai.variadic
    })
  };
}
var vy = (
  /** @class */
  function() {
    function e(t, n, a, i) {
      n === void 0 && (n = e.defaultLocale);
      var l = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(s) {
        var u = l.formatToParts(s);
        if (u.length === 1)
          return u[0].value;
        var c = u.reduce(function(d, f) {
          return !d.length || f.type !== qe.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(s) {
        return la(l.ast, l.locales, l.formatters, l.formats, s, void 0, l.message);
      }, this.resolvedOptions = function() {
        var s;
        return {
          locale: ((s = l.resolvedLocale) === null || s === void 0 ? void 0 : s.toString()) || Intl.NumberFormat.supportedLocalesOf(l.locales)[0]
        };
      }, this.getAst = function() {
        return l.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var r = i || {};
        r.formatters;
        var o = C0(r, ["formatters"]);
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
    }, e.__parse = ly, e.formats = {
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
      let l = String(i).replace(/[^a-zA-Z]/g, "-");
      for (; !t(l); )
        l = l.split("-").slice(0, -1).join("-") || "en";
      e.set(i, l);
    }
    return e.get(i);
  }
  return Object.freeze({ getLanguage: n, format: ({ translation: i, language: l, params: r }) => {
    const o = !Object.values(r || {}).find((u) => typeof u == "function"), s = n(l);
    return new hy(i, s, void 0, {
      ignoreTag: o
    }).format(r);
  } });
}, gy = () => (e, t) => (t.setFinalFormatter(my()), e), yy = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, by = "Set your own", py = "Other", wy = "Pick an amount", Sy = "Close", ky = "Copy", Cy = "Copied", _y = "Copy failed", xy = "Select a color", Ey = "Color picker", Py = "Color picker for {label}", Ay = "Open color picker. Current color: {color}", Ty = "Open color picker. No color selected", Iy = "Clear color selection", By = {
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
  color_picker_open_empty: Ty,
  clear_color: Iy
}, Vy = ["en"], Oy = [...Vy, "en-US"], Ly = {
  en: By
}, ru = om().use(sm()).use(Uh()).use(gy()), Ny = window.location.hostname.startsWith("deploy-preview");
Ny && ru.use(rm({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const lt = ru.init({
  availableLanguages: [...Oy],
  language: "en",
  staticData: Ly
}), Ry = (e) => e == null ? !0 : Number(e) >= 0 && new zn(Number(e)).modulo(0.01).toNumber() === 0, Dy = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : lt.t("rules.positive_integer"), My = (e = 240) => (t) => (t || "").length <= e || lt.t("rules.max_length", { limit: e }), Fy = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || lt.t("rules.min_length", { limit: e }), $y = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || lt.t("rules.max_value", { limit: e }), Hy = (e = 0, t) => (n) => Number(n) >= e || t || lt.t("rules.min_value", { limit: e }), Uy = (e) => {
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
}, Yy = (e) => (t) => (t == null ? void 0 : t.length) >= e || lt.t("rules.array_min_length", { limit: e }), ou = Pe({
  data() {
    return {
      rules: {
        arrayMinLength: Yy,
        domain: Gy,
        email: zy,
        emailName: Wy,
        maxlength: My,
        maxTwoDecimal: Ry,
        maxValue: $y,
        minlength: Fy,
        minValue: Hy,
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
  mixins: [ou],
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
function Zy(e, t, n, a, i, l) {
  return H(), Te(Ln, J({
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
  }), Ca({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: fe(() => [
        xe(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const su = /* @__PURE__ */ Oe(Ky, [["render", Zy], ["__scopeId", "data-v-7750213e"]]), Qy = /* @__PURE__ */ Pe({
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
    const n = e, a = t, i = q(!1), l = q(null), r = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), o = _(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = r.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${r.format(new Date(c[c.length - 1]))}`;
    });
    function s(c) {
      i.value = c, l.value = null;
    }
    function u(c) {
      if (Array.isArray(c) && c.length < 2) {
        l.value = c;
        return;
      }
      a("update:modelValue", c), s(!1);
    }
    return (c, d) => (H(), Te(jn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: fe(({ props: f }) => [
        E(Ln, J({ ...c.$attrs, ...f }, {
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
        E(Vs, {
          "model-value": l.value ?? e.modelValue,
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
    var r;
    const n = e, a = t, i = (r = Hr()) == null ? void 0 : r.appContext.config.globalProperties.$router;
    function l(o, s) {
      o.to && i && i.push(o.to), a("select", o, s);
    }
    return (o, s) => (H(), Te(pe(jn), {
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
            C("span", Jy, ce(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: fe(() => [
        E(pe(rs), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: fe(() => [
            (H(!0), Y(we, null, ct(n.items, (u, c) => (H(), Te(pe(On), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => l(u, c)
            }, {
              default: fe(() => [
                C("div", eb, [
                  E(pe(Ce), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: fe(() => [
                      Xe(ce(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", tb, [
                    C("span", nb, ce(u.title), 1),
                    C("span", ab, ce(u.text), 1)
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
}), lb = /* @__PURE__ */ Oe(ib, [["__scopeId", "data-v-b5e0b226"]]), rb = ["aria-disabled", "aria-label"], ob = /* @__PURE__ */ Pe({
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
    ]), l = (r) => {
      n.disabled || a("click", r);
    };
    return (r, o) => (H(), Y("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: G(i.value),
      style: te({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: l
    }, [
      xe(r.$slots, "default", {}, void 0, !0)
    ], 14, rb));
  }
}), Fi = /* @__PURE__ */ Oe(ob, [["__scopeId", "data-v-cc98c1b9"]]), sb = { class: "gs-tooltip" }, ub = { class: "gs-tooltip__popup" }, cb = /* @__PURE__ */ Pe({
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
    return (i, l) => (H(), Y("div", sb, [
      E(Qv, {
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
        activator: fe(({ props: r }) => [
          i.$slots.activator ? xe(i.$slots, "activator", { props: r }, void 0, !0, 0) : (H(), Y("div", J({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, r), [
            E(Ce, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: fe(() => [
          C("div", ub, ce(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), uu = /* @__PURE__ */ Oe(cb, [["__scopeId", "data-v-f2322950"]]), db = { class: "gs-preset-input" }, fb = {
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
    const { t: n } = Sn(), a = e, i = _(() => a.presets.findIndex((c) => c.value === a.modelValue)), l = q(!1);
    St(() => {
      l.value = a.modelValue ? i.value === -1 : !1;
    });
    const r = t;
    function o(c) {
      const d = typeof c == "number" ? c : Number(c);
      r("update:model-value", d);
    }
    function s(c) {
      l.value = !1, r("update:model-value", a.presets[c].value);
    }
    function u() {
      l.value = !0, r("update:model-value", 0);
    }
    return (c, d) => (H(), Y("div", db, [
      C("div", fb, [
        (H(!0), Y(we, null, ct(a.presets, (f, v) => (H(), Te(Fi, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !l.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (m) => s(v)
        }, {
          default: fe(() => [
            C("div", vb, [
              C("div", hb, [
                Xe(ce(f.label) + " ", 1),
                f.info ? (H(), Te(uu, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : ye("", !0)
              ]),
              C("div", mb, ce(a.prefix || "") + ce(f.value) + ce(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        E(Fi, {
          "aria-label": c.$t("set_your_own"),
          selected: l.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: fe(() => [
            C("div", gb, [
              C("div", yb, ce(pe(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      l.value ? (H(), Y("div", bb, [
        E(su, {
          "hide-details": a.inputHideDetails ?? !1,
          label: a.inputLabel || "",
          "model-value": a.modelValue,
          placeholder: a.inputPlaceholder,
          rules: a.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, Ca({ _: 2 }, [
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
}), wb = /* @__PURE__ */ Oe(pb, [["__scopeId", "data-v-4fa71879"]]), Sb = {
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
    const n = e, a = t, i = _(() => ({
      "--simple-table-min-height": n.minHeight
    })), l = (r) => {
      n.rowsClickable && a("row-click", r);
    };
    return (r, o) => (H(), Y("div", {
      class: G(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (H(), Y("div", Sb, [
        (H(!0), Y(we, null, ct(e.skeletonRowCount, (s) => (H(), Te(Kv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (H(), Y(we, { key: 1 }, [
        C("div", kb, [
          (H(!0), Y(we, null, ct(e.columns, (s) => (H(), Y("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ce(s.label), 9, Cb))), 128))
        ]),
        (H(!0), Y(we, null, ct(e.items, (s) => (H(), Te(wn(e.rowsClickable ? "button" : "div"), J({
          key: s.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (u) => l(s)
        }), {
          default: fe(() => [
            xe(r.$slots, "row", { item: s })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (H(), Y("div", _b, [
        xe(r.$slots, "empty")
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
}, Tb = {
  key: 2,
  class: "gs-layout-card__footer"
}, Ib = /* @__PURE__ */ Pe({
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
    const t = e, n = yu(), a = zr(), i = _(() => [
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
    ]), l = _(() => {
      const r = { ...n };
      return delete r.class, r;
    });
    return (r, o) => (H(), Y("section", J({ class: i.value }, l.value), [
      e.title || e.description || r.$slots.header || r.$slots.actions ? (H(), Y("header", {
        key: 0,
        class: G([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": r.$slots.actions }
        ])
      }, [
        xe(r.$slots, "header", {}, () => [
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
            e.description ? (H(), Y("p", Eb, ce(e.description), 1)) : ye("", !0)
          ], 2)
        ], !0),
        r.$slots.actions ? (H(), Y("div", Pb, [
          xe(r.$slots, "actions", {}, void 0, !0)
        ])) : ye("", !0)
      ], 2)) : ye("", !0),
      r.$slots.default ? (H(), Y("div", Ab, [
        xe(r.$slots, "default", {}, void 0, !0)
      ])) : ye("", !0),
      r.$slots.footer ? (H(), Y("div", Tb, [
        xe(r.$slots, "footer", {}, void 0, !0)
      ])) : ye("", !0)
    ], 16));
  }
}), Bb = /* @__PURE__ */ Oe(Ib, [["__scopeId", "data-v-184a34e0"]]), Vb = {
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
}, Ob = bu({
  icons: {
    defaultSet: "mdi",
    aliases: wc,
    sets: {
      mdi: Sc
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Vb
    }
  }
});
function Lb(e) {
  e.use(um, { tolgee: lt }).use(Ob);
}
const Nb = {
  GsButton: uh,
  GsAlertBar: rh,
  GsFilter: yg,
  GsMediaCard: jm,
  GsAmountPicker: Rm,
  GsSideSheet: eg,
  GsEmptyState: rg,
  GsCopyButton: Bs,
  GsCodeBlock: pm,
  GsColorPicker: Cm,
  GsTabs: kg,
  GsTag: xg,
  GsSelect: Pg,
  GsDivider: Tg,
  GsInput: su,
  GsDateInput: Qy,
  RulesMixin: ou,
  GsActionButton: lb,
  GsActionCard: Fi,
  GsTooltip: uu,
  GsPresetInput: wb,
  GsSimpleTable: xb,
  GsLayoutCard: Bb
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
  lb as GsActionButton,
  Fi as GsActionCard,
  rh as GsAlertBar,
  Rm as GsAmountPicker,
  uh as GsButton,
  pm as GsCodeBlock,
  Cm as GsColorPicker,
  Bs as GsCopyButton,
  Qy as GsDateInput,
  Tg as GsDivider,
  rg as GsEmptyState,
  yg as GsFilter,
  su as GsInput,
  Bb as GsLayoutCard,
  jm as GsMediaCard,
  wb as GsPresetInput,
  Pg as GsSelect,
  eg as GsSideSheet,
  xb as GsSimpleTable,
  kg as GsTabs,
  xg as GsTag,
  uu as GsTooltip,
  ou as RulesMixin,
  Fb as default
};
