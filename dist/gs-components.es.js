import { defineComponent as K, computed as U, openBlock as _, createElementBlock as S, normalizeClass as re, createElementVNode as H, createVNode as W, unref as M, createCommentVNode as z, withDirectives as Si, createBlock as Q, resolveDynamicComponent as Ye, normalizeStyle as _e, withCtx as V, createTextVNode as he, toDisplayString as j, renderSlot as te, inject as On, onMounted as Yt, ref as Y, onBeforeMount as ki, onUnmounted as Bn, watch as Te, onBeforeUnmount as dt, Fragment as J, renderList as ue, mergeProps as pe, withKeys as Ge, withModifiers as Se, createSlots as ft, nextTick as Be, Comment as Pi, Text as Oi, useId as Bi, useAttrs as Kt, normalizeProps as Ii, guardReactiveProps as Ri, getCurrentInstance as Hi, useSlots as Di } from "vue";
import { VIcon as ye, VProgressCircular as $i, VMenu as Jt, VCard as Mi, VCardText as Ui, VColorPicker as Fi, VTextField as Gi, VInput as Vi, VDialog as ji, VList as zi, VListItem as qi, VBtn as Wi } from "vuetify/components";
import { Ripple as Xi } from "vuetify/directives";
import { VBtn as Qe } from "vuetify/components/VBtn";
import { VDatePickerMonths as Zi, VDatePickerYears as Yi, VDatePickerMonth as Ki } from "vuetify/components/VDatePicker";
import { VSpacer as Ji } from "vuetify/components/VGrid";
import { VSheet as Qi } from "vuetify/components/VSheet";
import { VIcon as Qt } from "vuetify/components/VIcon";
import { VMenu as In } from "vuetify/components/VMenu";
import { VSelect as er } from "vuetify/components/VSelect";
import { VTextField as Rn } from "vuetify/components/VTextField";
import { VTooltip as tr } from "vuetify/components/VTooltip";
import { VSkeletonLoader as nr } from "vuetify/components/VSkeletonLoader";
const ir = { class: "d-flex" }, rr = { class: "gs-alert-bar__content" }, ar = { class: "gs-alert-bar__icon" }, sr = { class: "d-flex flex-column" }, or = ["innerHTML"], lr = ["innerHTML"], ur = /* @__PURE__ */ K({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = U(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, r) => (_(), S("div", {
      class: re(n.value),
      role: "alert"
    }, [
      H("div", ir, [
        H("div", rr, [
          H("div", ar, [
            W(M(ye), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          H("div", sr, [
            e.title ? (_(), S("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, or)) : z("", !0),
            H("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, lr)
          ])
        ])
      ])
    ], 2));
  }
}), ae = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, r] of t)
    n[i] = r;
  return n;
}, cr = /* @__PURE__ */ ae(ur, [["__scopeId", "data-v-5fb92636"]]), dr = {
  key: 1,
  class: "text"
}, fr = /* @__PURE__ */ K({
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
    const t = e, n = U(() => t.href ? "a" : t.tag || "button"), i = U(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = U(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = U(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (s, l) => Si((_(), Q(Ye(n.value), {
      class: re(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: _e({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: V(() => [
        t.icon && !t.loading ? (_(), Q(M(ye), {
          key: 0,
          class: "icon"
        }, {
          default: V(() => [
            he(j(t.icon), 1)
          ]),
          _: 1
        })) : z("", !0),
        s.$slots.default ? (_(), S("span", dr, [
          te(s.$slots, "default", {}, void 0, !0)
        ])) : z("", !0),
        t.loading ? (_(), Q(M($i), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : z("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Xi, i.value]
    ]);
  }
}), hr = /* @__PURE__ */ ae(fr, [["__scopeId", "data-v-c9c252f8"]]);
var gr = Object.defineProperty, pr = Object.defineProperties, mr = Object.getOwnPropertyDescriptors, st = Object.getOwnPropertySymbols, Hn = Object.prototype.hasOwnProperty, Dn = Object.prototype.propertyIsEnumerable, on = (e, t, n) => t in e ? gr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Fe = (e, t) => {
  for (var n in t || (t = {}))
    Hn.call(t, n) && on(e, n, t[n]);
  if (st)
    for (var n of st(t))
      Dn.call(t, n) && on(e, n, t[n]);
  return e;
}, vr = (e, t) => pr(e, mr(t)), $n = (e, t) => {
  var n = {};
  for (var i in e)
    Hn.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && st)
    for (var i of st(e))
      t.indexOf(i) < 0 && Dn.call(e, i) && (n[i] = e[i]);
  return n;
}, ln;
function br(e, t) {
  for (var n = 0; n < t.length; n++) {
    const i = t[n];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const r in i)
        if (r !== "default" && !(r in e)) {
          const a = Object.getOwnPropertyDescriptor(i, r);
          a && Object.defineProperty(e, r, a.get ? a : {
            enumerable: !0,
            get: () => i[r]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function ht(e) {
  return !!(e && typeof e.then == "function");
}
function tt(e, t) {
  return ht(e) ? Promise.resolve(e).then(t) : t(e);
}
function yt(e, t, n) {
  function i(r) {
    const a = t(r);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const r = n();
    return ht(r) ? r.catch(i) : r;
  } catch (r) {
    i(r);
  }
}
function un(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function _r(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Mn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function we(e) {
  return Mn(e) || [];
}
function yr(e, t) {
  return _r(t) ? we(t == null ? void 0 : t[e]) : we(t);
}
function kt(e) {
  return Array.from(new Set(e));
}
function Un(e) {
  return e && e.replace(/\/+$/, "");
}
function Er(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const wr = (e, t) => fetch(e, t);
function xr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Fn = (e = wr) => (t, n) => {
  let i = xr(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function Le(e) {
  let t = [];
  return Object.freeze({
    listen(n) {
      const i = (r) => {
        n(r);
      };
      return t.push(i), {
        unsubscribe() {
          t = t.filter((r) => i !== r);
        }
      };
    },
    emit(n) {
      e() && t.forEach((i) => i({ value: n }));
    }
  });
}
function Tr(e, t, n) {
  const i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function a(u) {
    const o = new Set(t());
    r.forEach((c) => {
      (u === void 0 || (u == null ? void 0 : u.findIndex((f) => o.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let s = [];
  function l() {
    if (s.length === 0)
      return;
    const u = s;
    s = [], i.forEach((d) => {
      d({ value: void 0 });
    });
    let o = /* @__PURE__ */ new Set();
    u.forEach((d) => {
      d === void 0 ? o = void 0 : o !== void 0 && d.forEach((f) => o.add(f));
    });
    const c = o ? Array.from(o.keys()) : void 0;
    a(c);
  }
  return Object.freeze({
    emit(u, o) {
      e() && (s.push(u), o ? setTimeout(l, 0) : l());
    },
    listen(u) {
      return i.add(u), {
        unsubscribe: () => {
          i.delete(u);
        }
      };
    },
    listenSome(u) {
      const o = {
        fn: (d) => {
          u(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      r.add(o);
      const c = {
        unsubscribe: () => {
          r.delete(o);
        },
        subscribeNs: (d) => (we(d).forEach((f) => o.namespaces.add(f)), d === void 0 && o.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function Cr(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const r = Object.freeze({
    onPendingLanguageChange: Le(i),
    onLanguageChange: Le(i),
    onLoadingChange: Le(i),
    onFetchingChange: Le(i),
    onInitialLoaded: Le(i),
    onRunningChange: Le(i),
    onCacheChange: Le(i),
    onUpdate: Tr(i, e, t),
    onPermanentChange: Le(i),
    onError: Le(i),
    setEmitterActive(a) {
      n = a;
    },
    on: (a, s) => {
      switch (a) {
        case "pendingLanguage":
          return r.onPendingLanguageChange.listen(s);
        case "language":
          return r.onLanguageChange.listen(s);
        case "loading":
          return r.onLoadingChange.listen(s);
        case "fetching":
          return r.onFetchingChange.listen(s);
        case "initialLoad":
          return r.onInitialLoaded.listen(s);
        case "running":
          return r.onRunningChange.listen(s);
        case "cache":
          return r.onCacheChange.listen(s);
        case "update":
          return r.onUpdate.listen(s);
        case "permanentChange":
          return r.onPermanentChange.listen(s);
        case "error":
          return r.onError.listen(s);
      }
    }
  });
  return r.onInitialLoaded.listen(() => r.onUpdate.emit()), r.onLanguageChange.listen(() => r.onUpdate.emit()), r.onCacheChange.listen(({ value: a }) => r.onUpdate.emit([a.namespace], !0)), r;
}
class cn extends Error {
  constructor(t, n, i = !1) {
    const { language: r, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${r}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = r, this.namespace = a;
  }
}
class Nr extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class dn extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Gn = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Gn(i).forEach((r, a) => {
          t.set(n + "." + a, r);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, Xe = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, Ae = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Lr(e, t, n, i, r, a, s) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let o = {}, c = 0;
  function d(b, A, m) {
    const w = Ae(b);
    u.set(w, {
      data: Gn(A),
      version: m
    }), e.onCacheChange.emit(b);
  }
  async function f(b) {
    function A(g) {
      const x = new cn(b, g);
      throw e.onError.emit(x), console.error(x), x;
    }
    const m = t(b);
    if (ht(m)) {
      const g = await m.catch(A);
      if (g !== void 0)
        return g;
    }
    const w = o[Ae(b)];
    if (typeof w == "function")
      try {
        return await w();
      } catch (g) {
        A(g);
      }
    else
      return w;
  }
  async function v(b, A) {
    let m;
    if (A)
      try {
        m = await n(b);
      } catch (w) {
        const g = new cn(b, w, !0);
        e.onError.emit(g), console.warn(g);
      }
    return m || (m = await f(b)), m;
  }
  const E = Object.freeze({
    addStaticData(b) {
      b && (o = Object.assign(Object.assign({}, o), b), Object.entries(b).forEach(([A, m]) => {
        if (typeof m != "function") {
          const w = Xe(A), g = u.get(A);
          (!g || g.version === 0) && d(w, m, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(b, A) {
      d(b, A, c);
    },
    exists(b, A = !1) {
      const m = u.get(Ae(b));
      return m && A ? m.version === c : !!m;
    },
    getRecord(b) {
      var A;
      return (A = u.get(Ae(i(b)))) === null || A === void 0 ? void 0 : A.data;
    },
    getTranslation(b, A) {
      var m;
      return (m = u.get(Ae(b))) === null || m === void 0 ? void 0 : m.data.get(A);
    },
    getTranslationNs(b, A, m) {
      var w;
      for (const g of b)
        for (const x of A) {
          const T = (w = u.get(Ae({ language: x, namespace: g }))) === null || w === void 0 ? void 0 : w.data.get(m);
          if (T != null)
            return [g];
        }
      return kt(b);
    },
    getTranslationFallback(b, A, m) {
      var w;
      for (const g of b)
        for (const x of A) {
          const T = (w = u.get(Ae({ language: x, namespace: g }))) === null || w === void 0 ? void 0 : w.data.get(m);
          if (T != null)
            return T;
        }
    },
    changeTranslation(b, A, m) {
      var w;
      const g = (w = u.get(Ae(b))) === null || w === void 0 ? void 0 : w.data;
      g == null || g.set(A, m), e.onCacheChange.emit(Object.assign(Object.assign({}, b), { key: A }));
    },
    isFetching(b) {
      if (r())
        return !0;
      if (b === void 0)
        return l.size > 0;
      const A = we(b);
      return !!Array.from(l.keys()).find((m) => A.includes(Xe(m).namespace));
    },
    isLoading(b, A) {
      const m = we(A);
      return !!(r() || Array.from(l.keys()).find((w) => {
        const g = Xe(w);
        return (!m.length || m.includes(g.namespace)) && !E.exists({
          namespace: g.namespace,
          language: b
        });
      }));
    },
    async loadRecords(b, A) {
      const m = b.map((g) => {
        const x = i(g), T = Ae(x), h = l.get(T);
        if (h)
          return {
            new: !1,
            promise: h,
            keyObject: x,
            cacheKey: T
          };
        const C = v(x, A) || Promise.resolve(void 0);
        return l.set(T, C), {
          new: !0,
          promise: C,
          keyObject: x,
          cacheKey: T
        };
      });
      a.notify(), s.notify();
      const w = await Promise.all(m.map((g) => g.promise));
      return m.forEach((g, x) => {
        const T = l.get(g.cacheKey) !== g.promise;
        if (g.new && !T) {
          l.delete(g.cacheKey);
          const h = w[x];
          h ? E.addRecord(g.keyObject, h) : E.getRecord(g.keyObject) || E.addRecord(g.keyObject, {});
        }
      }), a.notify(), s.notify(), m.map((g) => E.getRecord(g.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([A, m]) => Object.assign(Object.assign({}, Xe(A)), { data: m.data }));
    }
  });
  return E;
}
function Vn(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
const Ar = {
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
}, Pt = "invalid", Sr = "https://app.tolgee.io", kr = ({ key: e }) => e, Pr = {
  defaultNs: "",
  observerOptions: Ar,
  observerType: "invisible",
  onFormatError: Pt,
  apiUrl: Sr,
  fetch: Fn(),
  onTranslationMissing: kr
}, Ot = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function fn(e, t) {
  const n = Ot(Pr, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Un(n.apiUrl), e != null && e.fetch && (n.fetch = Fn(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Or(e, t, n, i, r, a, s, l) {
  const u = {
    ui: void 0
  }, o = {
    formatters: [],
    finalFormatter: void 0,
    observer: void 0,
    devBackend: void 0,
    backends: [],
    ui: void 0,
    languageDetector: void 0,
    languageStorage: void 0
  }, c = async ({ keysAndDefaults: p, target: L }) => {
    var k;
    const B = p.map(({ key: G, ns: oe, defaultValue: me }) => ({
      key: G,
      defaultValue: me,
      fallbackNamespaces: i(oe),
      namespace: r({ key: G, ns: oe })[0],
      translation: a({
        key: G,
        ns: oe
      })
    }));
    (k = o.ui) === null || k === void 0 || k.handleElementClick(B, L);
  }, d = (p, L) => {
    var k;
    return ((k = o.observer) === null || k === void 0 ? void 0 : k.findPositions(p, L)) || [];
  };
  function f(p) {
    const L = a({
      key: p.key,
      ns: p.ns
    });
    return P.formatTranslation(Object.assign(Object.assign({}, p), { translation: L, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function E(p) {
    o.observer = p == null ? void 0 : p();
  }
  function b() {
    return !!o.observer;
  }
  function A(p) {
    p && o.formatters.push(p);
  }
  function m(p) {
    o.finalFormatter = p;
  }
  function w(p) {
    u.ui = p;
  }
  function g() {
    return !!u.ui;
  }
  function x(p) {
    o.languageStorage = p;
  }
  function T(p) {
    o.languageDetector = p;
  }
  function h() {
    return yt(l.onError, (p) => new dn("Tolgee: Failed to load language", p), () => {
      var p;
      return (p = o.languageStorage) === null || p === void 0 ? void 0 : p.getLanguage(v());
    });
  }
  function C() {
    if (!o.languageDetector)
      return;
    const p = n();
    return yt(l.onError, (L) => new Nr("Tolgee: Failed to detect language", L), () => {
      var L;
      return (L = o.languageDetector) === null || L === void 0 ? void 0 : L.getLanguage(Object.assign({ availableLanguages: p }, v()));
    });
  }
  function R(p) {
    p && o.backends.push(p);
  }
  function D(p) {
    o.devBackend = p;
  }
  function N(p, L) {
    const k = Object.freeze({
      setFinalFormatter: m,
      addFormatter: A,
      setObserver: E,
      hasObserver: b,
      setUi: w,
      hasUi: g,
      setDevBackend: D,
      addBackend: R,
      setLanguageDetector: T,
      setLanguageStorage: x
    });
    L(p, k);
  }
  const P = Object.freeze({
    addPlugin: N,
    findPositions: d,
    run() {
      var p, L;
      const { apiKey: k, apiUrl: B, projectId: G, observerOptions: oe, tagNewKeys: me, filterTag: We } = t();
      o.ui = (p = u.ui) === null || p === void 0 ? void 0 : p.call(u, {
        apiKey: k,
        apiUrl: B,
        projectId: G,
        highlight: P.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (O) => l.onPermanentChange.emit(O),
        tagNewKeys: me,
        filterTag: We
      }), (L = o.observer) === null || L === void 0 || L.run({
        mouseHighlight: !0,
        options: oe,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var p;
      o.ui = void 0, (p = o.observer) === null || p === void 0 || p.stop();
    },
    getLanguageStorage() {
      return o.languageStorage;
    },
    getInitialLanguage() {
      const p = n(), L = h();
      return tt(L, (k) => (!p || p.includes(k)) && k ? k : C());
    },
    setStoredLanguage(p) {
      return yt(l.onError, (L) => new dn("Tolgee: Failed to store language", L), () => {
        var L;
        return (L = o.languageStorage) === null || L === void 0 ? void 0 : L.setLanguage(p, v());
      });
    },
    getDevBackend() {
      return o.devBackend;
    },
    getBackendRecord: async ({ language: p, namespace: L }) => {
      for (const k of o.backends) {
        const B = await k.getRecord(Object.assign({
          language: p,
          namespace: L
        }, v()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: p, namespace: L }) => {
      var k;
      const { apiKey: B, apiUrl: G, projectId: oe, filterTag: me } = t();
      return (k = o.devBackend) === null || k === void 0 ? void 0 : k.getRecord(Object.assign({
        apiKey: B,
        apiUrl: G,
        projectId: oe,
        language: p,
        namespace: L,
        filterTag: me
      }, v()));
    },
    getLanguageDetector() {
      return o.languageDetector;
    },
    retranslate() {
      var p;
      (p = o.observer) === null || p === void 0 || p.retranslate();
    },
    highlight: (p, L) => {
      var k, B;
      return ((B = (k = o.observer) === null || k === void 0 ? void 0 : k.highlight) === null || B === void 0 ? void 0 : B.call(k, p, L)) || { unhighlight() {
      } };
    },
    unwrap(p) {
      var L;
      return o.observer ? (L = o.observer) === null || L === void 0 ? void 0 : L.unwrap(p) : { text: p, keys: [] };
    },
    wrap(p) {
      var L;
      return o.observer ? (L = o.observer) === null || L === void 0 ? void 0 : L.wrap(p) : p.translation;
    },
    hasDevBackend() {
      return !!P.getDevBackend();
    },
    formatTranslation(p) {
      var L, { formatEnabled: k } = p, B = Vn(p, ["formatEnabled"]);
      const { key: G, translation: oe, defaultValue: me, noWrap: We, params: O, ns: le, orEmpty: ne } = B, ve = oe ?? me;
      let nn = "";
      oe == null && (nn = t().onTranslationMissing(B));
      let be = ve ?? (ne ? "" : nn);
      const Je = e(), rn = k || !(!((L = o.observer) === null || L === void 0) && L.outputNotFormattable), an = ($e) => o.observer && !We ? o.observer.wrap({
        key: G,
        translation: $e,
        defaultValue: me,
        params: O,
        ns: le
      }) : $e;
      be = an(be);
      try {
        if (ve && Je && rn)
          for (const $e of o.formatters)
            be = $e.format({
              translation: be,
              language: Je,
              params: O
            });
        o.finalFormatter && ve && Je && rn && (be = o.finalFormatter.format({
          translation: be,
          language: Je,
          params: O
        }));
      } catch ($e) {
        console.error($e);
        const Ai = Er($e) || Pt, _t = t().onFormatError, sn = typeof _t;
        sn === "string" ? be = _t : sn === "function" ? be = _t(Ai, B) : be = Pt, be = an(be);
      }
      return be;
    }
  });
  return P;
}
const hn = (e, t, n) => {
  let i = e;
  return Object.freeze({
    init(r) {
      i = r;
    },
    notify() {
      const r = t();
      i !== r && n(r), i = r;
    }
  });
};
function Br(e, t, n) {
  let i = fn(), r;
  const a = Object.freeze({
    init(s) {
      i = fn(s, i);
    },
    isRunning() {
      return i.isRunning;
    },
    setRunning(s) {
      i.isRunning !== s && (i.isRunning = s, n.emit(s));
    },
    isInitialLoading() {
      return i.isInitialLoading;
    },
    setInitialLoading(s) {
      i.isInitialLoading = s;
    },
    getLanguage() {
      return i.language || i.initialOptions.language;
    },
    setLanguage(s) {
      i.language !== s && (i.language = s, e.emit(s));
    },
    getPendingLanguage() {
      return i.pendingLanguage || a.getLanguage();
    },
    setPendingLanguage(s) {
      i.pendingLanguage !== s && (i.pendingLanguage = s, t.emit(s));
    },
    getInitialOptions() {
      return Object.assign(Object.assign({}, i.initialOptions), r);
    },
    addActiveNs(s) {
      we(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 ? i.activeNamespaces.set(u, o + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(s) {
      we(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 && o > 1 ? i.activeNamespaces.set(u, o - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return kt([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...we(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const l = s || a.getLanguage();
      return l ? kt([
        l,
        ...yr(l, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return we(i.initialOptions.fallbackNs);
    },
    getDefaultNs(s) {
      return s === void 0 ? i.initialOptions.defaultNs : s;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const s = Object.keys(i.initialOptions.staticData).map((l) => Xe(l).language);
        return Array.from(new Set(s));
      }
    },
    withDefaultNs(s) {
      return {
        namespace: s.namespace === void 0 ? a.getInitialOptions().defaultNs : s.namespace,
        language: s.language
      };
    },
    overrideCredentials(s) {
      s ? r = Object.assign(Object.assign({}, s), { apiUrl: Un(s.apiUrl) }) : r = void 0;
    }
  });
  return a;
}
function Ir(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Vn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const ot = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Ir(i)), n)), n;
};
function Rr({ options: e }) {
  const t = Cr(u, o), n = hn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = hn(!1, () => T.isLoading(), t.onLoadingChange.emit), r = Br(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Or(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, A, m, f, t), s = Lr(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && v(e);
  let l;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function o(h) {
    return r.getDefaultNs(h);
  }
  function c(h) {
    return [...we(o(h)), ...u()];
  }
  function d(h) {
    return [
      ...we(h ?? o()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(h, C, R) {
    const D = r.withDefaultNs(h), N = s.getTranslation(D, C);
    return s.changeTranslation(D, C, R), {
      revert() {
        s.changeTranslation(D, C, N);
      }
    };
  }
  function v(h) {
    r.init(h), s.addStaticData(r.getInitialOptions().staticData);
  }
  function E(h, C) {
    const R = r.getFallbackLangs(h), D = d(C), N = [];
    return R.forEach((P) => {
      D.forEach((p) => {
        s.exists({ language: P, namespace: p }, !0) || N.push({ language: P, namespace: p });
      });
    }), N;
  }
  function b(h, C) {
    const R = E(h, C);
    if (R.length)
      return tt(T.loadRecords(R), () => {
      });
  }
  function A({ key: h, ns: C }) {
    const R = r.getFallbackLangs(), D = c(C ?? void 0);
    return s.getTranslationNs(D, R, h);
  }
  function m({ key: h, ns: C, language: R }) {
    const D = c(C ?? void 0), N = r.getFallbackLangs(R);
    return s.getTranslationFallback(D, N, h);
  }
  function w() {
    const h = tt(g(), () => b());
    if (ht(h))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(h).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function g() {
    if (r.getLanguage())
      return;
    const C = a.getInitialLanguage();
    return tt(C, (R) => {
      const D = R || r.getInitialOptions().defaultLanguage;
      D && r.setLanguage(D);
    });
  }
  function x() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(un("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(un(["defaultLanguage", "language"]));
  }
  const T = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: v,
    getTranslation: m,
    changeTranslation: f,
    getTranslationNs: A,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: E,
    async changeLanguage(h) {
      r.getPendingLanguage() === h && r.getLanguage() === h || (r.setPendingLanguage(h), r.isRunning() && await b(h), h === r.getPendingLanguage() && (r.setLanguage(h), await a.setStoredLanguage(h)));
    },
    async addActiveNs(h, C) {
      C || r.addActiveNs(h), r.isRunning() && await b(void 0, h);
    },
    loadRecords(h) {
      return s.loadRecords(h, T.isDev());
    },
    async loadRecord(h) {
      return (await T.loadRecords([h]))[0];
    },
    isLoading(h) {
      return s.isLoading(r.getLanguage(), h);
    },
    isLoaded(h) {
      const C = r.getLanguage();
      if (!C)
        return !1;
      const R = r.getFallbackLangs(C), D = d(h), N = [];
      return R.forEach((P) => {
        D.forEach((p) => {
          s.exists({ language: P, namespace: p }) || N.push({ language: P, namespace: p });
        });
      }), N.length === 0;
    },
    t: (...h) => {
      const C = ot(...h), R = m(C);
      return a.formatTranslation(Object.assign(Object.assign({}, C), { translation: R }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return x(), r.isRunning() || (r.setRunning(!0), a.run(), l = w()), Promise.resolve(l);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return T;
}
function Hr(e) {
  const t = Rr({
    options: e
  });
  t.isDev() && t.invalidate();
  function n(r) {
    const a = t.isRunning();
    a && t.stop(), r(), t.isDev() && t.invalidate(), a && t.run();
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
    overrideCredentials(r) {
      n(() => t.overrideCredentials(r));
    },
    /**
     * Add tolgee plugin after initialization.
     *
     * When called in running state, tolgee stops and runs again.
     */
    addPlugin(r) {
      r && n(() => t.addPlugin(i, r));
    },
    /**
     * Updates options after instance creation. Extends existing options,
     * so it only changes the fields, that are listed.
     *
     * When called in running state, tolgee stops and runs again.
     */
    updateOptions(r) {
      r && n(() => t.init(r));
    }
  });
  return i;
}
const Dr = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Ot(e.options, n), t;
    },
    init(n) {
      const i = Hr(Ot(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, jn = 0, Bt = 1, $r = 2;
let Mr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === jn ? r = "Empty parameter" : t === Bt ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function gn(e) {
  return /\s/.test(e);
}
const Pe = 0, It = 1, nt = 2, Et = 3, wt = 4, Ur = /* @__PURE__ */ new Set([
  nt,
  It,
  Pe
]), Rt = "'", Fr = /* @__PURE__ */ new Set(["{", "}", Rt]), Gr = (e) => /[0-9a-zA-Z_]/.test(e);
function Vr(e) {
  let t = Pe, n = "", i = "", r = "";
  const a = [], s = [];
  let l = 0;
  function u(f) {
    throw new Mr(f, l, e);
  }
  const o = () => {
    a.push(n), n = "";
  }, c = () => {
    Gr(r) || u(Bt), i += r;
  }, d = () => {
    i === "" && u(jn), s.push(i), i = "";
  };
  for (l = 0; l < e.length; l++)
    switch (r = e[l], t) {
      case Pe:
        r === Rt ? (n += r, t = It) : r === "{" ? (o(), t = Et) : (n += r, t = Pe);
        break;
      case It:
        Fr.has(r) ? (n = n.slice(0, -1) + r, t = nt) : (n += r, t = Pe);
        break;
      case nt:
        r === Rt ? t = Pe : (n += r, t = nt);
        break;
      case Et:
        r === "}" ? (d(), t = Pe) : gn(r) ? i !== "" && (d(), t = wt) : (c(), t = Et);
        break;
      case wt:
        r == "}" ? t = Pe : gn(r) ? t = wt : u(Bt);
    }
  return Ur.has(t) || u($r), o(), [a, s];
}
function jr(e, t) {
  const [n, i] = Vr(e), r = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const s = t == null ? void 0 : t[i[a - 1]];
    if (s === void 0)
      throw new Error(`Missing parameter "${i[a - 1]}" in "${e}"`);
    r.push(String(s)), r.push(n[a]);
  }
  return r.join("");
}
function zr() {
  return {
    format: ({ translation: e, params: t }) => jr(e, t)
  };
}
const qr = () => (e, t) => (t.setFinalFormatter(zr()), e);
var xt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, pn = {};
(function(e) {
  function t(m, w) {
    var g;
    return m instanceof Buffer ? g = m : g = Buffer.from(m.buffer, m.byteOffset, m.byteLength), g.toString(w);
  }
  var n = function(m) {
    return Buffer.from(m);
  };
  function i(m) {
    for (var w = 0, g = Math.min(256 * 256, m.length + 1), x = new Uint16Array(g), T = [], h = 0; ; ) {
      var C = w < m.length;
      if (!C || h >= g - 1) {
        var R = x.subarray(0, h), D = R;
        if (T.push(String.fromCharCode.apply(null, D)), !C)
          return T.join("");
        m = m.subarray(w), w = 0, h = 0;
      }
      var N = m[w++];
      if ((N & 128) === 0)
        x[h++] = N;
      else if ((N & 224) === 192) {
        var P = m[w++] & 63;
        x[h++] = (N & 31) << 6 | P;
      } else if ((N & 240) === 224) {
        var P = m[w++] & 63, p = m[w++] & 63;
        x[h++] = (N & 31) << 12 | P << 6 | p;
      } else if ((N & 248) === 240) {
        var P = m[w++] & 63, p = m[w++] & 63, L = m[w++] & 63, k = (N & 7) << 18 | P << 12 | p << 6 | L;
        k > 65535 && (k -= 65536, x[h++] = k >>> 10 & 1023 | 55296, k = 56320 | k & 1023), x[h++] = k;
      }
    }
  }
  function r(m) {
    for (var w = 0, g = m.length, x = 0, T = Math.max(32, g + (g >>> 1) + 7), h = new Uint8Array(T >>> 3 << 3); w < g; ) {
      var C = m.charCodeAt(w++);
      if (C >= 55296 && C <= 56319) {
        if (w < g) {
          var R = m.charCodeAt(w);
          (R & 64512) === 56320 && (++w, C = ((C & 1023) << 10) + (R & 1023) + 65536);
        }
        if (C >= 55296 && C <= 56319)
          continue;
      }
      if (x + 4 > h.length) {
        T += 8, T *= 1 + w / m.length * 2, T = T >>> 3 << 3;
        var D = new Uint8Array(T);
        D.set(h), h = D;
      }
      if ((C & 4294967168) === 0) {
        h[x++] = C;
        continue;
      } else if ((C & 4294965248) === 0)
        h[x++] = C >>> 6 & 31 | 192;
      else if ((C & 4294901760) === 0)
        h[x++] = C >>> 12 & 15 | 224, h[x++] = C >>> 6 & 63 | 128;
      else if ((C & 4292870144) === 0)
        h[x++] = C >>> 18 & 7 | 240, h[x++] = C >>> 12 & 63 | 128, h[x++] = C >>> 6 & 63 | 128;
      else
        continue;
      h[x++] = C & 63 | 128;
    }
    return h.slice ? h.slice(0, x) : h.subarray(0, x);
  }
  var a = "Failed to ", s = function(m, w, g) {
    if (m)
      throw new Error("".concat(a).concat(w, ": the '").concat(g, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : r;
  function o() {
    this.encoding = "utf-8";
  }
  o.prototype.encode = function(m, w) {
    return s(w && w.stream, "encode", "stream"), u(m);
  };
  function c(m) {
    var w;
    try {
      var g = new Blob([m], { type: "text/plain;charset=UTF-8" });
      w = URL.createObjectURL(g);
      var x = new XMLHttpRequest();
      return x.open("GET", w, !1), x.send(), x.responseText;
    } finally {
      w && URL.revokeObjectURL(w);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = i;
  l ? v = t : d && (v = function(m) {
    try {
      return c(m);
    } catch {
      return i(m);
    }
  });
  var E = "construct 'TextDecoder'", b = "".concat(a, " ").concat(E, ": the ");
  function A(m, w) {
    s(w && w.fatal, E, "fatal"), m = m || "utf-8";
    var g;
    if (l ? g = Buffer.isEncoding(m) : g = f.indexOf(m.toLowerCase()) !== -1, !g)
      throw new RangeError("".concat(b, " encoding label provided ('").concat(m, "') is invalid."));
    this.encoding = m, this.fatal = !1, this.ignoreBOM = !1;
  }
  A.prototype.decode = function(m, w) {
    s(w && w.stream, "decode", "stream");
    var g;
    return m instanceof Uint8Array ? g = m : m.buffer instanceof ArrayBuffer ? g = new Uint8Array(m.buffer) : g = new Uint8Array(m), v(g, this.encoding);
  }, e.TextEncoder = e.TextEncoder || o, e.TextDecoder = e.TextDecoder || A;
})(typeof window < "u" ? window : xt);
const Wr = /* @__PURE__ */ br({
  __proto__: null,
  default: pn
}, [pn]);
(ln = console.assert) == null || ln.call(console, Wr);
function Xr(e, t) {
  const n = (i) => {
    var r, a;
    e.includes((r = i.data) == null ? void 0 : r.type) && t((a = i.data) == null ? void 0 : a.data);
  };
  return window.addEventListener("message", n, !1), {
    unsubscribe() {
      window.removeEventListener("message", n);
    }
  };
}
function Zr({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: r = 300
}) {
  let a = !1;
  const s = () => new Promise((u, o) => {
    const c = Xr(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(E, r);
    function f(b) {
      clearTimeout(d), v(), u(b);
    }
    function v() {
      c.unsubscribe();
    }
    function E() {
      v(), o();
    }
  });
  return {
    cancel() {
      a = !0;
    },
    promise: (async () => {
      for (let u = 0; u < i; u++) {
        if (a)
          return new Promise(() => {
          });
        try {
          return await s();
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
function Yr() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: r } = Zr({
      message: "TOLGEE_READY",
      recievingMessage: ["TOLGEE_PLUGIN_READY", "TOLGEE_PLUGIN_UPDATED"],
      data: n,
      attempts: 4
    });
    return e = i, r;
  }
  return {
    update: t
  };
}
const Kr = "tolgee-in-context-tools.umd.min.js", Jr = "@tolgee/in-context-tools", Qr = "InContextTools", ea = "https://cdn.jsdelivr.net/npm";
function ta(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (r) => n(r.error)), document.head.appendChild(i);
  });
}
let Tt = null;
function na(e) {
  return Tt || (Tt = ta(
    `${ea}/@tolgee/web@${e}/dist/${Kr}`
  ).then(() => window[Jr][Qr])), Tt;
}
const zn = "__tolgee_apiKey", qn = "__tolgee_apiUrl";
function mn() {
  const e = sessionStorage.getItem(zn) || void 0, t = sessionStorage.getItem(qn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function ia() {
  sessionStorage.removeItem(zn), sessionStorage.removeItem(qn);
}
function ra(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Wn = () => (e) => e;
const aa = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
aa() && (Wn = () => (e) => {
  const t = Yr(), n = () => ({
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
    const a = await na(
      "prerelease"
    );
    return (s) => {
      const l = mn();
      return s.addPlugin(a({ credentials: l })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && ra(() => {
      t.update(n()).catch(ia);
    });
  }), mn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const sa = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = $n(r, ["signal"]);
  const l = new AbortController();
  return new Promise((u, o) => {
    const c = e(t, Fe({ signal: l.signal }, s));
    let d = !1;
    function f(b) {
      !d && u(b), d = !0;
    }
    function v(b) {
      !d && o(b), d = !0;
    }
    function E() {
      const b = new Error(`TIMEOUT: ${t}`);
      l.abort(b), v(b);
    }
    if (a && a.addEventListener("abort", E), n !== void 0) {
      const b = setTimeout(E, n);
      c.finally(() => clearTimeout(b));
    }
    c.catch(v).then(f);
  });
};
function vn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const oa = ({ namespace: e, language: t, prefix: n }) => e ? `${vn(n)}/${e}/${t}.json` : `${vn(n)}/${t}.json`;
function la(e) {
  return e.json();
}
const bn = {
  prefix: "/i18n",
  getPath: oa,
  getData: la,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ua(e) {
  const t = vr(Fe(Fe({}, bn), e), {
    headers: Fe(Fe({}, bn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: r,
    headers: a,
    timeout: s,
    fallbackOnFail: l
  } = t, u = $n(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: o, language: c, fetch: d }) {
      const f = i({
        namespace: o,
        language: c,
        prefix: n
      });
      try {
        const v = await sa(d, f, s, Fe({
          headers: a
        }, u));
        if (!v.ok)
          throw new Error(`${v.url} ${v.status}`);
        return await r(v);
      } catch (v) {
        if (l)
          return;
        throw v;
      }
    }
  };
}
const ca = (e) => (t, n) => (n.addBackend(ua(e)), t);
function da() {
  return Dr().use(Wn());
}
const fa = () => (e) => e;
K({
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
    const t = On("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = U(() => t.value.tolgee);
    if (!n.value)
      throw new Error("Tolgee instance not provided");
    if (t.value.isInitialRender) {
      if (!e.staticData || !e.language)
        throw new Error('TolgeeProvider: "staticData" and "language" props are required for SSR.');
      if (n.value.setEmitterActive(!1), n.value.addStaticData(e.staticData), n.value.changeLanguage(e.language), n.value.setEmitterActive(!0), !n.value.isLoaded()) {
        const r = n.value.getRequiredRecords(e.language).map(({ namespace: a, language: s }) => a ? `${a}:${s}` : s).filter((a) => {
          var s;
          return !(!((s = e.staticData) === null || s === void 0) && s[a]);
        });
        console.warn(`Tolgee: Missing records in "staticData" for proper SSR functionality: ${r.map((a) => `"${a}"`).join(", ")}`);
      }
    }
    Yt(() => {
      t.value.isInitialRender = !1;
    });
    const i = Y(!n.value.isLoaded());
    return ki(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Bn(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Xn = (e) => {
  const t = Mn(e), n = On("tolgeeContext"), i = U(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = Y(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), Bn(() => {
    a == null || a.unsubscribe(), i.value.removeActiveNs(t);
  });
  const s = Y(!i.value.isLoaded(t)), l = (o) => {
    a.subscribeNs(o);
  };
  function u() {
    return (o) => {
      var c;
      const d = (c = o.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return l(d), i.value.t(Object.assign(Object.assign({}, o), { ns: d }));
    };
  }
  return { t: r, isLoading: s };
};
K({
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
    Object.keys(this.$slots).forEach((r) => {
      e[r] = this.$slots[r]();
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
const Ue = (e) => {
  const { t, isLoading: n } = Xn(e);
  return { t: U(() => (...r) => {
    const a = ot(...r);
    return t.value(a);
  }), isLoading: n };
}, ha = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), r = Y({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", r), i) {
      const a = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...l) => {
        const u = ot(...l);
        return n.t(Object.assign({}, u));
      } }), s = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...l) => {
        const u = ot(...l);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      r.value.tolgee = s(), Te(() => r.value.isInitialRender, (l) => {
        l || (r.value.tolgee = a());
      });
    }
    r.value.tolgee.on("cache", () => {
      r.value.tolgee = Object.freeze(Object.assign({}, r.value.tolgee));
    }), e.config.globalProperties.$t = (...a) => r.value.tolgee.t(...a), e.config.globalProperties.$tolgee = r.value.tolgee;
  }
}, ga = ["disabled", "aria-label"], pa = {
  key: 0,
  class: "gs-copy-button__label"
}, ma = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, va = 2e3, ba = /* @__PURE__ */ K({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Ue(), a = Y("idle");
    let s, l = !1;
    const u = U(() => n.disabled || n.text === ""), o = U(() => !n.label), c = U(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = U(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(E) {
      a.value = E, clearTimeout(s), s = setTimeout(() => a.value = "idle", va);
    }
    async function v() {
      var E;
      if (!u.value) {
        try {
          if (!((E = navigator.clipboard) != null && E.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (b) {
          if (l) return;
          f("failed"), i("error", b);
          return;
        }
        l || (f("copied"), i("copied"));
      }
    }
    return dt(() => {
      l = !0, clearTimeout(s);
    }), (E, b) => (_(), S("button", {
      type: "button",
      class: re([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": o.value }
      ]),
      disabled: u.value,
      "aria-label": o.value ? M(r)("copy") : void 0,
      onClick: v
    }, [
      W(M(ye), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: V(() => [
          he(j(d.value), 1)
        ]),
        _: 1
      }),
      o.value ? z("", !0) : (_(), S("span", pa, [
        (_(!0), S(J, null, ue(c.value, (A, m) => (_(), S("span", {
          key: m,
          class: re([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": m === a.value }
          ])
        }, j(A), 3))), 128))
      ])),
      H("span", ma, j(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, ga));
  }
}), Zn = /* @__PURE__ */ ae(ba, [["__scopeId", "data-v-cca9e044"]]), _a = { class: "gs-code-block__header" }, ya = {
  key: 0,
  class: "gs-code-block__title"
}, Ea = { class: "gs-code-block__pre" }, wa = /* @__PURE__ */ K({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Ue();
    return (i, r) => (_(), S("div", {
      class: re(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      H("div", _a, [
        t.title ? (_(), S("span", ya, j(t.title), 1)) : z("", !0),
        W(Zn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: M(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      H("pre", Ea, [
        H("code", null, j(t.code), 1)
      ])
    ], 2));
  }
}), xa = /* @__PURE__ */ ae(wa, [["__scopeId", "data-v-0e5a9a88"]]), Ta = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Ca = {
  key: 0,
  class: "gs-color-picker-label"
}, Na = /* @__PURE__ */ K({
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
    const n = e, i = t, { t: r } = Ue(), a = U(() => n.placeholder ?? r.value("select_a_color")), s = U(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = U(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = U(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), o = Y(!1);
    function c() {
      n.disabled || (o.value = !0);
    }
    function d(f) {
      var v;
      i("update:modelValue", ""), (v = f.currentTarget.closest(".gs-color-picker")) == null || v.focus();
    }
    return (f, v) => (_(), Q(M(Jt), {
      modelValue: o.value,
      "onUpdate:modelValue": v[3] || (v[3] = (E) => o.value = E),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: V(({ props: E }) => [
        H("div", pe({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, E, {
          onClick: v[1] || (v[1] = Se(() => {
          }, ["stop"])),
          onKeydown: [
            Ge(Se(c, ["prevent"]), ["enter"]),
            Ge(Se(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (_(), S("label", Ca, j(e.label), 1)) : z("", !0),
          W(M(Gi), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (b) => i("update:modelValue", b))
          }, ft({
            prepend: V(() => [
              H("div", {
                style: _e({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: V(() => [
                W(M(ye), {
                  "aria-label": M(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Se(d, ["stop"]),
                  onKeydown: [
                    Ge(Se(d, ["prevent", "stop"]), ["enter"]),
                    Ge(Se(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Ta)
      ]),
      default: V(() => [
        W(M(Mi), null, {
          default: V(() => [
            W(M(Ui), { class: "pa-0" }, {
              default: V(() => [
                W(M(Fi), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": v[2] || (v[2] = (E) => i("update:modelValue", E))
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
}), La = /* @__PURE__ */ ae(Na, [["__scopeId", "data-v-3fb49d05"]]), Aa = {
  key: 0,
  class: "gs-amount-picker__header"
}, Sa = {
  key: 0,
  class: "gs-amount-picker__label"
}, ka = ["aria-label"], Pa = ["aria-pressed", "disabled", "onClick"], Oa = ["aria-pressed", "aria-label", "disabled"], Ba = {
  key: 1,
  class: "gs-amount-picker__result"
}, Ia = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Ra = { class: "gs-amount-picker__field" }, Ha = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], Da = {
  key: 0,
  class: "gs-amount-picker__unit"
}, $a = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Ma = /* @__PURE__ */ K({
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
    const n = e, i = t, { t: r } = Ue(), a = (O) => n.presets.some((le) => le.value === O), s = Y(n.modelValue > 0 && !a(n.modelValue)), l = U(() => n.otherLabel ?? r.value("amount_picker_other")), u = U(() => n.emptyText ?? r.value("amount_picker_empty")), o = U(() => !s.value && n.modelValue > 0), c = U(() => !s.value && n.modelValue <= 0);
    function d(O) {
      return !s.value && O.value === n.modelValue;
    }
    function f(O) {
      if (n.disabled) return;
      D = !0;
      const le = d(O);
      s.value = !1, T = !1, h = !1, m.value = !1;
      const ne = le ? 0 : O.value;
      i("update:modelValue", ne), ne > 0 && i("select", { source: "preset", value: ne });
    }
    const v = Y(null), E = Y(n.modelValue > 0 ? String(n.modelValue) : ""), b = Y(null), A = (O) => {
      const le = O === "" ? 0 : Number(O);
      return Number.isNaN(le) ? 0 : le;
    }, m = Y(!1);
    function w(O) {
      E.value = O, m.value = !1;
    }
    Te(m, (O, le) => {
      le && !O && Be(() => {
        var ne;
        return (ne = b.value) == null ? void 0 : ne.validate();
      });
    });
    const g = U(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !m.value || r.value("amount_picker_unreadable"),
        (O) => O >= n.min || r.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (O) => n.max === void 0 || O <= n.max || r.value("rules.max_value", { limit: n.max })
      ]
    ), x = U(() => A(E.value));
    let T = !1, h = !1, C = !1, R = !1, D = !1;
    Te(
      () => n.modelValue,
      (O) => {
        if (s.value && document.activeElement === v.value) {
          T || (C = !0);
          return;
        }
        N(O);
      }
    );
    function N(O) {
      T = !1, h = !1, C = !1, m.value = !1, s.value = O > 0 && !a(O), A(E.value) !== O && w(O > 0 ? String(O) : "");
    }
    Te(
      () => n.presets.map((O) => O.value).join(","),
      () => {
        const O = n.modelValue;
        O <= 0 || h || (s.value = !a(O));
      }
    );
    async function P() {
      var O;
      if (!n.disabled) {
        if (D = !0, T = !1, m.value = !1, s.value) {
          h = !1, s.value = !1, w(""), i("update:modelValue", 0), await Be(), n.modelValue > 0 && !a(n.modelValue) && (s.value = !0, w(String(n.modelValue)));
          return;
        }
        h = !0, s.value = !0, await Be(), (O = v.value) == null || O.focus();
      }
    }
    function p(O) {
      if (n.disabled) return;
      const le = O.target, ne = le.value;
      E.value = ne, T = !0, h = !0, C = !1, m.value = le.validity.badInput, i("update:modelValue", Math.max(A(ne), 0));
    }
    async function L() {
      var ne, ve;
      if (n.disabled || !T) return;
      T = !1;
      const O = n.modelValue;
      if (O <= 0) return void await ((ne = b.value) == null ? void 0 : ne.validate());
      A(E.value) !== O && (w(String(O)), await Be());
      const le = await ((ve = b.value) == null ? void 0 : ve.validate());
      le != null && le.length || T || n.modelValue !== O || i("select", { source: "custom", value: O });
    }
    let k = !1;
    function B() {
      R = document.activeElement === v.value, D = !1, k = !1, R && window.addEventListener("pointerup", () => k = !0, { once: !0 });
    }
    function G() {
      if (T) return void L();
      if (C) return N(n.modelValue);
      n.modelValue > 0 && A(E.value) !== n.modelValue && w(String(n.modelValue));
    }
    function oe() {
      if (!R) return G();
      const O = () => setTimeout(() => {
        R = !1, D || G();
      });
      if (k) return void O();
      window.addEventListener("pointerup", O, { once: !0 });
    }
    function me() {
      R = !1;
    }
    function We(O) {
      document.activeElement === v.value && O.preventDefault();
    }
    return (O, le) => (_(), S("div", {
      class: re(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || O.$slots["label-aside"] ? (_(), S("div", Aa, [
        e.label ? (_(), S("span", Sa, j(e.label), 1)) : z("", !0),
        te(O.$slots, "label-aside", {}, void 0, !0)
      ])) : z("", !0),
      H("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || M(r)("amount_picker_amount"),
        style: _e({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: B,
        onPointercancel: me
      }, [
        (_(!0), S(J, null, ue(e.presets, (ne) => (_(), S("button", {
          key: ne.value,
          type: "button",
          class: re([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(ne) }
          ]),
          "aria-pressed": d(ne),
          disabled: e.disabled,
          onClick: (ve) => f(ne)
        }, [
          H("span", null, j(ne.label), 1),
          te(O.$slots, "option", {
            preset: ne,
            selected: d(ne)
          }, void 0, !0)
        ], 10, Pa))), 128)),
        H("button", {
          type: "button",
          class: re(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: P
        }, [
          W(M(ye), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          H("span", null, j(l.value), 1)
        ], 10, Oa)
      ], 44, ka),
      o.value && O.$slots.result ? (_(), S("div", Ba, [
        te(O.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (_(), S("div", Ia, [
        te(O.$slots, "empty", {}, () => [
          he(j(u.value), 1)
        ], !0)
      ])) : s.value ? (_(), Q(M(Vi), {
        key: 3,
        ref_key: "field",
        ref: b,
        class: "gs-amount-picker__validator",
        "model-value": x.value,
        rules: g.value,
        "error-messages": m.value ? M(r)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: V(({ messagesId: ne, isValid: ve }) => [
          H("div", Ra, [
            H("input", {
              ref_key: "input",
              ref: v,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: E.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || M(r)("amount_picker_amount"),
              "aria-invalid": ve.value === !1 ? !0 : void 0,
              "aria-describedby": ve.value === !1 ? ne.value : void 0,
              onInput: p,
              onKeydown: Ge(Se(L, ["prevent"]), ["enter"]),
              onBlur: oe,
              onWheel: We
            }, null, 40, Ha),
            e.unitLabel ? (_(), S("span", Da, j(e.unitLabel), 1)) : z("", !0),
            O.$slots["field-aside"] ? (_(), S("div", $a, [
              te(O.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : z("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : z("", !0)
    ], 2));
  }
}), Ua = /* @__PURE__ */ ae(Ma, [["__scopeId", "data-v-8d6d05ab"]]), Fa = ["src", "alt"], Ga = { class: "gs-media-card__title-row" }, Va = {
  key: 0,
  class: "gs-media-card__title-action"
}, ja = {
  key: 1,
  class: "gs-media-card__media-extra"
}, za = {
  key: 0,
  class: "gs-media-card__body"
}, qa = {
  key: 0,
  class: "gs-media-card__footer"
}, Wa = /* @__PURE__ */ K({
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
    return (t, n) => (_(), S("article", {
      class: re(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      H("div", {
        class: "gs-media-card__band",
        style: _e({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (_(), S("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Fa)) : z("", !0),
        H("div", Ga, [
          (_(), Q(Ye(e.titleTag), { class: "gs-media-card__title" }, {
            default: V(() => [
              he(j(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (_(), S("div", Va, [
            te(t.$slots, "title-action", {}, void 0, !0)
          ])) : z("", !0)
        ]),
        t.$slots["media-extra"] ? (_(), S("div", ja, [
          te(t.$slots, "media-extra", {}, void 0, !0)
        ])) : z("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (_(), S("div", za, [
        te(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (_(), S("div", qa, [
          te(t.$slots, "footer", {}, void 0, !0)
        ])) : z("", !0)
      ])) : z("", !0)
    ], 2));
  }
}), Xa = /* @__PURE__ */ ae(Wa, [["__scopeId", "data-v-a78d424a"]]);
function Ie(e) {
  return (e ?? []).some((t) => t.type === Pi ? !1 : t.type === Oi ? typeof t.children == "string" && t.children.trim() !== "" : t.type === J ? Ie(t.children) : !0);
}
const Me = (e) => e.nodes ?? [];
Me.props = ["nodes"];
const Za = { class: "gs-side-sheet__header" }, Ya = { class: "gs-side-sheet__heading" }, Ka = ["id"], Ja = ["aria-label"], Qa = { class: "gs-side-sheet__body" }, es = {
  key: 0,
  class: "gs-side-sheet__footer"
}, ts = 1e3;
let Ht = null, Dt = 0;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    Ht = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null, Dt = Date.now();
  },
  !0
), document.addEventListener("pointerup", () => Dt = Date.now(), !0));
const ns = /* @__PURE__ */ K({
  name: "GsSideSheet",
  inheritAttrs: !1,
  __name: "GsSideSheet",
  props: {
    modelValue: { type: Boolean },
    width: { default: 760 },
    title: { default: void 0 },
    ariaLabel: { default: void 0 },
    closeLabel: { default: void 0 },
    keepContent: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "afterEnter", "afterLeave"],
  setup(e, { emit: t }) {
    const n = e, i = Y(n.modelValue), r = Y(!1);
    Te(
      () => n.modelValue,
      (h) => {
        h && (i.value = !0, r.value = !1);
      }
    );
    const a = t, { t: s } = Ue(), l = Bi(), u = Kt(), o = Y(null), c = () => ["gs-side-sheet", u.class, u.contentClass, u["content-class"]], d = (h) => h === "role" || h.startsWith("aria-"), f = () => Object.fromEntries(Object.entries(u).filter(([h]) => d(h))), v = () => {
      const h = ["class", "contentClass", "content-class"], C = Object.entries(u).filter(([R]) => !h.includes(R) && !d(R));
      return pe(Object.fromEntries(C), { onKeydown: m });
    };
    let E = null;
    function b() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function A(h) {
      h || b();
    }
    function m(h) {
      h.key === "Escape" && (h.isComposing || h.keyCode === 229 || h.defaultPrevented) && h.stopPropagation();
    }
    function w() {
      const h = document.activeElement, C = Date.now() - Dt < ts ? Ht : null, R = !h || h === document.body ? C : h;
      if (Ht = null, !(R instanceof HTMLElement) || !R.isConnected) return null;
      const D = R.closest(".v-overlay"), N = D != null && D.classList.contains("v-menu") ? D.id : "";
      return (N ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (p) => p.getAttribute("aria-controls") === N
      ) : void 0) ?? R;
    }
    function g(h) {
      if (typeof h.checkVisibility == "function" && !h.checkVisibility()) return !1;
      for (let C = h; C; C = C.parentElement)
        if (getComputedStyle(C).display === "none") return !1;
      return !0;
    }
    function x() {
      var D, N;
      const h = document.activeElement, C = !!(h != null && h.closest(".v-overlay")) && !h.closest(".v-overlay--active"), R = !h || h === document.body || !!((N = (D = o.value) == null ? void 0 : D.contentEl) != null && N.contains(h)) || C;
      E != null && E.isConnected && E !== document.body && g(E) && R && E.focus(), E = null;
    }
    Te(
      () => n.modelValue,
      async (h) => {
        if (h) {
          E = w();
          return;
        }
        await Be(), x();
      },
      { immediate: !0 }
    ), dt(() => Be(x));
    const T = () => {
      r.value = n.keepContent && !n.modelValue, a("afterLeave");
    };
    return (h, C) => (_(), Q(M(ji), pe({
      ref_key: "dialog",
      ref: o,
      class: ["gs-side-sheet-root", { "gs-side-sheet-root--kept-closed": r.value }],
      "content-class": c(),
      "content-props": v(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      eager: e.keepContent && i.value,
      "aria-labelledby": e.title && !e.ariaLabel && !h.$slots.header ? M(l) : void 0,
      "aria-label": e.ariaLabel ?? (h.$slots.header ? e.title : void 0)
    }, f(), {
      "onUpdate:modelValue": A,
      onAfterEnter: C[0] || (C[0] = (R) => a("afterEnter")),
      onAfterLeave: T
    }), {
      default: V(() => {
        var R, D;
        return [
          H("div", Za, [
            H("div", Ya, [
              te(h.$slots, "header", { close: b }, () => [
                e.title ? (_(), S("h2", {
                  key: 0,
                  id: M(l),
                  class: "gs-side-sheet__title"
                }, j(e.title), 9, Ka)) : z("", !0)
              ])
            ]),
            H("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || M(s)("close"),
              onClick: b
            }, [
              W(M(ye), { "aria-hidden": "true" }, {
                default: V(() => [...C[1] || (C[1] = [
                  he("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Ja)
          ]),
          H("div", Qa, [
            te(h.$slots, "default")
          ]),
          (_(!0), S(J, null, ue([(D = (R = h.$slots).footer) == null ? void 0 : D.call(R)], (N, P) => (_(), S(J, { key: P }, [
            M(Ie)(N) ? (_(), S("div", es, [
              W(M(Me), { nodes: N }, null, 8, ["nodes"])
            ])) : z("", !0)
          ], 64))), 128))
        ];
      }),
      _: 3
    }, 16, ["class", "content-class", "content-props", "model-value", "width", "eager", "aria-labelledby", "aria-label"]));
  }
}), is = { class: "gs-empty-state" }, rs = {
  key: 0,
  class: "gs-empty-state__illustration"
}, as = {
  key: 0,
  class: "gs-empty-state__text"
}, ss = {
  key: 0,
  class: "gs-empty-state__actions"
}, os = /* @__PURE__ */ K({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => {
      var i, r, a, s;
      return _(), S("div", is, [
        (_(!0), S(J, null, ue([(r = (i = t.$slots).illustration) == null ? void 0 : r.call(i)], (l, u) => (_(), S(J, { key: u }, [
          M(Ie)(l) ? (_(), S("div", rs, [
            W(M(Me), { nodes: l }, null, 8, ["nodes"])
          ])) : z("", !0)
        ], 64))), 128)),
        (_(), Q(Ye(e.titleTag), { class: "gs-empty-state__title" }, {
          default: V(() => [
            he(j(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (_(), S("p", as, j(e.text), 1)) : z("", !0),
        (_(!0), S(J, null, ue([(s = (a = t.$slots).actions) == null ? void 0 : s.call(a)], (l, u) => (_(), S(J, { key: u }, [
          M(Ie)(l) ? (_(), S("div", ss, [
            W(M(Me), { nodes: l }, null, 8, ["nodes"])
          ])) : z("", !0)
        ], 64))), 128))
      ]);
    };
  }
}), ls = /* @__PURE__ */ ae(os, [["__scopeId", "data-v-94a54cf9"]]), us = { class: "gs-calendar__header" }, cs = { class: "gs-calendar__body" }, ds = 10, fs = 5, hs = /* @__PURE__ */ K({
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
    const n = e, i = t;
    function r(p, L) {
      if (!p) return;
      const k = typeof p == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(p) : null, B = k ? new Date(+k[1], +k[2] - 1, +k[3]) : new Date(p);
      if (!Number.isNaN(B.getTime()))
        return L === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const a = U(() => r(n.min, "start")), s = U(() => r(n.max, "end")), l = U(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = U(() => {
      const [p] = l.value, L = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const k = [];
      for (const B = new Date(p); B <= L; B.setDate(B.getDate() + 1))
        k.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return k;
    });
    function o() {
      const p = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && p < a.value ? a.value : s.value && p > s.value ? s.value : p;
    }
    const c = Y(o().getMonth()), d = Y(o().getFullYear()), f = Y("days"), v = U(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), E = (/* @__PURE__ */ new Date()).getFullYear(), b = U(() => a.value ?? new Date(E - ds, 0, 1)), A = U(() => s.value ?? new Date(E + fs, 11, 31)), m = U(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), w = U(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function g(p, L) {
      if (!n.allowedDates) return !0;
      for (const k = new Date(p); k <= L; k.setDate(k.getDate() + 1))
        if (n.allowedDates(new Date(k))) return !0;
      return !1;
    }
    const x = (p) => g(new Date(d.value, p, 1), new Date(d.value, p + 1, 0)), T = (p) => g(new Date(p, 0, 1), new Date(p, 11, 31));
    function h(p) {
      f.value = f.value === p ? "days" : p;
    }
    function C(p) {
      const L = new Date(d.value, c.value + p, 1);
      c.value = L.getMonth(), d.value = L.getFullYear();
    }
    function R(p) {
      c.value = p, f.value = "days";
    }
    function D(p) {
      d.value = p, f.value = "days";
    }
    function N(p) {
      p.stopPropagation();
    }
    function P(p) {
      const L = [].concat(p).map((B) => new Date(B));
      if (!n.range) {
        L[0] && i("update:modelValue", L[0]);
        return;
      }
      const [k] = l.value;
      if (!L.length && l.value.length === 1 && k) {
        const B = new Date(k.getFullYear(), k.getMonth(), k.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [k, B]);
      } else i("update:modelValue", L);
    }
    return (p, L) => (_(), Q(Qi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ge(N, ["enter"])
    }, {
      default: V(() => [
        H("div", us, [
          W(Qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: L[0] || (L[0] = (k) => h("months"))
          }, {
            default: V(() => [
              he(j(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: L[1] || (L[1] = (k) => h("years"))
          }, {
            default: V(() => [
              he(j(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Ji),
          H("div", {
            class: re(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            W(Qe, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !m.value,
              onClick: L[2] || (L[2] = (k) => C(-1))
            }, null, 8, ["disabled"]),
            W(Qe, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !w.value,
              onClick: L[3] || (L[3] = (k) => C(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        H("div", cs, [
          f.value === "months" ? (_(), Q(Zi, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": x,
            color: "green",
            "onUpdate:modelValue": R
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (_(), Q(Yi, {
            key: 1,
            "model-value": d.value,
            min: b.value,
            max: A.value,
            "allowed-years": T,
            color: "green",
            "onUpdate:modelValue": D
          }, null, 8, ["model-value", "min", "max"])) : (_(), Q(Ki, {
            key: 2,
            "model-value": u.value,
            month: c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            multiple: e.range ? "range" : !1,
            "allowed-dates": e.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": P,
            "onUpdate:month": L[4] || (L[4] = (k) => c.value = k),
            "onUpdate:year": L[5] || (L[5] = (k) => d.value = k)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Yn = /* @__PURE__ */ ae(hs, [["__scopeId", "data-v-8259688d"]]), gs = ["aria-busy"], ps = { class: "gs-filter__title" }, ms = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], vs = { class: "gs-filter__title" }, _n = 48, bs = /* @__PURE__ */ K({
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
    const n = e, i = t;
    function r(g, x) {
      if (g.date) return c(g, x.currentTarget);
      g.value !== n.modelValue && i("update:modelValue", g.value);
    }
    const a = Y(null), s = Y(), l = Y(null), u = U(() => n.categories.some((g) => g.date)), o = U({
      get: () => !!a.value,
      set: (g) => {
        g || (a.value = null);
      }
    });
    function c(g, x) {
      s.value = x, l.value = g.value === n.modelValue ? n.date : null, a.value = g;
    }
    Te(a, (g, x) => {
      var T, h;
      g || !x || (T = document.activeElement) != null && T.closest(".gs-filter__calendar") && ((h = s.value) == null || h.focus({ preventScroll: !0 }));
    });
    function d(g) {
      const x = a.value;
      !x || !g || (l.value = g, !(x.date === "range" && (!Array.isArray(g) || g.length < 2)) && (i("update:date", g), x.value !== n.modelValue && i("update:modelValue", x.value), a.value = null));
    }
    const f = U(
      () => n.categories.length ? n.categories : [1, 2, 3].map((g) => ({ title: "", value: `placeholder-${g}` }))
    ), v = Y(null), E = Y(!1), b = Y(!1);
    function A() {
      const g = v.value;
      g && (E.value = g.scrollLeft > 1, b.value = g.scrollLeft + g.clientWidth < g.scrollWidth - 1);
    }
    function m(g) {
      var R, D;
      const x = v.value, T = x == null ? void 0 : x.querySelector(".gs-filter__option--active");
      if (!x || !T) return;
      const h = T.offsetLeft, C = h + T.offsetWidth;
      h < x.scrollLeft ? (R = x.scrollTo) == null || R.call(x, { left: h - _n, behavior: g }) : C > x.scrollLeft + x.clientWidth && ((D = x.scrollTo) == null || D.call(x, { left: C + _n - x.clientWidth, behavior: g }));
    }
    let w;
    return Yt(() => {
      m("auto"), A(), typeof ResizeObserver < "u" && v.value && (w = new ResizeObserver(A), w.observe(v.value));
    }), dt(() => w == null ? void 0 : w.disconnect()), Te(
      () => n.modelValue,
      () => m("smooth"),
      { flush: "post" }
    ), Te(() => n.categories, A, { flush: "post" }), Te(
      () => n.loading,
      () => {
        m("auto"), A();
      },
      { flush: "post" }
    ), (g, x) => (_(), S("div", {
      ref_key: "root",
      ref: v,
      class: re([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": E.value,
          "gs-filter--fade-end": b.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: A
    }, [
      e.loading ? (_(!0), S(J, { key: 0 }, ue(f.value, (T) => (_(), S("span", {
        key: T.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        te(g.$slots, "icon", {
          category: T,
          active: !1
        }, void 0, !0),
        H("span", ps, j(T.title), 1)
      ]))), 128)) : (_(!0), S(J, { key: 1 }, ue(e.categories, (T) => {
        var h;
        return _(), S("button", {
          key: T.value,
          type: "button",
          class: re([
            "gs-filter__option",
            { "gs-filter__option--active": T.value === e.modelValue }
          ]),
          style: _e(
            T.activeColor ? { "--gs-filter-active-bg": T.activeColor } : void 0
          ),
          disabled: T.disabled,
          "aria-pressed": T.value === e.modelValue,
          "aria-haspopup": T.date ? "dialog" : void 0,
          "aria-expanded": T.date ? ((h = a.value) == null ? void 0 : h.value) === T.value : void 0,
          onClick: (C) => r(T, C)
        }, [
          te(g.$slots, "icon", {
            category: T,
            active: T.value === e.modelValue
          }, () => [
            T.date ? (_(), Q(Qt, {
              key: 0,
              icon: T.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : z("", !0)
          ], !0),
          H("span", vs, j(T.title), 1)
        ], 14, ms);
      }), 128)),
      u.value ? (_(), Q(In, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": x[0] || (x[0] = (T) => o.value = T),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: V(() => {
          var T;
          return [
            W(Yn, {
              "model-value": l.value,
              range: ((T = a.value) == null ? void 0 : T.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : z("", !0)
    ], 42, gs));
  }
}), _s = /* @__PURE__ */ ae(bs, [["__scopeId", "data-v-44304118"]]), ys = K({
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
}), Es = { class: "gs-tabs" }, ws = ["disabled", "onClick"];
function xs(e, t, n, i, r, a) {
  return _(), S("div", Es, [
    (_(!0), S(J, null, ue(e.tabs, (s, l) => (_(), S("button", {
      key: l,
      class: re(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, j(s.label), 11, ws))), 128))
  ]);
}
const Ts = /* @__PURE__ */ ae(ys, [["render", xs], ["__scopeId", "data-v-b020e60d"]]), Cs = ["src"], Ns = /* @__PURE__ */ K({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 },
    pill: { type: Boolean, default: !1 },
    size: { default: "default" }
  },
  setup(e) {
    const t = e, n = U(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "soft-red":
          return "#b3261e";
        case "status-green":
          return "#2c6e4f";
        case "status-grey":
          return "var(--grey-scale-100)";
        default:
          return "var(--ui-black)";
      }
    }), i = U(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
        case "soft-green":
          return "var(--ui-black)";
        case "soft-red":
          return "#b3261e";
        case "status-green":
          return "#2c6e4f";
        case "status-grey":
          return "var(--grey-scale-100)";
        default:
          return "var(--ui-green)";
      }
    }), r = U(() => {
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
        case "status-green":
          return "#e3f1ea";
        case "status-grey":
          return "var(--gray-light-ED)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (a, s) => (_(), S("div", {
      style: _e({
        backgroundColor: `${r.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: re(["gs-tag", { "gs-tag--pill": e.pill, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (_(), Q(Qt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: _e({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (_(), S("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Cs)) : z("", !0),
      H("span", {
        style: _e({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, j(e.label), 5)
    ], 6));
  }
}), Ls = /* @__PURE__ */ ae(Ns, [["__scopeId", "data-v-93a54009"]]), As = /* @__PURE__ */ K({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (_(), Q(er, pe({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ft({ _: 2 }, [
      ue(t.$slots, (i, r) => ({
        name: r,
        fn: V((a) => [
          te(t.$slots, r, Ii(Ri(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ss = /* @__PURE__ */ ae(As, [["__scopeId", "data-v-8b972813"]]), ks = /* @__PURE__ */ K({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = U(() => {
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
    return (i, r) => (_(), S("hr", {
      style: _e({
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
}), Ps = /* @__PURE__ */ ae(ks, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Ve = 9e15, De = 1e9, $t = "0123456789abcdef", lt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ut = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Mt = {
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
  minE: -Ve,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Ve,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Kn, ke, F = !0, gt = "[DecimalError] ", He = gt + "Invalid argument: ", Jn = gt + "Precision limit exceeded", Qn = gt + "crypto unavailable", ei = "[object Decimal]", de = Math.floor, se = Math.pow, Os = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Bs = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Is = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, ti = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, xe = 1e7, $ = 7, Rs = 9007199254740991, Hs = lt.length - 1, Ut = ut.length - 1, y = { toStringTag: ei };
y.absoluteValue = y.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), I(e);
};
y.ceil = function() {
  return I(new this.constructor(this), this.e + 1, 2);
};
y.clampedTo = y.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(He + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
y.comparedTo = y.cmp = function(e) {
  var t, n, i, r, a = this, s = a.d, l = (e = new a.constructor(e)).d, u = a.s, o = e.s;
  if (!s || !l)
    return !u || !o ? NaN : u !== o ? u : s === l ? 0 : !s ^ u < 0 ? 1 : -1;
  if (!s[0] || !l[0]) return s[0] ? u : l[0] ? -o : 0;
  if (u !== o) return u;
  if (a.e !== e.e) return a.e > e.e ^ u < 0 ? 1 : -1;
  for (i = s.length, r = l.length, t = 0, n = i < r ? i : r; t < n; ++t)
    if (s[t] !== l[t]) return s[t] > l[t] ^ u < 0 ? 1 : -1;
  return i === r ? 0 : i > r ^ u < 0 ? 1 : -1;
};
y.cosine = y.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + $, i.rounding = 1, n = Ds(i, si(i, n)), i.precision = e, i.rounding = t, I(ke == 2 || ke == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
y.cubeRoot = y.cbrt = function() {
  var e, t, n, i, r, a, s, l, u, o, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (F = !1, a = c.s * se(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ce(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = se(n, 1 / 3), e = de((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (l = i, u = l.times(l).times(l), o = u.plus(c), i = ee(o.plus(c).times(l), o.plus(u), s + 2, 1), ce(l.d).slice(0, s) === (n = ce(i.d)).slice(0, s))
      if (n = n.slice(s - 3, s + 1), n == "9999" || !r && n == "4999") {
        if (!r && (I(l, e + 1, 0), l.times(l).times(l).eq(c))) {
          i = l;
          break;
        }
        s += 4, r = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (I(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return F = !0, I(i, e, d.rounding, t);
};
y.decimalPlaces = y.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - de(this.e / $)) * $, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
y.dividedBy = y.div = function(e) {
  return ee(this, new this.constructor(e));
};
y.dividedToIntegerBy = y.divToInt = function(e) {
  var t = this, n = t.constructor;
  return I(ee(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
y.equals = y.eq = function(e) {
  return this.cmp(e) === 0;
};
y.floor = function() {
  return I(new this.constructor(this), this.e + 1, 3);
};
y.greaterThan = y.gt = function(e) {
  return this.cmp(e) > 0;
};
y.greaterThanOrEqualTo = y.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
y.hyperbolicCosine = y.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, l = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / mt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = je(s, 1, a.times(t), new s(1), !0);
  for (var u, o = e, c = new s(8); o--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return I(a, s.precision = n, s.rounding = i, !0);
};
y.hyperbolicSine = y.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = je(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / mt(5, e)), r = je(a, 2, r, r, !0);
    for (var s, l = new a(5), u = new a(16), o = new a(20); e--; )
      s = r.times(r), r = r.times(l.plus(s.times(u.times(s).plus(o))));
  }
  return a.precision = t, a.rounding = n, I(r, t, n, !0);
};
y.hyperbolicTangent = y.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, ee(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
y.inverseCosine = y.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? Ce(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? Ce(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
y.inverseHyperbolicCosine = y.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, F = !1, n = n.times(n).minus(1).sqrt().plus(n), F = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
y.inverseHyperbolicSine = y.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, F = !1, n = n.times(n).plus(1).sqrt().plus(n), F = !0, i.precision = e, i.rounding = t, n.ln());
};
y.inverseHyperbolicTangent = y.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? I(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = ee(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
y.inverseSine = y.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = Ce(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
y.inverseTangent = y.atan = function() {
  var e, t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding;
  if (o.isFinite()) {
    if (o.isZero())
      return new c(o);
    if (o.abs().eq(1) && d + 4 <= Ut)
      return s = Ce(c, d + 4, f).times(0.25), s.s = o.s, s;
  } else {
    if (!o.s) return new c(NaN);
    if (d + 4 <= Ut)
      return s = Ce(c, d + 4, f).times(0.5), s.s = o.s, s;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / $ + 2 | 0), e = n; e; --e) o = o.div(o.times(o).plus(1).sqrt().plus(1));
  for (F = !1, t = Math.ceil(l / $), i = 1, u = o.times(o), s = new c(o), r = o; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), F = !0, I(s, c.precision = d, c.rounding = f, !0);
};
y.isFinite = function() {
  return !!this.d;
};
y.isInteger = y.isInt = function() {
  return !!this.d && de(this.e / $) > this.d.length - 2;
};
y.isNaN = function() {
  return !this.s;
};
y.isNegative = y.isNeg = function() {
  return this.s < 0;
};
y.isPositive = y.isPos = function() {
  return this.s > 0;
};
y.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
y.lessThan = y.lt = function(e) {
  return this.cmp(e) < 0;
};
y.lessThanOrEqualTo = y.lte = function(e) {
  return this.cmp(e) < 1;
};
y.logarithm = y.log = function(e) {
  var t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding, v = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = o.d, o.s < 0 || !n || !n[0] || o.eq(1))
    return new c(n && !n[0] ? -1 / 0 : o.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      a = !0;
    else {
      for (r = n[0]; r % 10 === 0; ) r /= 10;
      a = r !== 1;
    }
  if (F = !1, l = d + v, s = Re(o, l), i = t ? ct(c, l + 10) : Re(e, l), u = ee(s, i, l, 1), Ze(u.d, r = d, f))
    do
      if (l += 10, s = Re(o, l), i = t ? ct(c, l + 10) : Re(e, l), u = ee(s, i, l, 1), !a) {
        +ce(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = I(u, d + 1, 0));
        break;
      }
    while (Ze(u.d, r += 10, f));
  return F = !0, I(u, d, f);
};
y.minus = y.sub = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, v = this, E = v.constructor;
  if (e = new E(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new E(NaN) : v.d ? e.s = -e.s : e = new E(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (o = v.d, f = e.d, l = E.precision, u = E.rounding, !o[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (o[0]) e = new E(v);
    else return new E(u === 3 ? -0 : 0);
    return F ? I(e, l, u) : e;
  }
  if (n = de(e.e / $), c = de(v.e / $), o = o.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = o, a = -a, s = f.length) : (t = f, n = c, s = o.length), i = Math.max(Math.ceil(l / $), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = o.length, s = f.length, d = i < s, d && (s = i), i = 0; i < s; i++)
      if (o[i] != f[i]) {
        d = o[i] < f[i];
        break;
      }
    a = 0;
  }
  for (d && (t = o, o = f, f = t, e.s = -e.s), s = o.length, i = f.length - s; i > 0; --i) o[s++] = 0;
  for (i = f.length; i > a; ) {
    if (o[--i] < f[i]) {
      for (r = i; r && o[--r] === 0; ) o[r] = xe - 1;
      --o[r], o[i] += xe;
    }
    o[i] -= f[i];
  }
  for (; o[--s] === 0; ) o.pop();
  for (; o[0] === 0; o.shift()) --n;
  return o[0] ? (e.d = o, e.e = pt(o, n), F ? I(e, l, u) : e) : new E(u === 3 ? -0 : 0);
};
y.modulo = y.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? I(new i(n), i.precision, i.rounding) : (F = !1, i.modulo == 9 ? (t = ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = ee(n, e, 0, i.modulo, 1), t = t.times(e), F = !0, n.minus(t));
};
y.naturalExponential = y.exp = function() {
  return Ft(this);
};
y.naturalLogarithm = y.ln = function() {
  return Re(this);
};
y.negated = y.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, I(e);
};
y.plus = y.add = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (o = d.d, c = e.d, l = f.precision, u = f.rounding, !o[0] || !c[0])
    return c[0] || (e = new f(d)), F ? I(e, l, u) : e;
  if (a = de(d.e / $), i = de(e.e / $), o = o.slice(), r = a - i, r) {
    for (r < 0 ? (n = o, r = -r, s = c.length) : (n = c, i = a, s = o.length), a = Math.ceil(l / $), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = o.length, r = c.length, s - r < 0 && (r = s, n = c, c = o, o = n), t = 0; r; )
    t = (o[--r] = o[r] + c[r] + t) / xe | 0, o[r] %= xe;
  for (t && (o.unshift(t), ++i), s = o.length; o[--s] == 0; ) o.pop();
  return e.d = o, e.e = pt(o, i), F ? I(e, l, u) : e;
};
y.precision = y.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(He + e);
  return n.d ? (t = ni(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
y.round = function() {
  var e = this, t = e.constructor;
  return I(new t(e), e.e + 1, t.rounding);
};
y.sine = y.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + $, i.rounding = 1, n = Ms(i, si(i, n)), i.precision = e, i.rounding = t, I(ke > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
y.squareRoot = y.sqrt = function() {
  var e, t, n, i, r, a, s = this, l = s.d, u = s.e, o = s.s, c = s.constructor;
  if (o !== 1 || !l || !l[0])
    return new c(!o || o < 0 && (!l || l[0]) ? NaN : l ? s : 1 / 0);
  for (F = !1, o = Math.sqrt(+s), o == 0 || o == 1 / 0 ? (t = ce(l), (t.length + u) % 2 == 0 && (t += "0"), o = Math.sqrt(t), u = de((u + 1) / 2) - (u < 0 || u % 2), o == 1 / 0 ? t = "5e" + u : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(o.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(ee(s, a, n + 2, 1)).times(0.5), ce(a.d).slice(0, n) === (t = ce(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !r && t == "4999") {
        if (!r && (I(a, u + 1, 0), a.times(a).eq(s))) {
          i = a;
          break;
        }
        n += 4, r = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (I(i, u + 1, 1), e = !i.times(i).eq(s));
        break;
      }
  return F = !0, I(i, u, c.rounding, e);
};
y.tangent = y.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = ee(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, I(ke == 2 || ke == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
y.times = y.mul = function(e) {
  var t, n, i, r, a, s, l, u, o, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = de(c.e / $) + de(e.e / $), u = f.length, o = v.length, u < o && (a = f, f = v, v = a, s = u, u = o, o = s), a = [], s = u + o, i = s; i--; ) a.push(0);
  for (i = o; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      l = a[r] + v[i] * f[r - i - 1] + t, a[r--] = l % xe | 0, t = l / xe | 0;
    a[r] = (a[r] + t) % xe | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = pt(a, n), F ? I(e, d.precision, d.rounding) : e;
};
y.toBinary = function(e, t) {
  return en(this, 2, e, t);
};
y.toDecimalPlaces = y.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (ge(e, 0, De), t === void 0 ? t = i.rounding : ge(t, 0, 8), I(n, e + n.e + 1, t));
};
y.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, !0) : (ge(e, 0, De), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = I(new r(i), e + 1, t), n = Ne(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
y.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = Ne(r) : (ge(e, 0, De), t === void 0 ? t = a.rounding : ge(t, 0, 8), i = I(new a(r), e + r.e + 1, t), n = Ne(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
y.toFraction = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, v = this, E = v.d, b = v.constructor;
  if (!E) return new b(v);
  if (o = n = new b(1), i = u = new b(0), t = new b(i), a = t.e = ni(E) - v.e - 1, s = a % $, t.d[0] = se(10, s < 0 ? $ + s : s), e == null)
    e = a > 0 ? t : o;
  else {
    if (l = new b(e), !l.isInt() || l.lt(o)) throw Error(He + l);
    e = l.gt(t) ? a > 0 ? t : o : l;
  }
  for (F = !1, l = new b(ce(E)), c = b.precision, b.precision = a = E.length * $ * 2; d = ee(l, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = o, o = u.plus(d.times(r)), u = r, r = t, t = l.minus(d.times(r)), l = r;
  return r = ee(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(o)), n = n.plus(r.times(i)), u.s = o.s = v.s, f = ee(o, i, a, 1).minus(v).abs().cmp(ee(u, n, a, 1).minus(v).abs()) < 1 ? [o, i] : [u, n], b.precision = c, F = !0, f;
};
y.toHexadecimal = y.toHex = function(e, t) {
  return en(this, 16, e, t);
};
y.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : ge(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (F = !1, n = ee(n, e, 0, t, 1).times(e), F = !0, I(n)) : (e.s = n.s, n = e), n;
};
y.toNumber = function() {
  return +this;
};
y.toOctal = function(e, t) {
  return en(this, 8, e, t);
};
y.toPower = y.pow = function(e) {
  var t, n, i, r, a, s, l = this, u = l.constructor, o = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(se(+l, o));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, a = u.rounding, e.eq(1)) return I(l, i, a);
  if (t = de(e.e / $), t >= e.d.length - 1 && (n = o < 0 ? -o : o) <= Rs)
    return r = ii(u, l, n, i), e.s < 0 ? new u(1).div(r) : I(r, i, a);
  if (s = l.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = s, l;
  }
  return n = se(+l, o), t = n == 0 || !isFinite(n) ? de(o * (Math.log("0." + ce(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (F = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), r = Ft(e.times(Re(l, i + n)), i), r.d && (r = I(r, i + 5, 1), Ze(r.d, i, a) && (t = i + 10, r = I(Ft(e.times(Re(l, t + n)), t), t + 5, 1), +ce(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = I(r, i + 1, 0)))), r.s = s, F = !0, u.rounding = a, I(r, i, a));
};
y.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (ge(e, 1, De), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = I(new r(i), e, t), n = Ne(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
y.toSignificantDigits = y.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (ge(e, 1, De), t === void 0 ? t = i.rounding : ge(t, 0, 8)), I(new i(n), e, t);
};
y.toString = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
y.truncated = y.trunc = function() {
  return I(new this.constructor(this), this.e + 1, 1);
};
y.valueOf = y.toJSON = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ce(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = $ - i.length, n && (a += Oe(n)), a += i;
    s = e[t], i = s + "", n = $ - i.length, n && (a += Oe(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function ge(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(He + e);
}
function Ze(e, t, n, i) {
  var r, a, s, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += $, r = 0) : (r = Math.ceil((t + 1) / $), t %= $), a = se(10, $ - t), l = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), s = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : s = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == se(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), s = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : s = ((i || n < 4) && l + 1 == a || !i && n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == se(10, t - 3) - 1, s;
}
function it(e, t, n) {
  for (var i, r = [0], a, s = 0, l = e.length; s < l; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += $t.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function Ds(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / mt(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = je(e, 1, t.times(r), new e(1));
  for (var a = n; a--; ) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var ee = /* @__PURE__ */ function() {
  function e(i, r, a) {
    var s, l = 0, u = i.length;
    for (i = i.slice(); u--; )
      s = i[u] * r + l, i[u] = s % a | 0, l = s / a | 0;
    return l && i.unshift(l), i;
  }
  function t(i, r, a, s) {
    var l, u;
    if (a != s)
      u = a > s ? 1 : -1;
    else
      for (l = u = 0; l < a; l++)
        if (i[l] != r[l]) {
          u = i[l] > r[l] ? 1 : -1;
          break;
        }
    return u;
  }
  function n(i, r, a, s) {
    for (var l = 0; a--; )
      i[a] -= l, l = i[a] < r[a] ? 1 : 0, i[a] = l * s + i[a] - r[a];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, r, a, s, l, u) {
    var o, c, d, f, v, E, b, A, m, w, g, x, T, h, C, R, D, N, P, p, L = i.constructor, k = i.s == r.s ? 1 : -1, B = i.d, G = r.d;
    if (!B || !B[0] || !G || !G[0])
      return new L(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (B ? G && B[0] == G[0] : !G) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !G ? k * 0 : k / 0
        )
      );
    for (u ? (v = 1, c = i.e - r.e) : (u = xe, v = $, c = de(i.e / v) - de(r.e / v)), P = G.length, D = B.length, m = new L(k), w = m.d = [], d = 0; G[d] == (B[d] || 0); d++) ;
    if (G[d] > (B[d] || 0) && c--, a == null ? (h = a = L.precision, s = L.rounding) : l ? h = a + (i.e - r.e) + 1 : h = a, h < 0)
      w.push(1), E = !0;
    else {
      if (h = h / v + 2 | 0, d = 0, P == 1) {
        for (f = 0, G = G[0], h++; (d < D || f) && h--; d++)
          C = f * u + (B[d] || 0), w[d] = C / G | 0, f = C % G | 0;
        E = f || d < D;
      } else {
        for (f = u / (G[0] + 1) | 0, f > 1 && (G = e(G, f, u), B = e(B, f, u), P = G.length, D = B.length), R = P, g = B.slice(0, P), x = g.length; x < P; ) g[x++] = 0;
        p = G.slice(), p.unshift(0), N = G[0], G[1] >= u / 2 && ++N;
        do
          f = 0, o = t(G, g, P, x), o < 0 ? (T = g[0], P != x && (T = T * u + (g[1] || 0)), f = T / N | 0, f > 1 ? (f >= u && (f = u - 1), b = e(G, f, u), A = b.length, x = g.length, o = t(b, g, A, x), o == 1 && (f--, n(b, P < A ? p : G, A, u))) : (f == 0 && (o = f = 1), b = G.slice()), A = b.length, A < x && b.unshift(0), n(g, b, x, u), o == -1 && (x = g.length, o = t(G, g, P, x), o < 1 && (f++, n(g, P < x ? p : G, x, u))), x = g.length) : o === 0 && (f++, g = [0]), w[d++] = f, o && g[0] ? g[x++] = B[R] || 0 : (g = [B[R]], x = 1);
        while ((R++ < D || g[0] !== void 0) && h--);
        E = g[0] !== void 0;
      }
      w[0] || w.shift();
    }
    if (v == 1)
      m.e = c, Kn = E;
    else {
      for (d = 1, f = w[0]; f >= 10; f /= 10) d++;
      m.e = d + c * v - 1, I(m, l ? a + m.e + 1 : a, s, E);
    }
    return m;
  };
}();
function I(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
    if (a = t - r, a < 0)
      a += $, s = t, c = d[f = 0], u = c / se(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / $), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= $, s = a - $ + 1;
      } else
        break e;
    else {
      for (c = l = d[f], r = 1; l >= 10; l /= 10) r++;
      a %= $, s = a - $ + r, u = s < 0 ? 0 : c / se(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % se(10, r - s - 1)), o = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / se(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, o ? (t -= e.e + 1, d[0] = se(10, ($ - t % $) % $), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = se(10, $ - a), d[f] = s > 0 ? (c / se(10, r - s) % se(10, s) | 0) * l : 0), o)
      for (; ; )
        if (f == 0) {
          for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
          for (s = d[0] += l, l = 1; s >= 10; s /= 10) l++;
          a != l && (e.e++, d[0] == xe && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != xe) break;
          d[f--] = 0, l = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return F && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function Ne(e, t, n) {
  if (!e.isFinite()) return ai(e);
  var i, r = e.e, a = ce(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Oe(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Oe(-r - 1) + a, n && (i = n - s) > 0 && (a += Oe(i))) : r >= s ? (a += Oe(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Oe(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Oe(i))), a;
}
function pt(e, t) {
  var n = e[0];
  for (t *= $; n >= 10; n /= 10) t++;
  return t;
}
function ct(e, t, n) {
  if (t > Hs)
    throw F = !0, n && (e.precision = n), Error(Jn);
  return I(new e(lt), t, 1, !0);
}
function Ce(e, t, n) {
  if (t > Ut) throw Error(Jn);
  return I(new e(ut), t, n, !0);
}
function ni(e) {
  var t = e.length - 1, n = t * $ + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Oe(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ii(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / $ + 4);
  for (F = !1; ; ) {
    if (n % 2 && (a = a.times(t), En(a.d, s) && (r = !0)), n = de(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), En(t.d, s);
  }
  return F = !0, a;
}
function yn(e) {
  return e.d[e.d.length - 1] & 1;
}
function ri(e, t, n) {
  for (var i, r, a = new e(t[0]), s = 0; ++s < t.length; ) {
    if (r = new e(t[s]), !r.s) {
      a = r;
      break;
    }
    i = a.cmp(r), (i === n || i === 0 && a.s === n) && (a = r);
  }
  return a;
}
function Ft(e, t) {
  var n, i, r, a, s, l, u, o = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, E = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (F = !1, u = E) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(se(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = I(a.times(e), u, 1), n = n.times(++c), l = s.plus(ee(a, n, u, 1)), ce(l.d).slice(0, u) === ce(s.d).slice(0, u)) {
      for (r = d; r--; ) s = I(s.times(s), u, 1);
      if (t == null)
        if (o < 3 && Ze(s.d, u - i, v, o))
          f.precision = u += 10, n = a = l = new f(1), c = 0, o++;
        else
          return I(s, f.precision = E, v, F = !0);
      else
        return f.precision = E, s;
    }
    s = l;
  }
}
function Re(e, t) {
  var n, i, r, a, s, l, u, o, c, d, f, v = 1, E = 10, b = e, A = b.d, m = b.constructor, w = m.rounding, g = m.precision;
  if (b.s < 0 || !A || !A[0] || !b.e && A[0] == 1 && A.length == 1)
    return new m(A && !A[0] ? -1 / 0 : b.s != 1 ? NaN : A ? 0 : b);
  if (t == null ? (F = !1, c = g) : c = t, m.precision = c += E, n = ce(A), i = n.charAt(0), Math.abs(a = b.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      b = b.times(e), n = ce(b.d), i = n.charAt(0), v++;
    a = b.e, i > 1 ? (b = new m("0." + n), a++) : b = new m(i + "." + n.slice(1));
  } else
    return o = ct(m, c + 2, g).times(a + ""), b = Re(new m(i + "." + n.slice(1)), c - E).plus(o), m.precision = g, t == null ? I(b, g, w, F = !0) : b;
  for (d = b, u = s = b = ee(b.minus(1), b.plus(1), c, 1), f = I(b.times(b), c, 1), r = 3; ; ) {
    if (s = I(s.times(f), c, 1), o = u.plus(ee(s, new m(r), c, 1)), ce(o.d).slice(0, c) === ce(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(ct(m, c + 2, g).times(a + ""))), u = ee(u, new m(v), c, 1), t == null)
        if (Ze(u.d, c - E, w, l))
          m.precision = c += E, o = s = b = ee(d.minus(1), d.plus(1), c, 1), f = I(b.times(b), c, 1), r = l = 1;
        else
          return I(u, m.precision = g, w, F = !0);
      else
        return m.precision = g, u;
    u = o, r += 2;
  }
}
function ai(e) {
  return String(e.s * e.s / 0);
}
function rt(e, t) {
  var n, i, r;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (r = t.length; t.charCodeAt(r - 1) === 48; --r) ;
  if (t = t.slice(i, r), t) {
    if (r -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % $, n < 0 && (i += $), i < r) {
      for (i && e.d.push(+t.slice(0, i)), r -= $; i < r; ) e.d.push(+t.slice(i, i += $));
      t = t.slice(i), i = $ - t.length;
    } else
      i -= r;
    for (; i--; ) t += "0";
    e.d.push(+t), F && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function $s(e, t) {
  var n, i, r, a, s, l, u, o, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), ti.test(t)) return rt(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Bs.test(t))
    n = 16, t = t.toLowerCase();
  else if (Os.test(t))
    n = 2;
  else if (Is.test(t))
    n = 8;
  else
    throw Error(He + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), l = t.length, a = l - a, r = ii(i, new i(n), a, a * 2)), o = it(t, n, xe), c = o.length - 1, a = c; o[a] === 0; --a) o.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = pt(o, c), e.d = o, F = !1, s && (e = ee(e, r, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? se(2, u) : Ke.pow(2, u))), F = !0, e);
}
function Ms(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : je(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / mt(5, n)), t = je(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), l = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(l))));
  return t;
}
function je(e, t, n, i, r) {
  var a, s, l, u, o = e.precision, c = Math.ceil(o / $);
  for (F = !1, u = n.times(n), l = new e(i); ; ) {
    if (s = ee(l.times(u), new e(t++ * t++), o, 1), l = r ? i.plus(s) : i.minus(s), i = ee(s.times(u), new e(t++ * t++), o, 1), s = l.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = i, i = s, s = a;
  }
  return F = !0, s.d.length = c + 1, s;
}
function mt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function si(e, t) {
  var n, i = t.s < 0, r = Ce(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return ke = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    ke = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return ke = yn(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    ke = yn(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function en(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, v = e.constructor, E = n !== void 0;
  if (E ? (ge(n, 1, De), i === void 0 ? i = v.rounding : ge(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = ai(e);
  else {
    for (c = Ne(e), s = c.indexOf("."), E ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - s, f.d = it(Ne(f), 10, r), f.e = f.d.length), d = it(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = E ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new v(e), e.d = d, e.e = a, e = ee(e, f, n, i, 0, r), d = e.d, a = e.e, o = Kn), s = d[n], l = r / 2, o = o || d[n + 1] !== void 0, o = i < 4 ? (s !== void 0 || o) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > l || s === l && (i === 4 || o || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, o)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += $t.charAt(d[s]);
      if (E) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = it(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += $t.charAt(d[s]);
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
function En(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Us(e) {
  return new this(e).abs();
}
function Fs(e) {
  return new this(e).acos();
}
function Gs(e) {
  return new this(e).acosh();
}
function Vs(e, t) {
  return new this(e).plus(t);
}
function js(e) {
  return new this(e).asin();
}
function zs(e) {
  return new this(e).asinh();
}
function qs(e) {
  return new this(e).atan();
}
function Ws(e) {
  return new this(e).atanh();
}
function Xs(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, r = this.rounding, a = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = Ce(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? Ce(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = Ce(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(ee(e, t, a, 1)), t = Ce(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(ee(e, t, a, 1)), n;
}
function Zs(e) {
  return new this(e).cbrt();
}
function Ys(e) {
  return I(e = new this(e), e.e + 1, 2);
}
function Ks(e, t, n) {
  return new this(e).clamp(t, n);
}
function Js(e) {
  if (!e || typeof e != "object") throw Error(gt + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    De,
    "rounding",
    0,
    8,
    "toExpNeg",
    -Ve,
    0,
    "toExpPos",
    0,
    Ve,
    "maxE",
    0,
    Ve,
    "minE",
    -Ve,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], r && (this[n] = Mt[n]), (i = e[n]) !== void 0)
      if (de(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(He + n + ": " + i);
  if (n = "crypto", r && (this[n] = Mt[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Qn);
      else
        this[n] = !1;
    else
      throw Error(He + n + ": " + i);
  return this;
}
function Qs(e) {
  return new this(e).cos();
}
function eo(e) {
  return new this(e).cosh();
}
function oi(e) {
  var t, n, i;
  function r(a) {
    var s, l, u, o = this;
    if (!(o instanceof r)) return new r(a);
    if (o.constructor = r, wn(a)) {
      o.s = a.s, F ? !a.d || a.e > r.maxE ? (o.e = NaN, o.d = null) : a.e < r.minE ? (o.e = 0, o.d = [0]) : (o.e = a.e, o.d = a.d.slice()) : (o.e = a.e, o.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        o.s = 1 / a < 0 ? -1 : 1, o.e = 0, o.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, o.s = -1) : o.s = 1, a === ~~a && a < 1e7) {
        for (s = 0, l = a; l >= 10; l /= 10) s++;
        F ? s > r.maxE ? (o.e = NaN, o.d = null) : s < r.minE ? (o.e = 0, o.d = [0]) : (o.e = s, o.d = [a]) : (o.e = s, o.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (o.s = NaN), o.e = NaN, o.d = null;
        return;
      }
      return rt(o, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), o.s = -1) : (l === 43 && (a = a.slice(1)), o.s = 1), ti.test(a) ? rt(o, a) : $s(o, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, o.s = -1) : o.s = 1, rt(o, a.toString());
    throw Error(He + a);
  }
  if (r.prototype = y, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Js, r.clone = oi, r.isDecimal = wn, r.abs = Us, r.acos = Fs, r.acosh = Gs, r.add = Vs, r.asin = js, r.asinh = zs, r.atan = qs, r.atanh = Ws, r.atan2 = Xs, r.cbrt = Zs, r.ceil = Ys, r.clamp = Ks, r.cos = Qs, r.cosh = eo, r.div = to, r.exp = no, r.floor = io, r.hypot = ro, r.ln = ao, r.log = so, r.log10 = lo, r.log2 = oo, r.max = uo, r.min = co, r.mod = fo, r.mul = ho, r.pow = go, r.random = po, r.round = mo, r.sign = vo, r.sin = bo, r.sinh = _o, r.sqrt = yo, r.sub = Eo, r.sum = wo, r.tan = xo, r.tanh = To, r.trunc = Co, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return r.config(e), r;
}
function to(e, t) {
  return new this(e).div(t);
}
function no(e) {
  return new this(e).exp();
}
function io(e) {
  return I(e = new this(e), e.e + 1, 3);
}
function ro() {
  var e, t, n = new this(0);
  for (F = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return F = !0, new this(1 / 0);
      n = t;
    }
  return F = !0, n.sqrt();
}
function wn(e) {
  return e instanceof Ke || e && e.toStringTag === ei || !1;
}
function ao(e) {
  return new this(e).ln();
}
function so(e, t) {
  return new this(e).log(t);
}
function oo(e) {
  return new this(e).log(2);
}
function lo(e) {
  return new this(e).log(10);
}
function uo() {
  return ri(this, arguments, -1);
}
function co() {
  return ri(this, arguments, 1);
}
function fo(e, t) {
  return new this(e).mod(t);
}
function ho(e, t) {
  return new this(e).mul(t);
}
function go(e, t) {
  return new this(e).pow(t);
}
function po(e) {
  var t, n, i, r, a = 0, s = new this(1), l = [];
  if (e === void 0 ? e = this.precision : ge(e, 1, De), i = Math.ceil(e / $), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); a < i; )
        r = t[a], r >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); a < i; )
        r = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(r % 1e7), a += 4);
      a = i / 4;
    } else
      throw Error(Qn);
  else for (; a < i; ) l[a++] = Math.random() * 1e7 | 0;
  for (i = l[--a], e %= $, i && e && (r = se(10, $ - e), l[a] = (i / r | 0) * r); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= $) l.shift();
    for (i = 1, r = l[0]; r >= 10; r /= 10) i++;
    i < $ && (n -= $ - i);
  }
  return s.e = n, s.d = l, s;
}
function mo(e) {
  return I(e = new this(e), e.e + 1, this.rounding);
}
function vo(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function bo(e) {
  return new this(e).sin();
}
function _o(e) {
  return new this(e).sinh();
}
function yo(e) {
  return new this(e).sqrt();
}
function Eo(e, t) {
  return new this(e).sub(t);
}
function wo() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (F = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return F = !0, I(n, this.precision, this.rounding);
}
function xo(e) {
  return new this(e).tan();
}
function To(e) {
  return new this(e).tanh();
}
function Co(e) {
  return I(e = new this(e), e.e + 1, 1);
}
y[Symbol.for("nodejs.util.inspect.custom")] = y.toString;
y[Symbol.toStringTag] = "Decimal";
var Ke = y.constructor = oi(Mt);
lt = new Ke(lt);
ut = new Ke(ut);
var Gt = function(e, t) {
  return Gt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Gt(e, t);
};
function vt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Gt(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var Z = function() {
  return Z = Object.assign || function(t) {
    for (var n, i = 1, r = arguments.length; i < r; i++) {
      n = arguments[i];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, Z.apply(this, arguments);
};
function No(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
function Ct(e, t, n) {
  if (arguments.length === 2) for (var i = 0, r = t.length, a; i < r; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function Nt(e, t) {
  var n = t && t.cache ? t.cache : Oo, i = t && t.serializer ? t.serializer : Po, r = t && t.strategy ? t.strategy : So;
  return r(e, {
    cache: n,
    serializer: i
  });
}
function Lo(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Ao(e, t, n, i) {
  var r = Lo(i) ? i : n(i), a = t.get(r);
  return typeof a > "u" && (a = e.call(this, i), t.set(r, a)), a;
}
function li(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function ui(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function So(e, t) {
  var n = e.length === 1 ? Ao : li;
  return ui(e, this, n, t.cache.create(), t.serializer);
}
function ko(e, t) {
  return ui(e, this, li, t.cache.create(), t.serializer);
}
var Po = function() {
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
var Oo = {
  create: function() {
    return new tn();
  }
}, Lt = {
  variadic: ko
}, q;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(q || (q = {}));
var ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ie || (ie = {}));
var ze;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(ze || (ze = {}));
function xn(e) {
  return e.type === ie.literal;
}
function Bo(e) {
  return e.type === ie.argument;
}
function ci(e) {
  return e.type === ie.number;
}
function di(e) {
  return e.type === ie.date;
}
function fi(e) {
  return e.type === ie.time;
}
function hi(e) {
  return e.type === ie.select;
}
function gi(e) {
  return e.type === ie.plural;
}
function Io(e) {
  return e.type === ie.pound;
}
function pi(e) {
  return e.type === ie.tag;
}
function mi(e) {
  return !!(e && typeof e == "object" && e.type === ze.number);
}
function Vt(e) {
  return !!(e && typeof e == "object" && e.type === ze.dateTime);
}
var vi = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Ro = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Ho(e) {
  var t = {};
  return e.replace(Ro, function(n) {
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
var Do = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function $o(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Do).filter(function(f) {
    return f.length > 0;
  }), n = [], i = 0, r = t; i < r.length; i++) {
    var a = r[i], s = a.split("/");
    if (s.length === 0)
      throw new Error("Invalid number skeleton");
    for (var l = s[0], u = s.slice(1), o = 0, c = u; o < c.length; o++) {
      var d = c[o];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: l, options: u });
  }
  return n;
}
function Mo(e) {
  return e.replace(/^(.*?)-/, "");
}
var Tn = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, bi = /^(@+)?(\+|#+)?[rs]?$/g, Uo = /(\*)(0+)|(#+)(0+)|(0+)/g, _i = /^(0+)$/;
function Cn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(bi, function(n, i, r) {
    return typeof r != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : r === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof r == "string" ? r.length : 0)), "";
  }), t;
}
function yi(e) {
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
function Fo(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !_i.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Nn(e) {
  var t = {}, n = yi(e);
  return n || t;
}
function Go(e) {
  for (var t = {}, n = 0, i = e; n < i.length; n++) {
    var r = i[n];
    switch (r.stem) {
      case "percent":
      case "%":
        t.style = "percent";
        continue;
      case "%x100":
        t.style = "percent", t.scale = 100;
        continue;
      case "currency":
        t.style = "currency", t.currency = r.options[0];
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
        t.style = "unit", t.unit = Mo(r.options[0]);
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
        t = Z(Z(Z({}, t), { notation: "scientific" }), r.options.reduce(function(u, o) {
          return Z(Z({}, u), Nn(o));
        }, {}));
        continue;
      case "engineering":
        t = Z(Z(Z({}, t), { notation: "engineering" }), r.options.reduce(function(u, o) {
          return Z(Z({}, u), Nn(o));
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
        t.scale = parseFloat(r.options[0]);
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
        if (r.options.length > 1)
          throw new RangeError("integer-width stems only accept a single optional option");
        r.options[0].replace(Uo, function(u, o, c, d, f, v) {
          if (o)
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
    if (_i.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (Tn.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(Tn, function(u, o, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = o.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = o.length, t.maximumFractionDigits = o.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = Z(Z({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = Z(Z({}, t), Cn(a)));
      continue;
    }
    if (bi.test(r.stem)) {
      t = Z(Z({}, t), Cn(r.stem));
      continue;
    }
    var s = yi(r.stem);
    s && (t = Z(Z({}, t), s));
    var l = Fo(r.stem);
    l && (t = Z(Z({}, t), l));
  }
  return t;
}
var et = {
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
function Vo(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var r = e.charAt(i);
    if (r === "j") {
      for (var a = 0; i + 1 < e.length && e.charAt(i + 1) === r; )
        a++, i++;
      var s = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", o = jo(t);
      for ((o == "H" || o == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = o + n;
    } else r === "J" ? n += "H" : n += r;
  }
  return n;
}
function jo(e) {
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
  var r = et[i || ""] || et[n || ""] || et["".concat(n, "-001")] || et["001"];
  return r[0];
}
var At, zo = new RegExp("^".concat(vi.source, "*")), qo = new RegExp("".concat(vi.source, "*$"));
function X(e, t) {
  return { start: e, end: t };
}
var Wo = !!String.prototype.startsWith && "_a".startsWith("a", 1), Xo = !!String.fromCodePoint, Zo = !!Object.fromEntries, Yo = !!String.prototype.codePointAt, Ko = !!String.prototype.trimStart, Jo = !!String.prototype.trimEnd, Qo = !!Number.isSafeInteger, el = Qo ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, jt = !0;
try {
  var tl = wi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  jt = ((At = tl.exec("a")) === null || At === void 0 ? void 0 : At[0]) === "a";
} catch {
  jt = !1;
}
var Ln = Wo ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), zt = Xo ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var i = "", r = t.length, a = 0, s; r > a; ) {
      if (s = t[a++], s > 1114111)
        throw RangeError(s + " is not a valid code point");
      i += s < 65536 ? String.fromCharCode(s) : String.fromCharCode(((s -= 65536) >> 10) + 55296, s % 1024 + 56320);
    }
    return i;
  }
), An = (
  // native
  Zo ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], l = a[1];
        n[s] = l;
      }
      return n;
    }
  )
), Ei = Yo ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var i = t.length;
    if (!(n < 0 || n >= i)) {
      var r = t.charCodeAt(n), a;
      return r < 55296 || r > 56319 || n + 1 === i || (a = t.charCodeAt(n + 1)) < 56320 || a > 57343 ? r : (r - 55296 << 10) + (a - 56320) + 65536;
    }
  }
), nl = Ko ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(zo, "");
  }
), il = Jo ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(qo, "");
  }
);
function wi(e, t) {
  return new RegExp(e, t);
}
var qt;
if (jt) {
  var Sn = wi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  qt = function(t, n) {
    var i;
    Sn.lastIndex = n;
    var r = Sn.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  qt = function(t, n) {
    for (var i = []; ; ) {
      var r = Ei(t, n);
      if (r === void 0 || xi(r) || ol(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return zt.apply(void 0, i);
  };
var rl = (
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
      for (var r = []; !this.isEOF(); ) {
        var a = this.char();
        if (a === 123) {
          var s = this.parseArgument(t, i);
          if (s.err)
            return s;
          r.push(s.val);
        } else {
          if (a === 125 && t > 0)
            break;
          if (a === 35 && (n === "plural" || n === "selectordinal")) {
            var l = this.clonePosition();
            this.bump(), r.push({
              type: ie.pound,
              location: X(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(q.UNMATCHED_CLOSING_TAG, X(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && Wt(this.peek() || 0)) {
            var s = this.parseTag(t, n);
            if (s.err)
              return s;
            r.push(s.val);
          } else {
            var s = this.parseLiteral(t, n);
            if (s.err)
              return s;
            r.push(s.val);
          }
        }
      }
      return { val: r, err: null };
    }, e.prototype.parseTag = function(t, n) {
      var i = this.clonePosition();
      this.bump();
      var r = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>"))
        return {
          val: {
            type: ie.literal,
            value: "<".concat(r, "/>"),
            location: X(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var s = a.val, l = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Wt(this.char()))
            return this.error(q.INVALID_TAG, X(l, this.clonePosition()));
          var u = this.clonePosition(), o = this.parseTagName();
          return r !== o ? this.error(q.UNMATCHED_CLOSING_TAG, X(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ie.tag,
              value: r,
              children: s,
              location: X(i, this.clonePosition())
            },
            err: null
          } : this.error(q.INVALID_TAG, X(l, this.clonePosition())));
        } else
          return this.error(q.UNCLOSED_TAG, X(i, this.clonePosition()));
      } else
        return this.error(q.INVALID_TAG, X(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && sl(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var i = this.clonePosition(), r = ""; ; ) {
        var a = this.tryParseQuote(n);
        if (a) {
          r += a;
          continue;
        }
        var s = this.tryParseUnquoted(t, n);
        if (s) {
          r += s;
          continue;
        }
        var l = this.tryParseLeftAngleBracket();
        if (l) {
          r += l;
          continue;
        }
        break;
      }
      var u = X(i, this.clonePosition());
      return {
        val: { type: ie.literal, value: r, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !al(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return zt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), zt(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(q.EMPTY_ARGUMENT, X(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r)
        return this.error(q.MALFORMED_ARGUMENT, X(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ie.argument,
              // value does not include the opening and closing braces.
              value: r,
              location: X(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition())) : this.parseArgumentOptions(t, n, r, i);
        default:
          return this.error(q.MALFORMED_ARGUMENT, X(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = qt(this.message, n), r = n + i.length;
      this.bumpTo(r);
      var a = this.clonePosition(), s = X(t, a);
      return { value: i, location: s };
    }, e.prototype.parseArgumentOptions = function(t, n, i, r) {
      var a, s = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(q.EXPECT_ARGUMENT_TYPE, X(s, u));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var o = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var c = this.clonePosition(), d = this.parseSimpleArgStyleIfPossible();
            if (d.err)
              return d;
            var f = il(d.val);
            if (f.length === 0)
              return this.error(q.EXPECT_ARGUMENT_STYLE, X(this.clonePosition(), this.clonePosition()));
            var v = X(c, this.clonePosition());
            o = { style: f, styleLocation: v };
          }
          var E = this.tryParseArgumentClose(r);
          if (E.err)
            return E;
          var b = X(r, this.clonePosition());
          if (o && Ln(o == null ? void 0 : o.style, "::", 0)) {
            var A = nl(o.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(A, o.styleLocation);
              return d.err ? d : {
                val: { type: ie.number, value: i, location: b, style: d.val },
                err: null
              };
            } else {
              if (A.length === 0)
                return this.error(q.EXPECT_DATE_TIME_SKELETON, b);
              var m = A;
              this.locale && (m = Vo(A, this.locale));
              var f = {
                type: ze.dateTime,
                pattern: m,
                location: o.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Ho(m) : {}
              }, w = l === "date" ? ie.date : ie.time;
              return {
                val: { type: w, value: i, location: b, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? ie.number : l === "date" ? ie.date : ie.time,
              value: i,
              location: b,
              style: (a = o == null ? void 0 : o.style) !== null && a !== void 0 ? a : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var g = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(q.EXPECT_SELECT_ARGUMENT_OPTIONS, X(g, Z({}, g)));
          this.bumpSpace();
          var x = this.parseIdentifierIfPossible(), T = 0;
          if (l !== "select" && x.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, X(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, q.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), x = this.parseIdentifierIfPossible(), T = d.val;
          }
          var h = this.tryParsePluralOrSelectOptions(t, l, n, x);
          if (h.err)
            return h;
          var E = this.tryParseArgumentClose(r);
          if (E.err)
            return E;
          var C = X(r, this.clonePosition());
          return l === "select" ? {
            val: {
              type: ie.select,
              value: i,
              options: An(h.val),
              location: C
            },
            err: null
          } : {
            val: {
              type: ie.plural,
              value: i,
              options: An(h.val),
              offset: T,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: C
            },
            err: null
          };
        }
        default:
          return this.error(q.INVALID_ARGUMENT_TYPE, X(s, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, X(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var r = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(q.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, X(r, this.clonePosition()));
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
        i = $o(t);
      } catch {
        return this.error(q.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: ze.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Go(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, r) {
      for (var a, s = !1, l = [], u = /* @__PURE__ */ new Set(), o = r.value, c = r.location; ; ) {
        if (o.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(q.EXPECT_PLURAL_ARGUMENT_SELECTOR, q.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = X(d, this.clonePosition()), o = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(o))
          return this.error(n === "select" ? q.DUPLICATE_SELECT_ARGUMENT_SELECTOR : q.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        o === "other" && (s = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? q.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : q.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, X(this.clonePosition(), this.clonePosition()));
        var E = this.parseMessage(t + 1, n, i);
        if (E.err)
          return E;
        var b = this.tryParseArgumentClose(v);
        if (b.err)
          return b;
        l.push([
          o,
          {
            value: E.val,
            location: X(v, this.clonePosition())
          }
        ]), u.add(o), this.bumpSpace(), a = this.parseIdentifierIfPossible(), o = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? q.EXPECT_SELECT_ARGUMENT_SELECTOR : q.EXPECT_PLURAL_ARGUMENT_SELECTOR, X(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(q.MISSING_OTHER_CLAUSE, X(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var i = 1, r = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var a = !1, s = 0; !this.isEOF(); ) {
        var l = this.char();
        if (l >= 48 && l <= 57)
          a = !0, s = s * 10 + (l - 48), this.bump();
        else
          break;
      }
      var u = X(r, this.clonePosition());
      return a ? (s *= i, el(s) ? { val: s, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = Ei(this.message, t);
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
      if (Ln(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && xi(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function Wt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function al(e) {
  return Wt(e) || e === 47;
}
function sl(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function xi(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function ol(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Xt(e) {
  e.forEach(function(t) {
    if (delete t.location, hi(t) || gi(t))
      for (var n in t.options)
        delete t.options[n].location, Xt(t.options[n].value);
    else ci(t) && mi(t.style) || (di(t) || fi(t)) && Vt(t.style) ? delete t.style.location : pi(t) && Xt(t.children);
  });
}
function ll(e, t) {
  t === void 0 && (t = {}), t = Z({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new rl(e, t).parse();
  if (n.err) {
    var i = SyntaxError(q[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || Xt(n.val), n.val;
}
var qe;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(qe || (qe = {}));
var bt = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i, r) {
      var a = e.call(this, n) || this;
      return a.code = i, a.originalMessage = r, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), kn = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), qe.INVALID_VALUE, a) || this;
    }
    return t;
  }(bt)
), ul = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), qe.INVALID_VALUE, r) || this;
    }
    return t;
  }(bt)
), cl = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), qe.MISSING_VALUE, i) || this;
    }
    return t;
  }(bt)
), fe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(fe || (fe = {}));
function dl(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== fe.literal || n.type !== fe.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function fl(e) {
  return typeof e == "function";
}
function at(e, t, n, i, r, a, s) {
  if (e.length === 1 && xn(e[0]))
    return [
      {
        type: fe.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, o = e; u < o.length; u++) {
    var c = o[u];
    if (xn(c)) {
      l.push({
        type: fe.literal,
        value: c.value
      });
      continue;
    }
    if (Io(c)) {
      typeof a == "number" && l.push({
        type: fe.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new cl(d, s);
    var f = r[d];
    if (Bo(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? fe.literal : fe.object,
        value: f
      });
      continue;
    }
    if (di(c)) {
      var v = typeof c.style == "string" ? i.date[c.style] : Vt(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (fi(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : Vt(c.style) ? c.style.parsedOptions : i.time.medium;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (ci(c)) {
      var v = typeof c.style == "string" ? i.number[c.style] : mi(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), l.push({
        type: fe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (pi(c)) {
      var E = c.children, b = c.value, A = r[b];
      if (!fl(A))
        throw new ul(b, "function", s);
      var m = at(E, t, n, i, r, a), w = A(m.map(function(T) {
        return T.value;
      }));
      Array.isArray(w) || (w = [w]), l.push.apply(l, w.map(function(T) {
        return {
          type: typeof T == "string" ? fe.literal : fe.object,
          value: T
        };
      }));
    }
    if (hi(c)) {
      var g = c.options[f] || c.options.other;
      if (!g)
        throw new kn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, at(g.value, t, n, i, r));
      continue;
    }
    if (gi(c)) {
      var g = c.options["=".concat(f)];
      if (!g) {
        if (!Intl.PluralRules)
          throw new bt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, qe.MISSING_INTL_API, s);
        var x = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        g = c.options[x] || c.options.other;
      }
      if (!g)
        throw new kn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, at(g.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return dl(l);
}
function hl(e, t) {
  return t ? Z(Z(Z({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = Z(Z({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function gl(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = hl(e[i], t[i]), n;
  }, Z({}, e)) : e;
}
function St(e) {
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
function pl(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: Nt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: St(e.number),
      strategy: Lt.variadic
    }),
    getDateTimeFormat: Nt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: St(e.dateTime),
      strategy: Lt.variadic
    }),
    getPluralRules: Nt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: St(e.pluralRules),
      strategy: Lt.variadic
    })
  };
}
var ml = (
  /** @class */
  function() {
    function e(t, n, i, r) {
      n === void 0 && (n = e.defaultLocale);
      var a = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(u) {
        var o = a.formatToParts(u);
        if (o.length === 1)
          return o[0].value;
        var c = o.reduce(function(d, f) {
          return !d.length || f.type !== fe.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return at(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var s = r || {};
        s.formatters;
        var l = No(s, ["formatters"]);
        this.ast = e.__parse(t, Z(Z({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = gl(e.formats, i), this.formatters = r && r.formatters || pl(this.formatterCache);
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
    }, e.__parse = ll, e.formats = {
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
), vl = ml;
const bl = () => {
  const e = /* @__PURE__ */ new Map();
  function t(r) {
    try {
      return !!Intl.NumberFormat.supportedLocalesOf(r).length;
    } catch {
      return !1;
    }
  }
  function n(r) {
    if (!e.get(r)) {
      let a = String(r).replace(/[^a-zA-Z]/g, "-");
      for (; !t(a); )
        a = a.split("-").slice(0, -1).join("-") || "en";
      e.set(r, a);
    }
    return e.get(r);
  }
  return Object.freeze({ getLanguage: n, format: ({ translation: r, language: a, params: s }) => {
    const l = !Object.values(s || {}).find((o) => typeof o == "function"), u = n(a);
    return new vl(r, u, void 0, {
      ignoreTag: l
    }).format(s);
  } });
}, _l = () => (e, t) => (t.setFinalFormatter(bl()), e), yl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, El = "Set your own", wl = "Other", xl = "Amount", Tl = "Pick an amount", Cl = "Close", Nl = "Enter a number, with a point for decimals", Ll = "Copy", Al = "Copied", Sl = "Copy failed", kl = "Select a color", Pl = "Color picker", Ol = "Color picker for {label}", Bl = "Open color picker. Current color: {color}", Il = "Open color picker. No color selected", Rl = "Clear color selection", Hl = {
  rules: yl,
  set_your_own: El,
  amount_picker_other: wl,
  amount_picker_amount: xl,
  amount_picker_empty: Tl,
  close: Cl,
  amount_picker_unreadable: Nl,
  copy: Ll,
  copied: Al,
  copy_failed: Sl,
  select_a_color: kl,
  color_picker: Pl,
  color_picker_for: Ol,
  color_picker_open: Bl,
  color_picker_open_empty: Il,
  clear_color: Rl
}, Dl = ["en"], $l = [...Dl, "en-US"], Ml = {
  en: Hl
}, Ti = da().use(fa()).use(qr()).use(_l()), Ul = window.location.hostname.startsWith("deploy-preview");
Ul && Ti.use(ca({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const Ee = Ti.init({
  availableLanguages: [...$l],
  language: "en",
  staticData: Ml
}), Fl = (e) => e == null ? !0 : Number(e) >= 0 && new Ke(Number(e)).modulo(0.01).toNumber() === 0, Gl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : Ee.t("rules.positive_integer"), Vl = (e = 240) => (t) => (t || "").length <= e || Ee.t("rules.max_length", { limit: e }), jl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || Ee.t("rules.min_length", { limit: e }), zl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || Ee.t("rules.max_value", { limit: e }), ql = (e = 0, t) => (n) => Number(n) >= e || t || Ee.t("rules.min_value", { limit: e }), Wl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || Ee.t("rules.url");
  }
  return !e || Ee.t("rules.required");
}, Xl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Zl = (e) => !!e || Ee.t("rules.required"), Yl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || Ee.t("rules.email"), Kl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Jl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || Ee.t("form_hint_password_complexity"), Ql = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, eu = (e) => (t) => (t == null ? void 0 : t.length) >= e || Ee.t("rules.array_min_length", { limit: e }), Ci = K({
  data() {
    return {
      rules: {
        arrayMinLength: eu,
        domain: Xl,
        email: Yl,
        emailName: Kl,
        maxlength: Vl,
        maxTwoDecimal: Fl,
        maxValue: zl,
        minlength: jl,
        minValue: ql,
        password: Jl,
        positiveInteger: Gl,
        required: Zl,
        unique: Ql,
        url: Wl
      }
    };
  }
}), tu = K({
  name: "GsInput",
  mixins: [Ci],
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
function nu(e, t, n, i, r, a) {
  return _(), Q(Rn, pe({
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
  }), ft({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: V(() => [
        te(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Ni = /* @__PURE__ */ ae(tu, [["render", nu], ["__scopeId", "data-v-7750213e"]]), iu = /* @__PURE__ */ K({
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
    const n = e, i = t, r = Y(!1), a = Y(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = U(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = s.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${s.format(new Date(c[c.length - 1]))}`;
    });
    function u(c) {
      r.value = c, a.value = null;
    }
    function o(c) {
      if (Array.isArray(c) && c.length < 2) {
        a.value = c;
        return;
      }
      i("update:modelValue", c), u(!1);
    }
    return (c, d) => (_(), Q(In, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: V(({ props: f }) => [
        W(Rn, pe({ ...c.$attrs, ...f }, {
          "model-value": l.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => v || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: V(() => [
        W(Yn, {
          "model-value": a.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": o
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), ru = { class: "gs-action-button__label" }, au = { class: "gs-action-button__item-content" }, su = { class: "gs-action-button__item-text" }, ou = { class: "gs-action-button__item-title" }, lu = { class: "gs-action-button__item-description" }, uu = /* @__PURE__ */ K({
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
    var s;
    const n = e, i = t, r = (s = Hi()) == null ? void 0 : s.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && r && r.push(l.to), i("select", l, u);
    }
    return (l, u) => (_(), Q(M(Jt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: V(({ props: o }) => [
        W(M(Wi), pe(o, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: V(() => [
            W(M(ye), { size: "20" }, {
              default: V(() => [...u[0] || (u[0] = [
                he("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: V(() => [
            W(M(ye), { size: "20" }, {
              default: V(() => [...u[1] || (u[1] = [
                he("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: V(() => [
            H("span", ru, j(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: V(() => [
        W(M(zi), {
          class: "gs-action-button__menu",
          style: _e(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: V(() => [
            (_(!0), S(J, null, ue(n.items, (o, c) => (_(), Q(M(qi), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(o, c)
            }, {
              default: V(() => [
                H("div", au, [
                  W(M(ye), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: V(() => [
                      he(j(o.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  H("div", su, [
                    H("span", ou, j(o.title), 1),
                    H("span", lu, j(o.text), 1)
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
}), cu = /* @__PURE__ */ ae(uu, [["__scopeId", "data-v-b5e0b226"]]), du = ["aria-disabled", "aria-label", "tabindex"], fu = /* @__PURE__ */ K({
  __name: "GsActionCard",
  props: {
    padding: {},
    width: { default: "auto" },
    height: { default: "auto" },
    disabled: { type: Boolean, default: !1 },
    fullWidth: { type: Boolean, default: !1 },
    ariaLabel: {},
    selected: { type: Boolean, default: !1 },
    variant: { default: "outlined" },
    tone: { default: "default" }
  },
  emits: ["click"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = U(() => [
      "gs-action-card",
      `gs-action-card--${n.variant}`,
      {
        "gs-action-card--danger": n.tone === "danger",
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), a = (u) => {
      n.disabled || i("click", u);
    }, s = (u) => {
      u.key === "Enter" ? (u.preventDefault(), a(u)) : u.key === " " && u.preventDefault();
    }, l = (u) => {
      u.key === " " && a(u);
    };
    return (u, o) => (_(), S("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: re(r.value),
      style: _e({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      tabindex: e.disabled ? -1 : 0,
      role: "button",
      onClick: a,
      onKeydown: Se(s, ["self"]),
      onKeyup: Se(l, ["self"])
    }, [
      te(u.$slots, "default", {}, void 0, !0)
    ], 46, du));
  }
}), Zt = /* @__PURE__ */ ae(fu, [["__scopeId", "data-v-28b70c22"]]), hu = { class: "gs-tooltip" }, gu = { class: "gs-tooltip__popup" }, pu = /* @__PURE__ */ K({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = U(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = U(() => t.placement || "top"), r = Y(!1);
    let a = !1;
    function s(u) {
      u && a || (r.value = u);
    }
    const l = (u) => pe(u, {
      onClick: () => {
        a = !0, r.value = !1;
      },
      onMouseleave: () => a = !1,
      onBlur: () => a = !1
    });
    return (u, o) => (_(), S("div", hu, [
      W(tr, {
        "model-value": r.value,
        class: re([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !u.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2500",
        "onUpdate:modelValue": s
      }, {
        activator: V(({ props: c }) => [
          u.$slots.activator ? te(u.$slots, "activator", {
            props: l(c)
          }, void 0, !0, 0) : (_(), S("div", pe({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, c), [
            W(Qt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: V(() => [
          H("div", gu, j(t.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), Li = /* @__PURE__ */ ae(pu, [["__scopeId", "data-v-194e6668"]]), mu = ["aria-label", "disabled"], vu = ["aria-label"], bu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, _u = ["data-key", "aria-label", "onClick"], yu = { class: "gs-overflow-menu__text" }, Eu = { class: "gs-overflow-menu__label" }, wu = {
  key: 0,
  class: "gs-overflow-menu__description"
}, xu = {
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, Pn = 2e3, Tu = /* @__PURE__ */ K({
  name: "GsOverflowMenu",
  inheritAttrs: !1,
  __name: "GsOverflowMenu",
  props: {
    items: {},
    label: {},
    variant: { default: "plain" },
    icon: { default: "mdi-dots-vertical" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["select", "copied", "copy-error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Ue(), a = Kt(), s = Y(!1), l = Y(null), u = () => {
      var N, P;
      return (P = (N = l.value) == null ? void 0 : N.activatorEl) == null ? void 0 : P.focus({ preventScroll: !0 });
    }, o = Y(null), c = Y({}), d = Y(""), f = /* @__PURE__ */ new Map();
    let v, E = !1;
    const b = U(
      () => n.items.map((N, P) => {
        var p;
        return {
          item: N,
          divider: !!N.danger && P > 0 && !((p = n.items[P - 1]) != null && p.danger)
        };
      })
    ), A = () => {
      var N;
      return Array.from(((N = o.value) == null ? void 0 : N.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function m() {
      var P;
      const N = document.activeElement;
      return !N || N === document.body || !N.isConnected || !!((P = o.value) != null && P.contains(N));
    }
    function w(N) {
      var p;
      if (s.value = N, N) {
        Be(() => {
          var L;
          return (L = A()[0]) == null ? void 0 : L.focus();
        });
        return;
      }
      const P = document.activeElement;
      P && ((p = o.value) != null && p.contains(P)) && u();
    }
    function g(N) {
      var k, B;
      if (N.key === "Enter") {
        const G = (k = N.target.closest('[role="menuitem"]')) == null ? void 0 : k.dataset.key, oe = n.items.find((me) => me.key === G);
        if (!oe) return;
        N.preventDefault(), N.stopPropagation(), h(oe);
        return;
      }
      const P = A();
      if (!P.length) return;
      const p = P.indexOf(document.activeElement);
      let L;
      switch (N.key) {
        case "ArrowDown":
          L = (p + 1) % P.length;
          break;
        case "ArrowUp":
          L = (p - 1 + P.length) % P.length;
          break;
        case "Home":
          L = 0;
          break;
        case "End":
          L = P.length - 1;
          break;
        default:
          return;
      }
      N.preventDefault(), (B = P[L]) == null || B.focus();
    }
    function x(N, P) {
      c.value = { ...c.value, [N]: P }, d.value = r.value(P === "copied" ? "copied" : "copy_failed"), clearTimeout(v), v = setTimeout(() => d.value = "", Pn), clearTimeout(f.get(N)), f.set(
        N,
        setTimeout(() => {
          c.value = Object.fromEntries(
            Object.entries(c.value).filter(([p]) => p !== N)
          );
        }, Pn)
      );
    }
    async function T(N) {
      var P;
      try {
        if (!((P = navigator.clipboard) != null && P.writeText)) throw new Error("Clipboard API is not available");
        await navigator.clipboard.writeText(N.copyText ?? "");
      } catch (p) {
        if (E) return;
        x(N.key, "failed"), i("copy-error", N.key, p);
        return;
      }
      E || (x(N.key, "copied"), i("copied", N.key));
    }
    function h(N) {
      if (N.copyText !== void 0) {
        T(N);
        return;
      }
      s.value = !1, i("select", N.key), Be(() => {
        m() && u();
      });
    }
    const C = (N) => {
      const P = c.value[N.key];
      return P === "copied" ? r.value("copied") : P === "failed" ? r.value("copy_failed") : N.label;
    }, R = (N) => N.description ? `${N.label} ${N.description}` : N.label, D = (N) => {
      const P = c.value[N.key];
      return P === "copied" ? "mdi-check" : P === "failed" ? "mdi-alert-circle-outline" : N.icon;
    };
    return dt(() => {
      E = !0;
      for (const N of f.values()) clearTimeout(N);
      clearTimeout(v);
    }), (N, P) => (_(), S(J, null, [
      W(M(Jt), {
        ref_key: "menu",
        ref: l,
        "model-value": s.value,
        "close-on-content-click": !1,
        disabled: e.disabled,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": w
      }, {
        activator: V(({ props: p }) => [
          H("button", pe({ type: "button" }, pe(p, M(a)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": s.value }
            ],
            "aria-label": e.label,
            disabled: e.disabled
          }), [
            W(M(ye), {
              icon: e.icon,
              size: "22",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 16, mu)
        ]),
        default: V(() => [
          H("div", {
            ref_key: "panel",
            ref: o,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: g
          }, [
            (_(!0), S(J, null, ue(b.value, ({ item: p, divider: L }) => (_(), S(J, {
              key: p.key
            }, [
              L ? (_(), S("div", bu)) : z("", !0),
              H("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": p.key,
                "aria-label": R(p),
                class: re([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": p.danger,
                    [`gs-overflow-menu__item--${c.value[p.key]}`]: c.value[p.key]
                  }
                ]),
                onClick: (k) => h(p)
              }, [
                D(p) ? (_(), Q(M(ye), {
                  key: 0,
                  icon: D(p),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : z("", !0),
                H("span", yu, [
                  H("span", Eu, j(C(p)), 1),
                  p.description ? (_(), S("span", wu, j(p.description), 1)) : z("", !0)
                ])
              ], 10, _u)
            ], 64))), 128))
          ], 40, vu)
        ]),
        _: 1
      }, 8, ["model-value", "disabled"]),
      H("span", xu, j(d.value), 1)
    ], 64));
  }
}), Cu = /* @__PURE__ */ ae(Tu, [["__scopeId", "data-v-077bae83"]]), Nu = {
  key: 0,
  class: "gs-list-item__leading"
}, Lu = {
  key: 1,
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Au = { class: "gs-list-item__content" }, Su = { class: "gs-list-item__heading" }, ku = { class: "gs-list-item__title" }, Pu = {
  key: 0,
  class: "gs-list-item__meta"
}, Ou = {
  key: 0,
  class: "gs-list-item__trailing"
}, Bu = /* @__PURE__ */ K({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => {
      var i, r, a, s, l, u;
      return _(), S("div", {
        class: re(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
      }, [
        (_(!0), S(J, null, ue([(r = (i = t.$slots).leading) == null ? void 0 : r.call(i)], (o, c) => (_(), S(J, { key: c }, [
          M(Ie)(o) || e.icon ? (_(), S("div", Nu, [
            M(Ie)(o) ? (_(), Q(M(Me), {
              key: 0,
              nodes: o
            }, null, 8, ["nodes"])) : (_(), S("span", Lu, [
              W(M(ye), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ]))
          ])) : z("", !0)
        ], 64))), 128)),
        H("div", Au, [
          H("div", Su, [
            H("span", ku, [
              te(t.$slots, "title", {}, () => [
                he(j(e.title), 1)
              ], !0)
            ]),
            te(t.$slots, "tag", {}, void 0, !0)
          ]),
          (_(!0), S(J, null, ue([(s = (a = t.$slots).default) == null ? void 0 : s.call(a)], (o, c) => (_(), S(J, { key: c }, [
            M(Ie)(o) ? (_(), S("div", Pu, [
              W(M(Me), { nodes: o }, null, 8, ["nodes"])
            ])) : z("", !0)
          ], 64))), 128))
        ]),
        (_(!0), S(J, null, ue([(u = (l = t.$slots).trailing) == null ? void 0 : u.call(l)], (o, c) => (_(), S(J, { key: c }, [
          M(Ie)(o) ? (_(), S("div", Ou, [
            W(M(Me), { nodes: o }, null, 8, ["nodes"])
          ])) : z("", !0)
        ], 64))), 128))
      ], 2);
    };
  }
}), Iu = /* @__PURE__ */ ae(Bu, [["__scopeId", "data-v-212e5958"]]), Ru = { class: "gs-preset-input" }, Hu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Du = { class: "gs-preset-input__card-content" }, $u = { class: "gs-preset-input__card-label" }, Mu = { class: "gs-preset-input__card-value" }, Uu = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Fu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Gu = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Vu = /* @__PURE__ */ K({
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
    const { t: n } = Ue(), i = e, r = U(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = Y(!1);
    Yt(() => {
      a.value = i.modelValue ? r.value === -1 : !1;
    });
    const s = t;
    function l(c) {
      const d = typeof c == "number" ? c : Number(c);
      s("update:model-value", d);
    }
    function u(c) {
      a.value = !1, s("update:model-value", i.presets[c].value);
    }
    function o() {
      a.value = !0, s("update:model-value", 0);
    }
    return (c, d) => (_(), S("div", Ru, [
      H("div", Hu, [
        (_(!0), S(J, null, ue(i.presets, (f, v) => (_(), Q(Zt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === v && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (E) => u(v)
        }, {
          default: V(() => [
            H("div", Du, [
              H("div", $u, [
                he(j(f.label) + " ", 1),
                f.info ? (_(), Q(Li, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : z("", !0)
              ]),
              H("div", Mu, j(i.prefix || "") + j(f.value) + j(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        W(Zt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: o
        }, {
          default: V(() => [
            H("div", Uu, [
              H("div", Fu, j(M(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (_(), S("div", Gu, [
        W(Ni, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": l
        }, ft({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: V(() => [
              H("strong", null, j(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : z("", !0)
    ]));
  }
}), ju = /* @__PURE__ */ ae(Vu, [["__scopeId", "data-v-4fa71879"]]), zu = {
  key: 0,
  class: "simple-table__loading"
}, qu = { class: "simple-table__header" }, Wu = ["aria-hidden"], Xu = {
  key: 2,
  class: "simple-table__empty"
}, Zu = /* @__PURE__ */ K({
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
    const n = e, i = t, r = U(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, l) => (_(), S("div", {
      class: re(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: _e(r.value)
    }, [
      e.loading ? (_(), S("div", zu, [
        (_(!0), S(J, null, ue(e.skeletonRowCount, (u) => (_(), Q(nr, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (_(), S(J, { key: 1 }, [
        H("div", qu, [
          (_(!0), S(J, null, ue(e.columns, (u) => (_(), S("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, j(u.label), 9, Wu))), 128))
        ]),
        (_(!0), S(J, null, ue(e.items, (u) => (_(), Q(Ye(e.rowsClickable ? "button" : "div"), pe({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (o) => a(u)
        }), {
          default: V(() => [
            te(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (_(), S("div", Xu, [
        te(s.$slots, "empty")
      ]))
    ], 6));
  }
}), Yu = {
  key: 1,
  class: "gs-layout-card__description"
}, Ku = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ju = {
  key: 1,
  class: "gs-layout-card__body"
}, Qu = {
  key: 2,
  class: "gs-layout-card__footer"
}, ec = /* @__PURE__ */ K({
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
    const t = e, n = Kt(), i = Di(), r = U(() => [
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
    ]), a = U(() => {
      const s = { ...n };
      return delete s.class, s;
    });
    return (s, l) => (_(), S("section", pe({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (_(), S("header", {
        key: 0,
        class: re([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        te(s.$slots, "header", {}, () => [
          H("div", {
            class: re([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (_(), Q(Ye(e.titleTag), {
              key: 0,
              class: re(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: V(() => [
                he(j(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : z("", !0),
            e.description ? (_(), S("p", Yu, j(e.description), 1)) : z("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (_(), S("div", Ku, [
          te(s.$slots, "actions", {}, void 0, !0)
        ])) : z("", !0)
      ], 2)) : z("", !0),
      s.$slots.default ? (_(), S("div", Ju, [
        te(s.$slots, "default", {}, void 0, !0)
      ])) : z("", !0),
      s.$slots.footer ? (_(), S("div", Qu, [
        te(s.$slots, "footer", {}, void 0, !0)
      ])) : z("", !0)
    ], 16));
  }
}), tc = /* @__PURE__ */ ae(ec, [["__scopeId", "data-v-184a34e0"]]);
function nc(e) {
  e.use(ha, { tolgee: Ee });
}
const ic = {
  GsButton: hr,
  GsAlertBar: cr,
  GsFilter: _s,
  GsMediaCard: Xa,
  GsAmountPicker: Ua,
  GsSideSheet: ns,
  GsEmptyState: ls,
  GsCopyButton: Zn,
  GsCodeBlock: xa,
  GsColorPicker: La,
  GsTabs: Ts,
  GsTag: Ls,
  GsSelect: Ss,
  GsDivider: Ps,
  GsInput: Ni,
  GsDateInput: iu,
  RulesMixin: Ci,
  GsActionButton: cu,
  GsActionCard: Zt,
  GsTooltip: Li,
  GsOverflowMenu: Cu,
  GsListItem: Iu,
  GsPresetInput: ju,
  GsSimpleTable: Zu,
  GsLayoutCard: tc
}, bc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    nc(e);
    for (const [t, n] of Object.entries(ic))
      e.component(t, n);
  }
};
export {
  cu as GsActionButton,
  Zt as GsActionCard,
  cr as GsAlertBar,
  Ua as GsAmountPicker,
  hr as GsButton,
  xa as GsCodeBlock,
  La as GsColorPicker,
  Zn as GsCopyButton,
  iu as GsDateInput,
  Ps as GsDivider,
  ls as GsEmptyState,
  _s as GsFilter,
  Ni as GsInput,
  tc as GsLayoutCard,
  Iu as GsListItem,
  Xa as GsMediaCard,
  Cu as GsOverflowMenu,
  ju as GsPresetInput,
  Ss as GsSelect,
  ns as GsSideSheet,
  Zu as GsSimpleTable,
  Ts as GsTabs,
  Ls as GsTag,
  Li as GsTooltip,
  Ci as RulesMixin,
  bc as default
};
