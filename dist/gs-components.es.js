import { defineComponent as J, computed as $, openBlock as y, createElementBlock as k, normalizeClass as ie, createElementVNode as R, createVNode as X, unref as F, createCommentVNode as z, withDirectives as Li, createBlock as ee, resolveDynamicComponent as Xe, normalizeStyle as ve, withCtx as G, createTextVNode as he, toDisplayString as V, renderSlot as K, inject as kn, onMounted as Zt, ref as Y, onBeforeMount as Ai, onUnmounted as On, watch as Te, onBeforeUnmount as dt, Fragment as ae, renderList as fe, mergeProps as Ee, withKeys as Ue, withModifiers as Se, createSlots as ft, nextTick as Be, Comment as Si, Text as ki, useId as Oi, useAttrs as Yt, normalizeProps as Pi, guardReactiveProps as Bi, getCurrentInstance as Ii, useSlots as Hi } from "vue";
import { VIcon as be, VProgressCircular as Ri, VMenu as Kt, VCard as Di, VCardText as $i, VColorPicker as Mi, VTextField as Ui, VInput as Fi, VDialog as Gi, VList as Vi, VListItem as ji, VBtn as zi } from "vuetify/components";
import { Ripple as qi } from "vuetify/directives";
import { VBtn as Ke } from "vuetify/components/VBtn";
import { VDatePickerMonths as Wi, VDatePickerYears as Xi, VDatePickerMonth as Zi } from "vuetify/components/VDatePicker";
import { VSpacer as Yi } from "vuetify/components/VGrid";
import { VSheet as Ki } from "vuetify/components/VSheet";
import { VIcon as Jt } from "vuetify/components/VIcon";
import { VMenu as Pn } from "vuetify/components/VMenu";
import { VSelect as Ji } from "vuetify/components/VSelect";
import { VTextField as Bn } from "vuetify/components/VTextField";
import { VTooltip as Qi } from "vuetify/components/VTooltip";
import { VSkeletonLoader as er } from "vuetify/components/VSkeletonLoader";
const tr = { class: "d-flex" }, nr = { class: "gs-alert-bar__content" }, ir = { class: "gs-alert-bar__icon" }, rr = { class: "d-flex flex-column" }, ar = ["innerHTML"], sr = ["innerHTML"], or = /* @__PURE__ */ J({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = $(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, r) => (y(), k("div", {
      class: ie(n.value),
      role: "alert"
    }, [
      R("div", tr, [
        R("div", nr, [
          R("div", ir, [
            X(F(be), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          R("div", rr, [
            e.title ? (y(), k("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, ar)) : z("", !0),
            R("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, sr)
          ])
        ])
      ])
    ], 2));
  }
}), re = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, r] of t)
    n[i] = r;
  return n;
}, lr = /* @__PURE__ */ re(or, [["__scopeId", "data-v-5fb92636"]]), ur = {
  key: 1,
  class: "text"
}, cr = /* @__PURE__ */ J({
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
    const t = e, n = $(() => t.href ? "a" : t.tag || "button"), i = $(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = $(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = $(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (s, l) => Li((y(), ee(Xe(n.value), {
      class: ie(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: ve({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: G(() => [
        t.icon && !t.loading ? (y(), ee(F(be), {
          key: 0,
          class: "icon"
        }, {
          default: G(() => [
            he(V(t.icon), 1)
          ]),
          _: 1
        })) : z("", !0),
        s.$slots.default ? (y(), k("span", ur, [
          K(s.$slots, "default", {}, void 0, !0)
        ])) : z("", !0),
        t.loading ? (y(), ee(F(Ri), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : z("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [qi, i.value]
    ]);
  }
}), dr = /* @__PURE__ */ re(cr, [["__scopeId", "data-v-c9c252f8"]]);
var fr = Object.defineProperty, hr = Object.defineProperties, gr = Object.getOwnPropertyDescriptors, rt = Object.getOwnPropertySymbols, In = Object.prototype.hasOwnProperty, Hn = Object.prototype.propertyIsEnumerable, sn = (e, t, n) => t in e ? fr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Me = (e, t) => {
  for (var n in t || (t = {}))
    In.call(t, n) && sn(e, n, t[n]);
  if (rt)
    for (var n of rt(t))
      Hn.call(t, n) && sn(e, n, t[n]);
  return e;
}, pr = (e, t) => hr(e, gr(t)), Rn = (e, t) => {
  var n = {};
  for (var i in e)
    In.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && rt)
    for (var i of rt(e))
      t.indexOf(i) < 0 && Hn.call(e, i) && (n[i] = e[i]);
  return n;
}, on;
function mr(e, t) {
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
function Qe(e, t) {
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
function ln(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function vr(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Dn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function ye(e) {
  return Dn(e) || [];
}
function br(e, t) {
  return vr(t) ? ye(t == null ? void 0 : t[e]) : ye(t);
}
function kt(e) {
  return Array.from(new Set(e));
}
function $n(e) {
  return e && e.replace(/\/+$/, "");
}
function _r(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const yr = (e, t) => fetch(e, t);
function wr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Mn = (e = yr) => (t, n) => {
  let i = wr(n == null ? void 0 : n.headers);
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
function Er(e, t, n) {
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
        subscribeNs: (d) => (ye(d).forEach((f) => o.namespaces.add(f)), d === void 0 && o.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function xr(e, t) {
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
    onUpdate: Er(i, e, t),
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
class un extends Error {
  constructor(t, n, i = !1) {
    const { language: r, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${r}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = r, this.namespace = a;
  }
}
class Tr extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class cn extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Un = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Un(i).forEach((r, a) => {
          t.set(n + "." + a, r);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, qe = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, Ae = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Cr(e, t, n, i, r, a, s) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let o = {}, c = 0;
  function d(v, L, p) {
    const E = Ae(v);
    u.set(E, {
      data: Un(L),
      version: p
    }), e.onCacheChange.emit(v);
  }
  async function f(v) {
    function L(g) {
      const x = new un(v, g);
      throw e.onError.emit(x), console.error(x), x;
    }
    const p = t(v);
    if (ht(p)) {
      const g = await p.catch(L);
      if (g !== void 0)
        return g;
    }
    const E = o[Ae(v)];
    if (typeof E == "function")
      try {
        return await E();
      } catch (g) {
        L(g);
      }
    else
      return E;
  }
  async function m(v, L) {
    let p;
    if (L)
      try {
        p = await n(v);
      } catch (E) {
        const g = new un(v, E, !0);
        e.onError.emit(g), console.warn(g);
      }
    return p || (p = await f(v)), p;
  }
  const w = Object.freeze({
    addStaticData(v) {
      v && (o = Object.assign(Object.assign({}, o), v), Object.entries(v).forEach(([L, p]) => {
        if (typeof p != "function") {
          const E = qe(L), g = u.get(L);
          (!g || g.version === 0) && d(E, p, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(v, L) {
      d(v, L, c);
    },
    exists(v, L = !1) {
      const p = u.get(Ae(v));
      return p && L ? p.version === c : !!p;
    },
    getRecord(v) {
      var L;
      return (L = u.get(Ae(i(v)))) === null || L === void 0 ? void 0 : L.data;
    },
    getTranslation(v, L) {
      var p;
      return (p = u.get(Ae(v))) === null || p === void 0 ? void 0 : p.data.get(L);
    },
    getTranslationNs(v, L, p) {
      var E;
      for (const g of v)
        for (const x of L) {
          const N = (E = u.get(Ae({ language: x, namespace: g }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (N != null)
            return [g];
        }
      return kt(v);
    },
    getTranslationFallback(v, L, p) {
      var E;
      for (const g of v)
        for (const x of L) {
          const N = (E = u.get(Ae({ language: x, namespace: g }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (N != null)
            return N;
        }
    },
    changeTranslation(v, L, p) {
      var E;
      const g = (E = u.get(Ae(v))) === null || E === void 0 ? void 0 : E.data;
      g == null || g.set(L, p), e.onCacheChange.emit(Object.assign(Object.assign({}, v), { key: L }));
    },
    isFetching(v) {
      if (r())
        return !0;
      if (v === void 0)
        return l.size > 0;
      const L = ye(v);
      return !!Array.from(l.keys()).find((p) => L.includes(qe(p).namespace));
    },
    isLoading(v, L) {
      const p = ye(L);
      return !!(r() || Array.from(l.keys()).find((E) => {
        const g = qe(E);
        return (!p.length || p.includes(g.namespace)) && !w.exists({
          namespace: g.namespace,
          language: v
        });
      }));
    },
    async loadRecords(v, L) {
      const p = v.map((g) => {
        const x = i(g), N = Ae(x), h = l.get(N);
        if (h)
          return {
            new: !1,
            promise: h,
            keyObject: x,
            cacheKey: N
          };
        const C = m(x, L) || Promise.resolve(void 0);
        return l.set(N, C), {
          new: !0,
          promise: C,
          keyObject: x,
          cacheKey: N
        };
      });
      a.notify(), s.notify();
      const E = await Promise.all(p.map((g) => g.promise));
      return p.forEach((g, x) => {
        const N = l.get(g.cacheKey) !== g.promise;
        if (g.new && !N) {
          l.delete(g.cacheKey);
          const h = E[x];
          h ? w.addRecord(g.keyObject, h) : w.getRecord(g.keyObject) || w.addRecord(g.keyObject, {});
        }
      }), a.notify(), s.notify(), p.map((g) => w.getRecord(g.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([L, p]) => Object.assign(Object.assign({}, qe(L)), { data: p.data }));
    }
  });
  return w;
}
function Fn(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
const Nr = {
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
}, Ot = "invalid", Lr = "https://app.tolgee.io", Ar = ({ key: e }) => e, Sr = {
  defaultNs: "",
  observerOptions: Nr,
  observerType: "invisible",
  onFormatError: Ot,
  apiUrl: Lr,
  fetch: Mn(),
  onTranslationMissing: Ar
}, Pt = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function dn(e, t) {
  const n = Pt(Sr, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = $n(n.apiUrl), e != null && e.fetch && (n.fetch = Mn(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function kr(e, t, n, i, r, a, s, l) {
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
  }, c = async ({ keysAndDefaults: b, target: A }) => {
    var O;
    const H = b.map(({ key: j, ns: ce, defaultValue: xe }) => ({
      key: j,
      defaultValue: xe,
      fallbackNamespaces: i(ce),
      namespace: r({ key: j, ns: ce })[0],
      translation: a({
        key: j,
        ns: ce
      })
    }));
    (O = o.ui) === null || O === void 0 || O.handleElementClick(H, A);
  }, d = (b, A) => {
    var O;
    return ((O = o.observer) === null || O === void 0 ? void 0 : O.findPositions(b, A)) || [];
  };
  function f(b) {
    const A = a({
      key: b.key,
      ns: b.ns
    });
    return U.formatTranslation(Object.assign(Object.assign({}, b), { translation: A, formatEnabled: !0 }));
  }
  function m() {
    return { fetch: t().fetch };
  }
  function w(b) {
    o.observer = b == null ? void 0 : b();
  }
  function v() {
    return !!o.observer;
  }
  function L(b) {
    b && o.formatters.push(b);
  }
  function p(b) {
    o.finalFormatter = b;
  }
  function E(b) {
    u.ui = b;
  }
  function g() {
    return !!u.ui;
  }
  function x(b) {
    o.languageStorage = b;
  }
  function N(b) {
    o.languageDetector = b;
  }
  function h() {
    return yt(l.onError, (b) => new cn("Tolgee: Failed to load language", b), () => {
      var b;
      return (b = o.languageStorage) === null || b === void 0 ? void 0 : b.getLanguage(m());
    });
  }
  function C() {
    if (!o.languageDetector)
      return;
    const b = n();
    return yt(l.onError, (A) => new Tr("Tolgee: Failed to detect language", A), () => {
      var A;
      return (A = o.languageDetector) === null || A === void 0 ? void 0 : A.getLanguage(Object.assign({ availableLanguages: b }, m()));
    });
  }
  function T(b) {
    b && o.backends.push(b);
  }
  function S(b) {
    o.devBackend = b;
  }
  function B(b, A) {
    const O = Object.freeze({
      setFinalFormatter: p,
      addFormatter: L,
      setObserver: w,
      hasObserver: v,
      setUi: E,
      hasUi: g,
      setDevBackend: S,
      addBackend: T,
      setLanguageDetector: N,
      setLanguageStorage: x
    });
    A(b, O);
  }
  const U = Object.freeze({
    addPlugin: B,
    findPositions: d,
    run() {
      var b, A;
      const { apiKey: O, apiUrl: H, projectId: j, observerOptions: ce, tagNewKeys: xe, filterTag: ze } = t();
      o.ui = (b = u.ui) === null || b === void 0 ? void 0 : b.call(u, {
        apiKey: O,
        apiUrl: H,
        projectId: j,
        highlight: U.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (P) => l.onPermanentChange.emit(P),
        tagNewKeys: xe,
        filterTag: ze
      }), (A = o.observer) === null || A === void 0 || A.run({
        mouseHighlight: !0,
        options: ce,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var b;
      o.ui = void 0, (b = o.observer) === null || b === void 0 || b.stop();
    },
    getLanguageStorage() {
      return o.languageStorage;
    },
    getInitialLanguage() {
      const b = n(), A = h();
      return Qe(A, (O) => (!b || b.includes(O)) && O ? O : C());
    },
    setStoredLanguage(b) {
      return yt(l.onError, (A) => new cn("Tolgee: Failed to store language", A), () => {
        var A;
        return (A = o.languageStorage) === null || A === void 0 ? void 0 : A.setLanguage(b, m());
      });
    },
    getDevBackend() {
      return o.devBackend;
    },
    getBackendRecord: async ({ language: b, namespace: A }) => {
      for (const O of o.backends) {
        const H = await O.getRecord(Object.assign({
          language: b,
          namespace: A
        }, m()));
        if (H !== void 0)
          return H;
      }
    },
    getBackendDevRecord: async ({ language: b, namespace: A }) => {
      var O;
      const { apiKey: H, apiUrl: j, projectId: ce, filterTag: xe } = t();
      return (O = o.devBackend) === null || O === void 0 ? void 0 : O.getRecord(Object.assign({
        apiKey: H,
        apiUrl: j,
        projectId: ce,
        language: b,
        namespace: A,
        filterTag: xe
      }, m()));
    },
    getLanguageDetector() {
      return o.languageDetector;
    },
    retranslate() {
      var b;
      (b = o.observer) === null || b === void 0 || b.retranslate();
    },
    highlight: (b, A) => {
      var O, H;
      return ((H = (O = o.observer) === null || O === void 0 ? void 0 : O.highlight) === null || H === void 0 ? void 0 : H.call(O, b, A)) || { unhighlight() {
      } };
    },
    unwrap(b) {
      var A;
      return o.observer ? (A = o.observer) === null || A === void 0 ? void 0 : A.unwrap(b) : { text: b, keys: [] };
    },
    wrap(b) {
      var A;
      return o.observer ? (A = o.observer) === null || A === void 0 ? void 0 : A.wrap(b) : b.translation;
    },
    hasDevBackend() {
      return !!U.getDevBackend();
    },
    formatTranslation(b) {
      var A, { formatEnabled: O } = b, H = Fn(b, ["formatEnabled"]);
      const { key: j, translation: ce, defaultValue: xe, noWrap: ze, params: P, ns: oe, orEmpty: te } = H, pe = ce ?? xe;
      let tn = "";
      ce == null && (tn = t().onTranslationMissing(H));
      let me = pe ?? (te ? "" : tn);
      const Ye = e(), nn = O || !(!((A = o.observer) === null || A === void 0) && A.outputNotFormattable), rn = (De) => o.observer && !ze ? o.observer.wrap({
        key: j,
        translation: De,
        defaultValue: xe,
        params: P,
        ns: oe
      }) : De;
      me = rn(me);
      try {
        if (pe && Ye && nn)
          for (const De of o.formatters)
            me = De.format({
              translation: me,
              language: Ye,
              params: P
            });
        o.finalFormatter && pe && Ye && nn && (me = o.finalFormatter.format({
          translation: me,
          language: Ye,
          params: P
        }));
      } catch (De) {
        console.error(De);
        const Ni = _r(De) || Ot, _t = t().onFormatError, an = typeof _t;
        an === "string" ? me = _t : an === "function" ? me = _t(Ni, H) : me = Ot, me = rn(me);
      }
      return me;
    }
  });
  return U;
}
const fn = (e, t, n) => {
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
function Or(e, t, n) {
  let i = dn(), r;
  const a = Object.freeze({
    init(s) {
      i = dn(s, i);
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
      ye(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 ? i.activeNamespaces.set(u, o + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(s) {
      ye(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 && o > 1 ? i.activeNamespaces.set(u, o - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return kt([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...ye(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const l = s || a.getLanguage();
      return l ? kt([
        l,
        ...br(l, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return ye(i.initialOptions.fallbackNs);
    },
    getDefaultNs(s) {
      return s === void 0 ? i.initialOptions.defaultNs : s;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const s = Object.keys(i.initialOptions.staticData).map((l) => qe(l).language);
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
      s ? r = Object.assign(Object.assign({}, s), { apiUrl: $n(s.apiUrl) }) : r = void 0;
    }
  });
  return a;
}
function Pr(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Fn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const at = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Pr(i)), n)), n;
};
function Br({ options: e }) {
  const t = xr(u, o), n = fn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = fn(!1, () => N.isLoading(), t.onLoadingChange.emit), r = Or(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = kr(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, L, p, f, t), s = Cr(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && m(e);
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
    return [...ye(o(h)), ...u()];
  }
  function d(h) {
    return [
      ...ye(h ?? o()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(h, C, T) {
    const S = r.withDefaultNs(h), B = s.getTranslation(S, C);
    return s.changeTranslation(S, C, T), {
      revert() {
        s.changeTranslation(S, C, B);
      }
    };
  }
  function m(h) {
    r.init(h), s.addStaticData(r.getInitialOptions().staticData);
  }
  function w(h, C) {
    const T = r.getFallbackLangs(h), S = d(C), B = [];
    return T.forEach((U) => {
      S.forEach((b) => {
        s.exists({ language: U, namespace: b }, !0) || B.push({ language: U, namespace: b });
      });
    }), B;
  }
  function v(h, C) {
    const T = w(h, C);
    if (T.length)
      return Qe(N.loadRecords(T), () => {
      });
  }
  function L({ key: h, ns: C }) {
    const T = r.getFallbackLangs(), S = c(C ?? void 0);
    return s.getTranslationNs(S, T, h);
  }
  function p({ key: h, ns: C, language: T }) {
    const S = c(C ?? void 0), B = r.getFallbackLangs(T);
    return s.getTranslationFallback(S, B, h);
  }
  function E() {
    const h = Qe(g(), () => v());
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
    return Qe(C, (T) => {
      const S = T || r.getInitialOptions().defaultLanguage;
      S && r.setLanguage(S);
    });
  }
  function x() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(ln("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(ln(["defaultLanguage", "language"]));
  }
  const N = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: m,
    getTranslation: p,
    changeTranslation: f,
    getTranslationNs: L,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: w,
    async changeLanguage(h) {
      r.getPendingLanguage() === h && r.getLanguage() === h || (r.setPendingLanguage(h), r.isRunning() && await v(h), h === r.getPendingLanguage() && (r.setLanguage(h), await a.setStoredLanguage(h)));
    },
    async addActiveNs(h, C) {
      C || r.addActiveNs(h), r.isRunning() && await v(void 0, h);
    },
    loadRecords(h) {
      return s.loadRecords(h, N.isDev());
    },
    async loadRecord(h) {
      return (await N.loadRecords([h]))[0];
    },
    isLoading(h) {
      return s.isLoading(r.getLanguage(), h);
    },
    isLoaded(h) {
      const C = r.getLanguage();
      if (!C)
        return !1;
      const T = r.getFallbackLangs(C), S = d(h), B = [];
      return T.forEach((U) => {
        S.forEach((b) => {
          s.exists({ language: U, namespace: b }) || B.push({ language: U, namespace: b });
        });
      }), B.length === 0;
    },
    t: (...h) => {
      const C = at(...h), T = p(C);
      return a.formatTranslation(Object.assign(Object.assign({}, C), { translation: T }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return x(), r.isRunning() || (r.setRunning(!0), a.run(), l = E()), Promise.resolve(l);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return N;
}
function Ir(e) {
  const t = Br({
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
const Hr = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Pt(e.options, n), t;
    },
    init(n) {
      const i = Ir(Pt(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Gn = 0, Bt = 1, Rr = 2;
let Dr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === Gn ? r = "Empty parameter" : t === Bt ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function hn(e) {
  return /\s/.test(e);
}
const Oe = 0, It = 1, et = 2, wt = 3, Et = 4, $r = /* @__PURE__ */ new Set([
  et,
  It,
  Oe
]), Ht = "'", Mr = /* @__PURE__ */ new Set(["{", "}", Ht]), Ur = (e) => /[0-9a-zA-Z_]/.test(e);
function Fr(e) {
  let t = Oe, n = "", i = "", r = "";
  const a = [], s = [];
  let l = 0;
  function u(f) {
    throw new Dr(f, l, e);
  }
  const o = () => {
    a.push(n), n = "";
  }, c = () => {
    Ur(r) || u(Bt), i += r;
  }, d = () => {
    i === "" && u(Gn), s.push(i), i = "";
  };
  for (l = 0; l < e.length; l++)
    switch (r = e[l], t) {
      case Oe:
        r === Ht ? (n += r, t = It) : r === "{" ? (o(), t = wt) : (n += r, t = Oe);
        break;
      case It:
        Mr.has(r) ? (n = n.slice(0, -1) + r, t = et) : (n += r, t = Oe);
        break;
      case et:
        r === Ht ? t = Oe : (n += r, t = et);
        break;
      case wt:
        r === "}" ? (d(), t = Oe) : hn(r) ? i !== "" && (d(), t = Et) : (c(), t = wt);
        break;
      case Et:
        r == "}" ? t = Oe : hn(r) ? t = Et : u(Bt);
    }
  return $r.has(t) || u(Rr), o(), [a, s];
}
function Gr(e, t) {
  const [n, i] = Fr(e), r = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const s = t == null ? void 0 : t[i[a - 1]];
    if (s === void 0)
      throw new Error(`Missing parameter "${i[a - 1]}" in "${e}"`);
    r.push(String(s)), r.push(n[a]);
  }
  return r.join("");
}
function Vr() {
  return {
    format: ({ translation: e, params: t }) => Gr(e, t)
  };
}
const jr = () => (e, t) => (t.setFinalFormatter(Vr()), e);
var xt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, gn = {};
(function(e) {
  function t(p, E) {
    var g;
    return p instanceof Buffer ? g = p : g = Buffer.from(p.buffer, p.byteOffset, p.byteLength), g.toString(E);
  }
  var n = function(p) {
    return Buffer.from(p);
  };
  function i(p) {
    for (var E = 0, g = Math.min(256 * 256, p.length + 1), x = new Uint16Array(g), N = [], h = 0; ; ) {
      var C = E < p.length;
      if (!C || h >= g - 1) {
        var T = x.subarray(0, h), S = T;
        if (N.push(String.fromCharCode.apply(null, S)), !C)
          return N.join("");
        p = p.subarray(E), E = 0, h = 0;
      }
      var B = p[E++];
      if ((B & 128) === 0)
        x[h++] = B;
      else if ((B & 224) === 192) {
        var U = p[E++] & 63;
        x[h++] = (B & 31) << 6 | U;
      } else if ((B & 240) === 224) {
        var U = p[E++] & 63, b = p[E++] & 63;
        x[h++] = (B & 31) << 12 | U << 6 | b;
      } else if ((B & 248) === 240) {
        var U = p[E++] & 63, b = p[E++] & 63, A = p[E++] & 63, O = (B & 7) << 18 | U << 12 | b << 6 | A;
        O > 65535 && (O -= 65536, x[h++] = O >>> 10 & 1023 | 55296, O = 56320 | O & 1023), x[h++] = O;
      }
    }
  }
  function r(p) {
    for (var E = 0, g = p.length, x = 0, N = Math.max(32, g + (g >>> 1) + 7), h = new Uint8Array(N >>> 3 << 3); E < g; ) {
      var C = p.charCodeAt(E++);
      if (C >= 55296 && C <= 56319) {
        if (E < g) {
          var T = p.charCodeAt(E);
          (T & 64512) === 56320 && (++E, C = ((C & 1023) << 10) + (T & 1023) + 65536);
        }
        if (C >= 55296 && C <= 56319)
          continue;
      }
      if (x + 4 > h.length) {
        N += 8, N *= 1 + E / p.length * 2, N = N >>> 3 << 3;
        var S = new Uint8Array(N);
        S.set(h), h = S;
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
  var a = "Failed to ", s = function(p, E, g) {
    if (p)
      throw new Error("".concat(a).concat(E, ": the '").concat(g, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : r;
  function o() {
    this.encoding = "utf-8";
  }
  o.prototype.encode = function(p, E) {
    return s(E && E.stream, "encode", "stream"), u(p);
  };
  function c(p) {
    var E;
    try {
      var g = new Blob([p], { type: "text/plain;charset=UTF-8" });
      E = URL.createObjectURL(g);
      var x = new XMLHttpRequest();
      return x.open("GET", E, !1), x.send(), x.responseText;
    } finally {
      E && URL.revokeObjectURL(E);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], m = i;
  l ? m = t : d && (m = function(p) {
    try {
      return c(p);
    } catch {
      return i(p);
    }
  });
  var w = "construct 'TextDecoder'", v = "".concat(a, " ").concat(w, ": the ");
  function L(p, E) {
    s(E && E.fatal, w, "fatal"), p = p || "utf-8";
    var g;
    if (l ? g = Buffer.isEncoding(p) : g = f.indexOf(p.toLowerCase()) !== -1, !g)
      throw new RangeError("".concat(v, " encoding label provided ('").concat(p, "') is invalid."));
    this.encoding = p, this.fatal = !1, this.ignoreBOM = !1;
  }
  L.prototype.decode = function(p, E) {
    s(E && E.stream, "decode", "stream");
    var g;
    return p instanceof Uint8Array ? g = p : p.buffer instanceof ArrayBuffer ? g = new Uint8Array(p.buffer) : g = new Uint8Array(p), m(g, this.encoding);
  }, e.TextEncoder = e.TextEncoder || o, e.TextDecoder = e.TextDecoder || L;
})(typeof window < "u" ? window : xt);
const zr = /* @__PURE__ */ mr({
  __proto__: null,
  default: gn
}, [gn]);
(on = console.assert) == null || on.call(console, zr);
function qr(e, t) {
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
function Wr({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: r = 300
}) {
  let a = !1;
  const s = () => new Promise((u, o) => {
    const c = qr(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(w, r);
    function f(v) {
      clearTimeout(d), m(), u(v);
    }
    function m() {
      c.unsubscribe();
    }
    function w() {
      m(), o();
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
function Xr() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: r } = Wr({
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
const Zr = "tolgee-in-context-tools.umd.min.js", Yr = "@tolgee/in-context-tools", Kr = "InContextTools", Jr = "https://cdn.jsdelivr.net/npm";
function Qr(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (r) => n(r.error)), document.head.appendChild(i);
  });
}
let Tt = null;
function ea(e) {
  return Tt || (Tt = Qr(
    `${Jr}/@tolgee/web@${e}/dist/${Zr}`
  ).then(() => window[Yr][Kr])), Tt;
}
const Vn = "__tolgee_apiKey", jn = "__tolgee_apiUrl";
function pn() {
  const e = sessionStorage.getItem(Vn) || void 0, t = sessionStorage.getItem(jn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function ta() {
  sessionStorage.removeItem(Vn), sessionStorage.removeItem(jn);
}
function na(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let zn = () => (e) => e;
const ia = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
ia() && (zn = () => (e) => {
  const t = Xr(), n = () => ({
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
    const a = await ea(
      "prerelease"
    );
    return (s) => {
      const l = pn();
      return s.addPlugin(a({ credentials: l })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && na(() => {
      t.update(n()).catch(ta);
    });
  }), pn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const ra = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = Rn(r, ["signal"]);
  const l = new AbortController();
  return new Promise((u, o) => {
    const c = e(t, Me({ signal: l.signal }, s));
    let d = !1;
    function f(v) {
      !d && u(v), d = !0;
    }
    function m(v) {
      !d && o(v), d = !0;
    }
    function w() {
      const v = new Error(`TIMEOUT: ${t}`);
      l.abort(v), m(v);
    }
    if (a && a.addEventListener("abort", w), n !== void 0) {
      const v = setTimeout(w, n);
      c.finally(() => clearTimeout(v));
    }
    c.catch(m).then(f);
  });
};
function mn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const aa = ({ namespace: e, language: t, prefix: n }) => e ? `${mn(n)}/${e}/${t}.json` : `${mn(n)}/${t}.json`;
function sa(e) {
  return e.json();
}
const vn = {
  prefix: "/i18n",
  getPath: aa,
  getData: sa,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function oa(e) {
  const t = pr(Me(Me({}, vn), e), {
    headers: Me(Me({}, vn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: r,
    headers: a,
    timeout: s,
    fallbackOnFail: l
  } = t, u = Rn(t, [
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
        const m = await ra(d, f, s, Me({
          headers: a
        }, u));
        if (!m.ok)
          throw new Error(`${m.url} ${m.status}`);
        return await r(m);
      } catch (m) {
        if (l)
          return;
        throw m;
      }
    }
  };
}
const la = (e) => (t, n) => (n.addBackend(oa(e)), t);
function ua() {
  return Hr().use(zn());
}
const ca = () => (e) => e;
J({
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
    const t = kn("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = $(() => t.value.tolgee);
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
    Zt(() => {
      t.value.isInitialRender = !1;
    });
    const i = Y(!n.value.isLoaded());
    return Ai(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), On(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const qn = (e) => {
  const t = Dn(e), n = kn("tolgeeContext"), i = $(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = Y(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), On(() => {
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
J({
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
    const { t: e } = qn();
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
const $e = (e) => {
  const { t, isLoading: n } = qn(e);
  return { t: $(() => (...r) => {
    const a = at(...r);
    return t.value(a);
  }), isLoading: n };
}, da = {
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
        const u = at(...l);
        return n.t(Object.assign({}, u));
      } }), s = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...l) => {
        const u = at(...l);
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
}, fa = ["disabled", "aria-label"], ha = {
  key: 0,
  class: "gs-copy-button__label"
}, ga = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, pa = 2e3, ma = /* @__PURE__ */ J({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = $e(), a = Y("idle");
    let s, l = !1;
    const u = $(() => n.disabled || n.text === ""), o = $(() => !n.label), c = $(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = $(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(w) {
      a.value = w, clearTimeout(s), s = setTimeout(() => a.value = "idle", pa);
    }
    async function m() {
      var w;
      if (!u.value) {
        try {
          if (!((w = navigator.clipboard) != null && w.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (v) {
          if (l) return;
          f("failed"), i("error", v);
          return;
        }
        l || (f("copied"), i("copied"));
      }
    }
    return dt(() => {
      l = !0, clearTimeout(s);
    }), (w, v) => (y(), k("button", {
      type: "button",
      class: ie([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": o.value }
      ]),
      disabled: u.value,
      "aria-label": o.value ? F(r)("copy") : void 0,
      onClick: m
    }, [
      X(F(be), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: G(() => [
          he(V(d.value), 1)
        ]),
        _: 1
      }),
      o.value ? z("", !0) : (y(), k("span", ha, [
        (y(!0), k(ae, null, fe(c.value, (L, p) => (y(), k("span", {
          key: p,
          class: ie([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": p === a.value }
          ])
        }, V(L), 3))), 128))
      ])),
      R("span", ga, V(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, fa));
  }
}), Wn = /* @__PURE__ */ re(ma, [["__scopeId", "data-v-cca9e044"]]), va = { class: "gs-code-block__header" }, ba = {
  key: 0,
  class: "gs-code-block__title"
}, _a = { class: "gs-code-block__pre" }, ya = /* @__PURE__ */ J({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = $e();
    return (i, r) => (y(), k("div", {
      class: ie(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      R("div", va, [
        t.title ? (y(), k("span", ba, V(t.title), 1)) : z("", !0),
        X(Wn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: F(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      R("pre", _a, [
        R("code", null, V(t.code), 1)
      ])
    ], 2));
  }
}), wa = /* @__PURE__ */ re(ya, [["__scopeId", "data-v-0e5a9a88"]]), Ea = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], xa = {
  key: 0,
  class: "gs-color-picker-label"
}, Ta = /* @__PURE__ */ J({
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
    const n = e, i = t, { t: r } = $e(), a = $(() => n.placeholder ?? r.value("select_a_color")), s = $(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = $(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = $(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), o = Y(!1);
    function c() {
      n.disabled || (o.value = !0);
    }
    function d(f) {
      var m;
      i("update:modelValue", ""), (m = f.currentTarget.closest(".gs-color-picker")) == null || m.focus();
    }
    return (f, m) => (y(), ee(F(Kt), {
      modelValue: o.value,
      "onUpdate:modelValue": m[3] || (m[3] = (w) => o.value = w),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: G(({ props: w }) => [
        R("div", Ee({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, w, {
          onClick: m[1] || (m[1] = Se(() => {
          }, ["stop"])),
          onKeydown: [
            Ue(Se(c, ["prevent"]), ["enter"]),
            Ue(Se(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (y(), k("label", xa, V(e.label), 1)) : z("", !0),
          X(F(Ui), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": m[0] || (m[0] = (v) => i("update:modelValue", v))
          }, ft({
            prepend: G(() => [
              R("div", {
                style: ve({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: G(() => [
                X(F(be), {
                  "aria-label": F(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Se(d, ["stop"]),
                  onKeydown: [
                    Ue(Se(d, ["prevent", "stop"]), ["enter"]),
                    Ue(Se(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Ea)
      ]),
      default: G(() => [
        X(F(Di), null, {
          default: G(() => [
            X(F($i), { class: "pa-0" }, {
              default: G(() => [
                X(F(Mi), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": m[2] || (m[2] = (w) => i("update:modelValue", w))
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
}), Ca = /* @__PURE__ */ re(Ta, [["__scopeId", "data-v-3fb49d05"]]), Na = {
  key: 0,
  class: "gs-amount-picker__header"
}, La = {
  key: 0,
  class: "gs-amount-picker__label"
}, Aa = ["aria-label"], Sa = ["aria-pressed", "disabled", "onClick"], ka = ["aria-pressed", "aria-label", "disabled"], Oa = {
  key: 1,
  class: "gs-amount-picker__result"
}, Pa = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Ba = { class: "gs-amount-picker__field" }, Ia = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], Ha = {
  key: 0,
  class: "gs-amount-picker__unit"
}, Ra = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Da = /* @__PURE__ */ J({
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
    const n = e, i = t, { t: r } = $e(), a = (P) => n.presets.some((oe) => oe.value === P), s = Y(n.modelValue > 0 && !a(n.modelValue)), l = $(() => n.otherLabel ?? r.value("amount_picker_other")), u = $(() => n.emptyText ?? r.value("amount_picker_empty")), o = $(() => !s.value && n.modelValue > 0), c = $(() => !s.value && n.modelValue <= 0);
    function d(P) {
      return !s.value && P.value === n.modelValue;
    }
    function f(P) {
      if (n.disabled) return;
      S = !0;
      const oe = d(P);
      s.value = !1, N = !1, h = !1, p.value = !1;
      const te = oe ? 0 : P.value;
      i("update:modelValue", te), te > 0 && i("select", { source: "preset", value: te });
    }
    const m = Y(null), w = Y(n.modelValue > 0 ? String(n.modelValue) : ""), v = Y(null), L = (P) => {
      const oe = P === "" ? 0 : Number(P);
      return Number.isNaN(oe) ? 0 : oe;
    }, p = Y(!1);
    function E(P) {
      w.value = P, p.value = !1;
    }
    Te(p, (P, oe) => {
      oe && !P && Be(() => {
        var te;
        return (te = v.value) == null ? void 0 : te.validate();
      });
    });
    const g = $(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !p.value || r.value("amount_picker_unreadable"),
        (P) => P >= n.min || r.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (P) => n.max === void 0 || P <= n.max || r.value("rules.max_value", { limit: n.max })
      ]
    ), x = $(() => L(w.value));
    let N = !1, h = !1, C = !1, T = !1, S = !1;
    Te(
      () => n.modelValue,
      (P) => {
        if (s.value && document.activeElement === m.value) {
          N || (C = !0);
          return;
        }
        B(P);
      }
    );
    function B(P) {
      N = !1, h = !1, C = !1, p.value = !1, s.value = P > 0 && !a(P), L(w.value) !== P && E(P > 0 ? String(P) : "");
    }
    Te(
      () => n.presets.map((P) => P.value).join(","),
      () => {
        const P = n.modelValue;
        P <= 0 || h || (s.value = !a(P));
      }
    );
    async function U() {
      var P;
      if (!n.disabled) {
        if (S = !0, N = !1, p.value = !1, s.value) {
          h = !1, s.value = !1, E(""), i("update:modelValue", 0), await Be(), n.modelValue > 0 && !a(n.modelValue) && (s.value = !0, E(String(n.modelValue)));
          return;
        }
        h = !0, s.value = !0, await Be(), (P = m.value) == null || P.focus();
      }
    }
    function b(P) {
      if (n.disabled) return;
      const oe = P.target, te = oe.value;
      w.value = te, N = !0, h = !0, C = !1, p.value = oe.validity.badInput, i("update:modelValue", Math.max(L(te), 0));
    }
    async function A() {
      var te, pe;
      if (n.disabled || !N) return;
      N = !1;
      const P = n.modelValue;
      if (P <= 0) return void await ((te = v.value) == null ? void 0 : te.validate());
      L(w.value) !== P && (E(String(P)), await Be());
      const oe = await ((pe = v.value) == null ? void 0 : pe.validate());
      oe != null && oe.length || N || n.modelValue !== P || i("select", { source: "custom", value: P });
    }
    let O = !1;
    function H() {
      T = document.activeElement === m.value, S = !1, O = !1, T && window.addEventListener("pointerup", () => O = !0, { once: !0 });
    }
    function j() {
      if (N) return void A();
      if (C) return B(n.modelValue);
      n.modelValue > 0 && L(w.value) !== n.modelValue && E(String(n.modelValue));
    }
    function ce() {
      if (!T) return j();
      const P = () => setTimeout(() => {
        T = !1, S || j();
      });
      if (O) return void P();
      window.addEventListener("pointerup", P, { once: !0 });
    }
    function xe() {
      T = !1;
    }
    function ze(P) {
      document.activeElement === m.value && P.preventDefault();
    }
    return (P, oe) => (y(), k("div", {
      class: ie(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || P.$slots["label-aside"] ? (y(), k("div", Na, [
        e.label ? (y(), k("span", La, V(e.label), 1)) : z("", !0),
        K(P.$slots, "label-aside", {}, void 0, !0)
      ])) : z("", !0),
      R("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || F(r)("amount_picker_amount"),
        style: ve({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: H,
        onPointercancel: xe
      }, [
        (y(!0), k(ae, null, fe(e.presets, (te) => (y(), k("button", {
          key: te.value,
          type: "button",
          class: ie([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(te) }
          ]),
          "aria-pressed": d(te),
          disabled: e.disabled,
          onClick: (pe) => f(te)
        }, [
          R("span", null, V(te.label), 1),
          K(P.$slots, "option", {
            preset: te,
            selected: d(te)
          }, void 0, !0)
        ], 10, Sa))), 128)),
        R("button", {
          type: "button",
          class: ie(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: U
        }, [
          X(F(be), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          R("span", null, V(l.value), 1)
        ], 10, ka)
      ], 44, Aa),
      o.value && P.$slots.result ? (y(), k("div", Oa, [
        K(P.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (y(), k("div", Pa, [
        K(P.$slots, "empty", {}, () => [
          he(V(u.value), 1)
        ], !0)
      ])) : s.value ? (y(), ee(F(Fi), {
        key: 3,
        ref_key: "field",
        ref: v,
        class: "gs-amount-picker__validator",
        "model-value": x.value,
        rules: g.value,
        "error-messages": p.value ? F(r)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: G(({ messagesId: te, isValid: pe }) => [
          R("div", Ba, [
            R("input", {
              ref_key: "input",
              ref: m,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: w.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || F(r)("amount_picker_amount"),
              "aria-invalid": pe.value === !1 ? !0 : void 0,
              "aria-describedby": pe.value === !1 ? te.value : void 0,
              onInput: b,
              onKeydown: Ue(Se(A, ["prevent"]), ["enter"]),
              onBlur: ce,
              onWheel: ze
            }, null, 40, Ia),
            e.unitLabel ? (y(), k("span", Ha, V(e.unitLabel), 1)) : z("", !0),
            P.$slots["field-aside"] ? (y(), k("div", Ra, [
              K(P.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : z("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : z("", !0)
    ], 2));
  }
}), $a = /* @__PURE__ */ re(Da, [["__scopeId", "data-v-8d6d05ab"]]), Ma = ["src", "alt"], Ua = { class: "gs-media-card__title-row" }, Fa = {
  key: 0,
  class: "gs-media-card__title-action"
}, Ga = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Va = {
  key: 0,
  class: "gs-media-card__body"
}, ja = {
  key: 0,
  class: "gs-media-card__footer"
}, za = /* @__PURE__ */ J({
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
    return (t, n) => (y(), k("article", {
      class: ie(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      R("div", {
        class: "gs-media-card__band",
        style: ve({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (y(), k("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Ma)) : z("", !0),
        R("div", Ua, [
          (y(), ee(Xe(e.titleTag), { class: "gs-media-card__title" }, {
            default: G(() => [
              he(V(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (y(), k("div", Fa, [
            K(t.$slots, "title-action", {}, void 0, !0)
          ])) : z("", !0)
        ]),
        t.$slots["media-extra"] ? (y(), k("div", Ga, [
          K(t.$slots, "media-extra", {}, void 0, !0)
        ])) : z("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (y(), k("div", Va, [
        K(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (y(), k("div", ja, [
          K(t.$slots, "footer", {}, void 0, !0)
        ])) : z("", !0)
      ])) : z("", !0)
    ], 2));
  }
}), qa = /* @__PURE__ */ re(za, [["__scopeId", "data-v-a78d424a"]]);
function st(e) {
  return (e ?? []).some((t) => t.type === Si ? !1 : t.type === ki ? typeof t.children == "string" && t.children.trim() !== "" : t.type === ae ? st(t.children) : !0);
}
const ot = (e) => e.nodes ?? [];
ot.props = ["nodes"];
const Wa = { class: "gs-side-sheet__header" }, Xa = { class: "gs-side-sheet__heading" }, Za = ["id"], Ya = ["aria-label"], Ka = { class: "gs-side-sheet__body" }, Ja = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let Rt = null;
typeof document < "u" && document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    Rt = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null;
  },
  !0
);
const Qa = /* @__PURE__ */ J({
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
    const a = t, { t: s } = $e(), l = Oi(), u = Yt(), o = Y(null), c = () => ["gs-side-sheet", u.class, u.contentClass, u["content-class"]], d = (h) => h === "role" || h.startsWith("aria-"), f = () => Object.fromEntries(Object.entries(u).filter(([h]) => d(h))), m = () => {
      const h = ["class", "contentClass", "content-class"], C = Object.entries(u).filter(([T]) => !h.includes(T) && !d(T));
      return Ee(Object.fromEntries(C), { onKeydown: p });
    };
    let w = null;
    function v() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function L(h) {
      h || v();
    }
    function p(h) {
      h.key === "Escape" && (h.isComposing || h.keyCode === 229 || h.defaultPrevented) && h.stopPropagation();
    }
    function E() {
      const h = document.activeElement, C = !h || h === document.body ? Rt : h;
      if (Rt = null, !(C instanceof HTMLElement) || !C.isConnected) return null;
      const T = C.closest(".v-overlay"), S = T != null && T.classList.contains("v-menu") ? T.id : "";
      return (S ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (U) => U.getAttribute("aria-controls") === S
      ) : void 0) ?? C;
    }
    function g(h) {
      if (typeof h.checkVisibility == "function" && !h.checkVisibility()) return !1;
      for (let C = h; C; C = C.parentElement)
        if (getComputedStyle(C).display === "none") return !1;
      return !0;
    }
    function x() {
      var S, B;
      const h = document.activeElement, C = !!(h != null && h.closest(".v-overlay")) && !h.closest(".v-overlay--active"), T = !h || h === document.body || !!((B = (S = o.value) == null ? void 0 : S.contentEl) != null && B.contains(h)) || C;
      w != null && w.isConnected && w !== document.body && g(w) && T && w.focus(), w = null;
    }
    Te(
      () => n.modelValue,
      async (h) => {
        if (h) {
          w = E();
          return;
        }
        await Be(), x();
      },
      { immediate: !0 }
    ), dt(() => Be(x));
    const N = () => {
      r.value = n.keepContent && !n.modelValue, a("afterLeave");
    };
    return (h, C) => (y(), ee(F(Gi), Ee({
      ref_key: "dialog",
      ref: o,
      class: ["gs-side-sheet-root", { "gs-side-sheet-root--kept-closed": r.value }],
      "content-class": c(),
      "content-props": m(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      eager: e.keepContent && i.value,
      "aria-labelledby": e.title && !e.ariaLabel && !h.$slots.header ? F(l) : void 0,
      "aria-label": e.ariaLabel ?? (h.$slots.header ? e.title : void 0)
    }, f(), {
      "onUpdate:modelValue": L,
      onAfterEnter: C[0] || (C[0] = (T) => a("afterEnter")),
      onAfterLeave: N
    }), {
      default: G(() => {
        var T, S;
        return [
          R("div", Wa, [
            R("div", Xa, [
              K(h.$slots, "header", { close: v }, () => [
                e.title ? (y(), k("h2", {
                  key: 0,
                  id: F(l),
                  class: "gs-side-sheet__title"
                }, V(e.title), 9, Za)) : z("", !0)
              ])
            ]),
            R("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || F(s)("close"),
              onClick: v
            }, [
              X(F(be), { "aria-hidden": "true" }, {
                default: G(() => [...C[1] || (C[1] = [
                  he("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Ya)
          ]),
          R("div", Ka, [
            K(h.$slots, "default")
          ]),
          (y(!0), k(ae, null, fe([(S = (T = h.$slots).footer) == null ? void 0 : S.call(T)], (B, U) => (y(), k(ae, { key: U }, [
            F(st)(B) ? (y(), k("div", Ja, [
              X(F(ot), { nodes: B }, null, 8, ["nodes"])
            ])) : z("", !0)
          ], 64))), 128))
        ];
      }),
      _: 3
    }, 16, ["class", "content-class", "content-props", "model-value", "width", "eager", "aria-labelledby", "aria-label"]));
  }
}), es = { class: "gs-empty-state" }, ts = {
  key: 0,
  class: "gs-empty-state__illustration"
}, ns = {
  key: 0,
  class: "gs-empty-state__text"
}, is = {
  key: 0,
  class: "gs-empty-state__actions"
}, rs = /* @__PURE__ */ J({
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
      return y(), k("div", es, [
        (y(!0), k(ae, null, fe([(r = (i = t.$slots).illustration) == null ? void 0 : r.call(i)], (l, u) => (y(), k(ae, { key: u }, [
          F(st)(l) ? (y(), k("div", ts, [
            X(F(ot), { nodes: l }, null, 8, ["nodes"])
          ])) : z("", !0)
        ], 64))), 128)),
        (y(), ee(Xe(e.titleTag), { class: "gs-empty-state__title" }, {
          default: G(() => [
            he(V(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (y(), k("p", ns, V(e.text), 1)) : z("", !0),
        (y(!0), k(ae, null, fe([(s = (a = t.$slots).actions) == null ? void 0 : s.call(a)], (l, u) => (y(), k(ae, { key: u }, [
          F(st)(l) ? (y(), k("div", is, [
            X(F(ot), { nodes: l }, null, 8, ["nodes"])
          ])) : z("", !0)
        ], 64))), 128))
      ]);
    };
  }
}), as = /* @__PURE__ */ re(rs, [["__scopeId", "data-v-575197b5"]]), ss = { class: "gs-calendar__header" }, os = { class: "gs-calendar__body" }, ls = 10, us = 5, cs = /* @__PURE__ */ J({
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
    function r(b, A) {
      if (!b) return;
      const O = typeof b == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(b) : null, H = O ? new Date(+O[1], +O[2] - 1, +O[3]) : new Date(b);
      if (!Number.isNaN(H.getTime()))
        return A === "start" ? new Date(H.getFullYear(), H.getMonth(), H.getDate()) : new Date(H.getFullYear(), H.getMonth(), H.getDate(), 23, 59, 59, 999);
    }
    const a = $(() => r(n.min, "start")), s = $(() => r(n.max, "end")), l = $(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = $(() => {
      const [b] = l.value, A = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const O = [];
      for (const H = new Date(b); H <= A; H.setDate(H.getDate() + 1))
        O.push(new Date(H.getFullYear(), H.getMonth(), H.getDate()));
      return O;
    });
    function o() {
      const b = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && b < a.value ? a.value : s.value && b > s.value ? s.value : b;
    }
    const c = Y(o().getMonth()), d = Y(o().getFullYear()), f = Y("days"), m = $(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), w = (/* @__PURE__ */ new Date()).getFullYear(), v = $(() => a.value ?? new Date(w - ls, 0, 1)), L = $(() => s.value ?? new Date(w + us, 11, 31)), p = $(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), E = $(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function g(b, A) {
      if (!n.allowedDates) return !0;
      for (const O = new Date(b); O <= A; O.setDate(O.getDate() + 1))
        if (n.allowedDates(new Date(O))) return !0;
      return !1;
    }
    const x = (b) => g(new Date(d.value, b, 1), new Date(d.value, b + 1, 0)), N = (b) => g(new Date(b, 0, 1), new Date(b, 11, 31));
    function h(b) {
      f.value = f.value === b ? "days" : b;
    }
    function C(b) {
      const A = new Date(d.value, c.value + b, 1);
      c.value = A.getMonth(), d.value = A.getFullYear();
    }
    function T(b) {
      c.value = b, f.value = "days";
    }
    function S(b) {
      d.value = b, f.value = "days";
    }
    function B(b) {
      b.stopPropagation();
    }
    function U(b) {
      const A = [].concat(b).map((H) => new Date(H));
      if (!n.range) {
        A[0] && i("update:modelValue", A[0]);
        return;
      }
      const [O] = l.value;
      if (!A.length && l.value.length === 1 && O) {
        const H = new Date(O.getFullYear(), O.getMonth(), O.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [O, H]);
      } else i("update:modelValue", A);
    }
    return (b, A) => (y(), ee(Ki, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ue(B, ["enter"])
    }, {
      default: G(() => [
        R("div", ss, [
          X(Ke, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: A[0] || (A[0] = (O) => h("months"))
          }, {
            default: G(() => [
              he(V(m.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          X(Ke, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: A[1] || (A[1] = (O) => h("years"))
          }, {
            default: G(() => [
              he(V(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          X(Yi),
          R("div", {
            class: ie(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            X(Ke, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !p.value,
              onClick: A[2] || (A[2] = (O) => C(-1))
            }, null, 8, ["disabled"]),
            X(Ke, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !E.value,
              onClick: A[3] || (A[3] = (O) => C(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        R("div", os, [
          f.value === "months" ? (y(), ee(Wi, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": x,
            color: "green",
            "onUpdate:modelValue": T
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (y(), ee(Xi, {
            key: 1,
            "model-value": d.value,
            min: v.value,
            max: L.value,
            "allowed-years": N,
            color: "green",
            "onUpdate:modelValue": S
          }, null, 8, ["model-value", "min", "max"])) : (y(), ee(Zi, {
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
            "onUpdate:modelValue": U,
            "onUpdate:month": A[4] || (A[4] = (O) => c.value = O),
            "onUpdate:year": A[5] || (A[5] = (O) => d.value = O)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Xn = /* @__PURE__ */ re(cs, [["__scopeId", "data-v-8259688d"]]), ds = ["aria-busy"], fs = { class: "gs-filter__title" }, hs = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], gs = { class: "gs-filter__title" }, bn = 48, ps = /* @__PURE__ */ J({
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
    const a = Y(null), s = Y(), l = Y(null), u = $(() => n.categories.some((g) => g.date)), o = $({
      get: () => !!a.value,
      set: (g) => {
        g || (a.value = null);
      }
    });
    function c(g, x) {
      s.value = x, l.value = g.value === n.modelValue ? n.date : null, a.value = g;
    }
    Te(a, (g, x) => {
      var N, h;
      g || !x || (N = document.activeElement) != null && N.closest(".gs-filter__calendar") && ((h = s.value) == null || h.focus({ preventScroll: !0 }));
    });
    function d(g) {
      const x = a.value;
      !x || !g || (l.value = g, !(x.date === "range" && (!Array.isArray(g) || g.length < 2)) && (i("update:date", g), x.value !== n.modelValue && i("update:modelValue", x.value), a.value = null));
    }
    const f = $(
      () => n.categories.length ? n.categories : [1, 2, 3].map((g) => ({ title: "", value: `placeholder-${g}` }))
    ), m = Y(null), w = Y(!1), v = Y(!1);
    function L() {
      const g = m.value;
      g && (w.value = g.scrollLeft > 1, v.value = g.scrollLeft + g.clientWidth < g.scrollWidth - 1);
    }
    function p(g) {
      var T, S;
      const x = m.value, N = x == null ? void 0 : x.querySelector(".gs-filter__option--active");
      if (!x || !N) return;
      const h = N.offsetLeft, C = h + N.offsetWidth;
      h < x.scrollLeft ? (T = x.scrollTo) == null || T.call(x, { left: h - bn, behavior: g }) : C > x.scrollLeft + x.clientWidth && ((S = x.scrollTo) == null || S.call(x, { left: C + bn - x.clientWidth, behavior: g }));
    }
    let E;
    return Zt(() => {
      p("auto"), L(), typeof ResizeObserver < "u" && m.value && (E = new ResizeObserver(L), E.observe(m.value));
    }), dt(() => E == null ? void 0 : E.disconnect()), Te(
      () => n.modelValue,
      () => p("smooth"),
      { flush: "post" }
    ), Te(() => n.categories, L, { flush: "post" }), Te(
      () => n.loading,
      () => {
        p("auto"), L();
      },
      { flush: "post" }
    ), (g, x) => (y(), k("div", {
      ref_key: "root",
      ref: m,
      class: ie([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": w.value,
          "gs-filter--fade-end": v.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: L
    }, [
      e.loading ? (y(!0), k(ae, { key: 0 }, fe(f.value, (N) => (y(), k("span", {
        key: N.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        K(g.$slots, "icon", {
          category: N,
          active: !1
        }, void 0, !0),
        R("span", fs, V(N.title), 1)
      ]))), 128)) : (y(!0), k(ae, { key: 1 }, fe(e.categories, (N) => {
        var h;
        return y(), k("button", {
          key: N.value,
          type: "button",
          class: ie([
            "gs-filter__option",
            { "gs-filter__option--active": N.value === e.modelValue }
          ]),
          style: ve(
            N.activeColor ? { "--gs-filter-active-bg": N.activeColor } : void 0
          ),
          disabled: N.disabled,
          "aria-pressed": N.value === e.modelValue,
          "aria-haspopup": N.date ? "dialog" : void 0,
          "aria-expanded": N.date ? ((h = a.value) == null ? void 0 : h.value) === N.value : void 0,
          onClick: (C) => r(N, C)
        }, [
          K(g.$slots, "icon", {
            category: N,
            active: N.value === e.modelValue
          }, () => [
            N.date ? (y(), ee(Jt, {
              key: 0,
              icon: N.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : z("", !0)
          ], !0),
          R("span", gs, V(N.title), 1)
        ], 14, hs);
      }), 128)),
      u.value ? (y(), ee(Pn, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": x[0] || (x[0] = (N) => o.value = N),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: G(() => {
          var N;
          return [
            X(Xn, {
              "model-value": l.value,
              range: ((N = a.value) == null ? void 0 : N.date) === "range",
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
    ], 42, ds));
  }
}), ms = /* @__PURE__ */ re(ps, [["__scopeId", "data-v-44304118"]]), vs = J({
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
}), bs = { class: "gs-tabs" }, _s = ["disabled", "onClick"];
function ys(e, t, n, i, r, a) {
  return y(), k("div", bs, [
    (y(!0), k(ae, null, fe(e.tabs, (s, l) => (y(), k("button", {
      key: l,
      class: ie(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, V(s.label), 11, _s))), 128))
  ]);
}
const ws = /* @__PURE__ */ re(vs, [["render", ys], ["__scopeId", "data-v-b020e60d"]]), Es = ["src"], xs = /* @__PURE__ */ J({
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
    const t = e, n = $(() => {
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
    }), i = $(() => {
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
    }), r = $(() => {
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
    return (a, s) => (y(), k("div", {
      style: ve({
        backgroundColor: `${r.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: ie(["gs-tag", { "gs-tag--pill": e.pill, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (y(), ee(Jt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: ve({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (y(), k("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Es)) : z("", !0),
      R("span", {
        style: ve({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, V(e.label), 5)
    ], 6));
  }
}), Ts = /* @__PURE__ */ re(xs, [["__scopeId", "data-v-93a54009"]]), Cs = /* @__PURE__ */ J({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (y(), ee(Ji, Ee({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ft({ _: 2 }, [
      fe(t.$slots, (i, r) => ({
        name: r,
        fn: G((a) => [
          K(t.$slots, r, Pi(Bi(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ns = /* @__PURE__ */ re(Cs, [["__scopeId", "data-v-8b972813"]]), Ls = /* @__PURE__ */ J({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = $(() => {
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
    return (i, r) => (y(), k("hr", {
      style: ve({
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
}), As = /* @__PURE__ */ re(Ls, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Fe = 9e15, Re = 1e9, Dt = "0123456789abcdef", lt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ut = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", $t = {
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
  minE: -Fe,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Fe,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Zn, ke, M = !0, gt = "[DecimalError] ", He = gt + "Invalid argument: ", Yn = gt + "Precision limit exceeded", Kn = gt + "crypto unavailable", Jn = "[object Decimal]", ue = Math.floor, se = Math.pow, Ss = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ks = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Os = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Qn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, we = 1e7, D = 7, Ps = 9007199254740991, Bs = lt.length - 1, Mt = ut.length - 1, _ = { toStringTag: Jn };
_.absoluteValue = _.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), I(e);
};
_.ceil = function() {
  return I(new this.constructor(this), this.e + 1, 2);
};
_.clampedTo = _.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(He + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
_.comparedTo = _.cmp = function(e) {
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
_.cosine = _.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + D, i.rounding = 1, n = Is(i, ri(i, n)), i.precision = e, i.rounding = t, I(ke == 2 || ke == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
_.cubeRoot = _.cbrt = function() {
  var e, t, n, i, r, a, s, l, u, o, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (M = !1, a = c.s * se(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = le(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = se(n, 1 / 3), e = ue((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (l = i, u = l.times(l).times(l), o = u.plus(c), i = Q(o.plus(c).times(l), o.plus(u), s + 2, 1), le(l.d).slice(0, s) === (n = le(i.d)).slice(0, s))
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
  return M = !0, I(i, e, d.rounding, t);
};
_.decimalPlaces = _.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ue(this.e / D)) * D, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
_.dividedBy = _.div = function(e) {
  return Q(this, new this.constructor(e));
};
_.dividedToIntegerBy = _.divToInt = function(e) {
  var t = this, n = t.constructor;
  return I(Q(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
_.equals = _.eq = function(e) {
  return this.cmp(e) === 0;
};
_.floor = function() {
  return I(new this.constructor(this), this.e + 1, 3);
};
_.greaterThan = _.gt = function(e) {
  return this.cmp(e) > 0;
};
_.greaterThanOrEqualTo = _.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
_.hyperbolicCosine = _.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, l = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / mt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = Ge(s, 1, a.times(t), new s(1), !0);
  for (var u, o = e, c = new s(8); o--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return I(a, s.precision = n, s.rounding = i, !0);
};
_.hyperbolicSine = _.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = Ge(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / mt(5, e)), r = Ge(a, 2, r, r, !0);
    for (var s, l = new a(5), u = new a(16), o = new a(20); e--; )
      s = r.times(r), r = r.times(l.plus(s.times(u.times(s).plus(o))));
  }
  return a.precision = t, a.rounding = n, I(r, t, n, !0);
};
_.hyperbolicTangent = _.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, Q(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
_.inverseCosine = _.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? Ce(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? Ce(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
_.inverseHyperbolicCosine = _.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, M = !1, n = n.times(n).minus(1).sqrt().plus(n), M = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
_.inverseHyperbolicSine = _.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, M = !1, n = n.times(n).plus(1).sqrt().plus(n), M = !0, i.precision = e, i.rounding = t, n.ln());
};
_.inverseHyperbolicTangent = _.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? I(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = Q(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
_.inverseSine = _.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = Ce(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
_.inverseTangent = _.atan = function() {
  var e, t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding;
  if (o.isFinite()) {
    if (o.isZero())
      return new c(o);
    if (o.abs().eq(1) && d + 4 <= Mt)
      return s = Ce(c, d + 4, f).times(0.25), s.s = o.s, s;
  } else {
    if (!o.s) return new c(NaN);
    if (d + 4 <= Mt)
      return s = Ce(c, d + 4, f).times(0.5), s.s = o.s, s;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / D + 2 | 0), e = n; e; --e) o = o.div(o.times(o).plus(1).sqrt().plus(1));
  for (M = !1, t = Math.ceil(l / D), i = 1, u = o.times(o), s = new c(o), r = o; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), M = !0, I(s, c.precision = d, c.rounding = f, !0);
};
_.isFinite = function() {
  return !!this.d;
};
_.isInteger = _.isInt = function() {
  return !!this.d && ue(this.e / D) > this.d.length - 2;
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
  var t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding, m = 5;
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
  if (M = !1, l = d + m, s = Ie(o, l), i = t ? ct(c, l + 10) : Ie(e, l), u = Q(s, i, l, 1), We(u.d, r = d, f))
    do
      if (l += 10, s = Ie(o, l), i = t ? ct(c, l + 10) : Ie(e, l), u = Q(s, i, l, 1), !a) {
        +le(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = I(u, d + 1, 0));
        break;
      }
    while (We(u.d, r += 10, f));
  return M = !0, I(u, d, f);
};
_.minus = _.sub = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, m = this, w = m.constructor;
  if (e = new w(e), !m.d || !e.d)
    return !m.s || !e.s ? e = new w(NaN) : m.d ? e.s = -e.s : e = new w(e.d || m.s !== e.s ? m : NaN), e;
  if (m.s != e.s)
    return e.s = -e.s, m.plus(e);
  if (o = m.d, f = e.d, l = w.precision, u = w.rounding, !o[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (o[0]) e = new w(m);
    else return new w(u === 3 ? -0 : 0);
    return M ? I(e, l, u) : e;
  }
  if (n = ue(e.e / D), c = ue(m.e / D), o = o.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = o, a = -a, s = f.length) : (t = f, n = c, s = o.length), i = Math.max(Math.ceil(l / D), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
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
      for (r = i; r && o[--r] === 0; ) o[r] = we - 1;
      --o[r], o[i] += we;
    }
    o[i] -= f[i];
  }
  for (; o[--s] === 0; ) o.pop();
  for (; o[0] === 0; o.shift()) --n;
  return o[0] ? (e.d = o, e.e = pt(o, n), M ? I(e, l, u) : e) : new w(u === 3 ? -0 : 0);
};
_.modulo = _.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? I(new i(n), i.precision, i.rounding) : (M = !1, i.modulo == 9 ? (t = Q(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Q(n, e, 0, i.modulo, 1), t = t.times(e), M = !0, n.minus(t));
};
_.naturalExponential = _.exp = function() {
  return Ut(this);
};
_.naturalLogarithm = _.ln = function() {
  return Ie(this);
};
_.negated = _.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, I(e);
};
_.plus = _.add = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (o = d.d, c = e.d, l = f.precision, u = f.rounding, !o[0] || !c[0])
    return c[0] || (e = new f(d)), M ? I(e, l, u) : e;
  if (a = ue(d.e / D), i = ue(e.e / D), o = o.slice(), r = a - i, r) {
    for (r < 0 ? (n = o, r = -r, s = c.length) : (n = c, i = a, s = o.length), a = Math.ceil(l / D), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = o.length, r = c.length, s - r < 0 && (r = s, n = c, c = o, o = n), t = 0; r; )
    t = (o[--r] = o[r] + c[r] + t) / we | 0, o[r] %= we;
  for (t && (o.unshift(t), ++i), s = o.length; o[--s] == 0; ) o.pop();
  return e.d = o, e.e = pt(o, i), M ? I(e, l, u) : e;
};
_.precision = _.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(He + e);
  return n.d ? (t = ei(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
_.round = function() {
  var e = this, t = e.constructor;
  return I(new t(e), e.e + 1, t.rounding);
};
_.sine = _.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + D, i.rounding = 1, n = Rs(i, ri(i, n)), i.precision = e, i.rounding = t, I(ke > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
_.squareRoot = _.sqrt = function() {
  var e, t, n, i, r, a, s = this, l = s.d, u = s.e, o = s.s, c = s.constructor;
  if (o !== 1 || !l || !l[0])
    return new c(!o || o < 0 && (!l || l[0]) ? NaN : l ? s : 1 / 0);
  for (M = !1, o = Math.sqrt(+s), o == 0 || o == 1 / 0 ? (t = le(l), (t.length + u) % 2 == 0 && (t += "0"), o = Math.sqrt(t), u = ue((u + 1) / 2) - (u < 0 || u % 2), o == 1 / 0 ? t = "5e" + u : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(o.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(Q(s, a, n + 2, 1)).times(0.5), le(a.d).slice(0, n) === (t = le(i.d)).slice(0, n))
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
  return M = !0, I(i, u, c.rounding, e);
};
_.tangent = _.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = Q(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, I(ke == 2 || ke == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
_.times = _.mul = function(e) {
  var t, n, i, r, a, s, l, u, o, c = this, d = c.constructor, f = c.d, m = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !m || !m[0])
    return new d(!e.s || f && !f[0] && !m || m && !m[0] && !f ? NaN : !f || !m ? e.s / 0 : e.s * 0);
  for (n = ue(c.e / D) + ue(e.e / D), u = f.length, o = m.length, u < o && (a = f, f = m, m = a, s = u, u = o, o = s), a = [], s = u + o, i = s; i--; ) a.push(0);
  for (i = o; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      l = a[r] + m[i] * f[r - i - 1] + t, a[r--] = l % we | 0, t = l / we | 0;
    a[r] = (a[r] + t) % we | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = pt(a, n), M ? I(e, d.precision, d.rounding) : e;
};
_.toBinary = function(e, t) {
  return Qt(this, 2, e, t);
};
_.toDecimalPlaces = _.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (ge(e, 0, Re), t === void 0 ? t = i.rounding : ge(t, 0, 8), I(n, e + n.e + 1, t));
};
_.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, !0) : (ge(e, 0, Re), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = I(new r(i), e + 1, t), n = Ne(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
_.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = Ne(r) : (ge(e, 0, Re), t === void 0 ? t = a.rounding : ge(t, 0, 8), i = I(new a(r), e + r.e + 1, t), n = Ne(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
_.toFraction = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, m = this, w = m.d, v = m.constructor;
  if (!w) return new v(m);
  if (o = n = new v(1), i = u = new v(0), t = new v(i), a = t.e = ei(w) - m.e - 1, s = a % D, t.d[0] = se(10, s < 0 ? D + s : s), e == null)
    e = a > 0 ? t : o;
  else {
    if (l = new v(e), !l.isInt() || l.lt(o)) throw Error(He + l);
    e = l.gt(t) ? a > 0 ? t : o : l;
  }
  for (M = !1, l = new v(le(w)), c = v.precision, v.precision = a = w.length * D * 2; d = Q(l, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = o, o = u.plus(d.times(r)), u = r, r = t, t = l.minus(d.times(r)), l = r;
  return r = Q(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(o)), n = n.plus(r.times(i)), u.s = o.s = m.s, f = Q(o, i, a, 1).minus(m).abs().cmp(Q(u, n, a, 1).minus(m).abs()) < 1 ? [o, i] : [u, n], v.precision = c, M = !0, f;
};
_.toHexadecimal = _.toHex = function(e, t) {
  return Qt(this, 16, e, t);
};
_.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : ge(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (M = !1, n = Q(n, e, 0, t, 1).times(e), M = !0, I(n)) : (e.s = n.s, n = e), n;
};
_.toNumber = function() {
  return +this;
};
_.toOctal = function(e, t) {
  return Qt(this, 8, e, t);
};
_.toPower = _.pow = function(e) {
  var t, n, i, r, a, s, l = this, u = l.constructor, o = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(se(+l, o));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, a = u.rounding, e.eq(1)) return I(l, i, a);
  if (t = ue(e.e / D), t >= e.d.length - 1 && (n = o < 0 ? -o : o) <= Ps)
    return r = ti(u, l, n, i), e.s < 0 ? new u(1).div(r) : I(r, i, a);
  if (s = l.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = s, l;
  }
  return n = se(+l, o), t = n == 0 || !isFinite(n) ? ue(o * (Math.log("0." + le(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (M = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), r = Ut(e.times(Ie(l, i + n)), i), r.d && (r = I(r, i + 5, 1), We(r.d, i, a) && (t = i + 10, r = I(Ut(e.times(Ie(l, t + n)), t), t + 5, 1), +le(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = I(r, i + 1, 0)))), r.s = s, M = !0, u.rounding = a, I(r, i, a));
};
_.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (ge(e, 1, Re), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = I(new r(i), e, t), n = Ne(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
_.toSignificantDigits = _.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (ge(e, 1, Re), t === void 0 ? t = i.rounding : ge(t, 0, 8)), I(new i(n), e, t);
};
_.toString = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
_.truncated = _.trunc = function() {
  return I(new this.constructor(this), this.e + 1, 1);
};
_.valueOf = _.toJSON = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function le(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = D - i.length, n && (a += Pe(n)), a += i;
    s = e[t], i = s + "", n = D - i.length, n && (a += Pe(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function ge(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(He + e);
}
function We(e, t, n, i) {
  var r, a, s, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += D, r = 0) : (r = Math.ceil((t + 1) / D), t %= D), a = se(10, D - t), l = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), s = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : s = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == se(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), s = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : s = ((i || n < 4) && l + 1 == a || !i && n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == se(10, t - 3) - 1, s;
}
function tt(e, t, n) {
  for (var i, r = [0], a, s = 0, l = e.length; s < l; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += Dt.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function Is(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / mt(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = Ge(e, 1, t.times(r), new e(1));
  for (var a = n; a--; ) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var Q = /* @__PURE__ */ function() {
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
    var o, c, d, f, m, w, v, L, p, E, g, x, N, h, C, T, S, B, U, b, A = i.constructor, O = i.s == r.s ? 1 : -1, H = i.d, j = r.d;
    if (!H || !H[0] || !j || !j[0])
      return new A(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (H ? j && H[0] == j[0] : !j) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          H && H[0] == 0 || !j ? O * 0 : O / 0
        )
      );
    for (u ? (m = 1, c = i.e - r.e) : (u = we, m = D, c = ue(i.e / m) - ue(r.e / m)), U = j.length, S = H.length, p = new A(O), E = p.d = [], d = 0; j[d] == (H[d] || 0); d++) ;
    if (j[d] > (H[d] || 0) && c--, a == null ? (h = a = A.precision, s = A.rounding) : l ? h = a + (i.e - r.e) + 1 : h = a, h < 0)
      E.push(1), w = !0;
    else {
      if (h = h / m + 2 | 0, d = 0, U == 1) {
        for (f = 0, j = j[0], h++; (d < S || f) && h--; d++)
          C = f * u + (H[d] || 0), E[d] = C / j | 0, f = C % j | 0;
        w = f || d < S;
      } else {
        for (f = u / (j[0] + 1) | 0, f > 1 && (j = e(j, f, u), H = e(H, f, u), U = j.length, S = H.length), T = U, g = H.slice(0, U), x = g.length; x < U; ) g[x++] = 0;
        b = j.slice(), b.unshift(0), B = j[0], j[1] >= u / 2 && ++B;
        do
          f = 0, o = t(j, g, U, x), o < 0 ? (N = g[0], U != x && (N = N * u + (g[1] || 0)), f = N / B | 0, f > 1 ? (f >= u && (f = u - 1), v = e(j, f, u), L = v.length, x = g.length, o = t(v, g, L, x), o == 1 && (f--, n(v, U < L ? b : j, L, u))) : (f == 0 && (o = f = 1), v = j.slice()), L = v.length, L < x && v.unshift(0), n(g, v, x, u), o == -1 && (x = g.length, o = t(j, g, U, x), o < 1 && (f++, n(g, U < x ? b : j, x, u))), x = g.length) : o === 0 && (f++, g = [0]), E[d++] = f, o && g[0] ? g[x++] = H[T] || 0 : (g = [H[T]], x = 1);
        while ((T++ < S || g[0] !== void 0) && h--);
        w = g[0] !== void 0;
      }
      E[0] || E.shift();
    }
    if (m == 1)
      p.e = c, Zn = w;
    else {
      for (d = 1, f = E[0]; f >= 10; f /= 10) d++;
      p.e = d + c * m - 1, I(p, l ? a + p.e + 1 : a, s, w);
    }
    return p;
  };
}();
function I(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, m = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
    if (a = t - r, a < 0)
      a += D, s = t, c = d[f = 0], u = c / se(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / D), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= D, s = a - D + 1;
      } else
        break e;
    else {
      for (c = l = d[f], r = 1; l >= 10; l /= 10) r++;
      a %= D, s = a - D + r, u = s < 0 ? 0 : c / se(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % se(10, r - s - 1)), o = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / se(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, o ? (t -= e.e + 1, d[0] = se(10, (D - t % D) % D), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = se(10, D - a), d[f] = s > 0 ? (c / se(10, r - s) % se(10, s) | 0) * l : 0), o)
      for (; ; )
        if (f == 0) {
          for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
          for (s = d[0] += l, l = 1; s >= 10; s /= 10) l++;
          a != l && (e.e++, d[0] == we && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != we) break;
          d[f--] = 0, l = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return M && (e.e > m.maxE ? (e.d = null, e.e = NaN) : e.e < m.minE && (e.e = 0, e.d = [0])), e;
}
function Ne(e, t, n) {
  if (!e.isFinite()) return ii(e);
  var i, r = e.e, a = le(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Pe(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Pe(-r - 1) + a, n && (i = n - s) > 0 && (a += Pe(i))) : r >= s ? (a += Pe(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Pe(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Pe(i))), a;
}
function pt(e, t) {
  var n = e[0];
  for (t *= D; n >= 10; n /= 10) t++;
  return t;
}
function ct(e, t, n) {
  if (t > Bs)
    throw M = !0, n && (e.precision = n), Error(Yn);
  return I(new e(lt), t, 1, !0);
}
function Ce(e, t, n) {
  if (t > Mt) throw Error(Yn);
  return I(new e(ut), t, n, !0);
}
function ei(e) {
  var t = e.length - 1, n = t * D + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Pe(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ti(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / D + 4);
  for (M = !1; ; ) {
    if (n % 2 && (a = a.times(t), yn(a.d, s) && (r = !0)), n = ue(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), yn(t.d, s);
  }
  return M = !0, a;
}
function _n(e) {
  return e.d[e.d.length - 1] & 1;
}
function ni(e, t, n) {
  for (var i, r, a = new e(t[0]), s = 0; ++s < t.length; ) {
    if (r = new e(t[s]), !r.s) {
      a = r;
      break;
    }
    i = a.cmp(r), (i === n || i === 0 && a.s === n) && (a = r);
  }
  return a;
}
function Ut(e, t) {
  var n, i, r, a, s, l, u, o = 0, c = 0, d = 0, f = e.constructor, m = f.rounding, w = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (M = !1, u = w) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(se(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = I(a.times(e), u, 1), n = n.times(++c), l = s.plus(Q(a, n, u, 1)), le(l.d).slice(0, u) === le(s.d).slice(0, u)) {
      for (r = d; r--; ) s = I(s.times(s), u, 1);
      if (t == null)
        if (o < 3 && We(s.d, u - i, m, o))
          f.precision = u += 10, n = a = l = new f(1), c = 0, o++;
        else
          return I(s, f.precision = w, m, M = !0);
      else
        return f.precision = w, s;
    }
    s = l;
  }
}
function Ie(e, t) {
  var n, i, r, a, s, l, u, o, c, d, f, m = 1, w = 10, v = e, L = v.d, p = v.constructor, E = p.rounding, g = p.precision;
  if (v.s < 0 || !L || !L[0] || !v.e && L[0] == 1 && L.length == 1)
    return new p(L && !L[0] ? -1 / 0 : v.s != 1 ? NaN : L ? 0 : v);
  if (t == null ? (M = !1, c = g) : c = t, p.precision = c += w, n = le(L), i = n.charAt(0), Math.abs(a = v.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      v = v.times(e), n = le(v.d), i = n.charAt(0), m++;
    a = v.e, i > 1 ? (v = new p("0." + n), a++) : v = new p(i + "." + n.slice(1));
  } else
    return o = ct(p, c + 2, g).times(a + ""), v = Ie(new p(i + "." + n.slice(1)), c - w).plus(o), p.precision = g, t == null ? I(v, g, E, M = !0) : v;
  for (d = v, u = s = v = Q(v.minus(1), v.plus(1), c, 1), f = I(v.times(v), c, 1), r = 3; ; ) {
    if (s = I(s.times(f), c, 1), o = u.plus(Q(s, new p(r), c, 1)), le(o.d).slice(0, c) === le(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(ct(p, c + 2, g).times(a + ""))), u = Q(u, new p(m), c, 1), t == null)
        if (We(u.d, c - w, E, l))
          p.precision = c += w, o = s = v = Q(d.minus(1), d.plus(1), c, 1), f = I(v.times(v), c, 1), r = l = 1;
        else
          return I(u, p.precision = g, E, M = !0);
      else
        return p.precision = g, u;
    u = o, r += 2;
  }
}
function ii(e) {
  return String(e.s * e.s / 0);
}
function nt(e, t) {
  var n, i, r;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (r = t.length; t.charCodeAt(r - 1) === 48; --r) ;
  if (t = t.slice(i, r), t) {
    if (r -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % D, n < 0 && (i += D), i < r) {
      for (i && e.d.push(+t.slice(0, i)), r -= D; i < r; ) e.d.push(+t.slice(i, i += D));
      t = t.slice(i), i = D - t.length;
    } else
      i -= r;
    for (; i--; ) t += "0";
    e.d.push(+t), M && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Hs(e, t) {
  var n, i, r, a, s, l, u, o, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Qn.test(t)) return nt(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (ks.test(t))
    n = 16, t = t.toLowerCase();
  else if (Ss.test(t))
    n = 2;
  else if (Os.test(t))
    n = 8;
  else
    throw Error(He + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), l = t.length, a = l - a, r = ti(i, new i(n), a, a * 2)), o = tt(t, n, we), c = o.length - 1, a = c; o[a] === 0; --a) o.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = pt(o, c), e.d = o, M = !1, s && (e = Q(e, r, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? se(2, u) : Ze.pow(2, u))), M = !0, e);
}
function Rs(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : Ge(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / mt(5, n)), t = Ge(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), l = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(l))));
  return t;
}
function Ge(e, t, n, i, r) {
  var a, s, l, u, o = e.precision, c = Math.ceil(o / D);
  for (M = !1, u = n.times(n), l = new e(i); ; ) {
    if (s = Q(l.times(u), new e(t++ * t++), o, 1), l = r ? i.plus(s) : i.minus(s), i = Q(s.times(u), new e(t++ * t++), o, 1), s = l.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = i, i = s, s = a;
  }
  return M = !0, s.d.length = c + 1, s;
}
function mt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function ri(e, t) {
  var n, i = t.s < 0, r = Ce(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return ke = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    ke = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return ke = _n(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    ke = _n(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function Qt(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, m = e.constructor, w = n !== void 0;
  if (w ? (ge(n, 1, Re), i === void 0 ? i = m.rounding : ge(i, 0, 8)) : (n = m.precision, i = m.rounding), !e.isFinite())
    c = ii(e);
  else {
    for (c = Ne(e), s = c.indexOf("."), w ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new m(1), f.e = c.length - s, f.d = tt(Ne(f), 10, r), f.e = f.d.length), d = tt(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = w ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new m(e), e.d = d, e.e = a, e = Q(e, f, n, i, 0, r), d = e.d, a = e.e, o = Zn), s = d[n], l = r / 2, o = o || d[n + 1] !== void 0, o = i < 4 ? (s !== void 0 || o) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > l || s === l && (i === 4 || o || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, o)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += Dt.charAt(d[s]);
      if (w) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = tt(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += Dt.charAt(d[s]);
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
function yn(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Ds(e) {
  return new this(e).abs();
}
function $s(e) {
  return new this(e).acos();
}
function Ms(e) {
  return new this(e).acosh();
}
function Us(e, t) {
  return new this(e).plus(t);
}
function Fs(e) {
  return new this(e).asin();
}
function Gs(e) {
  return new this(e).asinh();
}
function Vs(e) {
  return new this(e).atan();
}
function js(e) {
  return new this(e).atanh();
}
function zs(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, r = this.rounding, a = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = Ce(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? Ce(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = Ce(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(Q(e, t, a, 1)), t = Ce(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Q(e, t, a, 1)), n;
}
function qs(e) {
  return new this(e).cbrt();
}
function Ws(e) {
  return I(e = new this(e), e.e + 1, 2);
}
function Xs(e, t, n) {
  return new this(e).clamp(t, n);
}
function Zs(e) {
  if (!e || typeof e != "object") throw Error(gt + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    Re,
    "rounding",
    0,
    8,
    "toExpNeg",
    -Fe,
    0,
    "toExpPos",
    0,
    Fe,
    "maxE",
    0,
    Fe,
    "minE",
    -Fe,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], r && (this[n] = $t[n]), (i = e[n]) !== void 0)
      if (ue(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(He + n + ": " + i);
  if (n = "crypto", r && (this[n] = $t[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Kn);
      else
        this[n] = !1;
    else
      throw Error(He + n + ": " + i);
  return this;
}
function Ys(e) {
  return new this(e).cos();
}
function Ks(e) {
  return new this(e).cosh();
}
function ai(e) {
  var t, n, i;
  function r(a) {
    var s, l, u, o = this;
    if (!(o instanceof r)) return new r(a);
    if (o.constructor = r, wn(a)) {
      o.s = a.s, M ? !a.d || a.e > r.maxE ? (o.e = NaN, o.d = null) : a.e < r.minE ? (o.e = 0, o.d = [0]) : (o.e = a.e, o.d = a.d.slice()) : (o.e = a.e, o.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        o.s = 1 / a < 0 ? -1 : 1, o.e = 0, o.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, o.s = -1) : o.s = 1, a === ~~a && a < 1e7) {
        for (s = 0, l = a; l >= 10; l /= 10) s++;
        M ? s > r.maxE ? (o.e = NaN, o.d = null) : s < r.minE ? (o.e = 0, o.d = [0]) : (o.e = s, o.d = [a]) : (o.e = s, o.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (o.s = NaN), o.e = NaN, o.d = null;
        return;
      }
      return nt(o, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), o.s = -1) : (l === 43 && (a = a.slice(1)), o.s = 1), Qn.test(a) ? nt(o, a) : Hs(o, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, o.s = -1) : o.s = 1, nt(o, a.toString());
    throw Error(He + a);
  }
  if (r.prototype = _, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Zs, r.clone = ai, r.isDecimal = wn, r.abs = Ds, r.acos = $s, r.acosh = Ms, r.add = Us, r.asin = Fs, r.asinh = Gs, r.atan = Vs, r.atanh = js, r.atan2 = zs, r.cbrt = qs, r.ceil = Ws, r.clamp = Xs, r.cos = Ys, r.cosh = Ks, r.div = Js, r.exp = Qs, r.floor = eo, r.hypot = to, r.ln = no, r.log = io, r.log10 = ao, r.log2 = ro, r.max = so, r.min = oo, r.mod = lo, r.mul = uo, r.pow = co, r.random = fo, r.round = ho, r.sign = go, r.sin = po, r.sinh = mo, r.sqrt = vo, r.sub = bo, r.sum = _o, r.tan = yo, r.tanh = wo, r.trunc = Eo, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return r.config(e), r;
}
function Js(e, t) {
  return new this(e).div(t);
}
function Qs(e) {
  return new this(e).exp();
}
function eo(e) {
  return I(e = new this(e), e.e + 1, 3);
}
function to() {
  var e, t, n = new this(0);
  for (M = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return M = !0, new this(1 / 0);
      n = t;
    }
  return M = !0, n.sqrt();
}
function wn(e) {
  return e instanceof Ze || e && e.toStringTag === Jn || !1;
}
function no(e) {
  return new this(e).ln();
}
function io(e, t) {
  return new this(e).log(t);
}
function ro(e) {
  return new this(e).log(2);
}
function ao(e) {
  return new this(e).log(10);
}
function so() {
  return ni(this, arguments, -1);
}
function oo() {
  return ni(this, arguments, 1);
}
function lo(e, t) {
  return new this(e).mod(t);
}
function uo(e, t) {
  return new this(e).mul(t);
}
function co(e, t) {
  return new this(e).pow(t);
}
function fo(e) {
  var t, n, i, r, a = 0, s = new this(1), l = [];
  if (e === void 0 ? e = this.precision : ge(e, 1, Re), i = Math.ceil(e / D), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); a < i; )
        r = t[a], r >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); a < i; )
        r = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(r % 1e7), a += 4);
      a = i / 4;
    } else
      throw Error(Kn);
  else for (; a < i; ) l[a++] = Math.random() * 1e7 | 0;
  for (i = l[--a], e %= D, i && e && (r = se(10, D - e), l[a] = (i / r | 0) * r); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= D) l.shift();
    for (i = 1, r = l[0]; r >= 10; r /= 10) i++;
    i < D && (n -= D - i);
  }
  return s.e = n, s.d = l, s;
}
function ho(e) {
  return I(e = new this(e), e.e + 1, this.rounding);
}
function go(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function po(e) {
  return new this(e).sin();
}
function mo(e) {
  return new this(e).sinh();
}
function vo(e) {
  return new this(e).sqrt();
}
function bo(e, t) {
  return new this(e).sub(t);
}
function _o() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (M = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return M = !0, I(n, this.precision, this.rounding);
}
function yo(e) {
  return new this(e).tan();
}
function wo(e) {
  return new this(e).tanh();
}
function Eo(e) {
  return I(e = new this(e), e.e + 1, 1);
}
_[Symbol.for("nodejs.util.inspect.custom")] = _.toString;
_[Symbol.toStringTag] = "Decimal";
var Ze = _.constructor = ai($t);
lt = new Ze(lt);
ut = new Ze(ut);
var Ft = function(e, t) {
  return Ft = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Ft(e, t);
};
function vt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Ft(e, t);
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
function xo(e, t) {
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
  var n = t && t.cache ? t.cache : So, i = t && t.serializer ? t.serializer : Ao, r = t && t.strategy ? t.strategy : No;
  return r(e, {
    cache: n,
    serializer: i
  });
}
function To(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Co(e, t, n, i) {
  var r = To(i) ? i : n(i), a = t.get(r);
  return typeof a > "u" && (a = e.call(this, i), t.set(r, a)), a;
}
function si(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function oi(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function No(e, t) {
  var n = e.length === 1 ? Co : si;
  return oi(e, this, n, t.cache.create(), t.serializer);
}
function Lo(e, t) {
  return oi(e, this, si, t.cache.create(), t.serializer);
}
var Ao = function() {
  return JSON.stringify(arguments);
};
function en() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
en.prototype.get = function(e) {
  return this.cache[e];
};
en.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var So = {
  create: function() {
    return new en();
  }
}, Lt = {
  variadic: Lo
}, q;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(q || (q = {}));
var ne;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ne || (ne = {}));
var Ve;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Ve || (Ve = {}));
function En(e) {
  return e.type === ne.literal;
}
function ko(e) {
  return e.type === ne.argument;
}
function li(e) {
  return e.type === ne.number;
}
function ui(e) {
  return e.type === ne.date;
}
function ci(e) {
  return e.type === ne.time;
}
function di(e) {
  return e.type === ne.select;
}
function fi(e) {
  return e.type === ne.plural;
}
function Oo(e) {
  return e.type === ne.pound;
}
function hi(e) {
  return e.type === ne.tag;
}
function gi(e) {
  return !!(e && typeof e == "object" && e.type === Ve.number);
}
function Gt(e) {
  return !!(e && typeof e == "object" && e.type === Ve.dateTime);
}
var pi = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Po = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Bo(e) {
  var t = {};
  return e.replace(Po, function(n) {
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
var Io = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Ho(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Io).filter(function(f) {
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
function Ro(e) {
  return e.replace(/^(.*?)-/, "");
}
var xn = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, mi = /^(@+)?(\+|#+)?[rs]?$/g, Do = /(\*)(0+)|(#+)(0+)|(0+)/g, vi = /^(0+)$/;
function Tn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(mi, function(n, i, r) {
    return typeof r != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : r === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof r == "string" ? r.length : 0)), "";
  }), t;
}
function bi(e) {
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
function $o(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !vi.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Cn(e) {
  var t = {}, n = bi(e);
  return n || t;
}
function Mo(e) {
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
        t.style = "unit", t.unit = Ro(r.options[0]);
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
          return Z(Z({}, u), Cn(o));
        }, {}));
        continue;
      case "engineering":
        t = Z(Z(Z({}, t), { notation: "engineering" }), r.options.reduce(function(u, o) {
          return Z(Z({}, u), Cn(o));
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
        r.options[0].replace(Do, function(u, o, c, d, f, m) {
          if (o)
            t.minimumIntegerDigits = c.length;
          else {
            if (d && f)
              throw new Error("We currently do not support maximum integer digits");
            if (m)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (vi.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (xn.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(xn, function(u, o, c, d, f, m) {
        return c === "*" ? t.minimumFractionDigits = o.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && m ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + m.length) : (t.minimumFractionDigits = o.length, t.maximumFractionDigits = o.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = Z(Z({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = Z(Z({}, t), Tn(a)));
      continue;
    }
    if (mi.test(r.stem)) {
      t = Z(Z({}, t), Tn(r.stem));
      continue;
    }
    var s = bi(r.stem);
    s && (t = Z(Z({}, t), s));
    var l = $o(r.stem);
    l && (t = Z(Z({}, t), l));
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
function Uo(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var r = e.charAt(i);
    if (r === "j") {
      for (var a = 0; i + 1 < e.length && e.charAt(i + 1) === r; )
        a++, i++;
      var s = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", o = Fo(t);
      for ((o == "H" || o == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = o + n;
    } else r === "J" ? n += "H" : n += r;
  }
  return n;
}
function Fo(e) {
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
  var r = Je[i || ""] || Je[n || ""] || Je["".concat(n, "-001")] || Je["001"];
  return r[0];
}
var At, Go = new RegExp("^".concat(pi.source, "*")), Vo = new RegExp("".concat(pi.source, "*$"));
function W(e, t) {
  return { start: e, end: t };
}
var jo = !!String.prototype.startsWith && "_a".startsWith("a", 1), zo = !!String.fromCodePoint, qo = !!Object.fromEntries, Wo = !!String.prototype.codePointAt, Xo = !!String.prototype.trimStart, Zo = !!String.prototype.trimEnd, Yo = !!Number.isSafeInteger, Ko = Yo ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Vt = !0;
try {
  var Jo = yi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Vt = ((At = Jo.exec("a")) === null || At === void 0 ? void 0 : At[0]) === "a";
} catch {
  Vt = !1;
}
var Nn = jo ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), jt = zo ? String.fromCodePoint : (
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
), Ln = (
  // native
  qo ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], l = a[1];
        n[s] = l;
      }
      return n;
    }
  )
), _i = Wo ? (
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
), Qo = Xo ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Go, "");
  }
), el = Zo ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Vo, "");
  }
);
function yi(e, t) {
  return new RegExp(e, t);
}
var zt;
if (Vt) {
  var An = yi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  zt = function(t, n) {
    var i;
    An.lastIndex = n;
    var r = An.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  zt = function(t, n) {
    for (var i = []; ; ) {
      var r = _i(t, n);
      if (r === void 0 || wi(r) || rl(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return jt.apply(void 0, i);
  };
var tl = (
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
              type: ne.pound,
              location: W(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(q.UNMATCHED_CLOSING_TAG, W(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && qt(this.peek() || 0)) {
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
            type: ne.literal,
            value: "<".concat(r, "/>"),
            location: W(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var s = a.val, l = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !qt(this.char()))
            return this.error(q.INVALID_TAG, W(l, this.clonePosition()));
          var u = this.clonePosition(), o = this.parseTagName();
          return r !== o ? this.error(q.UNMATCHED_CLOSING_TAG, W(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ne.tag,
              value: r,
              children: s,
              location: W(i, this.clonePosition())
            },
            err: null
          } : this.error(q.INVALID_TAG, W(l, this.clonePosition())));
        } else
          return this.error(q.UNCLOSED_TAG, W(i, this.clonePosition()));
      } else
        return this.error(q.INVALID_TAG, W(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && il(this.char()); )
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
      var u = W(i, this.clonePosition());
      return {
        val: { type: ne.literal, value: r, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !nl(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return jt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), jt(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, W(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(q.EMPTY_ARGUMENT, W(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r)
        return this.error(q.MALFORMED_ARGUMENT, W(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, W(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ne.argument,
              // value does not include the opening and closing braces.
              value: r,
              location: W(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, W(i, this.clonePosition())) : this.parseArgumentOptions(t, n, r, i);
        default:
          return this.error(q.MALFORMED_ARGUMENT, W(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = zt(this.message, n), r = n + i.length;
      this.bumpTo(r);
      var a = this.clonePosition(), s = W(t, a);
      return { value: i, location: s };
    }, e.prototype.parseArgumentOptions = function(t, n, i, r) {
      var a, s = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(q.EXPECT_ARGUMENT_TYPE, W(s, u));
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
            var f = el(d.val);
            if (f.length === 0)
              return this.error(q.EXPECT_ARGUMENT_STYLE, W(this.clonePosition(), this.clonePosition()));
            var m = W(c, this.clonePosition());
            o = { style: f, styleLocation: m };
          }
          var w = this.tryParseArgumentClose(r);
          if (w.err)
            return w;
          var v = W(r, this.clonePosition());
          if (o && Nn(o == null ? void 0 : o.style, "::", 0)) {
            var L = Qo(o.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(L, o.styleLocation);
              return d.err ? d : {
                val: { type: ne.number, value: i, location: v, style: d.val },
                err: null
              };
            } else {
              if (L.length === 0)
                return this.error(q.EXPECT_DATE_TIME_SKELETON, v);
              var p = L;
              this.locale && (p = Uo(L, this.locale));
              var f = {
                type: Ve.dateTime,
                pattern: p,
                location: o.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Bo(p) : {}
              }, E = l === "date" ? ne.date : ne.time;
              return {
                val: { type: E, value: i, location: v, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? ne.number : l === "date" ? ne.date : ne.time,
              value: i,
              location: v,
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
            return this.error(q.EXPECT_SELECT_ARGUMENT_OPTIONS, W(g, Z({}, g)));
          this.bumpSpace();
          var x = this.parseIdentifierIfPossible(), N = 0;
          if (l !== "select" && x.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, W(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, q.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), x = this.parseIdentifierIfPossible(), N = d.val;
          }
          var h = this.tryParsePluralOrSelectOptions(t, l, n, x);
          if (h.err)
            return h;
          var w = this.tryParseArgumentClose(r);
          if (w.err)
            return w;
          var C = W(r, this.clonePosition());
          return l === "select" ? {
            val: {
              type: ne.select,
              value: i,
              options: Ln(h.val),
              location: C
            },
            err: null
          } : {
            val: {
              type: ne.plural,
              value: i,
              options: Ln(h.val),
              offset: N,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: C
            },
            err: null
          };
        }
        default:
          return this.error(q.INVALID_ARGUMENT_TYPE, W(s, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(q.EXPECT_ARGUMENT_CLOSING_BRACE, W(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var r = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(q.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, W(r, this.clonePosition()));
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
        i = Ho(t);
      } catch {
        return this.error(q.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Ve.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Mo(i) : {}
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
            c = W(d, this.clonePosition()), o = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(o))
          return this.error(n === "select" ? q.DUPLICATE_SELECT_ARGUMENT_SELECTOR : q.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        o === "other" && (s = !0), this.bumpSpace();
        var m = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? q.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : q.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, W(this.clonePosition(), this.clonePosition()));
        var w = this.parseMessage(t + 1, n, i);
        if (w.err)
          return w;
        var v = this.tryParseArgumentClose(m);
        if (v.err)
          return v;
        l.push([
          o,
          {
            value: w.val,
            location: W(m, this.clonePosition())
          }
        ]), u.add(o), this.bumpSpace(), a = this.parseIdentifierIfPossible(), o = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? q.EXPECT_SELECT_ARGUMENT_SELECTOR : q.EXPECT_PLURAL_ARGUMENT_SELECTOR, W(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(q.MISSING_OTHER_CLAUSE, W(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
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
      var u = W(r, this.clonePosition());
      return a ? (s *= i, Ko(s) ? { val: s, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = _i(this.message, t);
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
      for (; !this.isEOF() && wi(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function qt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function nl(e) {
  return qt(e) || e === 47;
}
function il(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function wi(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function rl(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Wt(e) {
  e.forEach(function(t) {
    if (delete t.location, di(t) || fi(t))
      for (var n in t.options)
        delete t.options[n].location, Wt(t.options[n].value);
    else li(t) && gi(t.style) || (ui(t) || ci(t)) && Gt(t.style) ? delete t.style.location : hi(t) && Wt(t.children);
  });
}
function al(e, t) {
  t === void 0 && (t = {}), t = Z({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new tl(e, t).parse();
  if (n.err) {
    var i = SyntaxError(q[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || Wt(n.val), n.val;
}
var je;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(je || (je = {}));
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
), Sn = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), je.INVALID_VALUE, a) || this;
    }
    return t;
  }(bt)
), sl = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), je.INVALID_VALUE, r) || this;
    }
    return t;
  }(bt)
), ol = (
  /** @class */
  function(e) {
    vt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), je.MISSING_VALUE, i) || this;
    }
    return t;
  }(bt)
), de;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(de || (de = {}));
function ll(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== de.literal || n.type !== de.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function ul(e) {
  return typeof e == "function";
}
function it(e, t, n, i, r, a, s) {
  if (e.length === 1 && En(e[0]))
    return [
      {
        type: de.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, o = e; u < o.length; u++) {
    var c = o[u];
    if (En(c)) {
      l.push({
        type: de.literal,
        value: c.value
      });
      continue;
    }
    if (Oo(c)) {
      typeof a == "number" && l.push({
        type: de.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new ol(d, s);
    var f = r[d];
    if (ko(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? de.literal : de.object,
        value: f
      });
      continue;
    }
    if (ui(c)) {
      var m = typeof c.style == "string" ? i.date[c.style] : Gt(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: de.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (ci(c)) {
      var m = typeof c.style == "string" ? i.time[c.style] : Gt(c.style) ? c.style.parsedOptions : i.time.medium;
      l.push({
        type: de.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (li(c)) {
      var m = typeof c.style == "string" ? i.number[c.style] : gi(c.style) ? c.style.parsedOptions : void 0;
      m && m.scale && (f = f * (m.scale || 1)), l.push({
        type: de.literal,
        value: n.getNumberFormat(t, m).format(f)
      });
      continue;
    }
    if (hi(c)) {
      var w = c.children, v = c.value, L = r[v];
      if (!ul(L))
        throw new sl(v, "function", s);
      var p = it(w, t, n, i, r, a), E = L(p.map(function(N) {
        return N.value;
      }));
      Array.isArray(E) || (E = [E]), l.push.apply(l, E.map(function(N) {
        return {
          type: typeof N == "string" ? de.literal : de.object,
          value: N
        };
      }));
    }
    if (di(c)) {
      var g = c.options[f] || c.options.other;
      if (!g)
        throw new Sn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, it(g.value, t, n, i, r));
      continue;
    }
    if (fi(c)) {
      var g = c.options["=".concat(f)];
      if (!g) {
        if (!Intl.PluralRules)
          throw new bt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, je.MISSING_INTL_API, s);
        var x = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        g = c.options[x] || c.options.other;
      }
      if (!g)
        throw new Sn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, it(g.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return ll(l);
}
function cl(e, t) {
  return t ? Z(Z(Z({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = Z(Z({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function dl(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = cl(e[i], t[i]), n;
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
function fl(e) {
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
var hl = (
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
          return !d.length || f.type !== de.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return it(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var l = xo(s, ["formatters"]);
        this.ast = e.__parse(t, Z(Z({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = dl(e.formats, i), this.formatters = r && r.formatters || fl(this.formatterCache);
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
    }, e.__parse = al, e.formats = {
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
), gl = hl;
const pl = () => {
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
    return new gl(r, u, void 0, {
      ignoreTag: l
    }).format(s);
  } });
}, ml = () => (e, t) => (t.setFinalFormatter(pl()), e), vl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, bl = "Set your own", _l = "Other", yl = "Amount", wl = "Pick an amount", El = "Close", xl = "Enter a number, with a point for decimals", Tl = "Copy", Cl = "Copied", Nl = "Copy failed", Ll = "Select a color", Al = "Color picker", Sl = "Color picker for {label}", kl = "Open color picker. Current color: {color}", Ol = "Open color picker. No color selected", Pl = "Clear color selection", Bl = {
  rules: vl,
  set_your_own: bl,
  amount_picker_other: _l,
  amount_picker_amount: yl,
  amount_picker_empty: wl,
  close: El,
  amount_picker_unreadable: xl,
  copy: Tl,
  copied: Cl,
  copy_failed: Nl,
  select_a_color: Ll,
  color_picker: Al,
  color_picker_for: Sl,
  color_picker_open: kl,
  color_picker_open_empty: Ol,
  clear_color: Pl
}, Il = ["en"], Hl = [...Il, "en-US"], Rl = {
  en: Bl
}, Ei = ua().use(ca()).use(jr()).use(ml()), Dl = window.location.hostname.startsWith("deploy-preview");
Dl && Ei.use(la({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const _e = Ei.init({
  availableLanguages: [...Hl],
  language: "en",
  staticData: Rl
}), $l = (e) => e == null ? !0 : Number(e) >= 0 && new Ze(Number(e)).modulo(0.01).toNumber() === 0, Ml = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : _e.t("rules.positive_integer"), Ul = (e = 240) => (t) => (t || "").length <= e || _e.t("rules.max_length", { limit: e }), Fl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || _e.t("rules.min_length", { limit: e }), Gl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || _e.t("rules.max_value", { limit: e }), Vl = (e = 0, t) => (n) => Number(n) >= e || t || _e.t("rules.min_value", { limit: e }), jl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || _e.t("rules.url");
  }
  return !e || _e.t("rules.required");
}, zl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, ql = (e) => !!e || _e.t("rules.required"), Wl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || _e.t("rules.email"), Xl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Zl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || _e.t("form_hint_password_complexity"), Yl = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, Kl = (e) => (t) => (t == null ? void 0 : t.length) >= e || _e.t("rules.array_min_length", { limit: e }), xi = J({
  data() {
    return {
      rules: {
        arrayMinLength: Kl,
        domain: zl,
        email: Wl,
        emailName: Xl,
        maxlength: Ul,
        maxTwoDecimal: $l,
        maxValue: Gl,
        minlength: Fl,
        minValue: Vl,
        password: Zl,
        positiveInteger: Ml,
        required: ql,
        unique: Yl,
        url: jl
      }
    };
  }
}), Jl = J({
  name: "GsInput",
  mixins: [xi],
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
function Ql(e, t, n, i, r, a) {
  return y(), ee(Bn, Ee({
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
      fn: G(() => [
        K(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Ti = /* @__PURE__ */ re(Jl, [["render", Ql], ["__scopeId", "data-v-7750213e"]]), eu = /* @__PURE__ */ J({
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
    const n = e, i = t, r = Y(!1), a = Y(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = $(() => {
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
    return (c, d) => (y(), ee(Pn, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: G(({ props: f }) => [
        X(Bn, Ee({ ...c.$attrs, ...f }, {
          "model-value": l.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (m) => m || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: G(() => [
        X(Xn, {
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
}), tu = { class: "gs-action-button__label" }, nu = { class: "gs-action-button__item-content" }, iu = { class: "gs-action-button__item-text" }, ru = { class: "gs-action-button__item-title" }, au = { class: "gs-action-button__item-description" }, su = /* @__PURE__ */ J({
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
    const n = e, i = t, r = (s = Ii()) == null ? void 0 : s.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && r && r.push(l.to), i("select", l, u);
    }
    return (l, u) => (y(), ee(F(Kt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: G(({ props: o }) => [
        X(F(zi), Ee(o, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: G(() => [
            X(F(be), { size: "20" }, {
              default: G(() => [...u[0] || (u[0] = [
                he("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: G(() => [
            X(F(be), { size: "20" }, {
              default: G(() => [...u[1] || (u[1] = [
                he("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: G(() => [
            R("span", tu, V(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: G(() => [
        X(F(Vi), {
          class: "gs-action-button__menu",
          style: ve(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: G(() => [
            (y(!0), k(ae, null, fe(n.items, (o, c) => (y(), ee(F(ji), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(o, c)
            }, {
              default: G(() => [
                R("div", nu, [
                  X(F(be), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: G(() => [
                      he(V(o.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  R("div", iu, [
                    R("span", ru, V(o.title), 1),
                    R("span", au, V(o.text), 1)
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
}), ou = /* @__PURE__ */ re(su, [["__scopeId", "data-v-b5e0b226"]]), lu = ["aria-disabled", "aria-label", "tabindex"], uu = /* @__PURE__ */ J({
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
    const n = e, i = t, r = $(() => [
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
    return (u, o) => (y(), k("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: ie(r.value),
      style: ve({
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
      K(u.$slots, "default", {}, void 0, !0)
    ], 46, lu));
  }
}), Xt = /* @__PURE__ */ re(uu, [["__scopeId", "data-v-49ce8c1b"]]), cu = { class: "gs-tooltip" }, du = { class: "gs-tooltip__popup" }, fu = /* @__PURE__ */ J({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = $(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = $(() => t.placement || "top");
    return (r, a) => (y(), k("div", cu, [
      X(Qi, {
        class: ie([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !0,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2500"
      }, {
        activator: G(({ props: s }) => [
          r.$slots.activator ? K(r.$slots, "activator", { props: s }, void 0, !0, 0) : (y(), k("div", Ee({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, s), [
            X(Jt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: G(() => [
          R("div", du, V(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Ci = /* @__PURE__ */ re(fu, [["__scopeId", "data-v-b04d7f8b"]]), hu = ["aria-label", "disabled"], gu = ["aria-label"], pu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, mu = ["data-key", "onClick"], vu = { class: "gs-overflow-menu__text" }, bu = { class: "gs-overflow-menu__label" }, _u = {
  key: 0,
  class: "gs-overflow-menu__description"
}, yu = {
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, wu = 2e3, Eu = /* @__PURE__ */ J({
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
    const n = e, i = t, { t: r } = $e(), a = Yt(), s = Y(!1), l = Y(null), u = () => {
      var T, S;
      return (S = (T = l.value) == null ? void 0 : T.activatorEl) == null ? void 0 : S.focus();
    }, o = Y(null), c = Y({}), d = Y(""), f = /* @__PURE__ */ new Map();
    let m = !1;
    const w = $(
      () => n.items.map((T, S) => {
        var B;
        return {
          item: T,
          divider: !!T.danger && S > 0 && !((B = n.items[S - 1]) != null && B.danger)
        };
      })
    ), v = () => {
      var T;
      return Array.from(((T = o.value) == null ? void 0 : T.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function L() {
      var S;
      const T = document.activeElement;
      return !T || T === document.body || !T.isConnected || !!((S = o.value) != null && S.contains(T));
    }
    function p(T) {
      if (s.value = T, T) {
        Be(() => {
          var S;
          return (S = v()[0]) == null ? void 0 : S.focus();
        });
        return;
      }
      L() && u();
    }
    function E(T) {
      var b;
      const S = v();
      if (!S.length) return;
      const B = S.indexOf(document.activeElement);
      let U;
      switch (T.key) {
        case "ArrowDown":
          U = (B + 1) % S.length;
          break;
        case "ArrowUp":
          U = (B - 1 + S.length) % S.length;
          break;
        case "Home":
          U = 0;
          break;
        case "End":
          U = S.length - 1;
          break;
        default:
          return;
      }
      T.preventDefault(), (b = S[U]) == null || b.focus();
    }
    function g(T, S) {
      c.value = { ...c.value, [T]: S }, d.value = r.value(S === "copied" ? "copied" : "copy_failed"), clearTimeout(f.get(T)), f.set(
        T,
        setTimeout(() => {
          c.value = Object.fromEntries(
            Object.entries(c.value).filter(([B]) => B !== T)
          ), d.value = "";
        }, wu)
      );
    }
    async function x(T) {
      var S;
      try {
        if (!((S = navigator.clipboard) != null && S.writeText)) throw new Error("Clipboard API is not available");
        await navigator.clipboard.writeText(T.copyText ?? "");
      } catch (B) {
        if (m) return;
        g(T.key, "failed"), i("copy-error", T.key, B);
        return;
      }
      m || (g(T.key, "copied"), i("copied", T.key));
    }
    function N(T) {
      if (T.copyText !== void 0) {
        x(T);
        return;
      }
      s.value = !1, i("select", T.key), Be(() => {
        L() && u();
      });
    }
    const h = (T) => {
      const S = c.value[T.key];
      return S === "copied" ? r.value("copied") : S === "failed" ? r.value("copy_failed") : T.label;
    }, C = (T) => {
      const S = c.value[T.key];
      return S === "copied" ? "mdi-check" : S === "failed" ? "mdi-alert-circle-outline" : T.icon;
    };
    return dt(() => {
      m = !0;
      for (const T of f.values()) clearTimeout(T);
    }), (T, S) => (y(), k(ae, null, [
      X(F(Kt), {
        ref_key: "menu",
        ref: l,
        "model-value": s.value,
        "close-on-content-click": !1,
        disabled: e.disabled,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": p
      }, {
        activator: G(({ props: B }) => [
          R("button", Ee({ type: "button" }, { ...B, ...F(a) }, {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": s.value }
            ],
            "aria-label": e.label,
            disabled: e.disabled
          }), [
            X(F(be), {
              icon: e.icon,
              size: "22",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 16, hu)
        ]),
        default: G(() => [
          R("div", {
            ref_key: "panel",
            ref: o,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: E
          }, [
            (y(!0), k(ae, null, fe(w.value, ({ item: B, divider: U }) => (y(), k(ae, {
              key: B.key
            }, [
              U ? (y(), k("div", pu)) : z("", !0),
              R("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": B.key,
                class: ie([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": B.danger,
                    [`gs-overflow-menu__item--${c.value[B.key]}`]: c.value[B.key]
                  }
                ]),
                onClick: (b) => N(B)
              }, [
                C(B) ? (y(), ee(F(be), {
                  key: 0,
                  icon: C(B),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : z("", !0),
                R("span", vu, [
                  R("span", bu, V(h(B)), 1),
                  B.description ? (y(), k("span", _u, V(B.description), 1)) : z("", !0)
                ])
              ], 10, mu)
            ], 64))), 128))
          ], 40, gu)
        ]),
        _: 1
      }, 8, ["model-value", "disabled"]),
      R("span", yu, V(d.value), 1)
    ], 64));
  }
}), xu = /* @__PURE__ */ re(Eu, [["__scopeId", "data-v-9598288c"]]), Tu = {
  key: 0,
  class: "gs-list-item__leading"
}, Cu = {
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Nu = { class: "gs-list-item__content" }, Lu = { class: "gs-list-item__heading" }, Au = { class: "gs-list-item__title" }, Su = {
  key: 0,
  class: "gs-list-item__meta"
}, ku = {
  key: 1,
  class: "gs-list-item__trailing"
}, Ou = /* @__PURE__ */ J({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => (y(), k("div", {
      class: ie(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
    }, [
      t.$slots.leading || e.icon ? (y(), k("div", Tu, [
        K(t.$slots, "leading", {}, () => [
          R("span", Cu, [
            X(F(be), {
              icon: e.icon,
              size: "22"
            }, null, 8, ["icon"])
          ])
        ], !0)
      ])) : z("", !0),
      R("div", Nu, [
        R("div", Lu, [
          R("span", Au, [
            K(t.$slots, "title", {}, () => [
              he(V(e.title), 1)
            ], !0)
          ]),
          K(t.$slots, "tag", {}, void 0, !0)
        ]),
        t.$slots.default ? (y(), k("div", Su, [
          K(t.$slots, "default", {}, void 0, !0)
        ])) : z("", !0)
      ]),
      t.$slots.trailing ? (y(), k("div", ku, [
        K(t.$slots, "trailing", {}, void 0, !0)
      ])) : z("", !0)
    ], 2));
  }
}), Pu = /* @__PURE__ */ re(Ou, [["__scopeId", "data-v-7556872f"]]), Bu = { class: "gs-preset-input" }, Iu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Hu = { class: "gs-preset-input__card-content" }, Ru = { class: "gs-preset-input__card-label" }, Du = { class: "gs-preset-input__card-value" }, $u = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Mu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Uu = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Fu = /* @__PURE__ */ J({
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
    const { t: n } = $e(), i = e, r = $(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = Y(!1);
    Zt(() => {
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
    return (c, d) => (y(), k("div", Bu, [
      R("div", Iu, [
        (y(!0), k(ae, null, fe(i.presets, (f, m) => (y(), ee(Xt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === m && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (w) => u(m)
        }, {
          default: G(() => [
            R("div", Hu, [
              R("div", Ru, [
                he(V(f.label) + " ", 1),
                f.info ? (y(), ee(Ci, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : z("", !0)
              ]),
              R("div", Du, V(i.prefix || "") + V(f.value) + V(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        X(Xt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: o
        }, {
          default: G(() => [
            R("div", $u, [
              R("div", Mu, V(F(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (y(), k("div", Uu, [
        X(Ti, {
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
            fn: G(() => [
              R("strong", null, V(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : z("", !0)
    ]));
  }
}), Gu = /* @__PURE__ */ re(Fu, [["__scopeId", "data-v-4fa71879"]]), Vu = {
  key: 0,
  class: "simple-table__loading"
}, ju = { class: "simple-table__header" }, zu = ["aria-hidden"], qu = {
  key: 2,
  class: "simple-table__empty"
}, Wu = /* @__PURE__ */ J({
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
    const n = e, i = t, r = $(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, l) => (y(), k("div", {
      class: ie(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: ve(r.value)
    }, [
      e.loading ? (y(), k("div", Vu, [
        (y(!0), k(ae, null, fe(e.skeletonRowCount, (u) => (y(), ee(er, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (y(), k(ae, { key: 1 }, [
        R("div", ju, [
          (y(!0), k(ae, null, fe(e.columns, (u) => (y(), k("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, V(u.label), 9, zu))), 128))
        ]),
        (y(!0), k(ae, null, fe(e.items, (u) => (y(), ee(Xe(e.rowsClickable ? "button" : "div"), Ee({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (o) => a(u)
        }), {
          default: G(() => [
            K(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (y(), k("div", qu, [
        K(s.$slots, "empty")
      ]))
    ], 6));
  }
}), Xu = {
  key: 1,
  class: "gs-layout-card__description"
}, Zu = {
  key: 0,
  class: "gs-layout-card__actions"
}, Yu = {
  key: 1,
  class: "gs-layout-card__body"
}, Ku = {
  key: 2,
  class: "gs-layout-card__footer"
}, Ju = /* @__PURE__ */ J({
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
    const t = e, n = Yt(), i = Hi(), r = $(() => [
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
    ]), a = $(() => {
      const s = { ...n };
      return delete s.class, s;
    });
    return (s, l) => (y(), k("section", Ee({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (y(), k("header", {
        key: 0,
        class: ie([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        K(s.$slots, "header", {}, () => [
          R("div", {
            class: ie([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (y(), ee(Xe(e.titleTag), {
              key: 0,
              class: ie(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: G(() => [
                he(V(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : z("", !0),
            e.description ? (y(), k("p", Xu, V(e.description), 1)) : z("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (y(), k("div", Zu, [
          K(s.$slots, "actions", {}, void 0, !0)
        ])) : z("", !0)
      ], 2)) : z("", !0),
      s.$slots.default ? (y(), k("div", Yu, [
        K(s.$slots, "default", {}, void 0, !0)
      ])) : z("", !0),
      s.$slots.footer ? (y(), k("div", Ku, [
        K(s.$slots, "footer", {}, void 0, !0)
      ])) : z("", !0)
    ], 16));
  }
}), Qu = /* @__PURE__ */ re(Ju, [["__scopeId", "data-v-b9926a9d"]]);
function ec(e) {
  e.use(da, { tolgee: _e });
}
const tc = {
  GsButton: dr,
  GsAlertBar: lr,
  GsFilter: ms,
  GsMediaCard: qa,
  GsAmountPicker: $a,
  GsSideSheet: Qa,
  GsEmptyState: as,
  GsCopyButton: Wn,
  GsCodeBlock: wa,
  GsColorPicker: Ca,
  GsTabs: ws,
  GsTag: Ts,
  GsSelect: Ns,
  GsDivider: As,
  GsInput: Ti,
  GsDateInput: eu,
  RulesMixin: xi,
  GsActionButton: ou,
  GsActionCard: Xt,
  GsTooltip: Ci,
  GsOverflowMenu: xu,
  GsListItem: Pu,
  GsPresetInput: Gu,
  GsSimpleTable: Wu,
  GsLayoutCard: Qu
}, mc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    ec(e);
    for (const [t, n] of Object.entries(tc))
      e.component(t, n);
  }
};
export {
  ou as GsActionButton,
  Xt as GsActionCard,
  lr as GsAlertBar,
  $a as GsAmountPicker,
  dr as GsButton,
  wa as GsCodeBlock,
  Ca as GsColorPicker,
  Wn as GsCopyButton,
  eu as GsDateInput,
  As as GsDivider,
  as as GsEmptyState,
  ms as GsFilter,
  Ti as GsInput,
  Qu as GsLayoutCard,
  Pu as GsListItem,
  qa as GsMediaCard,
  xu as GsOverflowMenu,
  Gu as GsPresetInput,
  Ns as GsSelect,
  Qa as GsSideSheet,
  Wu as GsSimpleTable,
  ws as GsTabs,
  Ts as GsTag,
  Ci as GsTooltip,
  xi as RulesMixin,
  mc as default
};
