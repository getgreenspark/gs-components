import { defineComponent as Y, computed as k, openBlock as x, createElementBlock as S, normalizeClass as te, createElementVNode as H, createVNode as W, unref as V, createCommentVNode as j, withDirectives as Ai, createBlock as K, resolveDynamicComponent as je, normalizeStyle as he, withCtx as D, createTextVNode as de, toDisplayString as $, renderSlot as Q, inject as Cn, onMounted as qt, ref as ee, onBeforeMount as Si, onUnmounted as Ln, watch as Oe, onBeforeUnmount as Wt, Fragment as re, renderList as le, mergeProps as be, withKeys as Ie, withModifiers as Pe, createSlots as ot, useSlots as An, nextTick as Ct, Comment as Bi, Text as Pi, useId as Oi, useAttrs as Sn, normalizeProps as ki, guardReactiveProps as Ii, getCurrentInstance as Hi } from "vue";
import { VIcon as xe, VProgressCircular as Ri, VMenu as Bn, VCard as Di, VCardText as Mi, VColorPicker as $i, VTextField as Ui, VInput as Fi, VDialog as Gi, VList as Vi, VListItem as ji, VBtn as zi } from "vuetify/components";
import { Ripple as qi } from "vuetify/directives";
import { VBtn as We } from "vuetify/components/VBtn";
import { VDatePickerMonths as Wi, VDatePickerYears as Xi, VDatePickerMonth as Zi } from "vuetify/components/VDatePicker";
import { VSpacer as Yi } from "vuetify/components/VGrid";
import { VSheet as Ki } from "vuetify/components/VSheet";
import { VIcon as Xt } from "vuetify/components/VIcon";
import { VMenu as Pn } from "vuetify/components/VMenu";
import { VSelect as Ji } from "vuetify/components/VSelect";
import { VTextField as On } from "vuetify/components/VTextField";
import { VTooltip as Qi } from "vuetify/components/VTooltip";
import { VSkeletonLoader as er } from "vuetify/components/VSkeletonLoader";
import { createVuetify as tr } from "vuetify";
import { mdi as nr, aliases as ir } from "vuetify/iconsets/mdi";
const rr = { class: "d-flex" }, ar = { class: "gs-alert-bar__content" }, sr = { class: "gs-alert-bar__icon" }, or = { class: "d-flex flex-column" }, lr = ["innerHTML"], ur = ["innerHTML"], cr = /* @__PURE__ */ Y({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = k(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, r) => (x(), S("div", {
      class: te(n.value),
      role: "alert"
    }, [
      H("div", rr, [
        H("div", ar, [
          H("div", sr, [
            W(V(xe), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          H("div", or, [
            e.title ? (x(), S("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, lr)) : j("", !0),
            H("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, ur)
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
}, dr = /* @__PURE__ */ ne(cr, [["__scopeId", "data-v-5fb92636"]]), fr = {
  key: 1,
  class: "text"
}, hr = /* @__PURE__ */ Y({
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
    const t = e, n = k(() => t.href ? "a" : t.tag || "button"), i = k(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = k(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = k(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (s, o) => Ai((x(), K(je(n.value), {
      class: te(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: he({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: D(() => [
        t.icon && !t.loading ? (x(), K(V(xe), {
          key: 0,
          class: "icon"
        }, {
          default: D(() => [
            de($(t.icon), 1)
          ]),
          _: 1
        })) : j("", !0),
        s.$slots.default ? (x(), S("span", fr, [
          Q(s.$slots, "default", {}, void 0, !0)
        ])) : j("", !0),
        t.loading ? (x(), K(V(Ri), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : j("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [qi, i.value]
    ]);
  }
}), gr = /* @__PURE__ */ ne(hr, [["__scopeId", "data-v-c9c252f8"]]);
var pr = Object.defineProperty, mr = Object.defineProperties, vr = Object.getOwnPropertyDescriptors, et = Object.getOwnPropertySymbols, kn = Object.prototype.hasOwnProperty, In = Object.prototype.propertyIsEnumerable, tn = (e, t, n) => t in e ? pr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, ke = (e, t) => {
  for (var n in t || (t = {}))
    kn.call(t, n) && tn(e, n, t[n]);
  if (et)
    for (var n of et(t))
      In.call(t, n) && tn(e, n, t[n]);
  return e;
}, br = (e, t) => mr(e, vr(t)), Hn = (e, t) => {
  var n = {};
  for (var i in e)
    kn.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && et)
    for (var i of et(e))
      t.indexOf(i) < 0 && In.call(e, i) && (n[i] = e[i]);
  return n;
}, nn;
function _r(e, t) {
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
function lt(e) {
  return !!(e && typeof e.then == "function");
}
function Ze(e, t) {
  return lt(e) ? Promise.resolve(e).then(t) : t(e);
}
function mt(e, t, n) {
  function i(r) {
    const a = t(r);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const r = n();
    return lt(r) ? r.catch(i) : r;
  } catch (r) {
    i(r);
  }
}
function rn(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function yr(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Rn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function pe(e) {
  return Rn(e) || [];
}
function Er(e, t) {
  return yr(t) ? pe(t == null ? void 0 : t[e]) : pe(t);
}
function Lt(e) {
  return Array.from(new Set(e));
}
function Dn(e) {
  return e && e.replace(/\/+$/, "");
}
function wr(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const xr = (e, t) => fetch(e, t);
function Tr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Mn = (e = xr) => (t, n) => {
  let i = Tr(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function ye(e) {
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
function Nr(e, t, n) {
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
        subscribeNs: (d) => (pe(d).forEach((f) => l.namespaces.add(f)), d === void 0 && l.namespaces.add(n()), c)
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
    onPendingLanguageChange: ye(i),
    onLanguageChange: ye(i),
    onLoadingChange: ye(i),
    onFetchingChange: ye(i),
    onInitialLoaded: ye(i),
    onRunningChange: ye(i),
    onCacheChange: ye(i),
    onUpdate: Nr(i, e, t),
    onPermanentChange: ye(i),
    onError: ye(i),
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
class an extends Error {
  constructor(t, n, i = !1) {
    const { language: r, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${r}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = i, this.name = "RecordFetchError", this.language = r, this.namespace = a;
  }
}
class Lr extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class sn extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const $n = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        $n(i).forEach((r, a) => {
          t.set(n + "." + a, r);
        });
        return;
      }
      t.set(n, i);
    }
  }), t;
}, Ge = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, Ee = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Ar(e, t, n, i, r, a, s) {
  const o = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let l = {}, c = 0;
  function d(v, L, p) {
    const E = Ee(v);
    u.set(E, {
      data: $n(L),
      version: p
    }), e.onCacheChange.emit(v);
  }
  async function f(v) {
    function L(h) {
      const _ = new an(v, h);
      throw e.onError.emit(_), console.error(_), _;
    }
    const p = t(v);
    if (lt(p)) {
      const h = await p.catch(L);
      if (h !== void 0)
        return h;
    }
    const E = l[Ee(v)];
    if (typeof E == "function")
      try {
        return await E();
      } catch (h) {
        L(h);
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
        const h = new an(v, E, !0);
        e.onError.emit(h), console.warn(h);
      }
    return p || (p = await f(v)), p;
  }
  const T = Object.freeze({
    addStaticData(v) {
      v && (l = Object.assign(Object.assign({}, l), v), Object.entries(v).forEach(([L, p]) => {
        if (typeof p != "function") {
          const E = Ge(L), h = u.get(L);
          (!h || h.version === 0) && d(E, p, 0);
        }
      }));
    },
    invalidate() {
      o.clear(), c += 1;
    },
    addRecord(v, L) {
      d(v, L, c);
    },
    exists(v, L = !1) {
      const p = u.get(Ee(v));
      return p && L ? p.version === c : !!p;
    },
    getRecord(v) {
      var L;
      return (L = u.get(Ee(i(v)))) === null || L === void 0 ? void 0 : L.data;
    },
    getTranslation(v, L) {
      var p;
      return (p = u.get(Ee(v))) === null || p === void 0 ? void 0 : p.data.get(L);
    },
    getTranslationNs(v, L, p) {
      var E;
      for (const h of v)
        for (const _ of L) {
          const w = (E = u.get(Ee({ language: _, namespace: h }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (w != null)
            return [h];
        }
      return Lt(v);
    },
    getTranslationFallback(v, L, p) {
      var E;
      for (const h of v)
        for (const _ of L) {
          const w = (E = u.get(Ee({ language: _, namespace: h }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (w != null)
            return w;
        }
    },
    changeTranslation(v, L, p) {
      var E;
      const h = (E = u.get(Ee(v))) === null || E === void 0 ? void 0 : E.data;
      h == null || h.set(L, p), e.onCacheChange.emit(Object.assign(Object.assign({}, v), { key: L }));
    },
    isFetching(v) {
      if (r())
        return !0;
      if (v === void 0)
        return o.size > 0;
      const L = pe(v);
      return !!Array.from(o.keys()).find((p) => L.includes(Ge(p).namespace));
    },
    isLoading(v, L) {
      const p = pe(L);
      return !!(r() || Array.from(o.keys()).find((E) => {
        const h = Ge(E);
        return (!p.length || p.includes(h.namespace)) && !T.exists({
          namespace: h.namespace,
          language: v
        });
      }));
    },
    async loadRecords(v, L) {
      const p = v.map((h) => {
        const _ = i(h), w = Ee(_), b = o.get(w);
        if (b)
          return {
            new: !1,
            promise: b,
            keyObject: _,
            cacheKey: w
          };
        const A = m(_, L) || Promise.resolve(void 0);
        return o.set(w, A), {
          new: !0,
          promise: A,
          keyObject: _,
          cacheKey: w
        };
      });
      a.notify(), s.notify();
      const E = await Promise.all(p.map((h) => h.promise));
      return p.forEach((h, _) => {
        const w = o.get(h.cacheKey) !== h.promise;
        if (h.new && !w) {
          o.delete(h.cacheKey);
          const b = E[_];
          b ? T.addRecord(h.keyObject, b) : T.getRecord(h.keyObject) || T.addRecord(h.keyObject, {});
        }
      }), a.notify(), s.notify(), p.map((h) => T.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([L, p]) => Object.assign(Object.assign({}, Ge(L)), { data: p.data }));
    }
  });
  return T;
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
const Sr = {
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
}, At = "invalid", Br = "https://app.tolgee.io", Pr = ({ key: e }) => e, Or = {
  defaultNs: "",
  observerOptions: Sr,
  observerType: "invisible",
  onFormatError: At,
  apiUrl: Br,
  fetch: Mn(),
  onTranslationMissing: Pr
}, St = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function on(e, t) {
  const n = St(Or, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Dn(n.apiUrl), e != null && e.fetch && (n.fetch = Mn(e.fetch)), {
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
  }, c = async ({ keysAndDefaults: g, target: N }) => {
    var C;
    const B = g.map(({ key: M, ns: ce, defaultValue: Te }) => ({
      key: M,
      defaultValue: Te,
      fallbackNamespaces: i(ce),
      namespace: r({ key: M, ns: ce })[0],
      translation: a({
        key: M,
        ns: ce
      })
    }));
    (C = l.ui) === null || C === void 0 || C.handleElementClick(B, N);
  }, d = (g, N) => {
    var C;
    return ((C = l.observer) === null || C === void 0 ? void 0 : C.findPositions(g, N)) || [];
  };
  function f(g) {
    const N = a({
      key: g.key,
      ns: g.ns
    });
    return z.formatTranslation(Object.assign(Object.assign({}, g), { translation: N, formatEnabled: !0 }));
  }
  function m() {
    return { fetch: t().fetch };
  }
  function T(g) {
    l.observer = g == null ? void 0 : g();
  }
  function v() {
    return !!l.observer;
  }
  function L(g) {
    g && l.formatters.push(g);
  }
  function p(g) {
    l.finalFormatter = g;
  }
  function E(g) {
    u.ui = g;
  }
  function h() {
    return !!u.ui;
  }
  function _(g) {
    l.languageStorage = g;
  }
  function w(g) {
    l.languageDetector = g;
  }
  function b() {
    return mt(o.onError, (g) => new sn("Tolgee: Failed to load language", g), () => {
      var g;
      return (g = l.languageStorage) === null || g === void 0 ? void 0 : g.getLanguage(m());
    });
  }
  function A() {
    if (!l.languageDetector)
      return;
    const g = n();
    return mt(o.onError, (N) => new Lr("Tolgee: Failed to detect language", N), () => {
      var N;
      return (N = l.languageDetector) === null || N === void 0 ? void 0 : N.getLanguage(Object.assign({ availableLanguages: g }, m()));
    });
  }
  function R(g) {
    g && l.backends.push(g);
  }
  function F(g) {
    l.devBackend = g;
  }
  function X(g, N) {
    const C = Object.freeze({
      setFinalFormatter: p,
      addFormatter: L,
      setObserver: T,
      hasObserver: v,
      setUi: E,
      hasUi: h,
      setDevBackend: F,
      addBackend: R,
      setLanguageDetector: w,
      setLanguageStorage: _
    });
    N(g, C);
  }
  const z = Object.freeze({
    addPlugin: X,
    findPositions: d,
    run() {
      var g, N;
      const { apiKey: C, apiUrl: B, projectId: M, observerOptions: ce, tagNewKeys: Te, filterTag: gt } = t();
      l.ui = (g = u.ui) === null || g === void 0 ? void 0 : g.call(u, {
        apiKey: C,
        apiUrl: B,
        projectId: M,
        highlight: z.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (Ue) => o.onPermanentChange.emit(Ue),
        tagNewKeys: Te,
        filterTag: gt
      }), (N = l.observer) === null || N === void 0 || N.run({
        mouseHighlight: !0,
        options: ce,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var g;
      l.ui = void 0, (g = l.observer) === null || g === void 0 || g.stop();
    },
    getLanguageStorage() {
      return l.languageStorage;
    },
    getInitialLanguage() {
      const g = n(), N = b();
      return Ze(N, (C) => (!g || g.includes(C)) && C ? C : A());
    },
    setStoredLanguage(g) {
      return mt(o.onError, (N) => new sn("Tolgee: Failed to store language", N), () => {
        var N;
        return (N = l.languageStorage) === null || N === void 0 ? void 0 : N.setLanguage(g, m());
      });
    },
    getDevBackend() {
      return l.devBackend;
    },
    getBackendRecord: async ({ language: g, namespace: N }) => {
      for (const C of l.backends) {
        const B = await C.getRecord(Object.assign({
          language: g,
          namespace: N
        }, m()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: g, namespace: N }) => {
      var C;
      const { apiKey: B, apiUrl: M, projectId: ce, filterTag: Te } = t();
      return (C = l.devBackend) === null || C === void 0 ? void 0 : C.getRecord(Object.assign({
        apiKey: B,
        apiUrl: M,
        projectId: ce,
        language: g,
        namespace: N,
        filterTag: Te
      }, m()));
    },
    getLanguageDetector() {
      return l.languageDetector;
    },
    retranslate() {
      var g;
      (g = l.observer) === null || g === void 0 || g.retranslate();
    },
    highlight: (g, N) => {
      var C, B;
      return ((B = (C = l.observer) === null || C === void 0 ? void 0 : C.highlight) === null || B === void 0 ? void 0 : B.call(C, g, N)) || { unhighlight() {
      } };
    },
    unwrap(g) {
      var N;
      return l.observer ? (N = l.observer) === null || N === void 0 ? void 0 : N.unwrap(g) : { text: g, keys: [] };
    },
    wrap(g) {
      var N;
      return l.observer ? (N = l.observer) === null || N === void 0 ? void 0 : N.wrap(g) : g.translation;
    },
    hasDevBackend() {
      return !!z.getDevBackend();
    },
    formatTranslation(g) {
      var N, { formatEnabled: C } = g, B = Un(g, ["formatEnabled"]);
      const { key: M, translation: ce, defaultValue: Te, noWrap: gt, params: Ue, ns: Ni, orEmpty: Ci } = B, Fe = ce ?? Te;
      let Kt = "";
      ce == null && (Kt = t().onTranslationMissing(B));
      let fe = Fe ?? (Ci ? "" : Kt);
      const qe = e(), Jt = C || !(!((N = l.observer) === null || N === void 0) && N.outputNotFormattable), Qt = (Be) => l.observer && !gt ? l.observer.wrap({
        key: M,
        translation: Be,
        defaultValue: Te,
        params: Ue,
        ns: Ni
      }) : Be;
      fe = Qt(fe);
      try {
        if (Fe && qe && Jt)
          for (const Be of l.formatters)
            fe = Be.format({
              translation: fe,
              language: qe,
              params: Ue
            });
        l.finalFormatter && Fe && qe && Jt && (fe = l.finalFormatter.format({
          translation: fe,
          language: qe,
          params: Ue
        }));
      } catch (Be) {
        console.error(Be);
        const Li = wr(Be) || At, pt = t().onFormatError, en = typeof pt;
        en === "string" ? fe = pt : en === "function" ? fe = pt(Li, B) : fe = At, fe = Qt(fe);
      }
      return fe;
    }
  });
  return z;
}
const ln = (e, t, n) => {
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
function Ir(e, t, n) {
  let i = on(), r;
  const a = Object.freeze({
    init(s) {
      i = on(s, i);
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
      pe(s).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 ? i.activeNamespaces.set(u, l + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(s) {
      pe(s).forEach((u) => {
        const l = i.activeNamespaces.get(u);
        l !== void 0 && l > 1 ? i.activeNamespaces.set(u, l - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return Lt([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...pe(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const o = s || a.getLanguage();
      return o ? Lt([
        o,
        ...Er(o, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return pe(i.initialOptions.fallbackNs);
    },
    getDefaultNs(s) {
      return s === void 0 ? i.initialOptions.defaultNs : s;
    },
    getAvailableLanguages() {
      if (i.initialOptions.availableLanguages)
        return i.initialOptions.availableLanguages;
      if (i.initialOptions.staticData) {
        const s = Object.keys(i.initialOptions.staticData).map((o) => Ge(o).language);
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
function Hr(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Un(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const tt = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Hr(i)), n)), n;
};
function Rr({ options: e }) {
  const t = Cr(u, l), n = ln(!1, () => s.isFetching(), t.onFetchingChange.emit), i = ln(!1, () => w.isLoading(), t.onLoadingChange.emit), r = Ir(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = kr(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, L, p, f, t), s = Ar(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && m(e);
  let o;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function l(b) {
    return r.getDefaultNs(b);
  }
  function c(b) {
    return [...pe(l(b)), ...u()];
  }
  function d(b) {
    return [
      ...pe(b ?? l()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(b, A, R) {
    const F = r.withDefaultNs(b), X = s.getTranslation(F, A);
    return s.changeTranslation(F, A, R), {
      revert() {
        s.changeTranslation(F, A, X);
      }
    };
  }
  function m(b) {
    r.init(b), s.addStaticData(r.getInitialOptions().staticData);
  }
  function T(b, A) {
    const R = r.getFallbackLangs(b), F = d(A), X = [];
    return R.forEach((z) => {
      F.forEach((g) => {
        s.exists({ language: z, namespace: g }, !0) || X.push({ language: z, namespace: g });
      });
    }), X;
  }
  function v(b, A) {
    const R = T(b, A);
    if (R.length)
      return Ze(w.loadRecords(R), () => {
      });
  }
  function L({ key: b, ns: A }) {
    const R = r.getFallbackLangs(), F = c(A ?? void 0);
    return s.getTranslationNs(F, R, b);
  }
  function p({ key: b, ns: A, language: R }) {
    const F = c(A ?? void 0), X = r.getFallbackLangs(R);
    return s.getTranslationFallback(F, X, b);
  }
  function E() {
    const b = Ze(h(), () => v());
    if (lt(b))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(b).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (r.getLanguage())
      return;
    const A = a.getInitialLanguage();
    return Ze(A, (R) => {
      const F = R || r.getInitialOptions().defaultLanguage;
      F && r.setLanguage(F);
    });
  }
  function _() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(rn("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(rn(["defaultLanguage", "language"]));
  }
  const w = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: m,
    getTranslation: p,
    changeTranslation: f,
    getTranslationNs: L,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: T,
    async changeLanguage(b) {
      r.getPendingLanguage() === b && r.getLanguage() === b || (r.setPendingLanguage(b), r.isRunning() && await v(b), b === r.getPendingLanguage() && (r.setLanguage(b), await a.setStoredLanguage(b)));
    },
    async addActiveNs(b, A) {
      A || r.addActiveNs(b), r.isRunning() && await v(void 0, b);
    },
    loadRecords(b) {
      return s.loadRecords(b, w.isDev());
    },
    async loadRecord(b) {
      return (await w.loadRecords([b]))[0];
    },
    isLoading(b) {
      return s.isLoading(r.getLanguage(), b);
    },
    isLoaded(b) {
      const A = r.getLanguage();
      if (!A)
        return !1;
      const R = r.getFallbackLangs(A), F = d(b), X = [];
      return R.forEach((z) => {
        F.forEach((g) => {
          s.exists({ language: z, namespace: g }) || X.push({ language: z, namespace: g });
        });
      }), X.length === 0;
    },
    t: (...b) => {
      const A = tt(...b), R = p(A);
      return a.formatTranslation(Object.assign(Object.assign({}, A), { translation: R }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return _(), r.isRunning() || (r.setRunning(!0), a.run(), o = E()), Promise.resolve(o);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return w;
}
function Dr(e) {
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
const Mr = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = St(e.options, n), t;
    },
    init(n) {
      const i = Dr(St(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Fn = 0, Bt = 1, $r = 2;
let Ur = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === Fn ? r = "Empty parameter" : t === Bt ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function un(e) {
  return /\s/.test(e);
}
const Ne = 0, Pt = 1, Ye = 2, vt = 3, bt = 4, Fr = /* @__PURE__ */ new Set([
  Ye,
  Pt,
  Ne
]), Ot = "'", Gr = /* @__PURE__ */ new Set(["{", "}", Ot]), Vr = (e) => /[0-9a-zA-Z_]/.test(e);
function jr(e) {
  let t = Ne, n = "", i = "", r = "";
  const a = [], s = [];
  let o = 0;
  function u(f) {
    throw new Ur(f, o, e);
  }
  const l = () => {
    a.push(n), n = "";
  }, c = () => {
    Vr(r) || u(Bt), i += r;
  }, d = () => {
    i === "" && u(Fn), s.push(i), i = "";
  };
  for (o = 0; o < e.length; o++)
    switch (r = e[o], t) {
      case Ne:
        r === Ot ? (n += r, t = Pt) : r === "{" ? (l(), t = vt) : (n += r, t = Ne);
        break;
      case Pt:
        Gr.has(r) ? (n = n.slice(0, -1) + r, t = Ye) : (n += r, t = Ne);
        break;
      case Ye:
        r === Ot ? t = Ne : (n += r, t = Ye);
        break;
      case vt:
        r === "}" ? (d(), t = Ne) : un(r) ? i !== "" && (d(), t = bt) : (c(), t = vt);
        break;
      case bt:
        r == "}" ? t = Ne : un(r) ? t = bt : u(Bt);
    }
  return Fr.has(t) || u($r), l(), [a, s];
}
function zr(e, t) {
  const [n, i] = jr(e), r = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const s = t == null ? void 0 : t[i[a - 1]];
    if (s === void 0)
      throw new Error(`Missing parameter "${i[a - 1]}" in "${e}"`);
    r.push(String(s)), r.push(n[a]);
  }
  return r.join("");
}
function qr() {
  return {
    format: ({ translation: e, params: t }) => zr(e, t)
  };
}
const Wr = () => (e, t) => (t.setFinalFormatter(qr()), e);
var _t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, cn = {};
(function(e) {
  function t(p, E) {
    var h;
    return p instanceof Buffer ? h = p : h = Buffer.from(p.buffer, p.byteOffset, p.byteLength), h.toString(E);
  }
  var n = function(p) {
    return Buffer.from(p);
  };
  function i(p) {
    for (var E = 0, h = Math.min(256 * 256, p.length + 1), _ = new Uint16Array(h), w = [], b = 0; ; ) {
      var A = E < p.length;
      if (!A || b >= h - 1) {
        var R = _.subarray(0, b), F = R;
        if (w.push(String.fromCharCode.apply(null, F)), !A)
          return w.join("");
        p = p.subarray(E), E = 0, b = 0;
      }
      var X = p[E++];
      if ((X & 128) === 0)
        _[b++] = X;
      else if ((X & 224) === 192) {
        var z = p[E++] & 63;
        _[b++] = (X & 31) << 6 | z;
      } else if ((X & 240) === 224) {
        var z = p[E++] & 63, g = p[E++] & 63;
        _[b++] = (X & 31) << 12 | z << 6 | g;
      } else if ((X & 248) === 240) {
        var z = p[E++] & 63, g = p[E++] & 63, N = p[E++] & 63, C = (X & 7) << 18 | z << 12 | g << 6 | N;
        C > 65535 && (C -= 65536, _[b++] = C >>> 10 & 1023 | 55296, C = 56320 | C & 1023), _[b++] = C;
      }
    }
  }
  function r(p) {
    for (var E = 0, h = p.length, _ = 0, w = Math.max(32, h + (h >>> 1) + 7), b = new Uint8Array(w >>> 3 << 3); E < h; ) {
      var A = p.charCodeAt(E++);
      if (A >= 55296 && A <= 56319) {
        if (E < h) {
          var R = p.charCodeAt(E);
          (R & 64512) === 56320 && (++E, A = ((A & 1023) << 10) + (R & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (_ + 4 > b.length) {
        w += 8, w *= 1 + E / p.length * 2, w = w >>> 3 << 3;
        var F = new Uint8Array(w);
        F.set(b), b = F;
      }
      if ((A & 4294967168) === 0) {
        b[_++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        b[_++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        b[_++] = A >>> 12 & 15 | 224, b[_++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        b[_++] = A >>> 18 & 7 | 240, b[_++] = A >>> 12 & 63 | 128, b[_++] = A >>> 6 & 63 | 128;
      else
        continue;
      b[_++] = A & 63 | 128;
    }
    return b.slice ? b.slice(0, _) : b.subarray(0, _);
  }
  var a = "Failed to ", s = function(p, E, h) {
    if (p)
      throw new Error("".concat(a).concat(E, ": the '").concat(h, "' option is unsupported."));
  }, o = typeof Buffer == "function" && Buffer.from, u = o ? n : r;
  function l() {
    this.encoding = "utf-8";
  }
  l.prototype.encode = function(p, E) {
    return s(E && E.stream, "encode", "stream"), u(p);
  };
  function c(p) {
    var E;
    try {
      var h = new Blob([p], { type: "text/plain;charset=UTF-8" });
      E = URL.createObjectURL(h);
      var _ = new XMLHttpRequest();
      return _.open("GET", E, !1), _.send(), _.responseText;
    } finally {
      E && URL.revokeObjectURL(E);
    }
  }
  var d = !o && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], m = i;
  o ? m = t : d && (m = function(p) {
    try {
      return c(p);
    } catch {
      return i(p);
    }
  });
  var T = "construct 'TextDecoder'", v = "".concat(a, " ").concat(T, ": the ");
  function L(p, E) {
    s(E && E.fatal, T, "fatal"), p = p || "utf-8";
    var h;
    if (o ? h = Buffer.isEncoding(p) : h = f.indexOf(p.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(v, " encoding label provided ('").concat(p, "') is invalid."));
    this.encoding = p, this.fatal = !1, this.ignoreBOM = !1;
  }
  L.prototype.decode = function(p, E) {
    s(E && E.stream, "decode", "stream");
    var h;
    return p instanceof Uint8Array ? h = p : p.buffer instanceof ArrayBuffer ? h = new Uint8Array(p.buffer) : h = new Uint8Array(p), m(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || l, e.TextDecoder = e.TextDecoder || L;
})(typeof window < "u" ? window : _t);
const Xr = /* @__PURE__ */ _r({
  __proto__: null,
  default: cn
}, [cn]);
(nn = console.assert) == null || nn.call(console, Xr);
function Zr(e, t) {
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
function Yr({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: r = 300
}) {
  let a = !1;
  const s = () => new Promise((u, l) => {
    const c = Zr(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(T, r);
    function f(v) {
      clearTimeout(d), m(), u(v);
    }
    function m() {
      c.unsubscribe();
    }
    function T() {
      m(), l();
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
function Kr() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: r } = Yr({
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
const Jr = "tolgee-in-context-tools.umd.min.js", Qr = "@tolgee/in-context-tools", ea = "InContextTools", ta = "https://cdn.jsdelivr.net/npm";
function na(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (r) => n(r.error)), document.head.appendChild(i);
  });
}
let yt = null;
function ia(e) {
  return yt || (yt = na(
    `${ta}/@tolgee/web@${e}/dist/${Jr}`
  ).then(() => window[Qr][ea])), yt;
}
const Gn = "__tolgee_apiKey", Vn = "__tolgee_apiUrl";
function dn() {
  const e = sessionStorage.getItem(Gn) || void 0, t = sessionStorage.getItem(Vn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function ra() {
  sessionStorage.removeItem(Gn), sessionStorage.removeItem(Vn);
}
function aa(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let jn = () => (e) => e;
const sa = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
sa() && (jn = () => (e) => {
  const t = Kr(), n = () => ({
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
    const a = await ia(
      "prerelease"
    );
    return (s) => {
      const o = dn();
      return s.addPlugin(a({ credentials: o })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && aa(() => {
      t.update(n()).catch(ra);
    });
  }), dn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const oa = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = Hn(r, ["signal"]);
  const o = new AbortController();
  return new Promise((u, l) => {
    const c = e(t, ke({ signal: o.signal }, s));
    let d = !1;
    function f(v) {
      !d && u(v), d = !0;
    }
    function m(v) {
      !d && l(v), d = !0;
    }
    function T() {
      const v = new Error(`TIMEOUT: ${t}`);
      o.abort(v), m(v);
    }
    if (a && a.addEventListener("abort", T), n !== void 0) {
      const v = setTimeout(T, n);
      c.finally(() => clearTimeout(v));
    }
    c.catch(m).then(f);
  });
};
function fn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const la = ({ namespace: e, language: t, prefix: n }) => e ? `${fn(n)}/${e}/${t}.json` : `${fn(n)}/${t}.json`;
function ua(e) {
  return e.json();
}
const hn = {
  prefix: "/i18n",
  getPath: la,
  getData: ua,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ca(e) {
  const t = br(ke(ke({}, hn), e), {
    headers: ke(ke({}, hn.headers), e == null ? void 0 : e.headers)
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
        const m = await oa(d, f, s, ke({
          headers: a
        }, u));
        if (!m.ok)
          throw new Error(`${m.url} ${m.status}`);
        return await r(m);
      } catch (m) {
        if (o)
          return;
        throw m;
      }
    }
  };
}
const da = (e) => (t, n) => (n.addBackend(ca(e)), t);
function fa() {
  return Mr().use(jn());
}
const ha = () => (e) => e;
Y({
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
    const t = Cn("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = k(() => t.value.tolgee);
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
    qt(() => {
      t.value.isInitialRender = !1;
    });
    const i = ee(!n.value.isLoaded());
    return Si(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), Ln(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const zn = (e) => {
  const t = Rn(e), n = Cn("tolgeeContext"), i = k(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = ee(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), Ln(() => {
    a == null || a.unsubscribe(), i.value.removeActiveNs(t);
  });
  const s = ee(!i.value.isLoaded(t)), o = (l) => {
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
Y({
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
const $e = (e) => {
  const { t, isLoading: n } = zn(e);
  return { t: k(() => (...r) => {
    const a = tt(...r);
    return t.value(a);
  }), isLoading: n };
}, ga = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const i = !!(t != null && t.enableSSR), r = ee({
      tolgee: n,
      isInitialRender: i
    });
    if (e.provide("tolgeeContext", r), i) {
      const a = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...o) => {
        const u = tt(...o);
        return n.t(Object.assign({}, u));
      } }), s = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...o) => {
        const u = tt(...o);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      r.value.tolgee = s(), Oe(() => r.value.isInitialRender, (o) => {
        o || (r.value.tolgee = a());
      });
    }
    r.value.tolgee.on("cache", () => {
      r.value.tolgee = Object.freeze(Object.assign({}, r.value.tolgee));
    }), e.config.globalProperties.$t = (...a) => r.value.tolgee.t(...a), e.config.globalProperties.$tolgee = r.value.tolgee;
  }
}, pa = ["disabled", "aria-label"], ma = {
  key: 0,
  class: "gs-copy-button__label"
}, va = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, ba = 2e3, _a = /* @__PURE__ */ Y({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = $e(), a = ee("idle");
    let s, o = !1;
    const u = k(() => n.disabled || n.text === ""), l = k(() => !n.label), c = k(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = k(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(T) {
      a.value = T, clearTimeout(s), s = setTimeout(() => a.value = "idle", ba);
    }
    async function m() {
      var T;
      if (!u.value) {
        try {
          if (!((T = navigator.clipboard) != null && T.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (v) {
          if (o) return;
          f("failed"), i("error", v);
          return;
        }
        o || (f("copied"), i("copied"));
      }
    }
    return Wt(() => {
      o = !0, clearTimeout(s);
    }), (T, v) => (x(), S("button", {
      type: "button",
      class: te([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": l.value }
      ]),
      disabled: u.value,
      "aria-label": l.value ? V(r)("copy") : void 0,
      onClick: m
    }, [
      W(V(xe), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: D(() => [
          de($(d.value), 1)
        ]),
        _: 1
      }),
      l.value ? j("", !0) : (x(), S("span", ma, [
        (x(!0), S(re, null, le(c.value, (L, p) => (x(), S("span", {
          key: p,
          class: te([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": p === a.value }
          ])
        }, $(L), 3))), 128))
      ])),
      H("span", va, $(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, pa));
  }
}), qn = /* @__PURE__ */ ne(_a, [["__scopeId", "data-v-cca9e044"]]), ya = { class: "gs-code-block__header" }, Ea = {
  key: 0,
  class: "gs-code-block__title"
}, wa = { class: "gs-code-block__pre" }, xa = /* @__PURE__ */ Y({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = $e();
    return (i, r) => (x(), S("div", {
      class: te(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      H("div", ya, [
        t.title ? (x(), S("span", Ea, $(t.title), 1)) : j("", !0),
        W(qn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: V(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      H("pre", wa, [
        H("code", null, $(t.code), 1)
      ])
    ], 2));
  }
}), Ta = /* @__PURE__ */ ne(xa, [["__scopeId", "data-v-0e5a9a88"]]), Na = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Ca = {
  key: 0,
  class: "gs-color-picker-label"
}, La = /* @__PURE__ */ Y({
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
    const n = e, i = t, { t: r } = $e(), a = k(() => n.placeholder ?? r.value("select_a_color")), s = k(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), o = k(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = k(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), l = ee(!1);
    function c() {
      n.disabled || (l.value = !0);
    }
    function d(f) {
      var m;
      i("update:modelValue", ""), (m = f.currentTarget.closest(".gs-color-picker")) == null || m.focus();
    }
    return (f, m) => (x(), K(V(Bn), {
      modelValue: l.value,
      "onUpdate:modelValue": m[3] || (m[3] = (T) => l.value = T),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: D(({ props: T }) => [
        H("div", be({
          "aria-disabled": e.disabled || void 0,
          "aria-label": o.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, T, {
          onClick: m[1] || (m[1] = Pe(() => {
          }, ["stop"])),
          onKeydown: [
            Ie(Pe(c, ["prevent"]), ["enter"]),
            Ie(Pe(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (x(), S("label", Ca, $(e.label), 1)) : j("", !0),
          W(V(Ui), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": m[0] || (m[0] = (v) => i("update:modelValue", v))
          }, ot({
            prepend: D(() => [
              H("div", {
                style: he({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: D(() => [
                W(V(xe), {
                  "aria-label": V(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Pe(d, ["stop"]),
                  onKeydown: [
                    Ie(Pe(d, ["prevent", "stop"]), ["enter"]),
                    Ie(Pe(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Na)
      ]),
      default: D(() => [
        W(V(Di), null, {
          default: D(() => [
            W(V(Mi), { class: "pa-0" }, {
              default: D(() => [
                W(V($i), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": m[2] || (m[2] = (T) => i("update:modelValue", T))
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
}), Aa = /* @__PURE__ */ ne(La, [["__scopeId", "data-v-3fb49d05"]]), Sa = {
  key: 0,
  class: "gs-amount-picker__header"
}, Ba = {
  key: 0,
  class: "gs-amount-picker__label"
}, Pa = ["aria-label"], Oa = ["aria-pressed", "disabled", "onClick"], ka = ["aria-pressed", "aria-label", "disabled"], Ia = {
  key: 1,
  class: "gs-amount-picker__result"
}, Ha = {
  key: 2,
  class: "gs-amount-picker__empty"
}, Ra = { class: "gs-amount-picker__field" }, Da = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], Ma = {
  key: 0,
  class: "gs-amount-picker__unit"
}, $a = {
  key: 1,
  class: "gs-amount-picker__aside"
}, Ua = /* @__PURE__ */ Y({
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
    const n = e, i = t, r = An(), { t: a } = $e(), s = (g) => n.presets.some((N) => N.value === g), o = ee(n.modelValue > 0 && !s(n.modelValue)), u = k(() => n.otherLabel ?? a.value("amount_picker_other")), l = k(() => n.emptyText ?? a.value("amount_picker_empty")), c = k(() => !o.value && n.modelValue > 0 && !!r.result), d = k(() => !o.value && n.modelValue <= 0);
    function f(g) {
      return !o.value && g.value === n.modelValue;
    }
    function m(g) {
      if (n.disabled) return;
      const N = f(g);
      o.value = !1, b = !1;
      const C = N ? 0 : g.value;
      i("update:model-value", C), C > 0 && i("select", { source: "preset", value: C });
    }
    const T = ee(null), v = ee(n.modelValue > 0 ? String(n.modelValue) : ""), L = ee(null), p = (g) => {
      const N = g === "" ? 0 : Number(g);
      return Number.isNaN(N) ? 0 : N;
    }, E = k(() => n.rules), h = k(() => p(v.value));
    Oe(
      () => n.modelValue,
      (g) => {
        !o.value && g > 0 && !s(g) && (o.value = !0), !(o.value && document.activeElement === T.value) && p(v.value) !== g && (v.value = g > 0 ? String(g) : "");
      }
    );
    async function _() {
      var g;
      if (!n.disabled) {
        if (b = !1, o.value) {
          o.value = !1, v.value = "", i("update:model-value", 0);
          return;
        }
        o.value = !0, i("update:model-value", n.modelValue), await Ct(), (g = T.value) == null || g.focus();
      }
    }
    function w(g) {
      if (n.disabled) return;
      const N = g.target.value;
      v.value = N, b = !0, i("update:model-value", Math.max(p(N), 0));
    }
    let b = !1, A = !1;
    async function R(g) {
      var B;
      if (n.disabled || !b) return;
      const N = p(g.target.value);
      if (N <= 0) return;
      const C = await ((B = L.value) == null ? void 0 : B.validate());
      C != null && C.length || (b = !1, i("select", { source: "custom", value: N }));
    }
    function F() {
      A = document.activeElement === T.value;
    }
    function X(g) {
      if (A) {
        A = !1;
        return;
      }
      R(g);
    }
    function z(g) {
      document.activeElement === T.value && g.preventDefault();
    }
    return (g, N) => (x(), S("div", {
      class: te(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || g.$slots["label-aside"] ? (x(), S("div", Sa, [
        e.label ? (x(), S("span", Ba, $(e.label), 1)) : j("", !0),
        Q(g.$slots, "label-aside", {}, void 0, !0)
      ])) : j("", !0),
      H("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label,
        style: he({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: F
      }, [
        (x(!0), S(re, null, le(e.presets, (C) => (x(), S("button", {
          key: C.value,
          type: "button",
          class: te([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": f(C) }
          ]),
          "aria-pressed": f(C),
          disabled: e.disabled,
          onClick: (B) => m(C)
        }, [
          H("span", null, $(C.label), 1),
          Q(g.$slots, "option", {
            preset: C,
            selected: f(C)
          }, void 0, !0)
        ], 10, Oa))), 128)),
        H("button", {
          type: "button",
          class: te(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": u.value,
          disabled: e.disabled,
          onClick: _
        }, [
          W(V(xe), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          H("span", null, $(u.value), 1)
        ], 10, ka)
      ], 44, Pa),
      c.value ? (x(), S("div", Ia, [
        Q(g.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : d.value ? (x(), S("div", Ha, [
        Q(g.$slots, "empty", {}, () => [
          de($(l.value), 1)
        ], !0)
      ])) : o.value ? (x(), K(V(Fi), {
        key: 3,
        ref_key: "field",
        ref: L,
        class: "gs-amount-picker__validator",
        "model-value": h.value,
        rules: E.value,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: D(({ messagesId: C, isValid: B }) => [
          H("div", Ra, [
            H("input", {
              ref_key: "input",
              ref: T,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: v.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel ?? e.label,
              "aria-invalid": B.value === !1 ? !0 : void 0,
              "aria-describedby": B.value === !1 ? C.value : void 0,
              onInput: w,
              onKeydown: Ie(Pe(R, ["prevent"]), ["enter"]),
              onBlur: X,
              onWheel: z
            }, null, 40, Da),
            e.unitLabel ? (x(), S("span", Ma, $(e.unitLabel), 1)) : j("", !0),
            g.$slots["field-aside"] ? (x(), S("div", $a, [
              Q(g.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : j("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "disabled"])) : j("", !0)
    ], 2));
  }
}), Fa = /* @__PURE__ */ ne(Ua, [["__scopeId", "data-v-04386c14"]]), Ga = ["src", "alt"], Va = { class: "gs-media-card__title-row" }, ja = {
  key: 0,
  class: "gs-media-card__title-action"
}, za = {
  key: 1,
  class: "gs-media-card__media-extra"
}, qa = {
  key: 0,
  class: "gs-media-card__body"
}, Wa = {
  key: 0,
  class: "gs-media-card__footer"
}, Xa = /* @__PURE__ */ Y({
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
    return (t, n) => (x(), S("article", {
      class: te(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      H("div", {
        class: "gs-media-card__band",
        style: he({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (x(), S("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Ga)) : j("", !0),
        H("div", Va, [
          (x(), K(je(e.titleTag), { class: "gs-media-card__title" }, {
            default: D(() => [
              de($(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (x(), S("div", ja, [
            Q(t.$slots, "title-action", {}, void 0, !0)
          ])) : j("", !0)
        ]),
        t.$slots["media-extra"] ? (x(), S("div", za, [
          Q(t.$slots, "media-extra", {}, void 0, !0)
        ])) : j("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (x(), S("div", qa, [
        Q(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (x(), S("div", Wa, [
          Q(t.$slots, "footer", {}, void 0, !0)
        ])) : j("", !0)
      ])) : j("", !0)
    ], 2));
  }
}), Za = /* @__PURE__ */ ne(Xa, [["__scopeId", "data-v-a78d424a"]]);
function nt(e) {
  return (e ?? []).some((t) => t.type === Bi ? !1 : t.type === Pi ? typeof t.children == "string" && t.children.trim() !== "" : t.type === re ? nt(t.children) : !0);
}
const it = (e) => e.nodes ?? [];
it.props = ["nodes"];
const Ya = { class: "gs-side-sheet__header" }, Ka = { class: "gs-side-sheet__heading" }, Ja = ["id"], Qa = ["aria-label"], es = { class: "gs-side-sheet__body" }, ts = {
  key: 0,
  class: "gs-side-sheet__footer"
};
let kt = null;
typeof document < "u" && document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    kt = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null;
  },
  !0
);
const ns = /* @__PURE__ */ Y({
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
    const n = e, i = t, { t: r } = $e(), a = Oi(), s = Sn(), o = ee(null), u = () => ["gs-side-sheet", s.class, s.contentClass, s["content-class"]], l = (h) => h === "role" || h.startsWith("aria-"), c = () => Object.fromEntries(Object.entries(s).filter(([h]) => l(h))), d = () => {
      const h = ["class", "contentClass", "content-class"], _ = Object.entries(s).filter(([w]) => !h.includes(w) && !l(w));
      return be(Object.fromEntries(_), { onKeydown: v });
    };
    let f = null;
    function m() {
      n.modelValue && (i("update:modelValue", !1), i("close"));
    }
    function T(h) {
      h || m();
    }
    function v(h) {
      h.key === "Escape" && (h.isComposing || h.keyCode === 229 || h.defaultPrevented) && h.stopPropagation();
    }
    function L() {
      const h = document.activeElement, _ = !h || h === document.body ? kt : h;
      if (kt = null, !(_ instanceof HTMLElement) || !_.isConnected) return null;
      const w = _.closest(".v-overlay"), b = w != null && w.classList.contains("v-menu") ? w.id : "";
      return (b ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (R) => R.getAttribute("aria-controls") === b
      ) : void 0) ?? _;
    }
    function p(h) {
      if (typeof h.checkVisibility == "function" && !h.checkVisibility()) return !1;
      for (let _ = h; _; _ = _.parentElement)
        if (getComputedStyle(_).display === "none") return !1;
      return !0;
    }
    function E() {
      var b, A;
      const h = document.activeElement, _ = !!(h != null && h.closest(".v-overlay")) && !h.closest(".v-overlay--active"), w = !h || h === document.body || !!((A = (b = o.value) == null ? void 0 : b.contentEl) != null && A.contains(h)) || _;
      f != null && f.isConnected && f !== document.body && p(f) && w && f.focus(), f = null;
    }
    return Oe(
      () => n.modelValue,
      async (h) => {
        if (h) {
          f = L();
          return;
        }
        await Ct(), E();
      },
      { immediate: !0 }
    ), Wt(() => Ct(E)), (h, _) => (x(), K(V(Gi), be({
      ref_key: "dialog",
      ref: o,
      class: "gs-side-sheet-root",
      "content-class": u(),
      "content-props": d(),
      scrim: "#1a252e",
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !h.$slots.header ? V(a) : void 0,
      "aria-label": e.ariaLabel ?? (h.$slots.header ? e.title : void 0)
    }, c(), {
      "onUpdate:modelValue": T,
      onAfterEnter: _[0] || (_[0] = (w) => i("afterEnter")),
      onAfterLeave: _[1] || (_[1] = (w) => i("afterLeave"))
    }), {
      default: D(() => {
        var w, b;
        return [
          H("div", Ya, [
            H("div", Ka, [
              Q(h.$slots, "header", { close: m }, () => [
                e.title ? (x(), S("h2", {
                  key: 0,
                  id: V(a),
                  class: "gs-side-sheet__title"
                }, $(e.title), 9, Ja)) : j("", !0)
              ])
            ]),
            H("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || V(r)("close"),
              onClick: m
            }, [
              W(V(xe), { "aria-hidden": "true" }, {
                default: D(() => [..._[2] || (_[2] = [
                  de("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Qa)
          ]),
          H("div", es, [
            Q(h.$slots, "default")
          ]),
          (x(!0), S(re, null, le([(b = (w = h.$slots).footer) == null ? void 0 : b.call(w)], (A, R) => (x(), S(re, { key: R }, [
            V(nt)(A) ? (x(), S("div", ts, [
              W(V(it), { nodes: A }, null, 8, ["nodes"])
            ])) : j("", !0)
          ], 64))), 128))
        ];
      }),
      _: 3
    }, 16, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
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
}, os = /* @__PURE__ */ Y({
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
      return x(), S("div", is, [
        (x(!0), S(re, null, le([(r = (i = t.$slots).illustration) == null ? void 0 : r.call(i)], (o, u) => (x(), S(re, { key: u }, [
          V(nt)(o) ? (x(), S("div", rs, [
            W(V(it), { nodes: o }, null, 8, ["nodes"])
          ])) : j("", !0)
        ], 64))), 128)),
        (x(), K(je(e.titleTag), { class: "gs-empty-state__title" }, {
          default: D(() => [
            de($(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (x(), S("p", as, $(e.text), 1)) : j("", !0),
        (x(!0), S(re, null, le([(s = (a = t.$slots).actions) == null ? void 0 : s.call(a)], (o, u) => (x(), S(re, { key: u }, [
          V(nt)(o) ? (x(), S("div", ss, [
            W(V(it), { nodes: o }, null, 8, ["nodes"])
          ])) : j("", !0)
        ], 64))), 128))
      ]);
    };
  }
}), ls = /* @__PURE__ */ ne(os, [["__scopeId", "data-v-575197b5"]]), us = { class: "gs-calendar__header" }, cs = { class: "gs-calendar__body" }, ds = 10, fs = 5, hs = /* @__PURE__ */ Y({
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
    function r(g, N) {
      if (!g) return;
      const C = typeof g == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(g) : null, B = C ? new Date(+C[1], +C[2] - 1, +C[3]) : new Date(g);
      if (!Number.isNaN(B.getTime()))
        return N === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const a = k(() => r(n.min, "start")), s = k(() => r(n.max, "end")), o = k(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = k(() => {
      const [g] = o.value, N = o.value[o.value.length - 1];
      if (!n.range || o.value.length < 2) return o.value;
      const C = [];
      for (const B = new Date(g); B <= N; B.setDate(B.getDate() + 1))
        C.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return C;
    });
    function l() {
      const g = o.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && g < a.value ? a.value : s.value && g > s.value ? s.value : g;
    }
    const c = ee(l().getMonth()), d = ee(l().getFullYear()), f = ee("days"), m = k(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), T = (/* @__PURE__ */ new Date()).getFullYear(), v = k(() => a.value ?? new Date(T - ds, 0, 1)), L = k(() => s.value ?? new Date(T + fs, 11, 31)), p = k(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), E = k(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function h(g, N) {
      if (!n.allowedDates) return !0;
      for (const C = new Date(g); C <= N; C.setDate(C.getDate() + 1))
        if (n.allowedDates(new Date(C))) return !0;
      return !1;
    }
    const _ = (g) => h(new Date(d.value, g, 1), new Date(d.value, g + 1, 0)), w = (g) => h(new Date(g, 0, 1), new Date(g, 11, 31));
    function b(g) {
      f.value = f.value === g ? "days" : g;
    }
    function A(g) {
      const N = new Date(d.value, c.value + g, 1);
      c.value = N.getMonth(), d.value = N.getFullYear();
    }
    function R(g) {
      c.value = g, f.value = "days";
    }
    function F(g) {
      d.value = g, f.value = "days";
    }
    function X(g) {
      g.stopPropagation();
    }
    function z(g) {
      const N = [].concat(g).map((B) => new Date(B));
      if (!n.range) {
        N[0] && i("update:modelValue", N[0]);
        return;
      }
      const [C] = o.value;
      if (!N.length && o.value.length === 1 && C) {
        const B = new Date(C.getFullYear(), C.getMonth(), C.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [C, B]);
      } else i("update:modelValue", N);
    }
    return (g, N) => (x(), K(Ki, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ie(X, ["enter"])
    }, {
      default: D(() => [
        H("div", us, [
          W(We, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: N[0] || (N[0] = (C) => b("months"))
          }, {
            default: D(() => [
              de($(m.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(We, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: N[1] || (N[1] = (C) => b("years"))
          }, {
            default: D(() => [
              de($(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Yi),
          H("div", {
            class: te(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            W(We, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !p.value,
              onClick: N[2] || (N[2] = (C) => A(-1))
            }, null, 8, ["disabled"]),
            W(We, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !E.value,
              onClick: N[3] || (N[3] = (C) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        H("div", cs, [
          f.value === "months" ? (x(), K(Wi, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": _,
            color: "green",
            "onUpdate:modelValue": R
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (x(), K(Xi, {
            key: 1,
            "model-value": d.value,
            min: v.value,
            max: L.value,
            "allowed-years": w,
            color: "green",
            "onUpdate:modelValue": F
          }, null, 8, ["model-value", "min", "max"])) : (x(), K(Zi, {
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
            "onUpdate:modelValue": z,
            "onUpdate:month": N[4] || (N[4] = (C) => c.value = C),
            "onUpdate:year": N[5] || (N[5] = (C) => d.value = C)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Wn = /* @__PURE__ */ ne(hs, [["__scopeId", "data-v-8259688d"]]), gs = ["aria-busy"], ps = { class: "gs-filter__title" }, ms = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], vs = { class: "gs-filter__title" }, gn = 48, bs = /* @__PURE__ */ Y({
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
    function r(h, _) {
      if (h.date) return c(h, _.currentTarget);
      h.value !== n.modelValue && i("update:modelValue", h.value);
    }
    const a = ee(null), s = ee(), o = ee(null), u = k(() => n.categories.some((h) => h.date)), l = k({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, _) {
      s.value = _, o.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    Oe(a, (h, _) => {
      var w, b;
      h || !_ || (w = document.activeElement) != null && w.closest(".gs-filter__calendar") && ((b = s.value) == null || b.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const _ = a.value;
      !_ || !h || (o.value = h, !(_.date === "range" && (!Array.isArray(h) || h.length < 2)) && (i("update:date", h), _.value !== n.modelValue && i("update:modelValue", _.value), a.value = null));
    }
    const f = k(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), m = ee(null), T = ee(!1), v = ee(!1);
    function L() {
      const h = m.value;
      h && (T.value = h.scrollLeft > 1, v.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function p(h) {
      var R, F;
      const _ = m.value, w = _ == null ? void 0 : _.querySelector(".gs-filter__option--active");
      if (!_ || !w) return;
      const b = w.offsetLeft, A = b + w.offsetWidth;
      b < _.scrollLeft ? (R = _.scrollTo) == null || R.call(_, { left: b - gn, behavior: h }) : A > _.scrollLeft + _.clientWidth && ((F = _.scrollTo) == null || F.call(_, { left: A + gn - _.clientWidth, behavior: h }));
    }
    let E;
    return qt(() => {
      p("auto"), L(), typeof ResizeObserver < "u" && m.value && (E = new ResizeObserver(L), E.observe(m.value));
    }), Wt(() => E == null ? void 0 : E.disconnect()), Oe(
      () => n.modelValue,
      () => p("smooth"),
      { flush: "post" }
    ), Oe(() => n.categories, L, { flush: "post" }), Oe(
      () => n.loading,
      () => {
        p("auto"), L();
      },
      { flush: "post" }
    ), (h, _) => (x(), S("div", {
      ref_key: "root",
      ref: m,
      class: te([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": T.value,
          "gs-filter--fade-end": v.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: L
    }, [
      e.loading ? (x(!0), S(re, { key: 0 }, le(f.value, (w) => (x(), S("span", {
        key: w.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        Q(h.$slots, "icon", {
          category: w,
          active: !1
        }, void 0, !0),
        H("span", ps, $(w.title), 1)
      ]))), 128)) : (x(!0), S(re, { key: 1 }, le(e.categories, (w) => {
        var b;
        return x(), S("button", {
          key: w.value,
          type: "button",
          class: te([
            "gs-filter__option",
            { "gs-filter__option--active": w.value === e.modelValue }
          ]),
          style: he(
            w.activeColor ? { "--gs-filter-active-bg": w.activeColor } : void 0
          ),
          disabled: w.disabled,
          "aria-pressed": w.value === e.modelValue,
          "aria-haspopup": w.date ? "dialog" : void 0,
          "aria-expanded": w.date ? ((b = a.value) == null ? void 0 : b.value) === w.value : void 0,
          onClick: (A) => r(w, A)
        }, [
          Q(h.$slots, "icon", {
            category: w,
            active: w.value === e.modelValue
          }, () => [
            w.date ? (x(), K(Xt, {
              key: 0,
              icon: w.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : j("", !0)
          ], !0),
          H("span", vs, $(w.title), 1)
        ], 14, ms);
      }), 128)),
      u.value ? (x(), K(Pn, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": _[0] || (_[0] = (w) => l.value = w),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: D(() => {
          var w;
          return [
            W(Wn, {
              "model-value": o.value,
              range: ((w = a.value) == null ? void 0 : w.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : j("", !0)
    ], 42, gs));
  }
}), _s = /* @__PURE__ */ ne(bs, [["__scopeId", "data-v-44304118"]]), ys = Y({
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
  return x(), S("div", Es, [
    (x(!0), S(re, null, le(e.tabs, (s, o) => (x(), S("button", {
      key: o,
      class: te(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, $(s.label), 11, ws))), 128))
  ]);
}
const Ts = /* @__PURE__ */ ne(ys, [["render", xs], ["__scopeId", "data-v-b020e60d"]]), Ns = ["src"], Cs = /* @__PURE__ */ Y({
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
    const t = e, n = k(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "soft-red":
          return "#b3261e";
        default:
          return "var(--ui-black)";
      }
    }), i = k(() => {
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
    }), r = k(() => {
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
    return (a, s) => (x(), S("div", {
      style: he({
        backgroundColor: `${r.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: te(["gs-tag", { "gs-tag--pill": e.pill }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (x(), K(Xt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: he({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (x(), S("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Ns)) : j("", !0),
      H("span", {
        style: he({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, $(e.label), 5)
    ], 6));
  }
}), Ls = /* @__PURE__ */ ne(Cs, [["__scopeId", "data-v-7c530ce9"]]), As = /* @__PURE__ */ Y({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (x(), K(Ji, be({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ot({ _: 2 }, [
      le(t.$slots, (i, r) => ({
        name: r,
        fn: D((a) => [
          Q(t.$slots, r, ki(Ii(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ss = /* @__PURE__ */ ne(As, [["__scopeId", "data-v-8b972813"]]), Bs = /* @__PURE__ */ Y({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = k(() => {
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
    return (i, r) => (x(), S("hr", {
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
}), Ps = /* @__PURE__ */ ne(Bs, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var He = 9e15, Se = 1e9, It = "0123456789abcdef", rt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", at = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ht = {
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
  minE: -He,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: He,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, Xn, we, I = !0, ut = "[DecimalError] ", Ae = ut + "Invalid argument: ", Zn = ut + "Precision limit exceeded", Yn = ut + "crypto unavailable", Kn = "[object Decimal]", se = Math.floor, ie = Math.pow, Os = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ks = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Is = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Jn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, me = 1e7, O = 7, Hs = 9007199254740991, Rs = rt.length - 1, Rt = at.length - 1, y = { toStringTag: Kn };
y.absoluteValue = y.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), P(e);
};
y.ceil = function() {
  return P(new this.constructor(this), this.e + 1, 2);
};
y.clampedTo = y.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(Ae + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
y.comparedTo = y.cmp = function(e) {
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
y.cosine = y.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + O, i.rounding = 1, n = Ds(i, ii(i, n)), i.precision = e, i.rounding = t, P(we == 2 || we == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
y.cubeRoot = y.cbrt = function() {
  var e, t, n, i, r, a, s, o, u, l, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (I = !1, a = c.s * ie(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ae(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = ie(n, 1 / 3), e = se((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (o = i, u = o.times(o).times(o), l = u.plus(c), i = Z(l.plus(c).times(o), l.plus(u), s + 2, 1), ae(o.d).slice(0, s) === (n = ae(i.d)).slice(0, s))
      if (n = n.slice(s - 3, s + 1), n == "9999" || !r && n == "4999") {
        if (!r && (P(o, e + 1, 0), o.times(o).times(o).eq(c))) {
          i = o;
          break;
        }
        s += 4, r = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (P(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return I = !0, P(i, e, d.rounding, t);
};
y.decimalPlaces = y.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - se(this.e / O)) * O, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
y.dividedBy = y.div = function(e) {
  return Z(this, new this.constructor(e));
};
y.dividedToIntegerBy = y.divToInt = function(e) {
  var t = this, n = t.constructor;
  return P(Z(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
y.equals = y.eq = function(e) {
  return this.cmp(e) === 0;
};
y.floor = function() {
  return P(new this.constructor(this), this.e + 1, 3);
};
y.greaterThan = y.gt = function(e) {
  return this.cmp(e) > 0;
};
y.greaterThanOrEqualTo = y.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
y.hyperbolicCosine = y.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, o = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return o;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / dt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = Re(s, 1, a.times(t), new s(1), !0);
  for (var u, l = e, c = new s(8); l--; )
    u = a.times(a), a = o.minus(u.times(c.minus(u.times(c))));
  return P(a, s.precision = n, s.rounding = i, !0);
};
y.hyperbolicSine = y.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = Re(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / dt(5, e)), r = Re(a, 2, r, r, !0);
    for (var s, o = new a(5), u = new a(16), l = new a(20); e--; )
      s = r.times(r), r = r.times(o.plus(s.times(u.times(s).plus(l))));
  }
  return a.precision = t, a.rounding = n, P(r, t, n, !0);
};
y.hyperbolicTangent = y.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, Z(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
y.inverseCosine = y.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ve(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? ve(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
y.inverseHyperbolicCosine = y.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, I = !1, n = n.times(n).minus(1).sqrt().plus(n), I = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
y.inverseHyperbolicSine = y.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, I = !1, n = n.times(n).plus(1).sqrt().plus(n), I = !0, i.precision = e, i.rounding = t, n.ln());
};
y.inverseHyperbolicTangent = y.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? P(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = Z(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
y.inverseSine = y.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = ve(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
y.inverseTangent = y.atan = function() {
  var e, t, n, i, r, a, s, o, u, l = this, c = l.constructor, d = c.precision, f = c.rounding;
  if (l.isFinite()) {
    if (l.isZero())
      return new c(l);
    if (l.abs().eq(1) && d + 4 <= Rt)
      return s = ve(c, d + 4, f).times(0.25), s.s = l.s, s;
  } else {
    if (!l.s) return new c(NaN);
    if (d + 4 <= Rt)
      return s = ve(c, d + 4, f).times(0.5), s.s = l.s, s;
  }
  for (c.precision = o = d + 10, c.rounding = 1, n = Math.min(28, o / O + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
  for (I = !1, t = Math.ceil(o / O), i = 1, u = l.times(l), s = new c(l), r = l; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), I = !0, P(s, c.precision = d, c.rounding = f, !0);
};
y.isFinite = function() {
  return !!this.d;
};
y.isInteger = y.isInt = function() {
  return !!this.d && se(this.e / O) > this.d.length - 2;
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
  var t, n, i, r, a, s, o, u, l = this, c = l.constructor, d = c.precision, f = c.rounding, m = 5;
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
  if (I = !1, o = d + m, s = Le(l, o), i = t ? st(c, o + 10) : Le(e, o), u = Z(s, i, o, 1), Ve(u.d, r = d, f))
    do
      if (o += 10, s = Le(l, o), i = t ? st(c, o + 10) : Le(e, o), u = Z(s, i, o, 1), !a) {
        +ae(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = P(u, d + 1, 0));
        break;
      }
    while (Ve(u.d, r += 10, f));
  return I = !0, P(u, d, f);
};
y.minus = y.sub = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d, f, m = this, T = m.constructor;
  if (e = new T(e), !m.d || !e.d)
    return !m.s || !e.s ? e = new T(NaN) : m.d ? e.s = -e.s : e = new T(e.d || m.s !== e.s ? m : NaN), e;
  if (m.s != e.s)
    return e.s = -e.s, m.plus(e);
  if (l = m.d, f = e.d, o = T.precision, u = T.rounding, !l[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (l[0]) e = new T(m);
    else return new T(u === 3 ? -0 : 0);
    return I ? P(e, o, u) : e;
  }
  if (n = se(e.e / O), c = se(m.e / O), l = l.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = l, a = -a, s = f.length) : (t = f, n = c, s = l.length), i = Math.max(Math.ceil(o / O), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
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
      for (r = i; r && l[--r] === 0; ) l[r] = me - 1;
      --l[r], l[i] += me;
    }
    l[i] -= f[i];
  }
  for (; l[--s] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (e.d = l, e.e = ct(l, n), I ? P(e, o, u) : e) : new T(u === 3 ? -0 : 0);
};
y.modulo = y.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? P(new i(n), i.precision, i.rounding) : (I = !1, i.modulo == 9 ? (t = Z(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = Z(n, e, 0, i.modulo, 1), t = t.times(e), I = !0, n.minus(t));
};
y.naturalExponential = y.exp = function() {
  return Dt(this);
};
y.naturalLogarithm = y.ln = function() {
  return Le(this);
};
y.negated = y.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, P(e);
};
y.plus = y.add = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (l = d.d, c = e.d, o = f.precision, u = f.rounding, !l[0] || !c[0])
    return c[0] || (e = new f(d)), I ? P(e, o, u) : e;
  if (a = se(d.e / O), i = se(e.e / O), l = l.slice(), r = a - i, r) {
    for (r < 0 ? (n = l, r = -r, s = c.length) : (n = c, i = a, s = l.length), a = Math.ceil(o / O), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = l.length, r = c.length, s - r < 0 && (r = s, n = c, c = l, l = n), t = 0; r; )
    t = (l[--r] = l[r] + c[r] + t) / me | 0, l[r] %= me;
  for (t && (l.unshift(t), ++i), s = l.length; l[--s] == 0; ) l.pop();
  return e.d = l, e.e = ct(l, i), I ? P(e, o, u) : e;
};
y.precision = y.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ae + e);
  return n.d ? (t = Qn(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
y.round = function() {
  var e = this, t = e.constructor;
  return P(new t(e), e.e + 1, t.rounding);
};
y.sine = y.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + O, i.rounding = 1, n = $s(i, ii(i, n)), i.precision = e, i.rounding = t, P(we > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
y.squareRoot = y.sqrt = function() {
  var e, t, n, i, r, a, s = this, o = s.d, u = s.e, l = s.s, c = s.constructor;
  if (l !== 1 || !o || !o[0])
    return new c(!l || l < 0 && (!o || o[0]) ? NaN : o ? s : 1 / 0);
  for (I = !1, l = Math.sqrt(+s), l == 0 || l == 1 / 0 ? (t = ae(o), (t.length + u) % 2 == 0 && (t += "0"), l = Math.sqrt(t), u = se((u + 1) / 2) - (u < 0 || u % 2), l == 1 / 0 ? t = "5e" + u : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(l.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(Z(s, a, n + 2, 1)).times(0.5), ae(a.d).slice(0, n) === (t = ae(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !r && t == "4999") {
        if (!r && (P(a, u + 1, 0), a.times(a).eq(s))) {
          i = a;
          break;
        }
        n += 4, r = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (P(i, u + 1, 1), e = !i.times(i).eq(s));
        break;
      }
  return I = !0, P(i, u, c.rounding, e);
};
y.tangent = y.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = Z(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, P(we == 2 || we == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
y.times = y.mul = function(e) {
  var t, n, i, r, a, s, o, u, l, c = this, d = c.constructor, f = c.d, m = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !m || !m[0])
    return new d(!e.s || f && !f[0] && !m || m && !m[0] && !f ? NaN : !f || !m ? e.s / 0 : e.s * 0);
  for (n = se(c.e / O) + se(e.e / O), u = f.length, l = m.length, u < l && (a = f, f = m, m = a, s = u, u = l, l = s), a = [], s = u + l, i = s; i--; ) a.push(0);
  for (i = l; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      o = a[r] + m[i] * f[r - i - 1] + t, a[r--] = o % me | 0, t = o / me | 0;
    a[r] = (a[r] + t) % me | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = ct(a, n), I ? P(e, d.precision, d.rounding) : e;
};
y.toBinary = function(e, t) {
  return Zt(this, 2, e, t);
};
y.toDecimalPlaces = y.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (ue(e, 0, Se), t === void 0 ? t = i.rounding : ue(t, 0, 8), P(n, e + n.e + 1, t));
};
y.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = _e(i, !0) : (ue(e, 0, Se), t === void 0 ? t = r.rounding : ue(t, 0, 8), i = P(new r(i), e + 1, t), n = _e(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
y.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = _e(r) : (ue(e, 0, Se), t === void 0 ? t = a.rounding : ue(t, 0, 8), i = P(new a(r), e + r.e + 1, t), n = _e(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
y.toFraction = function(e) {
  var t, n, i, r, a, s, o, u, l, c, d, f, m = this, T = m.d, v = m.constructor;
  if (!T) return new v(m);
  if (l = n = new v(1), i = u = new v(0), t = new v(i), a = t.e = Qn(T) - m.e - 1, s = a % O, t.d[0] = ie(10, s < 0 ? O + s : s), e == null)
    e = a > 0 ? t : l;
  else {
    if (o = new v(e), !o.isInt() || o.lt(l)) throw Error(Ae + o);
    e = o.gt(t) ? a > 0 ? t : l : o;
  }
  for (I = !1, o = new v(ae(T)), c = v.precision, v.precision = a = T.length * O * 2; d = Z(o, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = l, l = u.plus(d.times(r)), u = r, r = t, t = o.minus(d.times(r)), o = r;
  return r = Z(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(l)), n = n.plus(r.times(i)), u.s = l.s = m.s, f = Z(l, i, a, 1).minus(m).abs().cmp(Z(u, n, a, 1).minus(m).abs()) < 1 ? [l, i] : [u, n], v.precision = c, I = !0, f;
};
y.toHexadecimal = y.toHex = function(e, t) {
  return Zt(this, 16, e, t);
};
y.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : ue(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (I = !1, n = Z(n, e, 0, t, 1).times(e), I = !0, P(n)) : (e.s = n.s, n = e), n;
};
y.toNumber = function() {
  return +this;
};
y.toOctal = function(e, t) {
  return Zt(this, 8, e, t);
};
y.toPower = y.pow = function(e) {
  var t, n, i, r, a, s, o = this, u = o.constructor, l = +(e = new u(e));
  if (!o.d || !e.d || !o.d[0] || !e.d[0]) return new u(ie(+o, l));
  if (o = new u(o), o.eq(1)) return o;
  if (i = u.precision, a = u.rounding, e.eq(1)) return P(o, i, a);
  if (t = se(e.e / O), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Hs)
    return r = ei(u, o, n, i), e.s < 0 ? new u(1).div(r) : P(r, i, a);
  if (s = o.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = s, o;
  }
  return n = ie(+o, l), t = n == 0 || !isFinite(n) ? se(l * (Math.log("0." + ae(o.d)) / Math.LN10 + o.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (I = !1, u.rounding = o.s = 1, n = Math.min(12, (t + "").length), r = Dt(e.times(Le(o, i + n)), i), r.d && (r = P(r, i + 5, 1), Ve(r.d, i, a) && (t = i + 10, r = P(Dt(e.times(Le(o, t + n)), t), t + 5, 1), +ae(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = P(r, i + 1, 0)))), r.s = s, I = !0, u.rounding = a, P(r, i, a));
};
y.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = _e(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (ue(e, 1, Se), t === void 0 ? t = r.rounding : ue(t, 0, 8), i = P(new r(i), e, t), n = _e(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
y.toSignificantDigits = y.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (ue(e, 1, Se), t === void 0 ? t = i.rounding : ue(t, 0, 8)), P(new i(n), e, t);
};
y.toString = function() {
  var e = this, t = e.constructor, n = _e(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
y.truncated = y.trunc = function() {
  return P(new this.constructor(this), this.e + 1, 1);
};
y.valueOf = y.toJSON = function() {
  var e = this, t = e.constructor, n = _e(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ae(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = O - i.length, n && (a += Ce(n)), a += i;
    s = e[t], i = s + "", n = O - i.length, n && (a += Ce(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function ue(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ae + e);
}
function Ve(e, t, n, i) {
  var r, a, s, o;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += O, r = 0) : (r = Math.ceil((t + 1) / O), t %= O), a = ie(10, O - t), o = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? o = o / 100 | 0 : t == 1 && (o = o / 10 | 0), s = n < 4 && o == 99999 || n > 3 && o == 49999 || o == 5e4 || o == 0) : s = (n < 4 && o + 1 == a || n > 3 && o + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == ie(10, t - 2) - 1 || (o == a / 2 || o == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? o = o / 1e3 | 0 : t == 1 ? o = o / 100 | 0 : t == 2 && (o = o / 10 | 0), s = (i || n < 4) && o == 9999 || !i && n > 3 && o == 4999) : s = ((i || n < 4) && o + 1 == a || !i && n > 3 && o + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == ie(10, t - 3) - 1, s;
}
function Ke(e, t, n) {
  for (var i, r = [0], a, s = 0, o = e.length; s < o; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += It.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function Ds(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / dt(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = Re(e, 1, t.times(r), new e(1));
  for (var a = n; a--; ) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var Z = /* @__PURE__ */ function() {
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
    var l, c, d, f, m, T, v, L, p, E, h, _, w, b, A, R, F, X, z, g, N = i.constructor, C = i.s == r.s ? 1 : -1, B = i.d, M = r.d;
    if (!B || !B[0] || !M || !M[0])
      return new N(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (B ? M && B[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !M ? C * 0 : C / 0
        )
      );
    for (u ? (m = 1, c = i.e - r.e) : (u = me, m = O, c = se(i.e / m) - se(r.e / m)), z = M.length, F = B.length, p = new N(C), E = p.d = [], d = 0; M[d] == (B[d] || 0); d++) ;
    if (M[d] > (B[d] || 0) && c--, a == null ? (b = a = N.precision, s = N.rounding) : o ? b = a + (i.e - r.e) + 1 : b = a, b < 0)
      E.push(1), T = !0;
    else {
      if (b = b / m + 2 | 0, d = 0, z == 1) {
        for (f = 0, M = M[0], b++; (d < F || f) && b--; d++)
          A = f * u + (B[d] || 0), E[d] = A / M | 0, f = A % M | 0;
        T = f || d < F;
      } else {
        for (f = u / (M[0] + 1) | 0, f > 1 && (M = e(M, f, u), B = e(B, f, u), z = M.length, F = B.length), R = z, h = B.slice(0, z), _ = h.length; _ < z; ) h[_++] = 0;
        g = M.slice(), g.unshift(0), X = M[0], M[1] >= u / 2 && ++X;
        do
          f = 0, l = t(M, h, z, _), l < 0 ? (w = h[0], z != _ && (w = w * u + (h[1] || 0)), f = w / X | 0, f > 1 ? (f >= u && (f = u - 1), v = e(M, f, u), L = v.length, _ = h.length, l = t(v, h, L, _), l == 1 && (f--, n(v, z < L ? g : M, L, u))) : (f == 0 && (l = f = 1), v = M.slice()), L = v.length, L < _ && v.unshift(0), n(h, v, _, u), l == -1 && (_ = h.length, l = t(M, h, z, _), l < 1 && (f++, n(h, z < _ ? g : M, _, u))), _ = h.length) : l === 0 && (f++, h = [0]), E[d++] = f, l && h[0] ? h[_++] = B[R] || 0 : (h = [B[R]], _ = 1);
        while ((R++ < F || h[0] !== void 0) && b--);
        T = h[0] !== void 0;
      }
      E[0] || E.shift();
    }
    if (m == 1)
      p.e = c, Xn = T;
    else {
      for (d = 1, f = E[0]; f >= 10; f /= 10) d++;
      p.e = d + c * m - 1, P(p, o ? a + p.e + 1 : a, s, T);
    }
    return p;
  };
}();
function P(e, t, n, i) {
  var r, a, s, o, u, l, c, d, f, m = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, o = d[0]; o >= 10; o /= 10) r++;
    if (a = t - r, a < 0)
      a += O, s = t, c = d[f = 0], u = c / ie(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / O), o = d.length, f >= o)
      if (i) {
        for (; o++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= O, s = a - O + 1;
      } else
        break e;
    else {
      for (c = o = d[f], r = 1; o >= 10; o /= 10) r++;
      a %= O, s = a - O + r, u = s < 0 ? 0 : c / ie(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % ie(10, r - s - 1)), l = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / ie(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, l ? (t -= e.e + 1, d[0] = ie(10, (O - t % O) % O), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, o = 1, f--) : (d.length = f + 1, o = ie(10, O - a), d[f] = s > 0 ? (c / ie(10, r - s) % ie(10, s) | 0) * o : 0), l)
      for (; ; )
        if (f == 0) {
          for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
          for (s = d[0] += o, o = 1; s >= 10; s /= 10) o++;
          a != o && (e.e++, d[0] == me && (d[0] = 1));
          break;
        } else {
          if (d[f] += o, d[f] != me) break;
          d[f--] = 0, o = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return I && (e.e > m.maxE ? (e.d = null, e.e = NaN) : e.e < m.minE && (e.e = 0, e.d = [0])), e;
}
function _e(e, t, n) {
  if (!e.isFinite()) return ni(e);
  var i, r = e.e, a = ae(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Ce(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Ce(-r - 1) + a, n && (i = n - s) > 0 && (a += Ce(i))) : r >= s ? (a += Ce(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Ce(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Ce(i))), a;
}
function ct(e, t) {
  var n = e[0];
  for (t *= O; n >= 10; n /= 10) t++;
  return t;
}
function st(e, t, n) {
  if (t > Rs)
    throw I = !0, n && (e.precision = n), Error(Zn);
  return P(new e(rt), t, 1, !0);
}
function ve(e, t, n) {
  if (t > Rt) throw Error(Zn);
  return P(new e(at), t, n, !0);
}
function Qn(e) {
  var t = e.length - 1, n = t * O + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Ce(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ei(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / O + 4);
  for (I = !1; ; ) {
    if (n % 2 && (a = a.times(t), mn(a.d, s) && (r = !0)), n = se(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), mn(t.d, s);
  }
  return I = !0, a;
}
function pn(e) {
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
function Dt(e, t) {
  var n, i, r, a, s, o, u, l = 0, c = 0, d = 0, f = e.constructor, m = f.rounding, T = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (I = !1, u = T) : u = t, o = new f(0.03125); e.e > -2; )
    e = e.times(o), d += 5;
  for (i = Math.log(ie(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = P(a.times(e), u, 1), n = n.times(++c), o = s.plus(Z(a, n, u, 1)), ae(o.d).slice(0, u) === ae(s.d).slice(0, u)) {
      for (r = d; r--; ) s = P(s.times(s), u, 1);
      if (t == null)
        if (l < 3 && Ve(s.d, u - i, m, l))
          f.precision = u += 10, n = a = o = new f(1), c = 0, l++;
        else
          return P(s, f.precision = T, m, I = !0);
      else
        return f.precision = T, s;
    }
    s = o;
  }
}
function Le(e, t) {
  var n, i, r, a, s, o, u, l, c, d, f, m = 1, T = 10, v = e, L = v.d, p = v.constructor, E = p.rounding, h = p.precision;
  if (v.s < 0 || !L || !L[0] || !v.e && L[0] == 1 && L.length == 1)
    return new p(L && !L[0] ? -1 / 0 : v.s != 1 ? NaN : L ? 0 : v);
  if (t == null ? (I = !1, c = h) : c = t, p.precision = c += T, n = ae(L), i = n.charAt(0), Math.abs(a = v.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      v = v.times(e), n = ae(v.d), i = n.charAt(0), m++;
    a = v.e, i > 1 ? (v = new p("0." + n), a++) : v = new p(i + "." + n.slice(1));
  } else
    return l = st(p, c + 2, h).times(a + ""), v = Le(new p(i + "." + n.slice(1)), c - T).plus(l), p.precision = h, t == null ? P(v, h, E, I = !0) : v;
  for (d = v, u = s = v = Z(v.minus(1), v.plus(1), c, 1), f = P(v.times(v), c, 1), r = 3; ; ) {
    if (s = P(s.times(f), c, 1), l = u.plus(Z(s, new p(r), c, 1)), ae(l.d).slice(0, c) === ae(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(st(p, c + 2, h).times(a + ""))), u = Z(u, new p(m), c, 1), t == null)
        if (Ve(u.d, c - T, E, o))
          p.precision = c += T, l = s = v = Z(d.minus(1), d.plus(1), c, 1), f = P(v.times(v), c, 1), r = o = 1;
        else
          return P(u, p.precision = h, E, I = !0);
      else
        return p.precision = h, u;
    u = l, r += 2;
  }
}
function ni(e) {
  return String(e.s * e.s / 0);
}
function Je(e, t) {
  var n, i, r;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (r = t.length; t.charCodeAt(r - 1) === 48; --r) ;
  if (t = t.slice(i, r), t) {
    if (r -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % O, n < 0 && (i += O), i < r) {
      for (i && e.d.push(+t.slice(0, i)), r -= O; i < r; ) e.d.push(+t.slice(i, i += O));
      t = t.slice(i), i = O - t.length;
    } else
      i -= r;
    for (; i--; ) t += "0";
    e.d.push(+t), I && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Ms(e, t) {
  var n, i, r, a, s, o, u, l, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Jn.test(t)) return Je(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (ks.test(t))
    n = 16, t = t.toLowerCase();
  else if (Os.test(t))
    n = 2;
  else if (Is.test(t))
    n = 8;
  else
    throw Error(Ae + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), o = t.length, a = o - a, r = ei(i, new i(n), a, a * 2)), l = Ke(t, n, me), c = l.length - 1, a = c; l[a] === 0; --a) l.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = ct(l, c), e.d = l, I = !1, s && (e = Z(e, r, o * 4)), u && (e = e.times(Math.abs(u) < 54 ? ie(2, u) : ze.pow(2, u))), I = !0, e);
}
function $s(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : Re(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / dt(5, n)), t = Re(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), o = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(o))));
  return t;
}
function Re(e, t, n, i, r) {
  var a, s, o, u, l = e.precision, c = Math.ceil(l / O);
  for (I = !1, u = n.times(n), o = new e(i); ; ) {
    if (s = Z(o.times(u), new e(t++ * t++), l, 1), o = r ? i.plus(s) : i.minus(s), i = Z(s.times(u), new e(t++ * t++), l, 1), s = o.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === o.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = o, o = i, i = s, s = a;
  }
  return I = !0, s.d.length = c + 1, s;
}
function dt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function ii(e, t) {
  var n, i = t.s < 0, r = ve(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return we = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    we = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return we = pn(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    we = pn(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function Zt(e, t, n, i) {
  var r, a, s, o, u, l, c, d, f, m = e.constructor, T = n !== void 0;
  if (T ? (ue(n, 1, Se), i === void 0 ? i = m.rounding : ue(i, 0, 8)) : (n = m.precision, i = m.rounding), !e.isFinite())
    c = ni(e);
  else {
    for (c = _e(e), s = c.indexOf("."), T ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new m(1), f.e = c.length - s, f.d = Ke(_e(f), 10, r), f.e = f.d.length), d = Ke(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = T ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new m(e), e.d = d, e.e = a, e = Z(e, f, n, i, 0, r), d = e.d, a = e.e, l = Xn), s = d[n], o = r / 2, l = l || d[n + 1] !== void 0, l = i < 4 ? (s !== void 0 || l) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > o || s === o && (i === 4 || l || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, l)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += It.charAt(d[s]);
      if (T) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = Ke(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += It.charAt(d[s]);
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
function mn(e, t) {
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
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ve(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ve(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ve(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(Z(e, t, a, 1)), t = ve(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(Z(e, t, a, 1)), n;
}
function Zs(e) {
  return new this(e).cbrt();
}
function Ys(e) {
  return P(e = new this(e), e.e + 1, 2);
}
function Ks(e, t, n) {
  return new this(e).clamp(t, n);
}
function Js(e) {
  if (!e || typeof e != "object") throw Error(ut + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    Se,
    "rounding",
    0,
    8,
    "toExpNeg",
    -He,
    0,
    "toExpPos",
    0,
    He,
    "maxE",
    0,
    He,
    "minE",
    -He,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], r && (this[n] = Ht[n]), (i = e[n]) !== void 0)
      if (se(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(Ae + n + ": " + i);
  if (n = "crypto", r && (this[n] = Ht[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Yn);
      else
        this[n] = !1;
    else
      throw Error(Ae + n + ": " + i);
  return this;
}
function Qs(e) {
  return new this(e).cos();
}
function eo(e) {
  return new this(e).cosh();
}
function ri(e) {
  var t, n, i;
  function r(a) {
    var s, o, u, l = this;
    if (!(l instanceof r)) return new r(a);
    if (l.constructor = r, vn(a)) {
      l.s = a.s, I ? !a.d || a.e > r.maxE ? (l.e = NaN, l.d = null) : a.e < r.minE ? (l.e = 0, l.d = [0]) : (l.e = a.e, l.d = a.d.slice()) : (l.e = a.e, l.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        l.s = 1 / a < 0 ? -1 : 1, l.e = 0, l.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, l.s = -1) : l.s = 1, a === ~~a && a < 1e7) {
        for (s = 0, o = a; o >= 10; o /= 10) s++;
        I ? s > r.maxE ? (l.e = NaN, l.d = null) : s < r.minE ? (l.e = 0, l.d = [0]) : (l.e = s, l.d = [a]) : (l.e = s, l.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (l.s = NaN), l.e = NaN, l.d = null;
        return;
      }
      return Je(l, a.toString());
    }
    if (u === "string")
      return (o = a.charCodeAt(0)) === 45 ? (a = a.slice(1), l.s = -1) : (o === 43 && (a = a.slice(1)), l.s = 1), Jn.test(a) ? Je(l, a) : Ms(l, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, l.s = -1) : l.s = 1, Je(l, a.toString());
    throw Error(Ae + a);
  }
  if (r.prototype = y, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Js, r.clone = ri, r.isDecimal = vn, r.abs = Us, r.acos = Fs, r.acosh = Gs, r.add = Vs, r.asin = js, r.asinh = zs, r.atan = qs, r.atanh = Ws, r.atan2 = Xs, r.cbrt = Zs, r.ceil = Ys, r.clamp = Ks, r.cos = Qs, r.cosh = eo, r.div = to, r.exp = no, r.floor = io, r.hypot = ro, r.ln = ao, r.log = so, r.log10 = lo, r.log2 = oo, r.max = uo, r.min = co, r.mod = fo, r.mul = ho, r.pow = go, r.random = po, r.round = mo, r.sign = vo, r.sin = bo, r.sinh = _o, r.sqrt = yo, r.sub = Eo, r.sum = wo, r.tan = xo, r.tanh = To, r.trunc = No, e === void 0 && (e = {}), e && e.defaults !== !0)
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
  return P(e = new this(e), e.e + 1, 3);
}
function ro() {
  var e, t, n = new this(0);
  for (I = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return I = !0, new this(1 / 0);
      n = t;
    }
  return I = !0, n.sqrt();
}
function vn(e) {
  return e instanceof ze || e && e.toStringTag === Kn || !1;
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
  return ti(this, arguments, -1);
}
function co() {
  return ti(this, arguments, 1);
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
  var t, n, i, r, a = 0, s = new this(1), o = [];
  if (e === void 0 ? e = this.precision : ue(e, 1, Se), i = Math.ceil(e / O), this.crypto)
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
  for (i = o[--a], e %= O, i && e && (r = ie(10, O - e), o[a] = (i / r | 0) * r); o[a] === 0; a--) o.pop();
  if (a < 0)
    n = 0, o = [0];
  else {
    for (n = -1; o[0] === 0; n -= O) o.shift();
    for (i = 1, r = o[0]; r >= 10; r /= 10) i++;
    i < O && (n -= O - i);
  }
  return s.e = n, s.d = o, s;
}
function mo(e) {
  return P(e = new this(e), e.e + 1, this.rounding);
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
  for (I = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return I = !0, P(n, this.precision, this.rounding);
}
function xo(e) {
  return new this(e).tan();
}
function To(e) {
  return new this(e).tanh();
}
function No(e) {
  return P(e = new this(e), e.e + 1, 1);
}
y[Symbol.for("nodejs.util.inspect.custom")] = y.toString;
y[Symbol.toStringTag] = "Decimal";
var ze = y.constructor = ri(Ht);
rt = new ze(rt);
at = new ze(at);
var Mt = function(e, t) {
  return Mt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Mt(e, t);
};
function ft(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Mt(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var q = function() {
  return q = Object.assign || function(t) {
    for (var n, i = 1, r = arguments.length; i < r; i++) {
      n = arguments[i];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, q.apply(this, arguments);
};
function Co(e, t) {
  var n = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
function Et(e, t, n) {
  if (arguments.length === 2) for (var i = 0, r = t.length, a; i < r; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function wt(e, t) {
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
function ai(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function si(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function So(e, t) {
  var n = e.length === 1 ? Ao : ai;
  return si(e, this, n, t.cache.create(), t.serializer);
}
function Bo(e, t) {
  return si(e, this, ai, t.cache.create(), t.serializer);
}
var Po = function() {
  return JSON.stringify(arguments);
};
function Yt() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
Yt.prototype.get = function(e) {
  return this.cache[e];
};
Yt.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var Oo = {
  create: function() {
    return new Yt();
  }
}, xt = {
  variadic: Bo
}, U;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(U || (U = {}));
var J;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(J || (J = {}));
var De;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(De || (De = {}));
function bn(e) {
  return e.type === J.literal;
}
function ko(e) {
  return e.type === J.argument;
}
function oi(e) {
  return e.type === J.number;
}
function li(e) {
  return e.type === J.date;
}
function ui(e) {
  return e.type === J.time;
}
function ci(e) {
  return e.type === J.select;
}
function di(e) {
  return e.type === J.plural;
}
function Io(e) {
  return e.type === J.pound;
}
function fi(e) {
  return e.type === J.tag;
}
function hi(e) {
  return !!(e && typeof e == "object" && e.type === De.number);
}
function $t(e) {
  return !!(e && typeof e == "object" && e.type === De.dateTime);
}
var gi = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Ho = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Ro(e) {
  var t = {};
  return e.replace(Ho, function(n) {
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
function Mo(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Do).filter(function(f) {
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
function $o(e) {
  return e.replace(/^(.*?)-/, "");
}
var _n = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, pi = /^(@+)?(\+|#+)?[rs]?$/g, Uo = /(\*)(0+)|(#+)(0+)|(0+)/g, mi = /^(0+)$/;
function yn(e) {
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
function Fo(e) {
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
function En(e) {
  var t = {}, n = vi(e);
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
        t.style = "unit", t.unit = $o(r.options[0]);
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
        t = q(q(q({}, t), { notation: "scientific" }), r.options.reduce(function(u, l) {
          return q(q({}, u), En(l));
        }, {}));
        continue;
      case "engineering":
        t = q(q(q({}, t), { notation: "engineering" }), r.options.reduce(function(u, l) {
          return q(q({}, u), En(l));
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
        r.options[0].replace(Uo, function(u, l, c, d, f, m) {
          if (l)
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
    if (mi.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (_n.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(_n, function(u, l, c, d, f, m) {
        return c === "*" ? t.minimumFractionDigits = l.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && m ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + m.length) : (t.minimumFractionDigits = l.length, t.maximumFractionDigits = l.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = q(q({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = q(q({}, t), yn(a)));
      continue;
    }
    if (pi.test(r.stem)) {
      t = q(q({}, t), yn(r.stem));
      continue;
    }
    var s = vi(r.stem);
    s && (t = q(q({}, t), s));
    var o = Fo(r.stem);
    o && (t = q(q({}, t), o));
  }
  return t;
}
var Xe = {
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
      var s = 1 + (a & 1), o = a < 2 ? 1 : 3 + (a >> 1), u = "a", l = jo(t);
      for ((l == "H" || l == "k") && (o = 0); o-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = l + n;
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
  var r = Xe[i || ""] || Xe[n || ""] || Xe["".concat(n, "-001")] || Xe["001"];
  return r[0];
}
var Tt, zo = new RegExp("^".concat(gi.source, "*")), qo = new RegExp("".concat(gi.source, "*$"));
function G(e, t) {
  return { start: e, end: t };
}
var Wo = !!String.prototype.startsWith && "_a".startsWith("a", 1), Xo = !!String.fromCodePoint, Zo = !!Object.fromEntries, Yo = !!String.prototype.codePointAt, Ko = !!String.prototype.trimStart, Jo = !!String.prototype.trimEnd, Qo = !!Number.isSafeInteger, el = Qo ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Ut = !0;
try {
  var tl = _i("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ut = ((Tt = tl.exec("a")) === null || Tt === void 0 ? void 0 : Tt[0]) === "a";
} catch {
  Ut = !1;
}
var wn = Wo ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Ft = Xo ? String.fromCodePoint : (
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
), xn = (
  // native
  Zo ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], o = a[1];
        n[s] = o;
      }
      return n;
    }
  )
), bi = Yo ? (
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
function _i(e, t) {
  return new RegExp(e, t);
}
var Gt;
if (Ut) {
  var Tn = _i("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Gt = function(t, n) {
    var i;
    Tn.lastIndex = n;
    var r = Tn.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Gt = function(t, n) {
    for (var i = []; ; ) {
      var r = bi(t, n);
      if (r === void 0 || yi(r) || ol(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return Ft.apply(void 0, i);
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
            var o = this.clonePosition();
            this.bump(), r.push({
              type: J.pound,
              location: G(o, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(U.UNMATCHED_CLOSING_TAG, G(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && Vt(this.peek() || 0)) {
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
            type: J.literal,
            value: "<".concat(r, "/>"),
            location: G(i, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var s = a.val, o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Vt(this.char()))
            return this.error(U.INVALID_TAG, G(o, this.clonePosition()));
          var u = this.clonePosition(), l = this.parseTagName();
          return r !== l ? this.error(U.UNMATCHED_CLOSING_TAG, G(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: J.tag,
              value: r,
              children: s,
              location: G(i, this.clonePosition())
            },
            err: null
          } : this.error(U.INVALID_TAG, G(o, this.clonePosition())));
        } else
          return this.error(U.UNCLOSED_TAG, G(i, this.clonePosition()));
      } else
        return this.error(U.INVALID_TAG, G(i, this.clonePosition()));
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
        var o = this.tryParseLeftAngleBracket();
        if (o) {
          r += o;
          continue;
        }
        break;
      }
      var u = G(i, this.clonePosition());
      return {
        val: { type: J.literal, value: r, location: u },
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
      return Ft.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), Ft(i));
    }, e.prototype.parseArgument = function(t, n) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(U.EXPECT_ARGUMENT_CLOSING_BRACE, G(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(U.EMPTY_ARGUMENT, G(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r)
        return this.error(U.MALFORMED_ARGUMENT, G(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(U.EXPECT_ARGUMENT_CLOSING_BRACE, G(i, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: J.argument,
              // value does not include the opening and closing braces.
              value: r,
              location: G(i, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(U.EXPECT_ARGUMENT_CLOSING_BRACE, G(i, this.clonePosition())) : this.parseArgumentOptions(t, n, r, i);
        default:
          return this.error(U.MALFORMED_ARGUMENT, G(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = Gt(this.message, n), r = n + i.length;
      this.bumpTo(r);
      var a = this.clonePosition(), s = G(t, a);
      return { value: i, location: s };
    }, e.prototype.parseArgumentOptions = function(t, n, i, r) {
      var a, s = this.clonePosition(), o = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (o) {
        case "":
          return this.error(U.EXPECT_ARGUMENT_TYPE, G(s, u));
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
            var f = il(d.val);
            if (f.length === 0)
              return this.error(U.EXPECT_ARGUMENT_STYLE, G(this.clonePosition(), this.clonePosition()));
            var m = G(c, this.clonePosition());
            l = { style: f, styleLocation: m };
          }
          var T = this.tryParseArgumentClose(r);
          if (T.err)
            return T;
          var v = G(r, this.clonePosition());
          if (l && wn(l == null ? void 0 : l.style, "::", 0)) {
            var L = nl(l.style.slice(2));
            if (o === "number") {
              var d = this.parseNumberSkeletonFromString(L, l.styleLocation);
              return d.err ? d : {
                val: { type: J.number, value: i, location: v, style: d.val },
                err: null
              };
            } else {
              if (L.length === 0)
                return this.error(U.EXPECT_DATE_TIME_SKELETON, v);
              var p = L;
              this.locale && (p = Vo(L, this.locale));
              var f = {
                type: De.dateTime,
                pattern: p,
                location: l.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Ro(p) : {}
              }, E = o === "date" ? J.date : J.time;
              return {
                val: { type: E, value: i, location: v, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: o === "number" ? J.number : o === "date" ? J.date : J.time,
              value: i,
              location: v,
              style: (a = l == null ? void 0 : l.style) !== null && a !== void 0 ? a : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var h = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(U.EXPECT_SELECT_ARGUMENT_OPTIONS, G(h, q({}, h)));
          this.bumpSpace();
          var _ = this.parseIdentifierIfPossible(), w = 0;
          if (o !== "select" && _.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(U.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, G(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(U.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, U.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), _ = this.parseIdentifierIfPossible(), w = d.val;
          }
          var b = this.tryParsePluralOrSelectOptions(t, o, n, _);
          if (b.err)
            return b;
          var T = this.tryParseArgumentClose(r);
          if (T.err)
            return T;
          var A = G(r, this.clonePosition());
          return o === "select" ? {
            val: {
              type: J.select,
              value: i,
              options: xn(b.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: J.plural,
              value: i,
              options: xn(b.val),
              offset: w,
              pluralType: o === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(U.INVALID_ARGUMENT_TYPE, G(s, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(U.EXPECT_ARGUMENT_CLOSING_BRACE, G(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var r = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(U.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, G(r, this.clonePosition()));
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
        i = Mo(t);
      } catch {
        return this.error(U.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: De.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Go(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, r) {
      for (var a, s = !1, o = [], u = /* @__PURE__ */ new Set(), l = r.value, c = r.location; ; ) {
        if (l.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(U.EXPECT_PLURAL_ARGUMENT_SELECTOR, U.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = G(d, this.clonePosition()), l = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(l))
          return this.error(n === "select" ? U.DUPLICATE_SELECT_ARGUMENT_SELECTOR : U.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        l === "other" && (s = !0), this.bumpSpace();
        var m = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? U.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : U.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, G(this.clonePosition(), this.clonePosition()));
        var T = this.parseMessage(t + 1, n, i);
        if (T.err)
          return T;
        var v = this.tryParseArgumentClose(m);
        if (v.err)
          return v;
        o.push([
          l,
          {
            value: T.val,
            location: G(m, this.clonePosition())
          }
        ]), u.add(l), this.bumpSpace(), a = this.parseIdentifierIfPossible(), l = a.value, c = a.location;
      }
      return o.length === 0 ? this.error(n === "select" ? U.EXPECT_SELECT_ARGUMENT_SELECTOR : U.EXPECT_PLURAL_ARGUMENT_SELECTOR, G(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(U.MISSING_OTHER_CLAUSE, G(this.clonePosition(), this.clonePosition())) : { val: o, err: null };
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
      var u = G(r, this.clonePosition());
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
      if (wn(this.message, t, this.offset())) {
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
function Vt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function al(e) {
  return Vt(e) || e === 47;
}
function sl(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function yi(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function ol(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function jt(e) {
  e.forEach(function(t) {
    if (delete t.location, ci(t) || di(t))
      for (var n in t.options)
        delete t.options[n].location, jt(t.options[n].value);
    else oi(t) && hi(t.style) || (li(t) || ui(t)) && $t(t.style) ? delete t.style.location : fi(t) && jt(t.children);
  });
}
function ll(e, t) {
  t === void 0 && (t = {}), t = q({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new rl(e, t).parse();
  if (n.err) {
    var i = SyntaxError(U[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || jt(n.val), n.val;
}
var Me;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(Me || (Me = {}));
var ht = (
  /** @class */
  function(e) {
    ft(t, e);
    function t(n, i, r) {
      var a = e.call(this, n) || this;
      return a.code = i, a.originalMessage = r, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Nn = (
  /** @class */
  function(e) {
    ft(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), Me.INVALID_VALUE, a) || this;
    }
    return t;
  }(ht)
), ul = (
  /** @class */
  function(e) {
    ft(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), Me.INVALID_VALUE, r) || this;
    }
    return t;
  }(ht)
), cl = (
  /** @class */
  function(e) {
    ft(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), Me.MISSING_VALUE, i) || this;
    }
    return t;
  }(ht)
), oe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(oe || (oe = {}));
function dl(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== oe.literal || n.type !== oe.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function fl(e) {
  return typeof e == "function";
}
function Qe(e, t, n, i, r, a, s) {
  if (e.length === 1 && bn(e[0]))
    return [
      {
        type: oe.literal,
        value: e[0].value
      }
    ];
  for (var o = [], u = 0, l = e; u < l.length; u++) {
    var c = l[u];
    if (bn(c)) {
      o.push({
        type: oe.literal,
        value: c.value
      });
      continue;
    }
    if (Io(c)) {
      typeof a == "number" && o.push({
        type: oe.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new cl(d, s);
    var f = r[d];
    if (ko(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), o.push({
        type: typeof f == "string" ? oe.literal : oe.object,
        value: f
      });
      continue;
    }
    if (li(c)) {
      var m = typeof c.style == "string" ? i.date[c.style] : $t(c.style) ? c.style.parsedOptions : void 0;
      o.push({
        type: oe.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (ui(c)) {
      var m = typeof c.style == "string" ? i.time[c.style] : $t(c.style) ? c.style.parsedOptions : i.time.medium;
      o.push({
        type: oe.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (oi(c)) {
      var m = typeof c.style == "string" ? i.number[c.style] : hi(c.style) ? c.style.parsedOptions : void 0;
      m && m.scale && (f = f * (m.scale || 1)), o.push({
        type: oe.literal,
        value: n.getNumberFormat(t, m).format(f)
      });
      continue;
    }
    if (fi(c)) {
      var T = c.children, v = c.value, L = r[v];
      if (!fl(L))
        throw new ul(v, "function", s);
      var p = Qe(T, t, n, i, r, a), E = L(p.map(function(w) {
        return w.value;
      }));
      Array.isArray(E) || (E = [E]), o.push.apply(o, E.map(function(w) {
        return {
          type: typeof w == "string" ? oe.literal : oe.object,
          value: w
        };
      }));
    }
    if (ci(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new Nn(c.value, f, Object.keys(c.options), s);
      o.push.apply(o, Qe(h.value, t, n, i, r));
      continue;
    }
    if (di(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new ht(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, Me.MISSING_INTL_API, s);
        var _ = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[_] || c.options.other;
      }
      if (!h)
        throw new Nn(c.value, f, Object.keys(c.options), s);
      o.push.apply(o, Qe(h.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return dl(o);
}
function hl(e, t) {
  return t ? q(q(q({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = q(q({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function gl(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = hl(e[i], t[i]), n;
  }, q({}, e)) : e;
}
function Nt(e) {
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
    getNumberFormat: wt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.number),
      strategy: xt.variadic
    }),
    getDateTimeFormat: wt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.dateTime),
      strategy: xt.variadic
    }),
    getPluralRules: wt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.pluralRules),
      strategy: xt.variadic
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
        var l = a.formatToParts(u);
        if (l.length === 1)
          return l[0].value;
        var c = l.reduce(function(d, f) {
          return !d.length || f.type !== oe.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return Qe(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var o = Co(s, ["formatters"]);
        this.ast = e.__parse(t, q(q({}, o), { locale: this.resolvedLocale }));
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
    const o = !Object.values(s || {}).find((l) => typeof l == "function"), u = n(a);
    return new vl(r, u, void 0, {
      ignoreTag: o
    }).format(s);
  } });
}, _l = () => (e, t) => (t.setFinalFormatter(bl()), e), yl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, El = "Set your own", wl = "Other", xl = "Pick an amount", Tl = "Close", Nl = "Copy", Cl = "Copied", Ll = "Copy failed", Al = "Select a color", Sl = "Color picker", Bl = "Color picker for {label}", Pl = "Open color picker. Current color: {color}", Ol = "Open color picker. No color selected", kl = "Clear color selection", Il = {
  rules: yl,
  set_your_own: El,
  amount_picker_other: wl,
  amount_picker_empty: xl,
  close: Tl,
  copy: Nl,
  copied: Cl,
  copy_failed: Ll,
  select_a_color: Al,
  color_picker: Sl,
  color_picker_for: Bl,
  color_picker_open: Pl,
  color_picker_open_empty: Ol,
  clear_color: kl
}, Hl = ["en"], Rl = [...Hl, "en-US"], Dl = {
  en: Il
}, Ei = fa().use(ha()).use(Wr()).use(_l()), Ml = window.location.hostname.startsWith("deploy-preview");
Ml && Ei.use(da({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const ge = Ei.init({
  availableLanguages: [...Rl],
  language: "en",
  staticData: Dl
}), $l = (e) => e == null ? !0 : Number(e) >= 0 && new ze(Number(e)).modulo(0.01).toNumber() === 0, Ul = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : ge.t("rules.positive_integer"), Fl = (e = 240) => (t) => (t || "").length <= e || ge.t("rules.max_length", { limit: e }), Gl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || ge.t("rules.min_length", { limit: e }), Vl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || ge.t("rules.max_value", { limit: e }), jl = (e = 0, t) => (n) => Number(n) >= e || t || ge.t("rules.min_value", { limit: e }), zl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || ge.t("rules.url");
  }
  return !e || ge.t("rules.required");
}, ql = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Wl = (e) => !!e || ge.t("rules.required"), Xl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || ge.t("rules.email"), Zl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Yl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || ge.t("form_hint_password_complexity"), Kl = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, Jl = (e) => (t) => (t == null ? void 0 : t.length) >= e || ge.t("rules.array_min_length", { limit: e }), wi = Y({
  data() {
    return {
      rules: {
        arrayMinLength: Jl,
        domain: ql,
        email: Xl,
        emailName: Zl,
        maxlength: Fl,
        maxTwoDecimal: $l,
        maxValue: Vl,
        minlength: Gl,
        minValue: jl,
        password: Yl,
        positiveInteger: Ul,
        required: Wl,
        unique: Kl,
        url: zl
      }
    };
  }
}), Ql = Y({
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
function eu(e, t, n, i, r, a) {
  return x(), K(On, be({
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
  }), ot({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: D(() => [
        Q(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const xi = /* @__PURE__ */ ne(Ql, [["render", eu], ["__scopeId", "data-v-7750213e"]]), tu = /* @__PURE__ */ Y({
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
    const n = e, i = t, r = ee(!1), a = ee(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), o = k(() => {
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
    return (c, d) => (x(), K(Pn, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: D(({ props: f }) => [
        W(On, be({ ...c.$attrs, ...f }, {
          "model-value": o.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (m) => m || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: D(() => [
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
}), nu = { class: "gs-action-button__label" }, iu = { class: "gs-action-button__item-content" }, ru = { class: "gs-action-button__item-text" }, au = { class: "gs-action-button__item-title" }, su = { class: "gs-action-button__item-description" }, ou = /* @__PURE__ */ Y({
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
    return (o, u) => (x(), K(V(Bn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: D(({ props: l }) => [
        W(V(zi), be(l, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: D(() => [
            W(V(xe), { size: "20" }, {
              default: D(() => [...u[0] || (u[0] = [
                de("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: D(() => [
            W(V(xe), { size: "20" }, {
              default: D(() => [...u[1] || (u[1] = [
                de("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: D(() => [
            H("span", nu, $(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: D(() => [
        W(V(Vi), {
          class: "gs-action-button__menu",
          style: he(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: D(() => [
            (x(!0), S(re, null, le(n.items, (l, c) => (x(), K(V(ji), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(l, c)
            }, {
              default: D(() => [
                H("div", iu, [
                  W(V(xe), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: D(() => [
                      de($(l.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  H("div", ru, [
                    H("span", au, $(l.title), 1),
                    H("span", su, $(l.text), 1)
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
}), lu = /* @__PURE__ */ ne(ou, [["__scopeId", "data-v-b5e0b226"]]), uu = ["aria-disabled", "aria-label"], cu = /* @__PURE__ */ Y({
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
    const n = e, i = t, r = k(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), a = (s) => {
      n.disabled || i("click", s);
    };
    return (s, o) => (x(), S("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: te(r.value),
      style: he({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: a
    }, [
      Q(s.$slots, "default", {}, void 0, !0)
    ], 14, uu));
  }
}), zt = /* @__PURE__ */ ne(cu, [["__scopeId", "data-v-cc98c1b9"]]), du = { class: "gs-tooltip" }, fu = { class: "gs-tooltip__popup" }, hu = /* @__PURE__ */ Y({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = k(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = k(() => t.placement || "top");
    return (r, a) => (x(), S("div", du, [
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
        "z-index": "2"
      }, {
        activator: D(({ props: s }) => [
          r.$slots.activator ? Q(r.$slots, "activator", { props: s }, void 0, !0, 0) : (x(), S("div", be({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, s), [
            W(Xt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: D(() => [
          H("div", fu, $(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Ti = /* @__PURE__ */ ne(hu, [["__scopeId", "data-v-f2322950"]]), gu = { class: "gs-preset-input" }, pu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, mu = { class: "gs-preset-input__card-content" }, vu = { class: "gs-preset-input__card-label" }, bu = { class: "gs-preset-input__card-value" }, _u = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, yu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Eu = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, wu = /* @__PURE__ */ Y({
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
    const { t: n } = $e(), i = e, r = k(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = ee(!1);
    qt(() => {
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
    return (c, d) => (x(), S("div", gu, [
      H("div", pu, [
        (x(!0), S(re, null, le(i.presets, (f, m) => (x(), K(zt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === m && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (T) => u(m)
        }, {
          default: D(() => [
            H("div", mu, [
              H("div", vu, [
                de($(f.label) + " ", 1),
                f.info ? (x(), K(Ti, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : j("", !0)
              ]),
              H("div", bu, $(i.prefix || "") + $(f.value) + $(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        W(zt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: l
        }, {
          default: D(() => [
            H("div", _u, [
              H("div", yu, $(V(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (x(), S("div", Eu, [
        W(xi, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": o
        }, ot({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: D(() => [
              H("strong", null, $(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : j("", !0)
    ]));
  }
}), xu = /* @__PURE__ */ ne(wu, [["__scopeId", "data-v-4fa71879"]]), Tu = {
  key: 0,
  class: "simple-table__loading"
}, Nu = { class: "simple-table__header" }, Cu = ["aria-hidden"], Lu = {
  key: 2,
  class: "simple-table__empty"
}, Au = /* @__PURE__ */ Y({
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
    const n = e, i = t, r = k(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, o) => (x(), S("div", {
      class: te(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: he(r.value)
    }, [
      e.loading ? (x(), S("div", Tu, [
        (x(!0), S(re, null, le(e.skeletonRowCount, (u) => (x(), K(er, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (x(), S(re, { key: 1 }, [
        H("div", Nu, [
          (x(!0), S(re, null, le(e.columns, (u) => (x(), S("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, $(u.label), 9, Cu))), 128))
        ]),
        (x(!0), S(re, null, le(e.items, (u) => (x(), K(je(e.rowsClickable ? "button" : "div"), be({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (l) => a(u)
        }), {
          default: D(() => [
            Q(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (x(), S("div", Lu, [
        Q(s.$slots, "empty")
      ]))
    ], 6));
  }
}), Su = {
  key: 1,
  class: "gs-layout-card__description"
}, Bu = {
  key: 0,
  class: "gs-layout-card__actions"
}, Pu = {
  key: 1,
  class: "gs-layout-card__body"
}, Ou = {
  key: 2,
  class: "gs-layout-card__footer"
}, ku = /* @__PURE__ */ Y({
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
    const t = e, n = Sn(), i = An(), r = k(() => [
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
    ]), a = k(() => {
      const s = { ...n };
      return delete s.class, s;
    });
    return (s, o) => (x(), S("section", be({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (x(), S("header", {
        key: 0,
        class: te([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        Q(s.$slots, "header", {}, () => [
          H("div", {
            class: te([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (x(), K(je(e.titleTag), {
              key: 0,
              class: te(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: D(() => [
                de($(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : j("", !0),
            e.description ? (x(), S("p", Su, $(e.description), 1)) : j("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (x(), S("div", Bu, [
          Q(s.$slots, "actions", {}, void 0, !0)
        ])) : j("", !0)
      ], 2)) : j("", !0),
      s.$slots.default ? (x(), S("div", Pu, [
        Q(s.$slots, "default", {}, void 0, !0)
      ])) : j("", !0),
      s.$slots.footer ? (x(), S("div", Ou, [
        Q(s.$slots, "footer", {}, void 0, !0)
      ])) : j("", !0)
    ], 16));
  }
}), Iu = /* @__PURE__ */ ne(ku, [["__scopeId", "data-v-184a34e0"]]), Hu = {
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
}, Ru = tr({
  icons: {
    defaultSet: "mdi",
    aliases: ir,
    sets: {
      mdi: nr
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Hu
    }
  }
});
function Du(e) {
  e.use(ga, { tolgee: ge }).use(Ru);
}
const Mu = {
  GsButton: gr,
  GsAlertBar: dr,
  GsFilter: _s,
  GsMediaCard: Za,
  GsAmountPicker: Fa,
  GsSideSheet: ns,
  GsEmptyState: ls,
  GsCopyButton: qn,
  GsCodeBlock: Ta,
  GsColorPicker: Aa,
  GsTabs: Ts,
  GsTag: Ls,
  GsSelect: Ss,
  GsDivider: Ps,
  GsInput: xi,
  GsDateInput: tu,
  RulesMixin: wi,
  GsActionButton: lu,
  GsActionCard: zt,
  GsTooltip: Ti,
  GsPresetInput: xu,
  GsSimpleTable: Au,
  GsLayoutCard: Iu
}, tc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    Du(e);
    for (const [t, n] of Object.entries(Mu))
      e.component(t, n);
  }
};
export {
  lu as GsActionButton,
  zt as GsActionCard,
  dr as GsAlertBar,
  Fa as GsAmountPicker,
  gr as GsButton,
  Ta as GsCodeBlock,
  Aa as GsColorPicker,
  qn as GsCopyButton,
  tu as GsDateInput,
  Ps as GsDivider,
  ls as GsEmptyState,
  _s as GsFilter,
  xi as GsInput,
  Iu as GsLayoutCard,
  Za as GsMediaCard,
  xu as GsPresetInput,
  Ss as GsSelect,
  ns as GsSideSheet,
  Au as GsSimpleTable,
  Ts as GsTabs,
  Ls as GsTag,
  Ti as GsTooltip,
  wi as RulesMixin,
  tc as default
};
