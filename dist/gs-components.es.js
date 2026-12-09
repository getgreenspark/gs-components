import { reactive as en, watchEffect as vt, toRef as R, Fragment as pe, shallowRef as re, capitalize as Fr, camelize as $i, isVNode as su, Comment as uu, unref as ye, warn as ka, getCurrentInstance as Hr, inject as Ve, computed as _, provide as nt, ref as q, defineComponent as Ae, h as Dn, onBeforeUnmount as Ze, watch as le, readonly as Ui, onScopeDispose as Qe, effectScope as Gi, toRaw as Le, TransitionGroup as ji, Transition as tn, createVNode as E, mergeProps as Q, toRefs as cu, createElementVNode as C, normalizeStyle as te, normalizeClass as G, toValue as Lt, isRef as oi, onBeforeMount as wn, nextTick as Ne, withDirectives as je, vShow as ln, onMounted as St, onUpdated as du, useId as Nt, Text as fu, resolveDynamicComponent as Sn, toDisplayString as ce, Teleport as vu, onDeactivated as hu, cloneVNode as mu, createTextVNode as Xe, normalizeProps as $r, guardReactiveProps as Ur, onUnmounted as zi, openBlock as U, createElementBlock as Y, createCommentVNode as we, createBlock as Ie, withCtx as fe, renderSlot as xe, renderList as ct, withKeys as dn, withModifiers as on, createSlots as Ca, useSlots as Gr, useAttrs as jr } from "vue";
import { createVuetify as gu } from "vuetify";
function $(e, t) {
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
const de = $({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component"), Oe = typeof window < "u", Wi = Oe && "IntersectionObserver" in window, bl = Oe && "EyeDropper" in window;
function pl(e, t, n) {
  yu(e, t), t.set(e, n);
}
function yu(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function wl(e, t, n) {
  return e.set(zr(e, t), n), n;
}
function Pt(e, t) {
  return e.get(zr(e, t));
}
function zr(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function Wr(e, t, n) {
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
  return e == null || !t || typeof t != "string" ? n : e[t] !== void 0 ? e[t] : (t = t.replace(/\[(\w+)\]/g, ".$1"), t = t.replace(/^\./, ""), Wr(e, t.split("."), n));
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
  if (Array.isArray(t)) return Wr(e, t, n);
  if (typeof t != "function") return n;
  const a = t(e, n);
  return typeof a > "u" ? n : a;
}
function qi(e) {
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
function si(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Sl(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function qr(e) {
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
function jt(e, t) {
  const n = {
    ...e
  };
  return t.forEach((a) => delete n[a]), n;
}
const Xr = /^on[^a-z]/, Yr = (e) => Xr.test(e), wu = ["onAfterscriptexecute", "onAnimationcancel", "onAnimationend", "onAnimationiteration", "onAnimationstart", "onAuxclick", "onBeforeinput", "onBeforescriptexecute", "onChange", "onClick", "onCompositionend", "onCompositionstart", "onCompositionupdate", "onContextmenu", "onCopy", "onCut", "onDblclick", "onFocusin", "onFocusout", "onFullscreenchange", "onFullscreenerror", "onGesturechange", "onGestureend", "onGesturestart", "onGotpointercapture", "onInput", "onKeydown", "onKeypress", "onKeyup", "onLostpointercapture", "onMousedown", "onMousemove", "onMouseout", "onMouseover", "onMouseup", "onMousewheel", "onPaste", "onPointercancel", "onPointerdown", "onPointerenter", "onPointerleave", "onPointermove", "onPointerout", "onPointerover", "onPointerup", "onReset", "onSelect", "onSubmit", "onTouchcancel", "onTouchend", "onTouchmove", "onTouchstart", "onTransitioncancel", "onTransitionend", "onTransitionrun", "onTransitionstart", "onWheel"];
function Kr(e) {
  const [t, n] = Cl(e, [Xr]), a = jt(t, wu), [i, l] = Cl(n, ["class", "style", "id", /^data-/]);
  return Object.assign(i, t), Object.assign(l, a), [i, l];
}
function et(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Su(e, t) {
  let n = 0;
  const a = function() {
    for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
      l[r] = arguments[r];
    clearTimeout(n), n = setTimeout(() => e(...l), ye(t));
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
    const l = e[i], r = t[i];
    if (Sl(l) && Sl(r)) {
      a[i] = Tt(l, r, n);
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
function Zr(e) {
  return e.map((t) => t.type === pe ? Zr(t.children) : t).flat();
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
class Cu {
  constructor(t) {
    pl(this, sn, []), pl(this, Kt, 0), this.size = t;
  }
  get isFull() {
    return Pt(sn, this).length === this.size;
  }
  push(t) {
    Pt(sn, this)[Pt(Kt, this)] = t, wl(Kt, this, (Pt(Kt, this) + 1) % this.size);
  }
  values() {
    return Pt(sn, this).slice(Pt(Kt, this)).concat(Pt(sn, this).slice(0, Pt(Kt, this)));
  }
  clear() {
    Pt(sn, this).length = 0, wl(Kt, this, 0);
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
function Xi(e) {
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
function Qr(e) {
  return e[2].toLowerCase() + e.slice(3);
}
const Ye = () => [Function, Array];
function El(e, t) {
  return t = "on" + Fr(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Jr(e) {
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
function eo(e, t, n) {
  let a, i = e.indexOf(document.activeElement);
  const l = t === "next" ? 1 : -1;
  do
    i += l, a = e[i];
  while ((!a || a.offsetParent == null || !((n == null ? void 0 : n(a)) ?? !0)) && i < e.length && i >= 0);
  return a;
}
function Pn(e, t) {
  var a, i, l, r;
  const n = An(e);
  if (t == null)
    (e === document.activeElement || !e.contains(document.activeElement)) && ((a = n[0]) == null || a.focus());
  else if (t === "first")
    (i = n[0]) == null || i.focus();
  else if (t === "last")
    (l = n.at(-1)) == null || l.focus();
  else if (typeof t == "number")
    (r = n[t]) == null || r.focus();
  else {
    const o = eo(n, t);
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
function to(e) {
  return e.some((t) => su(t) ? t.type === uu ? !1 : t.type !== pe || to(t.children) : !0) ? e : null;
}
function xu(e, t) {
  if (!Oe || e === 0)
    return t(), () => {
    };
  const n = window.setTimeout(t, e);
  return () => window.clearTimeout(n);
}
function Eu(e, t) {
  const n = e.clientX, a = e.clientY, i = t.getBoundingClientRect(), l = i.left, r = i.top, o = i.right, s = i.bottom;
  return n >= l && n <= o && a >= r && a <= s;
}
function ca() {
  const e = re(), t = (n) => {
    e.value = n;
  };
  return Object.defineProperty(t, "value", {
    enumerable: !0,
    get: () => e.value,
    set: (n) => e.value = n
  }), Object.defineProperty(t, "el", {
    enumerable: !0,
    get: () => qr(e.value)
  }), t;
}
function Pl(e) {
  const t = e.key.length === 1, n = !e.ctrlKey && !e.metaKey && !e.altKey;
  return t && n;
}
function no(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Pu(e) {
  const t = {};
  for (const n in e)
    t[$i(n)] = e[n];
  return t;
}
const ao = ["top", "bottom"], Au = ["start", "end", "left", "right"];
function ui(e, t) {
  let [n, a] = e.split(" ");
  return a || (a = sa(ao, n) ? "start" : sa(Au, n) ? "top" : "center"), {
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
function Il(e) {
  return {
    side: e.align,
    align: e.side
  };
}
function Tl(e) {
  return sa(ao, e.side) ? "y" : "x";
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
function Vl(e, t) {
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
function io(e) {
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
function Yi(e) {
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
const ta = /* @__PURE__ */ new WeakMap();
function Tu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Yr(n)) {
      const a = Qr(n), i = ta.get(e);
      if (t[n] == null)
        i == null || i.forEach((l) => {
          const [r, o] = l;
          r === a && (e.removeEventListener(a, o), i.delete(l));
        });
      else if (!i || ![...i].some((l) => l[0] === a && l[1] === t[n])) {
        e.addEventListener(a, t[n]);
        const l = i || /* @__PURE__ */ new Set();
        l.add([a, t[n]]), ta.has(e) || ta.set(e, l);
      }
    } else
      t[n] == null ? e.removeAttribute(n) : e.setAttribute(n, t[n]);
  });
}
function Vu(e, t) {
  Object.keys(t).forEach((n) => {
    if (Yr(n)) {
      const a = Qr(n), i = ta.get(e);
      i == null || i.forEach((l) => {
        const [r, o] = l;
        r === a && (e.removeEventListener(a, o), i.delete(l));
      });
    } else
      e.removeAttribute(n);
  });
}
const un = 2.4, Bl = 0.2126729, Ol = 0.7151522, Ll = 0.072175, Bu = 0.55, Ou = 0.58, Lu = 0.57, Nu = 0.62, Kn = 0.03, Nl = 1.45, Ru = 5e-4, Du = 1.25, Mu = 1.25, Rl = 0.078, Dl = 12.82051282051282, Zn = 0.06, Ml = 1e-3;
function Fl(e, t) {
  const n = (e.r / 255) ** un, a = (e.g / 255) ** un, i = (e.b / 255) ** un, l = (t.r / 255) ** un, r = (t.g / 255) ** un, o = (t.b / 255) ** un;
  let s = n * Bl + a * Ol + i * Ll, u = l * Bl + r * Ol + o * Ll;
  if (s <= Kn && (s += (Kn - s) ** Nl), u <= Kn && (u += (Kn - u) ** Nl), Math.abs(u - s) < Ru) return 0;
  let c;
  if (u > s) {
    const d = (u ** Bu - s ** Ou) * Du;
    c = d < Ml ? 0 : d < Rl ? d - d * Dl * Zn : d - Zn;
  } else {
    const d = (u ** Nu - s ** Lu) * Mu;
    c = d > -Ml ? 0 : d > -Rl ? d - d * Dl * Zn : d + Zn;
  }
  return c * 100;
}
function Ut(e) {
  ka(`Vuetify: ${e}`);
}
function lo(e) {
  ka(`Vuetify error: ${e}`);
}
function Fu(e, t) {
  t = Array.isArray(t) ? t.slice(0, -1).map((n) => `'${n}'`).join(", ") + ` or '${t.at(-1)}'` : `'${t}'`, ka(`[Vuetify UPGRADE] '${e}' is deprecated, use ${t} instead.`);
}
const Hu = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], $u = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
function Uu(e) {
  let {
    r: t,
    g: n,
    b: a
  } = e;
  const i = [0, 0, 0], l = $u, r = Hu;
  t = l(t / 255), n = l(n / 255), a = l(a / 255);
  for (let o = 0; o < 3; ++o)
    i[o] = r[o][0] * t + r[o][1] * n + r[o][2] * a;
  return i;
}
function ci(e) {
  return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function Gu(e) {
  return ci(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
const Hl = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, ju = {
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
  hsl: (e, t, n, a) => $l({
    h: e,
    s: t,
    l: n,
    a
  }),
  hsla: (e, t, n, a) => $l({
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
  if (typeof e == "string" && Hl.test(e)) {
    const {
      groups: t
    } = e.match(Hl), {
      fn: n,
      values: a
    } = t, i = a.split(/,\s*|\s*\/\s*|\s+/).map((l, r) => l.endsWith("%") || // unitless slv are %
    r > 0 && r < 3 && ["hsl", "hsla", "hsv", "hsva"].includes(n) ? parseFloat(l) / 100 : parseFloat(l));
    return ju[n](...i);
  } else if (typeof e == "string") {
    let t = e.startsWith("#") ? e.slice(1) : e;
    [3, 4].includes(t.length) ? t = t.split("").map((a) => a + a).join("") : [6, 8].includes(t.length) || Ut(`'${e}' is not a valid hex(a) color`);
    const n = parseInt(t, 16);
    return (isNaN(n) || n < 0 || n > 4294967295) && Ut(`'${e}' is not a valid hex(a) color`), so(t);
  } else if (typeof e == "object") {
    if (Zt(e, ["r", "g", "b"]))
      return e;
    if (Zt(e, ["h", "s", "l"]))
      return bt(Ki(e));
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
function $l(e) {
  return bt(Ki(e));
}
function Mn(e) {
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
function di(e) {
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
function Ki(e) {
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
function ro(e) {
  let {
    r: t,
    g: n,
    b: a,
    a: i
  } = e;
  return i === void 0 ? `rgb(${t}, ${n}, ${a})` : `rgba(${t}, ${n}, ${a}, ${i})`;
}
function oo(e) {
  return ro(bt(e));
}
function Qn(e) {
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
  return `#${[Qn(t), Qn(n), Qn(a), i !== void 0 ? Qn(Math.round(i * 255)) : ""].join("")}`;
}
function so(e) {
  e = qu(e);
  let [t, n, a, i] = ku(e, 2).map((l) => parseInt(l, 16));
  return i = i === void 0 ? i : i / 255, {
    r: t,
    g: n,
    b: a,
    a: i
  };
}
function Wu(e) {
  const t = so(e);
  return Mn(t);
}
function uo(e) {
  return zu(bt(e));
}
function qu(e) {
  return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((t) => t + t).join("")), e.length !== 6 && (e = xl(xl(e, 6), 8, "F")), e;
}
function Ul(e) {
  const t = Vt(e);
  return Uu(t)[1];
}
function Xu(e, t) {
  const n = Ul(e), a = Ul(t), i = Math.max(n, a), l = Math.min(n, a);
  return (i + 0.05) / (l + 0.05);
}
function Yu(e) {
  const t = Math.abs(Fl(Vt(0), Vt(e)));
  return Math.abs(Fl(Vt(16777215), Vt(e))) > Math.min(t, 50) ? "#fff" : "#000";
}
function Fe(e, t) {
  const n = Hr();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function kt() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "composables";
  const t = Fe(e).type;
  return Qt((t == null ? void 0 : t.aliasName) || (t == null ? void 0 : t.name));
}
function Ku(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Fe("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const da = Symbol.for("vuetify:defaults");
function Zi() {
  const e = Ve(da);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function rn(e, t) {
  const n = Zi(), a = q(e), i = _(() => {
    if (ye(t == null ? void 0 : t.disabled)) return n.value;
    const r = ye(t == null ? void 0 : t.scoped), o = ye(t == null ? void 0 : t.reset), s = ye(t == null ? void 0 : t.root);
    if (a.value == null && !(r || o || s)) return n.value;
    let u = Tt(a.value, {
      prev: n.value
    });
    if (r) return u;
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
  return nt(da, i), i;
}
function Zu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[Qt(t)] < "u");
}
function Qu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Zi();
  const a = Fe("useDefaults");
  if (t = t ?? a.type.name ?? a.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = _(() => {
    var s;
    return (s = n.value) == null ? void 0 : s[e._as ?? t];
  }), l = new Proxy(e, {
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
  }), r = re();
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
    const s = Ku(da, a);
    nt(da, _(() => r.value ? Tt((s == null ? void 0 : s.value) ?? {}, r.value) : s == null ? void 0 : s.value));
  }
  return {
    props: l,
    provideSubDefaults: o
  };
}
function Ct(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Ut("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = $(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(a) {
      return _a(a, t);
    }, e.props._as = String, e.setup = function(a, i) {
      const l = Zi();
      if (!l.value) return e._setup(a, i);
      const {
        props: r,
        provideSubDefaults: o
      } = Qu(a, a._as ?? e.name, l), s = e._setup(r, i);
      return o(), s;
    };
  }
  return e;
}
function ee() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? Ct : Ae)(t);
}
function xa(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "div", n = arguments.length > 2 ? arguments[2] : void 0;
  return ee()({
    name: n ?? Fr($i(e.replace(/__/g, "-"))),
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
        return Dn(a.tag, {
          class: [e, a.class],
          style: a.style
        }, (r = l.default) == null ? void 0 : r.call(l));
      };
    }
  });
}
function co(e) {
  if (typeof e.getRootNode != "function") {
    for (; e.parentNode; ) e = e.parentNode;
    return e !== document ? null : document;
  }
  const t = e.getRootNode();
  return t !== document && t.getRootNode({
    composed: !0
  }) !== document ? null : t;
}
const fa = "cubic-bezier(0.4, 0, 0.2, 1)", Ju = "cubic-bezier(0.0, 0, 0.2, 1)", ec = "cubic-bezier(0.4, 0, 1, 1)";
function fo(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  for (; e; ) {
    if (t ? tc(e) : Qi(e)) return e;
    e = e.parentElement;
  }
  return document.scrollingElement;
}
function va(e, t) {
  const n = [];
  if (t && e && !t.contains(e)) return n;
  for (; e && (Qi(e) && n.push(e), e !== t); )
    e = e.parentElement;
  return n;
}
function Qi(e) {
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
  const t = Fe("useRender");
  t.render = e;
}
function mn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "content";
  const n = ca(), a = q();
  if (Oe) {
    const i = new ResizeObserver((l) => {
      e == null || e(l, i), l.length && (t === "content" ? a.value = l[0].contentRect : a.value = l[0].target.getBoundingClientRect());
    });
    Ze(() => {
      i.disconnect();
    }), le(() => n.el, (l, r) => {
      r && (i.unobserve(r), a.value = void 0), l && i.observe(l);
    }, {
      flush: "post"
    });
  }
  return {
    resizeRef: n,
    contentRect: Ui(a)
  };
}
function an(e, t) {
  let n;
  function a() {
    n = Gi(), n.run(() => t.length ? t(() => {
      n == null || n.stop(), a();
    }) : t());
  }
  le(e, (i) => {
    i && !n ? a() : i || (n == null || n.stop(), n = void 0);
  }, {
    immediate: !0
  }), Qe(() => {
    n == null || n.stop();
  });
}
function Pe(e, t, n) {
  let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : (d) => d, i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : (d) => d;
  const l = Fe("useProxiedModel"), r = q(e[t] !== void 0 ? e[t] : n), o = Qt(t), u = o !== t ? _(() => {
    var d, f, v, g;
    return e[t], !!(((d = l.vnode.props) != null && d.hasOwnProperty(t) || (f = l.vnode.props) != null && f.hasOwnProperty(o)) && ((v = l.vnode.props) != null && v.hasOwnProperty(`onUpdate:${t}`) || (g = l.vnode.props) != null && g.hasOwnProperty(`onUpdate:${o}`)));
  }) : _(() => {
    var d, f;
    return e[t], !!((d = l.vnode.props) != null && d.hasOwnProperty(t) && ((f = l.vnode.props) != null && f.hasOwnProperty(`onUpdate:${t}`)));
  });
  nn(() => !u.value, () => {
    le(() => e[t], (d) => {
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
const vo = Symbol.for("vuetify:locale");
function Fn() {
  const e = Ve(vo);
  if (!e) throw new Error("[Vuetify] Could not find injected locale instance");
  return e;
}
function rt() {
  const e = Ve(vo);
  if (!e) throw new Error("[Vuetify] Could not find injected rtl instance");
  return {
    isRtl: e.isRtl,
    rtlClasses: e.rtlClasses
  };
}
const fi = Symbol.for("vuetify:theme"), He = $({
  theme: String
}, "theme");
function We(e) {
  Fe("provideTheme");
  const t = Ve(fi, null);
  if (!t) throw new Error("Could not find Vuetify theme injection");
  const n = R(() => e.theme ?? t.name.value), a = R(() => t.themes.value[n.value]), i = R(() => t.isDisabled ? void 0 : `v-theme--${n.value}`), l = {
    ...t,
    name: n,
    current: a,
    themeClasses: i
  };
  return nt(fi, l), l;
}
function ac() {
  Fe("useTheme");
  const e = Ve(fi, null);
  if (!e) throw new Error("Could not find Vuetify theme injection");
  return e;
}
const $e = $({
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
function at(e, t, n) {
  return ee()({
    name: e,
    props: ic({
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
        const o = a.group ? ji : tn;
        return Dn(o, {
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
function ho(e, t) {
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
      const r = a.group ? ji : tn;
      return () => Dn(r, {
        name: a.disabled ? "" : e,
        css: !a.disabled,
        // mode: props.mode, // TODO: vuejs/vue-next#3104
        ...a.disabled ? {} : t
      }, l.default);
    }
  });
}
function mo() {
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
const lc = $({
  target: [Object, Array]
}, "v-dialog-transition"), Ga = /* @__PURE__ */ new WeakMap(), Ji = ee()({
  name: "VDialogTransition",
  props: lc(),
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
        await new Promise((g) => requestAnimationFrame(g)), await new Promise((g) => requestAnimationFrame(g)), i.style.visibility = "";
        const r = jl(e.target, i), {
          x: o,
          y: s,
          sx: u,
          sy: c,
          speed: d
        } = r;
        Ga.set(i, r);
        const f = fn(i, [{
          transform: `translate(${o}px, ${s}px) scale(${u}, ${c})`,
          opacity: 0
        }, {}], {
          duration: 225 * d,
          easing: Ju
        });
        (v = Gl(i)) == null || v.forEach((g) => {
          fn(g, [{
            opacity: 0
          }, {
            opacity: 0,
            offset: 0.33
          }, {}], {
            duration: 225 * 2 * d,
            easing: fa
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
        await new Promise((g) => requestAnimationFrame(g));
        let r;
        !Ga.has(i) || Array.isArray(e.target) || e.target.offsetParent || e.target.getClientRects().length ? r = jl(e.target, i) : r = Ga.get(i);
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
          easing: ec
        }).finished.then(() => l()), (v = Gl(i)) == null || v.forEach((g) => {
          fn(g, [{}, {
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
    return () => e.target ? E(tn, Q({
      name: "dialog-transition"
    }, a, {
      css: !1
    }), n) : E(tn, {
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
  const n = io(e), a = Yi(t), [i, l] = getComputedStyle(t).transformOrigin.split(" ").map((h) => parseFloat(h)), [r, o] = getComputedStyle(t).getPropertyValue("--v-overlay-anchor-origin").split(" ");
  let s = n.left + n.width / 2;
  r === "left" || o === "left" ? s -= n.width / 2 : (r === "right" || o === "right") && (s += n.width / 2);
  let u = n.top + n.height / 2;
  r === "top" || o === "top" ? u -= n.height / 2 : (r === "bottom" || o === "bottom") && (u += n.height / 2);
  const c = n.width / a.width, d = n.height / a.height, f = Math.max(1, c, d), v = c / f || 0, g = d / f || 0, m = a.width * a.height / (window.innerWidth * window.innerHeight), y = m > 0.12 ? Math.min(1.5, (m - 0.12) * 10 + 1) : 1;
  return {
    x: s - (i + a.left),
    y: u - (l + a.top),
    sx: v,
    sy: g,
    speed: y
  };
}
at("fab-transition", "center center", "out-in");
at("dialog-bottom-transition");
at("dialog-top-transition");
const zl = at("fade-transition"), rc = at("scale-transition");
at("scroll-x-transition");
at("scroll-x-reverse-transition");
at("scroll-y-transition");
at("scroll-y-reverse-transition");
at("slide-x-transition");
at("slide-x-reverse-transition");
const go = at("slide-y-transition");
at("slide-y-reverse-transition");
const oc = ho("expand-transition", mo()), yo = ho("expand-x-transition", mo("", !0)), sc = $({
  defaults: Object,
  disabled: Boolean,
  reset: [Number, String],
  root: [Boolean, String],
  scoped: Boolean
}, "VDefaultsProvider"), Me = ee(!1)({
  name: "VDefaultsProvider",
  props: sc(),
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
    } = cu(e);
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
      const n = {}, a = ne(e.height), i = ne(e.maxHeight), l = ne(e.maxWidth), r = ne(e.minHeight), o = ne(e.minWidth), s = ne(e.width);
      return a != null && (n.height = a), i != null && (n.maxHeight = i), l != null && (n.maxWidth = l), r != null && (n.minHeight = r), o != null && (n.minWidth = o), s != null && (n.width = s), n;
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
const bo = $({
  aspectRatio: [String, Number],
  contentClass: null,
  inline: Boolean,
  ...de(),
  ..._t()
}, "VResponsive"), Wl = ee()({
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
function el(e) {
  return Xi(() => {
    const t = Lt(e), n = [], a = {};
    if (t.background)
      if (ci(t.background)) {
        if (a.backgroundColor = t.background, !t.text && Gu(t.background)) {
          const i = Vt(t.background);
          if (i.a == null || i.a === 1) {
            const l = Yu(i);
            a.color = l, a.caretColor = l;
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
  } = el(() => ({
    text: Lt(e)
  }));
  return {
    textColorClasses: t,
    textColorStyles: n
  };
}
function tt(e) {
  const {
    colorClasses: t,
    colorStyles: n
  } = el(() => ({
    background: Lt(e)
  }));
  return {
    backgroundColorClasses: t,
    backgroundColorStyles: n
  };
}
const ot = $({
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
      const a = oi(e) ? e.value : e.rounded, i = oi(e) ? e.value : e.tile, l = [];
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
const Hn = $({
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
    group: l,
    ...r
  } = e, {
    component: o = l ? ji : tn,
    ...s
  } = si(a) ? a : {};
  let u;
  return si(a) ? u = Q(s, JSON.parse(JSON.stringify({
    disabled: i,
    group: l
  })), r) : u = Q({
    name: i || !a ? "" : a
  }, r), Dn(o, u, n);
};
function cc(e, t) {
  if (!Wi) return;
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
    i && (!n.quiet || u.init) && (!n.once || c || u.init) && i(c, o, s), c && n.once ? po(e, t) : u.init = !0;
  }, l);
  e._observe = Object(e._observe), e._observe[t.instance.$.uid] = {
    init: !1,
    observer: r
  }, r.observe(e);
}
function po(e, t) {
  var a;
  const n = (a = e._observe) == null ? void 0 : a[t.instance.$.uid];
  n && (n.observer.unobserve(e), delete e._observe[t.instance.$.uid]);
}
const ha = {
  mounted: cc,
  unmounted: po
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
  ...bo(),
  ...de(),
  ...ot(),
  ...Hn()
}, "VImg"), wo = ee()({
  name: "VImg",
  directives: {
    vIntersect: ha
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
      backgroundColorStyles: l
    } = tt(() => e.color), {
      roundedClasses: r
    } = st(e), o = Fe("VImg"), s = re(""), u = q(), c = re(e.eager ? "loading" : "idle"), d = re(), f = re(), v = _(() => e.src && typeof e.src == "object" ? {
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
    }), le(g, (w, P) => {
      !w && P && u.value && S(u.value);
    }), wn(() => m());
    function m(w) {
      if (!(e.eager && w) && !(Wi && !w && !e.eager)) {
        if (c.value = "loading", v.value.lazySrc) {
          const P = new Image();
          P.src = v.value.lazySrc, S(P, null);
        }
        v.value.src && Ne(() => {
          var P;
          n("loadstart", ((P = u.value) == null ? void 0 : P.currentSrc) || v.value.src), setTimeout(() => {
            var T;
            if (!o.isUnmounted)
              if ((T = u.value) != null && T.complete) {
                if (u.value.naturalWidth || h(), c.value === "error") return;
                g.value || S(u.value, null), c.value === "loading" && y();
              } else
                g.value || S(u.value), b();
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
    Ze(() => {
      clearTimeout(p);
    });
    function S(w) {
      let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100;
      const T = () => {
        if (clearTimeout(p), o.isUnmounted) return;
        const {
          naturalHeight: B,
          naturalWidth: M
        } = w;
        B || M ? (d.value = M, f.value = B) : !w.complete && c.value === "loading" && P != null ? p = window.setTimeout(T, P) : (w.currentSrc.endsWith(".svg") || w.currentSrc.startsWith("data:image/svg+xml")) && (d.value = 1, f.value = 1);
      };
      T();
    }
    const x = R(() => ({
      "v-img__img--cover": e.cover,
      "v-img__img--contain": !e.cover
    })), k = () => {
      var T;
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
        onLoad: y,
        onError: h
      }, null), P = (T = a.sources) == null ? void 0 : T.call(a);
      return E(Bt, {
        transition: e.transition,
        appear: !0
      }, {
        default: () => [je(P ? C("picture", {
          class: "v-img__picture"
        }, [P, w]) : w, [[ln, c.value === "loaded"]])]
      });
    }, A = () => E(Bt, {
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
    }), I = () => a.placeholder ? E(Bt, {
      transition: e.transition,
      appear: !0
    }, {
      default: () => [(c.value === "loading" || c.value === "error" && !a.error) && C("div", {
        class: "v-img__placeholder"
      }, [a.placeholder()])]
    }) : null, N = () => a.error ? E(Bt, {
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
      const w = le(g, (P) => {
        P && (requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            F.value = !0;
          });
        }), w());
      });
    }
    return ae(() => {
      const w = Wl.filterProps(e);
      return je(E(Wl, Q({
        class: ["v-img", {
          "v-img--absolute": e.absolute,
          "v-img--booting": !F.value
        }, i.value, r.value, e.class],
        style: [{
          width: ne(e.width === "auto" ? d.value : e.width)
        }, l.value, e.style]
      }, w, {
        aspectRatio: g.value,
        "aria-label": e.alt,
        role: e.alt ? "img" : void 0
      }), {
        additional: () => C(pe, null, [E(k, null, null), E(A, null, null), E(j, null, null), E(I, null, null), E(N, null, null)]),
        default: a.default
      }), [[ha, {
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
const Rt = $({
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
      const n = oi(e) ? e.value : e.elevation;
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
    isBooted: Ui(e)
  };
}
const vc = [null, "default", "comfortable", "compact"], Et = $({
  density: {
    type: String,
    default: "default",
    validator: (e) => vc.includes(e)
  }
}, "density");
function Mt(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    densityClasses: R(() => `${t}--density-${e.density}`)
  };
}
const hc = ["elevated", "flat", "tonal", "outlined", "text", "plain"];
function $n(e, t) {
  return C(pe, null, [e && C("span", {
    key: "overlay",
    class: G(`${t}__overlay`)
  }, null), C("span", {
    key: "underlay",
    class: G(`${t}__underlay`)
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
function Un(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = R(() => {
    const {
      variant: l
    } = Lt(e);
    return `${t}--variant-${l}`;
  }), {
    colorClasses: a,
    colorStyles: i
  } = el(() => {
    const {
      variant: l,
      color: r
    } = Lt(e);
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
const So = $({
  baseColor: String,
  divided: Boolean,
  ...zt(),
  ...de(),
  ...Et(),
  ...Rt(),
  ...ot(),
  ...$e(),
  ...He(),
  ...qt()
}, "VBtnGroup"), ql = ee()({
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
    } = Mt(e), {
      borderClasses: l
    } = Wt(e), {
      elevationClasses: r
    } = Dt(e), {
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
}), tl = $({
  modelValue: {
    type: null,
    default: void 0
  },
  multiple: Boolean,
  mandatory: [Boolean, String],
  max: Number,
  selectedClass: String,
  disabled: Boolean
}, "group"), ko = $({
  value: null,
  disabled: Boolean,
  selectedClass: String
}, "group-item");
function Co(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  const a = Fe("useGroupItem");
  if (!a)
    throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
  const i = Nt();
  nt(Symbol.for(`${t.description}:id`), i);
  const l = Ve(t, null);
  if (!l) {
    if (!n) return l;
    throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
  }
  const r = R(() => e.value), o = _(() => !!(l.disabled.value || e.disabled));
  l.register({
    id: i,
    value: r,
    disabled: o
  }, a), Ze(() => {
    l.unregister(i);
  });
  const s = _(() => l.isSelected(i)), u = _(() => l.items.value[0].id === i), c = _(() => l.items.value[l.items.value.length - 1].id === i), d = _(() => s.value && [l.selectedClass.value, e.selectedClass]);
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
    toggle: () => l.select(i, !s.value),
    select: (f) => l.select(i, f),
    selectedClass: d,
    value: r,
    disabled: o,
    group: l
  };
}
function nl(e, t) {
  let n = !1;
  const a = en([]), i = Pe(e, "modelValue", [], (f) => f == null ? [] : _o(a, et(f)), (f) => {
    const v = gc(a, f);
    return e.multiple ? v : v[0];
  }), l = Fe("useGroup");
  function r(f, v) {
    const g = f, m = Symbol.for(`${t.description}:id`), h = xn(m, l == null ? void 0 : l.vnode).indexOf(v);
    ye(g.value) == null && (g.value = h, g.useIndexAsValue = !0), h > -1 ? a.splice(h, 0, g) : a.push(g);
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
  }), Ze(() => {
    n = !0;
  }), du(() => {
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
    if (e.multiple && Ut('This method is not supported when using "multiple" prop'), i.value.length) {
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
    getItemIndex: (f) => mc(a, f)
  };
  return nt(t, d), d;
}
function mc(e, t) {
  const n = _o(e, [t]);
  return n.length ? e.findIndex((a) => a.id === n[0]) : -1;
}
function _o(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.find((r) => dt(a, r.value)), l = e[a];
    (i == null ? void 0 : i.value) != null ? n.push(i.id) : l != null && n.push(l.id);
  }), n;
}
function gc(e, t) {
  const n = [];
  return t.forEach((a) => {
    const i = e.findIndex((l) => l.id === a);
    if (~i) {
      const l = e[i];
      n.push(l.value != null ? l.value : i);
    }
  }), n;
}
const xo = Symbol.for("vuetify:v-btn-toggle"), yc = $({
  ...So(),
  ...tl()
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
      prev: l,
      select: r,
      selected: o
    } = nl(e, xo);
    return ae(() => {
      const s = ql.filterProps(e);
      return E(ql, Q({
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
  component: (e) => Dn(kc, {
    ...e,
    class: "mdi"
  })
}, ke = [String, Function, Object, Array], wc = Symbol.for("vuetify:icons"), Ea = $({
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
}), Sc = Ct({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: Ea(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => E(e.tag, Q(n, {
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
const kc = Ct({
  name: "VClassIcon",
  props: Ea(),
  setup(e) {
    return () => E(e.tag, {
      class: G(e.icon)
    }, null);
  }
}), Cc = (e) => {
  const t = Ve(wc);
  if (!t) throw new Error("Missing Vuetify Icons provide!");
  return {
    iconData: _(() => {
      var s;
      const a = Lt(e);
      if (!a) return {
        component: Xl
      };
      let i = a;
      if (typeof i == "string" && (i = i.trim(), i.startsWith("$") && (i = (s = t.aliases) == null ? void 0 : s[i.slice(1)])), i || Ut(`Could not find aliased icon "${a}"`), Array.isArray(i))
        return {
          component: Sc,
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
}, _c = ["x-small", "small", "default", "large", "x-large"], Gn = $({
  size: {
    type: [String, Number],
    default: "default"
  }
}, "size");
function jn(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return Xi(() => {
    const n = e.size;
    let a, i;
    return sa(_c, n) ? a = `${t}--size-${n}` : n && (i = {
      width: ne(n),
      height: ne(n)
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
  icon: ke,
  opacity: [String, Number],
  ...de(),
  ...Gn(),
  ...$e({
    tag: "i"
  }),
  ...He()
}, "VIcon"), Ce = ee()({
  name: "VIcon",
  props: xc(),
  setup(e, t) {
    let {
      attrs: n,
      slots: a
    } = t;
    const i = re(), {
      themeClasses: l
    } = ac(), {
      iconData: r
    } = Cc(() => i.value || e.icon), {
      sizeClasses: o
    } = jn(e), {
      textColorClasses: s,
      textColorStyles: u
    } = pt(() => e.color);
    return ae(() => {
      var f, v;
      const c = (f = a.default) == null ? void 0 : f.call(a);
      c && (i.value = (v = Zr(c).filter((g) => g.type === fu && g.children && typeof g.children == "string")[0]) == null ? void 0 : v.children);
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
function Eo(e, t) {
  const n = q(), a = re(!1);
  if (Wi) {
    const i = new IntersectionObserver((l) => {
      a.value = !!l.find((r) => r.isIntersecting);
    }, t);
    Ze(() => {
      i.disconnect();
    }), le(n, (l, r) => {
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
  ...de(),
  ...Gn(),
  ...$e({
    tag: "div"
  }),
  ...He()
}, "VProgressCircular"), Po = ee()({
  name: "VProgressCircular",
  props: Ec(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = 20, i = 2 * Math.PI * a, l = q(), {
      themeClasses: r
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
      isIntersecting: g
    } = Eo(), {
      resizeRef: m,
      contentRect: y
    } = mn(), h = R(() => Ue(parseFloat(e.modelValue), 0, 100)), b = R(() => Number(e.width)), p = R(() => s.value ? Number(e.size) : y.value ? y.value.width : Math.max(b.value, 32)), S = R(() => a / (1 - b.value / p.value) * 2), x = R(() => b.value / p.value * S.value), k = R(() => ne((100 - h.value) / 100 * i));
    return vt(() => {
      v.value = l.value, m.value = l.value;
    }), ae(() => E(e.tag, {
      ref: l,
      class: G(["v-progress-circular", {
        "v-progress-circular--indeterminate": !!e.indeterminate,
        "v-progress-circular--visible": g.value,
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
}, Pa = $({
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
      } = ui(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, a.value);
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
  ...de(),
  ...Pa({
    location: "top"
  }),
  ...ot(),
  ...$e(),
  ...He()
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
    const a = Pe(e, "modelValue"), {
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
    } = tt(() => e.bgColor || e.color), {
      backgroundColorClasses: f,
      backgroundColorStyles: v
    } = tt(() => e.bufferColor || e.bgColor || e.color), {
      backgroundColorClasses: g,
      backgroundColorStyles: m
    } = tt(() => e.color), {
      roundedClasses: y
    } = st(e), {
      intersectionRef: h,
      isIntersecting: b
    } = Eo(), p = _(() => parseFloat(e.max)), S = _(() => parseFloat(e.height)), x = _(() => Ue(parseFloat(e.bufferValue) / p.value * 100, 0, 100)), k = _(() => Ue(parseFloat(a.value) / p.value * 100, 0, 100)), A = _(() => i.value !== e.reverse), I = _(() => e.indeterminate ? "fade-transition" : "slide-x-transition"), N = Oe && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(forced-colors: active)").matches);
    function j(w) {
      if (!h.value) return;
      const {
        left: P,
        right: T,
        width: B
      } = h.value.getBoundingClientRect(), M = A.value ? B - w.clientX + (T - B) : w.clientX - P;
      a.value = Math.round(M / B * p.value);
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
      }, y.value, r.value, l.value, e.class]),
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
      }, null), E(tn, {
        name: I.value
      }, {
        default: () => [e.indeterminate ? C("div", {
          class: "v-progress-linear__indeterminate"
        }, [["long", "short"].map((w) => C("div", {
          key: w,
          class: G(["v-progress-linear__indeterminate", w, N ? void 0 : g.value]),
          style: te(m.value)
        }, null))]) : C("div", {
          class: G(["v-progress-linear__determinate", N ? void 0 : g.value]),
          style: te([m.value, {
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
}), al = $({
  loading: [Boolean, String]
}, "loader");
function il(e) {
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
const Ic = ["static", "relative", "fixed", "absolute", "sticky"], ll = $({
  position: {
    type: String,
    validator: (
      /* istanbul ignore next */
      (e) => Ic.includes(e)
    )
  }
}, "position");
function rl(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  return {
    positionClasses: R(() => e.position ? `${t}--${e.position}` : void 0)
  };
}
function Tc() {
  const e = Fe("useRoute");
  return _(() => {
    var t;
    return (t = e == null ? void 0 : e.proxy) == null ? void 0 : t.$route;
  });
}
function Vc() {
  var e, t;
  return (t = (e = Fe("useRouter")) == null ? void 0 : e.proxy) == null ? void 0 : t.$router;
}
function Ia(e, t) {
  var c, d;
  const n = Sn("RouterLink"), a = R(() => !!(e.href || e.to)), i = _(() => (a == null ? void 0 : a.value) || El(t, "click") || El(e, "click"));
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
  const l = n.useLink({
    to: R(() => e.to || ""),
    replace: R(() => e.replace)
  }), r = _(() => e.to ? l : void 0), o = Tc(), s = _(() => {
    var f, v, g;
    return r.value ? e.exact ? o.value ? ((g = r.value.isExactActive) == null ? void 0 : g.value) && dt(r.value.route.value.query, o.value.query) : ((v = r.value.isExactActive) == null ? void 0 : v.value) ?? !1 : ((f = r.value.isActive) == null ? void 0 : f.value) ?? !1 : !1;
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
    linkProps: en({
      href: u,
      "aria-current": R(() => s.value ? "page" : void 0)
    })
  };
}
const Ta = $({
  href: String,
  replace: Boolean,
  to: [String, Object],
  exact: Boolean
}, "router");
let ja = !1;
function Bc(e, t) {
  let n = !1, a, i;
  Oe && (e != null && e.beforeEach) && (Ne(() => {
    window.addEventListener("popstate", l), a = e.beforeEach((r, o, s) => {
      ja ? n ? t(s) : s() : setTimeout(() => n ? t(s) : s()), ja = !0;
    }), i = e == null ? void 0 : e.afterEach(() => {
      ja = !1;
    });
  }), Qe(() => {
    window.removeEventListener("popstate", l), a == null || a(), i == null || i();
  }));
  function l(r) {
    var o;
    (o = r.state) != null && o.replaced || (n = !0, setTimeout(() => n = !1));
  }
}
function Oc(e, t) {
  le(() => {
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
const vi = Symbol("rippleStop"), Lc = 80;
function Kl(e, t) {
  e.style.transform = t, e.style.webkitTransform = t;
}
function hi(e) {
  return e.constructor.name === "TouchEvent";
}
function Io(e) {
  return e.constructor.name === "KeyboardEvent";
}
const Nc = function(e, t) {
  var d;
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = 0, i = 0;
  if (!Io(e)) {
    const f = t.getBoundingClientRect(), v = hi(e) ? e.touches[e.touches.length - 1] : e;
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
      radius: l,
      scale: r,
      x: o,
      y: s,
      centerX: u,
      centerY: c
    } = Nc(e, t, n), d = `${l * 2}px`;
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
function To(e) {
  return typeof e > "u" || !!e;
}
function In(e) {
  const t = {}, n = e.currentTarget;
  if (!(!(n != null && n._ripple) || n._ripple.touched || e[vi])) {
    if (e[vi] = !0, hi(e))
      n._ripple.touched = !0, n._ripple.isTouch = !0;
    else if (n._ripple.isTouch) return;
    if (t.center = n._ripple.centered || Io(e), n._ripple.class && (t.class = n._ripple.class), hi(e)) {
      if (n._ripple.showTimerCommit) return;
      n._ripple.showTimerCommit = () => {
        ma.show(e, n, t);
      }, n._ripple.showTimer = window.setTimeout(() => {
        var a;
        (a = n == null ? void 0 : n._ripple) != null && a.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
      }, Lc);
    } else
      ma.show(e, n, t);
  }
}
function Zl(e) {
  e[vi] = !0;
}
function Je(e) {
  const t = e.currentTarget;
  if (t != null && t._ripple) {
    if (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit) {
      t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
        Je(e);
      });
      return;
    }
    window.setTimeout(() => {
      t._ripple && (t._ripple.touched = !1);
    }), ma.hide(t);
  }
}
function Vo(e) {
  const t = e.currentTarget;
  t != null && t._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
let Tn = !1;
function Bo(e) {
  !Tn && (e.keyCode === kl.enter || e.keyCode === kl.space) && (Tn = !0, In(e));
}
function Oo(e) {
  Tn = !1, Je(e);
}
function Lo(e) {
  Tn && (Tn = !1, Je(e));
}
function No(e, t, n) {
  const {
    value: a,
    modifiers: i
  } = t, l = To(a);
  if (l || ma.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = l, e._ripple.centered = i.center, e._ripple.circle = i.circle, si(a) && a.class && (e._ripple.class = a.class), l && !n) {
    if (i.stop) {
      e.addEventListener("touchstart", Zl, {
        passive: !0
      }), e.addEventListener("mousedown", Zl);
      return;
    }
    e.addEventListener("touchstart", In, {
      passive: !0
    }), e.addEventListener("touchend", Je, {
      passive: !0
    }), e.addEventListener("touchmove", Vo, {
      passive: !0
    }), e.addEventListener("touchcancel", Je), e.addEventListener("mousedown", In), e.addEventListener("mouseup", Je), e.addEventListener("mouseleave", Je), e.addEventListener("keydown", Bo), e.addEventListener("keyup", Oo), e.addEventListener("blur", Lo), e.addEventListener("dragstart", Je, {
      passive: !0
    });
  } else !l && n && Ro(e);
}
function Ro(e) {
  e.removeEventListener("mousedown", In), e.removeEventListener("touchstart", In), e.removeEventListener("touchend", Je), e.removeEventListener("touchmove", Vo), e.removeEventListener("touchcancel", Je), e.removeEventListener("mouseup", Je), e.removeEventListener("mouseleave", Je), e.removeEventListener("keydown", Bo), e.removeEventListener("keyup", Oo), e.removeEventListener("dragstart", Je), e.removeEventListener("blur", Lo);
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
  const n = To(t.oldValue);
  No(e, t, n);
}
const it = {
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
  ...zt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...ko(),
  ...al(),
  ...Pa(),
  ...ll(),
  ...ot(),
  ...Ta(),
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
      borderClasses: l
    } = Wt(e), {
      densityClasses: r
    } = Mt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Dt(e), {
      loaderClasses: u
    } = il(e), {
      locationStyles: c
    } = Aa(e), {
      positionClasses: d
    } = rl(e), {
      roundedClasses: f
    } = st(e), {
      sizeClasses: v,
      sizeStyles: g
    } = jn(e), m = Co(e, e.symbol, !1), y = Ia(e, n), h = _(() => {
      var F;
      return e.active !== void 0 ? e.active : y.isLink.value ? (F = y.isActive) == null ? void 0 : F.value : m == null ? void 0 : m.isSelected.value;
    }), b = R(() => h.value ? e.activeColor ?? e.color : e.color), p = _(() => {
      var w, P;
      return {
        color: (m == null ? void 0 : m.isSelected.value) && (!y.isLink.value || ((w = y.isActive) == null ? void 0 : w.value)) || !m || ((P = y.isActive) == null ? void 0 : P.value) ? b.value ?? e.baseColor : e.baseColor,
        variant: e.variant
      };
    }), {
      colorClasses: S,
      colorStyles: x,
      variantClasses: k
    } = Un(p), A = _(() => (m == null ? void 0 : m.disabled.value) || e.disabled), I = R(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), N = _(() => {
      if (!(e.value === void 0 || typeof e.value == "symbol"))
        return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
    });
    function j(F) {
      var w;
      A.value || y.isLink.value && (F.metaKey || F.ctrlKey || F.shiftKey || F.button !== 0 || n.target === "_blank") || ((w = y.navigate) == null || w.call(y, F), m == null || m.toggle());
    }
    return Oc(y, m == null ? void 0 : m.select), ae(() => {
      const F = y.isLink.value ? "a" : e.tag, w = !!(e.prependIcon || a.prepend), P = !!(e.appendIcon || a.append), T = !!(e.icon && e.icon !== !0);
      return je(E(F, Q({
        type: F === "a" ? void 0 : "button",
        class: ["v-btn", m == null ? void 0 : m.selectedClass.value, {
          "v-btn--active": h.value,
          "v-btn--block": e.block,
          "v-btn--disabled": A.value,
          "v-btn--elevated": I.value,
          "v-btn--flat": e.flat,
          "v-btn--icon": !!e.icon,
          "v-btn--loading": e.loading,
          "v-btn--readonly": e.readonly,
          "v-btn--slim": e.slim,
          "v-btn--stacked": e.stacked
        }, i.value, l.value, S.value, r.value, s.value, u.value, d.value, f.value, v.value, k.value, e.class],
        style: [x.value, o.value, c.value, g.value, e.style],
        "aria-busy": e.loading ? !0 : void 0,
        disabled: A.value || void 0,
        tabindex: e.loading || e.readonly ? -1 : void 0,
        onClick: j,
        value: N.value
      }, y.linkProps), {
        default: () => {
          var B;
          return [$n(!0, "v-btn"), !e.icon && w && C("span", {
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
          }, null)]), C("span", {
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
          })]), !e.icon && P && C("span", {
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
          }, null)]), !!e.loading && C("span", {
            key: "loader",
            class: "v-btn__loader"
          }, [((B = a.loader) == null ? void 0 : B.call(a)) ?? E(Po, {
            color: typeof e.loading == "boolean" ? void 0 : e.loading,
            indeterminate: !0,
            width: "2"
          }, null)])];
        }
      }), [[it, !A.value && e.ripple, "", {
        center: !!e.icon
      }]]);
    }), {
      group: m
    };
  }
}), Hc = $({
  start: Boolean,
  end: Boolean,
  icon: ke,
  image: String,
  text: String,
  ...zt(),
  ...de(),
  ...Et(),
  ...ot(),
  ...Gn(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "flat"
  })
}, "VAvatar"), an = ee()({
  name: "VAvatar",
  props: Hc(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      themeClasses: a
    } = We(e), {
      borderClasses: i
    } = Wt(e), {
      colorClasses: l,
      colorStyles: r,
      variantClasses: o
    } = Un(e), {
      densityClasses: s
    } = Mt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c,
      sizeStyles: d
    } = jn(e);
    return ae(() => E(e.tag, {
      class: G(["v-avatar", {
        "v-avatar--start": e.start,
        "v-avatar--end": e.end
      }, a.value, i.value, l.value, s.value, u.value, c.value, o.value, e.class]),
      style: te([r.value, d.value, e.style])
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
      }) : e.image ? E(wo, {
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
}), $c = $({
  text: String,
  onClick: Ye(),
  ...de(),
  ...He()
}, "VLabel"), ol = ee()({
  name: "VLabel",
  props: $c(),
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
}), Do = Symbol.for("vuetify:selection-control-group"), Mo = $({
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
  ...He()
}, "SelectionControlGroup"), Uc = $({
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
    const a = Pe(e, "modelValue"), i = Nt(), l = R(() => e.id || `v-selection-control-group-${i}`), r = R(() => e.name || l.value), o = /* @__PURE__ */ new Set();
    return nt(Do, {
      modelValue: a,
      forceUpdate: () => {
        o.forEach((s) => s());
      },
      onForceUpdate: (s) => {
        o.add(s), Qe(() => {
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
const Fo = $({
  label: String,
  baseColor: String,
  trueValue: null,
  falseValue: null,
  value: null,
  ...de(),
  ...Mo()
}, "VSelectionControl");
function Gc(e) {
  const t = Ve(Do, void 0), {
    densityClasses: n
  } = Mt(e), a = Pe(e, "modelValue"), i = _(() => e.trueValue !== void 0 ? e.trueValue : e.value !== void 0 ? e.value : !0), l = _(() => e.falseValue !== void 0 ? e.falseValue : !1), r = _(() => !!e.multiple || e.multiple == null && Array.isArray(a.value)), o = _({
    get() {
      const v = t ? t.modelValue.value : a.value;
      return r.value ? et(v).some((g) => e.valueComparator(g, i.value)) : e.valueComparator(v, i.value);
    },
    set(v) {
      if (e.readonly) return;
      const g = v ? i.value : l.value;
      let m = g;
      r.value && (m = v ? [...et(a.value), g] : et(a.value).filter((y) => !e.valueComparator(y, i.value))), t ? t.modelValue.value = m : a.value = m;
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
  } = tt(() => o.value && !e.error && !e.disabled ? e.color : e.baseColor), f = _(() => o.value ? e.trueIcon : e.falseIcon);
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
      densityClasses: l,
      icon: r,
      model: o,
      textColorClasses: s,
      textColorStyles: u,
      backgroundColorClasses: c,
      backgroundColorStyles: d,
      trueValue: f
    } = Gc(e), v = Nt(), g = re(!1), m = re(!1), y = q(), h = R(() => e.id || `input-${v}`), b = R(() => !e.disabled && !e.readonly);
    i == null || i.onForceUpdate(() => {
      y.value && (y.value.checked = o.value);
    });
    function p(A) {
      b.value && (g.value = !0, ua(A.target, ":focus-visible") !== !1 && (m.value = !0));
    }
    function S() {
      g.value = !1, m.value = !1;
    }
    function x(A) {
      A.stopPropagation();
    }
    function k(A) {
      if (!b.value) {
        y.value && (y.value.checked = o.value);
        return;
      }
      e.readonly && i && Ne(() => i.forceUpdate()), o.value = A.target.checked;
    }
    return ae(() => {
      var F, w;
      const A = a.label ? a.label({
        label: e.label,
        props: {
          for: h.value
        }
      }) : e.label, [I, N] = Kr(n), j = C("input", Q({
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
      return C("div", Q({
        class: ["v-selection-control", {
          "v-selection-control--dirty": o.value,
          "v-selection-control--disabled": e.disabled,
          "v-selection-control--error": e.error,
          "v-selection-control--focused": g.value,
          "v-selection-control--focus-visible": m.value,
          "v-selection-control--inline": e.inline
        }, l.value, e.class]
      }, I, {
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
      })) ?? C(pe, null, [r.value && E(Ce, {
        key: "icon",
        icon: r.value
      }, null), j])]), [[it, e.ripple && [!e.disabled && !e.readonly, null, ["center", "circle"]]]])]), A && E(ol, {
        for: h.value,
        onClick: x
      }, {
        default: () => [A]
      })]);
    }), {
      isFocused: g,
      input: y
    };
  }
}), jc = $({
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
    const a = Pe(e, "indeterminate"), i = Pe(e, "modelValue");
    function l(s) {
      a.value && (a.value = !1);
    }
    const r = R(() => a.value ? e.indeterminateIcon : e.falseIcon), o = R(() => a.value ? e.indeterminateIcon : e.trueIcon);
    return ae(() => {
      const s = jt(Ql.filterProps(e), ["modelValue"]);
      return E(Ql, Q(s, {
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
function Ho(e) {
  const {
    t
  } = Fn();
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
      d.key !== "Enter" && d.key !== " " || (d.preventDefault(), d.stopPropagation(), Jr(s, new PointerEvent("click", d)));
    }
    const c = s && o ? t(`$vuetify.input.${o}`, e.label ?? "") : void 0;
    return E(Ce, Q({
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
const Wc = $({
  active: Boolean,
  color: String,
  messages: {
    type: [Array, String],
    default: () => []
  },
  ...de(),
  ...Hn({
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
    const a = _(() => et(e.messages)), {
      textColorClasses: i,
      textColorStyles: l
    } = pt(() => e.color);
    return ae(() => E(Bt, {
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
}), sl = $({
  focused: Boolean,
  "onUpdate:focused": Ye()
}, "focus");
function ul(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Pe(e, "focused"), a = R(() => ({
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
const Xc = Symbol.for("vuetify:form");
function $o(e) {
  const t = Ve(Xc, null);
  return {
    ...t,
    isReadonly: _(() => !!((e == null ? void 0 : e.readonly) ?? (t == null ? void 0 : t.isReadonly.value))),
    isDisabled: _(() => !!((e == null ? void 0 : e.disabled) ?? (t == null ? void 0 : t.isDisabled.value)))
  };
}
const Yc = Symbol.for("vuetify:rules");
function Kc(e) {
  const t = Ve(Yc, null);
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
  ...sl()
}, "validation");
function Qc(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt(), n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Nt();
  const a = Pe(e, "modelValue"), i = _(() => e.validationValue === void 0 ? a.value : e.validationValue), l = $o(e), r = Kc(() => e.rules), o = q([]), s = re(!0), u = _(() => !!(et(a.value === "" ? null : a.value).length || et(i.value === "" ? null : i.value).length)), c = _(() => {
    var S;
    return (S = e.errorMessages) != null && S.length ? et(e.errorMessages).concat(o.value).slice(0, Math.max(0, Number(e.maxErrors))) : o.value;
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
  }), v = re(!1), g = _(() => ({
    [`${t}--error`]: f.value === !1,
    [`${t}--dirty`]: u.value,
    [`${t}--disabled`]: l.isDisabled.value,
    [`${t}--readonly`]: l.isReadonly.value
  })), m = Fe("validation"), y = _(() => e.name ?? ye(n));
  wn(() => {
    var S;
    (S = l.register) == null || S.call(l, {
      id: y.value,
      vm: m,
      validate: p,
      reset: h,
      resetValidation: b
    });
  }), Ze(() => {
    var S;
    (S = l.unregister) == null || S.call(l, y.value);
  }), St(async () => {
    var S;
    d.value.lazy || await p(!d.value.eager), (S = l.update) == null || S.call(l, y.value, f.value, c.value);
  }), nn(() => d.value.input || d.value.invalidInput && f.value === !1, () => {
    le(i, () => {
      if (i.value != null)
        p();
      else if (e.focused) {
        const S = le(() => e.focused, (x) => {
          x || p(), S();
        });
      }
    });
  }), nn(() => d.value.blur, () => {
    le(() => e.focused, (S) => {
      S || p();
    });
  }), le([f, c], () => {
    var S;
    (S = l.update) == null || S.call(l, y.value, f.value, c.value);
  });
  async function h() {
    a.value = null, await Ne(), await b();
  }
  async function b() {
    s.value = !0, d.value.lazy ? o.value = [] : await p(!d.value.eager);
  }
  async function p() {
    let S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    const x = [];
    v.value = !0;
    for (const k of r.value) {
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
    resetValidation: b,
    validate: p,
    validationClasses: g
  };
}
const cl = $({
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
  ...He(),
  ...Zc()
}, "VInput"), Vn = ee()({
  name: "VInput",
  props: {
    ...cl()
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
    } = Mt(e), {
      dimensionStyles: r
    } = xt(e), {
      themeClasses: o
    } = We(e), {
      rtlClasses: s
    } = rt(), {
      InputIcon: u
    } = Ho(e), c = Nt(), d = _(() => e.id || `input-${c}`), f = _(() => `${d.value}-messages`), {
      errorMessages: v,
      isDirty: g,
      isDisabled: m,
      isReadonly: y,
      isPristine: h,
      isValid: b,
      isValidating: p,
      reset: S,
      resetValidation: x,
      validate: k,
      validationClasses: A
    } = Qc(e, "v-input", d), I = _(() => ({
      id: d,
      messagesId: f,
      isDirty: g,
      isDisabled: m,
      isReadonly: y,
      isPristine: h,
      isValid: b,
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
      const w = !!(a.prepend || e.prependIcon), P = !!(a.append || e.appendIcon), T = F.value.length > 0, B = !e.hideDetails || e.hideDetails === "auto" && (T || !!a.details);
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
      }, [(M = a.prepend) == null ? void 0 : M.call(a, I.value), e.prependIcon && E(u, {
        key: "prepend-icon",
        name: "prepend",
        color: j.value
      }, null)]), a.default && C("div", {
        class: "v-input__control"
      }, [(Z = a.default) == null ? void 0 : Z.call(a, I.value)]), P && C("div", {
        key: "append",
        class: "v-input__append"
      }, [e.appendIcon && E(u, {
        key: "append-icon",
        name: "append",
        color: j.value
      }, null), (oe = a.append) == null ? void 0 : oe.call(a, I.value)]), B && C("div", {
        id: f.value,
        class: "v-input__details",
        role: "alert",
        "aria-live": "polite"
      }, [E(qc, {
        active: T,
        messages: F.value
      }, {
        message: a.message
      }), (ve = a.details) == null ? void 0 : ve.call(a, I.value)])]);
    }), {
      reset: S,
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
function dl() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
    mobile: null
  }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : kt();
  const n = Ve(Jc);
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
  return fl(e) ?? (document.scrollingElement || document.body);
}
function fl(e) {
  return typeof e == "string" ? document.querySelector(e) : qr(e);
}
function za(e, t, n) {
  if (typeof e == "number") return t && n ? -e : e;
  let a = fl(e), i = 0;
  for (; a; )
    i += t ? a.offsetLeft : a.offsetTop, a = a.offsetParent;
  return i;
}
async function Jl(e, t, n, a) {
  const i = n ? "scrollLeft" : "scrollTop", l = Tt((a == null ? void 0 : a.options) ?? nd(), t), r = a == null ? void 0 : a.rtl.value, o = (typeof e == "number" ? e : fl(e)) ?? 0, s = l.container === "parent" && o instanceof HTMLElement ? o.parentElement : ad(l.container), u = typeof l.easing == "function" ? l.easing : l.patterns[l.easing];
  if (!u) throw new TypeError(`Easing function "${l.easing}" not found.`);
  let c;
  if (typeof o == "number")
    c = za(o, n, r);
  else if (c = za(o, n, r) - za(s, n, r), l.layout) {
    const g = window.getComputedStyle(o).getPropertyValue("--v-layout-top");
    g && (c -= parseInt(g, 10));
  }
  c += l.offset, c = ld(s, c, !!r, !!n);
  const d = s[i] ?? 0;
  if (c === d) return Promise.resolve(c);
  const f = performance.now();
  return new Promise((v) => requestAnimationFrame(function g(m) {
    const h = (m - f) / l.duration, b = Math.floor(d + (c - d) * u(Ue(h, 0, 1)));
    if (s[i] = b, h >= 1 && Math.abs(b - s[i]) < 10)
      return v(c);
    if (h > 2)
      return Ut("Scroll target is not reachable"), v(s[i]);
    requestAnimationFrame(g);
  }));
}
function id() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  const t = Ve(td), {
    isRtl: n
  } = rt();
  if (!t) throw new Error("[Vuetify] Could not find injected goto instance");
  const a = {
    ...t,
    // can be set via VLocaleProvider
    rtl: R(() => t.rtl.value || n.value)
  };
  async function i(l, r) {
    return Jl(l, Tt(e, r), !1, a);
  }
  return i.horizontal = async (l, r) => Jl(l, Tt(e, r), !0, a), i;
}
function ld(e, t, n, a) {
  const {
    scrollWidth: i,
    scrollHeight: l
  } = e, [r, o] = e === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [e.offsetWidth, e.offsetHeight];
  let s, u;
  return a ? n ? (s = -(i - r), u = 0) : (s = 0, u = i - r) : (s = 0, u = l + -o), Ue(t, s, u);
}
function rd(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isRtl: a,
    isHorizontal: i
  } = e;
  const l = Bn(i, n), r = Uo(i, a, n), o = Bn(i, t), s = Go(i, t), u = o * 0.4;
  return r > s ? s - u : r + l < s + o ? s - l + o + u : r;
}
function od(e) {
  let {
    selectedElement: t,
    containerElement: n,
    isHorizontal: a
  } = e;
  const i = Bn(a, n), l = Go(a, t), r = Bn(a, t);
  return l - i / 2 + r / 2;
}
function er(e, t) {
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
    scrollWidth: l
  } = n;
  return e ? t ? l - i + a : a : n.scrollTop;
}
function Bn(e, t) {
  const n = e ? "offsetWidth" : "offsetHeight";
  return (t == null ? void 0 : t[n]) || 0;
}
function Go(e, t) {
  const n = e ? "offsetLeft" : "offsetTop";
  return (t == null ? void 0 : t[n]) || 0;
}
const ud = Symbol.for("vuetify:v-slide-group"), jo = $({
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
  ...$e(),
  ...tl({
    selectedClass: "v-slide-group-item--active"
  })
}, "VSlideGroup"), tr = ee()({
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
    } = rt(), {
      displayClasses: i,
      mobile: l
    } = dl(e), r = nl(e, e.symbol), o = re(!1), s = re(0), u = re(0), c = re(0), d = _(() => e.direction === "horizontal"), {
      resizeRef: f,
      contentRect: v
    } = mn(), {
      resizeRef: g,
      contentRect: m
    } = mn(), y = id(), h = _(() => ({
      container: f.el,
      duration: 200,
      easing: "easeOutQuart"
    })), b = _(() => r.selected.value.length ? r.items.value.findIndex((O) => O.id === r.selected.value[0]) : -1), p = _(() => r.selected.value.length ? r.items.value.findIndex((O) => O.id === r.selected.value[r.selected.value.length - 1]) : -1);
    if (Oe) {
      let O = -1;
      le(() => [r.selected.value, v.value, m.value, d.value], () => {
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
    const S = re(!1);
    function x(O, L) {
      let H = 0;
      L ? H = od({
        containerElement: f.el,
        isHorizontal: d.value,
        selectedElement: O
      }) : H = rd({
        containerElement: f.el,
        isHorizontal: d.value,
        isRtl: a.value,
        selectedElement: O
      }), k(H);
    }
    function k(O) {
      if (!Oe || !f.el) return;
      const L = Bn(d.value, f.el), H = Uo(d.value, a.value, f.el);
      if (!(er(d.value, f.el) <= L || // Prevent scrolling by only a couple of pixels, which doesn't look smooth
      Math.abs(O - H) < 16)) {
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
        scrollLeft: H
      } = O.target;
      s.value = d.value ? H : L;
    }
    function I(O) {
      if (S.value = !0, !(!o.value || !g.el)) {
        for (const L of O.composedPath())
          for (const H of g.el.children)
            if (H === L) {
              x(H);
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
      !j && !S.value && !(O.relatedTarget && ((L = g.el) != null && L.contains(O.relatedTarget))) && B(), j = !1;
    }
    function w() {
      j = !0;
    }
    function P(O) {
      if (!g.el) return;
      function L(H) {
        O.preventDefault(), B(H);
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
    function B(O) {
      if (!g.el) return;
      let L;
      if (!O)
        L = An(g.el)[0];
      else if (O === "next") {
        if (L = T(g.el.querySelector(":focus"), O), !L) return B("first");
      } else if (O === "prev") {
        if (L = T(g.el.querySelector(":focus"), O), !L) return B("last");
      } else O === "first" ? (L = g.el.firstElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "next"))) : O === "last" && (L = g.el.lastElementChild, L != null && L.hasAttribute("disabled") && (L = T(L, "prev")));
      L && L.focus({
        preventScroll: !0
      });
    }
    function M(O) {
      const L = d.value && a.value ? -1 : 1, H = (O === "prev" ? -L : L) * u.value;
      let K = s.value + H;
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
    }), ve = _(() => Math.abs(s.value) > 1), V = _(() => {
      if (!f.value) return !1;
      const O = er(d.value, f.el), L = sd(d.value, f.el);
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
        var O, L, H;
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
          ref: g,
          class: "v-slide-group__content",
          onFocusin: I,
          onFocusout: N,
          onKeydown: P
        }, [(L = n.default) == null ? void 0 : L.call(n, Z.value)])]), oe.value && C("div", {
          key: "next",
          class: G(["v-slide-group__next", {
            "v-slide-group__next--disabled": !V.value
          }]),
          onMousedown: w,
          onClick: () => V.value && M("next")
        }, [((H = n.next) == null ? void 0 : H.call(n, Z.value)) ?? E(zl, null, {
          default: () => [E(Ce, {
            icon: a.value ? e.prevIcon : e.nextIcon
          }, null)]
        })])];
      }
    })), {
      selected: r.selected,
      scrollTo: M,
      scrollOffset: s,
      focus: B,
      hasPrev: ve,
      hasNext: V
    };
  }
}), zo = Symbol.for("vuetify:v-chip-group"), cd = $({
  baseColor: String,
  column: Boolean,
  filter: Boolean,
  valueComparator: {
    type: Function,
    default: dt
  },
  ...jo(),
  ...de(),
  ...tl({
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
      select: l,
      next: r,
      prev: o,
      selected: s
    } = nl(e, zo);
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
      return E(tr, Q(u, {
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
const dd = $({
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
  ...zt(),
  ...de(),
  ...Et(),
  ...Rt(),
  ...ko(),
  ...ot(),
  ...Ta(),
  ...Gn(),
  ...$e({
    tag: "span"
  }),
  ...He(),
  ...qt({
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
      t: l
    } = Fn(), {
      borderClasses: r
    } = Wt(e), {
      densityClasses: o
    } = Mt(e), {
      elevationClasses: s
    } = Dt(e), {
      roundedClasses: u
    } = st(e), {
      sizeClasses: c
    } = jn(e), {
      themeClasses: d
    } = We(e), f = Pe(e, "modelValue"), v = Co(e, zo, !1), g = Ia(e, n), m = R(() => e.link !== !1 && g.isLink.value), y = _(() => !e.disabled && e.link !== !1 && (!!v || e.link || g.isClickable.value)), h = R(() => ({
      "aria-label": l(e.closeLabel),
      disabled: e.disabled,
      onClick(A) {
        A.preventDefault(), A.stopPropagation(), f.value = !1, a("click:close", A);
      }
    })), {
      colorClasses: b,
      colorStyles: p,
      variantClasses: S
    } = Un(() => ({
      color: !v || v.isSelected.value ? e.color ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    function x(A) {
      var I;
      a("click", A), y.value && ((I = g.navigate) == null || I.call(g, A), v == null || v.toggle());
    }
    function k(A) {
      (A.key === "Enter" || A.key === " ") && (A.preventDefault(), x(A));
    }
    return () => {
      var T;
      const A = g.isLink.value ? "a" : e.tag, I = !!(e.appendIcon || e.appendAvatar), N = !!(I || i.append), j = !!(i.close || e.closable), F = !!(i.filter || e.filter) && v, w = !!(e.prependIcon || e.prependAvatar), P = !!(w || i.prepend);
      return f.value && je(E(A, Q({
        class: ["v-chip", {
          "v-chip--disabled": e.disabled,
          "v-chip--label": e.label,
          "v-chip--link": y.value,
          "v-chip--filter": F,
          "v-chip--pill": e.pill,
          [`${e.activeClass}`]: e.activeClass && ((T = g.isActive) == null ? void 0 : T.value)
        }, d.value, r.value, b.value, o.value, s.value, u.value, c.value, S.value, v == null ? void 0 : v.selectedClass.value, e.class],
        style: [p.value, e.style],
        disabled: e.disabled || void 0,
        draggable: e.draggable,
        tabindex: y.value ? 0 : void 0,
        onClick: x,
        onKeydown: y.value && !m.value && k
      }, g.linkProps), {
        default: () => {
          var B;
          return [$n(y.value, "v-chip"), F && E(yo, {
            key: "filter"
          }, {
            default: () => [je(C("div", {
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
            }, null)]), [[ln, v.isSelected.value]])]
          }), P && C("div", {
            key: "prepend",
            class: "v-chip__prepend"
          }, [i.prepend ? E(Me, {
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
          }, i.prepend) : C(pe, null, [e.prependIcon && E(Ce, {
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
          }, [((B = i.default) == null ? void 0 : B.call(i, {
            isSelected: v == null ? void 0 : v.isSelected.value,
            selectedClass: v == null ? void 0 : v.selectedClass.value,
            select: v == null ? void 0 : v.select,
            toggle: v == null ? void 0 : v.toggle,
            value: v == null ? void 0 : v.value.value,
            disabled: e.disabled
          })) ?? ce(e.text)]), N && C("div", {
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
          }, i.append) : C(pe, null, [e.appendIcon && E(Ce, {
            key: "append-icon",
            end: !0,
            icon: e.appendIcon
          }, null), e.appendAvatar && E(an, {
            key: "append-avatar",
            end: !0,
            image: e.appendAvatar
          }, null)])]), j && C("button", Q({
            key: "close",
            class: "v-chip__close",
            type: "button",
            "data-testid": "close-chip"
          }, h.value), [i.close ? E(Me, {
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
}), mi = Symbol.for("vuetify:list");
function Wo() {
  const e = Ve(mi, {
    hasPrepend: re(!1),
    updateHasPrepend: () => null
  }), t = {
    hasPrepend: re(!1),
    updateHasPrepend: (n) => {
      n && (t.hasPrepend.value = n);
    }
  };
  return nt(mi, t), e;
}
function qo() {
  return Ve(mi, null);
}
const vl = (e) => {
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
        for (const r of et(n))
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
}, Xo = (e) => {
  const t = vl(e);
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
        const o = et(a);
        o.length && (r = t.in(o.slice(0, 1), i, l));
      }
      return r;
    },
    out: (a, i, l) => t.out(a, i, l)
  };
}, vd = (e) => {
  const t = vl(e);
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
}, hd = (e) => {
  const t = Xo(e);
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
}, md = {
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
}, Yo = {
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
    const l = [];
    let r = i.get(t);
    for (; r != null; )
      l.push(r), r = i.get(r);
    return new Set(l);
  }
}, hl = (e) => {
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
}, Ko = (e) => {
  const t = hl(e);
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
}, yd = (e) => {
  const t = hl(e);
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
}, bd = (e) => {
  const t = Ko(e);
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
}, Zo = (e) => {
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
        const d = r.get(c), f = d.every((g) => l.get(Le(g)) === "on"), v = d.every((g) => !l.has(Le(g)) || l.get(Le(g)) === "off");
        l.set(c, f ? "on" : v ? "off" : "indeterminate"), c = Le(o.get(c));
      }
      return e && !i && Array.from(l.entries()).reduce((f, v) => {
        let [g, m] = v;
        return m === "on" && f.push(g), f;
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
}, pd = (e) => {
  const t = Zo(e);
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
}, On = Symbol.for("vuetify:nested"), Qo = {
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
  const n = q(/* @__PURE__ */ new Map()), a = q(/* @__PURE__ */ new Map()), i = Pe(e, "opened", e.opened, (g) => new Set(g), (g) => [...g.values()]), l = _(() => {
    if (typeof e.activeStrategy == "object") return e.activeStrategy;
    if (typeof e.activeStrategy == "function") return e.activeStrategy(e.mandatory);
    switch (e.activeStrategy) {
      case "leaf":
        return vd(e.mandatory);
      case "single-leaf":
        return hd(e.mandatory);
      case "independent":
        return vl(e.mandatory);
      case "single-independent":
      default:
        return Xo(e.mandatory);
    }
  }), r = _(() => {
    if (typeof e.selectStrategy == "object") return e.selectStrategy;
    if (typeof e.selectStrategy == "function") return e.selectStrategy(e.mandatory);
    switch (e.selectStrategy) {
      case "single-leaf":
        return bd(e.mandatory);
      case "leaf":
        return yd(e.mandatory);
      case "independent":
        return hl(e.mandatory);
      case "single-independent":
        return Ko(e.mandatory);
      case "trunk":
        return pd(e.mandatory);
      case "classic":
      default:
        return Zo(e.mandatory);
    }
  }), o = _(() => {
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
  }), s = Pe(e, "activated", e.activated, (g) => l.value.in(g, n.value, a.value), (g) => l.value.out(g, n.value, a.value)), u = Pe(e, "selected", e.selected, (g) => r.value.in(g, n.value, a.value), (g) => r.value.out(g, n.value, a.value));
  Ze(() => {
    t = !0;
  });
  function c(g) {
    const m = [];
    let y = g;
    for (; y != null; )
      m.unshift(y), y = a.value.get(y);
    return m;
  }
  const d = Fe("nested"), f = /* @__PURE__ */ new Set(), v = {
    id: re(),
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
          lo(`Multiple nodes with the same ID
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
        const h = r.value.select({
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
        const h = l.value.activate({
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
  return nt(On, v), v.root;
}, Jo = (e, t) => {
  const n = Ve(On, Qo), a = Symbol("nested item"), i = _(() => Lt(e) ?? a), l = {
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
  return wn(() => {
    !n.isGroupActivator && n.root.register(i.value, n.id.value, t);
  }), Ze(() => {
    !n.isGroupActivator && n.root.unregister(i.value);
  }), t && nt(On, l), l;
}, kd = () => {
  const e = Ve(On, Qo);
  nt(On, {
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
  ...$e()
}, "VListGroup"), nr = ee()({
  name: "VListGroup",
  props: _d(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      isOpen: a,
      open: i,
      id: l
    } = Jo(() => e.value, !0), r = _(() => `v-list-group--id-${String(l.value)}`), o = qo(), {
      isBooted: s
    } = fc();
    function u(v) {
      var g;
      v.stopPropagation(), !["INPUT", "TEXTAREA"].includes((g = v.target) == null ? void 0 : g.tagName) && i(!a.value, v);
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
      default: () => [n.activator && E(Me, {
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
          component: oc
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
}), xd = $({
  opacity: [Number, String],
  ...de(),
  ...$e()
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
}), Pd = xa("v-list-item-title"), Ad = $({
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
  ...zt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...ot(),
  ...Ta(),
  ...$e(),
  ...He(),
  ...qt({
    variant: "text"
  })
}, "VListItem"), Ln = ee()({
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
    const l = Ia(e, n), r = _(() => e.value === void 0 ? l.href.value : e.value), {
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
    } = Jo(r, !1), b = qo(), p = _(() => {
      var K;
      return e.active !== !1 && (e.active || ((K = l.isActive) == null ? void 0 : K.value) || (g.activatable.value ? s.value : d.value));
    }), S = R(() => e.link !== !1 && l.isLink.value), x = _(() => !!b && (g.selectable.value || g.activatable.value || e.value != null)), k = _(() => !e.disabled && e.link !== !1 && (e.link || l.isClickable.value || x.value)), A = R(() => e.rounded || e.nav), I = R(() => e.color ?? e.activeColor), N = R(() => ({
      color: p.value ? I.value ?? e.baseColor : e.baseColor,
      variant: e.variant
    }));
    le(() => {
      var K;
      return (K = l.isActive) == null ? void 0 : K.value;
    }, (K) => {
      K && j();
    }), wn(() => {
      var K;
      (K = l.isActive) != null && K.value && j();
    });
    function j() {
      m.value != null && g.open(m.value, !0), y(!0);
    }
    const {
      themeClasses: F
    } = We(e), {
      borderClasses: w
    } = Wt(e), {
      colorClasses: P,
      colorStyles: T,
      variantClasses: B
    } = Un(N), {
      densityClasses: M
    } = Mt(e), {
      dimensionStyles: Z
    } = xt(e), {
      elevationClasses: oe
    } = Dt(e), {
      roundedClasses: ve
    } = st(A), V = R(() => e.lines ? `v-list-item--${e.lines}-line` : void 0), O = _(() => ({
      isActive: p.value,
      select: u,
      isOpen: c.value,
      isSelected: d.value,
      isIndeterminate: f.value
    }));
    function L(K) {
      var X, W;
      i("click", K), !["INPUT", "TEXTAREA"].includes((X = K.target) == null ? void 0 : X.tagName) && k.value && ((W = l.navigate) == null || W.call(l, K), !v && (g.activatable.value ? o(!s.value, K) : (g.selectable.value || e.value != null) && u(!d.value, K)));
    }
    function H(K) {
      const X = K.target;
      ["INPUT", "TEXTAREA"].includes(X.tagName) || (K.key === "Enter" || K.key === " ") && (K.preventDefault(), K.target.dispatchEvent(new MouseEvent("click", K)));
    }
    return ae(() => {
      const K = S.value ? "a" : e.tag, X = a.title || e.title != null, W = a.subtitle || e.subtitle != null, z = !!(e.appendAvatar || e.appendIcon), ue = !!(z || a.append), he = !!(e.prependAvatar || e.prependIcon), Be = !!(he || a.prepend);
      return b == null || b.updateHasPrepend(Be), e.activeColor && Fu("active-color", ["color", "base-color"]), je(E(K, Q({
        class: ["v-list-item", {
          "v-list-item--active": p.value,
          "v-list-item--disabled": e.disabled,
          "v-list-item--link": k.value,
          "v-list-item--nav": e.nav,
          "v-list-item--prepend": !Be && (b == null ? void 0 : b.hasPrepend.value),
          "v-list-item--slim": e.slim,
          [`${e.activeClass}`]: e.activeClass && p.value
        }, F.value, w.value, P.value, M.value, oe.value, V.value, ve.value, B.value, e.class],
        style: [T.value, Z.value, e.style],
        tabindex: k.value ? b ? -2 : 0 : void 0,
        "aria-selected": x.value ? g.activatable.value ? s.value : g.selectable.value ? d.value : p.value : void 0,
        onClick: L,
        onKeydown: k.value && !S.value && H
      }, l.linkProps), {
        default: () => {
          var _e;
          return [$n(k.value || p.value, "v-list-item"), Be && C("div", {
            key: "prepend",
            class: "v-list-item__prepend"
          }, [a.prepend ? E(Me, {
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
          }) : C(pe, null, [e.prependAvatar && E(an, {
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
              var me;
              return [(me = a.append) == null ? void 0 : me.call(a, O.value)];
            }
          }) : C(pe, null, [e.appendIcon && E(Ce, {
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
      }), [[it, k.value && e.ripple]]);
    }), {
      activate: o,
      isActivated: s,
      isGroupActivator: v,
      isSelected: d,
      list: b,
      select: u,
      root: g,
      id: h,
      link: l
    };
  }
}), Id = $({
  color: String,
  inset: Boolean,
  sticky: Boolean,
  title: String,
  ...de(),
  ...$e()
}, "VListSubheader"), Td = ee()({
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
}), Vd = $({
  color: String,
  inset: Boolean,
  length: [Number, String],
  opacity: [Number, String],
  thickness: [Number, String],
  vertical: Boolean,
  ...de(),
  ...He()
}, "VDivider"), Bd = ee()({
  name: "VDivider",
  props: Vd(),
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
}), Od = $({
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
          })) ?? E(Bd, o, null);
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
        }, d = nr.filterProps(o);
        return r ? E(nr, Q({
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
            }) : E(Ln, y, c);
          },
          default: () => E(es, {
            items: r,
            returnObject: e.returnObject
          }, n)
        }) : n.item ? n.item({
          props: o
        }) : E(Ln, Q(o, {
          value: e.returnObject ? u : o.value
        }), c);
      }));
    };
  }
}), ts = $({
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
  const n = ht(t, e.itemTitle, t), a = ht(t, e.itemValue, n), i = ht(t, e.itemChildren), l = e.itemProps === !0 ? typeof t == "object" && t != null && !Array.isArray(t) ? "children" in t ? jt(t, ["children"]) : t : void 0 : ht(t, e.itemProps), r = {
    title: n,
    value: a,
    ...l
  };
  return {
    title: String(r.title ?? ""),
    value: r.value,
    props: r,
    children: Array.isArray(i) ? ns(e, i) : void 0,
    raw: t
  };
}
function ns(e, t) {
  const n = _a(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), a = [];
  for (const i of t)
    a.push(gi(n, i));
  return a;
}
function Ld(e) {
  const t = _(() => ns(e, e.items)), n = _(() => t.value.some((o) => o.value === null)), a = re(/* @__PURE__ */ new Map()), i = re([]);
  vt(() => {
    const o = t.value, s = /* @__PURE__ */ new Map(), u = [];
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      if (no(d.value) || d.value === null) {
        let f = s.get(d.value);
        f || (f = [], s.set(d.value, f)), f.push(d);
      } else
        u.push(d);
    }
    a.value = s, i.value = u;
  });
  function l(o) {
    const s = a.value, u = t.value, c = i.value, d = n.value, f = e.returnObject, v = !!e.valueComparator, g = e.valueComparator || dt, m = _a(e, ["itemTitle", "itemValue", "itemChildren", "itemProps", "returnObject", "valueComparator"]), y = [];
    e: for (const h of o) {
      if (!d && h === null) continue;
      if (f && typeof h == "string") {
        y.push(gi(m, h));
        continue;
      }
      const b = s.get(h);
      if (v || !b) {
        for (const p of v ? u : c)
          if (g(h, p.value)) {
            y.push(p);
            continue e;
          }
        y.push(gi(m, h));
        continue;
      }
      y.push(...b);
    }
    return y;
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
function Nd(e, t) {
  const n = ht(t, e.itemType, "item"), a = no(t) ? t : ht(t, e.itemTitle), i = ht(t, e.itemValue, void 0), l = ht(t, e.itemChildren), r = e.itemProps === !0 ? jt(t, ["children"]) : ht(t, e.itemProps), o = {
    title: a,
    value: i,
    ...r
  };
  return {
    type: n,
    title: o.title,
    value: o.value,
    props: o,
    children: n === "item" && l ? as(e, l) : void 0,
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
    items: _(() => as(e, e.items))
  };
}
const Dd = $({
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
  ...zt(),
  ...de(),
  ...Et(),
  ..._t(),
  ...Rt(),
  itemType: {
    type: String,
    default: "type"
  },
  ...ts(),
  ...ot(),
  ...$e(),
  ...He(),
  ...qt({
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
      backgroundColorClasses: l,
      backgroundColorStyles: r
    } = tt(() => e.bgColor), {
      borderClasses: o
    } = Wt(e), {
      densityClasses: s
    } = Mt(e), {
      dimensionStyles: u
    } = xt(e), {
      elevationClasses: c
    } = Dt(e), {
      roundedClasses: d
    } = st(e), {
      children: f,
      open: v,
      parents: g,
      select: m,
      getPath: y
    } = Sd(e), h = R(() => e.lines ? `v-list--${e.lines}-line` : void 0), b = R(() => e.activeColor), p = R(() => e.baseColor), S = R(() => e.color);
    Wo(), rn({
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
    const x = re(!1), k = q();
    function A(P) {
      x.value = !0;
    }
    function I(P) {
      x.value = !1;
    }
    function N(P) {
      var T;
      !x.value && !(P.relatedTarget && ((T = k.value) != null && T.contains(P.relatedTarget))) && w();
    }
    function j(P) {
      const T = P.target;
      if (!(!k.value || ["INPUT", "TEXTAREA"].includes(T.tagName))) {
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
      onFocusout: I,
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
      select: m,
      focus: w,
      children: f,
      parents: g,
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
function Md(e, t) {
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
    return Wa({
      x: i,
      y: l
    }, t);
  } else if (e.side === "left" || e.side === "right") {
    const {
      side: n,
      align: a
    } = e, i = n === "left" ? 0 : n === "right" ? t.width : n, l = a === "top" ? 0 : a === "center" ? t.height / 2 : a === "bottom" ? t.height : a;
    return Wa({
      x: i,
      y: l
    }, t);
  }
  return Wa({
    x: t.width / 2,
    y: t.height / 2
  }, t);
}
const ls = {
  static: $d,
  // specific viewport position, usually centered
  connected: Gd
  // connected to a certain element
}, Fd = $({
  locationStrategy: {
    type: [String, Function],
    default: "static",
    validator: (e) => typeof e == "function" || e in ls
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
  Oe && nn(() => !!(t.isActive.value && e.locationStrategy), (o) => {
    var s, u;
    le(() => e.locationStrategy, o), Qe(() => {
      window.removeEventListener("resize", i), visualViewport == null || visualViewport.removeEventListener("resize", l), visualViewport == null || visualViewport.removeEventListener("scroll", r), a.value = void 0;
    }), window.addEventListener("resize", i, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("resize", l, {
      passive: !0
    }), visualViewport == null || visualViewport.addEventListener("scroll", r, {
      passive: !0
    }), typeof e.locationStrategy == "function" ? a.value = (s = e.locationStrategy(t, e, n)) == null ? void 0 : s.updateLocation : a.value = (u = ls[e.locationStrategy](t, e, n)) == null ? void 0 : u.updateLocation;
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
function $d() {
}
function Ud(e, t) {
  const n = Yi(e);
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
    preferredOrigin: l
  } = Xi(() => {
    const h = ui(t.location, e.isRtl.value), b = t.origin === "overlap" ? h : t.origin === "auto" ? $a(h) : ui(t.origin, e.isRtl.value);
    return h.side === b.side && h.align === Ua(b).align ? {
      preferredAnchor: Il(h),
      preferredOrigin: Il(b)
    } : {
      preferredAnchor: h,
      preferredOrigin: b
    };
  }), [r, o, s, u] = ["minWidth", "minHeight", "maxWidth", "maxHeight"].map((h) => _(() => {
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
      if (dt(b.at(-1), b.at(-3)))
        return;
    }
    const h = y();
    h && v.push(h.flipped);
  });
  le([e.target, e.contentEl], (h, b) => {
    let [p, S] = h, [x, k] = b;
    x && !Array.isArray(x) && g.unobserve(x), p && !Array.isArray(p) && g.observe(p), k && g.unobserve(k), S && g.observe(S);
  }, {
    immediate: !0
  }), Qe(() => {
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
    (Array.isArray(e.target.value) || e.target.value.offsetParent || e.target.value.getClientRects().length) && (m = io(e.target.value));
    const h = Ud(e.contentEl.value, e.isRtl.value), b = va(e.contentEl.value), p = 12;
    b.length || (b.push(document.documentElement), e.contentEl.value.style.top && e.contentEl.value.style.left || (h.x -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-x") || 0), h.y -= parseFloat(document.documentElement.style.getPropertyValue("--v-body-scroll-y") || 0)));
    const S = b.reduce((P, T) => {
      const B = Iu(T);
      return P ? new yt({
        x: Math.max(P.left, B.left),
        y: Math.max(P.top, B.top),
        width: Math.min(P.right, B.right) - Math.max(P.left, B.left),
        height: Math.min(P.bottom, B.bottom) - Math.max(P.top, B.top)
      }) : B;
    }, void 0);
    S.x += p, S.y += p, S.width -= p * 2, S.height -= p * 2;
    let x = {
      anchor: i.value,
      origin: l.value
    };
    function k(P) {
      const T = new yt(h), B = ar(P.anchor, m), M = ar(P.origin, T);
      let {
        x: Z,
        y: oe
      } = Md(B, M);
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
      return T.x += Z, T.y += oe, T.width = Math.min(T.width, s.value), T.height = Math.min(T.height, u.value), {
        overflows: Vl(T, S),
        x: Z,
        y: oe
      };
    }
    let A = 0, I = 0;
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
        lo("Infinite loop detected in connectedLocationStrategy");
        break;
      }
      const {
        x: P,
        y: T,
        overflows: B
      } = k(x);
      A += P, I += T, h.x += P, h.y += T;
      {
        const M = Tl(x.anchor), Z = B.x.before || B.x.after, oe = B.y.before || B.y.after;
        let ve = !1;
        if (["x", "y"].forEach((V) => {
          if (V === "x" && Z && !j.x || V === "y" && oe && !j.y) {
            const O = {
              anchor: {
                ...x.anchor
              },
              origin: {
                ...x.origin
              }
            }, L = V === "x" ? M === "y" ? Ua : $a : M === "y" ? $a : Ua;
            O.anchor = L(O.anchor), O.origin = L(O.origin);
            const {
              overflows: H
            } = k(O);
            (H[V].before <= B[V].before && H[V].after <= B[V].after || H[V].before + H[V].after < (B[V].before + B[V].after) / 2) && (x = O, ve = j[V] = !0);
          }
        }), ve) continue;
      }
      B.x.before && (A += B.x.before, h.x += B.x.before), B.x.after && (A -= B.x.after, h.x -= B.x.after), B.y.before && (I += B.y.before, h.y += B.y.before), B.y.after && (I -= B.y.after, h.y -= B.y.after);
      {
        const M = Vl(h, S);
        N.x = S.width - M.x.before - M.x.after, N.y = S.height - M.y.before - M.y.after, A += M.x.before, h.x += M.x.before, I += M.y.before, h.y += M.y.before;
      }
      break;
    }
    const w = Tl(x.anchor);
    return Object.assign(n.value, {
      "--v-overlay-anchor-origin": `${x.anchor.side} ${x.anchor.align}`,
      transformOrigin: `${x.origin.side} ${x.origin.align}`,
      // transform: `translate(${pixelRound(x)}px, ${pixelRound(y)}px)`,
      top: ne(qa(I)),
      left: e.isRtl.value ? void 0 : ne(qa(A)),
      right: e.isRtl.value ? ne(qa(-A)) : void 0,
      minWidth: ne(w === "y" ? Math.min(r.value, m.width) : r.value),
      maxWidth: ne(ir(Ue(N.x, r.value === 1 / 0 ? 0 : r.value, s.value))),
      maxHeight: ne(ir(Ue(N.y, o.value === 1 / 0 ? 0 : o.value, u.value)))
    }), {
      available: N,
      contentBox: h,
      flipped: j
    };
  }
  return le(() => [i.value, l.value, t.offset, t.minWidth, t.minHeight, t.maxWidth, t.maxHeight], () => y()), Ne(() => {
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
function ir(e) {
  return Math.ceil(e * devicePixelRatio) / devicePixelRatio;
}
let yi = !0;
const ga = [];
function jd(e) {
  !yi || ga.length ? (ga.push(e), bi()) : (yi = !1, e(), bi());
}
let lr = -1;
function bi() {
  cancelAnimationFrame(lr), lr = requestAnimationFrame(() => {
    const e = ga.shift();
    e && e(), ga.length ? bi() : yi = !0;
  });
}
const na = {
  none: null,
  close: qd,
  block: Xd,
  reposition: Yd
}, zd = $({
  scrollStrategy: {
    type: [String, Function],
    default: "block",
    validator: (e) => typeof e == "function" || e in na
  }
}, "VOverlay-scroll-strategies");
function Wd(e, t) {
  if (!Oe) return;
  let n;
  vt(async () => {
    n == null || n.stop(), t.isActive.value && e.scrollStrategy && (n = Gi(), await new Promise((a) => setTimeout(a)), n.active && n.run(() => {
      var a;
      typeof e.scrollStrategy == "function" ? e.scrollStrategy(t, e, n) : (a = na[e.scrollStrategy]) == null || a.call(na, t, e, n);
    }));
  }), Qe(() => {
    n == null || n.stop();
  });
}
function qd(e) {
  function t(n) {
    e.isActive.value = !1;
  }
  rs(e.targetEl.value ?? e.contentEl.value, t);
}
function Xd(e, t) {
  var r;
  const n = (r = e.root.value) == null ? void 0 : r.offsetParent, a = [.../* @__PURE__ */ new Set([...va(e.targetEl.value, t.contained ? n : void 0), ...va(e.contentEl.value, t.contained ? n : void 0)])].filter((o) => !o.classList.contains("v-overlay-scroll-blocked")), i = window.innerWidth - document.documentElement.offsetWidth, l = ((o) => Qi(o) && o)(n || document.documentElement);
  l && e.root.value.classList.add("v-overlay--scroll-blocked"), a.forEach((o, s) => {
    o.style.setProperty("--v-body-scroll-x", ne(-o.scrollLeft)), o.style.setProperty("--v-body-scroll-y", ne(-o.scrollTop)), o !== document.documentElement && o.style.setProperty("--v-scrollbar-offset", ne(i)), o.classList.add("v-overlay-scroll-blocked");
  }), Qe(() => {
    a.forEach((o, s) => {
      const u = parseFloat(o.style.getPropertyValue("--v-body-scroll-x")), c = parseFloat(o.style.getPropertyValue("--v-body-scroll-y")), d = o.style.scrollBehavior;
      o.style.scrollBehavior = "auto", o.style.removeProperty("--v-body-scroll-x"), o.style.removeProperty("--v-body-scroll-y"), o.style.removeProperty("--v-scrollbar-offset"), o.classList.remove("v-overlay-scroll-blocked"), o.scrollLeft = -u, o.scrollTop = -c, o.style.scrollBehavior = d;
    }), l && e.root.value.classList.remove("v-overlay--scroll-blocked");
  });
}
function Yd(e, t, n) {
  let a = !1, i = -1, l = -1;
  function r(o) {
    jd(() => {
      var c, d;
      const s = performance.now();
      (d = (c = e.updateLocation).value) == null || d.call(c, o), a = (performance.now() - s) / (1e3 / 60) > 2;
    });
  }
  l = (typeof requestIdleCallback > "u" ? (o) => o() : requestIdleCallback)(() => {
    n.run(() => {
      rs(e.targetEl.value ?? e.contentEl.value, (o) => {
        a ? (cancelAnimationFrame(i), i = requestAnimationFrame(() => {
          i = requestAnimationFrame(() => {
            r(o);
          });
        })) : r(o);
      });
    });
  }), Qe(() => {
    typeof cancelIdleCallback < "u" && cancelIdleCallback(l), cancelAnimationFrame(i);
  });
}
function rs(e, t) {
  const n = [document, ...va(e)];
  n.forEach((a) => {
    a.addEventListener("scroll", t, {
      passive: !0
    });
  }), Qe(() => {
    n.forEach((a) => {
      a.removeEventListener("scroll", t);
    });
  });
}
const pi = Symbol.for("vuetify:v-menu"), Kd = $({
  closeDelay: [Number, String],
  openDelay: [Number, String]
}, "delay");
function Zd(e, t) {
  let n = () => {
  };
  function a(r) {
    n == null || n();
    const o = Number(r ? e.openDelay : e.closeDelay);
    return new Promise((s) => {
      n = xu(o, () => {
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
  const l = Fe("useActivator"), r = q();
  let o = !1, s = !1, u = !0;
  const c = _(() => e.openOnFocus || e.openOnFocus == null && e.openOnHover), d = _(() => e.openOnClick || e.openOnClick == null && !e.openOnHover && !c.value), {
    runOpenDelay: f,
    runCloseDelay: v
  } = Zd(e, (I) => {
    I === (e.openOnHover && o || c.value && s) && !(e.openOnHover && n.value && !a.value) && (n.value !== I && (u = !0), n.value = I);
  }), g = q(), m = {
    onClick: (I) => {
      I.stopPropagation(), r.value = I.currentTarget || I.target, n.value || (g.value = [I.clientX, I.clientY]), n.value = !n.value;
    },
    onMouseenter: (I) => {
      var N;
      (N = I.sourceCapabilities) != null && N.firesTouchEvents || (o = !0, r.value = I.currentTarget || I.target, f());
    },
    onMouseleave: (I) => {
      o = !1, v();
    },
    onFocus: (I) => {
      ua(I.target, ":focus-visible") !== !1 && (s = !0, I.stopPropagation(), r.value = I.currentTarget || I.target, f());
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
      const N = Ve(pi, null);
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
  const p = ca();
  vt(() => {
    p.value && Ne(() => {
      r.value = p.el;
    });
  });
  const S = ca(), x = _(() => e.target === "cursor" && g.value ? g.value : S.value ? S.el : os(e.target, l) || r.value), k = _(() => Array.isArray(x.value) ? void 0 : x.value);
  let A;
  return le(() => !!e.activator, (I) => {
    I && Oe ? (A = Gi(), A.run(() => {
      ef(e, l, {
        activatorEl: r,
        activatorEvents: y
      });
    })) : A && A.stop();
  }, {
    flush: "post",
    immediate: !0
  }), Qe(() => {
    A == null || A.stop();
  }), {
    activatorEl: r,
    activatorRef: p,
    target: x,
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
      c && r(c);
    }
    s && Ne(() => l());
  }, {
    immediate: !0
  }), le(() => e.activatorProps, () => {
    l();
  }), Qe(() => {
    r();
  });
  function l() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Tu(s, Q(i.value, u));
  }
  function r() {
    let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : o(), u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e.activatorProps;
    s && Vu(s, Q(i.value, u));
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
    let l = (i = (a = t == null ? void 0 : t.proxy) == null ? void 0 : a.$el) == null ? void 0 : i.parentNode;
    for (; l != null && l.hasAttribute("data-no-activator"); )
      l = l.parentNode;
    n = l;
  } else typeof e == "string" ? n = document.querySelector(e) : "$el" in e ? n = e.$el : n = e;
  return n;
}
function tf() {
  if (!Oe) return re(!1);
  const {
    ssr: e
  } = dl();
  if (e) {
    const t = re(!1);
    return St(() => {
      t.value = !0;
    }), t;
  } else
    return re(!0);
}
const nf = $({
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
function Va() {
  const t = Fe("useScopeId").vnode.scopeId;
  return {
    scopeId: t ? {
      [t]: ""
    } : void 0
  };
}
const rr = Symbol.for("vuetify:stack"), _n = en([]);
function lf(e, t, n) {
  const a = Fe("useStack"), i = !n, l = Ve(rr, void 0), r = en({
    activeChildren: /* @__PURE__ */ new Set()
  });
  nt(rr, r);
  const o = re(Number(Lt(t)));
  nn(e, () => {
    var d;
    const c = (d = _n.at(-1)) == null ? void 0 : d[1];
    o.value = c ? c + 10 : Number(Lt(t)), i && _n.push([a.uid, o.value]), l == null || l.activeChildren.add(a.uid), Qe(() => {
      if (i) {
        const f = Le(_n).findIndex((v) => v[0] === a.uid);
        _n.splice(f, 1);
      }
      l == null || l.activeChildren.delete(a.uid);
    });
  });
  const s = re(!0);
  i && vt(() => {
    var d;
    const c = ((d = _n.at(-1)) == null ? void 0 : d[0]) === a.uid;
    setTimeout(() => s.value = c);
  });
  const u = R(() => !r.activeChildren.size);
  return {
    globalTop: Ui(s),
    localTop: u,
    stackStyles: R(() => ({
      zIndex: o.value
    }))
  };
}
function rf(e) {
  return {
    teleportTarget: _(() => {
      const n = e();
      if (n === !0 || !Oe) return;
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
function of() {
  return !0;
}
function ss(e, t, n) {
  if (!e || us(e, n) === !1) return !1;
  const a = co(t);
  if (typeof ShadowRoot < "u" && a instanceof ShadowRoot && a.host === e.target) return !1;
  const i = (typeof n.value == "object" && n.value.include || (() => []))();
  return i.push(t), !i.some((l) => l == null ? void 0 : l.contains(e.target));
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
function or(e, t) {
  const n = co(e);
  t(document), typeof ShadowRoot < "u" && n instanceof ShadowRoot && t(n);
}
const sr = {
  // [data-app] may not be found
  // if using bind, inserted makes
  // sure that the root element is
  // available, iOS does not support
  // clicks on body
  mounted(e, t) {
    const n = (i) => sf(i, e, t), a = (i) => {
      e._clickOutside.lastMousedownWasOutside = ss(i, e, t);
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
    default: () => [e.modelValue && C("div", Q({
      class: ["v-overlay__scrim", e.color.backgroundColorClasses.value],
      style: e.color.backgroundColorStyles.value
    }, a), null)]
  });
}
const Ba = $({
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
  ...He(),
  ...Hn()
}, "VOverlay"), gn = ee()({
  name: "VOverlay",
  directives: {
    vClickOutside: sr
  },
  inheritAttrs: !1,
  props: {
    _disableGlobalStack: Boolean,
    ...Ba()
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
    const l = Fe("VOverlay"), r = q(), o = q(), s = q(), u = Pe(e, "modelValue"), c = _({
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
      hasContent: g,
      onAfterLeave: m
    } = af(e, c), y = tt(() => typeof e.scrim == "string" ? e.scrim : null), {
      globalTop: h,
      localTop: b,
      stackStyles: p
    } = lf(c, () => e.zIndex, e._disableGlobalStack), {
      activatorEl: S,
      activatorRef: x,
      target: k,
      targetEl: A,
      targetRef: I,
      activatorEvents: N,
      contentEvents: j,
      scrimEvents: F
    } = Jd(e, {
      isActive: c,
      isTop: b,
      contentEl: s
    }), {
      teleportTarget: w
    } = rf(() => {
      var he, Be, _e;
      const z = e.attach || e.contained;
      if (z) return z;
      const ue = ((he = S == null ? void 0 : S.value) == null ? void 0 : he.getRootNode()) || ((_e = (Be = l.proxy) == null ? void 0 : Be.$el) == null ? void 0 : _e.getRootNode());
      return ue instanceof ShadowRoot ? ue : !1;
    }), {
      dimensionStyles: P
    } = xt(e), T = tf(), {
      scopeId: B
    } = Va();
    le(() => e.disabled, (z) => {
      z && (c.value = !1);
    });
    const {
      contentStyles: M,
      updateLocation: Z
    } = Hd(e, {
      isRtl: v,
      contentEl: s,
      target: k,
      isActive: c
    });
    Wd(e, {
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
    Oe && le(c, (z) => {
      z ? window.addEventListener("keydown", V) : window.removeEventListener("keydown", V);
    }, {
      immediate: !0
    }), Ze(() => {
      Oe && window.removeEventListener("keydown", V);
    });
    function V(z) {
      var ue, he, Be;
      z.key === "Escape" && h.value && ((ue = s.value) != null && ue.contains(document.activeElement) || i("keydown", z), e.persistent ? K() : (c.value = !1, (he = s.value) != null && he.contains(document.activeElement) && ((Be = S.value) == null || Be.focus())));
    }
    function O(z) {
      z.key === "Escape" && !h.value || i("keydown", z);
    }
    const L = Vc();
    nn(() => e.closeOnBack, () => {
      Bc(L, (z) => {
        h.value && c.value ? (z(!1), e.persistent ? K() : c.value = !1) : z();
      });
    });
    const H = q();
    le(() => c.value && (e.absolute || e.contained) && w.value == null, (z) => {
      if (z) {
        const ue = fo(r.value);
        ue && ue !== document.scrollingElement && (H.value = ue.scrollTop);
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
      m(), i("afterLeave");
    }
    return ae(() => {
      var z;
      return C(pe, null, [(z = n.activator) == null ? void 0 : z.call(n, {
        isActive: c.value,
        targetRef: I,
        props: Q({
          ref: x
        }, N.value, e.activatorProps)
      }), T.value && g.value && E(vu, {
        disabled: !w.value,
        to: w.value
      }, {
        default: () => [C("div", Q({
          class: ["v-overlay", {
            "v-overlay--absolute": e.absolute || e.contained,
            "v-overlay--active": c.value,
            "v-overlay--contained": e.contained
          }, d.value, f.value, e.class],
          style: [p.value, {
            "--v-overlay-opacity": e.opacity,
            top: ne(H.value)
          }, e.style],
          ref: r,
          onKeydown: O
        }, B, a), [E(uf, Q({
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
            return [je(C("div", Q({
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
      localTop: b,
      updateLocation: Z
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
function zn(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++)
    n[a - 1] = arguments[a];
  return e[Xa] = n, new Proxy(e, {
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
          const u = Ya(s.value, l) ?? ("_" in s.value ? Ya((o = s.value._) == null ? void 0 : o.setupState, l) : void 0);
          if (u) return u;
        }
        for (const s of n) {
          const u = s.value && s.value[Xa];
          if (!u) continue;
          const c = u.slice();
          for (; c.length; ) {
            const d = c.shift(), f = Ya(d.value, l);
            if (f) return f;
            const v = d.value && d.value[Xa];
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
  ...jt(Ba({
    closeDelay: 250,
    closeOnContentClick: !0,
    locationStrategy: "connected",
    location: void 0,
    openDelay: 300,
    scrim: !1,
    scrollStrategy: "reposition",
    transition: {
      component: Ji
    }
  }), ["absolute"])
}, "VMenu"), Wn = ee()({
  name: "VMenu",
  props: cf(),
  emits: {
    "update:modelValue": (e) => !0
  },
  setup(e, t) {
    let {
      slots: n
    } = t;
    const a = Pe(e, "modelValue"), {
      scopeId: i
    } = Va(), {
      isRtl: l
    } = rt(), r = Nt(), o = R(() => e.id || `v-menu-${r}`), s = q(), u = Ve(pi, null), c = re(/* @__PURE__ */ new Set());
    nt(pi, {
      register() {
        c.value.add(r);
      },
      unregister() {
        c.value.delete(r);
      },
      closeParents(y) {
        setTimeout(() => {
          var h;
          !c.value.size && !e.persistent && (y == null || (h = s.value) != null && h.contentEl && !Eu(y, s.value.contentEl)) && (a.value = !1, u == null || u.closeParents());
        }, 40);
      }
    }), Ze(() => {
      u == null || u.unregister(), document.removeEventListener("focusin", d);
    }), hu(() => a.value = !1);
    async function d(y) {
      var p, S, x;
      const h = y.relatedTarget, b = y.target;
      await Ne(), a.value && h !== b && ((p = s.value) != null && p.contentEl) && // We're the topmost menu
      ((S = s.value) != null && S.globalTop) && // It isn't the document or the menu body
      ![document, s.value.contentEl].includes(b) && // It isn't inside the menu body
      !s.value.contentEl.contains(b) && ((x = An(s.value.contentEl)[0]) == null || x.focus());
    }
    le(a, (y) => {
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
      var h, b, p, S, x;
      if (!e.disabled)
        if (y.key === "Tab" || y.key === "Enter" && !e.closeOnContentClick) {
          if (y.key === "Enter" && (y.target instanceof HTMLTextAreaElement || y.target instanceof HTMLInputElement && y.target.closest("form"))) return;
          y.key === "Enter" && y.preventDefault(), eo(An((h = s.value) == null ? void 0 : h.contentEl, !1), y.shiftKey ? "prev" : "next", (A) => A.tabIndex >= 0) || (a.value = !1, (p = (b = s.value) == null ? void 0 : b.activatorEl) == null || p.focus());
        } else e.submenu && y.key === (l.value ? "ArrowRight" : "ArrowLeft") && (a.value = !1, (x = (S = s.value) == null ? void 0 : S.activatorEl) == null || x.focus());
    }
    function g(y) {
      var b;
      if (e.disabled) return;
      const h = (b = s.value) == null ? void 0 : b.contentEl;
      h && a.value ? y.key === "ArrowDown" ? (y.preventDefault(), y.stopImmediatePropagation(), Pn(h, "next")) : y.key === "ArrowUp" ? (y.preventDefault(), y.stopImmediatePropagation(), Pn(h, "prev")) : e.submenu && (y.key === (l.value ? "ArrowRight" : "ArrowLeft") ? a.value = !1 : y.key === (l.value ? "ArrowLeft" : "ArrowRight") && (y.preventDefault(), Pn(h, "first"))) : (e.submenu ? y.key === (l.value ? "ArrowLeft" : "ArrowRight") : ["ArrowDown", "ArrowUp"].includes(y.key)) && (a.value = !0, y.preventDefault(), setTimeout(() => setTimeout(() => g(y))));
    }
    const m = _(() => Q({
      "aria-haspopup": "menu",
      "aria-expanded": String(a.value),
      "aria-controls": o.value,
      onKeydown: g
    }, e.activatorProps));
    return ae(() => {
      const y = gn.filterProps(e);
      return E(gn, Q({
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
          return E(Me, {
            root: "VMenu"
          }, {
            default: () => {
              var S;
              return [(S = n.default) == null ? void 0 : S.call(n, ...b)];
            }
          });
        }
      });
    }), zn({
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
  ...de(),
  ...Hn({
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
    return ae(() => E(Bt, {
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
}), vf = $({
  floating: Boolean,
  ...de()
}, "VFieldLabel"), Jn = ee()({
  name: "VFieldLabel",
  props: vf(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return ae(() => E(ol, {
      class: G(["v-field-label", {
        "v-field-label--floating": e.floating
      }, e.class]),
      style: te(e.style),
      "aria-hidden": e.floating || void 0
    }, n)), {};
  }
}), hf = ["underlined", "outlined", "filled", "solo", "solo-inverted", "solo-filled", "plain"], cs = $({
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
  ...al(),
  ...ot(),
  ...He()
}, "VField"), ur = ee()({
  name: "VField",
  inheritAttrs: !1,
  props: {
    id: String,
    ...sl(),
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
      themeClasses: l
    } = We(e), {
      loaderClasses: r
    } = il(e), {
      focusClasses: o,
      isFocused: s,
      focus: u,
      blur: c
    } = ul(e), {
      InputIcon: d
    } = Ho(e), {
      roundedClasses: f
    } = st(e), {
      rtlClasses: v
    } = rt(), g = R(() => e.dirty || e.active), m = R(() => !!(e.label || i.label)), y = R(() => !e.singleLine && m.value), h = Nt(), b = _(() => e.id || `input-${h}`), p = R(() => `${b.value}-messages`), S = q(), x = q(), k = q(), A = _(() => ["plain", "underlined"].includes(e.variant)), I = _(() => e.error || e.disabled ? void 0 : g.value && s.value ? e.color : e.baseColor), N = _(() => {
      if (!(!e.iconColor || e.glow && !s.value))
        return e.iconColor === !0 ? I.value : e.iconColor;
    }), {
      backgroundColorClasses: j,
      backgroundColorStyles: F
    } = tt(() => e.bgColor), {
      textColorClasses: w,
      textColorStyles: P
    } = pt(I);
    le(g, (M) => {
      if (y.value) {
        const Z = S.value.$el, oe = x.value.$el;
        requestAnimationFrame(() => {
          const ve = Yi(Z), V = oe.getBoundingClientRect(), O = V.x - ve.x, L = V.y - ve.y - (ve.height / 2 - V.height / 2), H = V.width / 0.75, K = Math.abs(H - ve.width) > 1 ? {
            maxWidth: ne(H)
          } : void 0, X = getComputedStyle(Z), W = getComputedStyle(oe), z = parseFloat(X.transitionDuration) * 1e3 || 150, ue = parseFloat(W.getPropertyValue("--v-field-label-scale")), he = W.getPropertyValue("color");
          Z.style.visibility = "visible", oe.style.visibility = "hidden", fn(Z, {
            transform: `translate(${O}px, ${L}px) scale(${ue})`,
            color: he,
            ...K
          }, {
            duration: z,
            easing: fa,
            direction: M ? "normal" : "reverse"
          }).finished.then(() => {
            Z.style.removeProperty("visibility"), oe.style.removeProperty("visibility");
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
    function B(M) {
      M.target !== document.activeElement && M.preventDefault();
    }
    return ae(() => {
      var O, L, H;
      const M = e.variant === "outlined", Z = !!(i["prepend-inner"] || e.prependInnerIcon), oe = !!(e.clearable || i.clear) && !e.disabled, ve = !!(i["append-inner"] || e.appendInnerIcon || oe), V = () => i.label ? i.label({
        ...T.value,
        label: e.label,
        props: {
          for: b.value
        }
      }) : e.label;
      return C("div", Q({
        class: ["v-field", {
          "v-field--active": g.value,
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
          "v-field--no-label": !V(),
          [`v-field--variant-${e.variant}`]: !0
        }, l.value, j.value, o.value, r.value, f.value, v.value, e.class],
        style: [F.value, e.style],
        onClick: B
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
      }, null), (O = i["prepend-inner"]) == null ? void 0 : O.call(i, T.value)]), C("div", {
        class: "v-field__field",
        "data-no-activator": ""
      }, [["filled", "solo", "solo-inverted", "solo-filled"].includes(e.variant) && y.value && E(Jn, {
        key: "floating-label",
        ref: x,
        class: G([w.value]),
        floating: !0,
        for: b.value,
        style: te(P.value)
      }, {
        default: () => [V()]
      }), m.value && E(Jn, {
        key: "label",
        ref: S,
        for: b.value
      }, {
        default: () => [V()]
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
      }, null)]), oe && E(yo, {
        key: "clear"
      }, {
        default: () => [je(C("div", {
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
        })]), [[ln, e.dirty]])]
      }), ve && C("div", {
        key: "append",
        class: "v-field__append-inner"
      }, [(H = i["append-inner"]) == null ? void 0 : H.call(i, T.value), e.appendInnerIcon && E(d, {
        key: "append-icon",
        name: "appendInner",
        color: N.value
      }, null)]), C("div", {
        class: G(["v-field__outline", w.value]),
        style: te(P.value)
      }, [M && C(pe, null, [C("div", {
        class: "v-field__outline__start"
      }, null), y.value && C("div", {
        class: "v-field__outline__notch"
      }, [E(Jn, {
        ref: x,
        floating: !0,
        for: b.value
      }, {
        default: () => [V()]
      })]), C("div", {
        class: "v-field__outline__end"
      }, null)]), A.value && y.value && E(Jn, {
        ref: x,
        floating: !0,
        for: b.value
      }, {
        default: () => [V()]
      })])]);
    }), {
      controlRef: k,
      fieldIconColor: N
    };
  }
}), mf = ["color", "file", "time", "date", "datetime-local", "week", "month"], ds = $({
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
  ...cl(),
  ...cs()
}, "VTextField"), Nn = ee()({
  name: "VTextField",
  directives: {
    vIntersect: ha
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
    const l = Pe(e, "modelValue"), {
      isFocused: r,
      focus: o,
      blur: s
    } = ul(e), u = _(() => typeof e.counterValue == "function" ? e.counterValue(l.value) : typeof e.counterValue == "number" ? e.counterValue : (l.value ?? "").toString().length), c = _(() => {
      if (n.maxlength) return n.maxlength;
      if (!(!e.counter || typeof e.counter != "number" && typeof e.counter != "string"))
        return e.counter;
    }), d = _(() => ["plain", "underlined"].includes(e.variant));
    function f(k, A) {
      var I, N;
      !e.autofocus || !k || (N = (I = A[0].target) == null ? void 0 : I.focus) == null || N.call(I);
    }
    const v = q(), g = q(), m = q(), y = _(() => mf.includes(e.type) || e.persistentPlaceholder || r.value || e.active);
    function h() {
      r.value || o(), Ne(() => {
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
    function S(k, A) {
      k.stopPropagation(), h(), Ne(() => {
        l.value = null, A(), Jr(e["onClick:clear"], k);
      });
    }
    function x(k) {
      var I;
      const A = k.target;
      if (l.value = A.value, (I = e.modelModifiers) != null && I.trim && ["text", "search", "password", "tel", "url"].includes(e.type)) {
        const N = [A.selectionStart, A.selectionEnd];
        Ne(() => {
          A.selectionStart = N[0], A.selectionEnd = N[1];
        });
      }
    }
    return ae(() => {
      const k = !!(i.counter || e.counter !== !1 && e.counter != null), A = !!(k || i.details), [I, N] = Kr(n), {
        modelValue: j,
        ...F
      } = Vn.filterProps(e), w = ur.filterProps(e);
      return E(Vn, Q({
        ref: v,
        modelValue: l.value,
        "onUpdate:modelValue": (P) => l.value = P,
        class: ["v-text-field", {
          "v-text-field--prefixed": e.prefix,
          "v-text-field--suffixed": e.suffix,
          "v-input--plain-underlined": d.value
        }, e.class],
        style: e.style
      }, I, F, {
        centerAffix: !d.value,
        focused: r.value
      }), {
        ...i,
        default: (P) => {
          let {
            id: T,
            isDisabled: B,
            isDirty: M,
            isReadonly: Z,
            isValid: oe,
            reset: ve
          } = P;
          return E(ur, Q({
            ref: g,
            onMousedown: b,
            onClick: p,
            "onClick:clear": (V) => S(V, ve),
            "onClick:prependInner": e["onClick:prependInner"],
            "onClick:appendInner": e["onClick:appendInner"],
            role: e.role
          }, w, {
            id: T.value,
            active: y.value || M.value,
            dirty: M.value || e.dirty,
            disabled: B.value,
            focused: r.value,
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
              const H = je(C("input", Q({
                ref: m,
                value: l.value,
                onInput: x,
                autofocus: e.autofocus,
                readonly: Z.value,
                disabled: B.value,
                name: e.name,
                placeholder: e.placeholder,
                size: 1,
                type: e.type,
                onFocus: h,
                onBlur: s
              }, L, N), null), [[ha, {
                handler: f
              }, null, {
                once: !0
              }]]);
              return C(pe, null, [e.prefix && C("span", {
                class: "v-text-field__prefix"
              }, [C("span", {
                class: "v-text-field__prefix__text"
              }, [e.prefix])]), i.default ? C("div", {
                class: G(O),
                "data-no-activator": ""
              }, [i.default(), H]) : mu(H, {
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
          var T;
          return C(pe, null, [(T = i.details) == null ? void 0 : T.call(i, P), k && C(pe, null, [C("span", null, null), E(ff, {
            active: e.persistentCounter || r.value,
            value: u.value,
            max: c.value,
            disabled: e.disabled
          }, i.counter)])]);
        } : void 0
      });
    }), zn({}, v, g, m);
  }
}), gf = $({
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
      resizeRef: l,
      contentRect: r
    } = mn(void 0, "border");
    le(() => {
      var o;
      return (o = r.value) == null ? void 0 : o.height;
    }, (o) => {
      o != null && a("update:height", o);
    }), ae(() => {
      var o, s;
      return e.renderless ? C(pe, null, [(o = i.default) == null ? void 0 : o.call(i, {
        itemRef: l
      })]) : C("div", Q({
        ref: l,
        class: ["v-virtual-scroll__item", e.class],
        style: e.style
      }, n), [(s = i.default) == null ? void 0 : s.call(i)]);
    });
  }
}), bf = -1, pf = 1, Ka = 100, wf = $({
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
  const n = dl(), a = re(0);
  vt(() => {
    a.value = parseFloat(e.itemHeight || 0);
  });
  const i = re(0), l = re(Math.ceil(
    // Assume 16px items filling the entire screen height if
    // not provided. This is probably incorrect but it minimises
    // the chance of ending up with empty space at the bottom.
    // The default value is set here to avoid poisoning getSize()
    (parseInt(e.height) || n.height.value) / (a.value || 16)
  ) || 1), r = re(0), o = re(0), s = q(), u = q();
  let c = 0;
  const {
    resizeRef: d,
    contentRect: f
  } = mn();
  vt(() => {
    d.value = s.value;
  });
  const v = _(() => {
    var V;
    return s.value === document.documentElement ? n.height.value : ((V = f.value) == null ? void 0 : V.height) || parseInt(e.height) || 0;
  }), g = _(() => !!(s.value && u.value && v.value && a.value));
  let m = Array.from({
    length: t.value.length
  }), y = Array.from({
    length: t.value.length
  });
  const h = re(0);
  let b = -1;
  function p(V) {
    return m[V] || a.value;
  }
  const S = Su(() => {
    const V = performance.now();
    y[0] = 0;
    const O = t.value.length;
    for (let L = 1; L <= O - 1; L++)
      y[L] = (y[L - 1] || 0) + p(L - 1);
    h.value = Math.max(h.value, performance.now() - V);
  }, h), x = le(g, (V) => {
    V && (x(), c = u.value.offsetTop, S.immediate(), M(), ~b && Ne(() => {
      Oe && window.requestAnimationFrame(() => {
        oe(b), b = -1;
      });
    }));
  });
  Qe(() => {
    S.clear();
  });
  function k(V, O) {
    const L = m[V], H = a.value;
    a.value = H ? Math.min(a.value, O) : O, (L !== O || H !== a.value) && (m[V] = O, S());
  }
  function A(V) {
    return V = Ue(V, 0, t.value.length - 1), y[V] || 0;
  }
  function I(V) {
    return kf(y, V);
  }
  let N = 0, j = 0, F = 0;
  le(v, (V, O) => {
    O && (M(), V < O && requestAnimationFrame(() => {
      j = 0, M();
    }));
  });
  let w = -1;
  function P() {
    if (!s.value || !u.value) return;
    const V = s.value.scrollTop, O = performance.now();
    O - F > 500 ? (j = Math.sign(V - N), c = u.value.offsetTop) : j = V - N, N = V, F = O, window.clearTimeout(w), w = window.setTimeout(T, 500), M();
  }
  function T() {
    !s.value || !u.value || (j = 0, F = 0, window.clearTimeout(w), M());
  }
  let B = -1;
  function M() {
    cancelAnimationFrame(B), B = requestAnimationFrame(Z);
  }
  function Z() {
    if (!s.value || !v.value) return;
    const V = N - c, O = Math.sign(j), L = Math.max(0, V - Ka), H = Ue(I(L), 0, t.value.length), K = V + v.value + Ka, X = Ue(I(K) + 1, H + 1, t.value.length);
    if (
      // Only update the side we're scrolling towards,
      // the other side will be updated incidentally
      (O !== bf || H < i.value) && (O !== pf || X > l.value)
    ) {
      const W = A(i.value) - A(H), z = A(X) - A(l.value);
      Math.max(W, z) > Ka ? (i.value = H, l.value = X) : (H <= 0 && (i.value = H), X >= t.value.length && (l.value = X));
    }
    r.value = A(i.value), o.value = A(t.value.length) - A(l.value);
  }
  function oe(V) {
    const O = A(V);
    !s.value || V && !O ? b = V : s.value.scrollTop = O;
  }
  const ve = _(() => t.value.slice(i.value, l.value).map((V, O) => {
    const L = O + i.value;
    return {
      raw: V,
      index: L,
      key: ht(V, e.itemKey, L)
    };
  }));
  return le(t, () => {
    m = Array.from({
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
    paddingTop: r,
    paddingBottom: o,
    scrollToIndex: oe,
    handleScroll: P,
    handleScrollend: T,
    handleItemResize: k
  };
}
function kf(e, t) {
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
const Cf = $({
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
    const a = Fe("VVirtualScroll"), {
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
      computedItems: g
    } = Sf(e, R(() => e.items));
    return nn(() => e.renderless, () => {
      function m() {
        var b, p;
        const h = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) ? "addEventListener" : "removeEventListener";
        r.value === document.documentElement ? (document[h]("scroll", s, {
          passive: !0
        }), document[h]("scrollend", u)) : ((b = r.value) == null || b[h]("scroll", s, {
          passive: !0
        }), (p = r.value) == null || p[h]("scrollend", u));
      }
      St(() => {
        r.value = fo(a.vnode.el, !0), m(!0);
      }), Qe(m);
    }), ae(() => {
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
      return e.renderless ? C(pe, null, [C("div", {
        ref: o,
        class: "v-virtual-scroll__spacer",
        style: {
          paddingTop: ne(f.value)
        }
      }, null), m, C("div", {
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
      }, [m])]);
    }), {
      calculateVisibleItems: l,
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
  async function l() {
    await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => requestAnimationFrame(o)), await new Promise((o) => {
      if (n.value) {
        const s = le(n, () => {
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
}, "Select"), Pf = $({
  ...Ef(),
  ...jt(ds({
    modelValue: null,
    role: "combobox"
  }), ["validationValue", "dirty", "appendInnerIcon"]),
  ...Hn({
    transition: {
      component: Ji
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
    } = Fn(), i = q(), l = q(), r = q(), {
      items: o,
      transformIn: s,
      transformOut: u
    } = Ld(e), c = Pe(e, "modelValue", [], (V) => s(V === null ? [null] : et(V)), (V) => {
      const O = u(V);
      return e.multiple ? O : O[0] ?? null;
    }), d = _(() => typeof e.counterValue == "function" ? e.counterValue(c.value) : typeof e.counterValue == "number" ? e.counterValue : c.value.length), f = $o(e), v = _(() => c.value.map((V) => V.value)), g = re(!1);
    let m = "", y = -1, h;
    const b = _(() => e.hideSelected ? o.value.filter((V) => !c.value.some((O) => (e.valueComparator || dt)(O, V))) : o.value), p = _(() => e.hideNoData && !b.value.length || f.isReadonly.value || f.isDisabled.value), S = Pe(e, "menu"), x = _({
      get: () => S.value,
      set: (V) => {
        var O;
        S.value && !V && ((O = l.value) != null && O.ΨopenChildren.size) || V && p.value || (S.value = V);
      }
    }), k = R(() => x.value ? e.closeText : e.openText), A = _(() => {
      var V;
      return {
        ...e.menuProps,
        activatorProps: {
          ...((V = e.menuProps) == null ? void 0 : V.activatorProps) || {},
          "aria-haspopup": "listbox"
          // Set aria-haspopup to 'listbox'
        }
      };
    }), I = q(), N = xf(I, i);
    function j(V) {
      e.openOnClear && (x.value = !0);
    }
    function F() {
      p.value || (x.value = !x.value);
    }
    function w(V) {
      Pl(V) && P(V);
    }
    function P(V) {
      var he, Be, _e;
      if (!V.key || f.isReadonly.value) return;
      ["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(V.key) && V.preventDefault(), ["Enter", "ArrowDown", " "].includes(V.key) && (x.value = !0), ["Escape", "Tab"].includes(V.key) && (x.value = !1), V.key === "Home" ? (he = I.value) == null || he.focus("first") : V.key === "End" && ((Be = I.value) == null || Be.focus("last"));
      const O = 1e3;
      if (!Pl(V)) return;
      const L = performance.now();
      L - h > O && (m = "", y = -1), m += V.key.toLowerCase(), h = L;
      const H = b.value;
      function K() {
        let me = X();
        return me || m.at(-1) === m.at(-2) && (m = m.slice(0, -1), me = X(), me) || (y = -1, me = X(), me) ? me : (m = V.key.toLowerCase(), X());
      }
      function X() {
        for (let me = y + 1; me < H.length; me++) {
          const Yt = H[me];
          if (Yt.title.toLowerCase().startsWith(m))
            return [Yt, me];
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
          const L = c.value.findIndex((K) => (e.valueComparator || dt)(K.value, V.value)), H = O ?? !~L;
          if (~L) {
            const K = H ? [...c.value, V] : [...c.value];
            K.splice(L, 1), c.value = K;
          } else H && (c.value = [...c.value, V]);
        } else {
          const L = O !== !1;
          c.value = L ? [V] : [], Ne(() => {
            x.value = !1;
          });
        }
    }
    function B(V) {
      var O;
      (O = I.value) != null && O.$el.contains(V.relatedTarget) || (x.value = !1);
    }
    function M() {
      var V;
      e.eager && ((V = r.value) == null || V.calculateVisibleItems());
    }
    function Z() {
      var V;
      g.value && ((V = i.value) == null || V.focus());
    }
    function oe(V) {
      g.value = !0;
    }
    function ve(V) {
      if (V == null) c.value = [];
      else if (ua(i.value, ":autofill") || ua(i.value, ":-webkit-autofill")) {
        const O = o.value.find((L) => L.title === V);
        O && T(O);
      } else i.value && (i.value.value = "");
    }
    return le(x, () => {
      if (!e.hideSelected && x.value && c.value.length) {
        const V = b.value.findIndex((O) => c.value.some((L) => (e.valueComparator || dt)(L.value, O.value)));
        Oe && window.requestAnimationFrame(() => {
          var O;
          V >= 0 && ((O = r.value) == null || O.scrollToIndex(V));
        });
      }
    }), le(() => e.items, (V, O) => {
      x.value || g.value && !O.length && V.length && (x.value = !0);
    }), ae(() => {
      const V = !!(e.chips || n.chip), O = !!(!e.hideNoData || b.value.length || n["prepend-item"] || n["append-item"] || n["no-data"]), L = c.value.length > 0, H = Nn.filterProps(e), K = L || !g.value && e.label && !e.persistentPlaceholder ? void 0 : e.placeholder;
      return E(Nn, Q({
        ref: i
      }, H, {
        modelValue: c.value.map((X) => X.props.value).join(", "),
        "onUpdate:modelValue": ve,
        focused: g.value,
        "onUpdate:focused": (X) => g.value = X,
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
        onBlur: B,
        onKeydown: P,
        "aria-label": a(k.value),
        title: a(k.value)
      }), {
        ...n,
        default: () => C(pe, null, [E(Wn, Q({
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
          default: () => [O && E(is, Q({
            ref: I,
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
              return [(X = n["prepend-item"]) == null ? void 0 : X.call(n), !b.value.length && !e.hideNoData && (((W = n["no-data"]) == null ? void 0 : W.call(n)) ?? E(Ln, {
                key: "no-data",
                title: a(e.noDataText)
              }, null)), E(_f, {
                ref: r,
                renderless: !0,
                items: b.value,
                itemKey: "value"
              }, {
                default: (ue) => {
                  var Xn;
                  let {
                    item: he,
                    index: Be,
                    itemRef: _e
                  } = ue;
                  const me = Pu(he.props), Yt = Q(he.props, {
                    ref: _e,
                    key: he.value,
                    onClick: () => T(he, null)
                  });
                  return ((Xn = n.item) == null ? void 0 : Xn.call(n, {
                    item: he,
                    index: Be,
                    props: Yt
                  })) ?? E(Ln, Q(Yt, {
                    role: "option"
                  }), {
                    prepend: (Cn) => {
                      let {
                        isSelected: Yn
                      } = Cn;
                      return C(pe, null, [e.multiple && !e.hideSelected ? E(zc, {
                        key: he.value,
                        modelValue: Yn,
                        ripple: !1,
                        tabindex: "-1"
                      }, null) : void 0, me.prependAvatar && E(an, {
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
          }, he = V ? !!n.chip : !!n.selection, Be = he ? to(V ? n.chip({
            item: X,
            index: W,
            props: ue
          }) : n.selection({
            item: X,
            index: W
          })) : void 0;
          if (!(he && !Be))
            return C("div", {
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
            }) : E(fd, Q({
              key: "chip",
              closable: e.closableChips,
              size: "small",
              text: X.title,
              disabled: X.props.disabled
            }, ue), null) : Be ?? C("span", {
              class: "v-select__selection-text"
            }, [X.title, e.multiple && W < c.value.length - 1 && C("span", {
              class: "v-select__selection-comma"
            }, [Xe(",")])])]);
        })]),
        "append-inner": function() {
          var ue, he;
          for (var X = arguments.length, W = new Array(X), z = 0; z < X; z++)
            W[z] = arguments[z];
          return C(pe, null, [(ue = n["append-inner"]) == null ? void 0 : ue.call(n, ...W), e.menuIcon ? E(Ce, {
            class: "v-select__menu-icon",
            color: (he = i.value) == null ? void 0 : he.fieldIconColor,
            icon: e.menuIcon
          }, null) : void 0]);
        }
      });
    }), zn({
      isFocused: g,
      menu: x,
      select: T
    }, i);
  }
}), If = $({
  fullscreen: Boolean,
  retainFocus: {
    type: Boolean,
    default: !0
  },
  scrollable: Boolean,
  ...Ba({
    origin: "center center",
    scrollStrategy: "block",
    transition: {
      component: Ji
    },
    zIndex: 2400
  })
}, "VDialog"), Tf = ee()({
  name: "VDialog",
  props: If(),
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
    const i = Pe(e, "modelValue"), {
      scopeId: l
    } = Va(), r = q();
    function o(c) {
      var v, g;
      const d = c.relatedTarget, f = c.target;
      if (d !== f && ((v = r.value) != null && v.contentEl) && // We're the topmost dialog
      ((g = r.value) != null && g.globalTop) && // It isn't the document or the dialog body
      ![document, r.value.contentEl].includes(f) && // It isn't inside the dialog body
      !r.value.contentEl.contains(f)) {
        const m = An(r.value.contentEl);
        if (!m.length) return;
        const y = m[0], h = m[m.length - 1];
        d === y ? h.focus() : y.focus();
      }
    }
    Ze(() => {
      document.removeEventListener("focusin", o);
    }), Oe && le(() => i.value && e.retainFocus, (c) => {
      c ? document.addEventListener("focusin", o) : document.removeEventListener("focusin", o);
    }, {
      immediate: !0
    });
    function s() {
      var c;
      n("afterEnter"), (e.scrim || e.retainFocus) && ((c = r.value) != null && c.contentEl) && !r.value.contentEl.contains(document.activeElement) && r.value.contentEl.focus({
        preventScroll: !0
      });
    }
    function u() {
      n("afterLeave");
    }
    return le(i, async (c) => {
      var d;
      c || (await Ne(), (d = r.value.activatorEl) == null || d.focus({
        preventScroll: !0
      }));
    }), ae(() => {
      const c = gn.filterProps(e), d = Q({
        "aria-haspopup": "dialog"
      }, e.activatorProps), f = Q({
        tabindex: -1
      }, e.contentProps);
      return E(gn, Q({
        ref: r,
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
      }, l), {
        activator: a.activator,
        default: function() {
          for (var v = arguments.length, g = new Array(v), m = 0; m < v; m++)
            g[m] = arguments[m];
          return E(Me, {
            root: "VDialog"
          }, {
            default: () => {
              var y;
              return [(y = a.default) == null ? void 0 : y.call(a, ...g)];
            }
          });
        }
      });
    }), zn({}, r);
  }
}), Vf = ee()({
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
}), Bf = $({
  opacity: [Number, String],
  ...de(),
  ...$e()
}, "VCardSubtitle"), Of = ee()({
  name: "VCardSubtitle",
  props: Bf(),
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
}), Lf = xa("v-card-title"), Nf = $({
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
      }, n.prepend) : C(pe, null, [e.prependAvatar && E(an, {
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
      }, [n.append ? E(Me, {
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
      }, n.append) : C(pe, null, [e.appendIcon && E(Ce, {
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
}), Df = $({
  opacity: [Number, String],
  ...de(),
  ...$e()
}, "VCardText"), fs = ee()({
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
}), Mf = $({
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
  ...de(),
  ...Et(),
  ..._t(),
  ...Rt(),
  ...al(),
  ...Pa(),
  ...ll(),
  ...ot(),
  ...Ta(),
  ...$e(),
  ...He(),
  ...qt({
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
    } = Wt(e), {
      colorClasses: r,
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
    } = il(e), {
      locationStyles: v
    } = Aa(e), {
      positionClasses: g
    } = rl(e), {
      roundedClasses: m
    } = st(e), y = Ia(e, n);
    return ae(() => {
      const h = e.link !== !1 && y.isLink.value, b = !e.disabled && e.link !== !1 && (e.link || y.isClickable.value), p = h ? "a" : e.tag, S = !!(a.title || e.title != null), x = !!(a.subtitle || e.subtitle != null), k = S || x, A = !!(a.append || e.appendAvatar || e.appendIcon), I = !!(a.prepend || e.prependAvatar || e.prependIcon), N = !!(a.image || e.image), j = k || I || A, F = !!(a.text || e.text != null);
      return je(E(p, Q({
        class: ["v-card", {
          "v-card--disabled": e.disabled,
          "v-card--flat": e.flat,
          "v-card--hover": e.hover && !(e.disabled || e.flat),
          "v-card--link": b
        }, i.value, l.value, r.value, u.value, d.value, f.value, g.value, m.value, s.value, e.class],
        style: [o.value, c.value, v.value, e.style],
        onClick: b && y.navigate,
        tabindex: e.disabled ? -1 : void 0
      }, y.linkProps), {
        default: () => {
          var w;
          return [N && C("div", {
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
          }), F && E(fs, {
            key: "text"
          }, {
            default: () => {
              var P;
              return [((P = a.text) == null ? void 0 : P.call(a)) ?? e.text];
            }
          }), (w = a.default) == null ? void 0 : w.call(a), a.actions && E(Vf, null, {
            default: a.actions
          }), $n(b, "v-card")];
        }
      }), [[it, b && e.ripple]]);
    }), {};
  }
}), Hf = $({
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
}, "VColorPickerCanvas"), $f = Ct({
  name: "VColorPickerCanvas",
  props: Hf(),
  emits: {
    "update:color": (e) => !0,
    "update:position": (e) => !0
  },
  setup(e, t) {
    let {
      emit: n
    } = t;
    const a = re(!1), i = q(), l = re(parseFloat(e.width)), r = re(parseFloat(e.height)), o = q({
      x: 0,
      y: 0
    }), s = _({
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
          s: Ue(h, 0, l.value) / l.value,
          v: 1 - Ue(b, 0, r.value) / r.value,
          a: ((S = e.color) == null ? void 0 : S.a) ?? 1
        });
      }
    }), u = _(() => {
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
      l.value = h, r.value = b;
    });
    function d(y, h, b) {
      const {
        left: p,
        top: S,
        width: x,
        height: k
      } = b;
      s.value = {
        x: Ue(y - p, 0, x),
        y: Ue(h - S, 0, k)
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
    }, m, {
      immediate: !0
    }), le(() => [l.value, r.value], (y, h) => {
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
        x: e.color.s * l.value,
        y: (1 - e.color.v) * r.value
      } : {
        x: 0,
        y: 0
      };
    }, {
      deep: !0,
      immediate: !0
    }), St(() => m()), ae(() => C("div", {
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
      } = di(e);
      return `hsl(${i} ${Math.round(l * 100)} ${Math.round(r * 100)}` + (n ? ` / ${o})` : ")");
    }
    const a = uo(e);
    return e.a === 1 ? a.slice(0, 7) : a;
  }
  if (typeof t == "object") {
    let n;
    return Zt(t, ["r", "g", "b"]) ? n = bt(e) : Zt(t, ["h", "s", "l"]) ? n = di(e) : Zt(t, ["h", "s", "v"]) && (n = e), Uf(n, !Zt(t, ["a"]) && e.a === 1);
  }
  return e;
}
const vn = {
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
var Mr;
const jf = {
  ...wi,
  inputs: (Mr = wi.inputs) == null ? void 0 : Mr.slice(0, 3)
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
  from: Ki
}, zf = {
  ...Si,
  inputs: Si.inputs.slice(0, 3)
}, vs = {
  inputProps: {
    type: "text"
  },
  inputs: [{
    label: "HEXA",
    getValue: (e) => e,
    getColor: (e, t) => t
  }],
  to: uo,
  from: Wu
}, Wf = {
  ...vs,
  inputs: [{
    label: "HEX",
    getValue: (e) => e.slice(0, 7),
    getColor: (e, t) => t
  }]
}, Jt = {
  rgb: jf,
  rgba: wi,
  hsl: zf,
  hsla: Si,
  hex: Wf,
  hexa: vs
}, qf = (e) => {
  let {
    label: t,
    ...n
  } = e;
  return C("div", {
    class: "v-color-picker-edit__input"
  }, [C("input", $r(Ur(n)), null), C("span", null, [t])]);
}, Xf = $({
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
      ...Jt[l],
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
const Qf = $({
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
  ...Rt({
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
    decimals: g,
    roundValue: m
  } = n, y = _(() => parseInt(t.thumbSize, 10)), h = _(() => parseInt(t.tickSize, 10)), b = _(() => parseInt(t.trackSize, 10)), p = _(() => (f.value - d.value) / v.value), S = R(() => t.disabled), x = _(() => t.error || t.disabled ? void 0 : t.thumbColor ?? t.color), k = _(() => t.error || t.disabled ? void 0 : t.trackColor ?? t.color), A = _(() => t.error || t.disabled ? void 0 : t.trackFillColor ?? t.color), I = re(!1), N = re(0), j = q(), F = q();
  function w(W) {
    var Yn;
    const z = (Yn = j.value) == null ? void 0 : Yn.$el;
    if (!z) return;
    const ue = t.direction === "vertical", he = ue ? "top" : "left", Be = ue ? "height" : "width", _e = ue ? "clientY" : "clientX", {
      [he]: me,
      [Be]: Yt
    } = z.getBoundingClientRect(), Xn = Zf(W, _e);
    let Cn = Ue((Xn - me - N.value) / Yt) || 0;
    return (ue ? c.value : c.value !== o.value) && (Cn = 1 - Cn), m(d.value + Cn * (f.value - d.value));
  }
  const P = (W) => {
    const z = w(W);
    z != null && l({
      value: z
    }), I.value = !1, N.value = 0;
  }, T = (W) => {
    const z = w(W);
    F.value = r(W), F.value && (I.value = !0, F.value.contains(W.target) ? N.value = Kf(W, F.value, t.direction) : (N.value = 0, z != null && i({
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
    const z = w(W);
    z != null && i({
      value: z
    });
  }
  function Z(W) {
    W.stopPropagation(), W.preventDefault(), P(W), window.removeEventListener("mousemove", M, B), window.removeEventListener("mouseup", Z);
  }
  function oe(W) {
    var z;
    P(W), window.removeEventListener("touchmove", M, B), (z = W.target) == null || z.removeEventListener("touchend", oe);
  }
  function ve(W) {
    var z;
    T(W), window.addEventListener("touchmove", M, B), (z = W.target) == null || z.addEventListener("touchend", oe, {
      passive: !1
    });
  }
  function V(W) {
    W.button === 0 && (W.preventDefault(), T(W), window.addEventListener("mousemove", M, B), window.addEventListener("mouseup", Z, {
      passive: !1
    }));
  }
  const O = (W) => {
    const z = (W - d.value) / (f.value - d.value) * 100;
    return Ue(isNaN(z) ? 0 : z, 0, 100);
  }, L = R(() => t.showTicks), H = _(() => L.value ? t.ticks ? Array.isArray(t.ticks) ? t.ticks.map((W) => ({
    value: W,
    position: O(W),
    label: W.toString()
  })) : Object.keys(t.ticks).map((W) => ({
    value: parseFloat(W),
    position: O(parseFloat(W)),
    label: t.ticks[W]
  })) : p.value !== 1 / 0 ? qi(p.value + 1).map((W) => {
    const z = d.value + W * v.value;
    return {
      value: z,
      position: O(z)
    };
  }) : [] : []), K = _(() => H.value.some((W) => {
    let {
      label: z
    } = W;
    return !!z;
  })), X = {
    activeThumbRef: F,
    color: R(() => t.color),
    decimals: g,
    disabled: S,
    direction: R(() => t.direction),
    elevation: R(() => t.elevation),
    hasLabels: K,
    isReversed: s,
    indexFromEnd: c,
    min: d,
    max: f,
    mousePressed: I,
    numTicks: p,
    onSliderMousedown: V,
    onSliderTouchstart: ve,
    parsedTicks: H,
    parseMouseMove: w,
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
    trackContainerRef: j,
    trackFillColor: A,
    trackSize: b,
    vertical: u
  };
  return nt(ml, X), X;
}, tv = $({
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
    const i = Ve(ml), {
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
      direction: g,
      isReversed: m,
      vertical: y,
      readonly: h,
      elevation: b,
      mousePressed: p,
      decimals: S,
      indexFromEnd: x
    } = i, k = _(() => d.value ? void 0 : b.value), {
      elevationClasses: A
    } = Dt(k), {
      textColorClasses: I,
      textColorStyles: N
    } = pt(u), {
      pageup: j,
      pagedown: F,
      end: w,
      home: P,
      left: T,
      right: B,
      down: M,
      up: Z
    } = pu, oe = [j, F, w, P, T, B, M, Z], ve = _(() => c.value ? [1, 2, 3] : [1, 5, 10]);
    function V(L, H) {
      if (!oe.includes(L.key)) return;
      L.preventDefault();
      const K = c.value || 0.1, X = (s.value - o.value) / K;
      if ([T, B, M, Z].includes(L.key)) {
        const z = (y.value ? [l.value ? T : B, m.value ? M : Z] : x.value !== l.value ? [T, Z] : [B, Z]).includes(L.key) ? 1 : -1, ue = L.shiftKey ? 2 : L.ctrlKey ? 1 : 0;
        z === -1 && H === s.value && !ue && !Number.isInteger(X) ? H = H - X % 1 * K : H = H + z * K * ve.value[ue];
      } else if (L.key === P)
        H = o.value;
      else if (L.key === w)
        H = s.value;
      else {
        const W = L.key === F ? 1 : -1;
        H = H - W * K * (X > 100 ? X / 10 : 10);
      }
      return Math.max(e.min, Math.min(e.max, H));
    }
    function O(L) {
      const H = V(L, e.modelValue);
      H != null && a("update:modelValue", H);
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
        "aria-orientation": g.value,
        onKeydown: h.value ? void 0 : O
      }, [C("div", {
        class: G(["v-slider-thumb__surface", I.value, A.value]),
        style: {
          ...N.value
        }
      }, null), je(C("div", {
        class: G(["v-slider-thumb__ripple", I.value]),
        style: te(N.value)
      }, null), [[it, e.ripple, null, {
        circle: !0,
        center: !0
      }]]), E(rc, {
        origin: "bottom center"
      }, {
        default: () => {
          var H;
          return [je(C("div", {
            class: "v-slider-thumb__label-container"
          }, [C("div", {
            class: G(["v-slider-thumb__label", I.value])
          }, [C("div", null, [((H = n["thumb-label"]) == null ? void 0 : H.call(n, {
            modelValue: e.modelValue
          })) ?? e.modelValue.toFixed(c.value ? S.value : 1)])])]), [[ln, v.value && e.focused || v.value === "always"]])];
        }
      })]);
    }), {};
  }
}), av = $({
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
    const a = Ve(ml);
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
      max: g,
      indexFromEnd: m
    } = a, {
      roundedClasses: y
    } = st(r), {
      backgroundColorClasses: h,
      backgroundColorStyles: b
    } = tt(c), {
      backgroundColorClasses: p,
      backgroundColorStyles: S
    } = tt(u), x = _(() => `inset-${f.value ? "block" : "inline"}-${m.value ? "end" : "start"}`), k = _(() => f.value ? "height" : "width"), A = _(() => ({
      [x.value]: "0%",
      [k.value]: "100%"
    })), I = _(() => e.stop - e.start), N = _(() => ({
      [x.value]: ne(e.start, "%"),
      [k.value]: ne(I.value, "%")
    })), j = _(() => o.value ? (f.value ? l.value.slice().reverse() : l.value).map((w, P) => {
      var B;
      const T = w.value !== v.value && w.value !== g.value ? ne(w.position, "%") : void 0;
      return C("div", {
        key: w.value,
        class: G(["v-slider-track__tick", {
          "v-slider-track__tick--filled": w.position >= e.start && w.position <= e.stop,
          "v-slider-track__tick--first": w.value === v.value,
          "v-slider-track__tick--last": w.value === g.value
        }]),
        style: {
          [x.value]: T
        }
      }, [(w.label || n["tick-label"]) && C("div", {
        class: "v-slider-track__tick-label"
      }, [((B = n["tick-label"]) == null ? void 0 : B.call(n, {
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
}), lv = $({
  ...sl(),
  ...Qf(),
  ...cl(),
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
    } = rt(), r = Jf(e), o = Pe(e, "modelValue", void 0, (k) => r.roundValue(k ?? r.min.value)), {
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
        const I = d(A);
        o.value = I, a("end", I);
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
    } = ul(e), x = _(() => m(o.value));
    return ae(() => {
      const k = Vn.filterProps(e), A = !!(e.label || n.label || n.prepend);
      return E(Vn, Q({
        class: ["v-slider", {
          "v-slider--has-labels": !!n["tick-label"] || y.value,
          "v-slider--focused": b.value,
          "v-slider--pressed": c.value,
          "v-slider--disabled": e.disabled
        }, l.value, e.class],
        style: e.style
      }, k, {
        focused: b.value
      }), {
        ...n,
        prepend: A ? (I) => {
          var N, j;
          return C(pe, null, [((N = n.label) == null ? void 0 : N.call(n, I)) ?? (e.label ? E(ol, {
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
            ref: g,
            start: 0,
            stop: x.value
          }, {
            "tick-label": n["tick-label"]
          }), E(nv, {
            ref: i,
            "aria-describedby": j.value,
            focused: b.value,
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
}), rv = $({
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
    zi(() => a.abort());
    async function i() {
      if (!bl || e.disabled) return;
      const l = new window.EyeDropper();
      try {
        const r = await l.open({
          signal: a.signal
        }), o = Mn(Vt(r.sRGBHex));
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
          background: oo(e.color ?? vn)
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
}, Iv = $({
  swatches: {
    type: Array,
    default: () => Tv(Av)
  },
  disabled: Boolean,
  color: Object,
  maxHeight: [Number, String],
  ...de()
}, "VColorPickerSwatches");
function Tv(e) {
  return Object.keys(e).map((t) => {
    const n = e[t];
    return n.base ? [n.base, n.darken4, n.darken3, n.darken2, n.darken1, n.lighten1, n.lighten2, n.lighten3, n.lighten4, n.lighten5] : [n.black, n.white, n.transparent];
  });
}
const Vv = Ct({
  name: "VColorPickerSwatches",
  props: Iv(),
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
      const l = Vt(i), r = Mn(l), o = ro(l);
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
        color: Xu(i, "#FFFFFF") > 2 ? "white" : "black"
      }, null) : void 0])]);
    })]))])])), {};
  }
}), Bv = xa("v-picker-title"), hs = $({
  color: String,
  ...zt(),
  ...de(),
  ..._t(),
  ...Rt(),
  ...Pa(),
  ...ll(),
  ...ot(),
  ...$e(),
  ...He()
}, "VSheet"), ki = ee()({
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
      backgroundColorStyles: l
    } = tt(() => e.color), {
      borderClasses: r
    } = Wt(e), {
      dimensionStyles: o
    } = xt(e), {
      elevationClasses: s
    } = Dt(e), {
      locationStyles: u
    } = Aa(e), {
      positionClasses: c
    } = rl(e), {
      roundedClasses: d
    } = st(e);
    return ae(() => E(e.tag, {
      class: G(["v-sheet", a.value, i.value, r.value, s.value, c.value, d.value, e.class]),
      style: te([l.value, o.value, u.value, e.style])
    }, n)), {};
  }
}), ms = $({
  bgColor: String,
  divided: Boolean,
  landscape: Boolean,
  title: String,
  hideHeader: Boolean,
  ...hs()
}, "VPicker"), dr = ee()({
  name: "VPicker",
  props: ms(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    const {
      backgroundColorClasses: a,
      backgroundColorStyles: i
    } = tt(() => e.color);
    return ae(() => {
      const l = ki.filterProps(e), r = !!(e.title || n.title);
      return E(ki, Q(l, {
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
          }, [r && E(Bv, {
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
          }, [(o = n.default) == null ? void 0 : o.call(n)]), n.actions && E(Me, {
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
  const n = en(typeof e.adapter == "function" ? new e.adapter({
    locale: e.locale[t.current.value] ?? t.current.value,
    formats: e.formats
  }) : e.adapter);
  return le(t.current, (a) => {
    n.locale = e.locale[a] ?? a ?? n.locale;
  }), n;
}
function Oa() {
  const e = Ve(Ov);
  if (!e) throw new Error("[Vuetify] Could not find injected date options");
  const t = Fn();
  return Nv(e, t);
}
const Rv = $({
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
  ...ms({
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
    const a = Pe(e, "mode"), i = q(null), l = Pe(e, "modelValue", void 0, (c) => {
      if (c == null || c === "") return null;
      let d;
      try {
        d = Mn(Vt(c));
      } catch (f) {
        return Ut(f), null;
      }
      return d;
    }, (c) => c ? Gf(c, e.modelValue) : null), r = _(() => l.value ? {
      ...l.value,
      h: i.value ?? l.value.h
    } : null), {
      rtlClasses: o
    } = rt();
    let s = !0;
    le(l, (c) => {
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
    return wn(() => {
      e.modes.includes(a.value) || (a.value = e.modes[0]);
    }), rn({
      VSlider: {
        color: void 0,
        trackColor: void 0,
        trackFillColor: void 0
      }
    }), ae(() => {
      const c = dr.filterProps(e);
      return E(dr, Q(c, {
        class: ["v-color-picker", o.value, e.class],
        style: [{
          "--v-color-picker-color-hsv": oo({
            ...r.value ?? vn,
            a: 1
          })
        }, e.style]
      }), {
        ...n,
        default: () => C(pe, null, [!e.hideCanvas && E($f, {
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
        }, null)]), e.showSwatches && E(Vv, {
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
}), Mv = xa("v-spacer", "div", "VSpacer"), Fv = $({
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
function Hv(e) {
  const t = Oa(), n = Pe(e, "modelValue", [], (v) => et(v).map((g) => t.date(g))), a = _(() => e.displayValue ? t.date(e.displayValue) : n.value.length > 0 ? t.date(n.value[0]) : e.min ? t.date(e.min) : Array.isArray(e.allowedDates) ? t.date(e.allowedDates[0]) : t.date()), i = Pe(e, "year", void 0, (v) => {
    const g = v != null ? Number(v) : t.getYear(a.value);
    return t.startOfYear(t.setYear(t.date(), g));
  }, (v) => t.getYear(v)), l = Pe(e, "month", void 0, (v) => {
    const g = v != null ? Number(v) : t.getMonth(a.value), m = t.setYear(t.startOfMonth(t.date()), t.getYear(i.value));
    return t.setMonth(m, g);
  }, (v) => t.getMonth(v)), r = _(() => {
    const v = t.toJsDate(t.startOfWeek(t.date(), e.firstDayOfWeek)).getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((g) => (g + v) % 7);
  }), o = _(() => {
    const v = t.getWeekArray(l.value, e.firstDayOfWeek), g = v.flat(), m = 6 * 7;
    if (e.weeksInMonth === "static" && g.length < m) {
      const y = g[g.length - 1];
      let h = [];
      for (let b = 1; b <= m - g.length; b++)
        h.push(t.addDays(y, b)), b % 7 === 0 && (v.push(h), h = []);
    }
    return v;
  });
  function s(v, g) {
    return v.filter((m) => r.value.includes(t.toJsDate(m).getDay())).map((m, y) => {
      const h = t.toISO(m), b = !t.isSameMonth(m, l.value), p = t.isSameDay(m, t.startOfMonth(l.value)), S = t.isSameDay(m, t.endOfMonth(l.value)), x = t.isSameDay(m, l.value);
      return {
        date: m,
        formatted: t.format(m, "keyboardDate"),
        isAdjacent: b,
        isDisabled: f(m),
        isEnd: S,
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
    weekDays: r,
    weekNumbers: d
  };
}
const $v = $({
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
  ...jt(Fv(), ["displayValue"])
}, "VDatePickerMonth"), Uv = ee()({
  name: "VDatePickerMonth",
  props: $v(),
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
    } = Hv(e), s = Oa(), u = re(), c = re(), d = re(!1), f = R(() => d.value ? e.reverseTransition : e.transition);
    e.multiple === "range" && r.value.length > 0 && (u.value = r.value[0], r.value.length > 1 && (c.value = r.value[r.value.length - 1]));
    const v = _(() => {
      const h = ["number", "string"].includes(typeof e.multiple) ? Number(e.multiple) : 1 / 0;
      return r.value.length >= h;
    });
    le(l, (h, b) => {
      b && (d.value = s.isBefore(h[0].date, b[0].date));
    });
    function g(h) {
      const b = s.startOfDay(h);
      if (r.value.length === 0 ? u.value = void 0 : r.value.length === 1 && (u.value = r.value[0], c.value = void 0), !u.value)
        u.value = b, r.value = [u.value];
      else if (c.value)
        u.value = h, c.value = void 0, r.value = [u.value];
      else {
        if (s.isSameDay(b, u.value)) {
          u.value = void 0, r.value = [];
          return;
        } else s.isBefore(b, u.value) ? (c.value = s.endOfDay(u.value), u.value = b) : c.value = s.endOfDay(b);
        r.value = Lv(s, u.value, c.value);
      }
    }
    function m(h) {
      const b = r.value.findIndex((p) => s.isSameDay(p, h));
      if (b === -1)
        r.value = [...r.value, h];
      else {
        const p = [...r.value];
        p.splice(b, 1), r.value = p;
      }
    }
    function y(h) {
      e.multiple === "range" ? g(h) : e.multiple ? m(h) : r.value = [h];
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
    }, [h]))]), E(Bt, {
      name: f.value
    }, {
      default: () => {
        var h;
        return [C("div", {
          ref: i,
          key: (h = l.value[0].date) == null ? void 0 : h.toString(),
          class: "v-date-picker-month__days"
        }, [!e.hideWeekdays && s.getWeekdays(e.firstDayOfWeek).map((b) => C("div", {
          class: G(["v-date-picker-month__day", "v-date-picker-month__weekday"])
        }, [b])), l.value.map((b, p) => {
          var x;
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
          }, [(e.showAdjacentMonths || !b.isAdjacent) && (((x = a.day) == null ? void 0 : x.call(a, S)) ?? E(mt, S.props, null))]);
        })])];
      }
    })]));
  }
}), Gv = $({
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
    const i = Oa(), l = Pe(e, "modelValue"), r = _(() => {
      let s = i.startOfYear(i.date());
      return e.year && (s = i.setYear(s, e.year)), qi(12).map((u) => {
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
      })) ?? E(mt, Q({
        key: "month"
      }, c), null);
    })])])), {};
  }
}), zv = $({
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
    const i = Oa(), l = Pe(e, "modelValue"), r = _(() => {
      const u = i.getYear(i.date());
      let c = u - 100, d = u + 52;
      e.min && (c = i.getYear(i.date(e.min))), e.max && (d = i.getYear(i.date(e.max)));
      let f = i.startOfYear(i.date());
      return f = i.setYear(f, c), qi(d - c + 1, c).map((v) => {
        const g = i.format(f, "year");
        return f = i.setYear(f, i.getYear(f) + 1), {
          text: g,
          value: v,
          isDisabled: !s(v)
        };
      });
    });
    vt(() => {
      l.value = l.value ?? i.getYear(i.date());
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
      })) ?? E(mt, Q({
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
  }).map(() => La(t));
}
function La(e) {
  let t = [];
  if (!e) return t;
  const n = qv[e];
  if (e !== n) {
    if (e.includes(",")) return vr(e);
    if (e.includes("@")) return fr(e);
    n.includes(",") ? t = vr(n) : n.includes("@") ? t = fr(n) : n && t.push(La(n));
  }
  return [Xv(e, t)];
}
function vr(e) {
  return e.replace(/\s/g, "").split(",").map(La);
}
const Yv = $({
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
    } = tt(() => e.color), {
      dimensionStyles: l
    } = xt(e), {
      elevationClasses: r
    } = Dt(e), {
      themeClasses: o
    } = We(e), {
      t: s
    } = Fn(), u = _(() => La(et(e.type).join(",")));
    return ae(() => {
      var f;
      const c = !n.default || e.loading, d = e.boilerplate || !c ? {} : {
        ariaLive: "polite",
        ariaLabel: s(e.loadingText),
        role: "alert"
      };
      return C("div", Q({
        class: ["v-skeleton-loader", {
          "v-skeleton-loader--boilerplate": e.boilerplate
        }, o.value, a.value, r.value],
        style: [i.value, c ? l.value : {}]
      }, d), [c ? u.value : (f = n.default) == null ? void 0 : f.call(n)]);
    }), {};
  }
}), Zv = $({
  id: String,
  interactive: Boolean,
  text: String,
  ...jt(Ba({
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
    const a = Pe(e, "modelValue"), {
      scopeId: i
    } = Va(), l = Nt(), r = R(() => e.id || `v-tooltip-${l}`), o = q(), s = _(() => e.location.split(" ").length > 1 ? e.location : e.location + " center"), u = _(() => e.origin === "auto" || e.origin === "overlap" || e.origin.split(" ").length > 1 || e.location.split(" ").length > 1 ? e.origin : e.origin + " center"), c = R(() => e.transition != null ? e.transition : a.value ? "scale-transition" : "fade-transition"), d = _(() => Q({
      "aria-describedby": r.value
    }, e.activatorProps));
    return ae(() => {
      const f = gn.filterProps(e);
      return E(gn, Q({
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
          var y;
          for (var v = arguments.length, g = new Array(v), m = 0; m < v; m++)
            g[m] = arguments[m];
          return ((y = n.default) == null ? void 0 : y.call(n, ...g)) ?? e.text;
        }
      });
    }), zn({}, o);
  }
}), Jv = { class: "d-flex" }, eh = { class: "gs-alert-bar__content" }, th = { class: "gs-alert-bar__icon" }, nh = { class: "d-flex flex-column" }, ah = ["innerHTML"], ih = ["innerHTML"], lh = /* @__PURE__ */ Ae({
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
    return (a, i) => (U(), Y("div", {
      class: G(n.value),
      role: "alert"
    }, [
      C("div", Jv, [
        C("div", eh, [
          C("div", th, [
            E(ye(Ce), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          C("div", nh, [
            e.title ? (U(), Y("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, ah)) : we("", !0),
            C("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, ih)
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
}, rh = /* @__PURE__ */ Re(lh, [["__scopeId", "data-v-5fb92636"]]), oh = {
  key: 1,
  class: "text"
}, sh = /* @__PURE__ */ Ae({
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
    return (r, o) => je((U(), Ie(Sn(n.value), {
      class: G(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: te({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: fe(() => [
        t.icon && !t.loading ? (U(), Ie(ye(Ce), {
          key: 0,
          class: "icon"
        }, {
          default: fe(() => [
            Xe(ce(t.icon), 1)
          ]),
          _: 1
        })) : we("", !0),
        r.$slots.default ? (U(), Y("span", oh, [
          xe(r.$slots, "default", {}, void 0, !0)
        ])) : we("", !0),
        t.loading ? (U(), Ie(ye(Po), {
          key: 2,
          size: l.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : we("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [it, a.value]
    ]);
  }
}), uh = /* @__PURE__ */ Re(sh, [["__scopeId", "data-v-c9c252f8"]]);
var ch = Object.defineProperty, dh = Object.defineProperties, fh = Object.getOwnPropertyDescriptors, ya = Object.getOwnPropertySymbols, gs = Object.prototype.hasOwnProperty, ys = Object.prototype.propertyIsEnumerable, hr = (e, t, n) => t in e ? ch(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, cn = (e, t) => {
  for (var n in t || (t = {}))
    gs.call(t, n) && hr(e, n, t[n]);
  if (ya)
    for (var n of ya(t))
      ys.call(t, n) && hr(e, n, t[n]);
  return e;
}, vh = (e, t) => dh(e, fh(t)), bs = (e, t) => {
  var n = {};
  for (var a in e)
    gs.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && ya)
    for (var a of ya(e))
      t.indexOf(a) < 0 && ys.call(e, a) && (n[a] = e[a]);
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
function Na(e) {
  return !!(e && typeof e.then == "function");
}
function aa(e, t) {
  return Na(e) ? Promise.resolve(e).then(t) : t(e);
}
function Za(e, t, n) {
  function a(i) {
    const l = t(i);
    throw e.emit(l), console.error(l), l;
  }
  try {
    const i = n();
    return Na(i) ? i.catch(a) : i;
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
function ps(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ut(e) {
  return ps(e) || [];
}
function gh(e, t) {
  return mh(t) ? ut(t == null ? void 0 : t[e]) : ut(t);
}
function Ci(e) {
  return Array.from(new Set(e));
}
function ws(e) {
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
const Ss = (e = bh) => (t, n) => {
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
const ks = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, a]) => {
    if (a != null) {
      if (typeof a == "object") {
        ks(a).forEach((i, l) => {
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
}, It = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Ch(e, t, n, a, i, l, r) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let u = {}, c = 0;
  function d(m, y, h) {
    const b = It(m);
    s.set(b, {
      data: ks(y),
      version: h
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function y(p) {
      const S = new yr(m, p);
      throw e.onError.emit(S), console.error(S), S;
    }
    const h = t(m);
    if (Na(h)) {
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
        const p = new yr(m, b, !0);
        e.onError.emit(p), console.warn(p);
      }
    return h || (h = await f(m)), h;
  }
  const g = Object.freeze({
    addStaticData(m) {
      m && (u = Object.assign(Object.assign({}, u), m), Object.entries(m).forEach(([y, h]) => {
        if (typeof h != "function") {
          const b = En(y), p = s.get(y);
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
        for (const S of y) {
          const x = (b = s.get(It({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
          if (x != null)
            return [p];
        }
      return Ci(m);
    },
    getTranslationFallback(m, y, h) {
      var b;
      for (const p of m)
        for (const S of y) {
          const x = (b = s.get(It({ language: S, namespace: p }))) === null || b === void 0 ? void 0 : b.data.get(h);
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
      const y = ut(m);
      return !!Array.from(o.keys()).find((h) => y.includes(En(h).namespace));
    },
    isLoading(m, y) {
      const h = ut(y);
      return !!(i() || Array.from(o.keys()).find((b) => {
        const p = En(b);
        return (!h.length || h.includes(p.namespace)) && !g.exists({
          namespace: p.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, y) {
      const h = m.map((p) => {
        const S = a(p), x = It(S), k = o.get(x);
        if (k)
          return {
            new: !1,
            promise: k,
            keyObject: S,
            cacheKey: x
          };
        const A = v(S, y) || Promise.resolve(void 0);
        return o.set(x, A), {
          new: !0,
          promise: A,
          keyObject: S,
          cacheKey: x
        };
      });
      l.notify(), r.notify();
      const b = await Promise.all(h.map((p) => p.promise));
      return h.forEach((p, S) => {
        const x = o.get(p.cacheKey) !== p.promise;
        if (p.new && !x) {
          o.delete(p.cacheKey);
          const k = b[S];
          k ? g.addRecord(p.keyObject, k) : g.getRecord(p.keyObject) || g.addRecord(p.keyObject, {});
        }
      }), l.notify(), r.notify(), h.map((p) => g.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(s.entries()).map(([y, h]) => Object.assign(Object.assign({}, En(y)), { data: h.data }));
    }
  });
  return g;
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
}, _i = "invalid", xh = "https://app.tolgee.io", Eh = ({ key: e }) => e, Ph = {
  defaultNs: "",
  observerOptions: _h,
  observerType: "invisible",
  onFormatError: _i,
  apiUrl: xh,
  fetch: Ss(),
  onTranslationMissing: Eh
}, xi = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function pr(e, t) {
  const n = xi(Ph, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = ws(n.apiUrl), e != null && e.fetch && (n.fetch = Ss(e.fetch)), {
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
    var T;
    const B = w.map(({ key: M, ns: Z, defaultValue: oe }) => ({
      key: M,
      defaultValue: oe,
      fallbackNamespaces: a(Z),
      namespace: i({ key: M, ns: Z })[0],
      translation: l({
        key: M,
        ns: Z
      })
    }));
    (T = u.ui) === null || T === void 0 || T.handleElementClick(B, P);
  }, d = (w, P) => {
    var T;
    return ((T = u.observer) === null || T === void 0 ? void 0 : T.findPositions(w, P)) || [];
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
  function g(w) {
    u.observer = w == null ? void 0 : w();
  }
  function m() {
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
  function x(w) {
    u.languageDetector = w;
  }
  function k() {
    return Za(o.onError, (w) => new br("Tolgee: Failed to load language", w), () => {
      var w;
      return (w = u.languageStorage) === null || w === void 0 ? void 0 : w.getLanguage(v());
    });
  }
  function A() {
    if (!u.languageDetector)
      return;
    const w = n();
    return Za(o.onError, (P) => new kh("Tolgee: Failed to detect language", P), () => {
      var P;
      return (P = u.languageDetector) === null || P === void 0 ? void 0 : P.getLanguage(Object.assign({ availableLanguages: w }, v()));
    });
  }
  function I(w) {
    w && u.backends.push(w);
  }
  function N(w) {
    u.devBackend = w;
  }
  function j(w, P) {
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
      setLanguageStorage: S
    });
    P(w, T);
  }
  const F = Object.freeze({
    addPlugin: j,
    findPositions: d,
    run() {
      var w, P;
      const { apiKey: T, apiUrl: B, projectId: M, observerOptions: Z, tagNewKeys: oe, filterTag: ve } = t();
      u.ui = (w = s.ui) === null || w === void 0 ? void 0 : w.call(s, {
        apiKey: T,
        apiUrl: B,
        projectId: M,
        highlight: F.highlight,
        changeTranslation: r,
        findPositions: d,
        onPermanentChange: (V) => o.onPermanentChange.emit(V),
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
      return aa(P, (T) => (!w || w.includes(T)) && T ? T : A());
    },
    setStoredLanguage(w) {
      return Za(o.onError, (P) => new br("Tolgee: Failed to store language", P), () => {
        var P;
        return (P = u.languageStorage) === null || P === void 0 ? void 0 : P.setLanguage(w, v());
      });
    },
    getDevBackend() {
      return u.devBackend;
    },
    getBackendRecord: async ({ language: w, namespace: P }) => {
      for (const T of u.backends) {
        const B = await T.getRecord(Object.assign({
          language: w,
          namespace: P
        }, v()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: w, namespace: P }) => {
      var T;
      const { apiKey: B, apiUrl: M, projectId: Z, filterTag: oe } = t();
      return (T = u.devBackend) === null || T === void 0 ? void 0 : T.getRecord(Object.assign({
        apiKey: B,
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
      var T, B;
      return ((B = (T = u.observer) === null || T === void 0 ? void 0 : T.highlight) === null || B === void 0 ? void 0 : B.call(T, w, P)) || { unhighlight() {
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
      var P, { formatEnabled: T } = w, B = Cs(w, ["formatEnabled"]);
      const { key: M, translation: Z, defaultValue: oe, noWrap: ve, params: V, ns: O, orEmpty: L } = B, H = Z ?? oe;
      let K = "";
      Z == null && (K = t().onTranslationMissing(B));
      let X = H ?? (L ? "" : K);
      const W = e(), z = T || !(!((P = u.observer) === null || P === void 0) && P.outputNotFormattable), ue = (he) => u.observer && !ve ? u.observer.wrap({
        key: M,
        translation: he,
        defaultValue: oe,
        params: V,
        ns: O
      }) : he;
      X = ue(X);
      try {
        if (H && W && z)
          for (const he of u.formatters)
            X = he.format({
              translation: X,
              language: W,
              params: V
            });
        u.finalFormatter && H && W && z && (X = u.finalFormatter.format({
          translation: X,
          language: W,
          params: V
        }));
      } catch (he) {
        console.error(he);
        const Be = yh(he) || _i, _e = t().onFormatError, me = typeof _e;
        me === "string" ? X = _e : me === "function" ? X = _e(Be, B) : X = _i, X = ue(X);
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
function Ih(e, t, n) {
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
      return Ci([
        ...a.initialOptions.ns || [a.initialOptions.defaultNs],
        ...ut(a.initialOptions.fallbackNs),
        ...a.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(r) {
      const o = r || l.getLanguage();
      return o ? Ci([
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
      r ? i = Object.assign(Object.assign({}, r), { apiUrl: ws(r.apiUrl) }) : i = void 0;
    }
  });
  return l;
}
function Th(e) {
  var { ns: t, noWrap: n, orEmpty: a, params: i, language: l } = e, r = Cs(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: a,
    language: l
  }), { params: Object.assign({}, r) });
}
const ba = (e, ...t) => {
  let n = {}, a;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], a = t[1]) : typeof t[0] == "object" && (a = t[0])), a && (n = Object.assign(Object.assign({}, Th(a)), n)), n;
};
function Vh({ options: e }) {
  const t = Sh(s, u), n = wr(!1, () => r.isFetching(), t.onFetchingChange.emit), a = wr(!1, () => x.isLoading(), t.onLoadingChange.emit), i = Ih(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), l = Ah(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, y, h, f, t), r = Ch(t, l.getBackendRecord, l.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, a);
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
  function f(k, A, I) {
    const N = i.withDefaultNs(k), j = r.getTranslation(N, A);
    return r.changeTranslation(N, A, I), {
      revert() {
        r.changeTranslation(N, A, j);
      }
    };
  }
  function v(k) {
    i.init(k), r.addStaticData(i.getInitialOptions().staticData);
  }
  function g(k, A) {
    const I = i.getFallbackLangs(k), N = d(A), j = [];
    return I.forEach((F) => {
      N.forEach((w) => {
        r.exists({ language: F, namespace: w }, !0) || j.push({ language: F, namespace: w });
      });
    }), j;
  }
  function m(k, A) {
    const I = g(k, A);
    if (I.length)
      return aa(x.loadRecords(I), () => {
      });
  }
  function y({ key: k, ns: A }) {
    const I = i.getFallbackLangs(), N = c(A ?? void 0);
    return r.getTranslationNs(N, I, k);
  }
  function h({ key: k, ns: A, language: I }) {
    const N = c(A ?? void 0), j = i.getFallbackLangs(I);
    return r.getTranslationFallback(N, j, k);
  }
  function b() {
    const k = aa(p(), () => m());
    if (Na(k))
      return i.setInitialLoading(!0), n.notify(), a.notify(), Promise.resolve(k).then(() => {
        i.setInitialLoading(!1), n.notify(), a.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (i.getLanguage())
      return;
    const A = l.getInitialLanguage();
    return aa(A, (I) => {
      const N = I || i.getInitialOptions().defaultLanguage;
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
    getTranslationNs: y,
    getDefaultAndFallbackNs: c,
    findPositions: l.findPositions,
    getRequiredRecords: g,
    async changeLanguage(k) {
      i.getPendingLanguage() === k && i.getLanguage() === k || (i.setPendingLanguage(k), i.isRunning() && await m(k), k === i.getPendingLanguage() && (i.setLanguage(k), await l.setStoredLanguage(k)));
    },
    async addActiveNs(k, A) {
      A || i.addActiveNs(k), i.isRunning() && await m(void 0, k);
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
      const I = i.getFallbackLangs(A), N = d(k), j = [];
      return I.forEach((F) => {
        N.forEach((w) => {
          r.exists({ language: F, namespace: w }) || j.push({ language: F, namespace: w });
        });
      }), j.length === 0;
    },
    t: (...k) => {
      const A = ba(...k), I = h(A);
      return l.formatTranslation(Object.assign(Object.assign({}, A), { translation: I }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return S(), i.isRunning() || (i.setRunning(!0), l.run(), o = b()), Promise.resolve(o);
    },
    stop() {
      i.isRunning() && (l.stop(), i.setRunning(!1));
    }
  }));
  return x;
}
function Bh(e) {
  const t = Vh({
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
      return e.options = xi(e.options, n), t;
    },
    init(n) {
      const a = Bh(xi(e.options, n));
      return e.plugins.forEach(a.addPlugin), a;
    }
  });
  return t;
}, _s = 0, Ei = 1, Lh = 2;
let Nh = class extends Error {
  constructor(t, n, a) {
    let i, l = "";
    t === _s ? i = "Empty parameter" : t === Ei ? (i = "Unexpected character", l = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${a}"` + (l ? `
` + l : "")), this.code = t, this.index = n;
  }
};
function Sr(e) {
  return /\s/.test(e);
}
const Ft = 0, Pi = 1, ia = 2, Qa = 3, Ja = 4, Rh = /* @__PURE__ */ new Set([
  ia,
  Pi,
  Ft
]), Ai = "'", Dh = /* @__PURE__ */ new Set(["{", "}", Ai]), Mh = (e) => /[0-9a-zA-Z_]/.test(e);
function Fh(e) {
  let t = Ft, n = "", a = "", i = "";
  const l = [], r = [];
  let o = 0;
  function s(f) {
    throw new Nh(f, o, e);
  }
  const u = () => {
    l.push(n), n = "";
  }, c = () => {
    Mh(i) || s(Ei), a += i;
  }, d = () => {
    a === "" && s(_s), r.push(a), a = "";
  };
  for (o = 0; o < e.length; o++)
    switch (i = e[o], t) {
      case Ft:
        i === Ai ? (n += i, t = Pi) : i === "{" ? (u(), t = Qa) : (n += i, t = Ft);
        break;
      case Pi:
        Dh.has(i) ? (n = n.slice(0, -1) + i, t = ia) : (n += i, t = Ft);
        break;
      case ia:
        i === Ai ? t = Ft : (n += i, t = ia);
        break;
      case Qa:
        i === "}" ? (d(), t = Ft) : Sr(i) ? a !== "" && (d(), t = Ja) : (c(), t = Qa);
        break;
      case Ja:
        i == "}" ? t = Ft : Sr(i) ? t = Ja : s(Ei);
    }
  return Rh.has(t) || s(Lh), u(), [l, r];
}
function Hh(e, t) {
  const [n, a] = Fh(e), i = [n[0]];
  for (let l = 1; l < n.length; l++) {
    const r = t == null ? void 0 : t[a[l - 1]];
    if (r === void 0)
      throw new Error(`Missing parameter "${a[l - 1]}" in "${e}"`);
    i.push(String(r)), i.push(n[l]);
  }
  return i.join("");
}
function $h() {
  return {
    format: ({ translation: e, params: t }) => Hh(e, t)
  };
}
const Uh = () => (e, t) => (t.setFinalFormatter($h()), e);
var ei = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, kr = {};
(function(e) {
  function t(h, b) {
    var p;
    return h instanceof Buffer ? p = h : p = Buffer.from(h.buffer, h.byteOffset, h.byteLength), p.toString(b);
  }
  var n = function(h) {
    return Buffer.from(h);
  };
  function a(h) {
    for (var b = 0, p = Math.min(256 * 256, h.length + 1), S = new Uint16Array(p), x = [], k = 0; ; ) {
      var A = b < h.length;
      if (!A || k >= p - 1) {
        var I = S.subarray(0, k), N = I;
        if (x.push(String.fromCharCode.apply(null, N)), !A)
          return x.join("");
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
        var F = h[b++] & 63, w = h[b++] & 63, P = h[b++] & 63, T = (j & 7) << 18 | F << 12 | w << 6 | P;
        T > 65535 && (T -= 65536, S[k++] = T >>> 10 & 1023 | 55296, T = 56320 | T & 1023), S[k++] = T;
      }
    }
  }
  function i(h) {
    for (var b = 0, p = h.length, S = 0, x = Math.max(32, p + (p >>> 1) + 7), k = new Uint8Array(x >>> 3 << 3); b < p; ) {
      var A = h.charCodeAt(b++);
      if (A >= 55296 && A <= 56319) {
        if (b < p) {
          var I = h.charCodeAt(b);
          (I & 64512) === 56320 && (++b, A = ((A & 1023) << 10) + (I & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (S + 4 > k.length) {
        x += 8, x *= 1 + b / h.length * 2, x = x >>> 3 << 3;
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
  var l = "Failed to ", r = function(h, b, p) {
    if (h)
      throw new Error("".concat(l).concat(b, ": the '").concat(p, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, s = o ? n : i;
  function u() {
    this.encoding = "utf-8";
  }
  u.prototype.encode = function(h, b) {
    return r(b && b.stream, "encode", "stream"), s(h);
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
  var g = "construct 'TextDecoder'", m = "".concat(l, " ").concat(g, ": the ");
  function y(h, b) {
    r(b && b.fatal, g, "fatal"), h = h || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(h) : p = f.indexOf(h.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(h, "') is invalid."));
    this.encoding = h, this.fatal = !1, this.ignoreBOM = !1;
  }
  y.prototype.decode = function(h, b) {
    r(b && b.stream, "decode", "stream");
    var p;
    return h instanceof Uint8Array ? p = h : h.buffer instanceof ArrayBuffer ? p = new Uint8Array(h.buffer) : p = new Uint8Array(h), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || u, e.TextDecoder = e.TextDecoder || y;
})(typeof window < "u" ? window : ei);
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
let ti = null;
function Qh(e) {
  return ti || (ti = Zh(
    `${Kh}/@tolgee/web@${e}/dist/${qh}`
  ).then(() => window[Xh][Yh])), ti;
}
const xs = "__tolgee_apiKey", Es = "__tolgee_apiUrl";
function Cr() {
  const e = sessionStorage.getItem(xs) || void 0, t = sessionStorage.getItem(Es) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Jh() {
  sessionStorage.removeItem(xs), sessionStorage.removeItem(Es);
}
function em(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Ps = () => (e) => e;
const tm = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
tm() && (Ps = () => (e) => {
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
  var i = a, { signal: l } = i, r = bs(i, ["signal"]);
  const o = new AbortController();
  return new Promise((s, u) => {
    const c = e(t, cn({ signal: o.signal }, r));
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
    if (l && l.addEventListener("abort", g), n !== void 0) {
      const m = setTimeout(g, n);
      c.finally(() => clearTimeout(m));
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
  return Oh().use(Ps());
}
const sm = () => (e) => e;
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
    const t = Ve("tolgeeContext");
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
    return wn(() => {
      n.value.run().finally(() => {
        a.value = !1;
      });
    }), zi(() => {
      n.value.stop();
    }), { isLoading: a };
  },
  render() {
    var e, t, n, a;
    return this.isLoading ? ((a = (n = this.$slots).fallback) === null || a === void 0 ? void 0 : a.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const As = (e) => {
  const t = ps(e), n = Ve("tolgeeContext"), a = _(() => n.value.tolgee);
  if (!a.value)
    throw new Error("Tolgee instance not provided");
  const i = q(s()), l = a.value.onNsUpdate(() => {
    i.value = s(), r.value = !a.value.isLoaded(t);
  });
  l.subscribeNs(t), a.value.addActiveNs(t), zi(() => {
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
const kn = (e) => {
  const { t, isLoading: n } = As(e);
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
      i.value.tolgee = r(), le(() => i.value.isInitialRender, (o) => {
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
}, vm = 2e3, hm = /* @__PURE__ */ Ae({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, a = t, { t: i } = kn(), l = q("idle");
    let r, o = !1;
    const s = _(() => n.disabled || n.text === ""), u = _(() => !n.label), c = _(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = _(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[l.value]
    );
    function f(g) {
      l.value = g, clearTimeout(r), r = setTimeout(() => l.value = "idle", vm);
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
    return Ze(() => {
      o = !0, clearTimeout(r);
    }), (g, m) => (U(), Y("button", {
      type: "button",
      class: G([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${l.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: s.value,
      "aria-label": u.value ? ye(i)("copy") : void 0,
      onClick: v
    }, [
      E(ye(Ce), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: fe(() => [
          Xe(ce(d.value), 1)
        ]),
        _: 1
      }),
      u.value ? we("", !0) : (U(), Y("span", dm, [
        (U(!0), Y(pe, null, ct(c.value, (y, h) => (U(), Y("span", {
          key: h,
          class: G([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": h === l.value }
          ])
        }, ce(y), 3))), 128))
      ])),
      C("span", fm, ce(l.value === "idle" ? "" : c.value[l.value]), 1)
    ], 10, cm));
  }
}), Is = /* @__PURE__ */ Re(hm, [["__scopeId", "data-v-cca9e044"]]), mm = { class: "gs-code-block__header" }, gm = {
  key: 0,
  class: "gs-code-block__title"
}, ym = { class: "gs-code-block__pre" }, bm = /* @__PURE__ */ Ae({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = kn();
    return (a, i) => (U(), Y("div", {
      class: G(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      C("div", mm, [
        t.title ? (U(), Y("span", gm, ce(t.title), 1)) : we("", !0),
        E(Is, {
          class: "gs-code-block__copy",
          text: t.code,
          label: ye(n)("copy"),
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
}), pm = /* @__PURE__ */ Re(bm, [["__scopeId", "data-v-0e5a9a88"]]), wm = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Sm = {
  key: 0,
  class: "gs-color-picker-label"
}, km = /* @__PURE__ */ Ae({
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
    const n = e, a = t, { t: i } = kn(), l = _(() => n.placeholder ?? i.value("select_a_color")), r = _(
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
    return (f, v) => (U(), Ie(ye(Wn), {
      modelValue: u.value,
      "onUpdate:modelValue": v[3] || (v[3] = (g) => u.value = g),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: fe(({ props: g }) => [
        C("div", Q({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, g, {
          onClick: v[1] || (v[1] = on(() => {
          }, ["stop"])),
          onKeydown: [
            dn(on(c, ["prevent"]), ["enter"]),
            dn(on(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (U(), Y("label", Sm, ce(e.label), 1)) : we("", !0),
          E(ye(Nn), {
            "aria-label": e.label || l.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: l.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (m) => a("update:modelValue", m))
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
                E(ye(Ce), {
                  "aria-label": ye(i)("clear_color"),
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
        ], 16, wm)
      ]),
      default: fe(() => [
        E(ye(Ff), null, {
          default: fe(() => [
            E(ye(fs), { class: "pa-0" }, {
              default: fe(() => [
                E(ye(Dv), {
                  "aria-label": s.value,
                  "model-value": e.modelValue,
                  modes: r.value,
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
}), Cm = /* @__PURE__ */ Re(km, [["__scopeId", "data-v-3fb49d05"]]), _m = {
  key: 0,
  class: "gs-amount-picker__header"
}, xm = {
  key: 0,
  class: "gs-amount-picker__label"
}, Em = ["aria-label"], Pm = ["aria-pressed", "disabled", "onClick"], Am = ["aria-pressed", "aria-label", "disabled"], Im = {
  key: 1,
  class: "gs-amount-picker__result"
}, Tm = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Vm = { class: "gs-amount-picker__field" }, Bm = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby"], Om = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Lm = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Nm = /* @__PURE__ */ Ae({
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
    const n = e, a = t, i = Gr(), { t: l } = kn(), r = (w) => n.presets.some((P) => P.value === w), o = q(n.modelValue > 0 && !r(n.modelValue)), s = _(() => n.otherLabel ?? l.value("amount_picker_other")), u = _(() => n.emptyText ?? l.value("amount_picker_empty")), c = _(() => !o.value && n.modelValue > 0 && !!i.result), d = _(() => !o.value && n.modelValue <= 0);
    function f(w) {
      return !o.value && w.value === n.modelValue;
    }
    function v(w) {
      if (n.disabled) return;
      const P = f(w);
      o.value = !1;
      const T = P ? 0 : w.value;
      a("update:model-value", T), T > 0 && a("select", { source: "preset", value: T });
    }
    const g = q(null), m = q(n.modelValue > 0 ? String(n.modelValue) : ""), y = q(null), h = (w) => {
      const P = w === "" ? 0 : Number(w);
      return Number.isNaN(P) ? 0 : P;
    }, b = _(() => n.rules), p = _(() => h(m.value));
    le(
      () => n.modelValue,
      (w) => {
        !o.value && w > 0 && !r(w) && (o.value = !0), h(m.value) !== w && (m.value = w > 0 ? String(w) : "");
      }
    );
    async function S() {
      var w;
      if (!n.disabled) {
        if (o.value) {
          o.value = !1, m.value = "", a("update:model-value", 0);
          return;
        }
        o.value = !0, a("update:model-value", n.modelValue), await Ne(), (w = g.value) == null || w.focus();
      }
    }
    function x(w) {
      if (n.disabled) return;
      const P = w.target.value;
      m.value = P, k = !0;
      const T = h(P);
      T < 0 || a("update:model-value", T);
    }
    let k = !1, A = !1;
    async function I(w) {
      var B;
      if (n.disabled || !k) return;
      const P = h(w.target.value);
      if (P <= 0) return;
      const T = await ((B = y.value) == null ? void 0 : B.validate());
      T != null && T.length || (k = !1, a("select", { source: "custom", value: P }));
    }
    function N() {
      A = document.activeElement === g.value;
    }
    function j(w) {
      if (A) {
        A = !1;
        return;
      }
      I(w);
    }
    function F(w) {
      document.activeElement === g.value && w.preventDefault();
    }
    return (w, P) => (U(), Y("div", {
      class: G(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || w.$slots["label-aside"] ? (U(), Y("div", _m, [
        e.label ? (U(), Y("span", xm, ce(e.label), 1)) : we("", !0),
        xe(w.$slots, "label-aside", {}, void 0, !0)
      ])) : we("", !0),
      C("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: te({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: N
      }, [
        (U(!0), Y(pe, null, ct(e.presets, (T) => (U(), Y("button", {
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
          C("span", null, ce(T.label), 1),
          xe(w.$slots, "option", {
            preset: T,
            selected: f(T)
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
          E(ye(Ce), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          C("span", null, ce(s.value), 1)
        ], 10, Am)
      ], 44, Em),
      c.value ? (U(), Y("div", Im, [
        xe(w.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (U(), Y("div", Tm, [
        xe(w.$slots, "empty", {}, () => [
          Xe(ce(u.value), 1)
        ], !0)
      ])) : o.value ? (U(), Ie(ye(Vn), {
        key: 3,
        ref_key: "field",
        ref: y,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: b.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: fe(({ messagesId: T, isValid: B }) => [
          C("div", Vm, [
            C("input", {
              ref_key: "input",
              ref: g,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: m.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel ?? e.label,
              "aria-invalid": B.value === !1 ? !0 : void 0,
              "aria-describedby": B.value === !1 ? T.value : void 0,
              onInput: x,
              onKeydown: dn(I, ["enter"]),
              onBlur: j,
              onWheel: F
            }, null, 40, Bm),
            e.unitLabel ? (U(), Y("span", Om, ce(e.unitLabel), 1)) : we("", !0),
            w.$slots["field-aside"] ? (U(), Y("div", Lm, [
              xe(w.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : we("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : we("", !0)
    ], 2));
  }
}), Rm = /* @__PURE__ */ Re(Nm, [["__scopeId", "data-v-5a0d6154"]]), Dm = ["src", "alt"], Mm = { class: "gs-media-card__title-row" }, Fm = {
  key: 0,
  class: "gs-media-card__title-action"
}, Hm = {
  key: 1,
  class: "gs-media-card__media-extra"
}, $m = {
  key: 0,
  class: "gs-media-card__body"
}, Um = {
  key: 0,
  class: "gs-media-card__footer"
}, Gm = /* @__PURE__ */ Ae({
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
    return (t, n) => (U(), Y("article", {
      class: G(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      C("div", {
        class: "gs-media-card__band",
        style: te({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (U(), Y("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Dm)) : we("", !0),
        C("div", Mm, [
          (U(), Ie(Sn(e.titleTag), { class: "gs-media-card__title" }, {
            default: fe(() => [
              Xe(ce(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (U(), Y("div", Fm, [
            xe(t.$slots, "title-action", {}, void 0, !0)
          ])) : we("", !0)
        ]),
        t.$slots["media-extra"] ? (U(), Y("div", Hm, [
          xe(t.$slots, "media-extra", {}, void 0, !0)
        ])) : we("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (U(), Y("div", $m, [
        xe(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (U(), Y("div", Um, [
          xe(t.$slots, "footer", {}, void 0, !0)
        ])) : we("", !0)
      ])) : we("", !0)
    ], 2));
  }
}), jm = /* @__PURE__ */ Re(Gm, [["__scopeId", "data-v-a78d424a"]]), zm = { class: "gs-side-sheet__header" }, Wm = { class: "gs-side-sheet__heading" }, qm = ["id"], Xm = ["aria-label"], Ym = { class: "gs-side-sheet__body" }, Km = {
  key: 0,
  class: "gs-side-sheet__footer"
}, Zm = /* @__PURE__ */ Ae({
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
    const n = e, a = t, { t: i } = kn(), l = Nt(), r = jr(), o = q(null), s = () => ["gs-side-sheet", r.class, r.contentClass, r["content-class"]], u = () => {
      const y = ["class", "contentClass", "content-class"], h = Object.fromEntries(Object.entries(r).filter(([b]) => !y.includes(b)));
      return Q(h, { onKeydown: v });
    };
    let c = null;
    function d() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function f(y) {
      y || d();
    }
    function v(y) {
      y.key === "Escape" && (y.isComposing || y.keyCode === 229 || y.defaultPrevented) && y.stopPropagation();
    }
    function g() {
      var p;
      const y = document.activeElement;
      if (!(y instanceof HTMLElement)) return null;
      const h = (p = y.closest(".v-overlay")) == null ? void 0 : p.id;
      return (h ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (S) => S.getAttribute("aria-controls") === h
      ) : void 0) ?? y;
    }
    function m() {
      var p, S;
      const y = document.activeElement, h = !!(y != null && y.closest(".v-overlay")) && !y.closest(".v-overlay--active"), b = !y || y === document.body || !!((S = (p = o.value) == null ? void 0 : p.contentEl) != null && S.contains(y)) || h;
      c != null && c.isConnected && c !== document.body && b && c.focus(), c = null;
    }
    return le(
      () => n.modelValue,
      async (y) => {
        if (y) {
          c = g();
          return;
        }
        await Ne(), m();
      },
      { immediate: !0 }
    ), Ze(() => Ne(m)), (y, h) => (U(), Ie(ye(Tf), {
      ref_key: "dialog",
      ref: o,
      class: "gs-side-sheet-root",
      "content-class": s(),
      "content-props": u(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !y.$slots.header ? ye(l) : void 0,
      "aria-label": e.ariaLabel ?? (y.$slots.header ? e.title : void 0),
      "onUpdate:modelValue": f
    }, {
      default: fe(() => [
        C("div", zm, [
          C("div", Wm, [
            xe(y.$slots, "header", { close: d }, () => [
              e.title ? (U(), Y("h2", {
                key: 0,
                id: ye(l),
                class: "gs-side-sheet__title"
              }, ce(e.title), 9, qm)) : we("", !0)
            ])
          ]),
          C("button", {
            type: "button",
            class: "gs-side-sheet__close",
            "aria-label": e.closeLabel || ye(i)("close"),
            onClick: d
          }, [
            E(ye(Ce), { "aria-hidden": "true" }, {
              default: fe(() => [...h[0] || (h[0] = [
                Xe("mdi-close", -1)
              ])]),
              _: 1
            })
          ], 8, Xm)
        ]),
        C("div", Ym, [
          xe(y.$slots, "default")
        ]),
        y.$slots.footer ? (U(), Y("div", Km, [
          xe(y.$slots, "footer")
        ])) : we("", !0)
      ]),
      _: 3
    }, 8, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
  }
}), Qm = { class: "gs-empty-state" }, Jm = {
  key: 0,
  class: "gs-empty-state__illustration"
}, eg = {
  key: 1,
  class: "gs-empty-state__text"
}, tg = {
  key: 2,
  class: "gs-empty-state__actions"
}, ng = /* @__PURE__ */ Ae({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => (U(), Y("div", Qm, [
      t.$slots.illustration ? (U(), Y("div", Jm, [
        xe(t.$slots, "illustration", {}, void 0, !0)
      ])) : we("", !0),
      (U(), Ie(Sn(e.titleTag), { class: "gs-empty-state__title" }, {
        default: fe(() => [
          Xe(ce(e.title), 1)
        ]),
        _: 1
      })),
      e.text ? (U(), Y("p", eg, ce(e.text), 1)) : we("", !0),
      t.$slots.actions ? (U(), Y("div", tg, [
        xe(t.$slots, "actions", {}, void 0, !0)
      ])) : we("", !0)
    ]));
  }
}), ag = /* @__PURE__ */ Re(ng, [["__scopeId", "data-v-adf945df"]]), ig = { class: "gs-calendar__header" }, lg = { class: "gs-calendar__body" }, rg = 10, og = 5, sg = /* @__PURE__ */ Ae({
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
      const T = typeof w == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(w) : null, B = T ? new Date(+T[1], +T[2] - 1, +T[3]) : new Date(w);
      if (!Number.isNaN(B.getTime()))
        return P === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const l = _(() => i(n.min, "start")), r = _(() => i(n.max, "end")), o = _(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), s = _(() => {
      const [w] = o.value, P = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const T = [];
      for (const B = new Date(w); B <= P; B.setDate(B.getDate() + 1))
        T.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return T;
    });
    function u() {
      const w = o.value[0] ?? /* @__PURE__ */ new Date();
      return l.value && w < l.value ? l.value : r.value && w > r.value ? r.value : w;
    }
    const c = q(u().getMonth()), d = q(u().getFullYear()), f = q("days"), v = _(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), g = (/* @__PURE__ */ new Date()).getFullYear(), m = _(() => l.value ?? new Date(g - rg, 0, 1)), y = _(() => r.value ?? new Date(g + og, 11, 31)), h = _(
      () => !l.value || new Date(d.value, c.value, 1) > l.value
    ), b = _(
      () => !r.value || new Date(d.value, c.value + 1, 1) <= r.value
    );
    function p(w, P) {
      if (!n.allowedDates) return !0;
      for (const T = new Date(w); T <= P; T.setDate(T.getDate() + 1))
        if (n.allowedDates(new Date(T))) return !0;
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
    function I(w) {
      c.value = w, f.value = "days";
    }
    function N(w) {
      d.value = w, f.value = "days";
    }
    function j(w) {
      w.stopPropagation();
    }
    function F(w) {
      const P = [].concat(w).map((B) => new Date(B));
      if (!n.range) {
        P[0] && a("update:modelValue", P[0]);
        return;
      }
      const [T] = o.value;
      if (!P.length && o.value.length === 1 && T) {
        const B = new Date(T.getFullYear(), T.getMonth(), T.getDate(), 23, 59, 59, 999);
        a("update:modelValue", [T, B]);
      } else a("update:modelValue", P);
    }
    return (w, P) => (U(), Ie(ki, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: dn(j, ["enter"])
    }, {
      default: fe(() => [
        C("div", ig, [
          E(mt, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: P[0] || (P[0] = (T) => k("months"))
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
            onClick: P[1] || (P[1] = (T) => k("years"))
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
              onClick: P[2] || (P[2] = (T) => A(-1))
            }, null, 8, ["disabled"]),
            E(mt, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !b.value,
              onClick: P[3] || (P[3] = (T) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        C("div", lg, [
          f.value === "months" ? (U(), Ie(jv, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: l.value,
            max: r.value,
            "allowed-months": S,
            color: "green",
            "onUpdate:modelValue": I
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (U(), Ie(Wv, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: y.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": N
          }, null, 8, ["model-value", "min", "max"])) : (U(), Ie(Uv, {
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
            "onUpdate:month": P[4] || (P[4] = (T) => c.value = T),
            "onUpdate:year": P[5] || (P[5] = (T) => d.value = T)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Ts = /* @__PURE__ */ Re(sg, [["__scopeId", "data-v-8259688d"]]), ug = ["aria-busy"], cg = { class: "gs-filter__title" }, dg = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], fg = { class: "gs-filter__title" }, Er = 48, vg = /* @__PURE__ */ Ae({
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
    le(l, (p, S) => {
      var x, k;
      p || !S || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((k = r.value) == null || k.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const S = l.value;
      !S || !p || (o.value = p, !(S.date === "range" && (!Array.isArray(p) || p.length < 2)) && (a("update:date", p), S.value !== n.modelValue && a("update:modelValue", S.value), l.value = null));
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
      const S = v.value, x = S == null ? void 0 : S.querySelector(".gs-filter__option--active");
      if (!S || !x) return;
      const k = x.offsetLeft, A = k + x.offsetWidth;
      k < S.scrollLeft ? (I = S.scrollTo) == null || I.call(S, { left: k - Er, behavior: p }) : A > S.scrollLeft + S.clientWidth && ((N = S.scrollTo) == null || N.call(S, { left: A + Er - S.clientWidth, behavior: p }));
    }
    let b;
    return St(() => {
      h("auto"), y(), typeof ResizeObserver < "u" && v.value && (b = new ResizeObserver(y), b.observe(v.value));
    }), Ze(() => b == null ? void 0 : b.disconnect()), le(
      () => n.modelValue,
      () => h("smooth"),
      { flush: "post" }
    ), le(() => n.categories, y, { flush: "post" }), le(
      () => n.loading,
      () => {
        h("auto"), y();
      },
      { flush: "post" }
    ), (p, S) => (U(), Y("div", {
      ref_key: "root",
      ref: v,
      class: G([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": g.value,
          "gs-filter--fade-end": m.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: y
    }, [
      e.loading ? (U(!0), Y(pe, { key: 0 }, ct(f.value, (x) => (U(), Y("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        xe(p.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        C("span", cg, ce(x.title), 1)
      ]))), 128)) : (U(!0), Y(pe, { key: 1 }, ct(e.categories, (x) => {
        var k;
        return U(), Y("button", {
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
            x.date ? (U(), Ie(Ce, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : we("", !0)
          ], !0),
          C("span", fg, ce(x.title), 1)
        ], 14, dg);
      }), 128)),
      s.value ? (U(), Ie(Wn, {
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
            E(Ts, {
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
      }, 8, ["modelValue", "target"])) : we("", !0)
    ], 42, ug));
  }
}), hg = /* @__PURE__ */ Re(vg, [["__scopeId", "data-v-44304118"]]), mg = Ae({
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
}), gg = { class: "gs-tabs" }, yg = ["disabled", "onClick"];
function bg(e, t, n, a, i, l) {
  return U(), Y("div", gg, [
    (U(!0), Y(pe, null, ct(e.tabs, (r, o) => (U(), Y("button", {
      key: o,
      class: G(["gs-tab", { active: e.modelValue === r.value }]),
      disabled: r.disabled,
      onClick: (s) => e.selectTab(r)
    }, ce(r.label), 11, yg))), 128))
  ]);
}
const pg = /* @__PURE__ */ Re(mg, [["render", bg], ["__scopeId", "data-v-b020e60d"]]), wg = ["src"], Sg = /* @__PURE__ */ Ae({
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
    return (l, r) => (U(), Y("div", {
      style: te({
        backgroundColor: `${i.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: G(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (U(), Ie(Ce, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: te({ color: a.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (U(), Y("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, wg)) : we("", !0),
      C("span", {
        style: te({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, ce(e.label), 5)
    ], 6));
  }
}), kg = /* @__PURE__ */ Re(Sg, [["__scopeId", "data-v-7c530ce9"]]), Cg = /* @__PURE__ */ Ae({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (U(), Ie(Af, Q({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), Ca({ _: 2 }, [
      ct(t.$slots, (a, i) => ({
        name: i,
        fn: fe((l) => [
          xe(t.$slots, i, $r(Ur(l ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), _g = /* @__PURE__ */ Re(Cg, [["__scopeId", "data-v-8b972813"]]), xg = /* @__PURE__ */ Ae({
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
    return (a, i) => (U(), Y("hr", {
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
}), Eg = /* @__PURE__ */ Re(xg, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var hn = 9e15, Xt = 1e9, Ii = "0123456789abcdef", pa = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", wa = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ti = {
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
}, Vs, Ot, se = !0, Ra = "[DecimalError] ", Gt = Ra + "Invalid argument: ", Bs = Ra + "Precision limit exceeded", Os = Ra + "crypto unavailable", Ls = "[object Decimal]", ze = Math.floor, De = Math.pow, Pg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Ag = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Ig = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Ns = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ft = 1e7, ie = 7, Tg = 9007199254740991, Vg = pa.length - 1, Vi = wa.length - 1, D = { toStringTag: Ls };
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
  return n.d ? n.d[0] ? (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Bg(a, Hs(a, n)), a.precision = e, a.rounding = t, J(Ot == 2 || Ot == 3 ? n.neg() : n, e, t, !0)) : new a(1) : new a(NaN);
};
D.cubeRoot = D.cbrt = function() {
  var e, t, n, a, i, l, r, o, s, u, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (se = !1, l = c.s * De(c.s * c, 1 / 3), !l || Math.abs(l) == 1 / 0 ? (n = Ge(c.d), e = c.e, (l = (e - n.length + 1) % 3) && (n += l == 1 || l == -2 ? "0" : "00"), l = De(n, 1 / 3), e = ze((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), l == 1 / 0 ? n = "5e" + e : (n = l.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), a = new d(n), a.s = c.s) : a = new d(l.toString()), r = (e = d.precision) + 3; ; )
    if (o = a, s = o.times(o).times(o), u = s.plus(c), a = Ee(u.plus(c).times(o), u.plus(s), r + 2, 1), Ge(o.d).slice(0, r) === (n = Ge(a.d)).slice(0, r))
      if (n = n.slice(r - 3, r + 1), n == "9999" || !i && n == "4999") {
        if (!i && (J(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          a = o;
          break;
        }
        r += 4, i = 1;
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
  return Ee(this, new this.constructor(e));
};
D.dividedToIntegerBy = D.divToInt = function(e) {
  var t = this, n = t.constructor;
  return J(Ee(t, new n(e), 0, 1, 1), n.precision, n.rounding);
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
  var e, t, n, a, i, l = this, r = l.constructor, o = new r(1);
  if (!l.isFinite()) return new r(l.s ? 1 / 0 : NaN);
  if (l.isZero()) return o;
  n = r.precision, a = r.rounding, r.precision = n + Math.max(l.e, l.sd()) + 4, r.rounding = 1, i = l.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ma(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), l = yn(r, 1, l.times(t), new r(1), !0);
  for (var s, u = e, c = new r(8); u--; )
    s = l.times(l), l = o.minus(s.times(c.minus(s.times(c))));
  return J(l, r.precision = n, r.rounding = a, !0);
};
D.hyperbolicSine = D.sinh = function() {
  var e, t, n, a, i = this, l = i.constructor;
  if (!i.isFinite() || i.isZero()) return new l(i);
  if (t = l.precision, n = l.rounding, l.precision = t + Math.max(i.e, i.sd()) + 4, l.rounding = 1, a = i.d.length, a < 3)
    i = yn(l, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(a), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ma(5, e)), i = yn(l, 2, i, i, !0);
    for (var r, o = new l(5), s = new l(16), u = new l(20); e--; )
      r = i.times(i), i = i.times(o.plus(r.times(s.times(r).plus(u))));
  }
  return l.precision = t, l.rounding = n, J(i, t, n, !0);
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
  return i.isFinite() ? i.e >= 0 ? new l(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = l.precision, t = l.rounding, a = i.sd(), Math.max(a, e) < 2 * -i.e - 1 ? J(new l(i), e, t, !0) : (l.precision = n = a - i.e, i = Ee(i.plus(1), new l(1).minus(i), n + e, 1), l.precision = e + 4, l.rounding = 1, i = i.ln(), l.precision = e, l.rounding = t, i.times(0.5))) : new l(NaN);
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
    if (u.abs().eq(1) && d + 4 <= Vi)
      return r = gt(c, d + 4, f).times(0.25), r.s = u.s, r;
  } else {
    if (!u.s) return new c(NaN);
    if (d + 4 <= Vi)
      return r = gt(c, d + 4, f).times(0.5), r.s = u.s, r;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / ie + 2 | 0), e = n; e; --e) u = u.div(u.times(u).plus(1).sqrt().plus(1));
  for (se = !1, t = Math.ceil(o / ie), a = 1, s = u.times(u), r = new c(u), i = u; e !== -1; )
    if (i = i.times(s), l = r.minus(i.div(a += 2)), i = i.times(s), r = l.plus(i.div(a += 2)), r.d[t] !== void 0) for (e = t; r.d[e] === l.d[e] && e--; ) ;
  return n && (r = r.times(2 << n - 1)), se = !0, J(r, c.precision = d, c.rounding = f, !0);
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
  if (se = !1, o = d + v, r = $t(u, o), a = t ? Sa(c, o + 10) : $t(e, o), s = Ee(r, a, o, 1), Rn(s.d, i = d, f))
    do
      if (o += 10, r = $t(u, o), a = t ? Sa(c, o + 10) : $t(e, o), s = Ee(r, a, o, 1), !l) {
        +Ge(s.d).slice(i + 1, i + 15) + 1 == 1e14 && (s = J(s, d + 1, 0));
        break;
      }
    while (Rn(s.d, i += 10, f));
  return se = !0, J(s, d, f);
};
D.minus = D.sub = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d, f, v = this, g = v.constructor;
  if (e = new g(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new g(NaN) : v.d ? e.s = -e.s : e = new g(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (u = v.d, f = e.d, o = g.precision, s = g.rounding, !u[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (u[0]) e = new g(v);
    else return new g(s === 3 ? -0 : 0);
    return se ? J(e, o, s) : e;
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
  return u[0] ? (e.d = u, e.e = Da(u, n), se ? J(e, o, s) : e) : new g(s === 3 ? -0 : 0);
};
D.modulo = D.mod = function(e) {
  var t, n = this, a = n.constructor;
  return e = new a(e), !n.d || !e.s || e.d && !e.d[0] ? new a(NaN) : !e.d || n.d && !n.d[0] ? J(new a(n), a.precision, a.rounding) : (se = !1, a.modulo == 9 ? (t = Ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Ee(n, e, 0, a.modulo, 1), t = t.times(e), se = !0, n.minus(t));
};
D.naturalExponential = D.exp = function() {
  return Bi(this);
};
D.naturalLogarithm = D.ln = function() {
  return $t(this);
};
D.negated = D.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, J(e);
};
D.plus = D.add = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (u = d.d, c = e.d, o = f.precision, s = f.rounding, !u[0] || !c[0])
    return c[0] || (e = new f(d)), se ? J(e, o, s) : e;
  if (l = ze(d.e / ie), a = ze(e.e / ie), u = u.slice(), i = l - a, i) {
    for (i < 0 ? (n = u, i = -i, r = c.length) : (n = c, a = l, r = u.length), l = Math.ceil(o / ie), r = l > r ? l + 1 : r + 1, i > r && (i = r, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (r = u.length, i = c.length, r - i < 0 && (i = r, n = c, c = u, u = n), t = 0; i; )
    t = (u[--i] = u[i] + c[i] + t) / ft | 0, u[i] %= ft;
  for (t && (u.unshift(t), ++a), r = u.length; u[--r] == 0; ) u.pop();
  return e.d = u, e.e = Da(u, a), se ? J(e, o, s) : e;
};
D.precision = D.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Gt + e);
  return n.d ? (t = Rs(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
D.round = function() {
  var e = this, t = e.constructor;
  return J(new t(e), e.e + 1, t.rounding);
};
D.sine = D.sin = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + Math.max(n.e, n.sd()) + ie, a.rounding = 1, n = Lg(a, Hs(a, n)), a.precision = e, a.rounding = t, J(Ot > 2 ? n.neg() : n, e, t, !0)) : new a(NaN);
};
D.squareRoot = D.sqrt = function() {
  var e, t, n, a, i, l, r = this, o = r.d, s = r.e, u = r.s, c = r.constructor;
  if (u !== 1 || !o || !o[0])
    return new c(!u || u < 0 && (!o || o[0]) ? NaN : o ? r : 1 / 0);
  for (se = !1, u = Math.sqrt(+r), u == 0 || u == 1 / 0 ? (t = Ge(o), (t.length + s) % 2 == 0 && (t += "0"), u = Math.sqrt(t), s = ze((s + 1) / 2) - (s < 0 || s % 2), u == 1 / 0 ? t = "5e" + s : (t = u.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + s), a = new c(t)) : a = new c(u.toString()), n = (s = c.precision) + 3; ; )
    if (l = a, a = l.plus(Ee(r, l, n + 2, 1)).times(0.5), Ge(l.d).slice(0, n) === (t = Ge(a.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (J(l, s + 1, 0), l.times(l).eq(r))) {
          a = l;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (J(a, s + 1, 1), e = !a.times(a).eq(r));
        break;
      }
  return se = !0, J(a, s, c.rounding, e);
};
D.tangent = D.tan = function() {
  var e, t, n = this, a = n.constructor;
  return n.isFinite() ? n.isZero() ? new a(n) : (e = a.precision, t = a.rounding, a.precision = e + 10, a.rounding = 1, n = n.sin(), n.s = 1, n = Ee(n, new a(1).minus(n.times(n)).sqrt(), e + 10, 0), a.precision = e, a.rounding = t, J(Ot == 2 || Ot == 4 ? n.neg() : n, e, t, !0)) : new a(NaN);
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
  return t ? ++n : l.shift(), e.d = l, e.e = Da(l, n), se ? J(e, d.precision, d.rounding) : e;
};
D.toBinary = function(e, t) {
  return gl(this, 2, e, t);
};
D.toDecimalPlaces = D.toDP = function(e, t) {
  var n = this, a = n.constructor;
  return n = new a(n), e === void 0 ? n : (Ke(e, 0, Xt), t === void 0 ? t = a.rounding : Ke(t, 0, 8), J(n, e + n.e + 1, t));
};
D.toExponential = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, !0) : (Ke(e, 0, Xt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = J(new i(a), e + 1, t), n = wt(a, !0, e + 1)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toFixed = function(e, t) {
  var n, a, i = this, l = i.constructor;
  return e === void 0 ? n = wt(i) : (Ke(e, 0, Xt), t === void 0 ? t = l.rounding : Ke(t, 0, 8), a = J(new l(i), e + i.e + 1, t), n = wt(a, !1, e + a.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
D.toFraction = function(e) {
  var t, n, a, i, l, r, o, s, u, c, d, f, v = this, g = v.d, m = v.constructor;
  if (!g) return new m(v);
  if (u = n = new m(1), a = s = new m(0), t = new m(a), l = t.e = Rs(g) - v.e - 1, r = l % ie, t.d[0] = De(10, r < 0 ? ie + r : r), e == null)
    e = l > 0 ? t : u;
  else {
    if (o = new m(e), !o.isInt() || o.lt(u)) throw Error(Gt + o);
    e = o.gt(t) ? l > 0 ? t : u : o;
  }
  for (se = !1, o = new m(Ge(g)), c = m.precision, m.precision = l = g.length * ie * 2; d = Ee(o, t, 0, 1, 1), i = n.plus(d.times(a)), i.cmp(e) != 1; )
    n = a, a = i, i = u, u = s.plus(d.times(i)), s = i, i = t, t = o.minus(d.times(i)), o = i;
  return i = Ee(e.minus(n), a, 0, 1, 1), s = s.plus(i.times(u)), n = n.plus(i.times(a)), s.s = u.s = v.s, f = Ee(u, a, l, 1).minus(v).abs().cmp(Ee(s, n, l, 1).minus(v).abs()) < 1 ? [u, a] : [s, n], m.precision = c, se = !0, f;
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
  return e.d[0] ? (se = !1, n = Ee(n, e, 0, t, 1).times(e), se = !0, J(n)) : (e.s = n.s, n = e), n;
};
D.toNumber = function() {
  return +this;
};
D.toOctal = function(e, t) {
  return gl(this, 8, e, t);
};
D.toPower = D.pow = function(e) {
  var t, n, a, i, l, r, o = this, s = o.constructor, u = +(e = new s(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new s(De(+o, u));
  if (o = new s(o), o.eq(1)) return o;
  if (a = s.precision, l = s.rounding, e.eq(1)) return J(o, a, l);
  if (t = ze(e.e / ie), t >= e.d.length - 1 && (n = u < 0 ? -u : u) <= Tg)
    return i = Ds(s, o, n, a), e.s < 0 ? new s(1).div(i) : J(i, a, l);
  if (r = o.s, r < 0) {
    if (t < e.d.length - 1) return new s(NaN);
    if ((e.d[t] & 1) == 0 && (r = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = r, o;
  }
  return n = De(+o, u), t = n == 0 || !isFinite(n) ? ze(u * (Math.log("0." + Ge(o.d)) / Math.LN10 + o.e + 1)) : new s(n + "").e, t > s.maxE + 1 || t < s.minE - 1 ? new s(t > 0 ? r / 0 : 0) : (se = !1, s.rounding = o.s = 1, n = Math.min(12, (t + "").length), i = Bi(e.times($t(o, a + n)), a), i.d && (i = J(i, a + 5, 1), Rn(i.d, a, l) && (t = a + 10, i = J(Bi(e.times($t(o, t + n)), t), t + 5, 1), +Ge(i.d).slice(a + 1, a + 15) + 1 == 1e14 && (i = J(i, a + 1, 0)))), i.s = r, se = !0, s.rounding = l, J(i, a, l));
};
D.toPrecision = function(e, t) {
  var n, a = this, i = a.constructor;
  return e === void 0 ? n = wt(a, a.e <= i.toExpNeg || a.e >= i.toExpPos) : (Ke(e, 1, Xt), t === void 0 ? t = i.rounding : Ke(t, 0, 8), a = J(new i(a), e, t), n = wt(a, e <= a.e || a.e <= i.toExpNeg, e)), a.isNeg() && !a.isZero() ? "-" + n : n;
};
D.toSignificantDigits = D.toSD = function(e, t) {
  var n = this, a = n.constructor;
  return e === void 0 ? (e = a.precision, t = a.rounding) : (Ke(e, 1, Xt), t === void 0 ? t = a.rounding : Ke(t, 0, 8)), J(new a(n), e, t);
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
    throw Error(Gt + e);
}
function Rn(e, t, n, a) {
  var i, l, r, o;
  for (l = e[0]; l >= 10; l /= 10) --t;
  return --t < 0 ? (t += ie, i = 0) : (i = Math.ceil((t + 1) / ie), t %= ie), l = De(10, ie - t), o = e[i] % l | 0, a == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), r = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : r = (n < 4 && o + 1 == l || n > 3 && o + 1 == l / 2) && (e[i + 1] / l / 100 | 0) == De(10, t - 2) - 1 || (o == l / 2 || o == 0) && (e[i + 1] / l / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), r = (a || n < 4) && o == 9999 || !a && n > 3 && o == 4999) : r = ((a || n < 4) && o + 1 == l || !a && n > 3 && o + 1 == l / 2) && (e[i + 1] / l / 1e3 | 0) == De(10, t - 3) - 1, r;
}
function la(e, t, n) {
  for (var a, i = [0], l, r = 0, o = e.length; r < o; ) {
    for (l = i.length; l--; ) i[l] *= t;
    for (i[0] += Ii.indexOf(e.charAt(r++)), a = 0; a < i.length; a++)
      i[a] > n - 1 && (i[a + 1] === void 0 && (i[a + 1] = 0), i[a + 1] += i[a] / n | 0, i[a] %= n);
  }
  return i.reverse();
}
function Bg(e, t) {
  var n, a, i;
  if (t.isZero()) return t;
  a = t.d.length, a < 32 ? (n = Math.ceil(a / 3), i = (1 / Ma(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = yn(e, 1, t.times(i), new e(1));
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
    var u, c, d, f, v, g, m, y, h, b, p, S, x, k, A, I, N, j, F, w, P = a.constructor, T = a.s == i.s ? 1 : -1, B = a.d, M = i.d;
    if (!B || !B[0] || !M || !M[0])
      return new P(
        // Return NaN if either NaN, or both Infinity or 0.
        !a.s || !i.s || (B ? M && B[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !M ? T * 0 : T / 0
        )
      );
    for (s ? (v = 1, c = a.e - i.e) : (s = ft, v = ie, c = ze(a.e / v) - ze(i.e / v)), F = M.length, N = B.length, h = new P(T), b = h.d = [], d = 0; M[d] == (B[d] || 0); d++) ;
    if (M[d] > (B[d] || 0) && c--, l == null ? (k = l = P.precision, r = P.rounding) : o ? k = l + (a.e - i.e) + 1 : k = l, k < 0)
      b.push(1), g = !0;
    else {
      if (k = k / v + 2 | 0, d = 0, F == 1) {
        for (f = 0, M = M[0], k++; (d < N || f) && k--; d++)
          A = f * s + (B[d] || 0), b[d] = A / M | 0, f = A % M | 0;
        g = f || d < N;
      } else {
        for (f = s / (M[0] + 1) | 0, f > 1 && (M = e(M, f, s), B = e(B, f, s), F = M.length, N = B.length), I = F, p = B.slice(0, F), S = p.length; S < F; ) p[S++] = 0;
        w = M.slice(), w.unshift(0), j = M[0], M[1] >= s / 2 && ++j;
        do
          f = 0, u = t(M, p, F, S), u < 0 ? (x = p[0], F != S && (x = x * s + (p[1] || 0)), f = x / j | 0, f > 1 ? (f >= s && (f = s - 1), m = e(M, f, s), y = m.length, S = p.length, u = t(m, p, y, S), u == 1 && (f--, n(m, F < y ? w : M, y, s))) : (f == 0 && (u = f = 1), m = M.slice()), y = m.length, y < S && m.unshift(0), n(p, m, S, s), u == -1 && (S = p.length, u = t(M, p, F, S), u < 1 && (f++, n(p, F < S ? w : M, S, s))), S = p.length) : u === 0 && (f++, p = [0]), b[d++] = f, u && p[0] ? p[S++] = B[I] || 0 : (p = [B[I]], S = 1);
        while ((I++ < N || p[0] !== void 0) && k--);
        g = p[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (v == 1)
      h.e = c, Vs = g;
    else {
      for (d = 1, f = b[0]; f >= 10; f /= 10) d++;
      h.e = d + c * v - 1, J(h, o ? l + h.e + 1 : l, r, g);
    }
    return h;
  };
}();
function J(e, t, n, a) {
  var i, l, r, o, s, u, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, o = d[0]; o >= 10; o /= 10) i++;
    if (l = t - i, l < 0)
      l += ie, r = t, c = d[f = 0], s = c / De(10, i - r - 1) % 10 | 0;
    else if (f = Math.ceil((l + 1) / ie), o = d.length, f >= o)
      if (a) {
        for (; o++ <= f; ) d.push(0);
        c = s = 0, i = 1, l %= ie, r = l - ie + 1;
      } else
        break e;
    else {
      for (c = o = d[f], i = 1; o >= 10; o /= 10) i++;
      l %= ie, r = l - ie + i, s = r < 0 ? 0 : c / De(10, i - r - 1) % 10 | 0;
    }
    if (a = a || t < 0 || d[f + 1] !== void 0 || (r < 0 ? c : c % De(10, i - r - 1)), u = n < 4 ? (s || a) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (n == 4 || a || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (l > 0 ? r > 0 ? c / De(10, i - r) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, u ? (t -= e.e + 1, d[0] = De(10, (ie - t % ie) % ie), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (l == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = De(10, ie - l), d[f] = r > 0 ? (c / De(10, i - r) % De(10, r) | 0) * o : 0), u)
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
  if (!e.isFinite()) return Fs(e);
  var a, i = e.e, l = Ge(e.d), r = l.length;
  return t ? (n && (a = n - r) > 0 ? l = l.charAt(0) + "." + l.slice(1) + Ht(a) : r > 1 && (l = l.charAt(0) + "." + l.slice(1)), l = l + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (l = "0." + Ht(-i - 1) + l, n && (a = n - r) > 0 && (l += Ht(a))) : i >= r ? (l += Ht(i + 1 - r), n && (a = n - i - 1) > 0 && (l = l + "." + Ht(a))) : ((a = i + 1) < r && (l = l.slice(0, a) + "." + l.slice(a)), n && (a = n - r) > 0 && (i + 1 === r && (l += "."), l += Ht(a))), l;
}
function Da(e, t) {
  var n = e[0];
  for (t *= ie; n >= 10; n /= 10) t++;
  return t;
}
function Sa(e, t, n) {
  if (t > Vg)
    throw se = !0, n && (e.precision = n), Error(Bs);
  return J(new e(pa), t, 1, !0);
}
function gt(e, t, n) {
  if (t > Vi) throw Error(Bs);
  return J(new e(wa), t, n, !0);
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
  var i, l = new e(1), r = Math.ceil(a / ie + 4);
  for (se = !1; ; ) {
    if (n % 2 && (l = l.times(t), Ar(l.d, r) && (i = !0)), n = ze(n / 2), n === 0) {
      n = l.d.length - 1, i && l.d[n] === 0 && ++l.d[n];
      break;
    }
    t = t.times(t), Ar(t.d, r);
  }
  return se = !0, l;
}
function Pr(e) {
  return e.d[e.d.length - 1] & 1;
}
function Ms(e, t, n) {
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
  var n, a, i, l, r, o, s, u = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, g = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (se = !1, s = g) : s = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (a = Math.log(De(2, d)) / Math.LN10 * 2 + 5 | 0, s += a, n = l = r = new f(1), f.precision = s; ; ) {
    if (l = J(l.times(e), s, 1), n = n.times(++c), o = r.plus(Ee(l, n, s, 1)), Ge(o.d).slice(0, s) === Ge(r.d).slice(0, s)) {
      for (i = d; i--; ) r = J(r.times(r), s, 1);
      if (t == null)
        if (u < 3 && Rn(r.d, s - a, v, u))
          f.precision = s += 10, n = l = o = new f(1), c = 0, u++;
        else
          return J(r, f.precision = g, v, se = !0);
      else
        return f.precision = g, r;
    }
    r = o;
  }
}
function $t(e, t) {
  var n, a, i, l, r, o, s, u, c, d, f, v = 1, g = 10, m = e, y = m.d, h = m.constructor, b = h.rounding, p = h.precision;
  if (m.s < 0 || !y || !y[0] || !m.e && y[0] == 1 && y.length == 1)
    return new h(y && !y[0] ? -1 / 0 : m.s != 1 ? NaN : y ? 0 : m);
  if (t == null ? (se = !1, c = p) : c = t, h.precision = c += g, n = Ge(y), a = n.charAt(0), Math.abs(l = m.e) < 15e14) {
    for (; a < 7 && a != 1 || a == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = Ge(m.d), a = n.charAt(0), v++;
    l = m.e, a > 1 ? (m = new h("0." + n), l++) : m = new h(a + "." + n.slice(1));
  } else
    return u = Sa(h, c + 2, p).times(l + ""), m = $t(new h(a + "." + n.slice(1)), c - g).plus(u), h.precision = p, t == null ? J(m, p, b, se = !0) : m;
  for (d = m, s = r = m = Ee(m.minus(1), m.plus(1), c, 1), f = J(m.times(m), c, 1), i = 3; ; ) {
    if (r = J(r.times(f), c, 1), u = s.plus(Ee(r, new h(i), c, 1)), Ge(u.d).slice(0, c) === Ge(s.d).slice(0, c))
      if (s = s.times(2), l !== 0 && (s = s.plus(Sa(h, c + 2, p).times(l + ""))), s = Ee(s, new h(v), c, 1), t == null)
        if (Rn(s.d, c - g, b, o))
          h.precision = c += g, u = r = m = Ee(d.minus(1), d.plus(1), c, 1), f = J(m.times(m), c, 1), i = o = 1;
        else
          return J(s, h.precision = p, b, se = !0);
      else
        return h.precision = p, s;
    s = u, i += 2;
  }
}
function Fs(e) {
  return String(e.s * e.s / 0);
}
function ra(e, t) {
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
function Og(e, t) {
  var n, a, i, l, r, o, s, u, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Ns.test(t)) return ra(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Ag.test(t))
    n = 16, t = t.toLowerCase();
  else if (Pg.test(t))
    n = 2;
  else if (Ig.test(t))
    n = 8;
  else
    throw Error(Gt + t);
  for (l = t.search(/p/i), l > 0 ? (s = +t.slice(l + 1), t = t.substring(2, l)) : t = t.slice(2), l = t.indexOf("."), r = l >= 0, a = e.constructor, r && (t = t.replace(".", ""), o = t.length, l = o - l, i = Ds(a, new a(n), l, l * 2)), u = la(t, n, ft), c = u.length - 1, l = c; u[l] === 0; --l) u.pop();
  return l < 0 ? new a(e.s * 0) : (e.e = Da(u, c), e.d = u, se = !1, r && (e = Ee(e, i, o * 4)), s && (e = e.times(Math.abs(s) < 54 ? De(2, s) : qn.pow(2, s))), se = !0, e);
}
function Lg(e, t) {
  var n, a = t.d.length;
  if (a < 3)
    return t.isZero() ? t : yn(e, 2, t, t);
  n = 1.4 * Math.sqrt(a), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ma(5, n)), t = yn(e, 2, t, t);
  for (var i, l = new e(5), r = new e(16), o = new e(20); n--; )
    i = t.times(t), t = t.times(l.plus(i.times(r.times(i).minus(o))));
  return t;
}
function yn(e, t, n, a, i) {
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
function Ma(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Hs(e, t) {
  var n, a = t.s < 0, i = gt(e, e.precision, 1), l = i.times(0.5);
  if (t = t.abs(), t.lte(l))
    return Ot = a ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ot = a ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(l))
      return Ot = Pr(n) ? a ? 2 : 3 : a ? 4 : 1, t;
    Ot = Pr(n) ? a ? 1 : 4 : a ? 3 : 2;
  }
  return t.minus(i).abs();
}
function gl(e, t, n, a) {
  var i, l, r, o, s, u, c, d, f, v = e.constructor, g = n !== void 0;
  if (g ? (Ke(n, 1, Xt), a === void 0 ? a = v.rounding : Ke(a, 0, 8)) : (n = v.precision, a = v.rounding), !e.isFinite())
    c = Fs(e);
  else {
    for (c = wt(e), r = c.indexOf("."), g ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, r >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - r, f.d = la(wt(f), 10, i), f.e = f.d.length), d = la(c, 10, i), l = s = d.length; d[--s] == 0; ) d.pop();
    if (!d[0])
      c = g ? "0p+0" : "0";
    else {
      if (r < 0 ? l-- : (e = new v(e), e.d = d, e.e = l, e = Ee(e, f, n, a, 0, i), d = e.d, l = e.e, u = Vs), r = d[n], o = i / 2, u = u || d[n + 1] !== void 0, u = a < 4 ? (r !== void 0 || u) && (a === 0 || a === (e.s < 0 ? 3 : 2)) : r > o || r === o && (a === 4 || u || a === 6 && d[n - 1] & 1 || a === (e.s < 0 ? 8 : 7)), d.length = n, u)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++l, d.unshift(1));
      for (s = d.length; !d[s - 1]; --s) ;
      for (r = 0, c = ""; r < s; r++) c += Ii.charAt(d[r]);
      if (g) {
        if (s > 1)
          if (t == 16 || t == 8) {
            for (r = t == 16 ? 4 : 3, --s; s % r; s++) c += "0";
            for (d = la(c, i, t), s = d.length; !d[s - 1]; --s) ;
            for (r = 1, c = "1."; r < s; r++) c += Ii.charAt(d[r]);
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
function Ar(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Ng(e) {
  return new this(e).abs();
}
function Rg(e) {
  return new this(e).acos();
}
function Dg(e) {
  return new this(e).acosh();
}
function Mg(e, t) {
  return new this(e).plus(t);
}
function Fg(e) {
  return new this(e).asin();
}
function Hg(e) {
  return new this(e).asinh();
}
function $g(e) {
  return new this(e).atan();
}
function Ug(e) {
  return new this(e).atanh();
}
function Gg(e, t) {
  e = new this(e), t = new this(t);
  var n, a = this.precision, i = this.rounding, l = a + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = gt(this, l, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? gt(this, a, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = gt(this, l, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = l, this.rounding = 1, n = this.atan(Ee(e, t, l, 1)), t = gt(this, l, 1), this.precision = a, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Ee(e, t, l, 1)), n;
}
function jg(e) {
  return new this(e).cbrt();
}
function zg(e) {
  return J(e = new this(e), e.e + 1, 2);
}
function Wg(e, t, n) {
  return new this(e).clamp(t, n);
}
function qg(e) {
  if (!e || typeof e != "object") throw Error(Ra + "Object expected");
  var t, n, a, i = e.defaults === !0, l = [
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
  for (t = 0; t < l.length; t += 3)
    if (n = l[t], i && (this[n] = Ti[n]), (a = e[n]) !== void 0)
      if (ze(a) === a && a >= l[t + 1] && a <= l[t + 2]) this[n] = a;
      else throw Error(Gt + n + ": " + a);
  if (n = "crypto", i && (this[n] = Ti[n]), (a = e[n]) !== void 0)
    if (a === !0 || a === !1 || a === 0 || a === 1)
      if (a)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Os);
      else
        this[n] = !1;
    else
      throw Error(Gt + n + ": " + a);
  return this;
}
function Xg(e) {
  return new this(e).cos();
}
function Yg(e) {
  return new this(e).cosh();
}
function $s(e) {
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
      return ra(u, l.toString());
    }
    if (s === "string")
      return (o = l.charCodeAt(0)) === 45 ? (l = l.slice(1), u.s = -1) : (o === 43 && (l = l.slice(1)), u.s = 1), Ns.test(l) ? ra(u, l) : Og(u, l);
    if (s === "bigint")
      return l < 0 ? (l = -l, u.s = -1) : u.s = 1, ra(u, l.toString());
    throw Error(Gt + l);
  }
  if (i.prototype = D, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = qg, i.clone = $s, i.isDecimal = Ir, i.abs = Ng, i.acos = Rg, i.acosh = Dg, i.add = Mg, i.asin = Fg, i.asinh = Hg, i.atan = $g, i.atanh = Ug, i.atan2 = Gg, i.cbrt = jg, i.ceil = zg, i.clamp = Wg, i.cos = Xg, i.cosh = Yg, i.div = Kg, i.exp = Zg, i.floor = Qg, i.hypot = Jg, i.ln = e0, i.log = t0, i.log10 = a0, i.log2 = n0, i.max = i0, i.min = l0, i.mod = r0, i.mul = o0, i.pow = s0, i.random = u0, i.round = c0, i.sign = d0, i.sin = f0, i.sinh = v0, i.sqrt = h0, i.sub = m0, i.sum = g0, i.tan = y0, i.tanh = b0, i.trunc = p0, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (a = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < a.length; ) e.hasOwnProperty(n = a[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function Kg(e, t) {
  return new this(e).div(t);
}
function Zg(e) {
  return new this(e).exp();
}
function Qg(e) {
  return J(e = new this(e), e.e + 1, 3);
}
function Jg() {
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
  return e instanceof qn || e && e.toStringTag === Ls || !1;
}
function e0(e) {
  return new this(e).ln();
}
function t0(e, t) {
  return new this(e).log(t);
}
function n0(e) {
  return new this(e).log(2);
}
function a0(e) {
  return new this(e).log(10);
}
function i0() {
  return Ms(this, arguments, -1);
}
function l0() {
  return Ms(this, arguments, 1);
}
function r0(e, t) {
  return new this(e).mod(t);
}
function o0(e, t) {
  return new this(e).mul(t);
}
function s0(e, t) {
  return new this(e).pow(t);
}
function u0(e) {
  var t, n, a, i, l = 0, r = new this(1), o = [];
  if (e === void 0 ? e = this.precision : Ke(e, 1, Xt), a = Math.ceil(e / ie), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(a)); l < a; )
        i = t[l], i >= 429e7 ? t[l] = crypto.getRandomValues(new Uint32Array(1))[0] : o[l++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(a *= 4); l < a; )
        i = t[l] + (t[l + 1] << 8) + (t[l + 2] << 16) + ((t[l + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, l) : (o.push(i % 1e7), l += 4);
      l = a / 4;
    } else
      throw Error(Os);
  else for (; l < a; ) o[l++] = Math.random() * 1e7 | 0;
  for (a = o[--l], e %= ie, a && e && (i = De(10, ie - e), o[l] = (a / i | 0) * i); o[l] === 0; l--) o.pop();
  if (l < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= ie) o.shift();
    for (a = 1, i = o[0]; i >= 10; i /= 10) a++;
    a < ie && (n -= ie - a);
  }
  return r.e = n, r.d = o, r;
}
function c0(e) {
  return J(e = new this(e), e.e + 1, this.rounding);
}
function d0(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function f0(e) {
  return new this(e).sin();
}
function v0(e) {
  return new this(e).sinh();
}
function h0(e) {
  return new this(e).sqrt();
}
function m0(e, t) {
  return new this(e).sub(t);
}
function g0() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (se = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return se = !0, J(n, this.precision, this.rounding);
}
function y0(e) {
  return new this(e).tan();
}
function b0(e) {
  return new this(e).tanh();
}
function p0(e) {
  return J(e = new this(e), e.e + 1, 1);
}
D[Symbol.for("nodejs.util.inspect.custom")] = D.toString;
D[Symbol.toStringTag] = "Decimal";
var qn = D.constructor = $s(Ti);
pa = new qn(pa);
wa = new qn(wa);
var Oi = function(e, t) {
  return Oi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, a) {
    n.__proto__ = a;
  } || function(n, a) {
    for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (n[i] = a[i]);
  }, Oi(e, t);
};
function Fa(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Oi(e, t);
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
function w0(e, t) {
  var n = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (n[a[i]] = e[a[i]]);
  return n;
}
function ni(e, t, n) {
  if (arguments.length === 2) for (var a = 0, i = t.length, l; a < i; a++)
    (l || !(a in t)) && (l || (l = Array.prototype.slice.call(t, 0, a)), l[a] = t[a]);
  return e.concat(l || Array.prototype.slice.call(t));
}
function ai(e, t) {
  var n = t && t.cache ? t.cache : E0, a = t && t.serializer ? t.serializer : x0, i = t && t.strategy ? t.strategy : C0;
  return i(e, {
    cache: n,
    serializer: a
  });
}
function S0(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function k0(e, t, n, a) {
  var i = S0(a) ? a : n(a), l = t.get(i);
  return typeof l > "u" && (l = e.call(this, a), t.set(i, l)), l;
}
function Us(e, t, n) {
  var a = Array.prototype.slice.call(arguments, 3), i = n(a), l = t.get(i);
  return typeof l > "u" && (l = e.apply(this, a), t.set(i, l)), l;
}
function Gs(e, t, n, a, i) {
  return n.bind(t, e, a, i);
}
function C0(e, t) {
  var n = e.length === 1 ? k0 : Us;
  return Gs(e, this, n, t.cache.create(), t.serializer);
}
function _0(e, t) {
  return Gs(e, this, Us, t.cache.create(), t.serializer);
}
var x0 = function() {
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
var E0 = {
  create: function() {
    return new yl();
  }
}, ii = {
  variadic: _0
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
function Tr(e) {
  return e.type === Te.literal;
}
function P0(e) {
  return e.type === Te.argument;
}
function js(e) {
  return e.type === Te.number;
}
function zs(e) {
  return e.type === Te.date;
}
function Ws(e) {
  return e.type === Te.time;
}
function qs(e) {
  return e.type === Te.select;
}
function Xs(e) {
  return e.type === Te.plural;
}
function A0(e) {
  return e.type === Te.pound;
}
function Ys(e) {
  return e.type === Te.tag;
}
function Ks(e) {
  return !!(e && typeof e == "object" && e.type === bn.number);
}
function Li(e) {
  return !!(e && typeof e == "object" && e.type === bn.dateTime);
}
var Zs = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, I0 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function T0(e) {
  var t = {};
  return e.replace(I0, function(n) {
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
var V0 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function B0(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(V0).filter(function(f) {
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
function O0(e) {
  return e.replace(/^(.*?)-/, "");
}
var Vr = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Qs = /^(@+)?(\+|#+)?[rs]?$/g, L0 = /(\*)(0+)|(#+)(0+)|(0+)/g, Js = /^(0+)$/;
function Br(e) {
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
function N0(e) {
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
function Or(e) {
  var t = {}, n = eu(e);
  return n || t;
}
function R0(e) {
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
        t.style = "unit", t.unit = O0(i.options[0]);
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
          return Se(Se({}, s), Or(u));
        }, {}));
        continue;
      case "engineering":
        t = Se(Se(Se({}, t), { notation: "engineering" }), i.options.reduce(function(s, u) {
          return Se(Se({}, s), Or(u));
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
        i.options[0].replace(L0, function(s, u, c, d, f, v) {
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
    if (Vr.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(Vr, function(s, u, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = u.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length), "";
      });
      var l = i.options[0];
      l === "w" ? t = Se(Se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : l && (t = Se(Se({}, t), Br(l)));
      continue;
    }
    if (Qs.test(i.stem)) {
      t = Se(Se({}, t), Br(i.stem));
      continue;
    }
    var r = eu(i.stem);
    r && (t = Se(Se({}, t), r));
    var o = N0(i.stem);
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
function D0(e, t) {
  for (var n = "", a = 0; a < e.length; a++) {
    var i = e.charAt(a);
    if (i === "j") {
      for (var l = 0; a + 1 < e.length && e.charAt(a + 1) === i; )
        l++, a++;
      var r = 1 + (l & 1), o = l < 2 ? 1 : 3 + (l >> 1), s = "a", u = M0(t);
      for ((u == "H" || u == "k") && (o = 0); o-- > 0; )
        n += s;
      for (; r-- > 0; )
        n = u + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function M0(e) {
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
var li, F0 = new RegExp("^".concat(Zs.source, "*")), H0 = new RegExp("".concat(Zs.source, "*$"));
function be(e, t) {
  return { start: e, end: t };
}
var $0 = !!String.prototype.startsWith && "_a".startsWith("a", 1), U0 = !!String.fromCodePoint, G0 = !!Object.fromEntries, j0 = !!String.prototype.codePointAt, z0 = !!String.prototype.trimStart, W0 = !!String.prototype.trimEnd, q0 = !!Number.isSafeInteger, X0 = q0 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Ni = !0;
try {
  var Y0 = nu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ni = ((li = Y0.exec("a")) === null || li === void 0 ? void 0 : li[0]) === "a";
} catch {
  Ni = !1;
}
var Lr = $0 ? (
  // Native
  function(t, n, a) {
    return t.startsWith(n, a);
  }
) : (
  // For IE11
  function(t, n, a) {
    return t.slice(a, a + n.length) === n;
  }
), Ri = U0 ? String.fromCodePoint : (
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
), Nr = (
  // native
  G0 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, a = 0, i = t; a < i.length; a++) {
        var l = i[a], r = l[0], o = l[1];
        n[r] = o;
      }
      return n;
    }
  )
), tu = j0 ? (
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
), K0 = z0 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(F0, "");
  }
), Z0 = W0 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(H0, "");
  }
);
function nu(e, t) {
  return new RegExp(e, t);
}
var Di;
if (Ni) {
  var Rr = nu("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Di = function(t, n) {
    var a;
    Rr.lastIndex = n;
    var i = Rr.exec(t);
    return (a = i[1]) !== null && a !== void 0 ? a : "";
  };
} else
  Di = function(t, n) {
    for (var a = []; ; ) {
      var i = tu(t, n);
      if (i === void 0 || au(i) || ty(i))
        break;
      a.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Ri.apply(void 0, a);
  };
var Q0 = (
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
              type: Te.pound,
              location: be(o, this.clonePosition())
            });
          } else if (l === 60 && !this.ignoreTag && this.peek() === 47) {
            if (a)
              break;
            return this.error(ge.UNMATCHED_CLOSING_TAG, be(this.clonePosition(), this.clonePosition()));
          } else if (l === 60 && !this.ignoreTag && Mi(this.peek() || 0)) {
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
            type: Te.literal,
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
          if (this.isEOF() || !Mi(this.char()))
            return this.error(ge.INVALID_TAG, be(o, this.clonePosition()));
          var s = this.clonePosition(), u = this.parseTagName();
          return i !== u ? this.error(ge.UNMATCHED_CLOSING_TAG, be(s, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Te.tag,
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
      for (this.bump(); !this.isEOF() && ey(this.char()); )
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
        val: { type: Te.literal, value: i, location: s },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !J0(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Ri.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var a = this.char();
      return a === 60 || a === 123 || a === 35 && (n === "plural" || n === "selectordinal") || a === 125 && t > 0 ? null : (this.bump(), Ri(a));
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
      var t = this.clonePosition(), n = this.offset(), a = Di(this.message, n), i = n + a.length;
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
            var f = Z0(d.val);
            if (f.length === 0)
              return this.error(ge.EXPECT_ARGUMENT_STYLE, be(this.clonePosition(), this.clonePosition()));
            var v = be(c, this.clonePosition());
            u = { style: f, styleLocation: v };
          }
          var g = this.tryParseArgumentClose(i);
          if (g.err)
            return g;
          var m = be(i, this.clonePosition());
          if (u && Lr(u == null ? void 0 : u.style, "::", 0)) {
            var y = K0(u.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(y, u.styleLocation);
              return d.err ? d : {
                val: { type: Te.number, value: a, location: m, style: d.val },
                err: null
              };
            } else {
              if (y.length === 0)
                return this.error(ge.EXPECT_DATE_TIME_SKELETON, m);
              var h = y;
              this.locale && (h = D0(y, this.locale));
              var f = {
                type: bn.dateTime,
                pattern: h,
                location: u.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? T0(h) : {}
              }, b = o === "date" ? Te.date : Te.time;
              return {
                val: { type: b, value: a, location: m, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? Te.number : o === "date" ? Te.date : Te.time,
              value: a,
              location: m,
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
          var g = this.tryParseArgumentClose(i);
          if (g.err)
            return g;
          var A = be(i, this.clonePosition());
          return o === "select" ? {
            val: {
              type: Te.select,
              value: a,
              options: Nr(k.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: Te.plural,
              value: a,
              options: Nr(k.val),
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
        a = B0(t);
      } catch {
        return this.error(ge.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: bn.number,
          tokens: a,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? R0(a) : {}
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
      return l ? (r *= a, X0(r) ? { val: r, err: null } : this.error(n, s)) : this.error(t, s);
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
      if (Lr(this.message, t, this.offset())) {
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
function Mi(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function J0(e) {
  return Mi(e) || e === 47;
}
function ey(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function au(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function ty(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Fi(e) {
  e.forEach(function(t) {
    if (delete t.location, qs(t) || Xs(t))
      for (var n in t.options)
        delete t.options[n].location, Fi(t.options[n].value);
    else js(t) && Ks(t.style) || (zs(t) || Ws(t)) && Li(t.style) ? delete t.style.location : Ys(t) && Fi(t.children);
  });
}
function ny(e, t) {
  t === void 0 && (t = {}), t = Se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Q0(e, t).parse();
  if (n.err) {
    var a = SyntaxError(ge[n.err.kind]);
    throw a.location = n.err.location, a.originalMessage = n.err.message, a;
  }
  return t != null && t.captureLocation || Fi(n.val), n.val;
}
var pn;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(pn || (pn = {}));
var Ha = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i) {
      var l = e.call(this, n) || this;
      return l.code = a, l.originalMessage = i, l;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Dr = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i, l) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(a, '". Options are "').concat(Object.keys(i).join('", "'), '"'), pn.INVALID_VALUE, l) || this;
    }
    return t;
  }(Ha)
), ay = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(a), pn.INVALID_VALUE, i) || this;
    }
    return t;
  }(Ha)
), iy = (
  /** @class */
  function(e) {
    Fa(t, e);
    function t(n, a) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(a, '"'), pn.MISSING_VALUE, a) || this;
    }
    return t;
  }(Ha)
), qe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(qe || (qe = {}));
function ly(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var a = t[t.length - 1];
    return !a || a.type !== qe.literal || n.type !== qe.literal ? t.push(n) : a.value += n.value, t;
  }, []);
}
function ry(e) {
  return typeof e == "function";
}
function oa(e, t, n, a, i, l, r) {
  if (e.length === 1 && Tr(e[0]))
    return [
      {
        type: qe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], s = 0, u = e; s < u.length; s++) {
    var c = u[s];
    if (Tr(c)) {
      o.push({
        type: qe.literal,
        value: c.value
      });
      continue;
    }
    if (A0(c)) {
      typeof l == "number" && o.push({
        type: qe.literal,
        value: n.getNumberFormat(t).format(l)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new iy(d, r);
    var f = i[d];
    if (P0(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? qe.literal : qe.object,
        value: f
      });
      continue;
    }
    if (zs(c)) {
      var v = typeof c.style == "string" ? a.date[c.style] : Li(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: qe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (Ws(c)) {
      var v = typeof c.style == "string" ? a.time[c.style] : Li(c.style) ? c.style.parsedOptions : a.time.medium;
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
      var g = c.children, m = c.value, y = i[m];
      if (!ry(y))
        throw new ay(m, "function", r);
      var h = oa(g, t, n, a, i, l), b = y(h.map(function(x) {
        return x.value;
      }));
      Array.isArray(b) || (b = [b]), o.push.apply(o, b.map(function(x) {
        return {
          type: typeof x == "string" ? qe.literal : qe.object,
          value: x
        };
      }));
    }
    if (qs(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Dr(c.value, f, Object.keys(c.options), r);
      o.push.apply(o, oa(p.value, t, n, a, i));
      continue;
    }
    if (Xs(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new Ha(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, pn.MISSING_INTL_API, r);
        var S = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[S] || c.options.other;
      }
      if (!p)
        throw new Dr(c.value, f, Object.keys(c.options), r);
      o.push.apply(o, oa(p.value, t, n, a, i, f - (c.offset || 0)));
      continue;
    }
  }
  return ly(o);
}
function oy(e, t) {
  return t ? Se(Se(Se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, a) {
    return n[a] = Se(Se({}, e[a]), t[a] || {}), n;
  }, {})) : e;
}
function sy(e, t) {
  return t ? Object.keys(e).reduce(function(n, a) {
    return n[a] = oy(e[a], t[a]), n;
  }, Se({}, e)) : e;
}
function ri(e) {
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
function uy(e) {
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
      cache: ri(e.number),
      strategy: ii.variadic
    }),
    getDateTimeFormat: ai(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, ni([void 0], n, !1)))();
    }, {
      cache: ri(e.dateTime),
      strategy: ii.variadic
    }),
    getPluralRules: ai(function() {
      for (var t, n = [], a = 0; a < arguments.length; a++)
        n[a] = arguments[a];
      return new ((t = Intl.PluralRules).bind.apply(t, ni([void 0], n, !1)))();
    }, {
      cache: ri(e.pluralRules),
      strategy: ii.variadic
    })
  };
}
var cy = (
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
        return oa(l.ast, l.locales, l.formatters, l.formats, s, void 0, l.message);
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
        var o = w0(r, ["formatters"]);
        this.ast = e.__parse(t, Se(Se({}, o), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = sy(e.formats, a), this.formatters = i && i.formatters || uy(this.formatterCache);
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
    }, e.__parse = ny, e.formats = {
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
), dy = cy;
const fy = () => {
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
    return new dy(i, s, void 0, {
      ignoreTag: o
    }).format(r);
  } });
}, vy = () => (e, t) => (t.setFinalFormatter(fy()), e), hy = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, my = "Set your own", gy = "Other", yy = "Pick an amount", by = "Close", py = "Copy", wy = "Copied", Sy = "Copy failed", ky = "Select a color", Cy = "Color picker", _y = "Color picker for {label}", xy = "Open color picker. Current color: {color}", Ey = "Open color picker. No color selected", Py = "Clear color selection", Ay = {
  rules: hy,
  set_your_own: my,
  amount_picker_other: gy,
  amount_picker_empty: yy,
  close: by,
  copy: py,
  copied: wy,
  copy_failed: Sy,
  select_a_color: ky,
  color_picker: Cy,
  color_picker_for: _y,
  color_picker_open: xy,
  color_picker_open_empty: Ey,
  clear_color: Py
}, Iy = ["en"], Ty = [...Iy, "en-US"], Vy = {
  en: Ay
}, iu = om().use(sm()).use(Uh()).use(vy()), By = window.location.hostname.startsWith("deploy-preview");
By && iu.use(rm({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const lt = iu.init({
  availableLanguages: [...Ty],
  language: "en",
  staticData: Vy
}), Oy = (e) => e == null ? !0 : Number(e) >= 0 && new qn(Number(e)).modulo(0.01).toNumber() === 0, Ly = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : lt.t("rules.positive_integer"), Ny = (e = 240) => (t) => (t || "").length <= e || lt.t("rules.max_length", { limit: e }), Ry = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || lt.t("rules.min_length", { limit: e }), Dy = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || lt.t("rules.max_value", { limit: e }), My = (e = 0, t) => (n) => Number(n) >= e || t || lt.t("rules.min_value", { limit: e }), Fy = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || lt.t("rules.url");
  }
  return !e || lt.t("rules.required");
}, Hy = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, $y = (e) => !!e || lt.t("rules.required"), Uy = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || lt.t("rules.email"), Gy = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, jy = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || lt.t("form_hint_password_complexity"), zy = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((a, i) => a === t && i !== n);
}, Wy = (e) => (t) => (t == null ? void 0 : t.length) >= e || lt.t("rules.array_min_length", { limit: e }), lu = Ae({
  data() {
    return {
      rules: {
        arrayMinLength: Wy,
        domain: Hy,
        email: Uy,
        emailName: Gy,
        maxlength: Ny,
        maxTwoDecimal: Oy,
        maxValue: Dy,
        minlength: Ry,
        minValue: My,
        password: jy,
        positiveInteger: Ly,
        required: $y,
        unique: zy,
        url: Fy
      }
    };
  }
}), qy = Ae({
  name: "GsInput",
  mixins: [lu],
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
function Xy(e, t, n, a, i, l) {
  return U(), Ie(Nn, Q({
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
const ru = /* @__PURE__ */ Re(qy, [["render", Xy], ["__scopeId", "data-v-7750213e"]]), Yy = /* @__PURE__ */ Ae({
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
    return (c, d) => (U(), Ie(Wn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": s
    }, {
      activator: fe(({ props: f }) => [
        E(Nn, Q({ ...c.$attrs, ...f }, {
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
        E(Ts, {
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
}), Ky = { class: "gs-action-button__label" }, Zy = { class: "gs-action-button__item-content" }, Qy = { class: "gs-action-button__item-text" }, Jy = { class: "gs-action-button__item-title" }, eb = { class: "gs-action-button__item-description" }, tb = /* @__PURE__ */ Ae({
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
    return (o, s) => (U(), Ie(ye(Wn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: fe(({ props: u }) => [
        E(ye(mt), Q(u, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: fe(() => [
            E(ye(Ce), { size: "20" }, {
              default: fe(() => [...s[0] || (s[0] = [
                Xe("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: fe(() => [
            E(ye(Ce), { size: "20" }, {
              default: fe(() => [...s[1] || (s[1] = [
                Xe("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: fe(() => [
            C("span", Ky, ce(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: fe(() => [
        E(ye(is), {
          class: "gs-action-button__menu",
          style: te(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: fe(() => [
            (U(!0), Y(pe, null, ct(n.items, (u, c) => (U(), Ie(ye(Ln), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => l(u, c)
            }, {
              default: fe(() => [
                C("div", Zy, [
                  E(ye(Ce), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: fe(() => [
                      Xe(ce(u.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  C("div", Qy, [
                    C("span", Jy, ce(u.title), 1),
                    C("span", eb, ce(u.text), 1)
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
}), nb = /* @__PURE__ */ Re(tb, [["__scopeId", "data-v-b5e0b226"]]), ab = ["aria-disabled", "aria-label"], ib = /* @__PURE__ */ Ae({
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
    return (r, o) => (U(), Y("div", {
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
    ], 14, ab));
  }
}), Hi = /* @__PURE__ */ Re(ib, [["__scopeId", "data-v-cc98c1b9"]]), lb = { class: "gs-tooltip" }, rb = { class: "gs-tooltip__popup" }, ob = /* @__PURE__ */ Ae({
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
    return (i, l) => (U(), Y("div", lb, [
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
          i.$slots.activator ? xe(i.$slots, "activator", { props: r }, void 0, !0, 0) : (U(), Y("div", Q({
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
          C("div", rb, ce(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), ou = /* @__PURE__ */ Re(ob, [["__scopeId", "data-v-f2322950"]]), sb = { class: "gs-preset-input" }, ub = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, cb = { class: "gs-preset-input__card-content" }, db = { class: "gs-preset-input__card-label" }, fb = { class: "gs-preset-input__card-value" }, vb = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, hb = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, mb = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, gb = /* @__PURE__ */ Ae({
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
    const { t: n } = kn(), a = e, i = _(() => a.presets.findIndex((c) => c.value === a.modelValue)), l = q(!1);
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
    return (c, d) => (U(), Y("div", sb, [
      C("div", ub, [
        (U(!0), Y(pe, null, ct(a.presets, (f, v) => (U(), Ie(Hi, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === v && !l.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (g) => s(v)
        }, {
          default: fe(() => [
            C("div", cb, [
              C("div", db, [
                Xe(ce(f.label) + " ", 1),
                f.info ? (U(), Ie(ou, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : we("", !0)
              ]),
              C("div", fb, ce(a.prefix || "") + ce(f.value) + ce(a.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        E(Hi, {
          "aria-label": c.$t("set_your_own"),
          selected: l.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: u
        }, {
          default: fe(() => [
            C("div", vb, [
              C("div", hb, ce(ye(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      l.value ? (U(), Y("div", mb, [
        E(ru, {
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
      ])) : we("", !0)
    ]));
  }
}), yb = /* @__PURE__ */ Re(gb, [["__scopeId", "data-v-4fa71879"]]), bb = {
  key: 0,
  class: "simple-table__loading"
}, pb = { class: "simple-table__header" }, wb = ["aria-hidden"], Sb = {
  key: 2,
  class: "simple-table__empty"
}, kb = /* @__PURE__ */ Ae({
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
    return (r, o) => (U(), Y("div", {
      class: G(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: te(i.value)
    }, [
      e.loading ? (U(), Y("div", bb, [
        (U(!0), Y(pe, null, ct(e.skeletonRowCount, (s) => (U(), Ie(Kv, {
          key: s,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (U(), Y(pe, { key: 1 }, [
        C("div", pb, [
          (U(!0), Y(pe, null, ct(e.columns, (s) => (U(), Y("span", {
            key: s.id,
            "aria-hidden": s.ariaHidden || void 0
          }, ce(s.label), 9, wb))), 128))
        ]),
        (U(!0), Y(pe, null, ct(e.items, (s) => (U(), Ie(Sn(e.rowsClickable ? "button" : "div"), Q({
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
      ], 64)) : (U(), Y("div", Sb, [
        xe(r.$slots, "empty")
      ]))
    ], 6));
  }
}), Cb = {
  key: 1,
  class: "gs-layout-card__description"
}, _b = {
  key: 0,
  class: "gs-layout-card__actions"
}, xb = {
  key: 1,
  class: "gs-layout-card__body"
}, Eb = {
  key: 2,
  class: "gs-layout-card__footer"
}, Pb = /* @__PURE__ */ Ae({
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
    const t = e, n = jr(), a = Gr(), i = _(() => [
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
    return (r, o) => (U(), Y("section", Q({ class: i.value }, l.value), [
      e.title || e.description || r.$slots.header || r.$slots.actions ? (U(), Y("header", {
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
            e.title ? (U(), Ie(Sn(e.titleTag), {
              key: 0,
              class: G(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: fe(() => [
                Xe(ce(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : we("", !0),
            e.description ? (U(), Y("p", Cb, ce(e.description), 1)) : we("", !0)
          ], 2)
        ], !0),
        r.$slots.actions ? (U(), Y("div", _b, [
          xe(r.$slots, "actions", {}, void 0, !0)
        ])) : we("", !0)
      ], 2)) : we("", !0),
      r.$slots.default ? (U(), Y("div", xb, [
        xe(r.$slots, "default", {}, void 0, !0)
      ])) : we("", !0),
      r.$slots.footer ? (U(), Y("div", Eb, [
        xe(r.$slots, "footer", {}, void 0, !0)
      ])) : we("", !0)
    ], 16));
  }
}), Ab = /* @__PURE__ */ Re(Pb, [["__scopeId", "data-v-184a34e0"]]), Ib = {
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
}, Tb = gu({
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
      greenspark: Ib
    }
  }
});
function Vb(e) {
  e.use(um, { tolgee: lt }).use(Tb);
}
const Bb = {
  GsButton: uh,
  GsAlertBar: rh,
  GsFilter: hg,
  GsMediaCard: jm,
  GsAmountPicker: Rm,
  GsSideSheet: Zm,
  GsEmptyState: ag,
  GsCopyButton: Is,
  GsCodeBlock: pm,
  GsColorPicker: Cm,
  GsTabs: pg,
  GsTag: kg,
  GsSelect: _g,
  GsDivider: Eg,
  GsInput: ru,
  GsDateInput: Yy,
  RulesMixin: lu,
  GsActionButton: nb,
  GsActionCard: Hi,
  GsTooltip: ou,
  GsPresetInput: yb,
  GsSimpleTable: kb,
  GsLayoutCard: Ab
}, Rb = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Vb(e);
    for (const [t, n] of Object.entries(Bb))
      e.component(t, n);
  }
};
export {
  nb as GsActionButton,
  Hi as GsActionCard,
  rh as GsAlertBar,
  Rm as GsAmountPicker,
  uh as GsButton,
  pm as GsCodeBlock,
  Cm as GsColorPicker,
  Is as GsCopyButton,
  Yy as GsDateInput,
  Eg as GsDivider,
  ag as GsEmptyState,
  hg as GsFilter,
  ru as GsInput,
  Ab as GsLayoutCard,
  jm as GsMediaCard,
  yb as GsPresetInput,
  _g as GsSelect,
  Zm as GsSideSheet,
  kb as GsSimpleTable,
  pg as GsTabs,
  kg as GsTag,
  ou as GsTooltip,
  lu as RulesMixin,
  Rb as default
};
