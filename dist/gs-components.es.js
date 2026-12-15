import { defineComponent as ee, computed as I, openBlock as T, createElementBlock as P, normalizeClass as ae, createElementVNode as H, createVNode as j, unref as $, createCommentVNode as W, withDirectives as Oi, createBlock as ne, resolveDynamicComponent as Ke, normalizeStyle as be, withCtx as F, createTextVNode as ge, toDisplayString as G, renderSlot as ie, inject as kn, onMounted as dt, ref as J, onBeforeMount as Bi, onUnmounted as On, shallowRef as Ii, getCurrentScope as Hi, onScopeDispose as Ri, onBeforeUnmount as ft, Fragment as he, renderList as _e, mergeProps as me, withKeys as Ve, withModifiers as Ne, createSlots as ht, watch as ke, nextTick as Ue, h as Di, Comment as Mi, Text as $i, useId as Ui, useAttrs as Jt, normalizeProps as Fi, guardReactiveProps as Gi, getCurrentInstance as Vi, useSlots as ji } from "vue";
import { VIcon as ye, VProgressCircular as zi, VMenu as Qt, VCard as qi, VCardText as Wi, VColorPicker as Xi, VTextField as Zi, VInput as Yi, VDialog as Ki, VList as Ji, VListItem as Qi, VBtn as er } from "vuetify/components";
import { Ripple as tr } from "vuetify/directives";
import { VBtn as Qe } from "vuetify/components/VBtn";
import { VDatePickerMonths as nr, VDatePickerYears as ir, VDatePickerMonth as rr } from "vuetify/components/VDatePicker";
import { VSpacer as ar } from "vuetify/components/VGrid";
import { VSheet as sr } from "vuetify/components/VSheet";
import { VIcon as en } from "vuetify/components/VIcon";
import { VMenu as Bn } from "vuetify/components/VMenu";
import { VSelect as or } from "vuetify/components/VSelect";
import { VTextField as In } from "vuetify/components/VTextField";
import { VTooltip as lr } from "vuetify/components/VTooltip";
import { VSkeletonLoader as ur } from "vuetify/components/VSkeletonLoader";
const cr = { class: "d-flex" }, dr = { class: "gs-alert-bar__content" }, fr = { class: "gs-alert-bar__icon" }, hr = { class: "d-flex flex-column" }, gr = ["innerHTML"], pr = ["innerHTML"], mr = /* @__PURE__ */ ee({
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
    return (i, r) => (T(), P("div", {
      class: ae(n.value),
      role: "alert"
    }, [
      H("div", cr, [
        H("div", dr, [
          H("div", fr, [
            j($(ye), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          H("div", hr, [
            e.title ? (T(), P("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, gr)) : W("", !0),
            H("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, pr)
          ])
        ])
      ])
    ], 2));
  }
}), se = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, r] of t)
    n[i] = r;
  return n;
}, vr = /* @__PURE__ */ se(mr, [["__scopeId", "data-v-5fb92636"]]), br = {
  key: 1,
  class: "text"
}, _r = /* @__PURE__ */ ee({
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
    const t = e, n = I(() => t.href ? "a" : t.tag || "button"), i = I(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = I(() => [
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
    return (s, l) => Oi((T(), ne(Ke(n.value), {
      class: ae(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: be({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: F(() => [
        t.icon && !t.loading ? (T(), ne($(ye), {
          key: 0,
          class: "icon"
        }, {
          default: F(() => [
            ge(G(t.icon), 1)
          ]),
          _: 1
        })) : W("", !0),
        s.$slots.default ? (T(), P("span", br, [
          ie(s.$slots, "default", {}, void 0, !0)
        ])) : W("", !0),
        t.loading ? (T(), ne($(zi), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : W("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [tr, i.value]
    ]);
  }
}), yr = /* @__PURE__ */ se(_r, [["__scopeId", "data-v-c9c252f8"]]);
var wr = Object.defineProperty, Er = Object.defineProperties, xr = Object.getOwnPropertyDescriptors, st = Object.getOwnPropertySymbols, Hn = Object.prototype.hasOwnProperty, Rn = Object.prototype.propertyIsEnumerable, on = (e, t, n) => t in e ? wr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ge = (e, t) => {
  for (var n in t || (t = {}))
    Hn.call(t, n) && on(e, n, t[n]);
  if (st)
    for (var n of st(t))
      Rn.call(t, n) && on(e, n, t[n]);
  return e;
}, Tr = (e, t) => Er(e, xr(t)), Dn = (e, t) => {
  var n = {};
  for (var i in e)
    Hn.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && st)
    for (var i of st(e))
      t.indexOf(i) < 0 && Rn.call(e, i) && (n[i] = e[i]);
  return n;
}, ln;
function Ar(e, t) {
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
function gt(e) {
  return !!(e && typeof e.then == "function");
}
function tt(e, t) {
  return gt(e) ? Promise.resolve(e).then(t) : t(e);
}
function xt(e, t, n) {
  function i(r) {
    const a = t(r);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const r = n();
    return gt(r) ? r.catch(i) : r;
  } catch (r) {
    i(r);
  }
}
function un(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function Lr(e) {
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
function Nr(e, t) {
  return Lr(t) ? we(t == null ? void 0 : t[e]) : we(t);
}
function Bt(e) {
  return Array.from(new Set(e));
}
function $n(e) {
  return e && e.replace(/\/+$/, "");
}
function Cr(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Sr = (e, t) => fetch(e, t);
function Pr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Un = (e = Sr) => (t, n) => {
  let i = Pr(n == null ? void 0 : n.headers);
  return i["x-api-key"] && (i = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, i)), e(t, Object.assign(Object.assign({}, n), { headers: i }));
};
function Ae(e) {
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
function kr(e, t, n) {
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
function Or(e, t) {
  let n = !0;
  function i() {
    return n;
  }
  const r = Object.freeze({
    onPendingLanguageChange: Ae(i),
    onLanguageChange: Ae(i),
    onLoadingChange: Ae(i),
    onFetchingChange: Ae(i),
    onInitialLoaded: Ae(i),
    onRunningChange: Ae(i),
    onCacheChange: Ae(i),
    onUpdate: kr(i, e, t),
    onPermanentChange: Ae(i),
    onError: Ae(i),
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
class Br extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class dn extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Fn = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, i]) => {
    if (i != null) {
      if (typeof i == "object") {
        Fn(i).forEach((r, a) => {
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
}, Le = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Ir(e, t, n, i, r, a, s) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let o = {}, c = 0;
  function d(v, N, g) {
    const y = Le(v);
    u.set(y, {
      data: Fn(N),
      version: g
    }), e.onCacheChange.emit(v);
  }
  async function f(v) {
    function N(h) {
      const p = new cn(v, h);
      throw e.onError.emit(p), console.error(p), p;
    }
    const g = t(v);
    if (gt(g)) {
      const h = await g.catch(N);
      if (h !== void 0)
        return h;
    }
    const y = o[Le(v)];
    if (typeof y == "function")
      try {
        return await y();
      } catch (h) {
        N(h);
      }
    else
      return y;
  }
  async function m(v, N) {
    let g;
    if (N)
      try {
        g = await n(v);
      } catch (y) {
        const h = new cn(v, y, !0);
        e.onError.emit(h), console.warn(h);
      }
    return g || (g = await f(v)), g;
  }
  const A = Object.freeze({
    addStaticData(v) {
      v && (o = Object.assign(Object.assign({}, o), v), Object.entries(v).forEach(([N, g]) => {
        if (typeof g != "function") {
          const y = Xe(N), h = u.get(N);
          (!h || h.version === 0) && d(y, g, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(v, N) {
      d(v, N, c);
    },
    exists(v, N = !1) {
      const g = u.get(Le(v));
      return g && N ? g.version === c : !!g;
    },
    getRecord(v) {
      var N;
      return (N = u.get(Le(i(v)))) === null || N === void 0 ? void 0 : N.data;
    },
    getTranslation(v, N) {
      var g;
      return (g = u.get(Le(v))) === null || g === void 0 ? void 0 : g.data.get(N);
    },
    getTranslationNs(v, N, g) {
      var y;
      for (const h of v)
        for (const p of N) {
          const E = (y = u.get(Le({ language: p, namespace: h }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (E != null)
            return [h];
        }
      return Bt(v);
    },
    getTranslationFallback(v, N, g) {
      var y;
      for (const h of v)
        for (const p of N) {
          const E = (y = u.get(Le({ language: p, namespace: h }))) === null || y === void 0 ? void 0 : y.data.get(g);
          if (E != null)
            return E;
        }
    },
    changeTranslation(v, N, g) {
      var y;
      const h = (y = u.get(Le(v))) === null || y === void 0 ? void 0 : y.data;
      h == null || h.set(N, g), e.onCacheChange.emit(Object.assign(Object.assign({}, v), { key: N }));
    },
    isFetching(v) {
      if (r())
        return !0;
      if (v === void 0)
        return l.size > 0;
      const N = we(v);
      return !!Array.from(l.keys()).find((g) => N.includes(Xe(g).namespace));
    },
    isLoading(v, N) {
      const g = we(N);
      return !!(r() || Array.from(l.keys()).find((y) => {
        const h = Xe(y);
        return (!g.length || g.includes(h.namespace)) && !A.exists({
          namespace: h.namespace,
          language: v
        });
      }));
    },
    async loadRecords(v, N) {
      const g = v.map((h) => {
        const p = i(h), E = Le(p), b = l.get(E);
        if (b)
          return {
            new: !1,
            promise: b,
            keyObject: p,
            cacheKey: E
          };
        const C = m(p, N) || Promise.resolve(void 0);
        return l.set(E, C), {
          new: !0,
          promise: C,
          keyObject: p,
          cacheKey: E
        };
      });
      a.notify(), s.notify();
      const y = await Promise.all(g.map((h) => h.promise));
      return g.forEach((h, p) => {
        const E = l.get(h.cacheKey) !== h.promise;
        if (h.new && !E) {
          l.delete(h.cacheKey);
          const b = y[p];
          b ? A.addRecord(h.keyObject, b) : A.getRecord(h.keyObject) || A.addRecord(h.keyObject, {});
        }
      }), a.notify(), s.notify(), g.map((h) => A.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([N, g]) => Object.assign(Object.assign({}, Xe(N)), { data: g.data }));
    }
  });
  return A;
}
function Gn(e, t) {
  var n = {};
  for (var i in e)
    Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, i = Object.getOwnPropertySymbols(e); r < i.length; r++)
      t.indexOf(i[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[r]) && (n[i[r]] = e[i[r]]);
  return n;
}
const Hr = {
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
}, It = "invalid", Rr = "https://app.tolgee.io", Dr = ({ key: e }) => e, Mr = {
  defaultNs: "",
  observerOptions: Hr,
  observerType: "invisible",
  onFormatError: It,
  apiUrl: Rr,
  fetch: Un(),
  onTranslationMissing: Dr
}, Ht = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function fn(e, t) {
  const n = Ht(Mr, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = $n(n.apiUrl), e != null && e.fetch && (n.fetch = Un(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function $r(e, t, n, i, r, a, s, l) {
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
  }, c = async ({ keysAndDefaults: _, target: S }) => {
    var w;
    const L = _.map(({ key: k, ns: Q, defaultValue: oe }) => ({
      key: k,
      defaultValue: oe,
      fallbackNamespaces: i(Q),
      namespace: r({ key: k, ns: Q })[0],
      translation: a({
        key: k,
        ns: Q
      })
    }));
    (w = o.ui) === null || w === void 0 || w.handleElementClick(L, S);
  }, d = (_, S) => {
    var w;
    return ((w = o.observer) === null || w === void 0 ? void 0 : w.findPositions(_, S)) || [];
  };
  function f(_) {
    const S = a({
      key: _.key,
      ns: _.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, _), { translation: S, formatEnabled: !0 }));
  }
  function m() {
    return { fetch: t().fetch };
  }
  function A(_) {
    o.observer = _ == null ? void 0 : _();
  }
  function v() {
    return !!o.observer;
  }
  function N(_) {
    _ && o.formatters.push(_);
  }
  function g(_) {
    o.finalFormatter = _;
  }
  function y(_) {
    u.ui = _;
  }
  function h() {
    return !!u.ui;
  }
  function p(_) {
    o.languageStorage = _;
  }
  function E(_) {
    o.languageDetector = _;
  }
  function b() {
    return xt(l.onError, (_) => new dn("Tolgee: Failed to load language", _), () => {
      var _;
      return (_ = o.languageStorage) === null || _ === void 0 ? void 0 : _.getLanguage(m());
    });
  }
  function C() {
    if (!o.languageDetector)
      return;
    const _ = n();
    return xt(l.onError, (S) => new Br("Tolgee: Failed to detect language", S), () => {
      var S;
      return (S = o.languageDetector) === null || S === void 0 ? void 0 : S.getLanguage(Object.assign({ availableLanguages: _ }, m()));
    });
  }
  function R(_) {
    _ && o.backends.push(_);
  }
  function M(_) {
    o.devBackend = _;
  }
  function Y(_, S) {
    const w = Object.freeze({
      setFinalFormatter: g,
      addFormatter: N,
      setObserver: A,
      hasObserver: v,
      setUi: y,
      hasUi: h,
      setDevBackend: M,
      addBackend: R,
      setLanguageDetector: E,
      setLanguageStorage: p
    });
    S(_, w);
  }
  const V = Object.freeze({
    addPlugin: Y,
    findPositions: d,
    run() {
      var _, S;
      const { apiKey: w, apiUrl: L, projectId: k, observerOptions: Q, tagNewKeys: oe, filterTag: Re } = t();
      o.ui = (_ = u.ui) === null || _ === void 0 ? void 0 : _.call(u, {
        apiKey: w,
        apiUrl: L,
        projectId: k,
        highlight: V.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (De) => l.onPermanentChange.emit(De),
        tagNewKeys: oe,
        filterTag: Re
      }), (S = o.observer) === null || S === void 0 || S.run({
        mouseHighlight: !0,
        options: Q,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var _;
      o.ui = void 0, (_ = o.observer) === null || _ === void 0 || _.stop();
    },
    getLanguageStorage() {
      return o.languageStorage;
    },
    getInitialLanguage() {
      const _ = n(), S = b();
      return tt(S, (w) => (!_ || _.includes(w)) && w ? w : C());
    },
    setStoredLanguage(_) {
      return xt(l.onError, (S) => new dn("Tolgee: Failed to store language", S), () => {
        var S;
        return (S = o.languageStorage) === null || S === void 0 ? void 0 : S.setLanguage(_, m());
      });
    },
    getDevBackend() {
      return o.devBackend;
    },
    getBackendRecord: async ({ language: _, namespace: S }) => {
      for (const w of o.backends) {
        const L = await w.getRecord(Object.assign({
          language: _,
          namespace: S
        }, m()));
        if (L !== void 0)
          return L;
      }
    },
    getBackendDevRecord: async ({ language: _, namespace: S }) => {
      var w;
      const { apiKey: L, apiUrl: k, projectId: Q, filterTag: oe } = t();
      return (w = o.devBackend) === null || w === void 0 ? void 0 : w.getRecord(Object.assign({
        apiKey: L,
        apiUrl: k,
        projectId: Q,
        language: _,
        namespace: S,
        filterTag: oe
      }, m()));
    },
    getLanguageDetector() {
      return o.languageDetector;
    },
    retranslate() {
      var _;
      (_ = o.observer) === null || _ === void 0 || _.retranslate();
    },
    highlight: (_, S) => {
      var w, L;
      return ((L = (w = o.observer) === null || w === void 0 ? void 0 : w.highlight) === null || L === void 0 ? void 0 : L.call(w, _, S)) || { unhighlight() {
      } };
    },
    unwrap(_) {
      var S;
      return o.observer ? (S = o.observer) === null || S === void 0 ? void 0 : S.unwrap(_) : { text: _, keys: [] };
    },
    wrap(_) {
      var S;
      return o.observer ? (S = o.observer) === null || S === void 0 ? void 0 : S.wrap(_) : _.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(_) {
      var S, { formatEnabled: w } = _, L = Gn(_, ["formatEnabled"]);
      const { key: k, translation: Q, defaultValue: oe, noWrap: Re, params: De, ns: yt, orEmpty: wt } = L, Me = Q ?? oe;
      let O = "";
      Q == null && (O = t().onTranslationMissing(L));
      let z = Me ?? (wt ? "" : O);
      const Z = e(), de = w || !(!((S = o.observer) === null || S === void 0) && S.outputNotFormattable), an = ($e) => o.observer && !Re ? o.observer.wrap({
        key: k,
        translation: $e,
        defaultValue: oe,
        params: De,
        ns: yt
      }) : $e;
      z = an(z);
      try {
        if (Me && Z && de)
          for (const $e of o.formatters)
            z = $e.format({
              translation: z,
              language: Z,
              params: De
            });
        o.finalFormatter && Me && Z && de && (z = o.finalFormatter.format({
          translation: z,
          language: Z,
          params: De
        }));
      } catch ($e) {
        console.error($e);
        const ki = Cr($e) || It, Et = t().onFormatError, sn = typeof Et;
        sn === "string" ? z = Et : sn === "function" ? z = Et(ki, L) : z = It, z = an(z);
      }
      return z;
    }
  });
  return V;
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
function Ur(e, t, n) {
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
      return Bt([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...we(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const l = s || a.getLanguage();
      return l ? Bt([
        l,
        ...Nr(l, i.initialOptions.fallbackLanguage)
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
      s ? r = Object.assign(Object.assign({}, s), { apiUrl: $n(s.apiUrl) }) : r = void 0;
    }
  });
  return a;
}
function Fr(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Gn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const Gr = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Fr(i)), n)), n;
};
function Vr({ options: e }) {
  const t = Or(u, o), n = hn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = hn(!1, () => E.isLoading(), t.onLoadingChange.emit), r = Ur(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = $r(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, N, g, f, t), s = Ir(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && m(e);
  let l;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function o(b) {
    return r.getDefaultNs(b);
  }
  function c(b) {
    return [...we(o(b)), ...u()];
  }
  function d(b) {
    return [
      ...we(b ?? o()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(b, C, R) {
    const M = r.withDefaultNs(b), Y = s.getTranslation(M, C);
    return s.changeTranslation(M, C, R), {
      revert() {
        s.changeTranslation(M, C, Y);
      }
    };
  }
  function m(b) {
    r.init(b), s.addStaticData(r.getInitialOptions().staticData);
  }
  function A(b, C) {
    const R = r.getFallbackLangs(b), M = d(C), Y = [];
    return R.forEach((V) => {
      M.forEach((_) => {
        s.exists({ language: V, namespace: _ }, !0) || Y.push({ language: V, namespace: _ });
      });
    }), Y;
  }
  function v(b, C) {
    const R = A(b, C);
    if (R.length)
      return tt(E.loadRecords(R), () => {
      });
  }
  function N({ key: b, ns: C }) {
    const R = r.getFallbackLangs(), M = c(C ?? void 0);
    return s.getTranslationNs(M, R, b);
  }
  function g({ key: b, ns: C, language: R }) {
    const M = c(C ?? void 0), Y = r.getFallbackLangs(R);
    return s.getTranslationFallback(M, Y, b);
  }
  function y() {
    const b = tt(h(), () => v());
    if (gt(b))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(b).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (r.getLanguage())
      return;
    const C = a.getInitialLanguage();
    return tt(C, (R) => {
      const M = R || r.getInitialOptions().defaultLanguage;
      M && r.setLanguage(M);
    });
  }
  function p() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(un("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(un(["defaultLanguage", "language"]));
  }
  const E = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: m,
    getTranslation: g,
    changeTranslation: f,
    getTranslationNs: N,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: A,
    async changeLanguage(b) {
      r.getPendingLanguage() === b && r.getLanguage() === b || (r.setPendingLanguage(b), r.isRunning() && await v(b), b === r.getPendingLanguage() && (r.setLanguage(b), await a.setStoredLanguage(b)));
    },
    async addActiveNs(b, C) {
      C || r.addActiveNs(b), r.isRunning() && await v(void 0, b);
    },
    loadRecords(b) {
      return s.loadRecords(b, E.isDev());
    },
    async loadRecord(b) {
      return (await E.loadRecords([b]))[0];
    },
    isLoading(b) {
      return s.isLoading(r.getLanguage(), b);
    },
    isLoaded(b) {
      const C = r.getLanguage();
      if (!C)
        return !1;
      const R = r.getFallbackLangs(C), M = d(b), Y = [];
      return R.forEach((V) => {
        M.forEach((_) => {
          s.exists({ language: V, namespace: _ }) || Y.push({ language: V, namespace: _ });
        });
      }), Y.length === 0;
    },
    t: (...b) => {
      const C = Gr(...b), R = g(C);
      return a.formatTranslation(Object.assign(Object.assign({}, C), { translation: R }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return p(), r.isRunning() || (r.setRunning(!0), a.run(), l = y()), Promise.resolve(l);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return E;
}
function jr(e) {
  const t = Vr({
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
const zr = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Ht(e.options, n), t;
    },
    init(n) {
      const i = jr(Ht(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Vn = 0, Rt = 1, qr = 2;
let Wr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === Vn ? r = "Empty parameter" : t === Rt ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function gn(e) {
  return /\s/.test(e);
}
const Se = 0, Dt = 1, nt = 2, Tt = 3, At = 4, Xr = /* @__PURE__ */ new Set([
  nt,
  Dt,
  Se
]), Mt = "'", Zr = /* @__PURE__ */ new Set(["{", "}", Mt]), Yr = (e) => /[0-9a-zA-Z_]/.test(e);
function Kr(e) {
  let t = Se, n = "", i = "", r = "";
  const a = [], s = [];
  let l = 0;
  function u(f) {
    throw new Wr(f, l, e);
  }
  const o = () => {
    a.push(n), n = "";
  }, c = () => {
    Yr(r) || u(Rt), i += r;
  }, d = () => {
    i === "" && u(Vn), s.push(i), i = "";
  };
  for (l = 0; l < e.length; l++)
    switch (r = e[l], t) {
      case Se:
        r === Mt ? (n += r, t = Dt) : r === "{" ? (o(), t = Tt) : (n += r, t = Se);
        break;
      case Dt:
        Zr.has(r) ? (n = n.slice(0, -1) + r, t = nt) : (n += r, t = Se);
        break;
      case nt:
        r === Mt ? t = Se : (n += r, t = nt);
        break;
      case Tt:
        r === "}" ? (d(), t = Se) : gn(r) ? i !== "" && (d(), t = At) : (c(), t = Tt);
        break;
      case At:
        r == "}" ? t = Se : gn(r) ? t = At : u(Rt);
    }
  return Xr.has(t) || u(qr), o(), [a, s];
}
function Jr(e, t) {
  const [n, i] = Kr(e), r = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const s = t == null ? void 0 : t[i[a - 1]];
    if (s === void 0)
      throw new Error(`Missing parameter "${i[a - 1]}" in "${e}"`);
    r.push(String(s)), r.push(n[a]);
  }
  return r.join("");
}
function Qr() {
  return {
    format: ({ translation: e, params: t }) => Jr(e, t)
  };
}
const ea = () => (e, t) => (t.setFinalFormatter(Qr()), e);
var Lt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, pn = {};
(function(e) {
  function t(g, y) {
    var h;
    return g instanceof Buffer ? h = g : h = Buffer.from(g.buffer, g.byteOffset, g.byteLength), h.toString(y);
  }
  var n = function(g) {
    return Buffer.from(g);
  };
  function i(g) {
    for (var y = 0, h = Math.min(256 * 256, g.length + 1), p = new Uint16Array(h), E = [], b = 0; ; ) {
      var C = y < g.length;
      if (!C || b >= h - 1) {
        var R = p.subarray(0, b), M = R;
        if (E.push(String.fromCharCode.apply(null, M)), !C)
          return E.join("");
        g = g.subarray(y), y = 0, b = 0;
      }
      var Y = g[y++];
      if ((Y & 128) === 0)
        p[b++] = Y;
      else if ((Y & 224) === 192) {
        var V = g[y++] & 63;
        p[b++] = (Y & 31) << 6 | V;
      } else if ((Y & 240) === 224) {
        var V = g[y++] & 63, _ = g[y++] & 63;
        p[b++] = (Y & 31) << 12 | V << 6 | _;
      } else if ((Y & 248) === 240) {
        var V = g[y++] & 63, _ = g[y++] & 63, S = g[y++] & 63, w = (Y & 7) << 18 | V << 12 | _ << 6 | S;
        w > 65535 && (w -= 65536, p[b++] = w >>> 10 & 1023 | 55296, w = 56320 | w & 1023), p[b++] = w;
      }
    }
  }
  function r(g) {
    for (var y = 0, h = g.length, p = 0, E = Math.max(32, h + (h >>> 1) + 7), b = new Uint8Array(E >>> 3 << 3); y < h; ) {
      var C = g.charCodeAt(y++);
      if (C >= 55296 && C <= 56319) {
        if (y < h) {
          var R = g.charCodeAt(y);
          (R & 64512) === 56320 && (++y, C = ((C & 1023) << 10) + (R & 1023) + 65536);
        }
        if (C >= 55296 && C <= 56319)
          continue;
      }
      if (p + 4 > b.length) {
        E += 8, E *= 1 + y / g.length * 2, E = E >>> 3 << 3;
        var M = new Uint8Array(E);
        M.set(b), b = M;
      }
      if ((C & 4294967168) === 0) {
        b[p++] = C;
        continue;
      } else if ((C & 4294965248) === 0)
        b[p++] = C >>> 6 & 31 | 192;
      else if ((C & 4294901760) === 0)
        b[p++] = C >>> 12 & 15 | 224, b[p++] = C >>> 6 & 63 | 128;
      else if ((C & 4292870144) === 0)
        b[p++] = C >>> 18 & 7 | 240, b[p++] = C >>> 12 & 63 | 128, b[p++] = C >>> 6 & 63 | 128;
      else
        continue;
      b[p++] = C & 63 | 128;
    }
    return b.slice ? b.slice(0, p) : b.subarray(0, p);
  }
  var a = "Failed to ", s = function(g, y, h) {
    if (g)
      throw new Error("".concat(a).concat(y, ": the '").concat(h, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : r;
  function o() {
    this.encoding = "utf-8";
  }
  o.prototype.encode = function(g, y) {
    return s(y && y.stream, "encode", "stream"), u(g);
  };
  function c(g) {
    var y;
    try {
      var h = new Blob([g], { type: "text/plain;charset=UTF-8" });
      y = URL.createObjectURL(h);
      var p = new XMLHttpRequest();
      return p.open("GET", y, !1), p.send(), p.responseText;
    } finally {
      y && URL.revokeObjectURL(y);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], m = i;
  l ? m = t : d && (m = function(g) {
    try {
      return c(g);
    } catch {
      return i(g);
    }
  });
  var A = "construct 'TextDecoder'", v = "".concat(a, " ").concat(A, ": the ");
  function N(g, y) {
    s(y && y.fatal, A, "fatal"), g = g || "utf-8";
    var h;
    if (l ? h = Buffer.isEncoding(g) : h = f.indexOf(g.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(v, " encoding label provided ('").concat(g, "') is invalid."));
    this.encoding = g, this.fatal = !1, this.ignoreBOM = !1;
  }
  N.prototype.decode = function(g, y) {
    s(y && y.stream, "decode", "stream");
    var h;
    return g instanceof Uint8Array ? h = g : g.buffer instanceof ArrayBuffer ? h = new Uint8Array(g.buffer) : h = new Uint8Array(g), m(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || o, e.TextDecoder = e.TextDecoder || N;
})(typeof window < "u" ? window : Lt);
const ta = /* @__PURE__ */ Ar({
  __proto__: null,
  default: pn
}, [pn]);
(ln = console.assert) == null || ln.call(console, ta);
function na(e, t) {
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
function ia({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: r = 300
}) {
  let a = !1;
  const s = () => new Promise((u, o) => {
    const c = na(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(A, r);
    function f(v) {
      clearTimeout(d), m(), u(v);
    }
    function m() {
      c.unsubscribe();
    }
    function A() {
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
function ra() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: r } = ia({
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
const aa = "tolgee-in-context-tools.umd.min.js", sa = "@tolgee/in-context-tools", oa = "InContextTools", la = "https://cdn.jsdelivr.net/npm";
function ua(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (r) => n(r.error)), document.head.appendChild(i);
  });
}
let Nt = null;
function ca(e) {
  return Nt || (Nt = ua(
    `${la}/@tolgee/web@${e}/dist/${aa}`
  ).then(() => window[sa][oa])), Nt;
}
const jn = "__tolgee_apiKey", zn = "__tolgee_apiUrl";
function mn() {
  const e = sessionStorage.getItem(jn) || void 0, t = sessionStorage.getItem(zn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function da() {
  sessionStorage.removeItem(jn), sessionStorage.removeItem(zn);
}
function fa(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let qn = () => (e) => e;
const ha = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
ha() && (qn = () => (e) => {
  const t = ra(), n = () => ({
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
    const a = await ca(
      "prerelease"
    );
    return (s) => {
      const l = mn();
      return s.addPlugin(a({ credentials: l })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && fa(() => {
      t.update(n()).catch(da);
    });
  }), mn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const ga = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = Dn(r, ["signal"]);
  const l = new AbortController();
  return new Promise((u, o) => {
    const c = e(t, Ge({ signal: l.signal }, s));
    let d = !1;
    function f(v) {
      !d && u(v), d = !0;
    }
    function m(v) {
      !d && o(v), d = !0;
    }
    function A() {
      const v = new Error(`TIMEOUT: ${t}`);
      l.abort(v), m(v);
    }
    if (a && a.addEventListener("abort", A), n !== void 0) {
      const v = setTimeout(A, n);
      c.finally(() => clearTimeout(v));
    }
    c.catch(m).then(f);
  });
};
function vn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const pa = ({ namespace: e, language: t, prefix: n }) => e ? `${vn(n)}/${e}/${t}.json` : `${vn(n)}/${t}.json`;
function ma(e) {
  return e.json();
}
const bn = {
  prefix: "/i18n",
  getPath: pa,
  getData: ma,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function va(e) {
  const t = Tr(Ge(Ge({}, bn), e), {
    headers: Ge(Ge({}, bn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: i,
    getData: r,
    headers: a,
    timeout: s,
    fallbackOnFail: l
  } = t, u = Dn(t, [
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
        const m = await ga(d, f, s, Ge({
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
const ba = (e) => (t, n) => (n.addBackend(va(e)), t);
function _a() {
  return zr().use(qn());
}
const ya = () => (e) => e;
ee({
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
    const n = I(() => t.value.tolgee);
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
    dt(() => {
      t.value.isInitialRender = !1;
    });
    const i = J(!n.value.isLoaded());
    return Bi(() => {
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
const wa = (e) => {
  const t = Mn(e), n = kn("tolgeeContext"), i = I(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = J(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), On(() => {
    a == null || a.unsubscribe(), i.value.removeActiveNs(t);
  });
  const s = J(!i.value.isLoaded(t)), l = (o) => {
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
ee({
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
    const { t: e } = wa();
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
var $t = function(e, t) {
  return $t = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, $t(e, t);
};
function pt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  $t(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var K = function() {
  return K = Object.assign || function(t) {
    for (var n, i = 1, r = arguments.length; i < r; i++) {
      n = arguments[i];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, K.apply(this, arguments);
};
function Ea(e, t) {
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
function St(e, t) {
  var n = t && t.cache ? t.cache : Ca, i = t && t.serializer ? t.serializer : Na, r = t && t.strategy ? t.strategy : Aa;
  return r(e, {
    cache: n,
    serializer: i
  });
}
function xa(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Ta(e, t, n, i) {
  var r = xa(i) ? i : n(i), a = t.get(r);
  return typeof a > "u" && (a = e.call(this, i), t.set(r, a)), a;
}
function Wn(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function Xn(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function Aa(e, t) {
  var n = e.length === 1 ? Ta : Wn;
  return Xn(e, this, n, t.cache.create(), t.serializer);
}
function La(e, t) {
  return Xn(e, this, Wn, t.cache.create(), t.serializer);
}
var Na = function() {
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
var Ca = {
  create: function() {
    return new tn();
  }
}, Pt = {
  variadic: La
}, q;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(q || (q = {}));
var re;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(re || (re = {}));
var ze;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(ze || (ze = {}));
function _n(e) {
  return e.type === re.literal;
}
function Sa(e) {
  return e.type === re.argument;
}
function Zn(e) {
  return e.type === re.number;
}
function Yn(e) {
  return e.type === re.date;
}
function Kn(e) {
  return e.type === re.time;
}
function Jn(e) {
  return e.type === re.select;
}
function Qn(e) {
  return e.type === re.plural;
}
function Pa(e) {
  return e.type === re.pound;
}
function ei(e) {
  return e.type === re.tag;
}
function ti(e) {
  return !!(e && typeof e == "object" && e.type === ze.number);
}
function Ut(e) {
  return !!(e && typeof e == "object" && e.type === ze.dateTime);
}
var ni = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, ka = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Oa(e) {
  var t = {};
  return e.replace(ka, function(n) {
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
var Ba = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Ia(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Ba).filter(function(f) {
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
function Ha(e) {
  return e.replace(/^(.*?)-/, "");
}
var yn = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, ii = /^(@+)?(\+|#+)?[rs]?$/g, Ra = /(\*)(0+)|(#+)(0+)|(0+)/g, ri = /^(0+)$/;
function wn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(ii, function(n, i, r) {
    return typeof r != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : r === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof r == "string" ? r.length : 0)), "";
  }), t;
}
function ai(e) {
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
function Da(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !ri.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function En(e) {
  var t = {}, n = ai(e);
  return n || t;
}
function Ma(e) {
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
        t.style = "unit", t.unit = Ha(r.options[0]);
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
        t = K(K(K({}, t), { notation: "scientific" }), r.options.reduce(function(u, o) {
          return K(K({}, u), En(o));
        }, {}));
        continue;
      case "engineering":
        t = K(K(K({}, t), { notation: "engineering" }), r.options.reduce(function(u, o) {
          return K(K({}, u), En(o));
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
        r.options[0].replace(Ra, function(u, o, c, d, f, m) {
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
    if (ri.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (yn.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(yn, function(u, o, c, d, f, m) {
        return c === "*" ? t.minimumFractionDigits = o.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && m ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + m.length) : (t.minimumFractionDigits = o.length, t.maximumFractionDigits = o.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = K(K({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = K(K({}, t), wn(a)));
      continue;
    }
    if (ii.test(r.stem)) {
      t = K(K({}, t), wn(r.stem));
      continue;
    }
    var s = ai(r.stem);
    s && (t = K(K({}, t), s));
    var l = Da(r.stem);
    l && (t = K(K({}, t), l));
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
function $a(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var r = e.charAt(i);
    if (r === "j") {
      for (var a = 0; i + 1 < e.length && e.charAt(i + 1) === r; )
        a++, i++;
      var s = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", o = Ua(t);
      for ((o == "H" || o == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = o + n;
    } else r === "J" ? n += "H" : n += r;
  }
  return n;
}
function Ua(e) {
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
var kt, Fa = new RegExp("^".concat(ni.source, "*")), Ga = new RegExp("".concat(ni.source, "*$"));
function X(e, t) {
  return { start: e, end: t };
}
var Va = !!String.prototype.startsWith && "_a".startsWith("a", 1), ja = !!String.fromCodePoint, za = !!Object.fromEntries, qa = !!String.prototype.codePointAt, Wa = !!String.prototype.trimStart, Xa = !!String.prototype.trimEnd, Za = !!Number.isSafeInteger, Ya = Za ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Ft = !0;
try {
  var Ka = oi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ft = ((kt = Ka.exec("a")) === null || kt === void 0 ? void 0 : kt[0]) === "a";
} catch {
  Ft = !1;
}
var xn = Va ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Gt = ja ? String.fromCodePoint : (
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
), Tn = (
  // native
  za ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], l = a[1];
        n[s] = l;
      }
      return n;
    }
  )
), si = qa ? (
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
), Ja = Wa ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Fa, "");
  }
), Qa = Xa ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Ga, "");
  }
);
function oi(e, t) {
  return new RegExp(e, t);
}
var Vt;
if (Ft) {
  var An = oi("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Vt = function(t, n) {
    var i;
    An.lastIndex = n;
    var r = An.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Vt = function(t, n) {
    for (var i = []; ; ) {
      var r = si(t, n);
      if (r === void 0 || li(r) || is(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return Gt.apply(void 0, i);
  };
var es = (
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
              type: re.pound,
              location: X(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (i)
              break;
            return this.error(q.UNMATCHED_CLOSING_TAG, X(this.clonePosition(), this.clonePosition()));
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
            type: re.literal,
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
          if (this.isEOF() || !jt(this.char()))
            return this.error(q.INVALID_TAG, X(l, this.clonePosition()));
          var u = this.clonePosition(), o = this.parseTagName();
          return r !== o ? this.error(q.UNMATCHED_CLOSING_TAG, X(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: re.tag,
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
      for (this.bump(); !this.isEOF() && ns(this.char()); )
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
        val: { type: re.literal, value: r, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ts(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Gt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), Gt(i));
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
              type: re.argument,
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
      var t = this.clonePosition(), n = this.offset(), i = Vt(this.message, n), r = n + i.length;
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
            var f = Qa(d.val);
            if (f.length === 0)
              return this.error(q.EXPECT_ARGUMENT_STYLE, X(this.clonePosition(), this.clonePosition()));
            var m = X(c, this.clonePosition());
            o = { style: f, styleLocation: m };
          }
          var A = this.tryParseArgumentClose(r);
          if (A.err)
            return A;
          var v = X(r, this.clonePosition());
          if (o && xn(o == null ? void 0 : o.style, "::", 0)) {
            var N = Ja(o.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(N, o.styleLocation);
              return d.err ? d : {
                val: { type: re.number, value: i, location: v, style: d.val },
                err: null
              };
            } else {
              if (N.length === 0)
                return this.error(q.EXPECT_DATE_TIME_SKELETON, v);
              var g = N;
              this.locale && (g = $a(N, this.locale));
              var f = {
                type: ze.dateTime,
                pattern: g,
                location: o.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Oa(g) : {}
              }, y = l === "date" ? re.date : re.time;
              return {
                val: { type: y, value: i, location: v, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? re.number : l === "date" ? re.date : re.time,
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
          var h = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(q.EXPECT_SELECT_ARGUMENT_OPTIONS, X(h, K({}, h)));
          this.bumpSpace();
          var p = this.parseIdentifierIfPossible(), E = 0;
          if (l !== "select" && p.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, X(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, q.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), p = this.parseIdentifierIfPossible(), E = d.val;
          }
          var b = this.tryParsePluralOrSelectOptions(t, l, n, p);
          if (b.err)
            return b;
          var A = this.tryParseArgumentClose(r);
          if (A.err)
            return A;
          var C = X(r, this.clonePosition());
          return l === "select" ? {
            val: {
              type: re.select,
              value: i,
              options: Tn(b.val),
              location: C
            },
            err: null
          } : {
            val: {
              type: re.plural,
              value: i,
              options: Tn(b.val),
              offset: E,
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
        i = Ia(t);
      } catch {
        return this.error(q.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: ze.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Ma(i) : {}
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
        var m = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? q.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : q.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, X(this.clonePosition(), this.clonePosition()));
        var A = this.parseMessage(t + 1, n, i);
        if (A.err)
          return A;
        var v = this.tryParseArgumentClose(m);
        if (v.err)
          return v;
        l.push([
          o,
          {
            value: A.val,
            location: X(m, this.clonePosition())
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
      return a ? (s *= i, Ya(s) ? { val: s, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = si(this.message, t);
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
      if (xn(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && li(this.char()); )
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
function ts(e) {
  return jt(e) || e === 47;
}
function ns(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function li(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function is(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function zt(e) {
  e.forEach(function(t) {
    if (delete t.location, Jn(t) || Qn(t))
      for (var n in t.options)
        delete t.options[n].location, zt(t.options[n].value);
    else Zn(t) && ti(t.style) || (Yn(t) || Kn(t)) && Ut(t.style) ? delete t.style.location : ei(t) && zt(t.children);
  });
}
function rs(e, t) {
  t === void 0 && (t = {}), t = K({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new es(e, t).parse();
  if (n.err) {
    var i = SyntaxError(q[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || zt(n.val), n.val;
}
var qe;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(qe || (qe = {}));
var mt = (
  /** @class */
  function(e) {
    pt(t, e);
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
    pt(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), qe.INVALID_VALUE, a) || this;
    }
    return t;
  }(mt)
), as = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), qe.INVALID_VALUE, r) || this;
    }
    return t;
  }(mt)
), ss = (
  /** @class */
  function(e) {
    pt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), qe.MISSING_VALUE, i) || this;
    }
    return t;
  }(mt)
), fe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(fe || (fe = {}));
function os(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== fe.literal || n.type !== fe.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function ls(e) {
  return typeof e == "function";
}
function it(e, t, n, i, r, a, s) {
  if (e.length === 1 && _n(e[0]))
    return [
      {
        type: fe.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, o = e; u < o.length; u++) {
    var c = o[u];
    if (_n(c)) {
      l.push({
        type: fe.literal,
        value: c.value
      });
      continue;
    }
    if (Pa(c)) {
      typeof a == "number" && l.push({
        type: fe.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new ss(d, s);
    var f = r[d];
    if (Sa(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? fe.literal : fe.object,
        value: f
      });
      continue;
    }
    if (Yn(c)) {
      var m = typeof c.style == "string" ? i.date[c.style] : Ut(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (Kn(c)) {
      var m = typeof c.style == "string" ? i.time[c.style] : Ut(c.style) ? c.style.parsedOptions : i.time.medium;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, m).format(f)
      });
      continue;
    }
    if (Zn(c)) {
      var m = typeof c.style == "string" ? i.number[c.style] : ti(c.style) ? c.style.parsedOptions : void 0;
      m && m.scale && (f = f * (m.scale || 1)), l.push({
        type: fe.literal,
        value: n.getNumberFormat(t, m).format(f)
      });
      continue;
    }
    if (ei(c)) {
      var A = c.children, v = c.value, N = r[v];
      if (!ls(N))
        throw new as(v, "function", s);
      var g = it(A, t, n, i, r, a), y = N(g.map(function(E) {
        return E.value;
      }));
      Array.isArray(y) || (y = [y]), l.push.apply(l, y.map(function(E) {
        return {
          type: typeof E == "string" ? fe.literal : fe.object,
          value: E
        };
      }));
    }
    if (Jn(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, it(h.value, t, n, i, r));
      continue;
    }
    if (Qn(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new mt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, qe.MISSING_INTL_API, s);
        var p = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[p] || c.options.other;
      }
      if (!h)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, it(h.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return os(l);
}
function us(e, t) {
  return t ? K(K(K({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = K(K({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function cs(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = us(e[i], t[i]), n;
  }, K({}, e)) : e;
}
function Ot(e) {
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
function ds(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: St(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: Ot(e.number),
      strategy: Pt.variadic
    }),
    getDateTimeFormat: St(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: Ot(e.dateTime),
      strategy: Pt.variadic
    }),
    getPluralRules: St(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: Ot(e.pluralRules),
      strategy: Pt.variadic
    })
  };
}
var fs = (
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
        var l = Ea(s, ["formatters"]);
        this.ast = e.__parse(t, K(K({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = cs(e.formats, i), this.formatters = r && r.formatters || ds(this.formatterCache);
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
    }, e.__parse = rs, e.formats = {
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
), hs = fs;
const gs = () => {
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
    return new hs(r, u, void 0, {
      ignoreTag: l
    }).format(s);
  } });
}, ps = () => (e, t) => (t.setFinalFormatter(gs()), e), ms = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, vs = "Set your own", bs = "Other", _s = "Amount", ys = "Pick an amount", ws = "Close", Es = "Enter a number, with a point for decimals", xs = "Copy", Ts = "Copied", As = "Copy failed", Ls = "Select a color", Ns = "Color picker", Cs = "Color picker for {label}", Ss = "Open color picker. Current color: {color}", Ps = "Open color picker. No color selected", ks = "Clear color selection", Os = {
  rules: ms,
  set_your_own: vs,
  amount_picker_other: bs,
  amount_picker_amount: _s,
  amount_picker_empty: ys,
  close: ws,
  amount_picker_unreadable: Es,
  copy: xs,
  copied: Ts,
  copy_failed: As,
  select_a_color: Ls,
  color_picker: Ns,
  color_picker_for: Cs,
  color_picker_open: Ss,
  color_picker_open_empty: Ps,
  clear_color: ks
}, Bs = ["en"], Is = [...Bs, "en-US"], Hs = {
  en: Os
}, ui = _a().use(ya()).use(ea()).use(ps()), Rs = window.location.hostname.startsWith("deploy-preview");
Rs && ui.use(ba({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const ve = ui.init({
  availableLanguages: [...Is],
  language: "en",
  staticData: Hs
});
function Fe() {
  const e = Ii(0), t = ve.on("update", () => e.value++);
  return Hi() && Ri(() => t.unsubscribe()), { t: I(() => (e.value, (i, r) => ve.t(i, r))) };
}
const ci = 2e3;
function di() {
  const e = J({}), t = /* @__PURE__ */ new Map();
  let n = !1;
  function i(a, s) {
    e.value = { ...e.value, [a]: s }, clearTimeout(t.get(a)), t.set(
      a,
      setTimeout(() => {
        e.value = Object.fromEntries(
          Object.entries(e.value).filter(([l]) => l !== a)
        ), t.delete(a);
      }, ci)
    );
  }
  async function r(a, s) {
    var l;
    try {
      if (!((l = navigator.clipboard) != null && l.writeText)) throw new Error("Clipboard API is not available");
      await navigator.clipboard.writeText(s);
    } catch (u) {
      return n ? null : (i(a, "failed"), { result: "failed", reason: u });
    }
    return n ? null : (i(a, "copied"), { result: "copied" });
  }
  return ft(() => {
    n = !0;
    for (const a of t.values()) clearTimeout(a);
  }), { results: e, copy: r };
}
const Ds = ["disabled", "aria-label"], Ms = {
  key: 0,
  class: "gs-copy-button__label"
}, $s = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, Us = /* @__PURE__ */ ee({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Fe(), { results: a, copy: s } = di(), l = I(() => a.value.text ?? "idle"), u = I(() => n.disabled || n.text === ""), o = I(() => !n.label), c = I(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = I(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[l.value]
    );
    async function f() {
      if (u.value) return;
      const m = await s("text", n.text);
      (m == null ? void 0 : m.result) === "copied" ? i("copied") : m && i("error", m.reason);
    }
    return (m, A) => (T(), P("button", {
      type: "button",
      class: ae([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${l.value}`,
        { "gs-copy-button--icon-only": o.value }
      ]),
      disabled: u.value,
      "aria-label": o.value ? $(r)("copy") : void 0,
      onClick: f
    }, [
      j($(ye), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: F(() => [
          ge(G(d.value), 1)
        ]),
        _: 1
      }),
      o.value ? W("", !0) : (T(), P("span", Ms, [
        (T(!0), P(he, null, _e(c.value, (v, N) => (T(), P("span", {
          key: N,
          class: ae([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": N === l.value }
          ])
        }, G(v), 3))), 128))
      ])),
      H("span", $s, G(l.value === "idle" ? "" : c.value[l.value]), 1)
    ], 10, Ds));
  }
}), fi = /* @__PURE__ */ se(Us, [["__scopeId", "data-v-4becebc8"]]), Fs = { class: "gs-code-block__header" }, Gs = {
  key: 0,
  class: "gs-code-block__title"
}, Vs = { class: "gs-code-block__pre" }, js = /* @__PURE__ */ ee({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Fe();
    return (i, r) => (T(), P("div", {
      class: ae(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      H("div", Fs, [
        t.title ? (T(), P("span", Gs, G(t.title), 1)) : W("", !0),
        j(fi, {
          class: "gs-code-block__copy",
          text: t.code,
          label: $(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      H("pre", Vs, [
        H("code", null, G(t.code), 1)
      ])
    ], 2));
  }
}), zs = /* @__PURE__ */ se(js, [["__scopeId", "data-v-e48c0e85"]]), qs = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Ws = {
  key: 0,
  class: "gs-color-picker-label"
}, Xs = /* @__PURE__ */ ee({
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
    const n = e, i = t, { t: r } = Fe(), a = I(() => n.placeholder ?? r.value("select_a_color")), s = I(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = I(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = I(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), o = J(!1);
    function c() {
      n.disabled || (o.value = !0);
    }
    function d(f) {
      var m;
      i("update:modelValue", ""), (m = f.currentTarget.closest(".gs-color-picker")) == null || m.focus();
    }
    return (f, m) => (T(), ne($(Qt), {
      modelValue: o.value,
      "onUpdate:modelValue": m[3] || (m[3] = (A) => o.value = A),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: F(({ props: A }) => [
        H("div", me({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, A, {
          onClick: m[1] || (m[1] = Ne(() => {
          }, ["stop"])),
          onKeydown: [
            Ve(Ne(c, ["prevent"]), ["enter"]),
            Ve(Ne(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (T(), P("label", Ws, G(e.label), 1)) : W("", !0),
          j($(Zi), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": m[0] || (m[0] = (v) => i("update:modelValue", v))
          }, ht({
            prepend: F(() => [
              H("div", {
                style: be({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: F(() => [
                j($(ye), {
                  "aria-label": $(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Ne(d, ["stop"]),
                  onKeydown: [
                    Ve(Ne(d, ["prevent", "stop"]), ["enter"]),
                    Ve(Ne(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, qs)
      ]),
      default: F(() => [
        j($(qi), null, {
          default: F(() => [
            j($(Wi), { class: "pa-0" }, {
              default: F(() => [
                j($(Xi), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": m[2] || (m[2] = (A) => i("update:modelValue", A))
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
}), Zs = /* @__PURE__ */ se(Xs, [["__scopeId", "data-v-48f8794b"]]), Ys = {
  key: 0,
  class: "gs-amount-picker__header"
}, Ks = {
  key: 0,
  class: "gs-amount-picker__label"
}, Js = ["aria-label"], Qs = ["aria-pressed", "disabled", "onClick"], eo = ["aria-pressed", "aria-label", "disabled"], to = {
  key: 1,
  class: "gs-amount-picker__result"
}, no = {
  key: 2,
  class: "gs-amount-picker__empty"
}, io = { class: "gs-amount-picker__field" }, ro = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], ao = {
  key: 0,
  class: "gs-amount-picker__unit"
}, so = {
  key: 1,
  class: "gs-amount-picker__aside"
}, oo = /* @__PURE__ */ ee({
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
    const n = e, i = t, { t: r } = Fe(), a = (O) => n.presets.some((z) => z.value === O), s = J(n.modelValue > 0 && !a(n.modelValue)), l = I(() => n.otherLabel ?? r.value("amount_picker_other")), u = I(() => n.emptyText ?? r.value("amount_picker_empty")), o = I(() => !s.value && n.modelValue > 0), c = I(() => !s.value && n.modelValue <= 0);
    function d(O) {
      return !s.value && O.value === n.modelValue;
    }
    function f(O) {
      if (n.disabled) return;
      M = !0;
      const z = d(O);
      s.value = !1, E = !1, b = !1, g.value = !1;
      const Z = z ? 0 : O.value;
      i("update:modelValue", Z), Z > 0 && i("select", { source: "preset", value: Z });
    }
    const m = J(null), A = J(n.modelValue > 0 ? String(n.modelValue) : ""), v = J(null), N = (O) => {
      const z = O === "" ? 0 : Number(O);
      return Number.isNaN(z) ? 0 : z;
    }, g = J(!1);
    function y(O) {
      A.value = O, g.value = !1;
    }
    ke(g, (O, z) => {
      z && !O && Ue(() => {
        var Z;
        return (Z = v.value) == null ? void 0 : Z.validate();
      });
    });
    const h = I(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !g.value || r.value("amount_picker_unreadable"),
        (O) => O >= n.min || r.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (O) => n.max === void 0 || O <= n.max || r.value("rules.max_value", { limit: n.max })
      ]
    ), p = I(() => N(A.value));
    let E = !1, b = !1, C = !1, R = !1, M = !1;
    ke(
      () => n.modelValue,
      (O) => {
        if (s.value && document.activeElement === m.value) {
          E || (C = !0);
          return;
        }
        Y(O);
      }
    );
    function Y(O) {
      E = !1, b = !1, C = !1, g.value = !1, s.value = O > 0 && !a(O), N(A.value) !== O && y(O > 0 ? String(O) : "");
    }
    ke(
      () => n.presets.map((O) => O.value).join(","),
      () => {
        const O = n.modelValue;
        O <= 0 || b || (s.value = !a(O));
      }
    );
    async function V() {
      var O;
      if (!n.disabled) {
        if (M = !0, E = !1, g.value = !1, s.value) {
          b = !1, s.value = !1, y(""), i("update:modelValue", 0), await Ue(), n.modelValue > 0 && !a(n.modelValue) && (s.value = !0, y(String(n.modelValue)));
          return;
        }
        b = !0, s.value = !0, await Ue(), (O = m.value) == null || O.focus();
      }
    }
    function _(O) {
      if (n.disabled) return;
      const z = O.target, Z = z.value;
      A.value = Z, E = !0, b = !0, C = !1, g.value = z.validity.badInput;
      const de = N(Z);
      i("update:modelValue", S(de) ? de : 0);
    }
    function S(O) {
      return O >= n.min && (n.max === void 0 || O <= n.max);
    }
    async function w() {
      var Z, de;
      if (n.disabled || !E) return;
      E = !1;
      const O = n.modelValue;
      if (O <= 0) return void await ((Z = v.value) == null ? void 0 : Z.validate());
      N(A.value) !== O && (y(String(O)), await Ue());
      const z = await ((de = v.value) == null ? void 0 : de.validate());
      z != null && z.length || E || n.modelValue !== O || i("select", { source: "custom", value: O });
    }
    let L = !1;
    function k() {
      R = document.activeElement === m.value, M = !1, L = !1, R && window.addEventListener("pointerup", () => L = !0, { once: !0 });
    }
    function Q() {
      if (E) return void w();
      if (C) return Y(n.modelValue);
      n.modelValue > 0 && N(A.value) !== n.modelValue && y(String(n.modelValue));
    }
    const oe = J(null);
    let Re = !1;
    function De(O) {
      var de;
      const z = O.relatedTarget;
      if (!R && z instanceof Node && ((de = oe.value) != null && de.contains(z))) {
        Re = !0, M = !1;
        return;
      }
      if (!R) return Q();
      const Z = () => setTimeout(() => {
        R = !1, M || Q();
      });
      if (L) return void Z();
      window.addEventListener("pointerup", Z, { once: !0 });
    }
    function yt(O) {
      var Z;
      if (!Re) return;
      const z = O.relatedTarget;
      z instanceof Node && ((Z = oe.value) != null && Z.contains(z)) || (Re = !1, z !== m.value && (M || Q()));
    }
    function wt() {
      R = !1;
    }
    function Me(O) {
      document.activeElement === m.value && O.preventDefault();
    }
    return (O, z) => (T(), P("div", {
      class: ae(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || O.$slots["label-aside"] ? (T(), P("div", Ys, [
        e.label ? (T(), P("span", Ks, G(e.label), 1)) : W("", !0),
        ie(O.$slots, "label-aside", {}, void 0, !0)
      ])) : W("", !0),
      H("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || $(r)("amount_picker_amount"),
        ref_key: "options",
        ref: oe,
        style: be({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onFocusout: yt,
        onPointerdown: k,
        onPointercancel: wt
      }, [
        (T(!0), P(he, null, _e(e.presets, (Z) => (T(), P("button", {
          key: Z.value,
          type: "button",
          class: ae([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(Z) }
          ]),
          "aria-pressed": d(Z),
          disabled: e.disabled,
          onClick: (de) => f(Z)
        }, [
          H("span", null, G(Z.label), 1),
          ie(O.$slots, "option", {
            preset: Z,
            selected: d(Z)
          }, void 0, !0)
        ], 10, Qs))), 128)),
        H("button", {
          type: "button",
          class: ae(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: V
        }, [
          j($(ye), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          H("span", null, G(l.value), 1)
        ], 10, eo)
      ], 44, Js),
      o.value && O.$slots.result ? (T(), P("div", to, [
        ie(O.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (T(), P("div", no, [
        ie(O.$slots, "empty", {}, () => [
          ge(G(u.value), 1)
        ], !0)
      ])) : s.value ? (T(), ne($(Yi), {
        key: 3,
        ref_key: "field",
        ref: v,
        class: "gs-amount-picker__validator",
        "model-value": p.value,
        rules: h.value,
        "error-messages": g.value ? $(r)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: F(({ messagesId: Z, isValid: de }) => [
          H("div", io, [
            H("input", {
              ref_key: "input",
              ref: m,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: A.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || $(r)("amount_picker_amount"),
              "aria-invalid": de.value === !1 ? !0 : void 0,
              "aria-describedby": de.value === !1 ? Z.value : void 0,
              onInput: _,
              onKeydown: Ve(Ne(w, ["prevent"]), ["enter"]),
              onBlur: De,
              onWheel: Me
            }, null, 40, ro),
            e.unitLabel ? (T(), P("span", ao, G(e.unitLabel), 1)) : W("", !0),
            O.$slots["field-aside"] ? (T(), P("div", so, [
              ie(O.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : W("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : W("", !0)
    ], 2));
  }
}), lo = /* @__PURE__ */ se(oo, [["__scopeId", "data-v-bb4b80e6"]]), uo = ["src", "alt"], co = { class: "gs-media-card__title-row" }, fo = {
  key: 0,
  class: "gs-media-card__title-action"
}, ho = {
  key: 1,
  class: "gs-media-card__media-extra"
}, go = {
  key: 0,
  class: "gs-media-card__body"
}, po = {
  key: 0,
  class: "gs-media-card__footer"
}, mo = /* @__PURE__ */ ee({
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
    return (t, n) => (T(), P("article", {
      class: ae(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      H("div", {
        class: "gs-media-card__band",
        style: be({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (T(), P("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, uo)) : W("", !0),
        H("div", co, [
          (T(), ne(Ke(e.titleTag), { class: "gs-media-card__title" }, {
            default: F(() => [
              ge(G(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (T(), P("div", fo, [
            ie(t.$slots, "title-action", {}, void 0, !0)
          ])) : W("", !0)
        ]),
        t.$slots["media-extra"] ? (T(), P("div", ho, [
          ie(t.$slots, "media-extra", {}, void 0, !0)
        ])) : W("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (T(), P("div", go, [
        ie(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (T(), P("div", po, [
          ie(t.$slots, "footer", {}, void 0, !0)
        ])) : W("", !0)
      ])) : W("", !0)
    ], 2));
  }
}), vo = /* @__PURE__ */ se(mo, [["__scopeId", "data-v-a78d424a"]]);
function qt(e) {
  return (e ?? []).some((t) => t.type === Mi ? !1 : t.type === $i ? typeof t.children == "string" && t.children.trim() !== "" : t.type === he ? qt(t.children) : !0);
}
const Oe = (e, { slots: t }) => {
  var i;
  const n = qt(e.nodes) ? e.nodes : (i = t.default) == null ? void 0 : i.call(t);
  return qt(n) ? Di("div", null, n) : null;
};
Oe.props = ["nodes"];
const bo = { class: "gs-side-sheet__header" }, _o = { class: "gs-side-sheet__heading" }, yo = ["id"], wo = ["aria-label"], Eo = { class: "gs-side-sheet__body" }, xo = 1e3;
let ot = null, nn = 0;
const Ze = /* @__PURE__ */ new Set(), hi = (e) => e instanceof Element ? e.closest('button, a[href], [tabindex], [role="button"]') : null;
function gi(e) {
  ot = hi(e.target), nn = Date.now();
}
function pi() {
  nn = Date.now();
}
function To(e) {
  Ze.add(e), !(Ze.size > 1) && (document.addEventListener("pointerdown", gi, !0), document.addEventListener("pointerup", pi, !0));
}
function Ao(e) {
  Ze.delete(e), !(Ze.size > 0) && (document.removeEventListener("pointerdown", gi, !0), document.removeEventListener("pointerup", pi, !0), ot = null);
}
const Lo = /* @__PURE__ */ ee({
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
  emits: ["update:modelValue", "afterLeave"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Fe(), a = Ui(), s = Jt(), l = J(null), u = () => ["gs-side-sheet", s.class, s.contentClass, s["content-class"]], o = (p) => p === "role" || p.startsWith("aria-"), c = () => Object.fromEntries(Object.entries(s).filter(([p]) => o(p))), d = () => {
      const p = ["class", "contentClass", "content-class"], E = Object.entries(s).filter(([b]) => !p.includes(b) && !o(b));
      return me(Object.fromEntries(E), { onKeydown: v });
    }, f = { contentEl: () => {
      var p;
      return (p = l.value) == null ? void 0 : p.contentEl;
    }, openers: [] };
    function m() {
      n.modelValue && i("update:modelValue", !1);
    }
    function A(p) {
      p || m();
    }
    function v(p) {
      p.key === "Escape" && (p.isComposing || p.keyCode === 229 || p.defaultPrevented) && p.stopPropagation();
    }
    function N() {
      var S;
      const p = document.activeElement, E = (Date.now() - nn < xo ? ot : null) ?? (((S = window.event) == null ? void 0 : S.type) === "click" ? hi(window.event.target) : null), b = !!E && !!p && p !== E && p.contains(E), C = !p || p === document.body || b ? E : p;
      if (ot = null, !(C instanceof HTMLElement) || !C.isConnected) return [];
      const R = C.closest(".v-overlay"), M = R != null && R.classList.contains("v-menu") ? R.id : "", V = (M ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (w) => w.getAttribute("aria-controls") === M
      ) : void 0) ?? C, _ = Array.from(Ze).find((w) => {
        var L;
        return (L = w.contentEl()) == null ? void 0 : L.contains(V);
      });
      return [V, ...(_ == null ? void 0 : _.openers) ?? []];
    }
    function g(p) {
      if (typeof p.checkVisibility == "function" && !p.checkVisibility()) return !1;
      for (let E = p; E; E = E.parentElement)
        if (getComputedStyle(E).display === "none") return !1;
      return !0;
    }
    const y = (p) => !!p.closest(".v-overlay") && !p.closest(".v-overlay--active");
    function h() {
      var C, R;
      const p = document.activeElement, E = !p || p === document.body || !!((R = (C = l.value) == null ? void 0 : C.contentEl) != null && R.contains(p)) || y(p), b = f.openers.find(
        (M) => M.isConnected && M !== document.body && g(M) && !y(M)
      );
      E && (b == null || b.focus()), f.openers = [];
    }
    return ke(
      () => n.modelValue,
      async (p) => {
        if (p) {
          f.openers = N();
          return;
        }
        await Ue(), h();
      },
      { immediate: !0 }
    ), dt(() => To(f)), ft(() => {
      Ao(f), Ue(h);
    }), (p, E) => (T(), ne($(Ki), me({
      ref_key: "dialog",
      ref: l,
      class: "gs-side-sheet-root",
      "content-class": u(),
      "content-props": d(),
      scrim: "var(--ui-scrim)",
      opacity: 0.28,
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !p.$slots.header ? $(a) : void 0,
      "aria-label": e.ariaLabel ?? (p.$slots.header ? e.title : void 0)
    }, c(), {
      "onUpdate:modelValue": A,
      onAfterLeave: E[0] || (E[0] = (b) => i("afterLeave"))
    }), {
      default: F(() => {
        var b, C;
        return [
          H("div", bo, [
            H("div", _o, [
              ie(p.$slots, "header", { close: m }, () => [
                e.title ? (T(), P("h2", {
                  key: 0,
                  id: $(a),
                  class: "gs-side-sheet__title"
                }, G(e.title), 9, yo)) : W("", !0)
              ])
            ]),
            H("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || $(r)("close"),
              onClick: m
            }, [
              j($(ye), { "aria-hidden": "true" }, {
                default: F(() => [...E[1] || (E[1] = [
                  ge("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, wo)
          ]),
          H("div", Eo, [
            ie(p.$slots, "default")
          ]),
          j($(Oe), {
            nodes: (C = (b = p.$slots).footer) == null ? void 0 : C.call(b),
            class: "gs-side-sheet__footer"
          }, null, 8, ["nodes"])
        ];
      }),
      _: 3
    }, 16, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
  }
}), No = { class: "gs-empty-state" }, Co = {
  key: 0,
  class: "gs-empty-state__text"
}, So = /* @__PURE__ */ ee({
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
      return T(), P("div", No, [
        j($(Oe), {
          nodes: (r = (i = t.$slots).illustration) == null ? void 0 : r.call(i),
          class: "gs-empty-state__illustration"
        }, null, 8, ["nodes"]),
        (T(), ne(Ke(e.titleTag), { class: "gs-empty-state__title" }, {
          default: F(() => [
            ge(G(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (T(), P("p", Co, G(e.text), 1)) : W("", !0),
        j($(Oe), {
          nodes: (s = (a = t.$slots).actions) == null ? void 0 : s.call(a),
          class: "gs-empty-state__actions"
        }, null, 8, ["nodes"])
      ]);
    };
  }
}), Po = /* @__PURE__ */ se(So, [["__scopeId", "data-v-ad01a9b2"]]), ko = { class: "gs-calendar__header" }, Oo = { class: "gs-calendar__body" }, Bo = 10, Io = 5, Ho = /* @__PURE__ */ ee({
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
    function r(_, S) {
      if (!_) return;
      const w = typeof _ == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(_) : null, L = w ? new Date(+w[1], +w[2] - 1, +w[3]) : new Date(_);
      if (!Number.isNaN(L.getTime()))
        return S === "start" ? new Date(L.getFullYear(), L.getMonth(), L.getDate()) : new Date(L.getFullYear(), L.getMonth(), L.getDate(), 23, 59, 59, 999);
    }
    const a = I(() => r(n.min, "start")), s = I(() => r(n.max, "end")), l = I(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = I(() => {
      const [_] = l.value, S = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const w = [];
      for (const L = new Date(_); L <= S; L.setDate(L.getDate() + 1))
        w.push(new Date(L.getFullYear(), L.getMonth(), L.getDate()));
      return w;
    });
    function o() {
      const _ = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && _ < a.value ? a.value : s.value && _ > s.value ? s.value : _;
    }
    const c = J(o().getMonth()), d = J(o().getFullYear()), f = J("days"), m = I(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), A = (/* @__PURE__ */ new Date()).getFullYear(), v = I(() => a.value ?? new Date(A - Bo, 0, 1)), N = I(() => s.value ?? new Date(A + Io, 11, 31)), g = I(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), y = I(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function h(_, S) {
      if (!n.allowedDates) return !0;
      for (const w = new Date(_); w <= S; w.setDate(w.getDate() + 1))
        if (n.allowedDates(new Date(w))) return !0;
      return !1;
    }
    const p = (_) => h(new Date(d.value, _, 1), new Date(d.value, _ + 1, 0)), E = (_) => h(new Date(_, 0, 1), new Date(_, 11, 31));
    function b(_) {
      f.value = f.value === _ ? "days" : _;
    }
    function C(_) {
      const S = new Date(d.value, c.value + _, 1);
      c.value = S.getMonth(), d.value = S.getFullYear();
    }
    function R(_) {
      c.value = _, f.value = "days";
    }
    function M(_) {
      d.value = _, f.value = "days";
    }
    function Y(_) {
      _.stopPropagation();
    }
    function V(_) {
      const S = [].concat(_).map((L) => new Date(L));
      if (!n.range) {
        S[0] && i("update:modelValue", S[0]);
        return;
      }
      const [w] = l.value;
      if (!S.length && l.value.length === 1 && w) {
        const L = new Date(w.getFullYear(), w.getMonth(), w.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [w, L]);
      } else i("update:modelValue", S);
    }
    return (_, S) => (T(), ne(sr, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ve(Y, ["enter"])
    }, {
      default: F(() => [
        H("div", ko, [
          j(Qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: S[0] || (S[0] = (w) => b("months"))
          }, {
            default: F(() => [
              ge(G(m.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          j(Qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: S[1] || (S[1] = (w) => b("years"))
          }, {
            default: F(() => [
              ge(G(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          j(ar),
          H("div", {
            class: ae(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            j(Qe, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !g.value,
              onClick: S[2] || (S[2] = (w) => C(-1))
            }, null, 8, ["disabled"]),
            j(Qe, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !y.value,
              onClick: S[3] || (S[3] = (w) => C(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        H("div", Oo, [
          f.value === "months" ? (T(), ne(nr, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": p,
            color: "green",
            "onUpdate:modelValue": R
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (T(), ne(ir, {
            key: 1,
            "model-value": d.value,
            min: v.value,
            max: N.value,
            "allowed-years": E,
            color: "green",
            "onUpdate:modelValue": M
          }, null, 8, ["model-value", "min", "max"])) : (T(), ne(rr, {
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
            "onUpdate:modelValue": V,
            "onUpdate:month": S[4] || (S[4] = (w) => c.value = w),
            "onUpdate:year": S[5] || (S[5] = (w) => d.value = w)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), mi = /* @__PURE__ */ se(Ho, [["__scopeId", "data-v-8259688d"]]), Ro = ["aria-busy"], Do = { class: "gs-filter__title" }, Mo = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], $o = { class: "gs-filter__title" }, Nn = 48, Uo = /* @__PURE__ */ ee({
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
    function r(h, p) {
      if (h.date) return c(h, p.currentTarget);
      h.value !== n.modelValue && i("update:modelValue", h.value);
    }
    const a = J(null), s = J(), l = J(null), u = I(() => n.categories.some((h) => h.date)), o = I({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, p) {
      s.value = p, l.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    ke(a, (h, p) => {
      var E, b;
      h || !p || (E = document.activeElement) != null && E.closest(".gs-filter__calendar") && ((b = s.value) == null || b.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const p = a.value;
      !p || !h || (l.value = h, !(p.date === "range" && (!Array.isArray(h) || h.length < 2)) && (i("update:date", h), p.value !== n.modelValue && i("update:modelValue", p.value), a.value = null));
    }
    const f = I(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), m = J(null), A = J(!1), v = J(!1);
    function N() {
      const h = m.value;
      h && (A.value = h.scrollLeft > 1, v.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function g(h) {
      var R, M;
      const p = m.value, E = p == null ? void 0 : p.querySelector(".gs-filter__option--active");
      if (!p || !E) return;
      const b = E.offsetLeft, C = b + E.offsetWidth;
      b < p.scrollLeft ? (R = p.scrollTo) == null || R.call(p, { left: b - Nn, behavior: h }) : C > p.scrollLeft + p.clientWidth && ((M = p.scrollTo) == null || M.call(p, { left: C + Nn - p.clientWidth, behavior: h }));
    }
    let y;
    return dt(() => {
      g("auto"), N(), typeof ResizeObserver < "u" && m.value && (y = new ResizeObserver(N), y.observe(m.value));
    }), ft(() => y == null ? void 0 : y.disconnect()), ke(
      () => n.modelValue,
      () => g("smooth"),
      { flush: "post" }
    ), ke(() => n.categories, N, { flush: "post" }), ke(
      () => n.loading,
      () => {
        g("auto"), N();
      },
      { flush: "post" }
    ), (h, p) => (T(), P("div", {
      ref_key: "root",
      ref: m,
      class: ae([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": A.value,
          "gs-filter--fade-end": v.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: N
    }, [
      e.loading ? (T(!0), P(he, { key: 0 }, _e(f.value, (E) => (T(), P("span", {
        key: E.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        ie(h.$slots, "icon", {
          category: E,
          active: !1
        }, void 0, !0),
        H("span", Do, G(E.title), 1)
      ]))), 128)) : (T(!0), P(he, { key: 1 }, _e(e.categories, (E) => {
        var b;
        return T(), P("button", {
          key: E.value,
          type: "button",
          class: ae([
            "gs-filter__option",
            { "gs-filter__option--active": E.value === e.modelValue }
          ]),
          style: be(
            E.activeColor ? { "--gs-filter-active-bg": E.activeColor } : void 0
          ),
          disabled: E.disabled,
          "aria-pressed": E.value === e.modelValue,
          "aria-haspopup": E.date ? "dialog" : void 0,
          "aria-expanded": E.date ? ((b = a.value) == null ? void 0 : b.value) === E.value : void 0,
          onClick: (C) => r(E, C)
        }, [
          ie(h.$slots, "icon", {
            category: E,
            active: E.value === e.modelValue
          }, () => [
            E.date ? (T(), ne(en, {
              key: 0,
              icon: E.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : W("", !0)
          ], !0),
          H("span", $o, G(E.title), 1)
        ], 14, Mo);
      }), 128)),
      u.value ? (T(), ne(Bn, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": p[0] || (p[0] = (E) => o.value = E),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: F(() => {
          var E;
          return [
            j(mi, {
              "model-value": l.value,
              range: ((E = a.value) == null ? void 0 : E.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": d
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : W("", !0)
    ], 42, Ro));
  }
}), Fo = /* @__PURE__ */ se(Uo, [["__scopeId", "data-v-44304118"]]), Go = ee({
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
}), Vo = { class: "gs-tabs" }, jo = ["disabled", "onClick"];
function zo(e, t, n, i, r, a) {
  return T(), P("div", Vo, [
    (T(!0), P(he, null, _e(e.tabs, (s, l) => (T(), P("button", {
      key: l,
      class: ae(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, G(s.label), 11, jo))), 128))
  ]);
}
const qo = /* @__PURE__ */ se(Go, [["render", zo], ["__scopeId", "data-v-b020e60d"]]), Wo = ["src"], Xo = /* @__PURE__ */ ee({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    status: { default: void 0 },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 },
    pill: { type: Boolean, default: !1 },
    size: { default: "default" }
  },
  setup(e) {
    const t = {
      active: "status-green",
      error: "soft-red",
      inactive: "status-grey"
    }, n = e, i = I(
      () => n.status ? t[n.status] : n.backgroundColor
    ), r = I(() => n.pill || !!n.status), a = I(() => n.bold || !!n.status), s = I(() => {
      switch (i.value) {
        case "black":
          return "var(--ui-white)";
        case "soft-red":
          return "var(--ui-red-dark)";
        case "status-green":
          return "var(--ui-green-dark)";
        case "status-grey":
          return "var(--grey-scale-100)";
        default:
          return "var(--ui-black)";
      }
    }), l = I(() => {
      switch (i.value) {
        case "black":
          return "var(--ui-white)";
        case "grey":
        case "soft-green":
          return "var(--ui-black)";
        // A status pill's icon takes its text colour.
        case "soft-red":
        case "status-green":
        case "status-grey":
          return s.value;
        default:
          return "var(--ui-green)";
      }
    }), u = I(() => {
      switch (i.value) {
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
          return "var(--ui-green-pale)";
        case "status-grey":
          return "var(--gray-light-ED)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (o, c) => (T(), P("div", {
      style: be({
        backgroundColor: `${u.value}`,
        gap: e.label ? r.value ? "6px" : "4px" : "0"
      }),
      class: ae(["gs-tag", { "gs-tag--pill": r.value, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (T(), ne(en, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: be({ color: l.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (T(), P("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Wo)) : W("", !0),
      H("span", {
        style: be({ color: s.value, fontWeight: a.value ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, G(e.label), 5)
    ], 6));
  }
}), Zo = /* @__PURE__ */ se(Xo, [["__scopeId", "data-v-ac620d89"]]), Yo = /* @__PURE__ */ ee({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (T(), ne(or, me({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ht({ _: 2 }, [
      _e(t.$slots, (i, r) => ({
        name: r,
        fn: F((a) => [
          ie(t.$slots, r, Fi(Gi(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ko = /* @__PURE__ */ se(Yo, [["__scopeId", "data-v-8b972813"]]), Jo = /* @__PURE__ */ ee({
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
    return (i, r) => (T(), P("hr", {
      style: be({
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
}), Qo = /* @__PURE__ */ se(Jo, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var je = 9e15, He = 1e9, Wt = "0123456789abcdef", lt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ut = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Xt = {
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
  minE: -je,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: je,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, vi, Ce, U = !0, vt = "[DecimalError] ", Ie = vt + "Invalid argument: ", bi = vt + "Precision limit exceeded", _i = vt + "crypto unavailable", yi = "[object Decimal]", ce = Math.floor, le = Math.pow, el = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, tl = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, nl = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, wi = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Ee = 1e7, D = 7, il = 9007199254740991, rl = lt.length - 1, Zt = ut.length - 1, x = { toStringTag: yi };
x.absoluteValue = x.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), B(e);
};
x.ceil = function() {
  return B(new this.constructor(this), this.e + 1, 2);
};
x.clampedTo = x.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(Ie + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
x.comparedTo = x.cmp = function(e) {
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
x.cosine = x.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + D, i.rounding = 1, n = al(i, Li(i, n)), i.precision = e, i.rounding = t, B(Ce == 2 || Ce == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
x.cubeRoot = x.cbrt = function() {
  var e, t, n, i, r, a, s, l, u, o, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (U = !1, a = c.s * le(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ue(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = le(n, 1 / 3), e = ce((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (l = i, u = l.times(l).times(l), o = u.plus(c), i = te(o.plus(c).times(l), o.plus(u), s + 2, 1), ue(l.d).slice(0, s) === (n = ue(i.d)).slice(0, s))
      if (n = n.slice(s - 3, s + 1), n == "9999" || !r && n == "4999") {
        if (!r && (B(l, e + 1, 0), l.times(l).times(l).eq(c))) {
          i = l;
          break;
        }
        s += 4, r = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (B(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return U = !0, B(i, e, d.rounding, t);
};
x.decimalPlaces = x.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ce(this.e / D)) * D, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
x.dividedBy = x.div = function(e) {
  return te(this, new this.constructor(e));
};
x.dividedToIntegerBy = x.divToInt = function(e) {
  var t = this, n = t.constructor;
  return B(te(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
x.equals = x.eq = function(e) {
  return this.cmp(e) === 0;
};
x.floor = function() {
  return B(new this.constructor(this), this.e + 1, 3);
};
x.greaterThan = x.gt = function(e) {
  return this.cmp(e) > 0;
};
x.greaterThanOrEqualTo = x.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
x.hyperbolicCosine = x.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, l = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / _t(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = We(s, 1, a.times(t), new s(1), !0);
  for (var u, o = e, c = new s(8); o--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return B(a, s.precision = n, s.rounding = i, !0);
};
x.hyperbolicSine = x.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = We(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / _t(5, e)), r = We(a, 2, r, r, !0);
    for (var s, l = new a(5), u = new a(16), o = new a(20); e--; )
      s = r.times(r), r = r.times(l.plus(s.times(u.times(s).plus(o))));
  }
  return a.precision = t, a.rounding = n, B(r, t, n, !0);
};
x.hyperbolicTangent = x.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, te(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
x.inverseCosine = x.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? xe(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? xe(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
x.inverseHyperbolicCosine = x.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, U = !1, n = n.times(n).minus(1).sqrt().plus(n), U = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
x.inverseHyperbolicSine = x.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, U = !1, n = n.times(n).plus(1).sqrt().plus(n), U = !0, i.precision = e, i.rounding = t, n.ln());
};
x.inverseHyperbolicTangent = x.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? B(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = te(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
x.inverseSine = x.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = xe(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
x.inverseTangent = x.atan = function() {
  var e, t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding;
  if (o.isFinite()) {
    if (o.isZero())
      return new c(o);
    if (o.abs().eq(1) && d + 4 <= Zt)
      return s = xe(c, d + 4, f).times(0.25), s.s = o.s, s;
  } else {
    if (!o.s) return new c(NaN);
    if (d + 4 <= Zt)
      return s = xe(c, d + 4, f).times(0.5), s.s = o.s, s;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / D + 2 | 0), e = n; e; --e) o = o.div(o.times(o).plus(1).sqrt().plus(1));
  for (U = !1, t = Math.ceil(l / D), i = 1, u = o.times(o), s = new c(o), r = o; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), U = !0, B(s, c.precision = d, c.rounding = f, !0);
};
x.isFinite = function() {
  return !!this.d;
};
x.isInteger = x.isInt = function() {
  return !!this.d && ce(this.e / D) > this.d.length - 2;
};
x.isNaN = function() {
  return !this.s;
};
x.isNegative = x.isNeg = function() {
  return this.s < 0;
};
x.isPositive = x.isPos = function() {
  return this.s > 0;
};
x.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
x.lessThan = x.lt = function(e) {
  return this.cmp(e) < 0;
};
x.lessThanOrEqualTo = x.lte = function(e) {
  return this.cmp(e) < 1;
};
x.logarithm = x.log = function(e) {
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
  if (U = !1, l = d + m, s = Be(o, l), i = t ? ct(c, l + 10) : Be(e, l), u = te(s, i, l, 1), Ye(u.d, r = d, f))
    do
      if (l += 10, s = Be(o, l), i = t ? ct(c, l + 10) : Be(e, l), u = te(s, i, l, 1), !a) {
        +ue(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = B(u, d + 1, 0));
        break;
      }
    while (Ye(u.d, r += 10, f));
  return U = !0, B(u, d, f);
};
x.minus = x.sub = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, m = this, A = m.constructor;
  if (e = new A(e), !m.d || !e.d)
    return !m.s || !e.s ? e = new A(NaN) : m.d ? e.s = -e.s : e = new A(e.d || m.s !== e.s ? m : NaN), e;
  if (m.s != e.s)
    return e.s = -e.s, m.plus(e);
  if (o = m.d, f = e.d, l = A.precision, u = A.rounding, !o[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (o[0]) e = new A(m);
    else return new A(u === 3 ? -0 : 0);
    return U ? B(e, l, u) : e;
  }
  if (n = ce(e.e / D), c = ce(m.e / D), o = o.slice(), a = c - n, a) {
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
      for (r = i; r && o[--r] === 0; ) o[r] = Ee - 1;
      --o[r], o[i] += Ee;
    }
    o[i] -= f[i];
  }
  for (; o[--s] === 0; ) o.pop();
  for (; o[0] === 0; o.shift()) --n;
  return o[0] ? (e.d = o, e.e = bt(o, n), U ? B(e, l, u) : e) : new A(u === 3 ? -0 : 0);
};
x.modulo = x.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? B(new i(n), i.precision, i.rounding) : (U = !1, i.modulo == 9 ? (t = te(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = te(n, e, 0, i.modulo, 1), t = t.times(e), U = !0, n.minus(t));
};
x.naturalExponential = x.exp = function() {
  return Yt(this);
};
x.naturalLogarithm = x.ln = function() {
  return Be(this);
};
x.negated = x.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, B(e);
};
x.plus = x.add = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (o = d.d, c = e.d, l = f.precision, u = f.rounding, !o[0] || !c[0])
    return c[0] || (e = new f(d)), U ? B(e, l, u) : e;
  if (a = ce(d.e / D), i = ce(e.e / D), o = o.slice(), r = a - i, r) {
    for (r < 0 ? (n = o, r = -r, s = c.length) : (n = c, i = a, s = o.length), a = Math.ceil(l / D), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = o.length, r = c.length, s - r < 0 && (r = s, n = c, c = o, o = n), t = 0; r; )
    t = (o[--r] = o[r] + c[r] + t) / Ee | 0, o[r] %= Ee;
  for (t && (o.unshift(t), ++i), s = o.length; o[--s] == 0; ) o.pop();
  return e.d = o, e.e = bt(o, i), U ? B(e, l, u) : e;
};
x.precision = x.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ie + e);
  return n.d ? (t = Ei(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
x.round = function() {
  var e = this, t = e.constructor;
  return B(new t(e), e.e + 1, t.rounding);
};
x.sine = x.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + D, i.rounding = 1, n = ol(i, Li(i, n)), i.precision = e, i.rounding = t, B(Ce > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
x.squareRoot = x.sqrt = function() {
  var e, t, n, i, r, a, s = this, l = s.d, u = s.e, o = s.s, c = s.constructor;
  if (o !== 1 || !l || !l[0])
    return new c(!o || o < 0 && (!l || l[0]) ? NaN : l ? s : 1 / 0);
  for (U = !1, o = Math.sqrt(+s), o == 0 || o == 1 / 0 ? (t = ue(l), (t.length + u) % 2 == 0 && (t += "0"), o = Math.sqrt(t), u = ce((u + 1) / 2) - (u < 0 || u % 2), o == 1 / 0 ? t = "5e" + u : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(o.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(te(s, a, n + 2, 1)).times(0.5), ue(a.d).slice(0, n) === (t = ue(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !r && t == "4999") {
        if (!r && (B(a, u + 1, 0), a.times(a).eq(s))) {
          i = a;
          break;
        }
        n += 4, r = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (B(i, u + 1, 1), e = !i.times(i).eq(s));
        break;
      }
  return U = !0, B(i, u, c.rounding, e);
};
x.tangent = x.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = te(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, B(Ce == 2 || Ce == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
x.times = x.mul = function(e) {
  var t, n, i, r, a, s, l, u, o, c = this, d = c.constructor, f = c.d, m = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !m || !m[0])
    return new d(!e.s || f && !f[0] && !m || m && !m[0] && !f ? NaN : !f || !m ? e.s / 0 : e.s * 0);
  for (n = ce(c.e / D) + ce(e.e / D), u = f.length, o = m.length, u < o && (a = f, f = m, m = a, s = u, u = o, o = s), a = [], s = u + o, i = s; i--; ) a.push(0);
  for (i = o; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      l = a[r] + m[i] * f[r - i - 1] + t, a[r--] = l % Ee | 0, t = l / Ee | 0;
    a[r] = (a[r] + t) % Ee | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = bt(a, n), U ? B(e, d.precision, d.rounding) : e;
};
x.toBinary = function(e, t) {
  return rn(this, 2, e, t);
};
x.toDecimalPlaces = x.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (pe(e, 0, He), t === void 0 ? t = i.rounding : pe(t, 0, 8), B(n, e + n.e + 1, t));
};
x.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Te(i, !0) : (pe(e, 0, He), t === void 0 ? t = r.rounding : pe(t, 0, 8), i = B(new r(i), e + 1, t), n = Te(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
x.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = Te(r) : (pe(e, 0, He), t === void 0 ? t = a.rounding : pe(t, 0, 8), i = B(new a(r), e + r.e + 1, t), n = Te(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
x.toFraction = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, m = this, A = m.d, v = m.constructor;
  if (!A) return new v(m);
  if (o = n = new v(1), i = u = new v(0), t = new v(i), a = t.e = Ei(A) - m.e - 1, s = a % D, t.d[0] = le(10, s < 0 ? D + s : s), e == null)
    e = a > 0 ? t : o;
  else {
    if (l = new v(e), !l.isInt() || l.lt(o)) throw Error(Ie + l);
    e = l.gt(t) ? a > 0 ? t : o : l;
  }
  for (U = !1, l = new v(ue(A)), c = v.precision, v.precision = a = A.length * D * 2; d = te(l, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = o, o = u.plus(d.times(r)), u = r, r = t, t = l.minus(d.times(r)), l = r;
  return r = te(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(o)), n = n.plus(r.times(i)), u.s = o.s = m.s, f = te(o, i, a, 1).minus(m).abs().cmp(te(u, n, a, 1).minus(m).abs()) < 1 ? [o, i] : [u, n], v.precision = c, U = !0, f;
};
x.toHexadecimal = x.toHex = function(e, t) {
  return rn(this, 16, e, t);
};
x.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : pe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (U = !1, n = te(n, e, 0, t, 1).times(e), U = !0, B(n)) : (e.s = n.s, n = e), n;
};
x.toNumber = function() {
  return +this;
};
x.toOctal = function(e, t) {
  return rn(this, 8, e, t);
};
x.toPower = x.pow = function(e) {
  var t, n, i, r, a, s, l = this, u = l.constructor, o = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(le(+l, o));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, a = u.rounding, e.eq(1)) return B(l, i, a);
  if (t = ce(e.e / D), t >= e.d.length - 1 && (n = o < 0 ? -o : o) <= il)
    return r = xi(u, l, n, i), e.s < 0 ? new u(1).div(r) : B(r, i, a);
  if (s = l.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = s, l;
  }
  return n = le(+l, o), t = n == 0 || !isFinite(n) ? ce(o * (Math.log("0." + ue(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (U = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), r = Yt(e.times(Be(l, i + n)), i), r.d && (r = B(r, i + 5, 1), Ye(r.d, i, a) && (t = i + 10, r = B(Yt(e.times(Be(l, t + n)), t), t + 5, 1), +ue(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = B(r, i + 1, 0)))), r.s = s, U = !0, u.rounding = a, B(r, i, a));
};
x.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Te(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (pe(e, 1, He), t === void 0 ? t = r.rounding : pe(t, 0, 8), i = B(new r(i), e, t), n = Te(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
x.toSignificantDigits = x.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (pe(e, 1, He), t === void 0 ? t = i.rounding : pe(t, 0, 8)), B(new i(n), e, t);
};
x.toString = function() {
  var e = this, t = e.constructor, n = Te(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
x.truncated = x.trunc = function() {
  return B(new this.constructor(this), this.e + 1, 1);
};
x.valueOf = x.toJSON = function() {
  var e = this, t = e.constructor, n = Te(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ue(e) {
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
function pe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ie + e);
}
function Ye(e, t, n, i) {
  var r, a, s, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += D, r = 0) : (r = Math.ceil((t + 1) / D), t %= D), a = le(10, D - t), l = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), s = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : s = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == le(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), s = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : s = ((i || n < 4) && l + 1 == a || !i && n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == le(10, t - 3) - 1, s;
}
function rt(e, t, n) {
  for (var i, r = [0], a, s = 0, l = e.length; s < l; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += Wt.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function al(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / _t(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = We(e, 1, t.times(r), new e(1));
  for (var a = n; a--; ) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var te = /* @__PURE__ */ function() {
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
    var o, c, d, f, m, A, v, N, g, y, h, p, E, b, C, R, M, Y, V, _, S = i.constructor, w = i.s == r.s ? 1 : -1, L = i.d, k = r.d;
    if (!L || !L[0] || !k || !k[0])
      return new S(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (L ? k && L[0] == k[0] : !k) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          L && L[0] == 0 || !k ? w * 0 : w / 0
        )
      );
    for (u ? (m = 1, c = i.e - r.e) : (u = Ee, m = D, c = ce(i.e / m) - ce(r.e / m)), V = k.length, M = L.length, g = new S(w), y = g.d = [], d = 0; k[d] == (L[d] || 0); d++) ;
    if (k[d] > (L[d] || 0) && c--, a == null ? (b = a = S.precision, s = S.rounding) : l ? b = a + (i.e - r.e) + 1 : b = a, b < 0)
      y.push(1), A = !0;
    else {
      if (b = b / m + 2 | 0, d = 0, V == 1) {
        for (f = 0, k = k[0], b++; (d < M || f) && b--; d++)
          C = f * u + (L[d] || 0), y[d] = C / k | 0, f = C % k | 0;
        A = f || d < M;
      } else {
        for (f = u / (k[0] + 1) | 0, f > 1 && (k = e(k, f, u), L = e(L, f, u), V = k.length, M = L.length), R = V, h = L.slice(0, V), p = h.length; p < V; ) h[p++] = 0;
        _ = k.slice(), _.unshift(0), Y = k[0], k[1] >= u / 2 && ++Y;
        do
          f = 0, o = t(k, h, V, p), o < 0 ? (E = h[0], V != p && (E = E * u + (h[1] || 0)), f = E / Y | 0, f > 1 ? (f >= u && (f = u - 1), v = e(k, f, u), N = v.length, p = h.length, o = t(v, h, N, p), o == 1 && (f--, n(v, V < N ? _ : k, N, u))) : (f == 0 && (o = f = 1), v = k.slice()), N = v.length, N < p && v.unshift(0), n(h, v, p, u), o == -1 && (p = h.length, o = t(k, h, V, p), o < 1 && (f++, n(h, V < p ? _ : k, p, u))), p = h.length) : o === 0 && (f++, h = [0]), y[d++] = f, o && h[0] ? h[p++] = L[R] || 0 : (h = [L[R]], p = 1);
        while ((R++ < M || h[0] !== void 0) && b--);
        A = h[0] !== void 0;
      }
      y[0] || y.shift();
    }
    if (m == 1)
      g.e = c, vi = A;
    else {
      for (d = 1, f = y[0]; f >= 10; f /= 10) d++;
      g.e = d + c * m - 1, B(g, l ? a + g.e + 1 : a, s, A);
    }
    return g;
  };
}();
function B(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, m = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
    if (a = t - r, a < 0)
      a += D, s = t, c = d[f = 0], u = c / le(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / D), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= D, s = a - D + 1;
      } else
        break e;
    else {
      for (c = l = d[f], r = 1; l >= 10; l /= 10) r++;
      a %= D, s = a - D + r, u = s < 0 ? 0 : c / le(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % le(10, r - s - 1)), o = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / le(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, o ? (t -= e.e + 1, d[0] = le(10, (D - t % D) % D), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = le(10, D - a), d[f] = s > 0 ? (c / le(10, r - s) % le(10, s) | 0) * l : 0), o)
      for (; ; )
        if (f == 0) {
          for (a = 1, s = d[0]; s >= 10; s /= 10) a++;
          for (s = d[0] += l, l = 1; s >= 10; s /= 10) l++;
          a != l && (e.e++, d[0] == Ee && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != Ee) break;
          d[f--] = 0, l = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return U && (e.e > m.maxE ? (e.d = null, e.e = NaN) : e.e < m.minE && (e.e = 0, e.d = [0])), e;
}
function Te(e, t, n) {
  if (!e.isFinite()) return Ai(e);
  var i, r = e.e, a = ue(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Pe(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Pe(-r - 1) + a, n && (i = n - s) > 0 && (a += Pe(i))) : r >= s ? (a += Pe(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Pe(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Pe(i))), a;
}
function bt(e, t) {
  var n = e[0];
  for (t *= D; n >= 10; n /= 10) t++;
  return t;
}
function ct(e, t, n) {
  if (t > rl)
    throw U = !0, n && (e.precision = n), Error(bi);
  return B(new e(lt), t, 1, !0);
}
function xe(e, t, n) {
  if (t > Zt) throw Error(bi);
  return B(new e(ut), t, n, !0);
}
function Ei(e) {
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
function xi(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / D + 4);
  for (U = !1; ; ) {
    if (n % 2 && (a = a.times(t), Sn(a.d, s) && (r = !0)), n = ce(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), Sn(t.d, s);
  }
  return U = !0, a;
}
function Cn(e) {
  return e.d[e.d.length - 1] & 1;
}
function Ti(e, t, n) {
  for (var i, r, a = new e(t[0]), s = 0; ++s < t.length; ) {
    if (r = new e(t[s]), !r.s) {
      a = r;
      break;
    }
    i = a.cmp(r), (i === n || i === 0 && a.s === n) && (a = r);
  }
  return a;
}
function Yt(e, t) {
  var n, i, r, a, s, l, u, o = 0, c = 0, d = 0, f = e.constructor, m = f.rounding, A = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (U = !1, u = A) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(le(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = B(a.times(e), u, 1), n = n.times(++c), l = s.plus(te(a, n, u, 1)), ue(l.d).slice(0, u) === ue(s.d).slice(0, u)) {
      for (r = d; r--; ) s = B(s.times(s), u, 1);
      if (t == null)
        if (o < 3 && Ye(s.d, u - i, m, o))
          f.precision = u += 10, n = a = l = new f(1), c = 0, o++;
        else
          return B(s, f.precision = A, m, U = !0);
      else
        return f.precision = A, s;
    }
    s = l;
  }
}
function Be(e, t) {
  var n, i, r, a, s, l, u, o, c, d, f, m = 1, A = 10, v = e, N = v.d, g = v.constructor, y = g.rounding, h = g.precision;
  if (v.s < 0 || !N || !N[0] || !v.e && N[0] == 1 && N.length == 1)
    return new g(N && !N[0] ? -1 / 0 : v.s != 1 ? NaN : N ? 0 : v);
  if (t == null ? (U = !1, c = h) : c = t, g.precision = c += A, n = ue(N), i = n.charAt(0), Math.abs(a = v.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      v = v.times(e), n = ue(v.d), i = n.charAt(0), m++;
    a = v.e, i > 1 ? (v = new g("0." + n), a++) : v = new g(i + "." + n.slice(1));
  } else
    return o = ct(g, c + 2, h).times(a + ""), v = Be(new g(i + "." + n.slice(1)), c - A).plus(o), g.precision = h, t == null ? B(v, h, y, U = !0) : v;
  for (d = v, u = s = v = te(v.minus(1), v.plus(1), c, 1), f = B(v.times(v), c, 1), r = 3; ; ) {
    if (s = B(s.times(f), c, 1), o = u.plus(te(s, new g(r), c, 1)), ue(o.d).slice(0, c) === ue(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(ct(g, c + 2, h).times(a + ""))), u = te(u, new g(m), c, 1), t == null)
        if (Ye(u.d, c - A, y, l))
          g.precision = c += A, o = s = v = te(d.minus(1), d.plus(1), c, 1), f = B(v.times(v), c, 1), r = l = 1;
        else
          return B(u, g.precision = h, y, U = !0);
      else
        return g.precision = h, u;
    u = o, r += 2;
  }
}
function Ai(e) {
  return String(e.s * e.s / 0);
}
function at(e, t) {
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
    e.d.push(+t), U && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function sl(e, t) {
  var n, i, r, a, s, l, u, o, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), wi.test(t)) return at(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (tl.test(t))
    n = 16, t = t.toLowerCase();
  else if (el.test(t))
    n = 2;
  else if (nl.test(t))
    n = 8;
  else
    throw Error(Ie + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), l = t.length, a = l - a, r = xi(i, new i(n), a, a * 2)), o = rt(t, n, Ee), c = o.length - 1, a = c; o[a] === 0; --a) o.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = bt(o, c), e.d = o, U = !1, s && (e = te(e, r, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? le(2, u) : Je.pow(2, u))), U = !0, e);
}
function ol(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : We(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / _t(5, n)), t = We(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), l = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(l))));
  return t;
}
function We(e, t, n, i, r) {
  var a, s, l, u, o = e.precision, c = Math.ceil(o / D);
  for (U = !1, u = n.times(n), l = new e(i); ; ) {
    if (s = te(l.times(u), new e(t++ * t++), o, 1), l = r ? i.plus(s) : i.minus(s), i = te(s.times(u), new e(t++ * t++), o, 1), s = l.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = i, i = s, s = a;
  }
  return U = !0, s.d.length = c + 1, s;
}
function _t(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Li(e, t) {
  var n, i = t.s < 0, r = xe(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return Ce = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    Ce = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return Ce = Cn(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    Ce = Cn(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function rn(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, m = e.constructor, A = n !== void 0;
  if (A ? (pe(n, 1, He), i === void 0 ? i = m.rounding : pe(i, 0, 8)) : (n = m.precision, i = m.rounding), !e.isFinite())
    c = Ai(e);
  else {
    for (c = Te(e), s = c.indexOf("."), A ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new m(1), f.e = c.length - s, f.d = rt(Te(f), 10, r), f.e = f.d.length), d = rt(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = A ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new m(e), e.d = d, e.e = a, e = te(e, f, n, i, 0, r), d = e.d, a = e.e, o = vi), s = d[n], l = r / 2, o = o || d[n + 1] !== void 0, o = i < 4 ? (s !== void 0 || o) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > l || s === l && (i === 4 || o || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, o)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += Wt.charAt(d[s]);
      if (A) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = rt(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += Wt.charAt(d[s]);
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
function Sn(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function ll(e) {
  return new this(e).abs();
}
function ul(e) {
  return new this(e).acos();
}
function cl(e) {
  return new this(e).acosh();
}
function dl(e, t) {
  return new this(e).plus(t);
}
function fl(e) {
  return new this(e).asin();
}
function hl(e) {
  return new this(e).asinh();
}
function gl(e) {
  return new this(e).atan();
}
function pl(e) {
  return new this(e).atanh();
}
function ml(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, r = this.rounding, a = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = xe(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? xe(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = xe(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(te(e, t, a, 1)), t = xe(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(te(e, t, a, 1)), n;
}
function vl(e) {
  return new this(e).cbrt();
}
function bl(e) {
  return B(e = new this(e), e.e + 1, 2);
}
function _l(e, t, n) {
  return new this(e).clamp(t, n);
}
function yl(e) {
  if (!e || typeof e != "object") throw Error(vt + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    He,
    "rounding",
    0,
    8,
    "toExpNeg",
    -je,
    0,
    "toExpPos",
    0,
    je,
    "maxE",
    0,
    je,
    "minE",
    -je,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], r && (this[n] = Xt[n]), (i = e[n]) !== void 0)
      if (ce(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(Ie + n + ": " + i);
  if (n = "crypto", r && (this[n] = Xt[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(_i);
      else
        this[n] = !1;
    else
      throw Error(Ie + n + ": " + i);
  return this;
}
function wl(e) {
  return new this(e).cos();
}
function El(e) {
  return new this(e).cosh();
}
function Ni(e) {
  var t, n, i;
  function r(a) {
    var s, l, u, o = this;
    if (!(o instanceof r)) return new r(a);
    if (o.constructor = r, Pn(a)) {
      o.s = a.s, U ? !a.d || a.e > r.maxE ? (o.e = NaN, o.d = null) : a.e < r.minE ? (o.e = 0, o.d = [0]) : (o.e = a.e, o.d = a.d.slice()) : (o.e = a.e, o.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        o.s = 1 / a < 0 ? -1 : 1, o.e = 0, o.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, o.s = -1) : o.s = 1, a === ~~a && a < 1e7) {
        for (s = 0, l = a; l >= 10; l /= 10) s++;
        U ? s > r.maxE ? (o.e = NaN, o.d = null) : s < r.minE ? (o.e = 0, o.d = [0]) : (o.e = s, o.d = [a]) : (o.e = s, o.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (o.s = NaN), o.e = NaN, o.d = null;
        return;
      }
      return at(o, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), o.s = -1) : (l === 43 && (a = a.slice(1)), o.s = 1), wi.test(a) ? at(o, a) : sl(o, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, o.s = -1) : o.s = 1, at(o, a.toString());
    throw Error(Ie + a);
  }
  if (r.prototype = x, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = yl, r.clone = Ni, r.isDecimal = Pn, r.abs = ll, r.acos = ul, r.acosh = cl, r.add = dl, r.asin = fl, r.asinh = hl, r.atan = gl, r.atanh = pl, r.atan2 = ml, r.cbrt = vl, r.ceil = bl, r.clamp = _l, r.cos = wl, r.cosh = El, r.div = xl, r.exp = Tl, r.floor = Al, r.hypot = Ll, r.ln = Nl, r.log = Cl, r.log10 = Pl, r.log2 = Sl, r.max = kl, r.min = Ol, r.mod = Bl, r.mul = Il, r.pow = Hl, r.random = Rl, r.round = Dl, r.sign = Ml, r.sin = $l, r.sinh = Ul, r.sqrt = Fl, r.sub = Gl, r.sum = Vl, r.tan = jl, r.tanh = zl, r.trunc = ql, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return r.config(e), r;
}
function xl(e, t) {
  return new this(e).div(t);
}
function Tl(e) {
  return new this(e).exp();
}
function Al(e) {
  return B(e = new this(e), e.e + 1, 3);
}
function Ll() {
  var e, t, n = new this(0);
  for (U = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return U = !0, new this(1 / 0);
      n = t;
    }
  return U = !0, n.sqrt();
}
function Pn(e) {
  return e instanceof Je || e && e.toStringTag === yi || !1;
}
function Nl(e) {
  return new this(e).ln();
}
function Cl(e, t) {
  return new this(e).log(t);
}
function Sl(e) {
  return new this(e).log(2);
}
function Pl(e) {
  return new this(e).log(10);
}
function kl() {
  return Ti(this, arguments, -1);
}
function Ol() {
  return Ti(this, arguments, 1);
}
function Bl(e, t) {
  return new this(e).mod(t);
}
function Il(e, t) {
  return new this(e).mul(t);
}
function Hl(e, t) {
  return new this(e).pow(t);
}
function Rl(e) {
  var t, n, i, r, a = 0, s = new this(1), l = [];
  if (e === void 0 ? e = this.precision : pe(e, 1, He), i = Math.ceil(e / D), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); a < i; )
        r = t[a], r >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); a < i; )
        r = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(r % 1e7), a += 4);
      a = i / 4;
    } else
      throw Error(_i);
  else for (; a < i; ) l[a++] = Math.random() * 1e7 | 0;
  for (i = l[--a], e %= D, i && e && (r = le(10, D - e), l[a] = (i / r | 0) * r); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= D) l.shift();
    for (i = 1, r = l[0]; r >= 10; r /= 10) i++;
    i < D && (n -= D - i);
  }
  return s.e = n, s.d = l, s;
}
function Dl(e) {
  return B(e = new this(e), e.e + 1, this.rounding);
}
function Ml(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function $l(e) {
  return new this(e).sin();
}
function Ul(e) {
  return new this(e).sinh();
}
function Fl(e) {
  return new this(e).sqrt();
}
function Gl(e, t) {
  return new this(e).sub(t);
}
function Vl() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (U = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return U = !0, B(n, this.precision, this.rounding);
}
function jl(e) {
  return new this(e).tan();
}
function zl(e) {
  return new this(e).tanh();
}
function ql(e) {
  return B(e = new this(e), e.e + 1, 1);
}
x[Symbol.for("nodejs.util.inspect.custom")] = x.toString;
x[Symbol.toStringTag] = "Decimal";
var Je = x.constructor = Ni(Xt);
lt = new Je(lt);
ut = new Je(ut);
const Wl = (e) => e == null ? !0 : Number(e) >= 0 && new Je(Number(e)).modulo(0.01).toNumber() === 0, Xl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : ve.t("rules.positive_integer"), Zl = (e = 240) => (t) => (t || "").length <= e || ve.t("rules.max_length", { limit: e }), Yl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || ve.t("rules.min_length", { limit: e }), Kl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || ve.t("rules.max_value", { limit: e }), Jl = (e = 0, t) => (n) => Number(n) >= e || t || ve.t("rules.min_value", { limit: e }), Ql = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || ve.t("rules.url");
  }
  return !e || ve.t("rules.required");
}, eu = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, tu = (e) => !!e || ve.t("rules.required"), nu = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || ve.t("rules.email"), iu = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, ru = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || ve.t("form_hint_password_complexity"), au = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, su = (e) => (t) => (t == null ? void 0 : t.length) >= e || ve.t("rules.array_min_length", { limit: e }), Ci = ee({
  data() {
    return {
      rules: {
        arrayMinLength: su,
        domain: eu,
        email: nu,
        emailName: iu,
        maxlength: Zl,
        maxTwoDecimal: Wl,
        maxValue: Kl,
        minlength: Yl,
        minValue: Jl,
        password: ru,
        positiveInteger: Xl,
        required: tu,
        unique: au,
        url: Ql
      }
    };
  }
}), ou = ee({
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
function lu(e, t, n, i, r, a) {
  return T(), ne(In, me({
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
  }), ht({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: F(() => [
        ie(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Si = /* @__PURE__ */ se(ou, [["render", lu], ["__scopeId", "data-v-7750213e"]]), uu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = J(!1), a = J(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = I(() => {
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
    return (c, d) => (T(), ne(Bn, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: F(({ props: f }) => [
        j(In, me({ ...c.$attrs, ...f }, {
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
      default: F(() => [
        j(mi, {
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
}), cu = { class: "gs-action-button__label" }, du = { class: "gs-action-button__item-content" }, fu = { class: "gs-action-button__item-text" }, hu = { class: "gs-action-button__item-title" }, gu = { class: "gs-action-button__item-description" }, pu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = (s = Vi()) == null ? void 0 : s.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && r && r.push(l.to), i("select", l, u);
    }
    return (l, u) => (T(), ne($(Qt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: F(({ props: o }) => [
        j($(er), me(o, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: F(() => [
            j($(ye), { size: "20" }, {
              default: F(() => [...u[0] || (u[0] = [
                ge("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: F(() => [
            j($(ye), { size: "20" }, {
              default: F(() => [...u[1] || (u[1] = [
                ge("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: F(() => [
            H("span", cu, G(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: F(() => [
        j($(Ji), {
          class: "gs-action-button__menu",
          style: be(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: F(() => [
            (T(!0), P(he, null, _e(n.items, (o, c) => (T(), ne($(Qi), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(o, c)
            }, {
              default: F(() => [
                H("div", du, [
                  j($(ye), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: F(() => [
                      ge(G(o.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  H("div", fu, [
                    H("span", hu, G(o.title), 1),
                    H("span", gu, G(o.text), 1)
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
}), mu = /* @__PURE__ */ se(pu, [["__scopeId", "data-v-b5e0b226"]]), vu = ["aria-disabled", "aria-label", "tabindex"], bu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = I(() => [
      "gs-action-card",
      `gs-action-card--${n.variant}`,
      {
        "gs-action-card--danger": n.tone === "danger",
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), a = (c) => {
      n.disabled || i("click", c);
    };
    let s = !1;
    const l = (c) => {
      c.key === "Enter" ? (c.preventDefault(), c.currentTarget.click()) : c.key === " " && (c.preventDefault(), s = !0);
    }, u = (c) => {
      c.key !== " " || !s || (s = !1, c.currentTarget.click());
    }, o = () => s = !1;
    return (c, d) => (T(), P("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: ae(r.value),
      style: be({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      tabindex: e.disabled ? -1 : 0,
      role: "button",
      onClick: a,
      onKeydown: Ne(l, ["self"]),
      onKeyup: Ne(u, ["self"]),
      onBlur: o
    }, [
      ie(c.$slots, "default", {}, void 0, !0)
    ], 46, vu));
  }
}), Kt = /* @__PURE__ */ se(bu, [["__scopeId", "data-v-be8d1693"]]), _u = { class: "gs-tooltip" }, yu = { class: "gs-tooltip__popup" }, wu = 'button, a[href], input, label, [role="button"], [role="radio"], [role="checkbox"], [role="switch"]', Eu = /* @__PURE__ */ ee({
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
    ), i = I(() => t.placement || "top"), r = J(!1);
    let a = "";
    const s = (u) => a = u.pointerType, l = ({
      onMouseenter: u,
      ...o
    }) => me(o, {
      onPointerenter: s,
      onPointerdown: s,
      // A browser sends a `mouseenter` for a tap too. Vuetify ignores it only where the event has
      // `sourceCapabilities`, which Safari and Firefox do not, so the tap would open the tooltip there.
      onMouseenter: (c) => {
        a !== "touch" && (u == null || u(c));
      },
      onClick: (c) => {
        const d = a === "touch" || a === "pen";
        a = "";
        const f = c.target instanceof Element ? c.target : c.currentTarget;
        d && !(f != null && f.closest(wu)) && (r.value = !r.value);
      }
    });
    return (u, o) => (T(), P("div", _u, [
      j(lr, {
        "model-value": r.value,
        class: ae([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !u.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2",
        "onUpdate:modelValue": o[0] || (o[0] = (c) => r.value = c)
      }, {
        activator: F(({ props: c }) => [
          u.$slots.activator ? ie(u.$slots, "activator", {
            props: l(c)
          }, void 0, !0, 0) : (T(), P("div", me({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, c), [
            j(en, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: F(() => [
          H("div", yu, G(t.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), Pi = /* @__PURE__ */ se(Eu, [["__scopeId", "data-v-dd666b57"]]), xu = { class: "gs-overflow-menu-root" }, Tu = ["aria-label"], Au = ["aria-label"], Lu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, Nu = ["data-key", "aria-label", "onClick"], Cu = { class: "gs-overflow-menu__text" }, Su = { class: "gs-overflow-menu__label" }, Pu = {
  key: 0,
  class: "gs-overflow-menu__description"
}, ku = {
  key: 0,
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, Ou = /* @__PURE__ */ ee({
  name: "GsOverflowMenu",
  inheritAttrs: !1,
  __name: "GsOverflowMenu",
  props: {
    items: {},
    label: {},
    variant: { default: "plain" }
  },
  emits: ["select", "copied", "copy-error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Fe(), { results: a, copy: s } = di(), l = Jt(), u = J(!1), o = J(null), c = () => {
      var w, L;
      return (L = (w = o.value) == null ? void 0 : w.activatorEl) == null ? void 0 : L.focus({ preventScroll: !0 });
    }, d = J(null), f = J("");
    let m, A = !1;
    const v = I(
      () => n.items.map((w, L) => {
        var k;
        return {
          item: w,
          divider: !!w.danger && L > 0 && !((k = n.items[L - 1]) != null && k.danger)
        };
      })
    ), N = () => {
      var w;
      return Array.from(((w = d.value) == null ? void 0 : w.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function g() {
      var L;
      const w = document.activeElement;
      return !w || w === document.body || !w.isConnected || !!((L = d.value) != null && L.contains(w));
    }
    let y = !1;
    function h(w) {
      w.key === "Escape" && (y = !0);
    }
    const p = () => window.addEventListener("keydown", h, !0), E = () => window.removeEventListener("keydown", h, !0);
    function b(w) {
      var Q;
      if (u.value = w, w) {
        p(), setTimeout(
          () => setTimeout(() => {
            var oe;
            u.value && !A && ((oe = N()[0]) == null || oe.focus());
          })
        );
        return;
      }
      E();
      const L = y;
      y = !1;
      const k = document.activeElement;
      (L ? g() : k && ((Q = d.value) != null && Q.contains(k))) && c();
    }
    function C(w) {
      var oe;
      const L = N();
      if (!L.length) return;
      const k = L.indexOf(document.activeElement);
      let Q;
      switch (w.key) {
        case "ArrowDown":
          Q = (k + 1) % L.length;
          break;
        case "ArrowUp":
          Q = (k - 1 + L.length) % L.length;
          break;
        case "Home":
          Q = 0;
          break;
        case "End":
          Q = L.length - 1;
          break;
        default:
          return;
      }
      w.preventDefault(), (oe = L[Q]) == null || oe.focus();
    }
    function R(w) {
      f.value = w, clearTimeout(m), m = setTimeout(() => f.value = "", ci);
    }
    async function M(w) {
      const L = await s(w.key, w.copyText ?? "");
      L && (L.result === "copied" ? (R(r.value("copied")), i("copied", w.key)) : (R(r.value("copy_failed")), i("copy-error", w.key, L.reason)));
    }
    function Y(w, L) {
      if (L.copyText !== void 0) {
        w.stopPropagation(), M(L);
        return;
      }
      u.value = !1, i("select", L.key), Ue(() => {
        g() && c();
      });
    }
    const V = (w) => {
      const L = a.value[w.key];
      return L === "copied" ? r.value("copied") : L === "failed" ? r.value("copy_failed") : w.label;
    }, _ = (w) => w.description ? `${w.label} ${w.description}` : w.label, S = (w) => {
      const L = a.value[w.key];
      return L === "copied" ? "mdi-check" : L === "failed" ? "mdi-alert-circle-outline" : w.icon;
    };
    return ft(() => {
      A = !0, E(), clearTimeout(m);
    }), (w, L) => (T(), P("div", xu, [
      j($(Qt), {
        ref_key: "menu",
        ref: o,
        "model-value": u.value,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": b
      }, {
        activator: F(({ props: k }) => [
          H("button", me({ type: "button" }, me(k, $(l)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": u.value }
            ],
            "aria-label": e.label
          }), [
            j($(ye), {
              icon: "mdi-dots-vertical",
              size: "22",
              "aria-hidden": "true"
            })
          ], 16, Tu)
        ]),
        default: F(() => [
          H("div", {
            ref_key: "panel",
            ref: d,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: C
          }, [
            (T(!0), P(he, null, _e(v.value, ({ item: k, divider: Q }) => (T(), P(he, {
              key: k.key
            }, [
              Q ? (T(), P("div", Lu)) : W("", !0),
              H("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": k.key,
                "aria-label": _(k),
                class: ae([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": k.danger,
                    [`gs-overflow-menu__item--${$(a)[k.key]}`]: $(a)[k.key]
                  }
                ]),
                onClick: (oe) => Y(oe, k)
              }, [
                S(k) ? (T(), ne($(ye), {
                  key: 0,
                  icon: S(k),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : W("", !0),
                H("span", Cu, [
                  H("span", Su, G(V(k)), 1),
                  k.description ? (T(), P("span", Pu, G(k.description), 1)) : W("", !0)
                ])
              ], 10, Nu)
            ], 64))), 128))
          ], 40, Au)
        ]),
        _: 1
      }, 8, ["model-value"]),
      u.value || f.value ? (T(), P("span", ku, G(f.value), 1)) : W("", !0)
    ]));
  }
}), Bu = /* @__PURE__ */ se(Ou, [["__scopeId", "data-v-3733217a"]]), Iu = {
  key: 0,
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Hu = { class: "gs-list-item__content" }, Ru = { class: "gs-list-item__heading" }, Du = { class: "gs-list-item__title" }, Mu = /* @__PURE__ */ ee({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => {
      var i, r, a, s, l, u, o, c;
      return T(), P("div", {
        class: ae(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
      }, [
        j($(Oe), {
          nodes: (r = (i = t.$slots).leading) == null ? void 0 : r.call(i),
          class: "gs-list-item__leading"
        }, {
          default: F(() => [
            e.icon ? (T(), P("span", Iu, [
              j($(ye), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ])) : W("", !0)
          ]),
          _: 1
        }, 8, ["nodes"]),
        H("div", Hu, [
          H("div", Ru, [
            H("span", Du, [
              ie(t.$slots, "title", {}, () => [
                ge(G(e.title), 1)
              ], !0)
            ]),
            j($(Oe), {
              nodes: (s = (a = t.$slots).tag) == null ? void 0 : s.call(a),
              class: "gs-list-item__tag"
            }, null, 8, ["nodes"])
          ]),
          j($(Oe), {
            nodes: (u = (l = t.$slots).default) == null ? void 0 : u.call(l),
            class: "gs-list-item__meta"
          }, null, 8, ["nodes"])
        ]),
        j($(Oe), {
          nodes: (c = (o = t.$slots).trailing) == null ? void 0 : c.call(o),
          class: "gs-list-item__trailing"
        }, null, 8, ["nodes"])
      ], 2);
    };
  }
}), $u = /* @__PURE__ */ se(Mu, [["__scopeId", "data-v-2a89e932"]]), Uu = { class: "gs-preset-input" }, Fu = { class: "gs-preset-input__card-content" }, Gu = { class: "gs-preset-input__card-label" }, Vu = { class: "gs-preset-input__card-value" }, ju = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, zu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, qu = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Wu = /* @__PURE__ */ ee({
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
    const { t: n } = Fe(), i = e, r = I(() => i.presets.findIndex((g) => g.value === i.modelValue)), a = J(!1), s = J(null), l = J(-1), u = I(() => l.value !== -1 ? l.value : a.value ? i.presets.length : Math.max(r.value, 0)), o = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }, c = () => {
      var g;
      return Array.from(((g = s.value) == null ? void 0 : g.querySelectorAll(':scope > [role="radio"]')) ?? []);
    };
    function d(g) {
      l.value = c().findIndex((y) => y.contains(g.target));
    }
    function f(g) {
      const y = o[g.key], h = c(), p = h.indexOf(g.target);
      !y || p === -1 || (g.preventDefault(), h[(p + y + h.length) % h.length].focus());
    }
    dt(() => {
      a.value = i.modelValue ? r.value === -1 : !1;
    });
    const m = t;
    function A(g) {
      const y = typeof g == "number" ? g : Number(g);
      m("update:model-value", y);
    }
    function v(g) {
      a.value = !1, m("update:model-value", i.presets[g].value);
    }
    function N() {
      a.value = !0, m("update:model-value", 0);
    }
    return (g, y) => (T(), P("div", Uu, [
      H("div", {
        ref_key: "cards",
        ref: s,
        class: "gs-preset-input__cards",
        role: "radiogroup",
        onFocusin: d,
        onFocusout: y[0] || (y[0] = (h) => l.value = -1),
        onKeydown: f
      }, [
        (T(!0), P(he, null, _e(i.presets, (h, p) => (T(), ne(Kt, {
          key: h.value,
          "aria-checked": r.value === p && !a.value,
          "aria-label": h.label,
          selected: r.value === p && !a.value,
          tabindex: u.value === p ? 0 : -1,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (E) => v(p)
        }, {
          default: F(() => [
            H("div", Fu, [
              H("div", Gu, [
                ge(G(h.label) + " ", 1),
                h.info ? (T(), ne(Pi, {
                  key: 0,
                  text: h.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : W("", !0)
              ]),
              H("div", Vu, G(i.prefix || "") + G(h.value) + G(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-checked", "aria-label", "selected", "tabindex", "onClick"]))), 128)),
        j(Kt, {
          "aria-checked": a.value,
          "aria-label": $(n)("set_your_own"),
          selected: a.value,
          tabindex: u.value === i.presets.length ? 0 : -1,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          role: "radio",
          onClick: N
        }, {
          default: F(() => [
            H("div", ju, [
              H("div", zu, G($(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-checked", "aria-label", "selected", "tabindex"])
      ], 544),
      a.value ? (T(), P("div", qu, [
        j(Si, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": A
        }, ht({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: F(() => [
              H("strong", null, G(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : W("", !0)
    ]));
  }
}), Xu = /* @__PURE__ */ se(Wu, [["__scopeId", "data-v-56707ce7"]]), Zu = {
  key: 0,
  class: "simple-table__loading"
}, Yu = { class: "simple-table__header" }, Ku = ["aria-hidden"], Ju = {
  key: 2,
  class: "simple-table__empty"
}, Qu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = I(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, l) => (T(), P("div", {
      class: ae(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: be(r.value)
    }, [
      e.loading ? (T(), P("div", Zu, [
        (T(!0), P(he, null, _e(e.skeletonRowCount, (u) => (T(), ne(ur, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (T(), P(he, { key: 1 }, [
        H("div", Yu, [
          (T(!0), P(he, null, _e(e.columns, (u) => (T(), P("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, G(u.label), 9, Ku))), 128))
        ]),
        (T(!0), P(he, null, _e(e.items, (u) => (T(), ne(Ke(e.rowsClickable ? "button" : "div"), me({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (o) => a(u)
        }), {
          default: F(() => [
            ie(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (T(), P("div", Ju, [
        ie(s.$slots, "empty")
      ]))
    ], 6));
  }
}), ec = {
  key: 1,
  class: "gs-layout-card__description"
}, tc = {
  key: 0,
  class: "gs-layout-card__actions"
}, nc = {
  key: 1,
  class: "gs-layout-card__body"
}, ic = {
  key: 2,
  class: "gs-layout-card__footer"
}, rc = /* @__PURE__ */ ee({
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
    const t = e, n = Jt(), i = ji(), r = I(() => [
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
    ]), a = I(() => {
      const s = { ...n };
      return delete s.class, s;
    });
    return (s, l) => (T(), P("section", me({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (T(), P("header", {
        key: 0,
        class: ae([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        ie(s.$slots, "header", {}, () => [
          H("div", {
            class: ae([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (T(), ne(Ke(e.titleTag), {
              key: 0,
              class: ae(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: F(() => [
                ge(G(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : W("", !0),
            e.description ? (T(), P("p", ec, G(e.description), 1)) : W("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (T(), P("div", tc, [
          ie(s.$slots, "actions", {}, void 0, !0)
        ])) : W("", !0)
      ], 2)) : W("", !0),
      s.$slots.default ? (T(), P("div", nc, [
        ie(s.$slots, "default", {}, void 0, !0)
      ])) : W("", !0),
      s.$slots.footer ? (T(), P("div", ic, [
        ie(s.$slots, "footer", {}, void 0, !0)
      ])) : W("", !0)
    ], 16));
  }
}), ac = /* @__PURE__ */ se(rc, [["__scopeId", "data-v-184a34e0"]]), sc = {
  GsButton: yr,
  GsAlertBar: vr,
  GsFilter: Fo,
  GsMediaCard: vo,
  GsAmountPicker: lo,
  GsSideSheet: Lo,
  GsEmptyState: Po,
  GsCopyButton: fi,
  GsCodeBlock: zs,
  GsColorPicker: Zs,
  GsTabs: qo,
  GsTag: Zo,
  GsSelect: Ko,
  GsDivider: Qo,
  GsInput: Si,
  GsDateInput: uu,
  RulesMixin: Ci,
  GsActionButton: mu,
  GsActionCard: Kt,
  GsTooltip: Pi,
  GsOverflowMenu: Bu,
  GsListItem: $u,
  GsPresetInput: Xu,
  GsSimpleTable: Qu,
  GsLayoutCard: ac
}, wc = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  // It installs no plugin: the app brings its own Vuetify, and the components translate their strings
  // with the library's own Tolgee instance, so an app's own Tolgee stays its own.
  install(e) {
    for (const [t, n] of Object.entries(sc))
      e.component(t, n);
  }
};
export {
  mu as GsActionButton,
  Kt as GsActionCard,
  vr as GsAlertBar,
  lo as GsAmountPicker,
  yr as GsButton,
  zs as GsCodeBlock,
  Zs as GsColorPicker,
  fi as GsCopyButton,
  uu as GsDateInput,
  Qo as GsDivider,
  Po as GsEmptyState,
  Fo as GsFilter,
  Si as GsInput,
  ac as GsLayoutCard,
  $u as GsListItem,
  vo as GsMediaCard,
  Bu as GsOverflowMenu,
  Xu as GsPresetInput,
  Ko as GsSelect,
  Lo as GsSideSheet,
  Qu as GsSimpleTable,
  qo as GsTabs,
  Zo as GsTag,
  Pi as GsTooltip,
  Ci as RulesMixin,
  wc as default
};
