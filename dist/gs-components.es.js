import { defineComponent as Q, computed as I, openBlock as N, createElementBlock as O, normalizeClass as ie, createElementVNode as H, createVNode as X, unref as J, createCommentVNode as Y, withDirectives as kr, createBlock as ne, resolveDynamicComponent as ut, normalizeStyle as ge, withCtx as $, createTextVNode as be, toDisplayString as z, renderSlot as re, inject as Kt, onMounted as Jt, ref as te, onBeforeMount as Ir, onUnmounted as On, watch as Le, onBeforeUnmount as Pn, Fragment as me, renderList as _e, mergeProps as Ce, withKeys as Ue, withModifiers as Me, createSlots as ct, nextTick as Ye, normalizeProps as Rr, guardReactiveProps as Hr, getCurrentInstance as Bn, useAttrs as Dr, useSlots as Mr, warn as Fr, shallowRef as Ur, watchEffect as $r, provide as Gr, h as Vr } from "vue";
import { VIcon as Pe, VProgressCircular as jr, VMenu as kn, VCard as zr, VCardText as qr, VColorPicker as Wr, VTextField as Xr, VInput as Zr, VList as Yr, VListItem as Kr, VBtn as Jr } from "vuetify/components";
import { Ripple as Qr } from "vuetify/directives";
import { VBtn as Ke } from "vuetify/components/VBtn";
import { VDatePickerMonths as ei, VDatePickerYears as ti, VDatePickerMonth as ni } from "vuetify/components/VDatePicker";
import { VSpacer as ri } from "vuetify/components/VGrid";
import { VSheet as ii } from "vuetify/components/VSheet";
import { VIcon as Qt } from "vuetify/components/VIcon";
import { VMenu as In } from "vuetify/components/VMenu";
import { VSelect as ai } from "vuetify/components/VSelect";
import { VTextField as Rn } from "vuetify/components/VTextField";
import { VTooltip as oi } from "vuetify/components/VTooltip";
import { VSkeletonLoader as si } from "vuetify/components/VSkeletonLoader";
import { createVuetify as li } from "vuetify";
const ui = { class: "d-flex" }, ci = { class: "gs-alert-bar__content" }, di = { class: "gs-alert-bar__icon" }, fi = { class: "d-flex flex-column" }, hi = ["innerHTML"], gi = ["innerHTML"], pi = /* @__PURE__ */ Q({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = I(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (r, i) => (N(), O("div", {
      class: ie(n.value),
      role: "alert"
    }, [
      H("div", ui, [
        H("div", ci, [
          H("div", di, [
            X(J(Pe), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          H("div", fi, [
            e.title ? (N(), O("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, hi)) : Y("", !0),
            H("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, gi)
          ])
        ])
      ])
    ], 2));
  }
}), oe = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, i] of t)
    n[r] = i;
  return n;
}, mi = /* @__PURE__ */ oe(pi, [["__scopeId", "data-v-5fb92636"]]), vi = {
  key: 1,
  class: "text"
}, bi = /* @__PURE__ */ Q({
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
    const t = e, n = I(() => t.href ? "a" : t.tag || "button"), r = I(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), i = I(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = I(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (o, l) => kr((N(), ne(ut(n.value), {
      class: ie(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: ge({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: $(() => [
        t.icon && !t.loading ? (N(), ne(J(Pe), {
          key: 0,
          class: "icon"
        }, {
          default: $(() => [
            be(z(t.icon), 1)
          ]),
          _: 1
        })) : Y("", !0),
        o.$slots.default ? (N(), O("span", vi, [
          re(o.$slots, "default", {}, void 0, !0)
        ])) : Y("", !0),
        t.loading ? (N(), ne(J(jr), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Y("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Qr, r.value]
    ]);
  }
}), _i = /* @__PURE__ */ oe(bi, [["__scopeId", "data-v-c9c252f8"]]);
var yi = Object.defineProperty, wi = Object.defineProperties, Ei = Object.getOwnPropertyDescriptors, it = Object.getOwnPropertySymbols, Hn = Object.prototype.hasOwnProperty, Dn = Object.prototype.propertyIsEnumerable, an = (e, t, n) => t in e ? yi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Fe = (e, t) => {
  for (var n in t || (t = {}))
    Hn.call(t, n) && an(e, n, t[n]);
  if (it)
    for (var n of it(t))
      Dn.call(t, n) && an(e, n, t[n]);
  return e;
}, xi = (e, t) => wi(e, Ei(t)), Mn = (e, t) => {
  var n = {};
  for (var r in e)
    Hn.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && it)
    for (var r of it(e))
      t.indexOf(r) < 0 && Dn.call(e, r) && (n[r] = e[r]);
  return n;
}, on;
function Ti(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const i in r)
        if (i !== "default" && !(i in e)) {
          const a = Object.getOwnPropertyDescriptor(r, i);
          a && Object.defineProperty(e, i, a.get ? a : {
            enumerable: !0,
            get: () => r[i]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function dt(e) {
  return !!(e && typeof e.then == "function");
}
function Qe(e, t) {
  return dt(e) ? Promise.resolve(e).then(t) : t(e);
}
function Et(e, t, n) {
  function r(i) {
    const a = t(i);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const i = n();
    return dt(i) ? i.catch(r) : i;
  } catch (i) {
    r(i);
  }
}
function sn(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Ni(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Fn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ve(e) {
  return Fn(e) || [];
}
function Ci(e, t) {
  return Ni(t) ? ve(t == null ? void 0 : t[e]) : ve(t);
}
function Bt(e) {
  return Array.from(new Set(e));
}
function Un(e) {
  return e && e.replace(/\/+$/, "");
}
function Ai(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Si = (e, t) => fetch(e, t);
function Li(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const $n = (e = Si) => (t, n) => {
  let r = Li(n == null ? void 0 : n.headers);
  return r["x-api-key"] && (r = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, r)), e(t, Object.assign(Object.assign({}, n), { headers: r }));
};
function xe(e) {
  let t = [];
  return Object.freeze({
    listen(n) {
      const r = (i) => {
        n(i);
      };
      return t.push(r), {
        unsubscribe() {
          t = t.filter((i) => r !== i);
        }
      };
    },
    emit(n) {
      e() && t.forEach((r) => r({ value: n }));
    }
  });
}
function Oi(e, t, n) {
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  function a(u) {
    const s = new Set(t());
    i.forEach((c) => {
      (u === void 0 || (u == null ? void 0 : u.findIndex((f) => s.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let o = [];
  function l() {
    if (o.length === 0)
      return;
    const u = o;
    o = [], r.forEach((d) => {
      d({ value: void 0 });
    });
    let s = /* @__PURE__ */ new Set();
    u.forEach((d) => {
      d === void 0 ? s = void 0 : s !== void 0 && d.forEach((f) => s.add(f));
    });
    const c = s ? Array.from(s.keys()) : void 0;
    a(c);
  }
  return Object.freeze({
    emit(u, s) {
      e() && (o.push(u), s ? setTimeout(l, 0) : l());
    },
    listen(u) {
      return r.add(u), {
        unsubscribe: () => {
          r.delete(u);
        }
      };
    },
    listenSome(u) {
      const s = {
        fn: (d) => {
          u(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      i.add(s);
      const c = {
        unsubscribe: () => {
          i.delete(s);
        },
        subscribeNs: (d) => (ve(d).forEach((f) => s.namespaces.add(f)), d === void 0 && s.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function Pi(e, t) {
  let n = !0;
  function r() {
    return n;
  }
  const i = Object.freeze({
    onPendingLanguageChange: xe(r),
    onLanguageChange: xe(r),
    onLoadingChange: xe(r),
    onFetchingChange: xe(r),
    onInitialLoaded: xe(r),
    onRunningChange: xe(r),
    onCacheChange: xe(r),
    onUpdate: Oi(r, e, t),
    onPermanentChange: xe(r),
    onError: xe(r),
    setEmitterActive(a) {
      n = a;
    },
    on: (a, o) => {
      switch (a) {
        case "pendingLanguage":
          return i.onPendingLanguageChange.listen(o);
        case "language":
          return i.onLanguageChange.listen(o);
        case "loading":
          return i.onLoadingChange.listen(o);
        case "fetching":
          return i.onFetchingChange.listen(o);
        case "initialLoad":
          return i.onInitialLoaded.listen(o);
        case "running":
          return i.onRunningChange.listen(o);
        case "cache":
          return i.onCacheChange.listen(o);
        case "update":
          return i.onUpdate.listen(o);
        case "permanentChange":
          return i.onPermanentChange.listen(o);
        case "error":
          return i.onError.listen(o);
      }
    }
  });
  return i.onInitialLoaded.listen(() => i.onUpdate.emit()), i.onLanguageChange.listen(() => i.onUpdate.emit()), i.onCacheChange.listen(({ value: a }) => i.onUpdate.emit([a.namespace], !0)), i;
}
class ln extends Error {
  constructor(t, n, r = !1) {
    const { language: i, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = r, this.name = "RecordFetchError", this.language = i, this.namespace = a;
  }
}
class Bi extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class un extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Gn = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, r]) => {
    if (r != null) {
      if (typeof r == "object") {
        Gn(r).forEach((i, a) => {
          t.set(n + "." + a, i);
        });
        return;
      }
      t.set(n, r);
    }
  }), t;
}, ze = (e) => {
  const [t, ...n] = e.split(":"), r = n.join(":");
  return { language: t, namespace: r || "" };
}, Te = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function ki(e, t, n, r, i, a, o) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let s = {}, c = 0;
  function d(m, T, g) {
    const y = Te(m);
    u.set(y, {
      data: Gn(T),
      version: g
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function T(h) {
      const w = new ln(m, h);
      throw e.onError.emit(w), console.error(w), w;
    }
    const g = t(m);
    if (dt(g)) {
      const h = await g.catch(T);
      if (h !== void 0)
        return h;
    }
    const y = s[Te(m)];
    if (typeof y == "function")
      try {
        return await y();
      } catch (h) {
        T(h);
      }
    else
      return y;
  }
  async function p(m, T) {
    let g;
    if (T)
      try {
        g = await n(m);
      } catch (y) {
        const h = new ln(m, y, !0);
        e.onError.emit(h), console.warn(h);
      }
    return g || (g = await f(m)), g;
  }
  const E = Object.freeze({
    addStaticData(m) {
      m && (s = Object.assign(Object.assign({}, s), m), Object.entries(m).forEach(([T, g]) => {
        if (typeof g != "function") {
          const y = ze(T), h = u.get(T);
          (!h || h.version === 0) && d(y, g, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(m, T) {
      d(m, T, c);
    },
    exists(m, T = !1) {
      const g = u.get(Te(m));
      return g && T ? g.version === c : !!g;
    },
    getRecord(m) {
      var T;
      return (T = u.get(Te(r(m)))) === null || T === void 0 ? void 0 : T.data;
    },
    getTranslation(m, T) {
      var g;
      return (g = u.get(Te(m))) === null || g === void 0 ? void 0 : g.data.get(T);
    },
    getTranslationNs(m, T, g) {
      var y;
      for (const h of m)
        for (const w of T) {
          const x = (y = u.get(Te({ language: w, namespace: h }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (x != null)
            return [h];
        }
      return Bt(m);
    },
    getTranslationFallback(m, T, g) {
      var y;
      for (const h of m)
        for (const w of T) {
          const x = (y = u.get(Te({ language: w, namespace: h }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (x != null)
            return x;
        }
    },
    changeTranslation(m, T, g) {
      var y;
      const h = (y = u.get(Te(m))) === null || y === void 0 ? void 0 : y.data;
      h == null || h.set(T, g), e.onCacheChange.emit(Object.assign(Object.assign({}, m), { key: T }));
    },
    isFetching(m) {
      if (i())
        return !0;
      if (m === void 0)
        return l.size > 0;
      const T = ve(m);
      return !!Array.from(l.keys()).find((g) => T.includes(ze(g).namespace));
    },
    isLoading(m, T) {
      const g = ve(T);
      return !!(i() || Array.from(l.keys()).find((y) => {
        const h = ze(y);
        return (!g.length || g.includes(h.namespace)) && !E.exists({
          namespace: h.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, T) {
      const g = m.map((h) => {
        const w = r(h), x = Te(w), b = l.get(x);
        if (b)
          return {
            new: !1,
            promise: b,
            keyObject: w,
            cacheKey: x
          };
        const A = p(w, T) || Promise.resolve(void 0);
        return l.set(x, A), {
          new: !0,
          promise: A,
          keyObject: w,
          cacheKey: x
        };
      });
      a.notify(), o.notify();
      const y = await Promise.all(g.map((h) => h.promise));
      return g.forEach((h, w) => {
        const x = l.get(h.cacheKey) !== h.promise;
        if (h.new && !x) {
          l.delete(h.cacheKey);
          const b = y[w];
          b ? E.addRecord(h.keyObject, b) : E.getRecord(h.keyObject) || E.addRecord(h.keyObject, {});
        }
      }), a.notify(), o.notify(), g.map((h) => E.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([T, g]) => Object.assign(Object.assign({}, ze(T)), { data: g.data }));
    }
  });
  return E;
}
function Vn(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
const Ii = {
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
}, kt = "invalid", Ri = "https://app.tolgee.io", Hi = ({ key: e }) => e, Di = {
  defaultNs: "",
  observerOptions: Ii,
  observerType: "invisible",
  onFormatError: kt,
  apiUrl: Ri,
  fetch: $n(),
  onTranslationMissing: Hi
}, It = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function cn(e, t) {
  const n = It(Di, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Un(n.apiUrl), e != null && e.fetch && (n.fetch = $n(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Mi(e, t, n, r, i, a, o, l) {
  const u = {
    ui: void 0
  }, s = {
    formatters: [],
    finalFormatter: void 0,
    observer: void 0,
    devBackend: void 0,
    backends: [],
    ui: void 0,
    languageDetector: void 0,
    languageStorage: void 0
  }, c = async ({ keysAndDefaults: v, target: C }) => {
    var S;
    const P = v.map(({ key: F, ns: se, defaultValue: he }) => ({
      key: F,
      defaultValue: he,
      fallbackNamespaces: r(se),
      namespace: i({ key: F, ns: se })[0],
      translation: a({
        key: F,
        ns: se
      })
    }));
    (S = s.ui) === null || S === void 0 || S.handleElementClick(P, C);
  }, d = (v, C) => {
    var S;
    return ((S = s.observer) === null || S === void 0 ? void 0 : S.findPositions(v, C)) || [];
  };
  function f(v) {
    const C = a({
      key: v.key,
      ns: v.ns
    });
    return q.formatTranslation(Object.assign(Object.assign({}, v), { translation: C, formatEnabled: !0 }));
  }
  function p() {
    return { fetch: t().fetch };
  }
  function E(v) {
    s.observer = v == null ? void 0 : v();
  }
  function m() {
    return !!s.observer;
  }
  function T(v) {
    v && s.formatters.push(v);
  }
  function g(v) {
    s.finalFormatter = v;
  }
  function y(v) {
    u.ui = v;
  }
  function h() {
    return !!u.ui;
  }
  function w(v) {
    s.languageStorage = v;
  }
  function x(v) {
    s.languageDetector = v;
  }
  function b() {
    return Et(l.onError, (v) => new un("Tolgee: Failed to load language", v), () => {
      var v;
      return (v = s.languageStorage) === null || v === void 0 ? void 0 : v.getLanguage(p());
    });
  }
  function A() {
    if (!s.languageDetector)
      return;
    const v = n();
    return Et(l.onError, (C) => new Bi("Tolgee: Failed to detect language", C), () => {
      var C;
      return (C = s.languageDetector) === null || C === void 0 ? void 0 : C.getLanguage(Object.assign({ availableLanguages: v }, p()));
    });
  }
  function D(v) {
    v && s.backends.push(v);
  }
  function M(v) {
    s.devBackend = v;
  }
  function Z(v, C) {
    const S = Object.freeze({
      setFinalFormatter: g,
      addFormatter: T,
      setObserver: E,
      hasObserver: m,
      setUi: y,
      hasUi: h,
      setDevBackend: M,
      addBackend: D,
      setLanguageDetector: x,
      setLanguageStorage: w
    });
    C(v, S);
  }
  const q = Object.freeze({
    addPlugin: Z,
    findPositions: d,
    run() {
      var v, C;
      const { apiKey: S, apiUrl: P, projectId: F, observerOptions: se, tagNewKeys: he, filterTag: Ie } = t();
      s.ui = (v = u.ui) === null || v === void 0 ? void 0 : v.call(u, {
        apiKey: S,
        apiUrl: P,
        projectId: F,
        highlight: q.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (Re) => l.onPermanentChange.emit(Re),
        tagNewKeys: he,
        filterTag: Ie
      }), (C = s.observer) === null || C === void 0 || C.run({
        mouseHighlight: !0,
        options: se,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var v;
      s.ui = void 0, (v = s.observer) === null || v === void 0 || v.stop();
    },
    getLanguageStorage() {
      return s.languageStorage;
    },
    getInitialLanguage() {
      const v = n(), C = b();
      return Qe(C, (S) => (!v || v.includes(S)) && S ? S : A());
    },
    setStoredLanguage(v) {
      return Et(l.onError, (C) => new un("Tolgee: Failed to store language", C), () => {
        var C;
        return (C = s.languageStorage) === null || C === void 0 ? void 0 : C.setLanguage(v, p());
      });
    },
    getDevBackend() {
      return s.devBackend;
    },
    getBackendRecord: async ({ language: v, namespace: C }) => {
      for (const S of s.backends) {
        const P = await S.getRecord(Object.assign({
          language: v,
          namespace: C
        }, p()));
        if (P !== void 0)
          return P;
      }
    },
    getBackendDevRecord: async ({ language: v, namespace: C }) => {
      var S;
      const { apiKey: P, apiUrl: F, projectId: se, filterTag: he } = t();
      return (S = s.devBackend) === null || S === void 0 ? void 0 : S.getRecord(Object.assign({
        apiKey: P,
        apiUrl: F,
        projectId: se,
        language: v,
        namespace: C,
        filterTag: he
      }, p()));
    },
    getLanguageDetector() {
      return s.languageDetector;
    },
    retranslate() {
      var v;
      (v = s.observer) === null || v === void 0 || v.retranslate();
    },
    highlight: (v, C) => {
      var S, P;
      return ((P = (S = s.observer) === null || S === void 0 ? void 0 : S.highlight) === null || P === void 0 ? void 0 : P.call(S, v, C)) || { unhighlight() {
      } };
    },
    unwrap(v) {
      var C;
      return s.observer ? (C = s.observer) === null || C === void 0 ? void 0 : C.unwrap(v) : { text: v, keys: [] };
    },
    wrap(v) {
      var C;
      return s.observer ? (C = s.observer) === null || C === void 0 ? void 0 : C.wrap(v) : v.translation;
    },
    hasDevBackend() {
      return !!q.getDevBackend();
    },
    formatTranslation(v) {
      var C, { formatEnabled: S } = v, P = Vn(v, ["formatEnabled"]);
      const { key: F, translation: se, defaultValue: he, noWrap: Ie, params: Re, ns: _t, orEmpty: yt } = P, He = se ?? he;
      let L = "";
      se == null && (L = t().onTranslationMissing(P));
      let U = He ?? (yt ? "" : L);
      const j = e(), ce = S || !(!((C = s.observer) === null || C === void 0) && C.outputNotFormattable), nn = (De) => s.observer && !Ie ? s.observer.wrap({
        key: F,
        translation: De,
        defaultValue: he,
        params: Re,
        ns: _t
      }) : De;
      U = nn(U);
      try {
        if (He && j && ce)
          for (const De of s.formatters)
            U = De.format({
              translation: U,
              language: j,
              params: Re
            });
        s.finalFormatter && He && j && ce && (U = s.finalFormatter.format({
          translation: U,
          language: j,
          params: Re
        }));
      } catch (De) {
        console.error(De);
        const Br = Ai(De) || kt, wt = t().onFormatError, rn = typeof wt;
        rn === "string" ? U = wt : rn === "function" ? U = wt(Br, P) : U = kt, U = nn(U);
      }
      return U;
    }
  });
  return q;
}
const dn = (e, t, n) => {
  let r = e;
  return Object.freeze({
    init(i) {
      r = i;
    },
    notify() {
      const i = t();
      r !== i && n(i), r = i;
    }
  });
};
function Fi(e, t, n) {
  let r = cn(), i;
  const a = Object.freeze({
    init(o) {
      r = cn(o, r);
    },
    isRunning() {
      return r.isRunning;
    },
    setRunning(o) {
      r.isRunning !== o && (r.isRunning = o, n.emit(o));
    },
    isInitialLoading() {
      return r.isInitialLoading;
    },
    setInitialLoading(o) {
      r.isInitialLoading = o;
    },
    getLanguage() {
      return r.language || r.initialOptions.language;
    },
    setLanguage(o) {
      r.language !== o && (r.language = o, e.emit(o));
    },
    getPendingLanguage() {
      return r.pendingLanguage || a.getLanguage();
    },
    setPendingLanguage(o) {
      r.pendingLanguage !== o && (r.pendingLanguage = o, t.emit(o));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, r.initialOptions), i);
    },
    addActiveNs(o) {
      ve(o).forEach((u) => {
        const s = r.activeNamespaces.get(u);
        s !== void 0 ? r.activeNamespaces.set(u, s + 1) : r.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(o) {
      ve(o).forEach((u) => {
        const s = r.activeNamespaces.get(u);
        s !== void 0 && s > 1 ? r.activeNamespaces.set(u, s - 1) : r.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return Bt([
        ...r.initialOptions.ns || [r.initialOptions.defaultNs],
        ...ve(r.initialOptions.fallbackNs),
        ...r.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const l = o || a.getLanguage();
      return l ? Bt([
        l,
        ...Ci(l, r.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return ve(r.initialOptions.fallbackNs);
    },
    getDefaultNs(o) {
      return o === void 0 ? r.initialOptions.defaultNs : o;
    },
    getAvailableLanguages() {
      if (r.initialOptions.availableLanguages)
        return r.initialOptions.availableLanguages;
      if (r.initialOptions.staticData) {
        const o = Object.keys(r.initialOptions.staticData).map((l) => ze(l).language);
        return Array.from(new Set(o));
      }
    },
    withDefaultNs(o) {
      return {
        namespace: o.namespace === void 0 ? a.getInitialOptions().defaultNs : o.namespace,
        language: o.language
      };
    },
    overrideCredentials(o) {
      o ? i = Object.assign(Object.assign({}, o), { apiUrl: Un(o.apiUrl) }) : i = void 0;
    }
  });
  return a;
}
function Ui(e) {
  var { ns: t, noWrap: n, orEmpty: r, params: i, language: a } = e, o = Vn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: r,
    language: a
  }), { params: Object.assign({}, o) });
}
const at = (e, ...t) => {
  let n = {}, r;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], r = t[1]) : typeof t[0] == "object" && (r = t[0])), r && (n = Object.assign(Object.assign({}, Ui(r)), n)), n;
};
function $i({ options: e }) {
  const t = Pi(u, s), n = dn(!1, () => o.isFetching(), t.onFetchingChange.emit), r = dn(!1, () => x.isLoading(), t.onLoadingChange.emit), i = Fi(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Mi(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, T, g, f, t), o = ki(t, a.getBackendRecord, a.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, r);
  e && p(e);
  let l;
  t.onUpdate.listen(() => {
    i.isRunning() && a.retranslate();
  });
  function u() {
    return i.getFallbackNs();
  }
  function s(b) {
    return i.getDefaultNs(b);
  }
  function c(b) {
    return [...ve(s(b)), ...u()];
  }
  function d(b) {
    return [
      ...ve(b ?? s()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(b, A, D) {
    const M = i.withDefaultNs(b), Z = o.getTranslation(M, A);
    return o.changeTranslation(M, A, D), {
      revert() {
        o.changeTranslation(M, A, Z);
      }
    };
  }
  function p(b) {
    i.init(b), o.addStaticData(i.getInitialOptions().staticData);
  }
  function E(b, A) {
    const D = i.getFallbackLangs(b), M = d(A), Z = [];
    return D.forEach((q) => {
      M.forEach((v) => {
        o.exists({ language: q, namespace: v }, !0) || Z.push({ language: q, namespace: v });
      });
    }), Z;
  }
  function m(b, A) {
    const D = E(b, A);
    if (D.length)
      return Qe(x.loadRecords(D), () => {
      });
  }
  function T({ key: b, ns: A }) {
    const D = i.getFallbackLangs(), M = c(A ?? void 0);
    return o.getTranslationNs(M, D, b);
  }
  function g({ key: b, ns: A, language: D }) {
    const M = c(A ?? void 0), Z = i.getFallbackLangs(D);
    return o.getTranslationFallback(M, Z, b);
  }
  function y() {
    const b = Qe(h(), () => m());
    if (dt(b))
      return i.setInitialLoading(!0), n.notify(), r.notify(), Promise.resolve(b).then(() => {
        i.setInitialLoading(!1), n.notify(), r.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (i.getLanguage())
      return;
    const A = a.getInitialLanguage();
    return Qe(A, (D) => {
      const M = D || i.getInitialOptions().defaultLanguage;
      M && i.setLanguage(M);
    });
  }
  function w() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(sn("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(sn(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), a), o), {
    init: p,
    getTranslation: g,
    changeTranslation: f,
    getTranslationNs: T,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: E,
    async changeLanguage(b) {
      i.getPendingLanguage() === b && i.getLanguage() === b || (i.setPendingLanguage(b), i.isRunning() && await m(b), b === i.getPendingLanguage() && (i.setLanguage(b), await a.setStoredLanguage(b)));
    },
    async addActiveNs(b, A) {
      A || i.addActiveNs(b), i.isRunning() && await m(void 0, b);
    },
    loadRecords(b) {
      return o.loadRecords(b, x.isDev());
    },
    async loadRecord(b) {
      return (await x.loadRecords([b]))[0];
    },
    isLoading(b) {
      return o.isLoading(i.getLanguage(), b);
    },
    isLoaded(b) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const D = i.getFallbackLangs(A), M = d(b), Z = [];
      return D.forEach((q) => {
        M.forEach((v) => {
          o.exists({ language: q, namespace: v }) || Z.push({ language: q, namespace: v });
        });
      }), Z.length === 0;
    },
    t: (...b) => {
      const A = at(...b), D = g(A);
      return a.formatTranslation(Object.assign(Object.assign({}, A), { translation: D }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return w(), i.isRunning() || (i.setRunning(!0), a.run(), l = y()), Promise.resolve(l);
    },
    stop() {
      i.isRunning() && (a.stop(), i.setRunning(!1));
    }
  }));
  return x;
}
function Gi(e) {
  const t = $i({
    options: e
  });
  t.isDev() && t.invalidate();
  function n(i) {
    const a = t.isRunning();
    a && t.stop(), i(), t.isDev() && t.invalidate(), a && t.run();
  }
  const r = Object.freeze({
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
      i && n(() => t.addPlugin(r, i));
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
  return r;
}
const Vi = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = It(e.options, n), t;
    },
    init(n) {
      const r = Gi(It(e.options, n));
      return e.plugins.forEach(r.addPlugin), r;
    }
  });
  return t;
}, jn = 0, Rt = 1, ji = 2;
let zi = class extends Error {
  constructor(t, n, r) {
    let i, a = "";
    t === jn ? i = "Empty parameter" : t === Rt ? (i = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${r}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function fn(e) {
  return /\s/.test(e);
}
const Ae = 0, Ht = 1, et = 2, xt = 3, Tt = 4, qi = /* @__PURE__ */ new Set([
  et,
  Ht,
  Ae
]), Dt = "'", Wi = /* @__PURE__ */ new Set(["{", "}", Dt]), Xi = (e) => /[0-9a-zA-Z_]/.test(e);
function Zi(e) {
  let t = Ae, n = "", r = "", i = "";
  const a = [], o = [];
  let l = 0;
  function u(f) {
    throw new zi(f, l, e);
  }
  const s = () => {
    a.push(n), n = "";
  }, c = () => {
    Xi(i) || u(Rt), r += i;
  }, d = () => {
    r === "" && u(jn), o.push(r), r = "";
  };
  for (l = 0; l < e.length; l++)
    switch (i = e[l], t) {
      case Ae:
        i === Dt ? (n += i, t = Ht) : i === "{" ? (s(), t = xt) : (n += i, t = Ae);
        break;
      case Ht:
        Wi.has(i) ? (n = n.slice(0, -1) + i, t = et) : (n += i, t = Ae);
        break;
      case et:
        i === Dt ? t = Ae : (n += i, t = et);
        break;
      case xt:
        i === "}" ? (d(), t = Ae) : fn(i) ? r !== "" && (d(), t = Tt) : (c(), t = xt);
        break;
      case Tt:
        i == "}" ? t = Ae : fn(i) ? t = Tt : u(Rt);
    }
  return qi.has(t) || u(ji), s(), [a, o];
}
function Yi(e, t) {
  const [n, r] = Zi(e), i = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const o = t == null ? void 0 : t[r[a - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${r[a - 1]}" in "${e}"`);
    i.push(String(o)), i.push(n[a]);
  }
  return i.join("");
}
function Ki() {
  return {
    format: ({ translation: e, params: t }) => Yi(e, t)
  };
}
const Ji = () => (e, t) => (t.setFinalFormatter(Ki()), e);
var Nt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, hn = {};
(function(e) {
  function t(g, y) {
    var h;
    return g instanceof Buffer ? h = g : h = Buffer.from(g.buffer, g.byteOffset, g.byteLength), h.toString(y);
  }
  var n = function(g) {
    return Buffer.from(g);
  };
  function r(g) {
    for (var y = 0, h = Math.min(256 * 256, g.length + 1), w = new Uint16Array(h), x = [], b = 0; ; ) {
      var A = y < g.length;
      if (!A || b >= h - 1) {
        var D = w.subarray(0, b), M = D;
        if (x.push(String.fromCharCode.apply(null, M)), !A)
          return x.join("");
        g = g.subarray(y), y = 0, b = 0;
      }
      var Z = g[y++];
      if ((Z & 128) === 0)
        w[b++] = Z;
      else if ((Z & 224) === 192) {
        var q = g[y++] & 63;
        w[b++] = (Z & 31) << 6 | q;
      } else if ((Z & 240) === 224) {
        var q = g[y++] & 63, v = g[y++] & 63;
        w[b++] = (Z & 31) << 12 | q << 6 | v;
      } else if ((Z & 248) === 240) {
        var q = g[y++] & 63, v = g[y++] & 63, C = g[y++] & 63, S = (Z & 7) << 18 | q << 12 | v << 6 | C;
        S > 65535 && (S -= 65536, w[b++] = S >>> 10 & 1023 | 55296, S = 56320 | S & 1023), w[b++] = S;
      }
    }
  }
  function i(g) {
    for (var y = 0, h = g.length, w = 0, x = Math.max(32, h + (h >>> 1) + 7), b = new Uint8Array(x >>> 3 << 3); y < h; ) {
      var A = g.charCodeAt(y++);
      if (A >= 55296 && A <= 56319) {
        if (y < h) {
          var D = g.charCodeAt(y);
          (D & 64512) === 56320 && (++y, A = ((A & 1023) << 10) + (D & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (w + 4 > b.length) {
        x += 8, x *= 1 + y / g.length * 2, x = x >>> 3 << 3;
        var M = new Uint8Array(x);
        M.set(b), b = M;
      }
      if ((A & 4294967168) === 0) {
        b[w++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        b[w++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        b[w++] = A >>> 12 & 15 | 224, b[w++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        b[w++] = A >>> 18 & 7 | 240, b[w++] = A >>> 12 & 63 | 128, b[w++] = A >>> 6 & 63 | 128;
      else
        continue;
      b[w++] = A & 63 | 128;
    }
    return b.slice ? b.slice(0, w) : b.subarray(0, w);
  }
  var a = "Failed to ", o = function(g, y, h) {
    if (g)
      throw new Error("".concat(a).concat(y, ": the '").concat(h, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : i;
  function s() {
    this.encoding = "utf-8";
  }
  s.prototype.encode = function(g, y) {
    return o(y && y.stream, "encode", "stream"), u(g);
  };
  function c(g) {
    var y;
    try {
      var h = new Blob([g], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(h);
      var w = new XMLHttpRequest();
      return w.open("GET", y, !1), w.send(), w.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], p = r;
  l ? p = t : d && (p = function(g) {
    try {
      return c(g);
    } catch {
      return r(g);
    }
  });
  var E = "construct 'TextDecoder'", m = "".concat(a, " ").concat(E, ": the ");
  function T(g, y) {
    o(y && y.fatal, E, "fatal"), g = g || "utf-8";
    var h;
    if (l ? h = Buffer.isEncoding(g) : h = f.indexOf(g.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(g, "') is invalid."));
    this.encoding = g, this.fatal = !1, this.ignoreBOM = !1;
  }
  T.prototype.decode = function(g, y) {
    o(y && y.stream, "decode", "stream");
    var h;
    return g instanceof Uint8Array ? h = g : g.buffer instanceof ArrayBuffer ? h = new Uint8Array(g.buffer) : h = new Uint8Array(g), p(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || s, e.TextDecoder = e.TextDecoder || T;
})(typeof window < "u" ? window : Nt);
const Qi = /* @__PURE__ */ Ti({
  __proto__: null,
  default: hn
}, [hn]);
(on = console.assert) == null || on.call(console, Qi);
function ea(e, t) {
  const n = (r) => {
    var i, a;
    e.includes((i = r.data) == null ? void 0 : i.type) && t((a = r.data) == null ? void 0 : a.data);
  };
  return window.addEventListener("message", n, !1), {
    unsubscribe() {
      window.removeEventListener("message", n);
    }
  };
}
function ta({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: r = 1,
  timeout: i = 300
}) {
  let a = !1;
  const o = () => new Promise((u, s) => {
    const c = ea(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(E, i);
    function f(m) {
      clearTimeout(d), p(), u(m);
    }
    function p() {
      c.unsubscribe();
    }
    function E() {
      p(), s();
    }
  });
  return {
    cancel() {
      a = !0;
    },
    promise: (async () => {
      for (let u = 0; u < r; u++) {
        if (a)
          return new Promise(() => {
          });
        try {
          return await o();
        } catch {
          continue;
        }
      }
      if (!a)
        throw `Didn't recieve ${t.join(" or ")} in time.`;
      return new Promise(() => {
      });
    })()
  };
}
function na() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: r, promise: i } = ta({
      message: "TOLGEE_READY",
      recievingMessage: ["TOLGEE_PLUGIN_READY", "TOLGEE_PLUGIN_UPDATED"],
      data: n,
      attempts: 4
    });
    return e = r, i;
  }
  return {
    update: t
  };
}
const ra = "tolgee-in-context-tools.umd.min.js", ia = "@tolgee/in-context-tools", aa = "InContextTools", oa = "https://cdn.jsdelivr.net/npm";
function sa(e) {
  return new Promise((t, n) => {
    const r = document.createElement("script");
    r.src = e, r.addEventListener("load", () => t()), r.addEventListener("error", (i) => n(i.error)), document.head.appendChild(r);
  });
}
let Ct = null;
function la(e) {
  return Ct || (Ct = sa(
    `${oa}/@tolgee/web@${e}/dist/${ra}`
  ).then(() => window[ia][aa])), Ct;
}
const zn = "__tolgee_apiKey", qn = "__tolgee_apiUrl";
function gn() {
  const e = sessionStorage.getItem(zn) || void 0, t = sessionStorage.getItem(qn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function ua() {
  sessionStorage.removeItem(zn), sessionStorage.removeItem(qn);
}
function ca(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Wn = () => (e) => e;
const da = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
da() && (Wn = () => (e) => {
  const t = na(), n = () => ({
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
  }), r = async () => {
    const a = await la(
      "prerelease"
    );
    return (o) => {
      const l = gn();
      return o.addPlugin(a({ credentials: l })), o;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && ca(() => {
      t.update(n()).catch(ua);
    });
  }), gn() && r().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const fa = (e, t, n, r) => {
  var i = r, { signal: a } = i, o = Mn(i, ["signal"]);
  const l = new AbortController();
  return new Promise((u, s) => {
    const c = e(t, Fe({ signal: l.signal }, o));
    let d = !1;
    function f(m) {
      !d && u(m), d = !0;
    }
    function p(m) {
      !d && s(m), d = !0;
    }
    function E() {
      const m = new Error(`TIMEOUT: ${t}`);
      l.abort(m), p(m);
    }
    if (a && a.addEventListener("abort", E), n !== void 0) {
      const m = setTimeout(E, n);
      c.finally(() => clearTimeout(m));
    }
    c.catch(p).then(f);
  });
};
function pn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const ha = ({ namespace: e, language: t, prefix: n }) => e ? `${pn(n)}/${e}/${t}.json` : `${pn(n)}/${t}.json`;
function ga(e) {
  return e.json();
}
const mn = {
  prefix: "/i18n",
  getPath: ha,
  getData: ga,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function pa(e) {
  const t = xi(Fe(Fe({}, mn), e), {
    headers: Fe(Fe({}, mn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: r,
    getData: i,
    headers: a,
    timeout: o,
    fallbackOnFail: l
  } = t, u = Mn(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: s, language: c, fetch: d }) {
      const f = r({
        namespace: s,
        language: c,
        prefix: n
      });
      try {
        const p = await fa(d, f, o, Fe({
          headers: a
        }, u));
        if (!p.ok)
          throw new Error(`${p.url} ${p.status}`);
        return await i(p);
      } catch (p) {
        if (l)
          return;
        throw p;
      }
    }
  };
}
const ma = (e) => (t, n) => (n.addBackend(pa(e)), t);
function va() {
  return Vi().use(Wn());
}
const ba = () => (e) => e;
Q({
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
    const t = Kt("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = I(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const i = n.value.getRequiredRecords(e.language).map(({ namespace: a, language: o }) => a ? `${a}:${o}` : o).filter((a) => {
          var o;
          return !(!((o = e.staticData) === null || o === void 0) && o[a]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${i.map((a) => `"${a}"`).join(", ")}`);
      }
    }
    Jt(() => {
      t.value.isInitialRender = !1;
    });
    const r = te(!n.value.isLoaded());
    return Ir(() => {
      n.value.run().finally(() => {
        r.value = !1;
      });
    }), On(() => {
      n.value.stop();
    }), { isLoading: r };
  },
  render() {
    var e, t, n, r;
    return this.isLoading ? ((r = (n = this.$slots).fallback) === null || r === void 0 ? void 0 : r.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Xn = (e) => {
  const t = Fn(e), n = Kt("tolgeeContext"), r = I(() => n.value.tolgee);
  if (!r.value)
    throw new Error("Tolgee instance not provided");
  const i = te(u()), a = r.value.onNsUpdate(() => {
    i.value = u(), o.value = !r.value.isLoaded(t);
  });
  a.subscribeNs(t), r.value.addActiveNs(t), On(() => {
    a == null || a.unsubscribe(), r.value.removeActiveNs(t);
  });
  const o = te(!r.value.isLoaded(t)), l = (s) => {
    a.subscribeNs(s);
  };
  function u() {
    return (s) => {
      var c;
      const d = (c = s.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return l(d), r.value.t(Object.assign(Object.assign({}, s), { ns: d }));
    };
  }
  return { t: i, isLoading: o };
};
Q({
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
    const { t: e } = Xn();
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
const Xe = (e) => {
  const { t, isLoading: n } = Xn(e);
  return { t: I(() => (...i) => {
    const a = at(...i);
    return t.value(a);
  }), isLoading: n };
}, _a = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const r = !!(t != null && t.enableSSR), i = te({
      tolgee: n,
      isInitialRender: r
    });
    if (e.provide("tolgeeContext", i), r) {
      const a = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...l) => {
        const u = at(...l);
        return n.t(Object.assign({}, u));
      } }), o = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...l) => {
        const u = at(...l);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      i.value.tolgee = o(), Le(() => i.value.isInitialRender, (l) => {
        l || (i.value.tolgee = a());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...a) => i.value.tolgee.t(...a), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, ya = ["disabled", "aria-label"], wa = {
  key: 0,
  class: "gs-copy-button__label"
}, Ea = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, xa = 2e3, Ta = /* @__PURE__ */ Q({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: i } = Xe(), a = te("idle");
    let o, l = !1;
    const u = I(() => n.disabled || n.text === ""), s = I(() => !n.label), c = I(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = I(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(E) {
      a.value = E, clearTimeout(o), o = setTimeout(() => a.value = "idle", xa);
    }
    async function p() {
      var E;
      if (!u.value) {
        try {
          if (!((E = navigator.clipboard) != null && E.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (m) {
          if (l) return;
          f("failed"), r("error", m);
          return;
        }
        l || (f("copied"), r("copied"));
      }
    }
    return Pn(() => {
      l = !0, clearTimeout(o);
    }), (E, m) => (N(), O("button", {
      type: "button",
      class: ie([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": s.value }
      ]),
      disabled: u.value,
      "aria-label": s.value ? J(i)("copy") : void 0,
      onClick: p
    }, [
      X(J(Pe), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: $(() => [
          be(z(d.value), 1)
        ]),
        _: 1
      }),
      s.value ? Y("", !0) : (N(), O("span", wa, [
        (N(!0), O(me, null, _e(c.value, (T, g) => (N(), O("span", {
          key: g,
          class: ie([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": g === a.value }
          ])
        }, z(T), 3))), 128))
      ])),
      H("span", Ea, z(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, ya));
  }
}), Zn = /* @__PURE__ */ oe(Ta, [["__scopeId", "data-v-cca9e044"]]), Na = { class: "gs-code-block__header" }, Ca = {
  key: 0,
  class: "gs-code-block__title"
}, Aa = { class: "gs-code-block__pre" }, Sa = /* @__PURE__ */ Q({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Xe();
    return (r, i) => (N(), O("div", {
      class: ie(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      H("div", Na, [
        t.title ? (N(), O("span", Ca, z(t.title), 1)) : Y("", !0),
        X(Zn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: J(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (a) => r.$emit("copied")),
          onError: i[1] || (i[1] = (a) => r.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      H("pre", Aa, [
        H("code", null, z(t.code), 1)
      ])
    ], 2));
  }
}), La = /* @__PURE__ */ oe(Sa, [["__scopeId", "data-v-0e5a9a88"]]), Oa = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Pa = {
  key: 0,
  class: "gs-color-picker-label"
}, Ba = /* @__PURE__ */ Q({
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
    const n = e, r = t, { t: i } = Xe(), a = I(() => n.placeholder ?? i.value("select_a_color")), o = I(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = I(
      () => n.modelValue ? i.value("color_picker_open", { color: n.modelValue }) : i.value("color_picker_open_empty")
    ), u = I(
      () => n.label ? i.value("color_picker_for", { label: n.label }) : i.value("color_picker")
    ), s = te(!1);
    function c() {
      n.disabled || (s.value = !0);
    }
    function d(f) {
      var p;
      r("update:modelValue", ""), (p = f.currentTarget.closest(".gs-color-picker")) == null || p.focus();
    }
    return (f, p) => (N(), ne(J(kn), {
      modelValue: s.value,
      "onUpdate:modelValue": p[3] || (p[3] = (E) => s.value = E),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: $(({ props: E }) => [
        H("div", Ce({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, E, {
          onClick: p[1] || (p[1] = Me(() => {
          }, ["stop"])),
          onKeydown: [
            Ue(Me(c, ["prevent"]), ["enter"]),
            Ue(Me(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (N(), O("label", Pa, z(e.label), 1)) : Y("", !0),
          X(J(Xr), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": p[0] || (p[0] = (m) => r("update:modelValue", m))
          }, ct({
            prepend: $(() => [
              H("div", {
                style: ge({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: $(() => [
                X(J(Pe), {
                  "aria-label": J(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Me(d, ["stop"]),
                  onKeydown: [
                    Ue(Me(d, ["prevent", "stop"]), ["enter"]),
                    Ue(Me(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Oa)
      ]),
      default: $(() => [
        X(J(zr), null, {
          default: $(() => [
            X(J(qr), { class: "pa-0" }, {
              default: $(() => [
                X(J(Wr), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: o.value,
                  "onUpdate:modelValue": p[2] || (p[2] = (E) => r("update:modelValue", E))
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
}), ka = /* @__PURE__ */ oe(Ba, [["__scopeId", "data-v-3fb49d05"]]), Ia = {
  key: 0,
  class: "gs-amount-picker__header"
}, Ra = {
  key: 0,
  class: "gs-amount-picker__label"
}, Ha = ["aria-label"], Da = ["aria-pressed", "disabled", "onClick"], Ma = ["aria-pressed", "aria-label", "disabled"], Fa = {
  key: 1,
  class: "gs-amount-picker__result"
}, Ua = {
  key: 2,
  class: "gs-amount-picker__empty"
}, $a = { class: "gs-amount-picker__field" }, Ga = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], Va = {
  key: 0,
  class: "gs-amount-picker__unit"
}, ja = {
  key: 1,
  class: "gs-amount-picker__aside"
}, za = /* @__PURE__ */ Q({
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
  emits: ["update:modelValue", "select"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: i } = Xe(), a = (L) => n.presets.some((U) => U.value === L), o = te(n.modelValue > 0 && !a(n.modelValue)), l = I(() => n.otherLabel ?? i.value("amount_picker_other")), u = I(() => n.emptyText ?? i.value("amount_picker_empty")), s = I(() => !o.value && n.modelValue > 0), c = I(() => !o.value && n.modelValue <= 0);
    function d(L) {
      return !o.value && L.value === n.modelValue;
    }
    function f(L) {
      if (n.disabled) return;
      M = !0;
      const U = d(L);
      o.value = !1, x = !1, b = !1, g.value = !1;
      const j = U ? 0 : L.value;
      r("update:modelValue", j), j > 0 && r("select", { source: "preset", value: j });
    }
    const p = te(null), E = te(n.modelValue > 0 ? String(n.modelValue) : ""), m = te(null), T = (L) => {
      const U = L === "" ? 0 : Number(L);
      return Number.isNaN(U) ? 0 : U;
    }, g = te(!1);
    function y(L) {
      E.value = L, g.value = !1;
    }
    Le(g, (L, U) => {
      U && !L && Ye(() => {
        var j;
        return (j = m.value) == null ? void 0 : j.validate();
      });
    });
    const h = I(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !g.value || i.value("amount_picker_unreadable"),
        (L) => L >= n.min || i.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (L) => n.max === void 0 || L <= n.max || i.value("rules.max_value", { limit: n.max })
      ]
    ), w = I(() => T(E.value));
    let x = !1, b = !1, A = !1, D = !1, M = !1;
    Le(
      () => n.modelValue,
      (L) => {
        if (o.value && document.activeElement === p.value) {
          x || (A = !0);
          return;
        }
        Z(L);
      }
    );
    function Z(L) {
      x = !1, b = !1, A = !1, g.value = !1, o.value = L > 0 && !a(L), T(E.value) !== L && y(L > 0 ? String(L) : "");
    }
    Le(
      () => n.presets.map((L) => L.value).join(","),
      () => {
        const L = n.modelValue;
        L <= 0 || b || (o.value = !a(L));
      }
    );
    async function q() {
      var L;
      if (!n.disabled) {
        if (M = !0, x = !1, g.value = !1, o.value) {
          b = !1, o.value = !1, y(""), r("update:modelValue", 0), await Ye(), n.modelValue > 0 && !a(n.modelValue) && (o.value = !0, y(String(n.modelValue)));
          return;
        }
        b = !0, o.value = !0, await Ye(), (L = p.value) == null || L.focus();
      }
    }
    function v(L) {
      if (n.disabled) return;
      const U = L.target, j = U.value;
      E.value = j, x = !0, b = !0, A = !1, g.value = U.validity.badInput;
      const ce = T(j);
      r("update:modelValue", C(ce) ? ce : 0);
    }
    function C(L) {
      return L >= n.min && (n.max === void 0 || L <= n.max);
    }
    async function S() {
      var j, ce;
      if (n.disabled || !x) return;
      x = !1;
      const L = n.modelValue;
      if (L <= 0) return void await ((j = m.value) == null ? void 0 : j.validate());
      T(E.value) !== L && (y(String(L)), await Ye());
      const U = await ((ce = m.value) == null ? void 0 : ce.validate());
      U != null && U.length || x || n.modelValue !== L || r("select", { source: "custom", value: L });
    }
    let P = !1;
    function F() {
      D = document.activeElement === p.value, M = !1, P = !1, D && window.addEventListener("pointerup", () => P = !0, { once: !0 });
    }
    function se() {
      if (x) return void S();
      if (A) return Z(n.modelValue);
      n.modelValue > 0 && T(E.value) !== n.modelValue && y(String(n.modelValue));
    }
    const he = te(null);
    let Ie = !1;
    function Re(L) {
      var ce;
      const U = L.relatedTarget;
      if (!D && U instanceof Node && ((ce = he.value) != null && ce.contains(U))) {
        Ie = !0, M = !1;
        return;
      }
      if (!D) return se();
      const j = () => setTimeout(() => {
        D = !1, M || se();
      });
      if (P) return void j();
      window.addEventListener("pointerup", j, { once: !0 });
    }
    function _t(L) {
      var j;
      if (!Ie) return;
      const U = L.relatedTarget;
      U instanceof Node && ((j = he.value) != null && j.contains(U)) || (Ie = !1, U !== p.value && (M || se()));
    }
    function yt() {
      D = !1;
    }
    function He(L) {
      document.activeElement === p.value && L.preventDefault();
    }
    return (L, U) => (N(), O("div", {
      class: ie(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || L.$slots["label-aside"] ? (N(), O("div", Ia, [
        e.label ? (N(), O("span", Ra, z(e.label), 1)) : Y("", !0),
        re(L.$slots, "label-aside", {}, void 0, !0)
      ])) : Y("", !0),
      H("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || J(i)("amount_picker_amount"),
        ref_key: "options",
        ref: he,
        style: ge({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onFocusout: _t,
        onPointerdown: F,
        onPointercancel: yt
      }, [
        (N(!0), O(me, null, _e(e.presets, (j) => (N(), O("button", {
          key: j.value,
          type: "button",
          class: ie([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(j) }
          ]),
          "aria-pressed": d(j),
          disabled: e.disabled,
          onClick: (ce) => f(j)
        }, [
          H("span", null, z(j.label), 1),
          re(L.$slots, "option", {
            preset: j,
            selected: d(j)
          }, void 0, !0)
        ], 10, Da))), 128)),
        H("button", {
          type: "button",
          class: ie(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: q
        }, [
          X(J(Pe), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          H("span", null, z(l.value), 1)
        ], 10, Ma)
      ], 44, Ha),
      s.value && L.$slots.result ? (N(), O("div", Fa, [
        re(L.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (N(), O("div", Ua, [
        re(L.$slots, "empty", {}, () => [
          be(z(u.value), 1)
        ], !0)
      ])) : o.value ? (N(), ne(J(Zr), {
        key: 3,
        ref_key: "field",
        ref: m,
        class: "gs-amount-picker__validator",
        "model-value": w.value,
        rules: h.value,
        "error-messages": g.value ? J(i)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: $(({ messagesId: j, isValid: ce }) => [
          H("div", $a, [
            H("input", {
              ref_key: "input",
              ref: p,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: E.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || J(i)("amount_picker_amount"),
              "aria-invalid": ce.value === !1 ? !0 : void 0,
              "aria-describedby": ce.value === !1 ? j.value : void 0,
              onInput: v,
              onKeydown: Ue(Me(S, ["prevent"]), ["enter"]),
              onBlur: Re,
              onWheel: He
            }, null, 40, Ga),
            e.unitLabel ? (N(), O("span", Va, z(e.unitLabel), 1)) : Y("", !0),
            L.$slots["field-aside"] ? (N(), O("div", ja, [
              re(L.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : Y("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : Y("", !0)
    ], 2));
  }
}), qa = /* @__PURE__ */ oe(za, [["__scopeId", "data-v-e8165646"]]), Wa = ["src", "alt"], Xa = { class: "gs-media-card__title-row" }, Za = {
  key: 0,
  class: "gs-media-card__title-action"
}, Ya = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Ka = {
  key: 0,
  class: "gs-media-card__body"
}, Ja = {
  key: 0,
  class: "gs-media-card__footer"
}, Qa = /* @__PURE__ */ Q({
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
    return (t, n) => (N(), O("article", {
      class: ie(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      H("div", {
        class: "gs-media-card__band",
        style: ge({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (N(), O("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Wa)) : Y("", !0),
        H("div", Xa, [
          (N(), ne(ut(e.titleTag), { class: "gs-media-card__title" }, {
            default: $(() => [
              be(z(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (N(), O("div", Za, [
            re(t.$slots, "title-action", {}, void 0, !0)
          ])) : Y("", !0)
        ]),
        t.$slots["media-extra"] ? (N(), O("div", Ya, [
          re(t.$slots, "media-extra", {}, void 0, !0)
        ])) : Y("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (N(), O("div", Ka, [
        re(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (N(), O("div", Ja, [
          re(t.$slots, "footer", {}, void 0, !0)
        ])) : Y("", !0)
      ])) : Y("", !0)
    ], 2));
  }
}), eo = /* @__PURE__ */ oe(Qa, [["__scopeId", "data-v-a78d424a"]]), to = { class: "gs-calendar__header" }, no = { class: "gs-calendar__body" }, ro = 10, io = 5, ao = /* @__PURE__ */ Q({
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
    const n = e, r = t;
    function i(v, C) {
      if (!v) return;
      const S = typeof v == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v) : null, P = S ? new Date(+S[1], +S[2] - 1, +S[3]) : new Date(v);
      if (!Number.isNaN(P.getTime()))
        return C === "start" ? new Date(P.getFullYear(), P.getMonth(), P.getDate()) : new Date(P.getFullYear(), P.getMonth(), P.getDate(), 23, 59, 59, 999);
    }
    const a = I(() => i(n.min, "start")), o = I(() => i(n.max, "end")), l = I(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = I(() => {
      const [v] = l.value, C = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const S = [];
      for (const P = new Date(v); P <= C; P.setDate(P.getDate() + 1))
        S.push(new Date(P.getFullYear(), P.getMonth(), P.getDate()));
      return S;
    });
    function s() {
      const v = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && v < a.value ? a.value : o.value && v > o.value ? o.value : v;
    }
    const c = te(s().getMonth()), d = te(s().getFullYear()), f = te("days"), p = I(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), E = (/* @__PURE__ */ new Date()).getFullYear(), m = I(() => a.value ?? new Date(E - ro, 0, 1)), T = I(() => o.value ?? new Date(E + io, 11, 31)), g = I(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), y = I(
      () => !o.value || new Date(d.value, c.value + 1, 1) <= o.value
    );
    function h(v, C) {
      if (!n.allowedDates) return !0;
      for (const S = new Date(v); S <= C; S.setDate(S.getDate() + 1))
        if (n.allowedDates(new Date(S))) return !0;
      return !1;
    }
    const w = (v) => h(new Date(d.value, v, 1), new Date(d.value, v + 1, 0)), x = (v) => h(new Date(v, 0, 1), new Date(v, 11, 31));
    function b(v) {
      f.value = f.value === v ? "days" : v;
    }
    function A(v) {
      const C = new Date(d.value, c.value + v, 1);
      c.value = C.getMonth(), d.value = C.getFullYear();
    }
    function D(v) {
      c.value = v, f.value = "days";
    }
    function M(v) {
      d.value = v, f.value = "days";
    }
    function Z(v) {
      v.stopPropagation();
    }
    function q(v) {
      const C = [].concat(v).map((P) => new Date(P));
      if (!n.range) {
        C[0] && r("update:modelValue", C[0]);
        return;
      }
      const [S] = l.value;
      if (!C.length && l.value.length === 1 && S) {
        const P = new Date(S.getFullYear(), S.getMonth(), S.getDate(), 23, 59, 59, 999);
        r("update:modelValue", [S, P]);
      } else r("update:modelValue", C);
    }
    return (v, C) => (N(), ne(ii, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ue(Z, ["enter"])
    }, {
      default: $(() => [
        H("div", to, [
          X(Ke, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: C[0] || (C[0] = (S) => b("months"))
          }, {
            default: $(() => [
              be(z(p.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          X(Ke, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: C[1] || (C[1] = (S) => b("years"))
          }, {
            default: $(() => [
              be(z(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          X(ri),
          H("div", {
            class: ie(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            X(Ke, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !g.value,
              onClick: C[2] || (C[2] = (S) => A(-1))
            }, null, 8, ["disabled"]),
            X(Ke, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !y.value,
              onClick: C[3] || (C[3] = (S) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        H("div", no, [
          f.value === "months" ? (N(), ne(ei, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: o.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": D
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (N(), ne(ti, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: T.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": M
          }, null, 8, ["model-value", "min", "max"])) : (N(), ne(ni, {
            key: 2,
            "model-value": u.value,
            month: c.value,
            year: d.value,
            min: a.value,
            max: o.value,
            multiple: e.range ? "range" : !1,
            "allowed-dates": e.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": q,
            "onUpdate:month": C[4] || (C[4] = (S) => c.value = S),
            "onUpdate:year": C[5] || (C[5] = (S) => d.value = S)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Yn = /* @__PURE__ */ oe(ao, [["__scopeId", "data-v-8259688d"]]), oo = ["aria-busy"], so = { class: "gs-filter__title" }, lo = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], uo = { class: "gs-filter__title" }, vn = 48, co = /* @__PURE__ */ Q({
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
    const n = e, r = t;
    function i(h, w) {
      if (h.date) return c(h, w.currentTarget);
      h.value !== n.modelValue && r("update:modelValue", h.value);
    }
    const a = te(null), o = te(), l = te(null), u = I(() => n.categories.some((h) => h.date)), s = I({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, w) {
      o.value = w, l.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    Le(a, (h, w) => {
      var x, b;
      h || !w || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((b = o.value) == null || b.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const w = a.value;
      !w || !h || (l.value = h, !(w.date === "range" && (!Array.isArray(h) || h.length < 2)) && (r("update:date", h), w.value !== n.modelValue && r("update:modelValue", w.value), a.value = null));
    }
    const f = I(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), p = te(null), E = te(!1), m = te(!1);
    function T() {
      const h = p.value;
      h && (E.value = h.scrollLeft > 1, m.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function g(h) {
      var D, M;
      const w = p.value, x = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !x) return;
      const b = x.offsetLeft, A = b + x.offsetWidth;
      b < w.scrollLeft ? (D = w.scrollTo) == null || D.call(w, { left: b - vn, behavior: h }) : A > w.scrollLeft + w.clientWidth && ((M = w.scrollTo) == null || M.call(w, { left: A + vn - w.clientWidth, behavior: h }));
    }
    let y;
    return Jt(() => {
      g("auto"), T(), typeof ResizeObserver < "u" && p.value && (y = new ResizeObserver(T), y.observe(p.value));
    }), Pn(() => y == null ? void 0 : y.disconnect()), Le(
      () => n.modelValue,
      () => g("smooth"),
      { flush: "post" }
    ), Le(() => n.categories, T, { flush: "post" }), Le(
      () => n.loading,
      () => {
        g("auto"), T();
      },
      { flush: "post" }
    ), (h, w) => (N(), O("div", {
      ref_key: "root",
      ref: p,
      class: ie([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": E.value,
          "gs-filter--fade-end": m.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: T
    }, [
      e.loading ? (N(!0), O(me, { key: 0 }, _e(f.value, (x) => (N(), O("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        re(h.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        H("span", so, z(x.title), 1)
      ]))), 128)) : (N(!0), O(me, { key: 1 }, _e(e.categories, (x) => {
        var b;
        return N(), O("button", {
          key: x.value,
          type: "button",
          class: ie([
            "gs-filter__option",
            { "gs-filter__option--active": x.value === e.modelValue }
          ]),
          style: ge(
            x.activeColor ? { "--gs-filter-active-bg": x.activeColor } : void 0
          ),
          disabled: x.disabled,
          "aria-pressed": x.value === e.modelValue,
          "aria-haspopup": x.date ? "dialog" : void 0,
          "aria-expanded": x.date ? ((b = a.value) == null ? void 0 : b.value) === x.value : void 0,
          onClick: (A) => i(x, A)
        }, [
          re(h.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (N(), ne(Qt, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Y("", !0)
          ], !0),
          H("span", uo, z(x.title), 1)
        ], 14, lo);
      }), 128)),
      u.value ? (N(), ne(In, {
        key: 2,
        modelValue: s.value,
        "onUpdate:modelValue": w[0] || (w[0] = (x) => s.value = x),
        target: o.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: $(() => {
          var x;
          return [
            X(Yn, {
              "model-value": l.value,
              range: ((x = a.value) == null ? void 0 : x.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : Y("", !0)
    ], 42, oo));
  }
}), fo = /* @__PURE__ */ oe(co, [["__scopeId", "data-v-44304118"]]), ho = Q({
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
}), go = { class: "gs-tabs" }, po = ["disabled", "onClick"];
function mo(e, t, n, r, i, a) {
  return N(), O("div", go, [
    (N(!0), O(me, null, _e(e.tabs, (o, l) => (N(), O("button", {
      key: l,
      class: ie(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (u) => e.selectTab(o)
    }, z(o.label), 11, po))), 128))
  ]);
}
const vo = /* @__PURE__ */ oe(ho, [["render", mo], ["__scopeId", "data-v-b020e60d"]]), bo = ["src"], _o = /* @__PURE__ */ Q({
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
    const t = e, n = I(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), r = I(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
        case "soft-green":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), i = I(() => {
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
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (a, o) => (N(), O("div", {
      style: ge({
        backgroundColor: `${i.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: ie(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (N(), ne(Qt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: ge({ color: r.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (N(), O("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, bo)) : Y("", !0),
      H("span", {
        style: ge({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, z(e.label), 5)
    ], 6));
  }
}), yo = /* @__PURE__ */ oe(_o, [["__scopeId", "data-v-eda4cc64"]]), wo = /* @__PURE__ */ Q({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (N(), ne(ai, Ce({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ct({ _: 2 }, [
      _e(t.$slots, (r, i) => ({
        name: i,
        fn: $((a) => [
          re(t.$slots, i, Rr(Hr(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Eo = /* @__PURE__ */ oe(wo, [["__scopeId", "data-v-8b972813"]]), xo = /* @__PURE__ */ Q({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = I(() => {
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
    return (r, i) => (N(), O("hr", {
      style: ge({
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
}), To = /* @__PURE__ */ oe(xo, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var $e = 9e15, ke = 1e9, Mt = "0123456789abcdef", ot = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", st = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ft = {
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
  minE: -$e,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: $e,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Kn, Ne, R = !0, ft = "[DecimalError] ", Be = ft + "Invalid argument: ", Jn = ft + "Precision limit exceeded", Qn = ft + "crypto unavailable", er = "[object Decimal]", ue = Math.floor, ae = Math.pow, No = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Co = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Ao = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, tr = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ye = 1e7, k = 7, So = 9007199254740991, Lo = ot.length - 1, Ut = st.length - 1, _ = { toStringTag: er };
_.absoluteValue = _.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), B(e);
};
_.ceil = function() {
  return B(new this.constructor(this), this.e + 1, 2);
};
_.clampedTo = _.clamp = function(e, t) {
  var n, r = this, i = r.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(Be + t);
  return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r);
};
_.comparedTo = _.cmp = function(e) {
  var t, n, r, i, a = this, o = a.d, l = (e = new a.constructor(e)).d, u = a.s, s = e.s;
  if (!o || !l)
    return !u || !s ? NaN : u !== s ? u : o === l ? 0 : !o ^ u < 0 ? 1 : -1;
  if (!o[0] || !l[0]) return o[0] ? u : l[0] ? -s : 0;
  if (u !== s) return u;
  if (a.e !== e.e) return a.e > e.e ^ u < 0 ? 1 : -1;
  for (r = o.length, i = l.length, t = 0, n = r < i ? r : i; t < n; ++t)
    if (o[t] !== l[t]) return o[t] > l[t] ^ u < 0 ? 1 : -1;
  return r === i ? 0 : r > i ^ u < 0 ? 1 : -1;
};
_.cosine = _.cos = function() {
  var e, t, n = this, r = n.constructor;
  return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + k, r.rounding = 1, n = Oo(r, or(r, n)), r.precision = e, r.rounding = t, B(Ne == 2 || Ne == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN);
};
_.cubeRoot = _.cbrt = function() {
  var e, t, n, r, i, a, o, l, u, s, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (R = !1, a = c.s * ae(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = le(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = ae(n, 1 / 3), e = ue((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new d(n), r.s = c.s) : r = new d(a.toString()), o = (e = d.precision) + 3; ; )
    if (l = r, u = l.times(l).times(l), s = u.plus(c), r = K(s.plus(c).times(l), s.plus(u), o + 2, 1), le(l.d).slice(0, o) === (n = le(r.d)).slice(0, o))
      if (n = n.slice(o - 3, o + 1), n == "9999" || !i && n == "4999") {
        if (!i && (B(l, e + 1, 0), l.times(l).times(l).eq(c))) {
          r = l;
          break;
        }
        o += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (B(r, e + 1, 1), t = !r.times(r).times(r).eq(c));
        break;
      }
  return R = !0, B(r, e, d.rounding, t);
};
_.decimalPlaces = _.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ue(this.e / k)) * k, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
_.dividedBy = _.div = function(e) {
  return K(this, new this.constructor(e));
};
_.dividedToIntegerBy = _.divToInt = function(e) {
  var t = this, n = t.constructor;
  return B(K(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
_.equals = _.eq = function(e) {
  return this.cmp(e) === 0;
};
_.floor = function() {
  return B(new this.constructor(this), this.e + 1, 3);
};
_.greaterThan = _.gt = function(e) {
  return this.cmp(e) > 0;
};
_.greaterThanOrEqualTo = _.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
_.hyperbolicCosine = _.cosh = function() {
  var e, t, n, r, i, a = this, o = a.constructor, l = new o(1);
  if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / gt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = Ge(o, 1, a.times(t), new o(1), !0);
  for (var u, s = e, c = new o(8); s--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return B(a, o.precision = n, o.rounding = r, !0);
};
_.hyperbolicSine = _.sinh = function() {
  var e, t, n, r, i = this, a = i.constructor;
  if (!i.isFinite() || i.isZero()) return new a(i);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 3)
    i = Ge(a, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / gt(5, e)), i = Ge(a, 2, i, i, !0);
    for (var o, l = new a(5), u = new a(16), s = new a(20); e--; )
      o = i.times(i), i = i.times(l.plus(o.times(u.times(o).plus(s))));
  }
  return a.precision = t, a.rounding = n, B(i, t, n, !0);
};
_.hyperbolicTangent = _.tanh = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, K(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s);
};
_.inverseCosine = _.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? we(t, r, i) : new t(0) : new t(NaN) : e.isZero() ? we(t, r + 4, i).times(0.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2));
};
_.inverseHyperbolicCosine = _.acosh = function() {
  var e, t, n = this, r = n.constructor;
  return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, R = !1, n = n.times(n).minus(1).sqrt().plus(n), R = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n);
};
_.inverseHyperbolicSine = _.asinh = function() {
  var e, t, n = this, r = n.constructor;
  return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, R = !1, n = n.times(n).plus(1).sqrt().plus(n), R = !0, r.precision = e, r.rounding = t, n.ln());
};
_.inverseHyperbolicTangent = _.atanh = function() {
  var e, t, n, r, i = this, a = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? B(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = K(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(0.5))) : new a(NaN);
};
_.inverseSine = _.asin = function() {
  var e, t, n, r, i = this, a = i.constructor;
  return i.isZero() ? new a(i) : (t = i.abs().cmp(1), n = a.precision, r = a.rounding, t !== -1 ? t === 0 ? (e = we(a, n + 4, r).times(0.5), e.s = i.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = r, i.times(2)));
};
_.inverseTangent = _.atan = function() {
  var e, t, n, r, i, a, o, l, u, s = this, c = s.constructor, d = c.precision, f = c.rounding;
  if (s.isFinite()) {
    if (s.isZero())
      return new c(s);
    if (s.abs().eq(1) && d + 4 <= Ut)
      return o = we(c, d + 4, f).times(0.25), o.s = s.s, o;
  } else {
    if (!s.s) return new c(NaN);
    if (d + 4 <= Ut)
      return o = we(c, d + 4, f).times(0.5), o.s = s.s, o;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / k + 2 | 0), e = n; e; --e) s = s.div(s.times(s).plus(1).sqrt().plus(1));
  for (R = !1, t = Math.ceil(l / k), r = 1, u = s.times(s), o = new c(s), i = s; e !== -1; )
    if (i = i.times(u), a = o.minus(i.div(r += 2)), i = i.times(u), o = a.plus(i.div(r += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === a.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), R = !0, B(o, c.precision = d, c.rounding = f, !0);
};
_.isFinite = function() {
  return !!this.d;
};
_.isInteger = _.isInt = function() {
  return !!this.d && ue(this.e / k) > this.d.length - 2;
};
_.isNaN = function() {
  return !this.s;
};
_.isNegative = _.isNeg = function() {
  return this.s < 0;
};
_.isPositive = _.isPos = function() {
  return this.s > 0;
};
_.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
_.lessThan = _.lt = function(e) {
  return this.cmp(e) < 0;
};
_.lessThanOrEqualTo = _.lte = function(e) {
  return this.cmp(e) < 1;
};
_.logarithm = _.log = function(e) {
  var t, n, r, i, a, o, l, u, s = this, c = s.constructor, d = c.precision, f = c.rounding, p = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = s.d, s.s < 0 || !n || !n[0] || s.eq(1))
    return new c(n && !n[0] ? -1 / 0 : s.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      a = !0;
    else {
      for (i = n[0]; i % 10 === 0; ) i /= 10;
      a = i !== 1;
    }
  if (R = !1, l = d + p, o = Oe(s, l), r = t ? lt(c, l + 10) : Oe(e, l), u = K(o, r, l, 1), We(u.d, i = d, f))
    do
      if (l += 10, o = Oe(s, l), r = t ? lt(c, l + 10) : Oe(e, l), u = K(o, r, l, 1), !a) {
        +le(u.d).slice(i + 1, i + 15) + 1 == 1e14 && (u = B(u, d + 1, 0));
        break;
      }
    while (We(u.d, i += 10, f));
  return R = !0, B(u, d, f);
};
_.minus = _.sub = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, p = this, E = p.constructor;
  if (e = new E(e), !p.d || !e.d)
    return !p.s || !e.s ? e = new E(NaN) : p.d ? e.s = -e.s : e = new E(e.d || p.s !== e.s ? p : NaN), e;
  if (p.s != e.s)
    return e.s = -e.s, p.plus(e);
  if (s = p.d, f = e.d, l = E.precision, u = E.rounding, !s[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (s[0]) e = new E(p);
    else return new E(u === 3 ? -0 : 0);
    return R ? B(e, l, u) : e;
  }
  if (n = ue(e.e / k), c = ue(p.e / k), s = s.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = s, a = -a, o = f.length) : (t = f, n = c, o = s.length), r = Math.max(Math.ceil(l / k), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--; ) t.push(0);
    t.reverse();
  } else {
    for (r = s.length, o = f.length, d = r < o, d && (o = r), r = 0; r < o; r++)
      if (s[r] != f[r]) {
        d = s[r] < f[r];
        break;
      }
    a = 0;
  }
  for (d && (t = s, s = f, f = t, e.s = -e.s), o = s.length, r = f.length - o; r > 0; --r) s[o++] = 0;
  for (r = f.length; r > a; ) {
    if (s[--r] < f[r]) {
      for (i = r; i && s[--i] === 0; ) s[i] = ye - 1;
      --s[i], s[r] += ye;
    }
    s[r] -= f[r];
  }
  for (; s[--o] === 0; ) s.pop();
  for (; s[0] === 0; s.shift()) --n;
  return s[0] ? (e.d = s, e.e = ht(s, n), R ? B(e, l, u) : e) : new E(u === 3 ? -0 : 0);
};
_.modulo = _.mod = function(e) {
  var t, n = this, r = n.constructor;
  return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? B(new r(n), r.precision, r.rounding) : (R = !1, r.modulo == 9 ? (t = K(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = K(n, e, 0, r.modulo, 1), t = t.times(e), R = !0, n.minus(t));
};
_.naturalExponential = _.exp = function() {
  return $t(this);
};
_.naturalLogarithm = _.ln = function() {
  return Oe(this);
};
_.negated = _.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, B(e);
};
_.plus = _.add = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (s = d.d, c = e.d, l = f.precision, u = f.rounding, !s[0] || !c[0])
    return c[0] || (e = new f(d)), R ? B(e, l, u) : e;
  if (a = ue(d.e / k), r = ue(e.e / k), s = s.slice(), i = a - r, i) {
    for (i < 0 ? (n = s, i = -i, o = c.length) : (n = c, r = a, o = s.length), a = Math.ceil(l / k), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (o = s.length, i = c.length, o - i < 0 && (i = o, n = c, c = s, s = n), t = 0; i; )
    t = (s[--i] = s[i] + c[i] + t) / ye | 0, s[i] %= ye;
  for (t && (s.unshift(t), ++r), o = s.length; s[--o] == 0; ) s.pop();
  return e.d = s, e.e = ht(s, r), R ? B(e, l, u) : e;
};
_.precision = _.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Be + e);
  return n.d ? (t = nr(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
_.round = function() {
  var e = this, t = e.constructor;
  return B(new t(e), e.e + 1, t.rounding);
};
_.sine = _.sin = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + k, r.rounding = 1, n = Bo(r, or(r, n)), r.precision = e, r.rounding = t, B(Ne > 2 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
_.squareRoot = _.sqrt = function() {
  var e, t, n, r, i, a, o = this, l = o.d, u = o.e, s = o.s, c = o.constructor;
  if (s !== 1 || !l || !l[0])
    return new c(!s || s < 0 && (!l || l[0]) ? NaN : l ? o : 1 / 0);
  for (R = !1, s = Math.sqrt(+o), s == 0 || s == 1 / 0 ? (t = le(l), (t.length + u) % 2 == 0 && (t += "0"), s = Math.sqrt(t), u = ue((u + 1) / 2) - (u < 0 || u % 2), s == 1 / 0 ? t = "5e" + u : (t = s.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), r = new c(t)) : r = new c(s.toString()), n = (u = c.precision) + 3; ; )
    if (a = r, r = a.plus(K(o, a, n + 2, 1)).times(0.5), le(a.d).slice(0, n) === (t = le(r.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (B(a, u + 1, 0), a.times(a).eq(o))) {
          r = a;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (B(r, u + 1, 1), e = !r.times(r).eq(o));
        break;
      }
  return R = !0, B(r, u, c.rounding, e);
};
_.tangent = _.tan = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = K(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, B(Ne == 2 || Ne == 4 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
_.times = _.mul = function(e) {
  var t, n, r, i, a, o, l, u, s, c = this, d = c.constructor, f = c.d, p = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !p || !p[0])
    return new d(!e.s || f && !f[0] && !p || p && !p[0] && !f ? NaN : !f || !p ? e.s / 0 : e.s * 0);
  for (n = ue(c.e / k) + ue(e.e / k), u = f.length, s = p.length, u < s && (a = f, f = p, p = a, o = u, u = s, s = o), a = [], o = u + s, r = o; r--; ) a.push(0);
  for (r = s; --r >= 0; ) {
    for (t = 0, i = u + r; i > r; )
      l = a[i] + p[r] * f[i - r - 1] + t, a[i--] = l % ye | 0, t = l / ye | 0;
    a[i] = (a[i] + t) % ye | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = ht(a, n), R ? B(e, d.precision, d.rounding) : e;
};
_.toBinary = function(e, t) {
  return en(this, 2, e, t);
};
_.toDecimalPlaces = _.toDP = function(e, t) {
  var n = this, r = n.constructor;
  return n = new r(n), e === void 0 ? n : (fe(e, 0, ke), t === void 0 ? t = r.rounding : fe(t, 0, 8), B(n, e + n.e + 1, t));
};
_.toExponential = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = Ee(r, !0) : (fe(e, 0, ke), t === void 0 ? t = i.rounding : fe(t, 0, 8), r = B(new i(r), e + 1, t), n = Ee(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
_.toFixed = function(e, t) {
  var n, r, i = this, a = i.constructor;
  return e === void 0 ? n = Ee(i) : (fe(e, 0, ke), t === void 0 ? t = a.rounding : fe(t, 0, 8), r = B(new a(i), e + i.e + 1, t), n = Ee(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
_.toFraction = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, p = this, E = p.d, m = p.constructor;
  if (!E) return new m(p);
  if (s = n = new m(1), r = u = new m(0), t = new m(r), a = t.e = nr(E) - p.e - 1, o = a % k, t.d[0] = ae(10, o < 0 ? k + o : o), e == null)
    e = a > 0 ? t : s;
  else {
    if (l = new m(e), !l.isInt() || l.lt(s)) throw Error(Be + l);
    e = l.gt(t) ? a > 0 ? t : s : l;
  }
  for (R = !1, l = new m(le(E)), c = m.precision, m.precision = a = E.length * k * 2; d = K(l, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1; )
    n = r, r = i, i = s, s = u.plus(d.times(i)), u = i, i = t, t = l.minus(d.times(i)), l = i;
  return i = K(e.minus(n), r, 0, 1, 1), u = u.plus(i.times(s)), n = n.plus(i.times(r)), u.s = s.s = p.s, f = K(s, r, a, 1).minus(p).abs().cmp(K(u, n, a, 1).minus(p).abs()) < 1 ? [s, r] : [u, n], m.precision = c, R = !0, f;
};
_.toHexadecimal = _.toHex = function(e, t) {
  return en(this, 16, e, t);
};
_.toNearest = function(e, t) {
  var n = this, r = n.constructor;
  if (n = new r(n), e == null) {
    if (!n.d) return n;
    e = new r(1), t = r.rounding;
  } else {
    if (e = new r(e), t === void 0 ? t = r.rounding : fe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (R = !1, n = K(n, e, 0, t, 1).times(e), R = !0, B(n)) : (e.s = n.s, n = e), n;
};
_.toNumber = function() {
  return +this;
};
_.toOctal = function(e, t) {
  return en(this, 8, e, t);
};
_.toPower = _.pow = function(e) {
  var t, n, r, i, a, o, l = this, u = l.constructor, s = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(ae(+l, s));
  if (l = new u(l), l.eq(1)) return l;
  if (r = u.precision, a = u.rounding, e.eq(1)) return B(l, r, a);
  if (t = ue(e.e / k), t >= e.d.length - 1 && (n = s < 0 ? -s : s) <= So)
    return i = rr(u, l, n, r), e.s < 0 ? new u(1).div(i) : B(i, r, a);
  if (o = l.s, o < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = o, l;
  }
  return n = ae(+l, s), t = n == 0 || !isFinite(n) ? ue(s * (Math.log("0." + le(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? o / 0 : 0) : (R = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), i = $t(e.times(Oe(l, r + n)), r), i.d && (i = B(i, r + 5, 1), We(i.d, r, a) && (t = r + 10, i = B($t(e.times(Oe(l, t + n)), t), t + 5, 1), +le(i.d).slice(r + 1, r + 15) + 1 == 1e14 && (i = B(i, r + 1, 0)))), i.s = o, R = !0, u.rounding = a, B(i, r, a));
};
_.toPrecision = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = Ee(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (fe(e, 1, ke), t === void 0 ? t = i.rounding : fe(t, 0, 8), r = B(new i(r), e, t), n = Ee(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
_.toSignificantDigits = _.toSD = function(e, t) {
  var n = this, r = n.constructor;
  return e === void 0 ? (e = r.precision, t = r.rounding) : (fe(e, 1, ke), t === void 0 ? t = r.rounding : fe(t, 0, 8)), B(new r(n), e, t);
};
_.toString = function() {
  var e = this, t = e.constructor, n = Ee(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
_.truncated = _.trunc = function() {
  return B(new this.constructor(this), this.e + 1, 1);
};
_.valueOf = _.toJSON = function() {
  var e = this, t = e.constructor, n = Ee(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function le(e) {
  var t, n, r, i = e.length - 1, a = "", o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      r = e[t] + "", n = k - r.length, n && (a += Se(n)), a += r;
    o = e[t], r = o + "", n = k - r.length, n && (a += Se(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
function fe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Be + e);
}
function We(e, t, n, r) {
  var i, a, o, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += k, i = 0) : (i = Math.ceil((t + 1) / k), t %= k), a = ae(10, k - t), l = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), o = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : o = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == ae(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[i + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), o = (r || n < 4) && l == 9999 || !r && n > 3 && l == 4999) : o = ((r || n < 4) && l + 1 == a || !r && n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == ae(10, t - 3) - 1, o;
}
function tt(e, t, n) {
  for (var r, i = [0], a, o = 0, l = e.length; o < l; ) {
    for (a = i.length; a--; ) i[a] *= t;
    for (i[0] += Mt.indexOf(e.charAt(o++)), r = 0; r < i.length; r++)
      i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
  }
  return i.reverse();
}
function Oo(e, t) {
  var n, r, i;
  if (t.isZero()) return t;
  r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / gt(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = Ge(e, 1, t.times(i), new e(1));
  for (var a = n; a--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var K = /* @__PURE__ */ function() {
  function e(r, i, a) {
    var o, l = 0, u = r.length;
    for (r = r.slice(); u--; )
      o = r[u] * i + l, r[u] = o % a | 0, l = o / a | 0;
    return l && r.unshift(l), r;
  }
  function t(r, i, a, o) {
    var l, u;
    if (a != o)
      u = a > o ? 1 : -1;
    else
      for (l = u = 0; l < a; l++)
        if (r[l] != i[l]) {
          u = r[l] > i[l] ? 1 : -1;
          break;
        }
    return u;
  }
  function n(r, i, a, o) {
    for (var l = 0; a--; )
      r[a] -= l, l = r[a] < i[a] ? 1 : 0, r[a] = l * o + r[a] - i[a];
    for (; !r[0] && r.length > 1; ) r.shift();
  }
  return function(r, i, a, o, l, u) {
    var s, c, d, f, p, E, m, T, g, y, h, w, x, b, A, D, M, Z, q, v, C = r.constructor, S = r.s == i.s ? 1 : -1, P = r.d, F = i.d;
    if (!P || !P[0] || !F || !F[0])
      return new C(
        // Return NaN if either NaN, or both Infinity or 0.
        !r.s || !i.s || (P ? F && P[0] == F[0] : !F) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          P && P[0] == 0 || !F ? S * 0 : S / 0
        )
      );
    for (u ? (p = 1, c = r.e - i.e) : (u = ye, p = k, c = ue(r.e / p) - ue(i.e / p)), q = F.length, M = P.length, g = new C(S), y = g.d = [], d = 0; F[d] == (P[d] || 0); d++) ;
    if (F[d] > (P[d] || 0) && c--, a == null ? (b = a = C.precision, o = C.rounding) : l ? b = a + (r.e - i.e) + 1 : b = a, b < 0)
      y.push(1), E = !0;
    else {
      if (b = b / p + 2 | 0, d = 0, q == 1) {
        for (f = 0, F = F[0], b++; (d < M || f) && b--; d++)
          A = f * u + (P[d] || 0), y[d] = A / F | 0, f = A % F | 0;
        E = f || d < M;
      } else {
        for (f = u / (F[0] + 1) | 0, f > 1 && (F = e(F, f, u), P = e(P, f, u), q = F.length, M = P.length), D = q, h = P.slice(0, q), w = h.length; w < q; ) h[w++] = 0;
        v = F.slice(), v.unshift(0), Z = F[0], F[1] >= u / 2 && ++Z;
        do
          f = 0, s = t(F, h, q, w), s < 0 ? (x = h[0], q != w && (x = x * u + (h[1] || 0)), f = x / Z | 0, f > 1 ? (f >= u && (f = u - 1), m = e(F, f, u), T = m.length, w = h.length, s = t(m, h, T, w), s == 1 && (f--, n(m, q < T ? v : F, T, u))) : (f == 0 && (s = f = 1), m = F.slice()), T = m.length, T < w && m.unshift(0), n(h, m, w, u), s == -1 && (w = h.length, s = t(F, h, q, w), s < 1 && (f++, n(h, q < w ? v : F, w, u))), w = h.length) : s === 0 && (f++, h = [0]), y[d++] = f, s && h[0] ? h[w++] = P[D] || 0 : (h = [P[D]], w = 1);
        while ((D++ < M || h[0] !== void 0) && b--);
        E = h[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (p == 1)
      g.e = c, Kn = E;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      g.e = d + c * p - 1, B(g, l ? a + g.e + 1 : a, o, E);
    }
    return g;
  };
}();
function B(e, t, n, r) {
  var i, a, o, l, u, s, c, d, f, p = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, l = d[0]; l >= 10; l /= 10) i++;
    if (a = t - i, a < 0)
      a += k, o = t, c = d[f = 0], u = c / ae(10, i - o - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / k), l = d.length, f >= l)
      if (r) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, i = 1, a %= k, o = a - k + 1;
      } else
        break e;
    else {
      for (c = l = d[f], i = 1; l >= 10; l /= 10) i++;
      a %= k, o = a - k + i, u = o < 0 ? 0 : c / ae(10, i - o - 1) % 10 | 0;
    }
    if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % ae(10, i - o - 1)), s = n < 4 ? (u || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || r || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? o > 0 ? c / ae(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, s ? (t -= e.e + 1, d[0] = ae(10, (k - t % k) % k), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = ae(10, k - a), d[f] = o > 0 ? (c / ae(10, i - o) % ae(10, o) | 0) * l : 0), s)
      for (; ; )
        if (f == 0) {
          for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
          for (o = d[0] += l, l = 1; o >= 10; o /= 10) l++;
          a != l && (e.e++, d[0] == ye && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != ye) break;
          d[f--] = 0, l = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return R && (e.e > p.maxE ? (e.d = null, e.e = NaN) : e.e < p.minE && (e.e = 0, e.d = [0])), e;
}
function Ee(e, t, n) {
  if (!e.isFinite()) return ar(e);
  var r, i = e.e, a = le(e.d), o = a.length;
  return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Se(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (a = "0." + Se(-i - 1) + a, n && (r = n - o) > 0 && (a += Se(r))) : i >= o ? (a += Se(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + Se(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += Se(r))), a;
}
function ht(e, t) {
  var n = e[0];
  for (t *= k; n >= 10; n /= 10) t++;
  return t;
}
function lt(e, t, n) {
  if (t > Lo)
    throw R = !0, n && (e.precision = n), Error(Jn);
  return B(new e(ot), t, 1, !0);
}
function we(e, t, n) {
  if (t > Ut) throw Error(Jn);
  return B(new e(st), t, n, !0);
}
function nr(e) {
  var t = e.length - 1, n = t * k + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Se(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function rr(e, t, n, r) {
  var i, a = new e(1), o = Math.ceil(r / k + 4);
  for (R = !1; ; ) {
    if (n % 2 && (a = a.times(t), _n(a.d, o) && (i = !0)), n = ue(n / 2), n === 0) {
      n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), _n(t.d, o);
  }
  return R = !0, a;
}
function bn(e) {
  return e.d[e.d.length - 1] & 1;
}
function ir(e, t, n) {
  for (var r, i, a = new e(t[0]), o = 0; ++o < t.length; ) {
    if (i = new e(t[o]), !i.s) {
      a = i;
      break;
    }
    r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i);
  }
  return a;
}
function $t(e, t) {
  var n, r, i, a, o, l, u, s = 0, c = 0, d = 0, f = e.constructor, p = f.rounding, E = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (R = !1, u = E) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (r = Math.log(ae(2, d)) / Math.LN10 * 2 + 5 | 0, u += r, n = a = o = new f(1), f.precision = u; ; ) {
    if (a = B(a.times(e), u, 1), n = n.times(++c), l = o.plus(K(a, n, u, 1)), le(l.d).slice(0, u) === le(o.d).slice(0, u)) {
      for (i = d; i--; ) o = B(o.times(o), u, 1);
      if (t == null)
        if (s < 3 && We(o.d, u - r, p, s))
          f.precision = u += 10, n = a = l = new f(1), c = 0, s++;
        else
          return B(o, f.precision = E, p, R = !0);
      else
        return f.precision = E, o;
    }
    o = l;
  }
}
function Oe(e, t) {
  var n, r, i, a, o, l, u, s, c, d, f, p = 1, E = 10, m = e, T = m.d, g = m.constructor, y = g.rounding, h = g.precision;
  if (m.s < 0 || !T || !T[0] || !m.e && T[0] == 1 && T.length == 1)
    return new g(T && !T[0] ? -1 / 0 : m.s != 1 ? NaN : T ? 0 : m);
  if (t == null ? (R = !1, c = h) : c = t, g.precision = c += E, n = le(T), r = n.charAt(0), Math.abs(a = m.e) < 15e14) {
    for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = le(m.d), r = n.charAt(0), p++;
    a = m.e, r > 1 ? (m = new g("0." + n), a++) : m = new g(r + "." + n.slice(1));
  } else
    return s = lt(g, c + 2, h).times(a + ""), m = Oe(new g(r + "." + n.slice(1)), c - E).plus(s), g.precision = h, t == null ? B(m, h, y, R = !0) : m;
  for (d = m, u = o = m = K(m.minus(1), m.plus(1), c, 1), f = B(m.times(m), c, 1), i = 3; ; ) {
    if (o = B(o.times(f), c, 1), s = u.plus(K(o, new g(i), c, 1)), le(s.d).slice(0, c) === le(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(lt(g, c + 2, h).times(a + ""))), u = K(u, new g(p), c, 1), t == null)
        if (We(u.d, c - E, y, l))
          g.precision = c += E, s = o = m = K(d.minus(1), d.plus(1), c, 1), f = B(m.times(m), c, 1), i = l = 1;
        else
          return B(u, g.precision = h, y, R = !0);
      else
        return g.precision = h, u;
    u = s, i += 2;
  }
}
function ar(e) {
  return String(e.s * e.s / 0);
}
function nt(e, t) {
  var n, r, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(r, i), t) {
    if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % k, n < 0 && (r += k), r < i) {
      for (r && e.d.push(+t.slice(0, r)), i -= k; r < i; ) e.d.push(+t.slice(r, r += k));
      t = t.slice(r), r = k - t.length;
    } else
      r -= i;
    for (; r--; ) t += "0";
    e.d.push(+t), R && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Po(e, t) {
  var n, r, i, a, o, l, u, s, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), tr.test(t)) return nt(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Co.test(t))
    n = 16, t = t.toLowerCase();
  else if (No.test(t))
    n = 2;
  else if (Ao.test(t))
    n = 8;
  else
    throw Error(Be + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), o = a >= 0, r = e.constructor, o && (t = t.replace(".", ""), l = t.length, a = l - a, i = rr(r, new r(n), a, a * 2)), s = tt(t, n, ye), c = s.length - 1, a = c; s[a] === 0; --a) s.pop();
  return a < 0 ? new r(e.s * 0) : (e.e = ht(s, c), e.d = s, R = !1, o && (e = K(e, i, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? ae(2, u) : Ze.pow(2, u))), R = !0, e);
}
function Bo(e, t) {
  var n, r = t.d.length;
  if (r < 3)
    return t.isZero() ? t : Ge(e, 2, t, t);
  n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / gt(5, n)), t = Ge(e, 2, t, t);
  for (var i, a = new e(5), o = new e(16), l = new e(20); n--; )
    i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(l))));
  return t;
}
function Ge(e, t, n, r, i) {
  var a, o, l, u, s = e.precision, c = Math.ceil(s / k);
  for (R = !1, u = n.times(n), l = new e(r); ; ) {
    if (o = K(l.times(u), new e(t++ * t++), s, 1), l = i ? r.plus(o) : r.minus(o), r = K(o.times(u), new e(t++ * t++), s, 1), o = l.plus(r), o.d[c] !== void 0) {
      for (a = c; o.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = r, r = o, o = a;
  }
  return R = !0, o.d.length = c + 1, o;
}
function gt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function or(e, t) {
  var n, r = t.s < 0, i = we(e, e.precision, 1), a = i.times(0.5);
  if (t = t.abs(), t.lte(a))
    return Ne = r ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ne = r ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(a))
      return Ne = bn(n) ? r ? 2 : 3 : r ? 4 : 1, t;
    Ne = bn(n) ? r ? 1 : 4 : r ? 3 : 2;
  }
  return t.minus(i).abs();
}
function en(e, t, n, r) {
  var i, a, o, l, u, s, c, d, f, p = e.constructor, E = n !== void 0;
  if (E ? (fe(n, 1, ke), r === void 0 ? r = p.rounding : fe(r, 0, 8)) : (n = p.precision, r = p.rounding), !e.isFinite())
    c = ar(e);
  else {
    for (c = Ee(e), o = c.indexOf("."), E ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (c = c.replace(".", ""), f = new p(1), f.e = c.length - o, f.d = tt(Ee(f), 10, i), f.e = f.d.length), d = tt(c, 10, i), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = E ? "0p+0" : "0";
    else {
      if (o < 0 ? a-- : (e = new p(e), e.d = d, e.e = a, e = K(e, f, n, r, 0, i), d = e.d, a = e.e, s = Kn), o = d[n], l = i / 2, s = s || d[n + 1] !== void 0, s = r < 4 ? (o !== void 0 || s) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > l || o === l && (r === 4 || s || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, s)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (o = 0, c = ""; o < u; o++) c += Mt.charAt(d[o]);
      if (E) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --u; u % o; u++) c += "0";
            for (d = tt(c, i, t), u = d.length; !d[u - 1]; --u) ;
            for (o = 1, c = "1."; o < u; o++) c += Mt.charAt(d[o]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (a < 0 ? "p" : "p+") + a;
      } else if (a < 0) {
        for (; ++a; ) c = "0" + c;
        c = "0." + c;
      } else if (++a > u) for (a -= u; a--; ) c += "0";
      else a < u && (c = c.slice(0, a) + "." + c.slice(a));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function _n(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function ko(e) {
  return new this(e).abs();
}
function Io(e) {
  return new this(e).acos();
}
function Ro(e) {
  return new this(e).acosh();
}
function Ho(e, t) {
  return new this(e).plus(t);
}
function Do(e) {
  return new this(e).asin();
}
function Mo(e) {
  return new this(e).asinh();
}
function Fo(e) {
  return new this(e).atan();
}
function Uo(e) {
  return new this(e).atanh();
}
function $o(e, t) {
  e = new this(e), t = new this(t);
  var n, r = this.precision, i = this.rounding, a = r + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = we(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? we(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = we(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(K(e, t, a, 1)), t = we(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(K(e, t, a, 1)), n;
}
function Go(e) {
  return new this(e).cbrt();
}
function Vo(e) {
  return B(e = new this(e), e.e + 1, 2);
}
function jo(e, t, n) {
  return new this(e).clamp(t, n);
}
function zo(e) {
  if (!e || typeof e != "object") throw Error(ft + "Object expected");
  var t, n, r, i = e.defaults === !0, a = [
    "precision",
    1,
    ke,
    "rounding",
    0,
    8,
    "toExpNeg",
    -$e,
    0,
    "toExpPos",
    0,
    $e,
    "maxE",
    0,
    $e,
    "minE",
    -$e,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], i && (this[n] = Ft[n]), (r = e[n]) !== void 0)
      if (ue(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
      else throw Error(Be + n + ": " + r);
  if (n = "crypto", i && (this[n] = Ft[n]), (r = e[n]) !== void 0)
    if (r === !0 || r === !1 || r === 0 || r === 1)
      if (r)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Qn);
      else
        this[n] = !1;
    else
      throw Error(Be + n + ": " + r);
  return this;
}
function qo(e) {
  return new this(e).cos();
}
function Wo(e) {
  return new this(e).cosh();
}
function sr(e) {
  var t, n, r;
  function i(a) {
    var o, l, u, s = this;
    if (!(s instanceof i)) return new i(a);
    if (s.constructor = i, yn(a)) {
      s.s = a.s, R ? !a.d || a.e > i.maxE ? (s.e = NaN, s.d = null) : a.e < i.minE ? (s.e = 0, s.d = [0]) : (s.e = a.e, s.d = a.d.slice()) : (s.e = a.e, s.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        s.s = 1 / a < 0 ? -1 : 1, s.e = 0, s.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, s.s = -1) : s.s = 1, a === ~~a && a < 1e7) {
        for (o = 0, l = a; l >= 10; l /= 10) o++;
        R ? o > i.maxE ? (s.e = NaN, s.d = null) : o < i.minE ? (s.e = 0, s.d = [0]) : (s.e = o, s.d = [a]) : (s.e = o, s.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (s.s = NaN), s.e = NaN, s.d = null;
        return;
      }
      return nt(s, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), s.s = -1) : (l === 43 && (a = a.slice(1)), s.s = 1), tr.test(a) ? nt(s, a) : Po(s, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, s.s = -1) : s.s = 1, nt(s, a.toString());
    throw Error(Be + a);
  }
  if (i.prototype = _, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = zo, i.clone = sr, i.isDecimal = yn, i.abs = ko, i.acos = Io, i.acosh = Ro, i.add = Ho, i.asin = Do, i.asinh = Mo, i.atan = Fo, i.atanh = Uo, i.atan2 = $o, i.cbrt = Go, i.ceil = Vo, i.clamp = jo, i.cos = qo, i.cosh = Wo, i.div = Xo, i.exp = Zo, i.floor = Yo, i.hypot = Ko, i.ln = Jo, i.log = Qo, i.log10 = ts, i.log2 = es, i.max = ns, i.min = rs, i.mod = is, i.mul = as, i.pow = os, i.random = ss, i.round = ls, i.sign = us, i.sin = cs, i.sinh = ds, i.sqrt = fs, i.sub = hs, i.sum = gs, i.tan = ps, i.tanh = ms, i.trunc = vs, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length; ) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function Xo(e, t) {
  return new this(e).div(t);
}
function Zo(e) {
  return new this(e).exp();
}
function Yo(e) {
  return B(e = new this(e), e.e + 1, 3);
}
function Ko() {
  var e, t, n = new this(0);
  for (R = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return R = !0, new this(1 / 0);
      n = t;
    }
  return R = !0, n.sqrt();
}
function yn(e) {
  return e instanceof Ze || e && e.toStringTag === er || !1;
}
function Jo(e) {
  return new this(e).ln();
}
function Qo(e, t) {
  return new this(e).log(t);
}
function es(e) {
  return new this(e).log(2);
}
function ts(e) {
  return new this(e).log(10);
}
function ns() {
  return ir(this, arguments, -1);
}
function rs() {
  return ir(this, arguments, 1);
}
function is(e, t) {
  return new this(e).mod(t);
}
function as(e, t) {
  return new this(e).mul(t);
}
function os(e, t) {
  return new this(e).pow(t);
}
function ss(e) {
  var t, n, r, i, a = 0, o = new this(1), l = [];
  if (e === void 0 ? e = this.precision : fe(e, 1, ke), r = Math.ceil(e / k), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(r)); a < r; )
        i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(r *= 4); a < r; )
        i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(i % 1e7), a += 4);
      a = r / 4;
    } else
      throw Error(Qn);
  else for (; a < r; ) l[a++] = Math.random() * 1e7 | 0;
  for (r = l[--a], e %= k, r && e && (i = ae(10, k - e), l[a] = (r / i | 0) * i); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= k) l.shift();
    for (r = 1, i = l[0]; i >= 10; i /= 10) r++;
    r < k && (n -= k - r);
  }
  return o.e = n, o.d = l, o;
}
function ls(e) {
  return B(e = new this(e), e.e + 1, this.rounding);
}
function us(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function cs(e) {
  return new this(e).sin();
}
function ds(e) {
  return new this(e).sinh();
}
function fs(e) {
  return new this(e).sqrt();
}
function hs(e, t) {
  return new this(e).sub(t);
}
function gs() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (R = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return R = !0, B(n, this.precision, this.rounding);
}
function ps(e) {
  return new this(e).tan();
}
function ms(e) {
  return new this(e).tanh();
}
function vs(e) {
  return B(e = new this(e), e.e + 1, 1);
}
_[Symbol.for("nodejs.util.inspect.custom")] = _.toString;
_[Symbol.toStringTag] = "Decimal";
var Ze = _.constructor = sr(Ft);
ot = new Ze(ot);
st = new Ze(st);
var Gt = function(e, t) {
  return Gt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (n[i] = r[i]);
  }, Gt(e, t);
};
function pt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Gt(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var W = function() {
  return W = Object.assign || function(t) {
    for (var n, r = 1, i = arguments.length; r < i; r++) {
      n = arguments[r];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, W.apply(this, arguments);
};
function bs(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
function At(e, t, n) {
  if (arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++)
    (a || !(r in t)) && (a || (a = Array.prototype.slice.call(t, 0, r)), a[r] = t[r]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function St(e, t) {
  var n = t && t.cache ? t.cache : Ts, r = t && t.serializer ? t.serializer : xs, i = t && t.strategy ? t.strategy : ws;
  return i(e, {
    cache: n,
    serializer: r
  });
}
function _s(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function ys(e, t, n, r) {
  var i = _s(r) ? r : n(r), a = t.get(i);
  return typeof a > "u" && (a = e.call(this, r), t.set(i, a)), a;
}
function lr(e, t, n) {
  var r = Array.prototype.slice.call(arguments, 3), i = n(r), a = t.get(i);
  return typeof a > "u" && (a = e.apply(this, r), t.set(i, a)), a;
}
function ur(e, t, n, r, i) {
  return n.bind(t, e, r, i);
}
function ws(e, t) {
  var n = e.length === 1 ? ys : lr;
  return ur(e, this, n, t.cache.create(), t.serializer);
}
function Es(e, t) {
  return ur(e, this, lr, t.cache.create(), t.serializer);
}
var xs = function() {
  return JSON.stringify(arguments);
};
function tn() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
tn.prototype.get = function(e) {
  return this.cache[e];
};
tn.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var Ts = {
  create: function() {
    return new tn();
  }
}, Lt = {
  variadic: Es
}, G;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(G || (G = {}));
var ee;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ee || (ee = {}));
var Ve;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Ve || (Ve = {}));
function wn(e) {
  return e.type === ee.literal;
}
function Ns(e) {
  return e.type === ee.argument;
}
function cr(e) {
  return e.type === ee.number;
}
function dr(e) {
  return e.type === ee.date;
}
function fr(e) {
  return e.type === ee.time;
}
function hr(e) {
  return e.type === ee.select;
}
function gr(e) {
  return e.type === ee.plural;
}
function Cs(e) {
  return e.type === ee.pound;
}
function pr(e) {
  return e.type === ee.tag;
}
function mr(e) {
  return !!(e && typeof e == "object" && e.type === Ve.number);
}
function Vt(e) {
  return !!(e && typeof e == "object" && e.type === Ve.dateTime);
}
var vr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, As = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Ss(e) {
  var t = {};
  return e.replace(As, function(n) {
    var r = n.length;
    switch (n[0]) {
      // Era
      case "G":
        t.era = r === 4 ? "long" : r === 5 ? "narrow" : "short";
        break;
      // Year
      case "y":
        t.year = r === 2 ? "2-digit" : "numeric";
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
        t.month = ["numeric", "2-digit", "short", "long", "narrow"][r - 1];
        break;
      // Week
      case "w":
      case "W":
        throw new RangeError("`w/W` (week) patterns are not supported");
      case "d":
        t.day = ["numeric", "2-digit"][r - 1];
        break;
      case "D":
      case "F":
      case "g":
        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
      // Weekday
      case "E":
        t.weekday = r === 4 ? "long" : r === 5 ? "narrow" : "short";
        break;
      case "e":
        if (r < 4)
          throw new RangeError("`e..eee` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][r - 4];
        break;
      case "c":
        if (r < 4)
          throw new RangeError("`c..ccc` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][r - 4];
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
        t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "H":
        t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "K":
        t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "k":
        t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "j":
      case "J":
      case "C":
        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
      // Minute
      case "m":
        t.minute = ["numeric", "2-digit"][r - 1];
        break;
      // Second
      case "s":
        t.second = ["numeric", "2-digit"][r - 1];
        break;
      case "S":
      case "A":
        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
      // Zone
      case "z":
        t.timeZoneName = r < 4 ? "short" : "long";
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
var Ls = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Os(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Ls).filter(function(f) {
    return f.length > 0;
  }), n = [], r = 0, i = t; r < i.length; r++) {
    var a = i[r], o = a.split("/");
    if (o.length === 0)
      throw new Error("Invalid number skeleton");
    for (var l = o[0], u = o.slice(1), s = 0, c = u; s < c.length; s++) {
      var d = c[s];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: l, options: u });
  }
  return n;
}
function Ps(e) {
  return e.replace(/^(.*?)-/, "");
}
var En = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, br = /^(@+)?(\+|#+)?[rs]?$/g, Bs = /(\*)(0+)|(#+)(0+)|(0+)/g, _r = /^(0+)$/;
function xn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(br, function(n, r, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length) : i === "+" ? t.minimumSignificantDigits = r.length : r[0] === "#" ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function yr(e) {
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
function ks(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !_r.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Tn(e) {
  var t = {}, n = yr(e);
  return n || t;
}
function Is(e) {
  for (var t = {}, n = 0, r = e; n < r.length; n++) {
    var i = r[n];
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
        t.style = "unit", t.unit = Ps(i.options[0]);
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
        t = W(W(W({}, t), { notation: "scientific" }), i.options.reduce(function(u, s) {
          return W(W({}, u), Tn(s));
        }, {}));
        continue;
      case "engineering":
        t = W(W(W({}, t), { notation: "engineering" }), i.options.reduce(function(u, s) {
          return W(W({}, u), Tn(s));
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
        i.options[0].replace(Bs, function(u, s, c, d, f, p) {
          if (s)
            t.minimumIntegerDigits = c.length;
          else {
            if (d && f)
              throw new Error("We currently do not support maximum integer digits");
            if (p)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (_r.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (En.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(En, function(u, s, c, d, f, p) {
        return c === "*" ? t.minimumFractionDigits = s.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && p ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + p.length) : (t.minimumFractionDigits = s.length, t.maximumFractionDigits = s.length), "";
      });
      var a = i.options[0];
      a === "w" ? t = W(W({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = W(W({}, t), xn(a)));
      continue;
    }
    if (br.test(i.stem)) {
      t = W(W({}, t), xn(i.stem));
      continue;
    }
    var o = yr(i.stem);
    o && (t = W(W({}, t), o));
    var l = ks(i.stem);
    l && (t = W(W({}, t), l));
  }
  return t;
}
var Je = {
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
function Rs(e, t) {
  for (var n = "", r = 0; r < e.length; r++) {
    var i = e.charAt(r);
    if (i === "j") {
      for (var a = 0; r + 1 < e.length && e.charAt(r + 1) === i; )
        a++, r++;
      var o = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", s = Hs(t);
      for ((s == "H" || s == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; o-- > 0; )
        n = s + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function Hs(e) {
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
  var n = e.language, r;
  n !== "root" && (r = e.maximize().region);
  var i = Je[r || ""] || Je[n || ""] || Je["".concat(n, "-001")] || Je["001"];
  return i[0];
}
var Ot, Ds = new RegExp("^".concat(vr.source, "*")), Ms = new RegExp("".concat(vr.source, "*$"));
function V(e, t) {
  return { start: e, end: t };
}
var Fs = !!String.prototype.startsWith && "_a".startsWith("a", 1), Us = !!String.fromCodePoint, $s = !!Object.fromEntries, Gs = !!String.prototype.codePointAt, Vs = !!String.prototype.trimStart, js = !!String.prototype.trimEnd, zs = !!Number.isSafeInteger, qs = zs ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, jt = !0;
try {
  var Ws = Er("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  jt = ((Ot = Ws.exec("a")) === null || Ot === void 0 ? void 0 : Ot[0]) === "a";
} catch {
  jt = !1;
}
var Nn = Fs ? (
  // Native
  function(t, n, r) {
    return t.startsWith(n, r);
  }
) : (
  // For IE11
  function(t, n, r) {
    return t.slice(r, r + n.length) === n;
  }
), zt = Us ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var r = "", i = t.length, a = 0, o; i > a; ) {
      if (o = t[a++], o > 1114111)
        throw RangeError(o + " is not a valid code point");
      r += o < 65536 ? String.fromCharCode(o) : String.fromCharCode(((o -= 65536) >> 10) + 55296, o % 1024 + 56320);
    }
    return r;
  }
), Cn = (
  // native
  $s ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, r = 0, i = t; r < i.length; r++) {
        var a = i[r], o = a[0], l = a[1];
        n[o] = l;
      }
      return n;
    }
  )
), wr = Gs ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var r = t.length;
    if (!(n < 0 || n >= r)) {
      var i = t.charCodeAt(n), a;
      return i < 55296 || i > 56319 || n + 1 === r || (a = t.charCodeAt(n + 1)) < 56320 || a > 57343 ? i : (i - 55296 << 10) + (a - 56320) + 65536;
    }
  }
), Xs = Vs ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Ds, "");
  }
), Zs = js ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Ms, "");
  }
);
function Er(e, t) {
  return new RegExp(e, t);
}
var qt;
if (jt) {
  var An = Er("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  qt = function(t, n) {
    var r;
    An.lastIndex = n;
    var i = An.exec(t);
    return (r = i[1]) !== null && r !== void 0 ? r : "";
  };
} else
  qt = function(t, n) {
    for (var r = []; ; ) {
      var i = wr(t, n);
      if (i === void 0 || xr(i) || Qs(i))
        break;
      r.push(i), n += i >= 65536 ? 2 : 1;
    }
    return zt.apply(void 0, r);
  };
var Ys = (
  /** @class */
  function() {
    function e(t, n) {
      n === void 0 && (n = {}), this.message = t, this.position = { offset: 0, line: 1, column: 1 }, this.ignoreTag = !!n.ignoreTag, this.locale = n.locale, this.requiresOtherClause = !!n.requiresOtherClause, this.shouldParseSkeletons = !!n.shouldParseSkeletons;
    }
    return e.prototype.parse = function() {
      if (this.offset() !== 0)
        throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, e.prototype.parseMessage = function(t, n, r) {
      for (var i = []; !this.isEOF(); ) {
        var a = this.char();
        if (a === 123) {
          var o = this.parseArgument(t, r);
          if (o.err)
            return o;
          i.push(o.val);
        } else {
          if (a === 125 && t > 0)
            break;
          if (a === 35 && (n === "plural" || n === "selectordinal")) {
            var l = this.clonePosition();
            this.bump(), i.push({
              type: ee.pound,
              location: V(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (r)
              break;
            return this.error(G.UNMATCHED_CLOSING_TAG, V(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && Wt(this.peek() || 0)) {
            var o = this.parseTag(t, n);
            if (o.err)
              return o;
            i.push(o.val);
          } else {
            var o = this.parseLiteral(t, n);
            if (o.err)
              return o;
            i.push(o.val);
          }
        }
      }
      return { val: i, err: null };
    }, e.prototype.parseTag = function(t, n) {
      var r = this.clonePosition();
      this.bump();
      var i = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>"))
        return {
          val: {
            type: ee.literal,
            value: "<".concat(i, "/>"),
            location: V(r, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var o = a.val, l = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Wt(this.char()))
            return this.error(G.INVALID_TAG, V(l, this.clonePosition()));
          var u = this.clonePosition(), s = this.parseTagName();
          return i !== s ? this.error(G.UNMATCHED_CLOSING_TAG, V(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ee.tag,
              value: i,
              children: o,
              location: V(r, this.clonePosition())
            },
            err: null
          } : this.error(G.INVALID_TAG, V(l, this.clonePosition())));
        } else
          return this.error(G.UNCLOSED_TAG, V(r, this.clonePosition()));
      } else
        return this.error(G.INVALID_TAG, V(r, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && Js(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var r = this.clonePosition(), i = ""; ; ) {
        var a = this.tryParseQuote(n);
        if (a) {
          i += a;
          continue;
        }
        var o = this.tryParseUnquoted(t, n);
        if (o) {
          i += o;
          continue;
        }
        var l = this.tryParseLeftAngleBracket();
        if (l) {
          i += l;
          continue;
        }
        break;
      }
      var u = V(r, this.clonePosition());
      return {
        val: { type: ee.literal, value: i, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !Ks(this.peek() || 0)) ? (this.bump(), "<") : null;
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
        var r = this.char();
        if (r === 39)
          if (this.peek() === 39)
            n.push(39), this.bump();
          else {
            this.bump();
            break;
          }
        else
          n.push(r);
        this.bump();
      }
      return zt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var r = this.char();
      return r === 60 || r === 123 || r === 35 && (n === "plural" || n === "selectordinal") || r === 125 && t > 0 ? null : (this.bump(), zt(r));
    }, e.prototype.parseArgument = function(t, n) {
      var r = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(G.EXPECT_ARGUMENT_CLOSING_BRACE, V(r, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(G.EMPTY_ARGUMENT, V(r, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(G.MALFORMED_ARGUMENT, V(r, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(G.EXPECT_ARGUMENT_CLOSING_BRACE, V(r, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ee.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: V(r, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(G.EXPECT_ARGUMENT_CLOSING_BRACE, V(r, this.clonePosition())) : this.parseArgumentOptions(t, n, i, r);
        default:
          return this.error(G.MALFORMED_ARGUMENT, V(r, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), r = qt(this.message, n), i = n + r.length;
      this.bumpTo(i);
      var a = this.clonePosition(), o = V(t, a);
      return { value: r, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, r, i) {
      var a, o = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(G.EXPECT_ARGUMENT_TYPE, V(o, u));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var s = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var c = this.clonePosition(), d = this.parseSimpleArgStyleIfPossible();
            if (d.err)
              return d;
            var f = Zs(d.val);
            if (f.length === 0)
              return this.error(G.EXPECT_ARGUMENT_STYLE, V(this.clonePosition(), this.clonePosition()));
            var p = V(c, this.clonePosition());
            s = { style: f, styleLocation: p };
          }
          var E = this.tryParseArgumentClose(i);
          if (E.err)
            return E;
          var m = V(i, this.clonePosition());
          if (s && Nn(s == null ? void 0 : s.style, "::", 0)) {
            var T = Xs(s.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(T, s.styleLocation);
              return d.err ? d : {
                val: { type: ee.number, value: r, location: m, style: d.val },
                err: null
              };
            } else {
              if (T.length === 0)
                return this.error(G.EXPECT_DATE_TIME_SKELETON, m);
              var g = T;
              this.locale && (g = Rs(T, this.locale));
              var f = {
                type: Ve.dateTime,
                pattern: g,
                location: s.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Ss(g) : {}
              }, y = l === "date" ? ee.date : ee.time;
              return {
                val: { type: y, value: r, location: m, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? ee.number : l === "date" ? ee.date : ee.time,
              value: r,
              location: m,
              style: (a = s == null ? void 0 : s.style) !== null && a !== void 0 ? a : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var h = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(G.EXPECT_SELECT_ARGUMENT_OPTIONS, V(h, W({}, h)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), x = 0;
          if (l !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(G.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, V(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(G.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, G.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), x = d.val;
          }
          var b = this.tryParsePluralOrSelectOptions(t, l, n, w);
          if (b.err)
            return b;
          var E = this.tryParseArgumentClose(i);
          if (E.err)
            return E;
          var A = V(i, this.clonePosition());
          return l === "select" ? {
            val: {
              type: ee.select,
              value: r,
              options: Cn(b.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: ee.plural,
              value: r,
              options: Cn(b.val),
              offset: x,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(G.INVALID_ARGUMENT_TYPE, V(o, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(G.EXPECT_ARGUMENT_CLOSING_BRACE, V(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var r = this.char();
        switch (r) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(G.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, V(i, this.clonePosition()));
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
      var r = [];
      try {
        r = Os(t);
      } catch {
        return this.error(G.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Ve.number,
          tokens: r,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Is(r) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, r, i) {
      for (var a, o = !1, l = [], u = /* @__PURE__ */ new Set(), s = i.value, c = i.location; ; ) {
        if (s.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(G.EXPECT_PLURAL_ARGUMENT_SELECTOR, G.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = V(d, this.clonePosition()), s = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(s))
          return this.error(n === "select" ? G.DUPLICATE_SELECT_ARGUMENT_SELECTOR : G.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        s === "other" && (o = !0), this.bumpSpace();
        var p = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? G.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : G.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, V(this.clonePosition(), this.clonePosition()));
        var E = this.parseMessage(t + 1, n, r);
        if (E.err)
          return E;
        var m = this.tryParseArgumentClose(p);
        if (m.err)
          return m;
        l.push([
          s,
          {
            value: E.val,
            location: V(p, this.clonePosition())
          }
        ]), u.add(s), this.bumpSpace(), a = this.parseIdentifierIfPossible(), s = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? G.EXPECT_SELECT_ARGUMENT_SELECTOR : G.EXPECT_PLURAL_ARGUMENT_SELECTOR, V(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(G.MISSING_OTHER_CLAUSE, V(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var r = 1, i = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (r = -1);
      for (var a = !1, o = 0; !this.isEOF(); ) {
        var l = this.char();
        if (l >= 48 && l <= 57)
          a = !0, o = o * 10 + (l - 48), this.bump();
        else
          break;
      }
      var u = V(i, this.clonePosition());
      return a ? (o *= r, qs(o) ? { val: o, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = wr(this.message, t);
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
      if (Nn(this.message, t, this.offset())) {
        for (var n = 0; n < t.length; n++)
          this.bump();
        return !0;
      }
      return !1;
    }, e.prototype.bumpUntil = function(t) {
      var n = this.offset(), r = this.message.indexOf(t, n);
      return r >= 0 ? (this.bumpTo(r), !0) : (this.bumpTo(this.message.length), !1);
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
      for (; !this.isEOF() && xr(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), r = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return r ?? null;
    }, e;
  }()
);
function Wt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function Ks(e) {
  return Wt(e) || e === 47;
}
function Js(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function xr(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function Qs(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Xt(e) {
  e.forEach(function(t) {
    if (delete t.location, hr(t) || gr(t))
      for (var n in t.options)
        delete t.options[n].location, Xt(t.options[n].value);
    else cr(t) && mr(t.style) || (dr(t) || fr(t)) && Vt(t.style) ? delete t.style.location : pr(t) && Xt(t.children);
  });
}
function el(e, t) {
  t === void 0 && (t = {}), t = W({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Ys(e, t).parse();
  if (n.err) {
    var r = SyntaxError(G[n.err.kind]);
    throw r.location = n.err.location, r.originalMessage = n.err.message, r;
  }
  return t != null && t.captureLocation || Xt(n.val), n.val;
}
var je;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(je || (je = {}));
var mt = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, r, i) {
      var a = e.call(this, n) || this;
      return a.code = r, a.originalMessage = i, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Sn = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, r, i, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(r, '". Options are "').concat(Object.keys(i).join('", "'), '"'), je.INVALID_VALUE, a) || this;
    }
    return t;
  }(mt)
), tl = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, r, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(r), je.INVALID_VALUE, i) || this;
    }
    return t;
  }(mt)
), nl = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, r) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(r, '"'), je.MISSING_VALUE, r) || this;
    }
    return t;
  }(mt)
), de;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(de || (de = {}));
function rl(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var r = t[t.length - 1];
    return !r || r.type !== de.literal || n.type !== de.literal ? t.push(n) : r.value += n.value, t;
  }, []);
}
function il(e) {
  return typeof e == "function";
}
function rt(e, t, n, r, i, a, o) {
  if (e.length === 1 && wn(e[0]))
    return [
      {
        type: de.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, s = e; u < s.length; u++) {
    var c = s[u];
    if (wn(c)) {
      l.push({
        type: de.literal,
        value: c.value
      });
      continue;
    }
    if (Cs(c)) {
      typeof a == "number" && l.push({
        type: de.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new nl(d, o);
    var f = i[d];
    if (Ns(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? de.literal : de.object,
        value: f
      });
      continue;
    }
    if (dr(c)) {
      var p = typeof c.style == "string" ? r.date[c.style] : Vt(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: de.literal,
        value: n.getDateTimeFormat(t, p).format(f)
      });
      continue;
    }
    if (fr(c)) {
      var p = typeof c.style == "string" ? r.time[c.style] : Vt(c.style) ? c.style.parsedOptions : r.time.medium;
      l.push({
        type: de.literal,
        value: n.getDateTimeFormat(t, p).format(f)
      });
      continue;
    }
    if (cr(c)) {
      var p = typeof c.style == "string" ? r.number[c.style] : mr(c.style) ? c.style.parsedOptions : void 0;
      p && p.scale && (f = f * (p.scale || 1)), l.push({
        type: de.literal,
        value: n.getNumberFormat(t, p).format(f)
      });
      continue;
    }
    if (pr(c)) {
      var E = c.children, m = c.value, T = i[m];
      if (!il(T))
        throw new tl(m, "function", o);
      var g = rt(E, t, n, r, i, a), y = T(g.map(function(x) {
        return x.value;
      }));
      Array.isArray(y) || (y = [y]), l.push.apply(l, y.map(function(x) {
        return {
          type: typeof x == "string" ? de.literal : de.object,
          value: x
        };
      }));
    }
    if (hr(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new Sn(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, rt(h.value, t, n, r, i));
      continue;
    }
    if (gr(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new mt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, je.MISSING_INTL_API, o);
        var w = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[w] || c.options.other;
      }
      if (!h)
        throw new Sn(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, rt(h.value, t, n, r, i, f - (c.offset || 0)));
      continue;
    }
  }
  return rl(l);
}
function al(e, t) {
  return t ? W(W(W({}, e || {}), t || {}), Object.keys(e).reduce(function(n, r) {
    return n[r] = W(W({}, e[r]), t[r] || {}), n;
  }, {})) : e;
}
function ol(e, t) {
  return t ? Object.keys(e).reduce(function(n, r) {
    return n[r] = al(e[r], t[r]), n;
  }, W({}, e)) : e;
}
function Pt(e) {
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
function sl(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: St(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.NumberFormat).bind.apply(t, At([void 0], n, !1)))();
    }, {
      cache: Pt(e.number),
      strategy: Lt.variadic
    }),
    getDateTimeFormat: St(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, At([void 0], n, !1)))();
    }, {
      cache: Pt(e.dateTime),
      strategy: Lt.variadic
    }),
    getPluralRules: St(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.PluralRules).bind.apply(t, At([void 0], n, !1)))();
    }, {
      cache: Pt(e.pluralRules),
      strategy: Lt.variadic
    })
  };
}
var ll = (
  /** @class */
  function() {
    function e(t, n, r, i) {
      n === void 0 && (n = e.defaultLocale);
      var a = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(u) {
        var s = a.formatToParts(u);
        if (s.length === 1)
          return s[0].value;
        var c = s.reduce(function(d, f) {
          return !d.length || f.type !== de.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return rt(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
      }, this.resolvedOptions = function() {
        var u;
        return {
          locale: ((u = a.resolvedLocale) === null || u === void 0 ? void 0 : u.toString()) || Intl.NumberFormat.supportedLocalesOf(a.locales)[0]
        };
      }, this.getAst = function() {
        return a.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var o = i || {};
        o.formatters;
        var l = bs(o, ["formatters"]);
        this.ast = e.__parse(t, W(W({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = ol(e.formats, r), this.formatters = i && i.formatters || sl(this.formatterCache);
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
    }, e.__parse = el, e.formats = {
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
), ul = ll;
const cl = () => {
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
      let a = String(i).replace(/[^a-zA-Z]/g, "-");
      for (; !t(a); )
        a = a.split("-").slice(0, -1).join("-") || "en";
      e.set(i, a);
    }
    return e.get(i);
  }
  return Object.freeze({ getLanguage: n, format: ({ translation: i, language: a, params: o }) => {
    const l = !Object.values(o || {}).find((s) => typeof s == "function"), u = n(a);
    return new ul(i, u, void 0, {
      ignoreTag: l
    }).format(o);
  } });
}, dl = () => (e, t) => (t.setFinalFormatter(cl()), e), fl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, hl = "Set your own", gl = "Other", pl = "Amount", ml = "Pick an amount", vl = "Enter a number, with a point for decimals", bl = "Copy", _l = "Copied", yl = "Copy failed", wl = "Select a color", El = "Color picker", xl = "Color picker for {label}", Tl = "Open color picker. Current color: {color}", Nl = "Open color picker. No color selected", Cl = "Clear color selection", Al = {
  rules: fl,
  set_your_own: hl,
  amount_picker_other: gl,
  amount_picker_amount: pl,
  amount_picker_empty: ml,
  amount_picker_unreadable: vl,
  copy: bl,
  copied: _l,
  copy_failed: yl,
  select_a_color: wl,
  color_picker: El,
  color_picker_for: xl,
  color_picker_open: Tl,
  color_picker_open_empty: Nl,
  clear_color: Cl
}, Sl = ["en"], Ll = [...Sl, "en-US"], Ol = {
  en: Al
}, Tr = va().use(ba()).use(Ji()).use(dl()), Pl = window.location.hostname.startsWith("deploy-preview");
Pl && Tr.use(ma({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const pe = Tr.init({
  availableLanguages: [...Ll],
  language: "en",
  staticData: Ol
}), Bl = (e) => e == null ? !0 : Number(e) >= 0 && new Ze(Number(e)).modulo(0.01).toNumber() === 0, kl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : pe.t("rules.positive_integer"), Il = (e = 240) => (t) => (t || "").length <= e || pe.t("rules.max_length", { limit: e }), Rl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || pe.t("rules.min_length", { limit: e }), Hl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || pe.t("rules.max_value", { limit: e }), Dl = (e = 0, t) => (n) => Number(n) >= e || t || pe.t("rules.min_value", { limit: e }), Ml = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || pe.t("rules.url");
  }
  return !e || pe.t("rules.required");
}, Fl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Ul = (e) => !!e || pe.t("rules.required"), $l = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || pe.t("rules.email"), Gl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Vl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || pe.t("form_hint_password_complexity"), jl = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((r, i) => r === t && i !== n);
}, zl = (e) => (t) => (t == null ? void 0 : t.length) >= e || pe.t("rules.array_min_length", { limit: e }), Nr = Q({
  data() {
    return {
      rules: {
        arrayMinLength: zl,
        domain: Fl,
        email: $l,
        emailName: Gl,
        maxlength: Il,
        maxTwoDecimal: Bl,
        maxValue: Hl,
        minlength: Rl,
        minValue: Dl,
        password: Vl,
        positiveInteger: kl,
        required: Ul,
        unique: jl,
        url: Ml
      }
    };
  }
}), ql = Q({
  name: "GsInput",
  mixins: [Nr],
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
function Wl(e, t, n, r, i, a) {
  return N(), ne(Rn, Ce({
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
  }), ct({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: $(() => [
        re(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Cr = /* @__PURE__ */ oe(ql, [["render", Wl], ["__scopeId", "data-v-7750213e"]]), Xl = /* @__PURE__ */ Q({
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
    const n = e, r = t, i = te(!1), a = te(null), o = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = I(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = o.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${o.format(new Date(c[c.length - 1]))}`;
    });
    function u(c) {
      i.value = c, a.value = null;
    }
    function s(c) {
      if (Array.isArray(c) && c.length < 2) {
        a.value = c;
        return;
      }
      r("update:modelValue", c), u(!1);
    }
    return (c, d) => (N(), ne(In, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: $(({ props: f }) => [
        X(Rn, Ce({ ...c.$attrs, ...f }, {
          "model-value": l.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (p) => p || r("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: $(() => [
        X(Yn, {
          "model-value": a.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": s
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), Zl = { class: "gs-action-button__label" }, Yl = { class: "gs-action-button__item-content" }, Kl = { class: "gs-action-button__item-text" }, Jl = { class: "gs-action-button__item-title" }, Ql = { class: "gs-action-button__item-description" }, eu = /* @__PURE__ */ Q({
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
    const n = e, r = t, i = (o = Bn()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && i && i.push(l.to), r("select", l, u);
    }
    return (l, u) => (N(), ne(J(kn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: $(({ props: s }) => [
        X(J(Jr), Ce(s, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: $(() => [
            X(J(Pe), { size: "20" }, {
              default: $(() => [...u[0] || (u[0] = [
                be("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: $(() => [
            X(J(Pe), { size: "20" }, {
              default: $(() => [...u[1] || (u[1] = [
                be("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: $(() => [
            H("span", Zl, z(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: $(() => [
        X(J(Yr), {
          class: "gs-action-button__menu",
          style: ge(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: $(() => [
            (N(!0), O(me, null, _e(n.items, (s, c) => (N(), ne(J(Kr), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(s, c)
            }, {
              default: $(() => [
                H("div", Yl, [
                  X(J(Pe), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: $(() => [
                      be(z(s.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  H("div", Kl, [
                    H("span", Jl, z(s.title), 1),
                    H("span", Ql, z(s.text), 1)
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
}), tu = /* @__PURE__ */ oe(eu, [["__scopeId", "data-v-b5e0b226"]]), nu = ["aria-disabled", "aria-label"], ru = /* @__PURE__ */ Q({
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
    const n = e, r = t, i = I(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), a = (o) => {
      n.disabled || r("click", o);
    };
    return (o, l) => (N(), O("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: ie(i.value),
      style: ge({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: a
    }, [
      re(o.$slots, "default", {}, void 0, !0)
    ], 14, nu));
  }
}), Zt = /* @__PURE__ */ oe(ru, [["__scopeId", "data-v-cc98c1b9"]]), iu = { class: "gs-tooltip" }, au = { class: "gs-tooltip__popup" }, ou = /* @__PURE__ */ Q({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = I(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), r = I(() => t.placement || "top");
    return (i, a) => (N(), O("div", iu, [
      X(oi, {
        class: ie([n.value]),
        interactive: !0,
        location: r.value,
        "open-on-click": !0,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2"
      }, {
        activator: $(({ props: o }) => [
          i.$slots.activator ? re(i.$slots, "activator", { props: o }, void 0, !0, 0) : (N(), O("div", Ce({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            X(Qt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: $(() => [
          H("div", au, z(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Ar = /* @__PURE__ */ oe(ou, [["__scopeId", "data-v-f2322950"]]), su = { class: "gs-preset-input" }, lu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, uu = { class: "gs-preset-input__card-content" }, cu = { class: "gs-preset-input__card-label" }, du = { class: "gs-preset-input__card-value" }, fu = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, hu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, gu = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, pu = /* @__PURE__ */ Q({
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
    const { t: n } = Xe(), r = e, i = I(() => r.presets.findIndex((c) => c.value === r.modelValue)), a = te(!1);
    Jt(() => {
      a.value = r.modelValue ? i.value === -1 : !1;
    });
    const o = t;
    function l(c) {
      const d = typeof c == "number" ? c : Number(c);
      o("update:model-value", d);
    }
    function u(c) {
      a.value = !1, o("update:model-value", r.presets[c].value);
    }
    function s() {
      a.value = !0, o("update:model-value", 0);
    }
    return (c, d) => (N(), O("div", su, [
      H("div", lu, [
        (N(!0), O(me, null, _e(r.presets, (f, p) => (N(), ne(Zt, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === p && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (E) => u(p)
        }, {
          default: $(() => [
            H("div", uu, [
              H("div", cu, [
                be(z(f.label) + " ", 1),
                f.info ? (N(), ne(Ar, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Y("", !0)
              ]),
              H("div", du, z(r.prefix || "") + z(f.value) + z(r.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        X(Zt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: s
        }, {
          default: $(() => [
            H("div", fu, [
              H("div", hu, z(J(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (N(), O("div", gu, [
        X(Cr, {
          "hide-details": r.inputHideDetails ?? !1,
          label: r.inputLabel || "",
          "model-value": r.modelValue,
          placeholder: r.inputPlaceholder,
          rules: r.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": l
        }, ct({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: $(() => [
              H("strong", null, z(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Y("", !0)
    ]));
  }
}), mu = /* @__PURE__ */ oe(pu, [["__scopeId", "data-v-4fa71879"]]), vu = {
  key: 0,
  class: "simple-table__loading"
}, bu = { class: "simple-table__header" }, _u = ["aria-hidden"], yu = {
  key: 2,
  class: "simple-table__empty"
}, wu = /* @__PURE__ */ Q({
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
    const n = e, r = t, i = I(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (o) => {
      n.rowsClickable && r("row-click", o);
    };
    return (o, l) => (N(), O("div", {
      class: ie(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: ge(i.value)
    }, [
      e.loading ? (N(), O("div", vu, [
        (N(!0), O(me, null, _e(e.skeletonRowCount, (u) => (N(), ne(si, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (N(), O(me, { key: 1 }, [
        H("div", bu, [
          (N(!0), O(me, null, _e(e.columns, (u) => (N(), O("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, z(u.label), 9, _u))), 128))
        ]),
        (N(!0), O(me, null, _e(e.items, (u) => (N(), ne(ut(e.rowsClickable ? "button" : "div"), Ce({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (s) => a(u)
        }), {
          default: $(() => [
            re(o.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (N(), O("div", yu, [
        re(o.$slots, "empty")
      ]))
    ], 6));
  }
}), Eu = {
  key: 1,
  class: "gs-layout-card__description"
}, xu = {
  key: 0,
  class: "gs-layout-card__actions"
}, Tu = {
  key: 1,
  class: "gs-layout-card__body"
}, Nu = {
  key: 2,
  class: "gs-layout-card__footer"
}, Cu = /* @__PURE__ */ Q({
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
    const t = e, n = Dr(), r = Mr(), i = I(() => [
      "gs-layout-card",
      `gs-layout-card--${t.variant}`,
      `gs-layout-card--padding-${t.padding}`,
      {
        "gs-layout-card--flush-mobile": t.flushOnMobile,
        "gs-layout-card--stretch": t.stretch,
        "gs-layout-card--gap-md": t.contentGap === "md",
        "gs-layout-card--has-footer": !!r.footer
      },
      n.class
    ]), a = I(() => {
      const o = { ...n };
      return delete o.class, o;
    });
    return (o, l) => (N(), O("section", Ce({ class: i.value }, a.value), [
      e.title || e.description || o.$slots.header || o.$slots.actions ? (N(), O("header", {
        key: 0,
        class: ie([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        re(o.$slots, "header", {}, () => [
          H("div", {
            class: ie([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (N(), ne(ut(e.titleTag), {
              key: 0,
              class: ie(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: $(() => [
                be(z(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Y("", !0),
            e.description ? (N(), O("p", Eu, z(e.description), 1)) : Y("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (N(), O("div", xu, [
          re(o.$slots, "actions", {}, void 0, !0)
        ])) : Y("", !0)
      ], 2)) : Y("", !0),
      o.$slots.default ? (N(), O("div", Tu, [
        re(o.$slots, "default", {}, void 0, !0)
      ])) : Y("", !0),
      o.$slots.footer ? (N(), O("div", Nu, [
        re(o.$slots, "footer", {}, void 0, !0)
      ])) : Y("", !0)
    ], 16));
  }
}), Au = /* @__PURE__ */ oe(Cu, [["__scopeId", "data-v-184a34e0"]]);
function Ln(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function Su(e, t) {
  const n = {};
  for (const r of t)
    Object.prototype.hasOwnProperty.call(e, r) && (n[r] = e[r]);
  return n;
}
function Sr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const r = {};
  for (const i in e)
    r[i] = e[i];
  for (const i in t) {
    const a = e[i], o = t[i];
    if (Ln(a) && Ln(o)) {
      r[i] = Sr(a, o, n);
      continue;
    }
    if (n && Array.isArray(a) && Array.isArray(o)) {
      r[i] = n(a, o);
      continue;
    }
    r[i] = o;
  }
  return r;
}
function qe() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if (qe.cache.has(e)) return qe.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return qe.cache.set(e, t), t;
}
qe.cache = /* @__PURE__ */ new Map();
function Lu(e) {
  Fr(`Vuetify: ${e}`);
}
function Lr(e, t) {
  return (n) => Object.keys(e).reduce((r, i) => {
    const o = typeof e[i] == "object" && e[i] != null && !Array.isArray(e[i]) ? e[i] : {
      type: e[i]
    };
    return n && i in n ? r[i] = {
      ...o,
      default: n[i]
    } : r[i] = o, t && !r[i].source && (r[i].source = t), r;
  }, {});
}
function Or(e, t) {
  const n = Bn();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function Ou(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Or("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const Yt = Symbol.for("vuetify:defaults");
function Pr() {
  const e = Kt(Yt);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function Pu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[qe(t)] < "u");
}
function Bu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Pr();
  const r = Or("useDefaults");
  if (t = t ?? r.type.name ?? r.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = I(() => {
    var u;
    return (u = n.value) == null ? void 0 : u[e._as ?? t];
  }), a = new Proxy(e, {
    get(u, s) {
      var p, E, m, T;
      const c = Reflect.get(u, s);
      if (s === "class" || s === "style")
        return [(p = i.value) == null ? void 0 : p[s], c].filter((g) => g != null);
      if (Pu(r.vnode, s)) return c;
      const d = (E = i.value) == null ? void 0 : E[s];
      if (d !== void 0) return d;
      const f = (T = (m = n.value) == null ? void 0 : m.global) == null ? void 0 : T[s];
      return f !== void 0 ? f : c;
    }
  }), o = Ur();
  $r(() => {
    if (i.value) {
      const u = Object.entries(i.value).filter((s) => {
        let [c] = s;
        return c.startsWith(c[0].toUpperCase());
      });
      o.value = u.length ? Object.fromEntries(u) : void 0;
    } else
      o.value = void 0;
  });
  function l() {
    const u = Ou(Yt, r);
    Gr(Yt, I(() => o.value ? Sr((u == null ? void 0 : u.value) ?? {}, o.value) : u == null ? void 0 : u.value));
  }
  return {
    props: a,
    provideSubDefaults: l
  };
}
function vt(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return Lu("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = Lr(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(r) {
      return Su(r, t);
    }, e.props._as = String, e.setup = function(r, i) {
      const a = Pr();
      if (!a.value) return e._setup(r, i);
      const {
        props: o,
        provideSubDefaults: l
      } = Bu(r, r._as ?? e.name, a), u = e._setup(o, i);
      return l(), u;
    };
  }
  return e;
}
function ku() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? vt : Q)(t);
}
const Iu = [String, Function, Object, Array], bt = Lr({
  icon: {
    type: Iu
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon");
ku()({
  name: "VComponentIcon",
  props: bt(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const r = e.icon;
      return X(e.tag, null, {
        default: () => {
          var i;
          return [e.icon ? X(r, null, null) : (i = n.default) == null ? void 0 : i.call(n)];
        }
      });
    };
  }
});
vt({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: bt(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => X(e.tag, Ce(n, {
      style: null
    }), {
      default: () => [H("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((r) => Array.isArray(r) ? H("path", {
        d: r[0],
        "fill-opacity": r[1]
      }, null) : H("path", {
        d: r
      }, null)) : H("path", {
        d: e.icon
      }, null)])]
    });
  }
});
vt({
  name: "VLigatureIcon",
  props: bt(),
  setup(e) {
    return () => X(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const Ru = vt({
  name: "VClassIcon",
  props: bt(),
  setup(e) {
    return () => X(e.tag, {
      class: ie(e.icon)
    }, null);
  }
}), Hu = {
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
}, Du = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => Vr(Ru, {
    ...e,
    class: "mdi"
  })
}, Mu = {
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
}, Fu = li({
  icons: {
    defaultSet: "mdi",
    aliases: Hu,
    sets: {
      mdi: Du
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Mu
    }
  }
});
function Uu(e) {
  e.use(_a, { tolgee: pe }).use(Fu);
}
const $u = {
  GsButton: _i,
  GsAlertBar: mi,
  GsFilter: fo,
  GsMediaCard: eo,
  GsAmountPicker: qa,
  GsCopyButton: Zn,
  GsCodeBlock: La,
  GsColorPicker: ka,
  GsTabs: vo,
  GsTag: yo,
  GsSelect: Eo,
  GsDivider: To,
  GsInput: Cr,
  GsDateInput: Xl,
  RulesMixin: Nr,
  GsActionButton: tu,
  GsActionCard: Zt,
  GsTooltip: Ar,
  GsPresetInput: mu,
  GsSimpleTable: wu,
  GsLayoutCard: Au
}, rc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Uu(e);
    for (const [t, n] of Object.entries($u))
      e.component(t, n);
  }
};
export {
  tu as GsActionButton,
  Zt as GsActionCard,
  mi as GsAlertBar,
  qa as GsAmountPicker,
  _i as GsButton,
  La as GsCodeBlock,
  ka as GsColorPicker,
  Zn as GsCopyButton,
  Xl as GsDateInput,
  To as GsDivider,
  fo as GsFilter,
  Cr as GsInput,
  Au as GsLayoutCard,
  eo as GsMediaCard,
  mu as GsPresetInput,
  Eo as GsSelect,
  wu as GsSimpleTable,
  vo as GsTabs,
  yo as GsTag,
  Ar as GsTooltip,
  Nr as RulesMixin,
  rc as default
};
