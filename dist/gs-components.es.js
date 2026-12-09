import { defineComponent as K, computed as D, openBlock as y, createElementBlock as k, normalizeClass as te, createElementVNode as H, createVNode as W, unref as F, createCommentVNode as V, withDirectives as Ai, createBlock as Q, resolveDynamicComponent as ze, normalizeStyle as he, withCtx as U, createTextVNode as ue, toDisplayString as G, renderSlot as Y, inject as An, onMounted as Wt, ref as Z, onBeforeMount as Si, onUnmounted as Sn, watch as Ae, onBeforeUnmount as lt, Fragment as ie, renderList as le, mergeProps as be, withKeys as He, withModifiers as xe, createSlots as ut, useSlots as kn, nextTick as Ve, Comment as ki, Text as Oi, useId as Pi, useAttrs as Xt, normalizeProps as Bi, guardReactiveProps as Ii, getCurrentInstance as Hi } from "vue";
import { VIcon as ge, VProgressCircular as Ri, VMenu as Zt, VCard as Di, VCardText as $i, VColorPicker as Mi, VTextField as Ui, VInput as Gi, VDialog as Fi, VList as Vi, VListItem as ji, VBtn as zi } from "vuetify/components";
import { Ripple as qi } from "vuetify/directives";
import { VBtn as Xe } from "vuetify/components/VBtn";
import { VDatePickerMonths as Wi, VDatePickerYears as Xi, VDatePickerMonth as Zi } from "vuetify/components/VDatePicker";
import { VSpacer as Yi } from "vuetify/components/VGrid";
import { VSheet as Ki } from "vuetify/components/VSheet";
import { VIcon as Yt } from "vuetify/components/VIcon";
import { VMenu as On } from "vuetify/components/VMenu";
import { VSelect as Ji } from "vuetify/components/VSelect";
import { VTextField as Pn } from "vuetify/components/VTextField";
import { VTooltip as Qi } from "vuetify/components/VTooltip";
import { VSkeletonLoader as er } from "vuetify/components/VSkeletonLoader";
const tr = { class: "d-flex" }, nr = { class: "gs-alert-bar__content" }, ir = { class: "gs-alert-bar__icon" }, rr = { class: "d-flex flex-column" }, ar = ["innerHTML"], sr = ["innerHTML"], or = /* @__PURE__ */ K({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = D(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, r) => (y(), k("div", {
      class: te(n.value),
      role: "alert"
    }, [
      H("div", tr, [
        H("div", nr, [
          H("div", ir, [
            W(F(ge), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          H("div", rr, [
            e.title ? (y(), k("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, ar)) : V("", !0),
            H("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, sr)
          ])
        ])
      ])
    ], 2));
  }
}), ne = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, r] of t)
    n[i] = r;
  return n;
}, lr = /* @__PURE__ */ ne(or, [["__scopeId", "data-v-5fb92636"]]), ur = {
  key: 1,
  class: "text"
}, cr = /* @__PURE__ */ K({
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
    const t = e, n = D(() => t.href ? "a" : t.tag || "button"), i = D(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = D(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = D(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (s, o) => Ai((y(), Q(ze(n.value), {
      class: te(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: he({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: U(() => [
        t.icon && !t.loading ? (y(), Q(F(ge), {
          key: 0,
          class: "icon"
        }, {
          default: U(() => [
            ue(G(t.icon), 1)
          ]),
          _: 1
        })) : V("", !0),
        s.$slots.default ? (y(), k("span", ur, [
          Y(s.$slots, "default", {}, void 0, !0)
        ])) : V("", !0),
        t.loading ? (y(), Q(F(Ri), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : V("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [qi, i.value]
    ]);
  }
}), dr = /* @__PURE__ */ ne(cr, [["__scopeId", "data-v-c9c252f8"]]);
var fr = Object.defineProperty, hr = Object.defineProperties, gr = Object.getOwnPropertyDescriptors, tt = Object.getOwnPropertySymbols, Bn = Object.prototype.hasOwnProperty, In = Object.prototype.propertyIsEnumerable, rn = (e, t, n) => t in e ? fr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ie = (e, t) => {
  for (var n in t || (t = {}))
    Bn.call(t, n) && rn(e, n, t[n]);
  if (tt)
    for (var n of tt(t))
      In.call(t, n) && rn(e, n, t[n]);
  return e;
}, pr = (e, t) => hr(e, gr(t)), Hn = (e, t) => {
  var n = {};
  for (var i in e)
    Bn.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && tt)
    for (var i of tt(e))
      t.indexOf(i) < 0 && In.call(e, i) && (n[i] = e[i]);
  return n;
}, an;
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
function ct(e) {
  return !!(e && typeof e.then == "function");
}
function Ye(e, t) {
  return ct(e) ? Promise.resolve(e).then(t) : t(e);
}
function bt(e, t, n) {
  function i(r) {
    const a = t(r);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const r = n();
    return ct(r) ? r.catch(i) : r;
  } catch (r) {
    i(r);
  }
}
function sn(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function vr(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Rn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function me(e) {
  return Rn(e) || [];
}
function br(e, t) {
  return vr(t) ? me(t == null ? void 0 : t[e]) : me(t);
}
function At(e) {
  return Array.from(new Set(e));
}
function Dn(e) {
  return e && e.replace(/\/+$/, "");
}
function _r(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const yr = (e, t) => fetch(e, t);
function Er(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const $n = (e = yr) => (t, n) => {
  let i = Er(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function Ee(e) {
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
function wr(e, t, n) {
  const i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function a(u) {
    const l = new Set(t());
    r.forEach((c) => {
      (u === void 0 || (u == null ? void 0 : u.findIndex((f) => l.has(f) || c.namespaces.has(f))) !== -1) && c.fn({ value: void 0 });
    });
  }
  let s = [];
  function o() {
    if (s.length === 0)
      return;
    const u = s;
    s = [], i.forEach((d) => {
      d({ value: void 0 });
    });
    let l = /* @__PURE__ */ new Set();
    u.forEach((d) => {
      d === void 0 ? l = void 0 : l !== void 0 && d.forEach((f) => l.add(f));
    });
    const c = l ? Array.from(l.keys()) : void 0;
    a(c);
  }
  return Object.freeze({
    emit(u, l) {
      e() && (s.push(u), l ? setTimeout(o, 0) : o());
    },
    listen(u) {
      return i.add(u), {
        unsubscribe: () => {
          i.delete(u);
        }
      };
    },
    listenSome(u) {
      const l = {
        fn: (d) => {
          u(d);
        },
        namespaces: /* @__PURE__ */ new Set()
      };
      r.add(l);
      const c = {
        unsubscribe: () => {
          r.delete(l);
        },
        subscribeNs: (d) => (me(d).forEach((f) => l.namespaces.add(f)), d === void 0 && l.namespaces.add(n()), c)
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
    onPendingLanguageChange: Ee(i),
    onLanguageChange: Ee(i),
    onLoadingChange: Ee(i),
    onFetchingChange: Ee(i),
    onInitialLoaded: Ee(i),
    onRunningChange: Ee(i),
    onCacheChange: Ee(i),
    onUpdate: wr(i, e, t),
    onPermanentChange: Ee(i),
    onError: Ee(i),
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
class on extends Error {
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
class ln extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Mn = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Mn(i).forEach((r, a) => {
          t.set(n + "." + a, r);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, Fe = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, we = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Cr(e, t, n, i, r, a, s) {
  const o = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let l = {}, c = 0;
  function d(b, L, m) {
    const x = we(b);
    u.set(x, {
      data: Mn(L),
      version: m
    }), e.onCacheChange.emit(b);
  }
  async function f(b) {
    function L(p) {
      const E = new on(b, p);
      throw e.onError.emit(E), console.error(E), E;
    }
    const m = t(b);
    if (ct(m)) {
      const p = await m.catch(L);
      if (p !== void 0)
        return p;
    }
    const x = l[we(b)];
    if (typeof x == "function")
      try {
        return await x();
      } catch (p) {
        L(p);
      }
    else
      return x;
  }
  async function v(b, L) {
    let m;
    if (L)
      try {
        m = await n(b);
      } catch (x) {
        const p = new on(b, x, !0);
        e.onError.emit(p), console.warn(p);
      }
    return m || (m = await f(b)), m;
  }
  const w = Object.freeze({
    addStaticData(b) {
      b && (l = Object.assign(Object.assign({}, l), b), Object.entries(b).forEach(([L, m]) => {
        if (typeof m != "function") {
          const x = Fe(L), p = u.get(L);
          (!p || p.version === 0) && d(x, m, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(b, L) {
      d(b, L, c);
    },
    exists(b, L = !1) {
      const m = u.get(we(b));
      return m && L ? m.version === c : !!m;
    },
    getRecord(b) {
      var L;
      return (L = u.get(we(i(b)))) === null || L === void 0 ? void 0 : L.data;
    },
    getTranslation(b, L) {
      var m;
      return (m = u.get(we(b))) === null || m === void 0 ? void 0 : m.data.get(L);
    },
    getTranslationNs(b, L, m) {
      var x;
      for (const p of b)
        for (const E of L) {
          const A = (x = u.get(we({ language: E, namespace: p }))) === null || x === void 0 ? void 0 : x.data.get(m);
          if (A != null)
            return [p];
        }
      return At(b);
    },
    getTranslationFallback(b, L, m) {
      var x;
      for (const p of b)
        for (const E of L) {
          const A = (x = u.get(we({ language: E, namespace: p }))) === null || x === void 0 ? void 0 : x.data.get(m);
          if (A != null)
            return A;
        }
    },
    changeTranslation(b, L, m) {
      var x;
      const p = (x = u.get(we(b))) === null || x === void 0 ? void 0 : x.data;
      p == null || p.set(L, m), e.onCacheChange.emit(Object.assign(Object.assign({}, b), { key: L }));
    },
    isFetching(b) {
      if (r())
        return !0;
      if (b === void 0)
        return o.size > 0;
      const L = me(b);
      return !!Array.from(o.keys()).find((m) => L.includes(Fe(m).namespace));
    },
    isLoading(b, L) {
      const m = me(L);
      return !!(r() || Array.from(o.keys()).find((x) => {
        const p = Fe(x);
        return (!m.length || m.includes(p.namespace)) && !w.exists({
          namespace: p.namespace,
          language: b
        });
      }));
    },
    async loadRecords(b, L) {
      const m = b.map((p) => {
        const E = i(p), A = we(E), g = o.get(A);
        if (g)
          return {
            new: !1,
            promise: g,
            keyObject: E,
            cacheKey: A
          };
        const T = v(E, L) || Promise.resolve(void 0);
        return o.set(A, T), {
          new: !0,
          promise: T,
          keyObject: E,
          cacheKey: A
        };
      });
      a.notify(), s.notify();
      const x = await Promise.all(m.map((p) => p.promise));
      return m.forEach((p, E) => {
        const A = o.get(p.cacheKey) !== p.promise;
        if (p.new && !A) {
          o.delete(p.cacheKey);
          const g = x[E];
          g ? w.addRecord(p.keyObject, g) : w.getRecord(p.keyObject) || w.addRecord(p.keyObject, {});
        }
      }), a.notify(), s.notify(), m.map((p) => w.getRecord(p.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([L, m]) => Object.assign(Object.assign({}, Fe(L)), { data: m.data }));
    }
  });
  return w;
}
function Un(e, t) {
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
}, St = "invalid", Lr = "https://app.tolgee.io", Ar = ({ key: e }) => e, Sr = {
  defaultNs: "",
  observerOptions: Nr,
  observerType: "invisible",
  onFormatError: St,
  apiUrl: Lr,
  fetch: $n(),
  onTranslationMissing: Ar
}, kt = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function un(e, t) {
  const n = kt(Sr, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Dn(n.apiUrl), e != null && e.fetch && (n.fetch = $n(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function kr(e, t, n, i, r, a, s, o) {
  const u = {
    ui: void 0
  }, l = {
    formatters: [],
    finalFormatter: void 0,
    observer: void 0,
    devBackend: void 0,
    backends: [],
    ui: void 0,
    languageDetector: void 0,
    languageStorage: void 0
  }, c = async ({ keysAndDefaults: h, target: N }) => {
    var S;
    const B = h.map(({ key: j, ns: de, defaultValue: Ce }) => ({
      key: j,
      defaultValue: Ce,
      fallbackNamespaces: i(de),
      namespace: r({ key: j, ns: de })[0],
      translation: a({
        key: j,
        ns: de
      })
    }));
    (S = l.ui) === null || S === void 0 || S.handleElementClick(B, N);
  }, d = (h, N) => {
    var S;
    return ((S = l.observer) === null || S === void 0 ? void 0 : S.findPositions(h, N)) || [];
  };
  function f(h) {
    const N = a({
      key: h.key,
      ns: h.ns
    });
    return M.formatTranslation(Object.assign(Object.assign({}, h), { translation: N, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function w(h) {
    l.observer = h == null ? void 0 : h();
  }
  function b() {
    return !!l.observer;
  }
  function L(h) {
    h && l.formatters.push(h);
  }
  function m(h) {
    l.finalFormatter = h;
  }
  function x(h) {
    u.ui = h;
  }
  function p() {
    return !!u.ui;
  }
  function E(h) {
    l.languageStorage = h;
  }
  function A(h) {
    l.languageDetector = h;
  }
  function g() {
    return bt(o.onError, (h) => new ln("Tolgee: Failed to load language", h), () => {
      var h;
      return (h = l.languageStorage) === null || h === void 0 ? void 0 : h.getLanguage(v());
    });
  }
  function T() {
    if (!l.languageDetector)
      return;
    const h = n();
    return bt(o.onError, (N) => new Tr("Tolgee: Failed to detect language", N), () => {
      var N;
      return (N = l.languageDetector) === null || N === void 0 ? void 0 : N.getLanguage(Object.assign({ availableLanguages: h }, v()));
    });
  }
  function C(h) {
    h && l.backends.push(h);
  }
  function O(h) {
    l.devBackend = h;
  }
  function P(h, N) {
    const S = Object.freeze({
      setFinalFormatter: m,
      addFormatter: L,
      setObserver: w,
      hasObserver: b,
      setUi: x,
      hasUi: p,
      setDevBackend: O,
      addBackend: C,
      setLanguageDetector: A,
      setLanguageStorage: E
    });
    N(h, S);
  }
  const M = Object.freeze({
    addPlugin: P,
    findPositions: d,
    run() {
      var h, N;
      const { apiKey: S, apiUrl: B, projectId: j, observerOptions: de, tagNewKeys: Ce, filterTag: mt } = t();
      l.ui = (h = u.ui) === null || h === void 0 ? void 0 : h.call(u, {
        apiKey: S,
        apiUrl: B,
        projectId: j,
        highlight: M.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (Ue) => o.onPermanentChange.emit(Ue),
        tagNewKeys: Ce,
        filterTag: mt
      }), (N = l.observer) === null || N === void 0 || N.run({
        mouseHighlight: !0,
        options: de,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var h;
      l.ui = void 0, (h = l.observer) === null || h === void 0 || h.stop();
    },
    getLanguageStorage() {
      return l.languageStorage;
    },
    getInitialLanguage() {
      const h = n(), N = g();
      return Ye(N, (S) => (!h || h.includes(S)) && S ? S : T());
    },
    setStoredLanguage(h) {
      return bt(o.onError, (N) => new ln("Tolgee: Failed to store language", N), () => {
        var N;
        return (N = l.languageStorage) === null || N === void 0 ? void 0 : N.setLanguage(h, v());
      });
    },
    getDevBackend() {
      return l.devBackend;
    },
    getBackendRecord: async ({ language: h, namespace: N }) => {
      for (const S of l.backends) {
        const B = await S.getRecord(Object.assign({
          language: h,
          namespace: N
        }, v()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: h, namespace: N }) => {
      var S;
      const { apiKey: B, apiUrl: j, projectId: de, filterTag: Ce } = t();
      return (S = l.devBackend) === null || S === void 0 ? void 0 : S.getRecord(Object.assign({
        apiKey: B,
        apiUrl: j,
        projectId: de,
        language: h,
        namespace: N,
        filterTag: Ce
      }, v()));
    },
    getLanguageDetector() {
      return l.languageDetector;
    },
    retranslate() {
      var h;
      (h = l.observer) === null || h === void 0 || h.retranslate();
    },
    highlight: (h, N) => {
      var S, B;
      return ((B = (S = l.observer) === null || S === void 0 ? void 0 : S.highlight) === null || B === void 0 ? void 0 : B.call(S, h, N)) || { unhighlight() {
      } };
    },
    unwrap(h) {
      var N;
      return l.observer ? (N = l.observer) === null || N === void 0 ? void 0 : N.unwrap(h) : { text: h, keys: [] };
    },
    wrap(h) {
      var N;
      return l.observer ? (N = l.observer) === null || N === void 0 ? void 0 : N.wrap(h) : h.translation;
    },
    hasDevBackend() {
      return !!M.getDevBackend();
    },
    formatTranslation(h) {
      var N, { formatEnabled: S } = h, B = Un(h, ["formatEnabled"]);
      const { key: j, translation: de, defaultValue: Ce, noWrap: mt, params: Ue, ns: Ci, orEmpty: Ni } = B, Ge = de ?? Ce;
      let Qt = "";
      de == null && (Qt = t().onTranslationMissing(B));
      let fe = Ge ?? (Ni ? "" : Qt);
      const We = e(), en = S || !(!((N = l.observer) === null || N === void 0) && N.outputNotFormattable), tn = (Pe) => l.observer && !mt ? l.observer.wrap({
        key: j,
        translation: Pe,
        defaultValue: Ce,
        params: Ue,
        ns: Ci
      }) : Pe;
      fe = tn(fe);
      try {
        if (Ge && We && en)
          for (const Pe of l.formatters)
            fe = Pe.format({
              translation: fe,
              language: We,
              params: Ue
            });
        l.finalFormatter && Ge && We && en && (fe = l.finalFormatter.format({
          translation: fe,
          language: We,
          params: Ue
        }));
      } catch (Pe) {
        console.error(Pe);
        const Li = _r(Pe) || St, vt = t().onFormatError, nn = typeof vt;
        nn === "string" ? fe = vt : nn === "function" ? fe = vt(Li, B) : fe = St, fe = tn(fe);
      }
      return fe;
    }
  });
  return M;
}
const cn = (e, t, n) => {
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
  let i = un(), r;
  const a = Object.freeze({
    init(s) {
      i = un(s, i);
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
      me(s).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 ? i.activeNamespaces.set(u, l + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(s) {
      me(s).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 && l > 1 ? i.activeNamespaces.set(u, l - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return At([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...me(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const o = s || a.getLanguage();
      return o ? At([
        o,
        ...br(o, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return me(i.initialOptions.fallbackNs);
    },
    getDefaultNs(s) {
      return s === void 0 ? i.initialOptions.defaultNs : s;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const s = Object.keys(i.initialOptions.staticData).map((o) => Fe(o).language);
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
      s ? r = Object.assign(Object.assign({}, s), { apiUrl: Dn(s.apiUrl) }) : r = void 0;
    }
  });
  return a;
}
function Pr(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Un(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const nt = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Pr(i)), n)), n;
};
function Br({ options: e }) {
  const t = xr(u, l), n = cn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = cn(!1, () => A.isLoading(), t.onLoadingChange.emit), r = Or(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = kr(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, L, m, f, t), s = Cr(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && v(e);
  let o;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function l(g) {
    return r.getDefaultNs(g);
  }
  function c(g) {
    return [...me(l(g)), ...u()];
  }
  function d(g) {
    return [
      ...me(g ?? l()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(g, T, C) {
    const O = r.withDefaultNs(g), P = s.getTranslation(O, T);
    return s.changeTranslation(O, T, C), {
      revert() {
        s.changeTranslation(O, T, P);
      }
    };
  }
  function v(g) {
    r.init(g), s.addStaticData(r.getInitialOptions().staticData);
  }
  function w(g, T) {
    const C = r.getFallbackLangs(g), O = d(T), P = [];
    return C.forEach((M) => {
      O.forEach((h) => {
        s.exists({ language: M, namespace: h }, !0) || P.push({ language: M, namespace: h });
      });
    }), P;
  }
  function b(g, T) {
    const C = w(g, T);
    if (C.length)
      return Ye(A.loadRecords(C), () => {
      });
  }
  function L({ key: g, ns: T }) {
    const C = r.getFallbackLangs(), O = c(T ?? void 0);
    return s.getTranslationNs(O, C, g);
  }
  function m({ key: g, ns: T, language: C }) {
    const O = c(T ?? void 0), P = r.getFallbackLangs(C);
    return s.getTranslationFallback(O, P, g);
  }
  function x() {
    const g = Ye(p(), () => b());
    if (ct(g))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(g).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (r.getLanguage())
      return;
    const T = a.getInitialLanguage();
    return Ye(T, (C) => {
      const O = C || r.getInitialOptions().defaultLanguage;
      O && r.setLanguage(O);
    });
  }
  function E() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(sn("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(sn(["defaultLanguage", "language"]));
  }
  const A = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: v,
    getTranslation: m,
    changeTranslation: f,
    getTranslationNs: L,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: w,
    async changeLanguage(g) {
      r.getPendingLanguage() === g && r.getLanguage() === g || (r.setPendingLanguage(g), r.isRunning() && await b(g), g === r.getPendingLanguage() && (r.setLanguage(g), await a.setStoredLanguage(g)));
    },
    async addActiveNs(g, T) {
      T || r.addActiveNs(g), r.isRunning() && await b(void 0, g);
    },
    loadRecords(g) {
      return s.loadRecords(g, A.isDev());
    },
    async loadRecord(g) {
      return (await A.loadRecords([g]))[0];
    },
    isLoading(g) {
      return s.isLoading(r.getLanguage(), g);
    },
    isLoaded(g) {
      const T = r.getLanguage();
      if (!T)
        return !1;
      const C = r.getFallbackLangs(T), O = d(g), P = [];
      return C.forEach((M) => {
        O.forEach((h) => {
          s.exists({ language: M, namespace: h }) || P.push({ language: M, namespace: h });
        });
      }), P.length === 0;
    },
    t: (...g) => {
      const T = nt(...g), C = m(T);
      return a.formatTranslation(Object.assign(Object.assign({}, T), { translation: C }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return E(), r.isRunning() || (r.setRunning(!0), a.run(), o = x()), Promise.resolve(o);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return A;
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
      return e.options = kt(e.options, n), t;
    },
    init(n) {
      const i = Ir(kt(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Gn = 0, Ot = 1, Rr = 2;
let Dr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === Gn ? r = "Empty parameter" : t === Ot ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function dn(e) {
  return /\s/.test(e);
}
const Ne = 0, Pt = 1, Ke = 2, _t = 3, yt = 4, $r = /* @__PURE__ */ new Set([
  Ke,
  Pt,
  Ne
]), Bt = "'", Mr = /* @__PURE__ */ new Set(["{", "}", Bt]), Ur = (e) => /[0-9a-zA-Z_]/.test(e);
function Gr(e) {
  let t = Ne, n = "", i = "", r = "";
  const a = [], s = [];
  let o = 0;
  function u(f) {
    throw new Dr(f, o, e);
  }
  const l = () => {
    a.push(n), n = "";
  }, c = () => {
    Ur(r) || u(Ot), i += r;
  }, d = () => {
    i === "" && u(Gn), s.push(i), i = "";
  };
  for (o = 0; o < e.length; o++)
    switch (r = e[o], t) {
      case Ne:
        r === Bt ? (n += r, t = Pt) : r === "{" ? (l(), t = _t) : (n += r, t = Ne);
        break;
      case Pt:
        Mr.has(r) ? (n = n.slice(0, -1) + r, t = Ke) : (n += r, t = Ne);
        break;
      case Ke:
        r === Bt ? t = Ne : (n += r, t = Ke);
        break;
      case _t:
        r === "}" ? (d(), t = Ne) : dn(r) ? i !== "" && (d(), t = yt) : (c(), t = _t);
        break;
      case yt:
        r == "}" ? t = Ne : dn(r) ? t = yt : u(Ot);
    }
  return $r.has(t) || u(Rr), l(), [a, s];
}
function Fr(e, t) {
  const [n, i] = Gr(e), r = [n[0]];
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
    format: ({ translation: e, params: t }) => Fr(e, t)
  };
}
const jr = () => (e, t) => (t.setFinalFormatter(Vr()), e);
var Et = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, fn = {};
(function(e) {
  function t(m, x) {
    var p;
    return m instanceof Buffer ? p = m : p = Buffer.from(m.buffer, m.byteOffset, m.byteLength), p.toString(x);
  }
  var n = function(m) {
    return Buffer.from(m);
  };
  function i(m) {
    for (var x = 0, p = Math.min(256 * 256, m.length + 1), E = new Uint16Array(p), A = [], g = 0; ; ) {
      var T = x < m.length;
      if (!T || g >= p - 1) {
        var C = E.subarray(0, g), O = C;
        if (A.push(String.fromCharCode.apply(null, O)), !T)
          return A.join("");
        m = m.subarray(x), x = 0, g = 0;
      }
      var P = m[x++];
      if ((P & 128) === 0)
        E[g++] = P;
      else if ((P & 224) === 192) {
        var M = m[x++] & 63;
        E[g++] = (P & 31) << 6 | M;
      } else if ((P & 240) === 224) {
        var M = m[x++] & 63, h = m[x++] & 63;
        E[g++] = (P & 31) << 12 | M << 6 | h;
      } else if ((P & 248) === 240) {
        var M = m[x++] & 63, h = m[x++] & 63, N = m[x++] & 63, S = (P & 7) << 18 | M << 12 | h << 6 | N;
        S > 65535 && (S -= 65536, E[g++] = S >>> 10 & 1023 | 55296, S = 56320 | S & 1023), E[g++] = S;
      }
    }
  }
  function r(m) {
    for (var x = 0, p = m.length, E = 0, A = Math.max(32, p + (p >>> 1) + 7), g = new Uint8Array(A >>> 3 << 3); x < p; ) {
      var T = m.charCodeAt(x++);
      if (T >= 55296 && T <= 56319) {
        if (x < p) {
          var C = m.charCodeAt(x);
          (C & 64512) === 56320 && (++x, T = ((T & 1023) << 10) + (C & 1023) + 65536);
        }
        if (T >= 55296 && T <= 56319)
          continue;
      }
      if (E + 4 > g.length) {
        A += 8, A *= 1 + x / m.length * 2, A = A >>> 3 << 3;
        var O = new Uint8Array(A);
        O.set(g), g = O;
      }
      if ((T & 4294967168) === 0) {
        g[E++] = T;
        continue;
      } else if ((T & 4294965248) === 0)
        g[E++] = T >>> 6 & 31 | 192;
      else if ((T & 4294901760) === 0)
        g[E++] = T >>> 12 & 15 | 224, g[E++] = T >>> 6 & 63 | 128;
      else if ((T & 4292870144) === 0)
        g[E++] = T >>> 18 & 7 | 240, g[E++] = T >>> 12 & 63 | 128, g[E++] = T >>> 6 & 63 | 128;
      else
        continue;
      g[E++] = T & 63 | 128;
    }
    return g.slice ? g.slice(0, E) : g.subarray(0, E);
  }
  var a = "Failed to ", s = function(m, x, p) {
    if (m)
      throw new Error("".concat(a).concat(x, ": the '").concat(p, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, u = o ? n : r;
  function l() {
    this.encoding = "utf-8";
  }
  l.prototype.encode = function(m, x) {
    return s(x && x.stream, "encode", "stream"), u(m);
  };
  function c(m) {
    var x;
    try {
      var p = new Blob([m], { type: "text/plain;charset=UTF-8" });
      x = URL.createObjectURL(p);
      var E = new XMLHttpRequest();
      return E.open("GET", x, !1), E.send(), E.responseText;
    } finally {
      x && URL.revokeObjectURL(x);
    }
  }
  var d = !o && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], v = i;
  o ? v = t : d && (v = function(m) {
    try {
      return c(m);
    } catch {
      return i(m);
    }
  });
  var w = "construct 'TextDecoder'", b = "".concat(a, " ").concat(w, ": the ");
  function L(m, x) {
    s(x && x.fatal, w, "fatal"), m = m || "utf-8";
    var p;
    if (o ? p = Buffer.isEncoding(m) : p = f.indexOf(m.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(b, " encoding label provided ('").concat(m, "') is invalid."));
    this.encoding = m, this.fatal = !1, this.ignoreBOM = !1;
  }
  L.prototype.decode = function(m, x) {
    s(x && x.stream, "decode", "stream");
    var p;
    return m instanceof Uint8Array ? p = m : m.buffer instanceof ArrayBuffer ? p = new Uint8Array(m.buffer) : p = new Uint8Array(m), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || l, e.TextDecoder = e.TextDecoder || L;
})(typeof window < "u" ? window : Et);
const zr = /* @__PURE__ */ mr({
  __proto__: null,
  default: fn
}, [fn]);
(an = console.assert) == null || an.call(console, zr);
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
  const s = () => new Promise((u, l) => {
    const c = qr(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(w, r);
    function f(b) {
      clearTimeout(d), v(), u(b);
    }
    function v() {
      c.unsubscribe();
    }
    function w() {
      v(), l();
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
let wt = null;
function ea(e) {
  return wt || (wt = Qr(
    `${Jr}/@tolgee/web@${e}/dist/${Zr}`
  ).then(() => window[Yr][Kr])), wt;
}
const Fn = "__tolgee_apiKey", Vn = "__tolgee_apiUrl";
function hn() {
  const e = sessionStorage.getItem(Fn) || void 0, t = sessionStorage.getItem(Vn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function ta() {
  sessionStorage.removeItem(Fn), sessionStorage.removeItem(Vn);
}
function na(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let jn = () => (e) => e;
const ia = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
ia() && (jn = () => (e) => {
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
      const o = hn();
      return s.addPlugin(a({ credentials: o })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && na(() => {
      t.update(n()).catch(ta);
    });
  }), hn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const ra = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = Hn(r, ["signal"]);
  const o = new AbortController();
  return new Promise((u, l) => {
    const c = e(t, Ie({ signal: o.signal }, s));
    let d = !1;
    function f(b) {
      !d && u(b), d = !0;
    }
    function v(b) {
      !d && l(b), d = !0;
    }
    function w() {
      const b = new Error(`TIMEOUT: ${t}`);
      o.abort(b), v(b);
    }
    if (a && a.addEventListener("abort", w), n !== void 0) {
      const b = setTimeout(w, n);
      c.finally(() => clearTimeout(b));
    }
    c.catch(v).then(f);
  });
};
function gn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const aa = ({ namespace: e, language: t, prefix: n }) => e ? `${gn(n)}/${e}/${t}.json` : `${gn(n)}/${t}.json`;
function sa(e) {
  return e.json();
}
const pn = {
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
  const t = pr(Ie(Ie({}, pn), e), {
    headers: Ie(Ie({}, pn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: r,
    headers: a,
    timeout: s,
    fallbackOnFail: o
  } = t, u = Hn(t, [
    "prefix",
    "getPath",
    "getData",
    "headers",
    "timeout",
    "fallbackOnFail"
  ]);
  return {
    async getRecord({ namespace: l, language: c, fetch: d }) {
      const f = i({
        namespace: l,
        language: c,
        prefix: n
      });
      try {
        const v = await ra(d, f, s, Ie({
          headers: a
        }, u));
        if (!v.ok)
          throw new Error(`${v.url} ${v.status}`);
        return await r(v);
      } catch (v) {
        if (o)
          return;
        throw v;
      }
    }
  };
}
const la = (e) => (t, n) => (n.addBackend(oa(e)), t);
function ua() {
  return Hr().use(jn());
}
const ca = () => (e) => e;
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
    const t = An("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = D(() => t.value.tolgee);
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
    Wt(() => {
      t.value.isInitialRender = !1;
    });
    const i = Z(!n.value.isLoaded());
    return Si(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Sn(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const zn = (e) => {
  const t = Rn(e), n = An("tolgeeContext"), i = D(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = Z(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), Sn(() => {
    a == null || a.unsubscribe(), i.value.removeActiveNs(t);
  });
  const s = Z(!i.value.isLoaded(t)), o = (l) => {
    a.subscribeNs(l);
  };
  function u() {
    return (l) => {
      var c;
      const d = (c = l.ns) !== null && c !== void 0 ? c : t == null ? void 0 : t[0];
      return o(d), i.value.t(Object.assign(Object.assign({}, l), { ns: d }));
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
    const { t: e } = zn();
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
const Be = (e) => {
  const { t, isLoading: n } = zn(e);
  return { t: D(() => (...r) => {
    const a = nt(...r);
    return t.value(a);
  }), isLoading: n };
}, da = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), r = Z({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", r), i) {
      const a = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...o) => {
        const u = nt(...o);
        return n.t(Object.assign({}, u));
      } }), s = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...o) => {
        const u = nt(...o);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      r.value.tolgee = s(), Ae(() => r.value.isInitialRender, (o) => {
        o || (r.value.tolgee = a());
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
}, pa = 2e3, ma = /* @__PURE__ */ K({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Be(), a = Z("idle");
    let s, o = !1;
    const u = D(() => n.disabled || n.text === ""), l = D(() => !n.label), c = D(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = D(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(w) {
      a.value = w, clearTimeout(s), s = setTimeout(() => a.value = "idle", pa);
    }
    async function v() {
      var w;
      if (!u.value) {
        try {
          if (!((w = navigator.clipboard) != null && w.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (b) {
          if (o) return;
          f("failed"), i("error", b);
          return;
        }
        o || (f("copied"), i("copied"));
      }
    }
    return lt(() => {
      o = !0, clearTimeout(s);
    }), (w, b) => (y(), k("button", {
      type: "button",
      class: te([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": l.value }
      ]),
      disabled: u.value,
      "aria-label": l.value ? F(r)("copy") : void 0,
      onClick: v
    }, [
      W(F(ge), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: U(() => [
          ue(G(d.value), 1)
        ]),
        _: 1
      }),
      l.value ? V("", !0) : (y(), k("span", ha, [
        (y(!0), k(ie, null, le(c.value, (L, m) => (y(), k("span", {
          key: m,
          class: te([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": m === a.value }
          ])
        }, G(L), 3))), 128))
      ])),
      H("span", ga, G(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, fa));
  }
}), qn = /* @__PURE__ */ ne(ma, [["__scopeId", "data-v-cca9e044"]]), va = { class: "gs-code-block__header" }, ba = {
  key: 0,
  class: "gs-code-block__title"
}, _a = { class: "gs-code-block__pre" }, ya = /* @__PURE__ */ K({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Be();
    return (i, r) => (y(), k("div", {
      class: te(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      H("div", va, [
        t.title ? (y(), k("span", ba, G(t.title), 1)) : V("", !0),
        W(qn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: F(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      H("pre", _a, [
        H("code", null, G(t.code), 1)
      ])
    ], 2));
  }
}), Ea = /* @__PURE__ */ ne(ya, [["__scopeId", "data-v-0e5a9a88"]]), wa = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], xa = {
  key: 0,
  class: "gs-color-picker-label"
}, Ta = /* @__PURE__ */ K({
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
    const n = e, i = t, { t: r } = Be(), a = D(() => n.placeholder ?? r.value("select_a_color")), s = D(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), o = D(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = D(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), l = Z(!1);
    function c() {
      n.disabled || (l.value = !0);
    }
    function d(f) {
      var v;
      i("update:modelValue", ""), (v = f.currentTarget.closest(".gs-color-picker")) == null || v.focus();
    }
    return (f, v) => (y(), Q(F(Zt), {
      modelValue: l.value,
      "onUpdate:modelValue": v[3] || (v[3] = (w) => l.value = w),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: U(({ props: w }) => [
        H("div", be({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, w, {
          onClick: v[1] || (v[1] = xe(() => {
          }, ["stop"])),
          onKeydown: [
            He(xe(c, ["prevent"]), ["enter"]),
            He(xe(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (y(), k("label", xa, G(e.label), 1)) : V("", !0),
          W(F(Ui), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (b) => i("update:modelValue", b))
          }, ut({
            prepend: U(() => [
              H("div", {
                style: he({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: U(() => [
                W(F(ge), {
                  "aria-label": F(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: xe(d, ["stop"]),
                  onKeydown: [
                    He(xe(d, ["prevent", "stop"]), ["enter"]),
                    He(xe(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, wa)
      ]),
      default: U(() => [
        W(F(Di), null, {
          default: U(() => [
            W(F($i), { class: "pa-0" }, {
              default: U(() => [
                W(F(Mi), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": v[2] || (v[2] = (w) => i("update:modelValue", w))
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
}), Ca = /* @__PURE__ */ ne(Ta, [["__scopeId", "data-v-3fb49d05"]]), Na = {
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
}, Da = /* @__PURE__ */ K({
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
    const n = e, i = t, r = kn(), { t: a } = Be(), s = (h) => n.presets.some((N) => N.value === h), o = Z(n.modelValue > 0 && !s(n.modelValue)), u = D(() => n.otherLabel ?? a.value("amount_picker_other")), l = D(() => n.emptyText ?? a.value("amount_picker_empty")), c = D(() => !o.value && n.modelValue > 0 && !!r.result), d = D(() => !o.value && n.modelValue <= 0);
    function f(h) {
      return !o.value && h.value === n.modelValue;
    }
    function v(h) {
      if (n.disabled) return;
      const N = f(h);
      o.value = !1, g = !1;
      const S = N ? 0 : h.value;
      i("update:model-value", S), S > 0 && i("select", { source: "preset", value: S });
    }
    const w = Z(null), b = Z(n.modelValue > 0 ? String(n.modelValue) : ""), L = Z(null), m = (h) => {
      const N = h === "" ? 0 : Number(h);
      return Number.isNaN(N) ? 0 : N;
    }, x = D(() => n.rules), p = D(() => m(b.value));
    Ae(
      () => n.modelValue,
      (h) => {
        !o.value && h > 0 && !s(h) && (o.value = !0), !(o.value && document.activeElement === w.value) && m(b.value) !== h && (b.value = h > 0 ? String(h) : "");
      }
    );
    async function E() {
      var h;
      if (!n.disabled) {
        if (g = !1, o.value) {
          o.value = !1, b.value = "", i("update:model-value", 0);
          return;
        }
        o.value = !0, i("update:model-value", n.modelValue), await Ve(), (h = w.value) == null || h.focus();
      }
    }
    function A(h) {
      if (n.disabled) return;
      const N = h.target.value;
      b.value = N, g = !0, i("update:model-value", Math.max(m(N), 0));
    }
    let g = !1, T = !1;
    async function C(h) {
      var B;
      if (n.disabled || !g) return;
      const N = m(h.target.value);
      if (N <= 0) return;
      const S = await ((B = L.value) == null ? void 0 : B.validate());
      S != null && S.length || (g = !1, i("select", { source: "custom", value: N }));
    }
    function O() {
      T = document.activeElement === w.value;
    }
    function P(h) {
      if (T) {
        T = !1;
        return;
      }
      C(h);
    }
    function M(h) {
      document.activeElement === w.value && h.preventDefault();
    }
    return (h, N) => (y(), k("div", {
      class: te(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || h.$slots["label-aside"] ? (y(), k("div", Na, [
        e.label ? (y(), k("span", La, G(e.label), 1)) : V("", !0),
        Y(h.$slots, "label-aside", {}, void 0, !0)
      ])) : V("", !0),
      H("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: he({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: O
      }, [
        (y(!0), k(ie, null, le(e.presets, (S) => (y(), k("button", {
          key: S.value,
          type: "button",
          class: te([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": f(S) }
          ]),
          "aria-pressed": f(S),
          disabled: e.disabled,
          onClick: (B) => v(S)
        }, [
          H("span", null, G(S.label), 1),
          Y(h.$slots, "option", {
            preset: S,
            selected: f(S)
          }, void 0, !0)
        ], 10, Sa))), 128)),
        H("button", {
          type: "button",
          class: te(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": u.value,
          disabled: e.disabled,
          onClick: E
        }, [
          W(F(ge), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          H("span", null, G(u.value), 1)
        ], 10, ka)
      ], 44, Aa),
      c.value ? (y(), k("div", Oa, [
        Y(h.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (y(), k("div", Pa, [
        Y(h.$slots, "empty", {}, () => [
          ue(G(l.value), 1)
        ], !0)
      ])) : o.value ? (y(), Q(F(Gi), {
        key: 3,
        ref_key: "field",
        ref: L,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: x.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: U(({ messagesId: S, isValid: B }) => [
          H("div", Ba, [
            H("input", {
              ref_key: "input",
              ref: w,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: b.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel ?? e.label,
              "aria-invalid": B.value === !1 ? !0 : void 0,
              "aria-describedby": B.value === !1 ? S.value : void 0,
              onInput: A,
              onKeydown: He(xe(C, ["prevent"]), ["enter"]),
              onBlur: P,
              onWheel: M
            }, null, 40, Ia),
            e.unitLabel ? (y(), k("span", Ha, G(e.unitLabel), 1)) : V("", !0),
            h.$slots["field-aside"] ? (y(), k("div", Ra, [
              Y(h.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : V("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : V("", !0)
    ], 2));
  }
}), $a = /* @__PURE__ */ ne(Da, [["__scopeId", "data-v-04386c14"]]), Ma = ["src", "alt"], Ua = { class: "gs-media-card__title-row" }, Ga = {
  key: 0,
  class: "gs-media-card__title-action"
}, Fa = {
  key: 1,
  class: "gs-media-card__media-extra"
}, Va = {
  key: 0,
  class: "gs-media-card__body"
}, ja = {
  key: 0,
  class: "gs-media-card__footer"
}, za = /* @__PURE__ */ K({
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
      class: te(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      H("div", {
        class: "gs-media-card__band",
        style: he({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (y(), k("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Ma)) : V("", !0),
        H("div", Ua, [
          (y(), Q(ze(e.titleTag), { class: "gs-media-card__title" }, {
            default: U(() => [
              ue(G(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (y(), k("div", Ga, [
            Y(t.$slots, "title-action", {}, void 0, !0)
          ])) : V("", !0)
        ]),
        t.$slots["media-extra"] ? (y(), k("div", Fa, [
          Y(t.$slots, "media-extra", {}, void 0, !0)
        ])) : V("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (y(), k("div", Va, [
        Y(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (y(), k("div", ja, [
          Y(t.$slots, "footer", {}, void 0, !0)
        ])) : V("", !0)
      ])) : V("", !0)
    ], 2));
  }
}), qa = /* @__PURE__ */ ne(za, [["__scopeId", "data-v-a78d424a"]]);
function it(e) {
  return (e ?? []).some((t) => t.type === ki ? !1 : t.type === Oi ? typeof t.children == "string" && t.children.trim() !== "" : t.type === ie ? it(t.children) : !0);
}
const rt = (e) => e.nodes ?? [];
rt.props = ["nodes"];
const Wa = { class: "gs-side-sheet__header" }, Xa = { class: "gs-side-sheet__heading" }, Za = ["id"], Ya = ["aria-label"], Ka = { class: "gs-side-sheet__body" }, Ja = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let It = null;
typeof document < "u" && document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    It = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null;
  },
  !0
);
const Qa = /* @__PURE__ */ K({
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
    const n = e, i = Z(n.modelValue), r = Z(!1);
    Ae(
      () => n.modelValue,
      (g) => {
        g && (i.value = !0, r.value = !1);
      }
    );
    const a = t, { t: s } = Be(), o = Pi(), u = Xt(), l = Z(null), c = () => ["gs-side-sheet", u.class, u.contentClass, u["content-class"]], d = (g) => g === "role" || g.startsWith("aria-"), f = () => Object.fromEntries(Object.entries(u).filter(([g]) => d(g))), v = () => {
      const g = ["class", "contentClass", "content-class"], T = Object.entries(u).filter(([C]) => !g.includes(C) && !d(C));
      return be(Object.fromEntries(T), { onKeydown: m });
    };
    let w = null;
    function b() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function L(g) {
      g || b();
    }
    function m(g) {
      g.key === "Escape" && (g.isComposing || g.keyCode === 229 || g.defaultPrevented) && g.stopPropagation();
    }
    function x() {
      const g = document.activeElement, T = !g || g === document.body ? It : g;
      if (It = null, !(T instanceof HTMLElement) || !T.isConnected) return null;
      const C = T.closest(".v-overlay"), O = C != null && C.classList.contains("v-menu") ? C.id : "";
      return (O ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (M) => M.getAttribute("aria-controls") === O
      ) : void 0) ?? T;
    }
    function p(g) {
      if (typeof g.checkVisibility == "function" && !g.checkVisibility()) return !1;
      for (let T = g; T; T = T.parentElement)
        if (getComputedStyle(T).display === "none") return !1;
      return !0;
    }
    function E() {
      var O, P;
      const g = document.activeElement, T = !!(g != null && g.closest(".v-overlay")) && !g.closest(".v-overlay--active"), C = !g || g === document.body || !!((P = (O = l.value) == null ? void 0 : O.contentEl) != null && P.contains(g)) || T;
      w != null && w.isConnected && w !== document.body && p(w) && C && w.focus(), w = null;
    }
    Ae(
      () => n.modelValue,
      async (g) => {
        if (g) {
          w = x();
          return;
        }
        await Ve(), E();
      },
      { immediate: !0 }
    ), lt(() => Ve(E));
    const A = () => {
      r.value = n.keepContent && !n.modelValue, a("afterLeave");
    };
    return (g, T) => (y(), Q(F(Fi), be({
      ref_key: "dialog",
      ref: l,
      class: ["gs-side-sheet-root", { "gs-side-sheet-root--kept-closed": r.value }],
      "content-class": c(),
      "content-props": v(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      eager: e.keepContent && i.value,
      "aria-labelledby": e.title && !e.ariaLabel && !g.$slots.header ? F(o) : void 0,
      "aria-label": e.ariaLabel ?? (g.$slots.header ? e.title : void 0)
    }, f(), {
      "onUpdate:modelValue": L,
      onAfterEnter: T[0] || (T[0] = (C) => a("afterEnter")),
      onAfterLeave: A
    }), {
      default: U(() => {
        var C, O;
        return [
          H("div", Wa, [
            H("div", Xa, [
              Y(g.$slots, "header", { close: b }, () => [
                e.title ? (y(), k("h2", {
                  key: 0,
                  id: F(o),
                  class: "gs-side-sheet__title"
                }, G(e.title), 9, Za)) : V("", !0)
              ])
            ]),
            H("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || F(s)("close"),
              onClick: b
            }, [
              W(F(ge), { "aria-hidden": "true" }, {
                default: U(() => [...T[1] || (T[1] = [
                  ue("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Ya)
          ]),
          H("div", Ka, [
            Y(g.$slots, "default")
          ]),
          (y(!0), k(ie, null, le([(O = (C = g.$slots).footer) == null ? void 0 : O.call(C)], (P, M) => (y(), k(ie, { key: M }, [
            F(it)(P) ? (y(), k("div", Ja, [
              W(F(rt), { nodes: P }, null, 8, ["nodes"])
            ])) : V("", !0)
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
}, rs = /* @__PURE__ */ K({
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
        (y(!0), k(ie, null, le([(r = (i = t.$slots).illustration) == null ? void 0 : r.call(i)], (o, u) => (y(), k(ie, { key: u }, [
          F(it)(o) ? (y(), k("div", ts, [
            W(F(rt), { nodes: o }, null, 8, ["nodes"])
          ])) : V("", !0)
        ], 64))), 128)),
        (y(), Q(ze(e.titleTag), { class: "gs-empty-state__title" }, {
          default: U(() => [
            ue(G(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (y(), k("p", ns, G(e.text), 1)) : V("", !0),
        (y(!0), k(ie, null, le([(s = (a = t.$slots).actions) == null ? void 0 : s.call(a)], (o, u) => (y(), k(ie, { key: u }, [
          F(it)(o) ? (y(), k("div", is, [
            W(F(rt), { nodes: o }, null, 8, ["nodes"])
          ])) : V("", !0)
        ], 64))), 128))
      ]);
    };
  }
}), as = /* @__PURE__ */ ne(rs, [["__scopeId", "data-v-575197b5"]]), ss = { class: "gs-calendar__header" }, os = { class: "gs-calendar__body" }, ls = 10, us = 5, cs = /* @__PURE__ */ K({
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
    function r(h, N) {
      if (!h) return;
      const S = typeof h == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(h) : null, B = S ? new Date(+S[1], +S[2] - 1, +S[3]) : new Date(h);
      if (!Number.isNaN(B.getTime()))
        return N === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const a = D(() => r(n.min, "start")), s = D(() => r(n.max, "end")), o = D(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = D(() => {
      const [h] = o.value, N = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const S = [];
      for (const B = new Date(h); B <= N; B.setDate(B.getDate() + 1))
        S.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return S;
    });
    function l() {
      const h = o.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && h < a.value ? a.value : s.value && h > s.value ? s.value : h;
    }
    const c = Z(l().getMonth()), d = Z(l().getFullYear()), f = Z("days"), v = D(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), w = (/* @__PURE__ */ new Date()).getFullYear(), b = D(() => a.value ?? new Date(w - ls, 0, 1)), L = D(() => s.value ?? new Date(w + us, 11, 31)), m = D(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), x = D(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function p(h, N) {
      if (!n.allowedDates) return !0;
      for (const S = new Date(h); S <= N; S.setDate(S.getDate() + 1))
        if (n.allowedDates(new Date(S))) return !0;
      return !1;
    }
    const E = (h) => p(new Date(d.value, h, 1), new Date(d.value, h + 1, 0)), A = (h) => p(new Date(h, 0, 1), new Date(h, 11, 31));
    function g(h) {
      f.value = f.value === h ? "days" : h;
    }
    function T(h) {
      const N = new Date(d.value, c.value + h, 1);
      c.value = N.getMonth(), d.value = N.getFullYear();
    }
    function C(h) {
      c.value = h, f.value = "days";
    }
    function O(h) {
      d.value = h, f.value = "days";
    }
    function P(h) {
      h.stopPropagation();
    }
    function M(h) {
      const N = [].concat(h).map((B) => new Date(B));
      if (!n.range) {
        N[0] && i("update:modelValue", N[0]);
        return;
      }
      const [S] = o.value;
      if (!N.length && o.value.length === 1 && S) {
        const B = new Date(S.getFullYear(), S.getMonth(), S.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [S, B]);
      } else i("update:modelValue", N);
    }
    return (h, N) => (y(), Q(Ki, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: He(P, ["enter"])
    }, {
      default: U(() => [
        H("div", ss, [
          W(Xe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: N[0] || (N[0] = (S) => g("months"))
          }, {
            default: U(() => [
              ue(G(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Xe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: N[1] || (N[1] = (S) => g("years"))
          }, {
            default: U(() => [
              ue(G(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Yi),
          H("div", {
            class: te(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            W(Xe, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !m.value,
              onClick: N[2] || (N[2] = (S) => T(-1))
            }, null, 8, ["disabled"]),
            W(Xe, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !x.value,
              onClick: N[3] || (N[3] = (S) => T(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        H("div", os, [
          f.value === "months" ? (y(), Q(Wi, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": E,
            color: "green",
            "onUpdate:modelValue": C
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (y(), Q(Xi, {
            key: 1,
            "model-value": d.value,
            min: b.value,
            max: L.value,
            "allowed-years": A,
            color: "green",
            "onUpdate:modelValue": O
          }, null, 8, ["model-value", "min", "max"])) : (y(), Q(Zi, {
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
            "onUpdate:modelValue": M,
            "onUpdate:month": N[4] || (N[4] = (S) => c.value = S),
            "onUpdate:year": N[5] || (N[5] = (S) => d.value = S)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Wn = /* @__PURE__ */ ne(cs, [["__scopeId", "data-v-8259688d"]]), ds = ["aria-busy"], fs = { class: "gs-filter__title" }, hs = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], gs = { class: "gs-filter__title" }, mn = 48, ps = /* @__PURE__ */ K({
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
    function r(p, E) {
      if (p.date) return c(p, E.currentTarget);
      p.value !== n.modelValue && i("update:modelValue", p.value);
    }
    const a = Z(null), s = Z(), o = Z(null), u = D(() => n.categories.some((p) => p.date)), l = D({
      get: () => !!a.value,
      set: (p) => {
        p || (a.value = null);
      }
    });
    function c(p, E) {
      s.value = E, o.value = p.value === n.modelValue ? n.date : null, a.value = p;
    }
    Ae(a, (p, E) => {
      var A, g;
      p || !E || (A = document.activeElement) != null && A.closest(".gs-filter__calendar") && ((g = s.value) == null || g.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const E = a.value;
      !E || !p || (o.value = p, !(E.date === "range" && (!Array.isArray(p) || p.length < 2)) && (i("update:date", p), E.value !== n.modelValue && i("update:modelValue", E.value), a.value = null));
    }
    const f = D(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = Z(null), w = Z(!1), b = Z(!1);
    function L() {
      const p = v.value;
      p && (w.value = p.scrollLeft > 1, b.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function m(p) {
      var C, O;
      const E = v.value, A = E == null ? void 0 : E.querySelector(".gs-filter__option--active");
      if (!E || !A) return;
      const g = A.offsetLeft, T = g + A.offsetWidth;
      g < E.scrollLeft ? (C = E.scrollTo) == null || C.call(E, { left: g - mn, behavior: p }) : T > E.scrollLeft + E.clientWidth && ((O = E.scrollTo) == null || O.call(E, { left: T + mn - E.clientWidth, behavior: p }));
    }
    let x;
    return Wt(() => {
      m("auto"), L(), typeof ResizeObserver < "u" && v.value && (x = new ResizeObserver(L), x.observe(v.value));
    }), lt(() => x == null ? void 0 : x.disconnect()), Ae(
      () => n.modelValue,
      () => m("smooth"),
      { flush: "post" }
    ), Ae(() => n.categories, L, { flush: "post" }), Ae(
      () => n.loading,
      () => {
        m("auto"), L();
      },
      { flush: "post" }
    ), (p, E) => (y(), k("div", {
      ref_key: "root",
      ref: v,
      class: te([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": w.value,
          "gs-filter--fade-end": b.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: L
    }, [
      e.loading ? (y(!0), k(ie, { key: 0 }, le(f.value, (A) => (y(), k("span", {
        key: A.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Y(p.$slots, "icon", {
          category: A,
          active: !1
        }, void 0, !0),
        H("span", fs, G(A.title), 1)
      ]))), 128)) : (y(!0), k(ie, { key: 1 }, le(e.categories, (A) => {
        var g;
        return y(), k("button", {
          key: A.value,
          type: "button",
          class: te([
            "gs-filter__option",
            { "gs-filter__option--active": A.value === e.modelValue }
          ]),
          style: he(
            A.activeColor ? { "--gs-filter-active-bg": A.activeColor } : void 0
          ),
          disabled: A.disabled,
          "aria-pressed": A.value === e.modelValue,
          "aria-haspopup": A.date ? "dialog" : void 0,
          "aria-expanded": A.date ? ((g = a.value) == null ? void 0 : g.value) === A.value : void 0,
          onClick: (T) => r(A, T)
        }, [
          Y(p.$slots, "icon", {
            category: A,
            active: A.value === e.modelValue
          }, () => [
            A.date ? (y(), Q(Yt, {
              key: 0,
              icon: A.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : V("", !0)
          ], !0),
          H("span", gs, G(A.title), 1)
        ], 14, hs);
      }), 128)),
      u.value ? (y(), Q(On, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": E[0] || (E[0] = (A) => l.value = A),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: U(() => {
          var A;
          return [
            W(Wn, {
              "model-value": o.value,
              range: ((A = a.value) == null ? void 0 : A.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : V("", !0)
    ], 42, ds));
  }
}), ms = /* @__PURE__ */ ne(ps, [["__scopeId", "data-v-44304118"]]), vs = K({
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
    (y(!0), k(ie, null, le(e.tabs, (s, o) => (y(), k("button", {
      key: o,
      class: te(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, G(s.label), 11, _s))), 128))
  ]);
}
const Es = /* @__PURE__ */ ne(vs, [["render", ys], ["__scopeId", "data-v-b020e60d"]]), ws = ["src"], xs = /* @__PURE__ */ K({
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
    const t = e, n = D(() => {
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
    }), i = D(() => {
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
    }), r = D(() => {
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
      style: he({
        backgroundColor: `${r.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: te(["gs-tag", { "gs-tag--pill": e.pill, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (y(), Q(Yt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: he({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (y(), k("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, ws)) : V("", !0),
      H("span", {
        style: he({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, G(e.label), 5)
    ], 6));
  }
}), Ts = /* @__PURE__ */ ne(xs, [["__scopeId", "data-v-93a54009"]]), Cs = /* @__PURE__ */ K({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (y(), Q(Ji, be({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ut({ _: 2 }, [
      le(t.$slots, (i, r) => ({
        name: r,
        fn: U((a) => [
          Y(t.$slots, r, Bi(Ii(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ns = /* @__PURE__ */ ne(Cs, [["__scopeId", "data-v-8b972813"]]), Ls = /* @__PURE__ */ K({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = D(() => {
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
      style: he({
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
}), As = /* @__PURE__ */ ne(Ls, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Re = 9e15, Oe = 1e9, Ht = "0123456789abcdef", at = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", st = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Rt = {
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
  minE: -Re,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Re,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Xn, Te, $ = !0, dt = "[DecimalError] ", ke = dt + "Invalid argument: ", Zn = dt + "Precision limit exceeded", Yn = dt + "crypto unavailable", Kn = "[object Decimal]", se = Math.floor, re = Math.pow, Ss = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ks = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Os = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Jn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ve = 1e7, R = 7, Ps = 9007199254740991, Bs = at.length - 1, Dt = st.length - 1, _ = { toStringTag: Kn };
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
  if (e.gt(t)) throw Error(ke + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
_.comparedTo = _.cmp = function(e) {
  var t, n, i, r, a = this, s = a.d, o = (e = new a.constructor(e)).d, u = a.s, l = e.s;
  if (!s || !o)
    return !u || !l ? NaN : u !== l ? u : s === o ? 0 : !s ^ u < 0 ? 1 : -1;
  if (!s[0] || !o[0]) return s[0] ? u : o[0] ? -l : 0;
  if (u !== l) return u;
  if (a.e !== e.e) return a.e > e.e ^ u < 0 ? 1 : -1;
  for (i = s.length, r = o.length, t = 0, n = i < r ? i : r; t < n; ++t)
    if (s[t] !== o[t]) return s[t] > o[t] ^ u < 0 ? 1 : -1;
  return i === r ? 0 : i > r ^ u < 0 ? 1 : -1;
};
_.cosine = _.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + R, i.rounding = 1, n = Is(i, ii(i, n)), i.precision = e, i.rounding = t, I(Te == 2 || Te == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
_.cubeRoot = _.cbrt = function() {
  var e, t, n, i, r, a, s, o, u, l, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for ($ = !1, a = c.s * re(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ae(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = re(n, 1 / 3), e = se((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (o = i, u = o.times(o).times(o), l = u.plus(c), i = J(l.plus(c).times(o), l.plus(u), s + 2, 1), ae(o.d).slice(0, s) === (n = ae(i.d)).slice(0, s))
      if (n = n.slice(s - 3, s + 1), n == "9999" || !r && n == "4999") {
        if (!r && (I(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          i = o;
          break;
        }
        s += 4, r = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (I(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return $ = !0, I(i, e, d.rounding, t);
};
_.decimalPlaces = _.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - se(this.e / R)) * R, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
_.dividedBy = _.div = function(e) {
  return J(this, new this.constructor(e));
};
_.dividedToIntegerBy = _.divToInt = function(e) {
  var t = this, n = t.constructor;
  return I(J(t, new n(e), 0, 1, 1), n.precision, n.rounding);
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
  var e, t, n, i, r, a = this, s = a.constructor, o = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return o;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / ht(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = De(s, 1, a.times(t), new s(1), !0);
  for (var u, l = e, c = new s(8); l--; )
    u = a.times(a), a = o.minus(u.times(c.minus(u.times(c))));
  return I(a, s.precision = n, s.rounding = i, !0);
};
_.hyperbolicSine = _.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = De(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / ht(5, e)), r = De(a, 2, r, r, !0);
    for (var s, o = new a(5), u = new a(16), l = new a(20); e--; )
      s = r.times(r), r = r.times(o.plus(s.times(u.times(s).plus(l))));
  }
  return a.precision = t, a.rounding = n, I(r, t, n, !0);
};
_.hyperbolicTangent = _.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, J(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
_.inverseCosine = _.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? _e(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? _e(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
_.inverseHyperbolicCosine = _.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, $ = !1, n = n.times(n).minus(1).sqrt().plus(n), $ = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
_.inverseHyperbolicSine = _.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, $ = !1, n = n.times(n).plus(1).sqrt().plus(n), $ = !0, i.precision = e, i.rounding = t, n.ln());
};
_.inverseHyperbolicTangent = _.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? I(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = J(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
_.inverseSine = _.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = _e(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
_.inverseTangent = _.atan = function() {
  var e, t, n, i, r, a, s, o, u, l = this, c = l.constructor, d = c.precision, f = c.rounding;
  if (l.isFinite()) {
    if (l.isZero())
      return new c(l);
    if (l.abs().eq(1) && d + 4 <= Dt)
      return s = _e(c, d + 4, f).times(0.25), s.s = l.s, s;
  } else {
    if (!l.s) return new c(NaN);
    if (d + 4 <= Dt)
      return s = _e(c, d + 4, f).times(0.5), s.s = l.s, s;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / R + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
  for ($ = !1, t = Math.ceil(o / R), i = 1, u = l.times(l), s = new c(l), r = l; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), $ = !0, I(s, c.precision = d, c.rounding = f, !0);
};
_.isFinite = function() {
  return !!this.d;
};
_.isInteger = _.isInt = function() {
  return !!this.d && se(this.e / R) > this.d.length - 2;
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
  var t, n, i, r, a, s, o, u, l = this, c = l.constructor, d = c.precision, f = c.rounding, v = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = l.d, l.s < 0 || !n || !n[0] || l.eq(1))
    return new c(n && !n[0] ? -1 / 0 : l.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      a = !0;
    else {
      for (r = n[0]; r % 10 === 0; ) r /= 10;
      a = r !== 1;
    }
  if ($ = !1, o = d + v, s = Se(l, o), i = t ? ot(c, o + 10) : Se(e, o), u = J(s, i, o, 1), je(u.d, r = d, f))
    do
      if (o += 10, s = Se(l, o), i = t ? ot(c, o + 10) : Se(e, o), u = J(s, i, o, 1), !a) {
        +ae(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = I(u, d + 1, 0));
        break;
      }
    while (je(u.d, r += 10, f));
  return $ = !0, I(u, d, f);
};
_.minus = _.sub = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d, f, v = this, w = v.constructor;
  if (e = new w(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new w(NaN) : v.d ? e.s = -e.s : e = new w(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (l = v.d, f = e.d, o = w.precision, u = w.rounding, !l[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (l[0]) e = new w(v);
    else return new w(u === 3 ? -0 : 0);
    return $ ? I(e, o, u) : e;
  }
  if (n = se(e.e / R), c = se(v.e / R), l = l.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = l, a = -a, s = f.length) : (t = f, n = c, s = l.length), i = Math.max(Math.ceil(o / R), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = l.length, s = f.length, d = i < s, d && (s = i), i = 0; i < s; i++)
      if (l[i] != f[i]) {
        d = l[i] < f[i];
        break;
      }
    a = 0;
  }
  for (d && (t = l, l = f, f = t, e.s = -e.s), s = l.length, i = f.length - s; i > 0; --i) l[s++] = 0;
  for (i = f.length; i > a; ) {
    if (l[--i] < f[i]) {
      for (r = i; r && l[--r] === 0; ) l[r] = ve - 1;
      --l[r], l[i] += ve;
    }
    l[i] -= f[i];
  }
  for (; l[--s] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (e.d = l, e.e = ft(l, n), $ ? I(e, o, u) : e) : new w(u === 3 ? -0 : 0);
};
_.modulo = _.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? I(new i(n), i.precision, i.rounding) : ($ = !1, i.modulo == 9 ? (t = J(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = J(n, e, 0, i.modulo, 1), t = t.times(e), $ = !0, n.minus(t));
};
_.naturalExponential = _.exp = function() {
  return $t(this);
};
_.naturalLogarithm = _.ln = function() {
  return Se(this);
};
_.negated = _.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, I(e);
};
_.plus = _.add = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (l = d.d, c = e.d, o = f.precision, u = f.rounding, !l[0] || !c[0])
    return c[0] || (e = new f(d)), $ ? I(e, o, u) : e;
  if (a = se(d.e / R), i = se(e.e / R), l = l.slice(), r = a - i, r) {
    for (r < 0 ? (n = l, r = -r, s = c.length) : (n = c, i = a, s = l.length), a = Math.ceil(o / R), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = l.length, r = c.length, s - r < 0 && (r = s, n = c, c = l, l = n), t = 0; r; )
    t = (l[--r] = l[r] + c[r] + t) / ve | 0, l[r] %= ve;
  for (t && (l.unshift(t), ++i), s = l.length; l[--s] == 0; ) l.pop();
  return e.d = l, e.e = ft(l, i), $ ? I(e, o, u) : e;
};
_.precision = _.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ke + e);
  return n.d ? (t = Qn(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
_.round = function() {
  var e = this, t = e.constructor;
  return I(new t(e), e.e + 1, t.rounding);
};
_.sine = _.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + R, i.rounding = 1, n = Rs(i, ii(i, n)), i.precision = e, i.rounding = t, I(Te > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
_.squareRoot = _.sqrt = function() {
  var e, t, n, i, r, a, s = this, o = s.d, u = s.e, l = s.s, c = s.constructor;
  if (l !== 1 || !o || !o[0])
    return new c(!l || l < 0 && (!o || o[0]) ? NaN : o ? s : 1 / 0);
  for ($ = !1, l = Math.sqrt(+s), l == 0 || l == 1 / 0 ? (t = ae(o), (t.length + u) % 2 == 0 && (t += "0"), l = Math.sqrt(t), u = se((u + 1) / 2) - (u < 0 || u % 2), l == 1 / 0 ? t = "5e" + u : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(l.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(J(s, a, n + 2, 1)).times(0.5), ae(a.d).slice(0, n) === (t = ae(i.d)).slice(0, n))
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
  return $ = !0, I(i, u, c.rounding, e);
};
_.tangent = _.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = J(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, I(Te == 2 || Te == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
_.times = _.mul = function(e) {
  var t, n, i, r, a, s, o, u, l, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = se(c.e / R) + se(e.e / R), u = f.length, l = v.length, u < l && (a = f, f = v, v = a, s = u, u = l, l = s), a = [], s = u + l, i = s; i--; ) a.push(0);
  for (i = l; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      o = a[r] + v[i] * f[r - i - 1] + t, a[r--] = o % ve | 0, t = o / ve | 0;
    a[r] = (a[r] + t) % ve | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = ft(a, n), $ ? I(e, d.precision, d.rounding) : e;
};
_.toBinary = function(e, t) {
  return Kt(this, 2, e, t);
};
_.toDecimalPlaces = _.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (ce(e, 0, Oe), t === void 0 ? t = i.rounding : ce(t, 0, 8), I(n, e + n.e + 1, t));
};
_.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = ye(i, !0) : (ce(e, 0, Oe), t === void 0 ? t = r.rounding : ce(t, 0, 8), i = I(new r(i), e + 1, t), n = ye(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
_.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = ye(r) : (ce(e, 0, Oe), t === void 0 ? t = a.rounding : ce(t, 0, 8), i = I(new a(r), e + r.e + 1, t), n = ye(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
_.toFraction = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d, f, v = this, w = v.d, b = v.constructor;
  if (!w) return new b(v);
  if (l = n = new b(1), i = u = new b(0), t = new b(i), a = t.e = Qn(w) - v.e - 1, s = a % R, t.d[0] = re(10, s < 0 ? R + s : s), e == null)
    e = a > 0 ? t : l;
  else {
    if (o = new b(e), !o.isInt() || o.lt(l)) throw Error(ke + o);
    e = o.gt(t) ? a > 0 ? t : l : o;
  }
  for ($ = !1, o = new b(ae(w)), c = b.precision, b.precision = a = w.length * R * 2; d = J(o, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = l, l = u.plus(d.times(r)), u = r, r = t, t = o.minus(d.times(r)), o = r;
  return r = J(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(l)), n = n.plus(r.times(i)), u.s = l.s = v.s, f = J(l, i, a, 1).minus(v).abs().cmp(J(u, n, a, 1).minus(v).abs()) < 1 ? [l, i] : [u, n], b.precision = c, $ = !0, f;
};
_.toHexadecimal = _.toHex = function(e, t) {
  return Kt(this, 16, e, t);
};
_.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : ce(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? ($ = !1, n = J(n, e, 0, t, 1).times(e), $ = !0, I(n)) : (e.s = n.s, n = e), n;
};
_.toNumber = function() {
  return +this;
};
_.toOctal = function(e, t) {
  return Kt(this, 8, e, t);
};
_.toPower = _.pow = function(e) {
  var t, n, i, r, a, s, o = this, u = o.constructor, l = +(e = new u(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new u(re(+o, l));
  if (o = new u(o), o.eq(1)) return o;
  if (i = u.precision, a = u.rounding, e.eq(1)) return I(o, i, a);
  if (t = se(e.e / R), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Ps)
    return r = ei(u, o, n, i), e.s < 0 ? new u(1).div(r) : I(r, i, a);
  if (s = o.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = s, o;
  }
  return n = re(+o, l), t = n == 0 || !isFinite(n) ? se(l * (Math.log("0." + ae(o.d)) / Math.LN10 + o.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : ($ = !1, u.rounding = o.s = 1, n = Math.min(12, (t + "").length), r = $t(e.times(Se(o, i + n)), i), r.d && (r = I(r, i + 5, 1), je(r.d, i, a) && (t = i + 10, r = I($t(e.times(Se(o, t + n)), t), t + 5, 1), +ae(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = I(r, i + 1, 0)))), r.s = s, $ = !0, u.rounding = a, I(r, i, a));
};
_.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = ye(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (ce(e, 1, Oe), t === void 0 ? t = r.rounding : ce(t, 0, 8), i = I(new r(i), e, t), n = ye(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
_.toSignificantDigits = _.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (ce(e, 1, Oe), t === void 0 ? t = i.rounding : ce(t, 0, 8)), I(new i(n), e, t);
};
_.toString = function() {
  var e = this, t = e.constructor, n = ye(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
_.truncated = _.trunc = function() {
  return I(new this.constructor(this), this.e + 1, 1);
};
_.valueOf = _.toJSON = function() {
  var e = this, t = e.constructor, n = ye(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ae(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = R - i.length, n && (a += Le(n)), a += i;
    s = e[t], i = s + "", n = R - i.length, n && (a += Le(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function ce(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(ke + e);
}
function je(e, t, n, i) {
  var r, a, s, o;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += R, r = 0) : (r = Math.ceil((t + 1) / R), t %= R), a = re(10, R - t), o = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), s = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : s = (n < 4 && o + 1 == a || n > 3 && o + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == re(10, t - 2) - 1 || (o == a / 2 || o == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), s = (i || n < 4) && o == 9999 || !i && n > 3 && o == 4999) : s = ((i || n < 4) && o + 1 == a || !i && n > 3 && o + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == re(10, t - 3) - 1, s;
}
function Je(e, t, n) {
  for (var i, r = [0], a, s = 0, o = e.length; s < o; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += Ht.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function Is(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / ht(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = De(e, 1, t.times(r), new e(1));
  for (var a = n; a--; ) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var J = /* @__PURE__ */ function() {
  function e(i, r, a) {
    var s, o = 0, u = i.length;
    for (i = i.slice(); u--; )
      s = i[u] * r + o, i[u] = s % a | 0, o = s / a | 0;
    return o && i.unshift(o), i;
  }
  function t(i, r, a, s) {
    var o, u;
    if (a != s)
      u = a > s ? 1 : -1;
    else
      for (o = u = 0; o < a; o++)
        if (i[o] != r[o]) {
          u = i[o] > r[o] ? 1 : -1;
          break;
        }
    return u;
  }
  function n(i, r, a, s) {
    for (var o = 0; a--; )
      i[a] -= o, o = i[a] < r[a] ? 1 : 0, i[a] = o * s + i[a] - r[a];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, r, a, s, o, u) {
    var l, c, d, f, v, w, b, L, m, x, p, E, A, g, T, C, O, P, M, h, N = i.constructor, S = i.s == r.s ? 1 : -1, B = i.d, j = r.d;
    if (!B || !B[0] || !j || !j[0])
      return new N(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (B ? j && B[0] == j[0] : !j) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !j ? S * 0 : S / 0
        )
      );
    for (u ? (v = 1, c = i.e - r.e) : (u = ve, v = R, c = se(i.e / v) - se(r.e / v)), M = j.length, O = B.length, m = new N(S), x = m.d = [], d = 0; j[d] == (B[d] || 0); d++) ;
    if (j[d] > (B[d] || 0) && c--, a == null ? (g = a = N.precision, s = N.rounding) : o ? g = a + (i.e - r.e) + 1 : g = a, g < 0)
      x.push(1), w = !0;
    else {
      if (g = g / v + 2 | 0, d = 0, M == 1) {
        for (f = 0, j = j[0], g++; (d < O || f) && g--; d++)
          T = f * u + (B[d] || 0), x[d] = T / j | 0, f = T % j | 0;
        w = f || d < O;
      } else {
        for (f = u / (j[0] + 1) | 0, f > 1 && (j = e(j, f, u), B = e(B, f, u), M = j.length, O = B.length), C = M, p = B.slice(0, M), E = p.length; E < M; ) p[E++] = 0;
        h = j.slice(), h.unshift(0), P = j[0], j[1] >= u / 2 && ++P;
        do
          f = 0, l = t(j, p, M, E), l < 0 ? (A = p[0], M != E && (A = A * u + (p[1] || 0)), f = A / P | 0, f > 1 ? (f >= u && (f = u - 1), b = e(j, f, u), L = b.length, E = p.length, l = t(b, p, L, E), l == 1 && (f--, n(b, M < L ? h : j, L, u))) : (f == 0 && (l = f = 1), b = j.slice()), L = b.length, L < E && b.unshift(0), n(p, b, E, u), l == -1 && (E = p.length, l = t(j, p, M, E), l < 1 && (f++, n(p, M < E ? h : j, E, u))), E = p.length) : l === 0 && (f++, p = [0]), x[d++] = f, l && p[0] ? p[E++] = B[C] || 0 : (p = [B[C]], E = 1);
        while ((C++ < O || p[0] !== void 0) && g--);
        w = p[0] !== void 0;
      }
      x[0] || x.shift();
    }
    if (v == 1)
      m.e = c, Xn = w;
    else {
      for (d = 1, f = x[0]; f >= 10; f /= 10) d++;
      m.e = d + c * v - 1, I(m, o ? a + m.e + 1 : a, s, w);
    }
    return m;
  };
}();
function I(e, t, n, i) {
  var r, a, s, o, u, l, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, o = d[0]; o >= 10; o /= 10) r++;
    if (a = t - r, a < 0)
      a += R, s = t, c = d[f = 0], u = c / re(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / R), o = d.length, f >= o)
      if (i) {
        for (; o++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= R, s = a - R + 1;
      } else
        break e;
    else {
      for (c = o = d[f], r = 1; o >= 10; o /= 10) r++;
      a %= R, s = a - R + r, u = s < 0 ? 0 : c / re(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % re(10, r - s - 1)), l = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / re(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, l ? (t -= e.e + 1, d[0] = re(10, (R - t % R) % R), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = re(10, R - a), d[f] = s > 0 ? (c / re(10, r - s) % re(10, s) | 0) * o : 0), l)
      for (; ; )
        if (f == 0) {
          for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
          for (s = d[0] += o, o = 1; s >= 10; s /= 10) o++;
          a != o && (e.e++, d[0] == ve && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != ve) break;
          d[f--] = 0, o = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return $ && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function ye(e, t, n) {
  if (!e.isFinite()) return ni(e);
  var i, r = e.e, a = ae(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Le(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Le(-r - 1) + a, n && (i = n - s) > 0 && (a += Le(i))) : r >= s ? (a += Le(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Le(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Le(i))), a;
}
function ft(e, t) {
  var n = e[0];
  for (t *= R; n >= 10; n /= 10) t++;
  return t;
}
function ot(e, t, n) {
  if (t > Bs)
    throw $ = !0, n && (e.precision = n), Error(Zn);
  return I(new e(at), t, 1, !0);
}
function _e(e, t, n) {
  if (t > Dt) throw Error(Zn);
  return I(new e(st), t, n, !0);
}
function Qn(e) {
  var t = e.length - 1, n = t * R + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Le(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ei(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / R + 4);
  for ($ = !1; ; ) {
    if (n % 2 && (a = a.times(t), bn(a.d, s) && (r = !0)), n = se(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), bn(t.d, s);
  }
  return $ = !0, a;
}
function vn(e) {
  return e.d[e.d.length - 1] & 1;
}
function ti(e, t, n) {
  for (var i, r, a = new e(t[0]), s = 0; ++s < t.length; ) {
    if (r = new e(t[s]), !r.s) {
      a = r;
      break;
    }
    i = a.cmp(r), (i === n || i === 0 && a.s === n) && (a = r);
  }
  return a;
}
function $t(e, t) {
  var n, i, r, a, s, o, u, l = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, w = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? ($ = !1, u = w) : u = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (i = Math.log(re(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = I(a.times(e), u, 1), n = n.times(++c), o = s.plus(J(a, n, u, 1)), ae(o.d).slice(0, u) === ae(s.d).slice(0, u)) {
      for (r = d; r--; ) s = I(s.times(s), u, 1);
      if (t == null)
        if (l < 3 && je(s.d, u - i, v, l))
          f.precision = u += 10, n = a = o = new f(1), c = 0, l++;
        else
          return I(s, f.precision = w, v, $ = !0);
      else
        return f.precision = w, s;
    }
    s = o;
  }
}
function Se(e, t) {
  var n, i, r, a, s, o, u, l, c, d, f, v = 1, w = 10, b = e, L = b.d, m = b.constructor, x = m.rounding, p = m.precision;
  if (b.s < 0 || !L || !L[0] || !b.e && L[0] == 1 && L.length == 1)
    return new m(L && !L[0] ? -1 / 0 : b.s != 1 ? NaN : L ? 0 : b);
  if (t == null ? ($ = !1, c = p) : c = t, m.precision = c += w, n = ae(L), i = n.charAt(0), Math.abs(a = b.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      b = b.times(e), n = ae(b.d), i = n.charAt(0), v++;
    a = b.e, i > 1 ? (b = new m("0." + n), a++) : b = new m(i + "." + n.slice(1));
  } else
    return l = ot(m, c + 2, p).times(a + ""), b = Se(new m(i + "." + n.slice(1)), c - w).plus(l), m.precision = p, t == null ? I(b, p, x, $ = !0) : b;
  for (d = b, u = s = b = J(b.minus(1), b.plus(1), c, 1), f = I(b.times(b), c, 1), r = 3; ; ) {
    if (s = I(s.times(f), c, 1), l = u.plus(J(s, new m(r), c, 1)), ae(l.d).slice(0, c) === ae(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(ot(m, c + 2, p).times(a + ""))), u = J(u, new m(v), c, 1), t == null)
        if (je(u.d, c - w, x, o))
          m.precision = c += w, l = s = b = J(d.minus(1), d.plus(1), c, 1), f = I(b.times(b), c, 1), r = o = 1;
        else
          return I(u, m.precision = p, x, $ = !0);
      else
        return m.precision = p, u;
    u = l, r += 2;
  }
}
function ni(e) {
  return String(e.s * e.s / 0);
}
function Qe(e, t) {
  var n, i, r;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (r = t.length; t.charCodeAt(r - 1) === 48; --r) ;
  if (t = t.slice(i, r), t) {
    if (r -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % R, n < 0 && (i += R), i < r) {
      for (i && e.d.push(+t.slice(0, i)), r -= R; i < r; ) e.d.push(+t.slice(i, i += R));
      t = t.slice(i), i = R - t.length;
    } else
      i -= r;
    for (; i--; ) t += "0";
    e.d.push(+t), $ && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Hs(e, t) {
  var n, i, r, a, s, o, u, l, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Jn.test(t)) return Qe(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (ks.test(t))
    n = 16, t = t.toLowerCase();
  else if (Ss.test(t))
    n = 2;
  else if (Os.test(t))
    n = 8;
  else
    throw Error(ke + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), o = t.length, a = o - a, r = ei(i, new i(n), a, a * 2)), l = Je(t, n, ve), c = l.length - 1, a = c; l[a] === 0; --a) l.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = ft(l, c), e.d = l, $ = !1, s && (e = J(e, r, o * 4)), u && (e = e.times(Math.abs(u) < 54 ? re(2, u) : qe.pow(2, u))), $ = !0, e);
}
function Rs(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : De(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / ht(5, n)), t = De(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), o = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(o))));
  return t;
}
function De(e, t, n, i, r) {
  var a, s, o, u, l = e.precision, c = Math.ceil(l / R);
  for ($ = !1, u = n.times(n), o = new e(i); ; ) {
    if (s = J(o.times(u), new e(t++ * t++), l, 1), o = r ? i.plus(s) : i.minus(s), i = J(s.times(u), new e(t++ * t++), l, 1), s = o.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === o.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = o, o = i, i = s, s = a;
  }
  return $ = !0, s.d.length = c + 1, s;
}
function ht(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function ii(e, t) {
  var n, i = t.s < 0, r = _e(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return Te = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    Te = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return Te = vn(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    Te = vn(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function Kt(e, t, n, i) {
  var r, a, s, o, u, l, c, d, f, v = e.constructor, w = n !== void 0;
  if (w ? (ce(n, 1, Oe), i === void 0 ? i = v.rounding : ce(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = ni(e);
  else {
    for (c = ye(e), s = c.indexOf("."), w ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - s, f.d = Je(ye(f), 10, r), f.e = f.d.length), d = Je(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = w ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new v(e), e.d = d, e.e = a, e = J(e, f, n, i, 0, r), d = e.d, a = e.e, l = Xn), s = d[n], o = r / 2, l = l || d[n + 1] !== void 0, l = i < 4 ? (s !== void 0 || l) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > o || s === o && (i === 4 || l || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, l)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += Ht.charAt(d[s]);
      if (w) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = Je(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += Ht.charAt(d[s]);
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
function bn(e, t) {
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
function Gs(e) {
  return new this(e).asin();
}
function Fs(e) {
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
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = _e(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? _e(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = _e(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(J(e, t, a, 1)), t = _e(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(J(e, t, a, 1)), n;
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
  if (!e || typeof e != "object") throw Error(dt + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    Oe,
    "rounding",
    0,
    8,
    "toExpNeg",
    -Re,
    0,
    "toExpPos",
    0,
    Re,
    "maxE",
    0,
    Re,
    "minE",
    -Re,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], r && (this[n] = Rt[n]), (i = e[n]) !== void 0)
      if (se(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(ke + n + ": " + i);
  if (n = "crypto", r && (this[n] = Rt[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Yn);
      else
        this[n] = !1;
    else
      throw Error(ke + n + ": " + i);
  return this;
}
function Ys(e) {
  return new this(e).cos();
}
function Ks(e) {
  return new this(e).cosh();
}
function ri(e) {
  var t, n, i;
  function r(a) {
    var s, o, u, l = this;
    if (!(l instanceof r)) return new r(a);
    if (l.constructor = r, _n(a)) {
      l.s = a.s, $ ? !a.d || a.e > r.maxE ? (l.e = NaN, l.d = null) : a.e < r.minE ? (l.e = 0, l.d = [0]) : (l.e = a.e, l.d = a.d.slice()) : (l.e = a.e, l.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        l.s = 1 / a < 0 ? -1 : 1, l.e = 0, l.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, l.s = -1) : l.s = 1, a === ~~a && a < 1e7) {
        for (s = 0, o = a; o >= 10; o /= 10) s++;
        $ ? s > r.maxE ? (l.e = NaN, l.d = null) : s < r.minE ? (l.e = 0, l.d = [0]) : (l.e = s, l.d = [a]) : (l.e = s, l.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (l.s = NaN), l.e = NaN, l.d = null;
        return;
      }
      return Qe(l, a.toString());
    }
    if (u === "string")
      return (o = a.charCodeAt(0)) === 45 ? (a = a.slice(1), l.s = -1) : (o === 43 && (a = a.slice(1)), l.s = 1), Jn.test(a) ? Qe(l, a) : Hs(l, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, l.s = -1) : l.s = 1, Qe(l, a.toString());
    throw Error(ke + a);
  }
  if (r.prototype = _, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Zs, r.clone = ri, r.isDecimal = _n, r.abs = Ds, r.acos = $s, r.acosh = Ms, r.add = Us, r.asin = Gs, r.asinh = Fs, r.atan = Vs, r.atanh = js, r.atan2 = zs, r.cbrt = qs, r.ceil = Ws, r.clamp = Xs, r.cos = Ys, r.cosh = Ks, r.div = Js, r.exp = Qs, r.floor = eo, r.hypot = to, r.ln = no, r.log = io, r.log10 = ao, r.log2 = ro, r.max = so, r.min = oo, r.mod = lo, r.mul = uo, r.pow = co, r.random = fo, r.round = ho, r.sign = go, r.sin = po, r.sinh = mo, r.sqrt = vo, r.sub = bo, r.sum = _o, r.tan = yo, r.tanh = Eo, r.trunc = wo, e === void 0 && (e = {}), e && e.defaults !== !0)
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
  for ($ = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return $ = !0, new this(1 / 0);
      n = t;
    }
  return $ = !0, n.sqrt();
}
function _n(e) {
  return e instanceof qe || e && e.toStringTag === Kn || !1;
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
  return ti(this, arguments, -1);
}
function oo() {
  return ti(this, arguments, 1);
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
  var t, n, i, r, a = 0, s = new this(1), o = [];
  if (e === void 0 ? e = this.precision : ce(e, 1, Oe), i = Math.ceil(e / R), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); a < i; )
        r = t[a], r >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : o[a++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); a < i; )
        r = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (o.push(r % 1e7), a += 4);
      a = i / 4;
    } else
      throw Error(Yn);
  else for (; a < i; ) o[a++] = Math.random() * 1e7 | 0;
  for (i = o[--a], e %= R, i && e && (r = re(10, R - e), o[a] = (i / r | 0) * r); o[a] === 0; a--) o.pop();
  if (a < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= R) o.shift();
    for (i = 1, r = o[0]; r >= 10; r /= 10) i++;
    i < R && (n -= R - i);
  }
  return s.e = n, s.d = o, s;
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
  for ($ = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return $ = !0, I(n, this.precision, this.rounding);
}
function yo(e) {
  return new this(e).tan();
}
function Eo(e) {
  return new this(e).tanh();
}
function wo(e) {
  return I(e = new this(e), e.e + 1, 1);
}
_[Symbol.for("nodejs.util.inspect.custom")] = _.toString;
_[Symbol.toStringTag] = "Decimal";
var qe = _.constructor = ri(Rt);
at = new qe(at);
st = new qe(st);
var Mt = function(e, t) {
  return Mt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Mt(e, t);
};
function gt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Mt(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var X = function() {
  return X = Object.assign || function(t) {
    for (var n, i = 1, r = arguments.length; i < r; i++) {
      n = arguments[i];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, X.apply(this, arguments);
};
function xo(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
function xt(e, t, n) {
  if (arguments.length === 2) for (var i = 0, r = t.length, a; i < r; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function Tt(e, t) {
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
function ai(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function si(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function No(e, t) {
  var n = e.length === 1 ? Co : ai;
  return si(e, this, n, t.cache.create(), t.serializer);
}
function Lo(e, t) {
  return si(e, this, ai, t.cache.create(), t.serializer);
}
var Ao = function() {
  return JSON.stringify(arguments);
};
function Jt() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
Jt.prototype.get = function(e) {
  return this.cache[e];
};
Jt.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var So = {
  create: function() {
    return new Jt();
  }
}, Ct = {
  variadic: Lo
}, z;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(z || (z = {}));
var ee;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ee || (ee = {}));
var $e;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})($e || ($e = {}));
function yn(e) {
  return e.type === ee.literal;
}
function ko(e) {
  return e.type === ee.argument;
}
function oi(e) {
  return e.type === ee.number;
}
function li(e) {
  return e.type === ee.date;
}
function ui(e) {
  return e.type === ee.time;
}
function ci(e) {
  return e.type === ee.select;
}
function di(e) {
  return e.type === ee.plural;
}
function Oo(e) {
  return e.type === ee.pound;
}
function fi(e) {
  return e.type === ee.tag;
}
function hi(e) {
  return !!(e && typeof e == "object" && e.type === $e.number);
}
function Ut(e) {
  return !!(e && typeof e == "object" && e.type === $e.dateTime);
}
var gi = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Po = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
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
    for (var o = s[0], u = s.slice(1), l = 0, c = u; l < c.length; l++) {
      var d = c[l];
      if (d.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: o, options: u });
  }
  return n;
}
function Ro(e) {
  return e.replace(/^(.*?)-/, "");
}
var En = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, pi = /^(@+)?(\+|#+)?[rs]?$/g, Do = /(\*)(0+)|(#+)(0+)|(0+)/g, mi = /^(0+)$/;
function wn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(pi, function(n, i, r) {
    return typeof r != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : r === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof r == "string" ? r.length : 0)), "";
  }), t;
}
function vi(e) {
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
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !mi.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function xn(e) {
  var t = {}, n = vi(e);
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
        t = X(X(X({}, t), { notation: "scientific" }), r.options.reduce(function(u, l) {
          return X(X({}, u), xn(l));
        }, {}));
        continue;
      case "engineering":
        t = X(X(X({}, t), { notation: "engineering" }), r.options.reduce(function(u, l) {
          return X(X({}, u), xn(l));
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
        r.options[0].replace(Do, function(u, l, c, d, f, v) {
          if (l)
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
    if (mi.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (En.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(En, function(u, l, c, d, f, v) {
        return c === "*" ? t.minimumFractionDigits = l.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && v ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + v.length) : (t.minimumFractionDigits = l.length, t.maximumFractionDigits = l.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = X(X({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = X(X({}, t), wn(a)));
      continue;
    }
    if (pi.test(r.stem)) {
      t = X(X({}, t), wn(r.stem));
      continue;
    }
    var s = vi(r.stem);
    s && (t = X(X({}, t), s));
    var o = $o(r.stem);
    o && (t = X(X({}, t), o));
  }
  return t;
}
var Ze = {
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
      var s = 1 + (a & 1), o = a < 2 ? 1 : 3 + (a >> 1), u = "a", l = Go(t);
      for ((l == "H" || l == "k") && (o = 0); o-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = l + n;
    } else r === "J" ? n += "H" : n += r;
  }
  return n;
}
function Go(e) {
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
  var r = Ze[i || ""] || Ze[n || ""] || Ze["".concat(n, "-001")] || Ze["001"];
  return r[0];
}
var Nt, Fo = new RegExp("^".concat(gi.source, "*")), Vo = new RegExp("".concat(gi.source, "*$"));
function q(e, t) {
  return { start: e, end: t };
}
var jo = !!String.prototype.startsWith && "_a".startsWith("a", 1), zo = !!String.fromCodePoint, qo = !!Object.fromEntries, Wo = !!String.prototype.codePointAt, Xo = !!String.prototype.trimStart, Zo = !!String.prototype.trimEnd, Yo = !!Number.isSafeInteger, Ko = Yo ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Gt = !0;
try {
  var Jo = _i("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Gt = ((Nt = Jo.exec("a")) === null || Nt === void 0 ? void 0 : Nt[0]) === "a";
} catch {
  Gt = !1;
}
var Tn = jo ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Ft = zo ? String.fromCodePoint : (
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
), Cn = (
  // native
  qo ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], o = a[1];
        n[s] = o;
      }
      return n;
    }
  )
), bi = Wo ? (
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
    return t.replace(Fo, "");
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
function _i(e, t) {
  return new RegExp(e, t);
}
var Vt;
if (Gt) {
  var Nn = _i("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Vt = function(t, n) {
    var i;
    Nn.lastIndex = n;
    var r = Nn.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Vt = function(t, n) {
    for (var i = []; ; ) {
      var r = bi(t, n);
      if (r === void 0 || yi(r) || rl(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return Ft.apply(void 0, i);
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
            var o = this.clonePosition();
            this.bump(), r.push({
              type: ee.pound,
              location: q(o, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(z.UNMATCHED_CLOSING_TAG, q(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && jt(this.peek() || 0)) {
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
            type: ee.literal,
            value: "<".concat(r, "/>"),
            location: q(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var s = a.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !jt(this.char()))
            return this.error(z.INVALID_TAG, q(o, this.clonePosition()));
          var u = this.clonePosition(), l = this.parseTagName();
          return r !== l ? this.error(z.UNMATCHED_CLOSING_TAG, q(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ee.tag,
              value: r,
              children: s,
              location: q(i, this.clonePosition())
            },
            err: null
          } : this.error(z.INVALID_TAG, q(o, this.clonePosition())));
        } else
          return this.error(z.UNCLOSED_TAG, q(i, this.clonePosition()));
      } else
        return this.error(z.INVALID_TAG, q(i, this.clonePosition()));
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
        var o = this.tryParseLeftAngleBracket();
        if (o) {
          r += o;
          continue;
        }
        break;
      }
      var u = q(i, this.clonePosition());
      return {
        val: { type: ee.literal, value: r, location: u },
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
      return Ft.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), Ft(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, q(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(z.EMPTY_ARGUMENT, q(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r)
        return this.error(z.MALFORMED_ARGUMENT, q(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, q(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: ee.argument,
              // value does not include the opening and closing braces.
              value: r,
              location: q(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, q(i, this.clonePosition())) : this.parseArgumentOptions(t, n, r, i);
        default:
          return this.error(z.MALFORMED_ARGUMENT, q(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = Vt(this.message, n), r = n + i.length;
      this.bumpTo(r);
      var a = this.clonePosition(), s = q(t, a);
      return { value: i, location: s };
    }, e.prototype.parseArgumentOptions = function(t, n, i, r) {
      var a, s = this.clonePosition(), o = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (o) {
        case "":
          return this.error(z.EXPECT_ARGUMENT_TYPE, q(s, u));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var l = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var c = this.clonePosition(), d = this.parseSimpleArgStyleIfPossible();
            if (d.err)
              return d;
            var f = el(d.val);
            if (f.length === 0)
              return this.error(z.EXPECT_ARGUMENT_STYLE, q(this.clonePosition(), this.clonePosition()));
            var v = q(c, this.clonePosition());
            l = { style: f, styleLocation: v };
          }
          var w = this.tryParseArgumentClose(r);
          if (w.err)
            return w;
          var b = q(r, this.clonePosition());
          if (l && Tn(l == null ? void 0 : l.style, "::", 0)) {
            var L = Qo(l.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(L, l.styleLocation);
              return d.err ? d : {
                val: { type: ee.number, value: i, location: b, style: d.val },
                err: null
              };
            } else {
              if (L.length === 0)
                return this.error(z.EXPECT_DATE_TIME_SKELETON, b);
              var m = L;
              this.locale && (m = Uo(L, this.locale));
              var f = {
                type: $e.dateTime,
                pattern: m,
                location: l.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Bo(m) : {}
              }, x = o === "date" ? ee.date : ee.time;
              return {
                val: { type: x, value: i, location: b, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? ee.number : o === "date" ? ee.date : ee.time,
              value: i,
              location: b,
              style: (a = l == null ? void 0 : l.style) !== null && a !== void 0 ? a : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var p = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(z.EXPECT_SELECT_ARGUMENT_OPTIONS, q(p, X({}, p)));
          this.bumpSpace();
          var E = this.parseIdentifierIfPossible(), A = 0;
          if (o !== "select" && E.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(z.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, q(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(z.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, z.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), E = this.parseIdentifierIfPossible(), A = d.val;
          }
          var g = this.tryParsePluralOrSelectOptions(t, o, n, E);
          if (g.err)
            return g;
          var w = this.tryParseArgumentClose(r);
          if (w.err)
            return w;
          var T = q(r, this.clonePosition());
          return o === "select" ? {
            val: {
              type: ee.select,
              value: i,
              options: Cn(g.val),
              location: T
            },
            err: null
          } : {
            val: {
              type: ee.plural,
              value: i,
              options: Cn(g.val),
              offset: A,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: T
            },
            err: null
          };
        }
        default:
          return this.error(z.INVALID_ARGUMENT_TYPE, q(s, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, q(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var r = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(z.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, q(r, this.clonePosition()));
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
        return this.error(z.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: $e.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Mo(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, r) {
      for (var a, s = !1, o = [], u = /* @__PURE__ */ new Set(), l = r.value, c = r.location; ; ) {
        if (l.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(z.EXPECT_PLURAL_ARGUMENT_SELECTOR, z.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = q(d, this.clonePosition()), l = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(l))
          return this.error(n === "select" ? z.DUPLICATE_SELECT_ARGUMENT_SELECTOR : z.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        l === "other" && (s = !0), this.bumpSpace();
        var v = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? z.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : z.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, q(this.clonePosition(), this.clonePosition()));
        var w = this.parseMessage(t + 1, n, i);
        if (w.err)
          return w;
        var b = this.tryParseArgumentClose(v);
        if (b.err)
          return b;
        o.push([
          l,
          {
            value: w.val,
            location: q(v, this.clonePosition())
          }
        ]), u.add(l), this.bumpSpace(), a = this.parseIdentifierIfPossible(), l = a.value, c = a.location;
      }
      return o.length === 0 ? this.error(n === "select" ? z.EXPECT_SELECT_ARGUMENT_SELECTOR : z.EXPECT_PLURAL_ARGUMENT_SELECTOR, q(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(z.MISSING_OTHER_CLAUSE, q(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var i = 1, r = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var a = !1, s = 0; !this.isEOF(); ) {
        var o = this.char();
        if (o >= 48 && o <= 57)
          a = !0, s = s * 10 + (o - 48), this.bump();
        else
          break;
      }
      var u = q(r, this.clonePosition());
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
      var n = bi(this.message, t);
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
      if (Tn(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && yi(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), i = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return i ?? null;
    }, e;
  }()
);
function jt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function nl(e) {
  return jt(e) || e === 47;
}
function il(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function yi(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function rl(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function zt(e) {
  e.forEach(function(t) {
    if (delete t.location, ci(t) || di(t))
      for (var n in t.options)
        delete t.options[n].location, zt(t.options[n].value);
    else oi(t) && hi(t.style) || (li(t) || ui(t)) && Ut(t.style) ? delete t.style.location : fi(t) && zt(t.children);
  });
}
function al(e, t) {
  t === void 0 && (t = {}), t = X({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new tl(e, t).parse();
  if (n.err) {
    var i = SyntaxError(z[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || zt(n.val), n.val;
}
var Me;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(Me || (Me = {}));
var pt = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i, r) {
      var a = e.call(this, n) || this;
      return a.code = i, a.originalMessage = r, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Ln = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), Me.INVALID_VALUE, a) || this;
    }
    return t;
  }(pt)
), sl = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), Me.INVALID_VALUE, r) || this;
    }
    return t;
  }(pt)
), ol = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), Me.MISSING_VALUE, i) || this;
    }
    return t;
  }(pt)
), oe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(oe || (oe = {}));
function ll(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== oe.literal || n.type !== oe.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function ul(e) {
  return typeof e == "function";
}
function et(e, t, n, i, r, a, s) {
  if (e.length === 1 && yn(e[0]))
    return [
      {
        type: oe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], u = 0, l = e; u < l.length; u++) {
    var c = l[u];
    if (yn(c)) {
      o.push({
        type: oe.literal,
        value: c.value
      });
      continue;
    }
    if (Oo(c)) {
      typeof a == "number" && o.push({
        type: oe.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new ol(d, s);
    var f = r[d];
    if (ko(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? oe.literal : oe.object,
        value: f
      });
      continue;
    }
    if (li(c)) {
      var v = typeof c.style == "string" ? i.date[c.style] : Ut(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: oe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (ui(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : Ut(c.style) ? c.style.parsedOptions : i.time.medium;
      o.push({
        type: oe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (oi(c)) {
      var v = typeof c.style == "string" ? i.number[c.style] : hi(c.style) ? c.style.parsedOptions : void 0;
      v && v.scale && (f = f * (v.scale || 1)), o.push({
        type: oe.literal,
        value: n.getNumberFormat(t, v).format(f)
      });
      continue;
    }
    if (fi(c)) {
      var w = c.children, b = c.value, L = r[b];
      if (!ul(L))
        throw new sl(b, "function", s);
      var m = et(w, t, n, i, r, a), x = L(m.map(function(A) {
        return A.value;
      }));
      Array.isArray(x) || (x = [x]), o.push.apply(o, x.map(function(A) {
        return {
          type: typeof A == "string" ? oe.literal : oe.object,
          value: A
        };
      }));
    }
    if (ci(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      o.push.apply(o, et(p.value, t, n, i, r));
      continue;
    }
    if (di(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new pt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, Me.MISSING_INTL_API, s);
        var E = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[E] || c.options.other;
      }
      if (!p)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      o.push.apply(o, et(p.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return ll(o);
}
function cl(e, t) {
  return t ? X(X(X({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = X(X({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function dl(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = cl(e[i], t[i]), n;
  }, X({}, e)) : e;
}
function Lt(e) {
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
    getNumberFormat: Tt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, xt([void 0], n, !1)))();
    }, {
      cache: Lt(e.number),
      strategy: Ct.variadic
    }),
    getDateTimeFormat: Tt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, xt([void 0], n, !1)))();
    }, {
      cache: Lt(e.dateTime),
      strategy: Ct.variadic
    }),
    getPluralRules: Tt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, xt([void 0], n, !1)))();
    }, {
      cache: Lt(e.pluralRules),
      strategy: Ct.variadic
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
        var l = a.formatToParts(u);
        if (l.length === 1)
          return l[0].value;
        var c = l.reduce(function(d, f) {
          return !d.length || f.type !== oe.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return et(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var o = xo(s, ["formatters"]);
        this.ast = e.__parse(t, X(X({}, o), { locale: this.resolvedLocale }));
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
    const o = !Object.values(s || {}).find((l) => typeof l == "function"), u = n(a);
    return new gl(r, u, void 0, {
      ignoreTag: o
    }).format(s);
  } });
}, ml = () => (e, t) => (t.setFinalFormatter(pl()), e), vl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, bl = "Set your own", _l = "Other", yl = "Pick an amount", El = "Close", wl = "Copy", xl = "Copied", Tl = "Copy failed", Cl = "Select a color", Nl = "Color picker", Ll = "Color picker for {label}", Al = "Open color picker. Current color: {color}", Sl = "Open color picker. No color selected", kl = "Clear color selection", Ol = {
  rules: vl,
  set_your_own: bl,
  amount_picker_other: _l,
  amount_picker_empty: yl,
  close: El,
  copy: wl,
  copied: xl,
  copy_failed: Tl,
  select_a_color: Cl,
  color_picker: Nl,
  color_picker_for: Ll,
  color_picker_open: Al,
  color_picker_open_empty: Sl,
  clear_color: kl
}, Pl = ["en"], Bl = [...Pl, "en-US"], Il = {
  en: Ol
}, Ei = ua().use(ca()).use(jr()).use(ml()), Hl = window.location.hostname.startsWith("deploy-preview");
Hl && Ei.use(la({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const pe = Ei.init({
  availableLanguages: [...Bl],
  language: "en",
  staticData: Il
}), Rl = (e) => e == null ? !0 : Number(e) >= 0 && new qe(Number(e)).modulo(0.01).toNumber() === 0, Dl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : pe.t("rules.positive_integer"), $l = (e = 240) => (t) => (t || "").length <= e || pe.t("rules.max_length", { limit: e }), Ml = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || pe.t("rules.min_length", { limit: e }), Ul = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || pe.t("rules.max_value", { limit: e }), Gl = (e = 0, t) => (n) => Number(n) >= e || t || pe.t("rules.min_value", { limit: e }), Fl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || pe.t("rules.url");
  }
  return !e || pe.t("rules.required");
}, Vl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, jl = (e) => !!e || pe.t("rules.required"), zl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || pe.t("rules.email"), ql = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Wl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || pe.t("form_hint_password_complexity"), Xl = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, Zl = (e) => (t) => (t == null ? void 0 : t.length) >= e || pe.t("rules.array_min_length", { limit: e }), wi = K({
  data() {
    return {
      rules: {
        arrayMinLength: Zl,
        domain: Vl,
        email: zl,
        emailName: ql,
        maxlength: $l,
        maxTwoDecimal: Rl,
        maxValue: Ul,
        minlength: Ml,
        minValue: Gl,
        password: Wl,
        positiveInteger: Dl,
        required: jl,
        unique: Xl,
        url: Fl
      }
    };
  }
}), Yl = K({
  name: "GsInput",
  mixins: [wi],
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
function Kl(e, t, n, i, r, a) {
  return y(), Q(Pn, be({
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
  }), ut({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: U(() => [
        Y(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const xi = /* @__PURE__ */ ne(Yl, [["render", Kl], ["__scopeId", "data-v-7750213e"]]), Jl = /* @__PURE__ */ K({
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
    const n = e, i = t, r = Z(!1), a = Z(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), o = D(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = s.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${s.format(new Date(c[c.length - 1]))}`;
    });
    function u(c) {
      r.value = c, a.value = null;
    }
    function l(c) {
      if (Array.isArray(c) && c.length < 2) {
        a.value = c;
        return;
      }
      i("update:modelValue", c), u(!1);
    }
    return (c, d) => (y(), Q(On, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: U(({ props: f }) => [
        W(Pn, be({ ...c.$attrs, ...f }, {
          "model-value": o.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => v || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: U(() => [
        W(Wn, {
          "model-value": a.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": l
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), Ql = { class: "gs-action-button__label" }, eu = { class: "gs-action-button__item-content" }, tu = { class: "gs-action-button__item-text" }, nu = { class: "gs-action-button__item-title" }, iu = { class: "gs-action-button__item-description" }, ru = /* @__PURE__ */ K({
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
    function a(o, u) {
      o.to && r && r.push(o.to), i("select", o, u);
    }
    return (o, u) => (y(), Q(F(Zt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: U(({ props: l }) => [
        W(F(zi), be(l, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: U(() => [
            W(F(ge), { size: "20" }, {
              default: U(() => [...u[0] || (u[0] = [
                ue("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: U(() => [
            W(F(ge), { size: "20" }, {
              default: U(() => [...u[1] || (u[1] = [
                ue("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: U(() => [
            H("span", Ql, G(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: U(() => [
        W(F(Vi), {
          class: "gs-action-button__menu",
          style: he(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: U(() => [
            (y(!0), k(ie, null, le(n.items, (l, c) => (y(), Q(F(ji), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(l, c)
            }, {
              default: U(() => [
                H("div", eu, [
                  W(F(ge), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: U(() => [
                      ue(G(l.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  H("div", tu, [
                    H("span", nu, G(l.title), 1),
                    H("span", iu, G(l.text), 1)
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
}), au = /* @__PURE__ */ ne(ru, [["__scopeId", "data-v-b5e0b226"]]), su = ["aria-disabled", "aria-label", "tabindex"], ou = /* @__PURE__ */ K({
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
    const n = e, i = t, r = D(() => [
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
    }, o = (u) => {
      u.key === " " && a(u);
    };
    return (u, l) => (y(), k("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: te(r.value),
      style: he({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      tabindex: e.disabled ? -1 : 0,
      role: "button",
      onClick: a,
      onKeydown: xe(s, ["self"]),
      onKeyup: xe(o, ["self"])
    }, [
      Y(u.$slots, "default", {}, void 0, !0)
    ], 46, su));
  }
}), qt = /* @__PURE__ */ ne(ou, [["__scopeId", "data-v-49ce8c1b"]]), lu = { class: "gs-tooltip" }, uu = { class: "gs-tooltip__popup" }, cu = /* @__PURE__ */ K({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = D(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = D(() => t.placement || "top");
    return (r, a) => (y(), k("div", lu, [
      W(Qi, {
        class: te([n.value]),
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
        activator: U(({ props: s }) => [
          r.$slots.activator ? Y(r.$slots, "activator", { props: s }, void 0, !0, 0) : (y(), k("div", be({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, s), [
            W(Yt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: U(() => [
          H("div", uu, G(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Ti = /* @__PURE__ */ ne(cu, [["__scopeId", "data-v-b04d7f8b"]]), du = ["aria-label", "disabled"], fu = ["aria-label"], hu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, gu = ["data-key", "onClick"], pu = { class: "gs-overflow-menu__text" }, mu = { class: "gs-overflow-menu__label" }, vu = {
  key: 0,
  class: "gs-overflow-menu__description"
}, bu = {
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, _u = 2e3, yu = /* @__PURE__ */ K({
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
    const n = e, i = t, { t: r } = Be(), a = Xt(), s = Z(!1), o = Z(null), u = () => {
      var C, O;
      return (O = (C = o.value) == null ? void 0 : C.activatorEl) == null ? void 0 : O.focus();
    }, l = Z(null), c = Z({}), d = Z(""), f = /* @__PURE__ */ new Map();
    let v = !1;
    const w = D(
      () => n.items.map((C, O) => {
        var P;
        return {
          item: C,
          divider: !!C.danger && O > 0 && !((P = n.items[O - 1]) != null && P.danger)
        };
      })
    ), b = () => {
      var C;
      return Array.from(((C = l.value) == null ? void 0 : C.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function L() {
      var O;
      const C = document.activeElement;
      return !C || C === document.body || !C.isConnected || !!((O = l.value) != null && O.contains(C));
    }
    function m(C) {
      if (s.value = C, C) {
        Ve(() => {
          var O;
          return (O = b()[0]) == null ? void 0 : O.focus();
        });
        return;
      }
      L() && u();
    }
    function x(C) {
      var h;
      const O = b();
      if (!O.length) return;
      const P = O.indexOf(document.activeElement);
      let M;
      switch (C.key) {
        case "ArrowDown":
          M = (P + 1) % O.length;
          break;
        case "ArrowUp":
          M = (P - 1 + O.length) % O.length;
          break;
        case "Home":
          M = 0;
          break;
        case "End":
          M = O.length - 1;
          break;
        default:
          return;
      }
      C.preventDefault(), (h = O[M]) == null || h.focus();
    }
    function p(C, O) {
      c.value = { ...c.value, [C]: O }, d.value = r.value(O === "copied" ? "copied" : "copy_failed"), clearTimeout(f.get(C)), f.set(
        C,
        setTimeout(() => {
          c.value = Object.fromEntries(
            Object.entries(c.value).filter(([P]) => P !== C)
          ), d.value = "";
        }, _u)
      );
    }
    async function E(C) {
      var O;
      try {
        if (!((O = navigator.clipboard) != null && O.writeText)) throw new Error("Clipboard API is not available");
        await navigator.clipboard.writeText(C.copyText ?? "");
      } catch (P) {
        if (v) return;
        p(C.key, "failed"), i("copy-error", C.key, P);
        return;
      }
      v || (p(C.key, "copied"), i("copied", C.key));
    }
    function A(C) {
      if (C.copyText !== void 0) {
        E(C);
        return;
      }
      s.value = !1, i("select", C.key), Ve(() => {
        L() && u();
      });
    }
    const g = (C) => {
      const O = c.value[C.key];
      return O === "copied" ? r.value("copied") : O === "failed" ? r.value("copy_failed") : C.label;
    }, T = (C) => {
      const O = c.value[C.key];
      return O === "copied" ? "mdi-check" : O === "failed" ? "mdi-alert-circle-outline" : C.icon;
    };
    return lt(() => {
      v = !0;
      for (const C of f.values()) clearTimeout(C);
    }), (C, O) => (y(), k(ie, null, [
      W(F(Zt), {
        ref_key: "menu",
        ref: o,
        "model-value": s.value,
        "close-on-content-click": !1,
        disabled: e.disabled,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": m
      }, {
        activator: U(({ props: P }) => [
          H("button", be({ type: "button" }, { ...P, ...F(a) }, {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": s.value }
            ],
            "aria-label": e.label,
            disabled: e.disabled
          }), [
            W(F(ge), {
              icon: e.icon,
              size: "22",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 16, du)
        ]),
        default: U(() => [
          H("div", {
            ref_key: "panel",
            ref: l,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: x
          }, [
            (y(!0), k(ie, null, le(w.value, ({ item: P, divider: M }) => (y(), k(ie, {
              key: P.key
            }, [
              M ? (y(), k("div", hu)) : V("", !0),
              H("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": P.key,
                class: te([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": P.danger,
                    [`gs-overflow-menu__item--${c.value[P.key]}`]: c.value[P.key]
                  }
                ]),
                onClick: (h) => A(P)
              }, [
                T(P) ? (y(), Q(F(ge), {
                  key: 0,
                  icon: T(P),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : V("", !0),
                H("span", pu, [
                  H("span", mu, G(g(P)), 1),
                  P.description ? (y(), k("span", vu, G(P.description), 1)) : V("", !0)
                ])
              ], 10, gu)
            ], 64))), 128))
          ], 40, fu)
        ]),
        _: 1
      }, 8, ["model-value", "disabled"]),
      H("span", bu, G(d.value), 1)
    ], 64));
  }
}), Eu = /* @__PURE__ */ ne(yu, [["__scopeId", "data-v-9598288c"]]), wu = {
  key: 0,
  class: "gs-list-item__leading"
}, xu = {
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Tu = { class: "gs-list-item__content" }, Cu = { class: "gs-list-item__heading" }, Nu = { class: "gs-list-item__title" }, Lu = {
  key: 0,
  class: "gs-list-item__meta"
}, Au = {
  key: 1,
  class: "gs-list-item__trailing"
}, Su = /* @__PURE__ */ K({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => (y(), k("div", {
      class: te(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
    }, [
      t.$slots.leading || e.icon ? (y(), k("div", wu, [
        Y(t.$slots, "leading", {}, () => [
          H("span", xu, [
            W(F(ge), {
              icon: e.icon,
              size: "22"
            }, null, 8, ["icon"])
          ])
        ], !0)
      ])) : V("", !0),
      H("div", Tu, [
        H("div", Cu, [
          H("span", Nu, [
            Y(t.$slots, "title", {}, () => [
              ue(G(e.title), 1)
            ], !0)
          ]),
          Y(t.$slots, "tag", {}, void 0, !0)
        ]),
        t.$slots.default ? (y(), k("div", Lu, [
          Y(t.$slots, "default", {}, void 0, !0)
        ])) : V("", !0)
      ]),
      t.$slots.trailing ? (y(), k("div", Au, [
        Y(t.$slots, "trailing", {}, void 0, !0)
      ])) : V("", !0)
    ], 2));
  }
}), ku = /* @__PURE__ */ ne(Su, [["__scopeId", "data-v-7556872f"]]), Ou = { class: "gs-preset-input" }, Pu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Bu = { class: "gs-preset-input__card-content" }, Iu = { class: "gs-preset-input__card-label" }, Hu = { class: "gs-preset-input__card-value" }, Ru = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Du = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, $u = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Mu = /* @__PURE__ */ K({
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
    const { t: n } = Be(), i = e, r = D(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = Z(!1);
    Wt(() => {
      a.value = i.modelValue ? r.value === -1 : !1;
    });
    const s = t;
    function o(c) {
      const d = typeof c == "number" ? c : Number(c);
      s("update:model-value", d);
    }
    function u(c) {
      a.value = !1, s("update:model-value", i.presets[c].value);
    }
    function l() {
      a.value = !0, s("update:model-value", 0);
    }
    return (c, d) => (y(), k("div", Ou, [
      H("div", Pu, [
        (y(!0), k(ie, null, le(i.presets, (f, v) => (y(), Q(qt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === v && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (w) => u(v)
        }, {
          default: U(() => [
            H("div", Bu, [
              H("div", Iu, [
                ue(G(f.label) + " ", 1),
                f.info ? (y(), Q(Ti, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : V("", !0)
              ]),
              H("div", Hu, G(i.prefix || "") + G(f.value) + G(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        W(qt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: l
        }, {
          default: U(() => [
            H("div", Ru, [
              H("div", Du, G(F(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (y(), k("div", $u, [
        W(xi, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, ut({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: U(() => [
              H("strong", null, G(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : V("", !0)
    ]));
  }
}), Uu = /* @__PURE__ */ ne(Mu, [["__scopeId", "data-v-4fa71879"]]), Gu = {
  key: 0,
  class: "simple-table__loading"
}, Fu = { class: "simple-table__header" }, Vu = ["aria-hidden"], ju = {
  key: 2,
  class: "simple-table__empty"
}, zu = /* @__PURE__ */ K({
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
    const n = e, i = t, r = D(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, o) => (y(), k("div", {
      class: te(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: he(r.value)
    }, [
      e.loading ? (y(), k("div", Gu, [
        (y(!0), k(ie, null, le(e.skeletonRowCount, (u) => (y(), Q(er, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (y(), k(ie, { key: 1 }, [
        H("div", Fu, [
          (y(!0), k(ie, null, le(e.columns, (u) => (y(), k("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, G(u.label), 9, Vu))), 128))
        ]),
        (y(!0), k(ie, null, le(e.items, (u) => (y(), Q(ze(e.rowsClickable ? "button" : "div"), be({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (l) => a(u)
        }), {
          default: U(() => [
            Y(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (y(), k("div", ju, [
        Y(s.$slots, "empty")
      ]))
    ], 6));
  }
}), qu = {
  key: 1,
  class: "gs-layout-card__description"
}, Wu = {
  key: 0,
  class: "gs-layout-card__actions"
}, Xu = {
  key: 1,
  class: "gs-layout-card__body"
}, Zu = {
  key: 2,
  class: "gs-layout-card__footer"
}, Yu = /* @__PURE__ */ K({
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
    const t = e, n = Xt(), i = kn(), r = D(() => [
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
    ]), a = D(() => {
      const s = { ...n };
      return delete s.class, s;
    });
    return (s, o) => (y(), k("section", be({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (y(), k("header", {
        key: 0,
        class: te([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        Y(s.$slots, "header", {}, () => [
          H("div", {
            class: te([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (y(), Q(ze(e.titleTag), {
              key: 0,
              class: te(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: U(() => [
                ue(G(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : V("", !0),
            e.description ? (y(), k("p", qu, G(e.description), 1)) : V("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (y(), k("div", Wu, [
          Y(s.$slots, "actions", {}, void 0, !0)
        ])) : V("", !0)
      ], 2)) : V("", !0),
      s.$slots.default ? (y(), k("div", Xu, [
        Y(s.$slots, "default", {}, void 0, !0)
      ])) : V("", !0),
      s.$slots.footer ? (y(), k("div", Zu, [
        Y(s.$slots, "footer", {}, void 0, !0)
      ])) : V("", !0)
    ], 16));
  }
}), Ku = /* @__PURE__ */ ne(Yu, [["__scopeId", "data-v-b9926a9d"]]);
function Ju(e) {
  e.use(da, { tolgee: pe });
}
const Qu = {
  GsButton: dr,
  GsAlertBar: lr,
  GsFilter: ms,
  GsMediaCard: qa,
  GsAmountPicker: $a,
  GsSideSheet: Qa,
  GsEmptyState: as,
  GsCopyButton: qn,
  GsCodeBlock: Ea,
  GsColorPicker: Ca,
  GsTabs: Es,
  GsTag: Ts,
  GsSelect: Ns,
  GsDivider: As,
  GsInput: xi,
  GsDateInput: Jl,
  RulesMixin: wi,
  GsActionButton: au,
  GsActionCard: qt,
  GsTooltip: Ti,
  GsOverflowMenu: Eu,
  GsListItem: ku,
  GsPresetInput: Uu,
  GsSimpleTable: zu,
  GsLayoutCard: Ku
}, gc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Ju(e);
    for (const [t, n] of Object.entries(Qu))
      e.component(t, n);
  }
};
export {
  au as GsActionButton,
  qt as GsActionCard,
  lr as GsAlertBar,
  $a as GsAmountPicker,
  dr as GsButton,
  Ea as GsCodeBlock,
  Ca as GsColorPicker,
  qn as GsCopyButton,
  Jl as GsDateInput,
  As as GsDivider,
  as as GsEmptyState,
  ms as GsFilter,
  xi as GsInput,
  Ku as GsLayoutCard,
  ku as GsListItem,
  qa as GsMediaCard,
  Eu as GsOverflowMenu,
  Uu as GsPresetInput,
  Ns as GsSelect,
  Qa as GsSideSheet,
  zu as GsSimpleTable,
  Es as GsTabs,
  Ts as GsTag,
  Ti as GsTooltip,
  wi as RulesMixin,
  gc as default
};
