import { defineComponent as ee, computed as R, openBlock as T, createElementBlock as P, normalizeClass as ae, createElementVNode as I, createVNode as V, unref as $, createCommentVNode as q, withDirectives as ki, createBlock as ne, resolveDynamicComponent as Ye, normalizeStyle as be, withCtx as F, createTextVNode as ge, toDisplayString as G, renderSlot as ie, inject as Pn, onMounted as ct, ref as J, onBeforeMount as Oi, onUnmounted as kn, shallowRef as Bi, getCurrentScope as Ii, onScopeDispose as Hi, onBeforeUnmount as dt, Fragment as he, renderList as _e, mergeProps as me, withKeys as Ve, withModifiers as Ce, createSlots as ft, watch as ke, nextTick as Ue, h as Ri, Comment as Di, Text as Mi, useId as $i, useAttrs as Kt, normalizeProps as Ui, guardReactiveProps as Fi, getCurrentInstance as Gi, useSlots as Vi } from "vue";
import { VIcon as ye, VProgressCircular as ji, VMenu as Jt, VCard as zi, VCardText as qi, VColorPicker as Wi, VTextField as Xi, VInput as Zi, VDialog as Yi, VList as Ki, VListItem as Ji, VBtn as Qi } from "vuetify/components";
import { Ripple as er } from "vuetify/directives";
import { VBtn as Je } from "vuetify/components/VBtn";
import { VDatePickerMonths as tr, VDatePickerYears as nr, VDatePickerMonth as ir } from "vuetify/components/VDatePicker";
import { VSpacer as rr } from "vuetify/components/VGrid";
import { VSheet as ar } from "vuetify/components/VSheet";
import { VIcon as Qt } from "vuetify/components/VIcon";
import { VMenu as On } from "vuetify/components/VMenu";
import { VSelect as sr } from "vuetify/components/VSelect";
import { VTextField as Bn } from "vuetify/components/VTextField";
import { VTooltip as or } from "vuetify/components/VTooltip";
import { VSkeletonLoader as lr } from "vuetify/components/VSkeletonLoader";
const ur = { class: "d-flex" }, cr = { class: "gs-alert-bar__content" }, dr = { class: "gs-alert-bar__icon" }, fr = { class: "d-flex flex-column" }, hr = ["innerHTML"], gr = ["innerHTML"], pr = /* @__PURE__ */ ee({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = R(() => [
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
      I("div", ur, [
        I("div", cr, [
          I("div", dr, [
            V($(ye), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          I("div", fr, [
            e.title ? (T(), P("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, hr)) : q("", !0),
            I("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, gr)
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
}, mr = /* @__PURE__ */ se(pr, [["__scopeId", "data-v-5fb92636"]]), vr = {
  key: 1,
  class: "text"
}, br = /* @__PURE__ */ ee({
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
    const t = e, n = R(() => t.href ? "a" : t.tag || "button"), i = R(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), r = R(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = R(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (s, l) => ki((T(), ne(Ye(n.value), {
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
        })) : q("", !0),
        s.$slots.default ? (T(), P("span", vr, [
          ie(s.$slots, "default", {}, void 0, !0)
        ])) : q("", !0),
        t.loading ? (T(), ne($(ji), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : q("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [er, i.value]
    ]);
  }
}), _r = /* @__PURE__ */ se(br, [["__scopeId", "data-v-c9c252f8"]]);
var yr = Object.defineProperty, wr = Object.defineProperties, Er = Object.getOwnPropertyDescriptors, at = Object.getOwnPropertySymbols, In = Object.prototype.hasOwnProperty, Hn = Object.prototype.propertyIsEnumerable, sn = (e, t, n) => t in e ? yr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ge = (e, t) => {
  for (var n in t || (t = {}))
    In.call(t, n) && sn(e, n, t[n]);
  if (at)
    for (var n of at(t))
      Hn.call(t, n) && sn(e, n, t[n]);
  return e;
}, xr = (e, t) => wr(e, Er(t)), Rn = (e, t) => {
  var n = {};
  for (var i in e)
    In.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && at)
    for (var i of at(e))
      t.indexOf(i) < 0 && Hn.call(e, i) && (n[i] = e[i]);
  return n;
}, on;
function Tr(e, t) {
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
function et(e, t) {
  return ht(e) ? Promise.resolve(e).then(t) : t(e);
}
function Et(e, t, n) {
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
function Lr(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Dn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function we(e) {
  return Dn(e) || [];
}
function Nr(e, t) {
  return Lr(t) ? we(t == null ? void 0 : t[e]) : we(t);
}
function Ot(e) {
  return Array.from(new Set(e));
}
function Mn(e) {
  return e && e.replace(/\/+$/, "");
}
function Cr(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Ar = (e, t) => fetch(e, t);
function Sr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const $n = (e = Ar) => (t, n) => {
  let i = Sr(n == null ? void 0 : n.headers);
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
function Pr(e, t, n) {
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
function kr(e, t) {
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
    onUpdate: Pr(i, e, t),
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
class Or extends Error {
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
}, Xe = (e) => {
  const [t, ...n] = e.split(":"), i = n.join(":");
  return { language: t, namespace: i || "" };
}, Ne = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function Br(e, t, n, i, r, a, s) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let o = {}, c = 0;
  function d(m, C, p) {
    const w = Ne(m);
    u.set(w, {
      data: Un(C),
      version: p
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function C(h) {
      const _ = new un(m, h);
      throw e.onError.emit(_), console.error(_), _;
    }
    const p = t(m);
    if (ht(p)) {
      const h = await p.catch(C);
      if (h !== void 0)
        return h;
    }
    const w = o[Ne(m)];
    if (typeof w == "function")
      try {
        return await w();
      } catch (h) {
        C(h);
      }
    else
      return w;
  }
  async function g(m, C) {
    let p;
    if (C)
      try {
        p = await n(m);
      } catch (w) {
        const h = new un(m, w, !0);
        e.onError.emit(h), console.warn(h);
      }
    return p || (p = await f(m)), p;
  }
  const L = Object.freeze({
    addStaticData(m) {
      m && (o = Object.assign(Object.assign({}, o), m), Object.entries(m).forEach(([C, p]) => {
        if (typeof p != "function") {
          const w = Xe(C), h = u.get(C);
          (!h || h.version === 0) && d(w, p, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(m, C) {
      d(m, C, c);
    },
    exists(m, C = !1) {
      const p = u.get(Ne(m));
      return p && C ? p.version === c : !!p;
    },
    getRecord(m) {
      var C;
      return (C = u.get(Ne(i(m)))) === null || C === void 0 ? void 0 : C.data;
    },
    getTranslation(m, C) {
      var p;
      return (p = u.get(Ne(m))) === null || p === void 0 ? void 0 : p.data.get(C);
    },
    getTranslationNs(m, C, p) {
      var w;
      for (const h of m)
        for (const _ of C) {
          const x = (w = u.get(Ne({ language: _, namespace: h }))) === null || w === void 0 ? void 0 : w.data.get(p);
          if (x != null)
            return [h];
        }
      return Ot(m);
    },
    getTranslationFallback(m, C, p) {
      var w;
      for (const h of m)
        for (const _ of C) {
          const x = (w = u.get(Ne({ language: _, namespace: h }))) === null || w === void 0 ? void 0 : w.data.get(p);
          if (x != null)
            return x;
        }
    },
    changeTranslation(m, C, p) {
      var w;
      const h = (w = u.get(Ne(m))) === null || w === void 0 ? void 0 : w.data;
      h == null || h.set(C, p), e.onCacheChange.emit(Object.assign(Object.assign({}, m), { key: C }));
    },
    isFetching(m) {
      if (r())
        return !0;
      if (m === void 0)
        return l.size > 0;
      const C = we(m);
      return !!Array.from(l.keys()).find((p) => C.includes(Xe(p).namespace));
    },
    isLoading(m, C) {
      const p = we(C);
      return !!(r() || Array.from(l.keys()).find((w) => {
        const h = Xe(w);
        return (!p.length || p.includes(h.namespace)) && !L.exists({
          namespace: h.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, C) {
      const p = m.map((h) => {
        const _ = i(h), x = Ne(_), v = l.get(x);
        if (v)
          return {
            new: !1,
            promise: v,
            keyObject: _,
            cacheKey: x
          };
        const A = g(_, C) || Promise.resolve(void 0);
        return l.set(x, A), {
          new: !0,
          promise: A,
          keyObject: _,
          cacheKey: x
        };
      });
      a.notify(), s.notify();
      const w = await Promise.all(p.map((h) => h.promise));
      return p.forEach((h, _) => {
        const x = l.get(h.cacheKey) !== h.promise;
        if (h.new && !x) {
          l.delete(h.cacheKey);
          const v = w[_];
          v ? L.addRecord(h.keyObject, v) : L.getRecord(h.keyObject) || L.addRecord(h.keyObject, {});
        }
      }), a.notify(), s.notify(), p.map((h) => L.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([C, p]) => Object.assign(Object.assign({}, Xe(C)), { data: p.data }));
    }
  });
  return L;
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
const Ir = {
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
}, Bt = "invalid", Hr = "https://app.tolgee.io", Rr = ({ key: e }) => e, Dr = {
  defaultNs: "",
  observerOptions: Ir,
  observerType: "invisible",
  onFormatError: Bt,
  apiUrl: Hr,
  fetch: $n(),
  onTranslationMissing: Rr
}, It = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function dn(e, t) {
  const n = It(Dr, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Mn(n.apiUrl), e != null && e.fetch && (n.fetch = $n(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Mr(e, t, n, i, r, a, s, l) {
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
  }, c = async ({ keysAndDefaults: b, target: S }) => {
    var y;
    const N = b.map(({ key: k, ns: Q, defaultValue: oe }) => ({
      key: k,
      defaultValue: oe,
      fallbackNamespaces: i(Q),
      namespace: r({ key: k, ns: Q })[0],
      translation: a({
        key: k,
        ns: Q
      })
    }));
    (y = o.ui) === null || y === void 0 || y.handleElementClick(N, S);
  }, d = (b, S) => {
    var y;
    return ((y = o.observer) === null || y === void 0 ? void 0 : y.findPositions(b, S)) || [];
  };
  function f(b) {
    const S = a({
      key: b.key,
      ns: b.ns
    });
    return W.formatTranslation(Object.assign(Object.assign({}, b), { translation: S, formatEnabled: !0 }));
  }
  function g() {
    return { fetch: t().fetch };
  }
  function L(b) {
    o.observer = b == null ? void 0 : b();
  }
  function m() {
    return !!o.observer;
  }
  function C(b) {
    b && o.formatters.push(b);
  }
  function p(b) {
    o.finalFormatter = b;
  }
  function w(b) {
    u.ui = b;
  }
  function h() {
    return !!u.ui;
  }
  function _(b) {
    o.languageStorage = b;
  }
  function x(b) {
    o.languageDetector = b;
  }
  function v() {
    return Et(l.onError, (b) => new cn("Tolgee: Failed to load language", b), () => {
      var b;
      return (b = o.languageStorage) === null || b === void 0 ? void 0 : b.getLanguage(g());
    });
  }
  function A() {
    if (!o.languageDetector)
      return;
    const b = n();
    return Et(l.onError, (S) => new Or("Tolgee: Failed to detect language", S), () => {
      var S;
      return (S = o.languageDetector) === null || S === void 0 ? void 0 : S.getLanguage(Object.assign({ availableLanguages: b }, g()));
    });
  }
  function D(b) {
    b && o.backends.push(b);
  }
  function U(b) {
    o.devBackend = b;
  }
  function Z(b, S) {
    const y = Object.freeze({
      setFinalFormatter: p,
      addFormatter: C,
      setObserver: L,
      hasObserver: m,
      setUi: w,
      hasUi: h,
      setDevBackend: U,
      addBackend: D,
      setLanguageDetector: x,
      setLanguageStorage: _
    });
    S(b, y);
  }
  const W = Object.freeze({
    addPlugin: Z,
    findPositions: d,
    run() {
      var b, S;
      const { apiKey: y, apiUrl: N, projectId: k, observerOptions: Q, tagNewKeys: oe, filterTag: Re } = t();
      o.ui = (b = u.ui) === null || b === void 0 ? void 0 : b.call(u, {
        apiKey: y,
        apiUrl: N,
        projectId: k,
        highlight: W.highlight,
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
      var b;
      o.ui = void 0, (b = o.observer) === null || b === void 0 || b.stop();
    },
    getLanguageStorage() {
      return o.languageStorage;
    },
    getInitialLanguage() {
      const b = n(), S = v();
      return et(S, (y) => (!b || b.includes(y)) && y ? y : A());
    },
    setStoredLanguage(b) {
      return Et(l.onError, (S) => new cn("Tolgee: Failed to store language", S), () => {
        var S;
        return (S = o.languageStorage) === null || S === void 0 ? void 0 : S.setLanguage(b, g());
      });
    },
    getDevBackend() {
      return o.devBackend;
    },
    getBackendRecord: async ({ language: b, namespace: S }) => {
      for (const y of o.backends) {
        const N = await y.getRecord(Object.assign({
          language: b,
          namespace: S
        }, g()));
        if (N !== void 0)
          return N;
      }
    },
    getBackendDevRecord: async ({ language: b, namespace: S }) => {
      var y;
      const { apiKey: N, apiUrl: k, projectId: Q, filterTag: oe } = t();
      return (y = o.devBackend) === null || y === void 0 ? void 0 : y.getRecord(Object.assign({
        apiKey: N,
        apiUrl: k,
        projectId: Q,
        language: b,
        namespace: S,
        filterTag: oe
      }, g()));
    },
    getLanguageDetector() {
      return o.languageDetector;
    },
    retranslate() {
      var b;
      (b = o.observer) === null || b === void 0 || b.retranslate();
    },
    highlight: (b, S) => {
      var y, N;
      return ((N = (y = o.observer) === null || y === void 0 ? void 0 : y.highlight) === null || N === void 0 ? void 0 : N.call(y, b, S)) || { unhighlight() {
      } };
    },
    unwrap(b) {
      var S;
      return o.observer ? (S = o.observer) === null || S === void 0 ? void 0 : S.unwrap(b) : { text: b, keys: [] };
    },
    wrap(b) {
      var S;
      return o.observer ? (S = o.observer) === null || S === void 0 ? void 0 : S.wrap(b) : b.translation;
    },
    hasDevBackend() {
      return !!W.getDevBackend();
    },
    formatTranslation(b) {
      var S, { formatEnabled: y } = b, N = Fn(b, ["formatEnabled"]);
      const { key: k, translation: Q, defaultValue: oe, noWrap: Re, params: De, ns: _t, orEmpty: yt } = N, Me = Q ?? oe;
      let O = "";
      Q == null && (O = t().onTranslationMissing(N));
      let j = Me ?? (yt ? "" : O);
      const Y = e(), de = y || !(!((S = o.observer) === null || S === void 0) && S.outputNotFormattable), rn = ($e) => o.observer && !Re ? o.observer.wrap({
        key: k,
        translation: $e,
        defaultValue: oe,
        params: De,
        ns: _t
      }) : $e;
      j = rn(j);
      try {
        if (Me && Y && de)
          for (const $e of o.formatters)
            j = $e.format({
              translation: j,
              language: Y,
              params: De
            });
        o.finalFormatter && Me && Y && de && (j = o.finalFormatter.format({
          translation: j,
          language: Y,
          params: De
        }));
      } catch ($e) {
        console.error($e);
        const Pi = Cr($e) || Bt, wt = t().onFormatError, an = typeof wt;
        an === "string" ? j = wt : an === "function" ? j = wt(Pi, N) : j = Bt, j = rn(j);
      }
      return j;
    }
  });
  return W;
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
function $r(e, t, n) {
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
      return Ot([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...we(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const l = s || a.getLanguage();
      return l ? Ot([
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
      s ? r = Object.assign(Object.assign({}, s), { apiUrl: Mn(s.apiUrl) }) : r = void 0;
    }
  });
  return a;
}
function Ur(e) {
  var { ns: t, noWrap: n, orEmpty: i, params: r, language: a } = e, s = Fn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: i,
    language: a
  }), { params: Object.assign({}, s) });
}
const Fr = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Ur(i)), n)), n;
};
function Gr({ options: e }) {
  const t = kr(u, o), n = fn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = fn(!1, () => x.isLoading(), t.onLoadingChange.emit), r = $r(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Mr(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, C, p, f, t), s = Br(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && g(e);
  let l;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function o(v) {
    return r.getDefaultNs(v);
  }
  function c(v) {
    return [...we(o(v)), ...u()];
  }
  function d(v) {
    return [
      ...we(v ?? o()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(v, A, D) {
    const U = r.withDefaultNs(v), Z = s.getTranslation(U, A);
    return s.changeTranslation(U, A, D), {
      revert() {
        s.changeTranslation(U, A, Z);
      }
    };
  }
  function g(v) {
    r.init(v), s.addStaticData(r.getInitialOptions().staticData);
  }
  function L(v, A) {
    const D = r.getFallbackLangs(v), U = d(A), Z = [];
    return D.forEach((W) => {
      U.forEach((b) => {
        s.exists({ language: W, namespace: b }, !0) || Z.push({ language: W, namespace: b });
      });
    }), Z;
  }
  function m(v, A) {
    const D = L(v, A);
    if (D.length)
      return et(x.loadRecords(D), () => {
      });
  }
  function C({ key: v, ns: A }) {
    const D = r.getFallbackLangs(), U = c(A ?? void 0);
    return s.getTranslationNs(U, D, v);
  }
  function p({ key: v, ns: A, language: D }) {
    const U = c(A ?? void 0), Z = r.getFallbackLangs(D);
    return s.getTranslationFallback(U, Z, v);
  }
  function w() {
    const v = et(h(), () => m());
    if (ht(v))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(v).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (r.getLanguage())
      return;
    const A = a.getInitialLanguage();
    return et(A, (D) => {
      const U = D || r.getInitialOptions().defaultLanguage;
      U && r.setLanguage(U);
    });
  }
  function _() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(ln("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(ln(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: g,
    getTranslation: p,
    changeTranslation: f,
    getTranslationNs: C,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: L,
    async changeLanguage(v) {
      r.getPendingLanguage() === v && r.getLanguage() === v || (r.setPendingLanguage(v), r.isRunning() && await m(v), v === r.getPendingLanguage() && (r.setLanguage(v), await a.setStoredLanguage(v)));
    },
    async addActiveNs(v, A) {
      A || r.addActiveNs(v), r.isRunning() && await m(void 0, v);
    },
    loadRecords(v) {
      return s.loadRecords(v, x.isDev());
    },
    async loadRecord(v) {
      return (await x.loadRecords([v]))[0];
    },
    isLoading(v) {
      return s.isLoading(r.getLanguage(), v);
    },
    isLoaded(v) {
      const A = r.getLanguage();
      if (!A)
        return !1;
      const D = r.getFallbackLangs(A), U = d(v), Z = [];
      return D.forEach((W) => {
        U.forEach((b) => {
          s.exists({ language: W, namespace: b }) || Z.push({ language: W, namespace: b });
        });
      }), Z.length === 0;
    },
    t: (...v) => {
      const A = Fr(...v), D = p(A);
      return a.formatTranslation(Object.assign(Object.assign({}, A), { translation: D }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return _(), r.isRunning() || (r.setRunning(!0), a.run(), l = w()), Promise.resolve(l);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return x;
}
function Vr(e) {
  const t = Gr({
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
const jr = () => {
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
      const i = Vr(It(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, Gn = 0, Ht = 1, zr = 2;
let qr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === Gn ? r = "Empty parameter" : t === Ht ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function hn(e) {
  return /\s/.test(e);
}
const Se = 0, Rt = 1, tt = 2, xt = 3, Tt = 4, Wr = /* @__PURE__ */ new Set([
  tt,
  Rt,
  Se
]), Dt = "'", Xr = /* @__PURE__ */ new Set(["{", "}", Dt]), Zr = (e) => /[0-9a-zA-Z_]/.test(e);
function Yr(e) {
  let t = Se, n = "", i = "", r = "";
  const a = [], s = [];
  let l = 0;
  function u(f) {
    throw new qr(f, l, e);
  }
  const o = () => {
    a.push(n), n = "";
  }, c = () => {
    Zr(r) || u(Ht), i += r;
  }, d = () => {
    i === "" && u(Gn), s.push(i), i = "";
  };
  for (l = 0; l < e.length; l++)
    switch (r = e[l], t) {
      case Se:
        r === Dt ? (n += r, t = Rt) : r === "{" ? (o(), t = xt) : (n += r, t = Se);
        break;
      case Rt:
        Xr.has(r) ? (n = n.slice(0, -1) + r, t = tt) : (n += r, t = Se);
        break;
      case tt:
        r === Dt ? t = Se : (n += r, t = tt);
        break;
      case xt:
        r === "}" ? (d(), t = Se) : hn(r) ? i !== "" && (d(), t = Tt) : (c(), t = xt);
        break;
      case Tt:
        r == "}" ? t = Se : hn(r) ? t = Tt : u(Ht);
    }
  return Wr.has(t) || u(zr), o(), [a, s];
}
function Kr(e, t) {
  const [n, i] = Yr(e), r = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const s = t == null ? void 0 : t[i[a - 1]];
    if (s === void 0)
      throw new Error(`Missing parameter "${i[a - 1]}" in "${e}"`);
    r.push(String(s)), r.push(n[a]);
  }
  return r.join("");
}
function Jr() {
  return {
    format: ({ translation: e, params: t }) => Kr(e, t)
  };
}
const Qr = () => (e, t) => (t.setFinalFormatter(Jr()), e);
var Lt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, gn = {};
(function(e) {
  function t(p, w) {
    var h;
    return p instanceof Buffer ? h = p : h = Buffer.from(p.buffer, p.byteOffset, p.byteLength), h.toString(w);
  }
  var n = function(p) {
    return Buffer.from(p);
  };
  function i(p) {
    for (var w = 0, h = Math.min(256 * 256, p.length + 1), _ = new Uint16Array(h), x = [], v = 0; ; ) {
      var A = w < p.length;
      if (!A || v >= h - 1) {
        var D = _.subarray(0, v), U = D;
        if (x.push(String.fromCharCode.apply(null, U)), !A)
          return x.join("");
        p = p.subarray(w), w = 0, v = 0;
      }
      var Z = p[w++];
      if ((Z & 128) === 0)
        _[v++] = Z;
      else if ((Z & 224) === 192) {
        var W = p[w++] & 63;
        _[v++] = (Z & 31) << 6 | W;
      } else if ((Z & 240) === 224) {
        var W = p[w++] & 63, b = p[w++] & 63;
        _[v++] = (Z & 31) << 12 | W << 6 | b;
      } else if ((Z & 248) === 240) {
        var W = p[w++] & 63, b = p[w++] & 63, S = p[w++] & 63, y = (Z & 7) << 18 | W << 12 | b << 6 | S;
        y > 65535 && (y -= 65536, _[v++] = y >>> 10 & 1023 | 55296, y = 56320 | y & 1023), _[v++] = y;
      }
    }
  }
  function r(p) {
    for (var w = 0, h = p.length, _ = 0, x = Math.max(32, h + (h >>> 1) + 7), v = new Uint8Array(x >>> 3 << 3); w < h; ) {
      var A = p.charCodeAt(w++);
      if (A >= 55296 && A <= 56319) {
        if (w < h) {
          var D = p.charCodeAt(w);
          (D & 64512) === 56320 && (++w, A = ((A & 1023) << 10) + (D & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (_ + 4 > v.length) {
        x += 8, x *= 1 + w / p.length * 2, x = x >>> 3 << 3;
        var U = new Uint8Array(x);
        U.set(v), v = U;
      }
      if ((A & 4294967168) === 0) {
        v[_++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        v[_++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        v[_++] = A >>> 12 & 15 | 224, v[_++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        v[_++] = A >>> 18 & 7 | 240, v[_++] = A >>> 12 & 63 | 128, v[_++] = A >>> 6 & 63 | 128;
      else
        continue;
      v[_++] = A & 63 | 128;
    }
    return v.slice ? v.slice(0, _) : v.subarray(0, _);
  }
  var a = "Failed to ", s = function(p, w, h) {
    if (p)
      throw new Error("".concat(a).concat(w, ": the '").concat(h, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : r;
  function o() {
    this.encoding = "utf-8";
  }
  o.prototype.encode = function(p, w) {
    return s(w && w.stream, "encode", "stream"), u(p);
  };
  function c(p) {
    var w;
    try {
      var h = new Blob([p], { type: "text/plain;charset=UTF-8" });
      w = URL.createObjectURL(h);
      var _ = new XMLHttpRequest();
      return _.open("GET", w, !1), _.send(), _.responseText;
    } finally {
      w && URL.revokeObjectURL(w);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], g = i;
  l ? g = t : d && (g = function(p) {
    try {
      return c(p);
    } catch {
      return i(p);
    }
  });
  var L = "construct 'TextDecoder'", m = "".concat(a, " ").concat(L, ": the ");
  function C(p, w) {
    s(w && w.fatal, L, "fatal"), p = p || "utf-8";
    var h;
    if (l ? h = Buffer.isEncoding(p) : h = f.indexOf(p.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(p, "') is invalid."));
    this.encoding = p, this.fatal = !1, this.ignoreBOM = !1;
  }
  C.prototype.decode = function(p, w) {
    s(w && w.stream, "decode", "stream");
    var h;
    return p instanceof Uint8Array ? h = p : p.buffer instanceof ArrayBuffer ? h = new Uint8Array(p.buffer) : h = new Uint8Array(p), g(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || o, e.TextDecoder = e.TextDecoder || C;
})(typeof window < "u" ? window : Lt);
const ea = /* @__PURE__ */ Tr({
  __proto__: null,
  default: gn
}, [gn]);
(on = console.assert) == null || on.call(console, ea);
function ta(e, t) {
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
function na({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: i = 1,
  timeout: r = 300
}) {
  let a = !1;
  const s = () => new Promise((u, o) => {
    const c = ta(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(L, r);
    function f(m) {
      clearTimeout(d), g(), u(m);
    }
    function g() {
      c.unsubscribe();
    }
    function L() {
      g(), o();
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
function ia() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: i, promise: r } = na({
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
const ra = "tolgee-in-context-tools.umd.min.js", aa = "@tolgee/in-context-tools", sa = "InContextTools", oa = "https://cdn.jsdelivr.net/npm";
function la(e) {
  return new Promise((t, n) => {
    const i = document.createElement("script");
    i.src = e, i.addEventListener("load", () => t()), i.addEventListener("error", (r) => n(r.error)), document.head.appendChild(i);
  });
}
let Nt = null;
function ua(e) {
  return Nt || (Nt = la(
    `${oa}/@tolgee/web@${e}/dist/${ra}`
  ).then(() => window[aa][sa])), Nt;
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
function ca() {
  sessionStorage.removeItem(Vn), sessionStorage.removeItem(jn);
}
function da(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let zn = () => (e) => e;
const fa = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
fa() && (zn = () => (e) => {
  const t = ia(), n = () => ({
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
    const a = await ua(
      "prerelease"
    );
    return (s) => {
      const l = pn();
      return s.addPlugin(a({ credentials: l })), s;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && da(() => {
      t.update(n()).catch(ca);
    });
  }), pn() && i().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const ha = (e, t, n, i) => {
  var r = i, { signal: a } = r, s = Rn(r, ["signal"]);
  const l = new AbortController();
  return new Promise((u, o) => {
    const c = e(t, Ge({ signal: l.signal }, s));
    let d = !1;
    function f(m) {
      !d && u(m), d = !0;
    }
    function g(m) {
      !d && o(m), d = !0;
    }
    function L() {
      const m = new Error(`TIMEOUT: ${t}`);
      l.abort(m), g(m);
    }
    if (a && a.addEventListener("abort", L), n !== void 0) {
      const m = setTimeout(L, n);
      c.finally(() => clearTimeout(m));
    }
    c.catch(g).then(f);
  });
};
function mn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const ga = ({ namespace: e, language: t, prefix: n }) => e ? `${mn(n)}/${e}/${t}.json` : `${mn(n)}/${t}.json`;
function pa(e) {
  return e.json();
}
const vn = {
  prefix: "/i18n",
  getPath: ga,
  getData: pa,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ma(e) {
  const t = xr(Ge(Ge({}, vn), e), {
    headers: Ge(Ge({}, vn.headers), e == null ? void 0 : e.headers)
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
        const g = await ha(d, f, s, Ge({
          headers: a
        }, u));
        if (!g.ok)
          throw new Error(`${g.url} ${g.status}`);
        return await r(g);
      } catch (g) {
        if (l)
          return;
        throw g;
      }
    }
  };
}
const va = (e) => (t, n) => (n.addBackend(ma(e)), t);
function ba() {
  return jr().use(zn());
}
const _a = () => (e) => e;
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
    const t = Pn("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = R(() => t.value.tolgee);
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
    ct(() => {
      t.value.isInitialRender = !1;
    });
    const i = J(!n.value.isLoaded());
    return Oi(() => {
      n.value.run().finally(() => {
        i.value = !1;
      });
    }), kn(() => {
      n.value.stop();
    }), { isLoading: i };
  },
  render() {
    var e, t, n, i;
    return this.isLoading ? ((i = (n = this.$slots).fallback) === null || i === void 0 ? void 0 : i.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const ya = (e) => {
  const t = Dn(e), n = Pn("tolgeeContext"), i = R(() => n.value.tolgee);
  if (!i.value)
    throw new Error("Tolgee instance not provided");
  const r = J(u()), a = i.value.onNsUpdate(() => {
    r.value = u(), s.value = !i.value.isLoaded(t);
  });
  a.subscribeNs(t), i.value.addActiveNs(t), kn(() => {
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
    const { t: e } = ya();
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
var K = function() {
  return K = Object.assign || function(t) {
    for (var n, i = 1, r = arguments.length; i < r; i++) {
      n = arguments[i];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, K.apply(this, arguments);
};
function wa(e, t) {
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
function At(e, t) {
  var n = t && t.cache ? t.cache : Ca, i = t && t.serializer ? t.serializer : Na, r = t && t.strategy ? t.strategy : Ta;
  return r(e, {
    cache: n,
    serializer: i
  });
}
function Ea(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function xa(e, t, n, i) {
  var r = Ea(i) ? i : n(i), a = t.get(r);
  return typeof a > "u" && (a = e.call(this, i), t.set(r, a)), a;
}
function qn(e, t, n) {
  var i = Array.prototype.slice.call(arguments, 3), r = n(i), a = t.get(r);
  return typeof a > "u" && (a = e.apply(this, i), t.set(r, a)), a;
}
function Wn(e, t, n, i, r) {
  return n.bind(t, e, i, r);
}
function Ta(e, t) {
  var n = e.length === 1 ? xa : qn;
  return Wn(e, this, n, t.cache.create(), t.serializer);
}
function La(e, t) {
  return Wn(e, this, qn, t.cache.create(), t.serializer);
}
var Na = function() {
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
var Ca = {
  create: function() {
    return new en();
  }
}, St = {
  variadic: La
}, z;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(z || (z = {}));
var re;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(re || (re = {}));
var ze;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(ze || (ze = {}));
function bn(e) {
  return e.type === re.literal;
}
function Aa(e) {
  return e.type === re.argument;
}
function Xn(e) {
  return e.type === re.number;
}
function Zn(e) {
  return e.type === re.date;
}
function Yn(e) {
  return e.type === re.time;
}
function Kn(e) {
  return e.type === re.select;
}
function Jn(e) {
  return e.type === re.plural;
}
function Sa(e) {
  return e.type === re.pound;
}
function Qn(e) {
  return e.type === re.tag;
}
function ei(e) {
  return !!(e && typeof e == "object" && e.type === ze.number);
}
function $t(e) {
  return !!(e && typeof e == "object" && e.type === ze.dateTime);
}
var ti = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, Pa = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function ka(e) {
  var t = {};
  return e.replace(Pa, function(n) {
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
var Oa = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Ba(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Oa).filter(function(f) {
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
function Ia(e) {
  return e.replace(/^(.*?)-/, "");
}
var _n = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, ni = /^(@+)?(\+|#+)?[rs]?$/g, Ha = /(\*)(0+)|(#+)(0+)|(0+)/g, ii = /^(0+)$/;
function yn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(ni, function(n, i, r) {
    return typeof r != "string" ? (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length) : r === "+" ? t.minimumSignificantDigits = i.length : i[0] === "#" ? t.maximumSignificantDigits = i.length : (t.minimumSignificantDigits = i.length, t.maximumSignificantDigits = i.length + (typeof r == "string" ? r.length : 0)), "";
  }), t;
}
function ri(e) {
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
function Ra(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !ii.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function wn(e) {
  var t = {}, n = ri(e);
  return n || t;
}
function Da(e) {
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
        t.style = "unit", t.unit = Ia(r.options[0]);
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
          return K(K({}, u), wn(o));
        }, {}));
        continue;
      case "engineering":
        t = K(K(K({}, t), { notation: "engineering" }), r.options.reduce(function(u, o) {
          return K(K({}, u), wn(o));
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
        r.options[0].replace(Ha, function(u, o, c, d, f, g) {
          if (o)
            t.minimumIntegerDigits = c.length;
          else {
            if (d && f)
              throw new Error("We currently do not support maximum integer digits");
            if (g)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (ii.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (_n.test(r.stem)) {
      if (r.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(_n, function(u, o, c, d, f, g) {
        return c === "*" ? t.minimumFractionDigits = o.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && g ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + g.length) : (t.minimumFractionDigits = o.length, t.maximumFractionDigits = o.length), "";
      });
      var a = r.options[0];
      a === "w" ? t = K(K({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = K(K({}, t), yn(a)));
      continue;
    }
    if (ni.test(r.stem)) {
      t = K(K({}, t), yn(r.stem));
      continue;
    }
    var s = ri(r.stem);
    s && (t = K(K({}, t), s));
    var l = Ra(r.stem);
    l && (t = K(K({}, t), l));
  }
  return t;
}
var Qe = {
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
function Ma(e, t) {
  for (var n = "", i = 0; i < e.length; i++) {
    var r = e.charAt(i);
    if (r === "j") {
      for (var a = 0; i + 1 < e.length && e.charAt(i + 1) === r; )
        a++, i++;
      var s = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", o = $a(t);
      for ((o == "H" || o == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; s-- > 0; )
        n = o + n;
    } else r === "J" ? n += "H" : n += r;
  }
  return n;
}
function $a(e) {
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
  var r = Qe[i || ""] || Qe[n || ""] || Qe["".concat(n, "-001")] || Qe["001"];
  return r[0];
}
var Pt, Ua = new RegExp("^".concat(ti.source, "*")), Fa = new RegExp("".concat(ti.source, "*$"));
function X(e, t) {
  return { start: e, end: t };
}
var Ga = !!String.prototype.startsWith && "_a".startsWith("a", 1), Va = !!String.fromCodePoint, ja = !!Object.fromEntries, za = !!String.prototype.codePointAt, qa = !!String.prototype.trimStart, Wa = !!String.prototype.trimEnd, Xa = !!Number.isSafeInteger, Za = Xa ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Ut = !0;
try {
  var Ya = si("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ut = ((Pt = Ya.exec("a")) === null || Pt === void 0 ? void 0 : Pt[0]) === "a";
} catch {
  Ut = !1;
}
var En = Ga ? (
  // Native
  function(t, n, i) {
    return t.startsWith(n, i);
  }
) : (
  // For IE11
  function(t, n, i) {
    return t.slice(i, i + n.length) === n;
  }
), Ft = Va ? String.fromCodePoint : (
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
  ja ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, i = 0, r = t; i < r.length; i++) {
        var a = r[i], s = a[0], l = a[1];
        n[s] = l;
      }
      return n;
    }
  )
), ai = za ? (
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
), Ka = qa ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Ua, "");
  }
), Ja = Wa ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Fa, "");
  }
);
function si(e, t) {
  return new RegExp(e, t);
}
var Gt;
if (Ut) {
  var Tn = si("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Gt = function(t, n) {
    var i;
    Tn.lastIndex = n;
    var r = Tn.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Gt = function(t, n) {
    for (var i = []; ; ) {
      var r = ai(t, n);
      if (r === void 0 || oi(r) || ns(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return Ft.apply(void 0, i);
  };
var Qa = (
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
            return this.error(z.UNMATCHED_CLOSING_TAG, X(this.clonePosition(), this.clonePosition()));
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
          if (this.isEOF() || !Vt(this.char()))
            return this.error(z.INVALID_TAG, X(l, this.clonePosition()));
          var u = this.clonePosition(), o = this.parseTagName();
          return r !== o ? this.error(z.UNMATCHED_CLOSING_TAG, X(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: re.tag,
              value: r,
              children: s,
              location: X(i, this.clonePosition())
            },
            err: null
          } : this.error(z.INVALID_TAG, X(l, this.clonePosition())));
        } else
          return this.error(z.UNCLOSED_TAG, X(i, this.clonePosition()));
      } else
        return this.error(z.INVALID_TAG, X(i, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && ts(this.char()); )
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
      !es(this.peek() || 0)) ? (this.bump(), "<") : null;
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
        return this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(z.EMPTY_ARGUMENT, X(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r)
        return this.error(z.MALFORMED_ARGUMENT, X(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition()));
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
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, X(i, this.clonePosition())) : this.parseArgumentOptions(t, n, r, i);
        default:
          return this.error(z.MALFORMED_ARGUMENT, X(i, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), i = Gt(this.message, n), r = n + i.length;
      this.bumpTo(r);
      var a = this.clonePosition(), s = X(t, a);
      return { value: i, location: s };
    }, e.prototype.parseArgumentOptions = function(t, n, i, r) {
      var a, s = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(z.EXPECT_ARGUMENT_TYPE, X(s, u));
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
            var f = Ja(d.val);
            if (f.length === 0)
              return this.error(z.EXPECT_ARGUMENT_STYLE, X(this.clonePosition(), this.clonePosition()));
            var g = X(c, this.clonePosition());
            o = { style: f, styleLocation: g };
          }
          var L = this.tryParseArgumentClose(r);
          if (L.err)
            return L;
          var m = X(r, this.clonePosition());
          if (o && En(o == null ? void 0 : o.style, "::", 0)) {
            var C = Ka(o.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(C, o.styleLocation);
              return d.err ? d : {
                val: { type: re.number, value: i, location: m, style: d.val },
                err: null
              };
            } else {
              if (C.length === 0)
                return this.error(z.EXPECT_DATE_TIME_SKELETON, m);
              var p = C;
              this.locale && (p = Ma(C, this.locale));
              var f = {
                type: ze.dateTime,
                pattern: p,
                location: o.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? ka(p) : {}
              }, w = l === "date" ? re.date : re.time;
              return {
                val: { type: w, value: i, location: m, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? re.number : l === "date" ? re.date : re.time,
              value: i,
              location: m,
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
            return this.error(z.EXPECT_SELECT_ARGUMENT_OPTIONS, X(h, K({}, h)));
          this.bumpSpace();
          var _ = this.parseIdentifierIfPossible(), x = 0;
          if (l !== "select" && _.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(z.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, X(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(z.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, z.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), _ = this.parseIdentifierIfPossible(), x = d.val;
          }
          var v = this.tryParsePluralOrSelectOptions(t, l, n, _);
          if (v.err)
            return v;
          var L = this.tryParseArgumentClose(r);
          if (L.err)
            return L;
          var A = X(r, this.clonePosition());
          return l === "select" ? {
            val: {
              type: re.select,
              value: i,
              options: xn(v.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: re.plural,
              value: i,
              options: xn(v.val),
              offset: x,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(z.INVALID_ARGUMENT_TYPE, X(s, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(z.EXPECT_ARGUMENT_CLOSING_BRACE, X(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var i = this.char();
        switch (i) {
          case 39: {
            this.bump();
            var r = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(z.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, X(r, this.clonePosition()));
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
        i = Ba(t);
      } catch {
        return this.error(z.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: ze.number,
          tokens: i,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Da(i) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, i, r) {
      for (var a, s = !1, l = [], u = /* @__PURE__ */ new Set(), o = r.value, c = r.location; ; ) {
        if (o.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(z.EXPECT_PLURAL_ARGUMENT_SELECTOR, z.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = X(d, this.clonePosition()), o = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(o))
          return this.error(n === "select" ? z.DUPLICATE_SELECT_ARGUMENT_SELECTOR : z.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        o === "other" && (s = !0), this.bumpSpace();
        var g = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? z.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : z.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, X(this.clonePosition(), this.clonePosition()));
        var L = this.parseMessage(t + 1, n, i);
        if (L.err)
          return L;
        var m = this.tryParseArgumentClose(g);
        if (m.err)
          return m;
        l.push([
          o,
          {
            value: L.val,
            location: X(g, this.clonePosition())
          }
        ]), u.add(o), this.bumpSpace(), a = this.parseIdentifierIfPossible(), o = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? z.EXPECT_SELECT_ARGUMENT_SELECTOR : z.EXPECT_PLURAL_ARGUMENT_SELECTOR, X(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(z.MISSING_OTHER_CLAUSE, X(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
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
      return a ? (s *= i, Za(s) ? { val: s, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = ai(this.message, t);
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
      if (En(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && oi(this.char()); )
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
function es(e) {
  return Vt(e) || e === 47;
}
function ts(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function oi(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function ns(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function jt(e) {
  e.forEach(function(t) {
    if (delete t.location, Kn(t) || Jn(t))
      for (var n in t.options)
        delete t.options[n].location, jt(t.options[n].value);
    else Xn(t) && ei(t.style) || (Zn(t) || Yn(t)) && $t(t.style) ? delete t.style.location : Qn(t) && jt(t.children);
  });
}
function is(e, t) {
  t === void 0 && (t = {}), t = K({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Qa(e, t).parse();
  if (n.err) {
    var i = SyntaxError(z[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || jt(n.val), n.val;
}
var qe;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(qe || (qe = {}));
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
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), qe.INVALID_VALUE, a) || this;
    }
    return t;
  }(pt)
), rs = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), qe.INVALID_VALUE, r) || this;
    }
    return t;
  }(pt)
), as = (
  /** @class */
  function(e) {
    gt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), qe.MISSING_VALUE, i) || this;
    }
    return t;
  }(pt)
), fe;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(fe || (fe = {}));
function ss(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var i = t[t.length - 1];
    return !i || i.type !== fe.literal || n.type !== fe.literal ? t.push(n) : i.value += n.value, t;
  }, []);
}
function os(e) {
  return typeof e == "function";
}
function nt(e, t, n, i, r, a, s) {
  if (e.length === 1 && bn(e[0]))
    return [
      {
        type: fe.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, o = e; u < o.length; u++) {
    var c = o[u];
    if (bn(c)) {
      l.push({
        type: fe.literal,
        value: c.value
      });
      continue;
    }
    if (Sa(c)) {
      typeof a == "number" && l.push({
        type: fe.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(r && d in r))
      throw new as(d, s);
    var f = r[d];
    if (Aa(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? fe.literal : fe.object,
        value: f
      });
      continue;
    }
    if (Zn(c)) {
      var g = typeof c.style == "string" ? i.date[c.style] : $t(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (Yn(c)) {
      var g = typeof c.style == "string" ? i.time[c.style] : $t(c.style) ? c.style.parsedOptions : i.time.medium;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (Xn(c)) {
      var g = typeof c.style == "string" ? i.number[c.style] : ei(c.style) ? c.style.parsedOptions : void 0;
      g && g.scale && (f = f * (g.scale || 1)), l.push({
        type: fe.literal,
        value: n.getNumberFormat(t, g).format(f)
      });
      continue;
    }
    if (Qn(c)) {
      var L = c.children, m = c.value, C = r[m];
      if (!os(C))
        throw new rs(m, "function", s);
      var p = nt(L, t, n, i, r, a), w = C(p.map(function(x) {
        return x.value;
      }));
      Array.isArray(w) || (w = [w]), l.push.apply(l, w.map(function(x) {
        return {
          type: typeof x == "string" ? fe.literal : fe.object,
          value: x
        };
      }));
    }
    if (Kn(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, nt(h.value, t, n, i, r));
      continue;
    }
    if (Jn(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new pt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, qe.MISSING_INTL_API, s);
        var _ = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[_] || c.options.other;
      }
      if (!h)
        throw new Ln(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, nt(h.value, t, n, i, r, f - (c.offset || 0)));
      continue;
    }
  }
  return ss(l);
}
function ls(e, t) {
  return t ? K(K(K({}, e || {}), t || {}), Object.keys(e).reduce(function(n, i) {
    return n[i] = K(K({}, e[i]), t[i] || {}), n;
  }, {})) : e;
}
function us(e, t) {
  return t ? Object.keys(e).reduce(function(n, i) {
    return n[i] = ls(e[i], t[i]), n;
  }, K({}, e)) : e;
}
function kt(e) {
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
function cs(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: At(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: kt(e.number),
      strategy: St.variadic
    }),
    getDateTimeFormat: At(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: kt(e.dateTime),
      strategy: St.variadic
    }),
    getPluralRules: At(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Ct([void 0], n, !1)))();
    }, {
      cache: kt(e.pluralRules),
      strategy: St.variadic
    })
  };
}
var ds = (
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
        return nt(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var l = wa(s, ["formatters"]);
        this.ast = e.__parse(t, K(K({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = us(e.formats, i), this.formatters = r && r.formatters || cs(this.formatterCache);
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
    }, e.__parse = is, e.formats = {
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
), fs = ds;
const hs = () => {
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
    return new fs(r, u, void 0, {
      ignoreTag: l
    }).format(s);
  } });
}, gs = () => (e, t) => (t.setFinalFormatter(hs()), e), ps = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, ms = "Set your own", vs = "Other", bs = "Amount", _s = "Pick an amount", ys = "Close", ws = "Enter a number, with a point for decimals", Es = "Copy", xs = "Copied", Ts = "Copy failed", Ls = "Select a color", Ns = "Color picker", Cs = "Color picker for {label}", As = "Open color picker. Current color: {color}", Ss = "Open color picker. No color selected", Ps = "Clear color selection", ks = {
  rules: ps,
  set_your_own: ms,
  amount_picker_other: vs,
  amount_picker_amount: bs,
  amount_picker_empty: _s,
  close: ys,
  amount_picker_unreadable: ws,
  copy: Es,
  copied: xs,
  copy_failed: Ts,
  select_a_color: Ls,
  color_picker: Ns,
  color_picker_for: Cs,
  color_picker_open: As,
  color_picker_open_empty: Ss,
  clear_color: Ps
}, Os = ["en"], Bs = [...Os, "en-US"], Is = {
  en: ks
}, li = ba().use(_a()).use(Qr()).use(gs()), Hs = window.location.hostname.startsWith("deploy-preview");
Hs && li.use(va({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const ve = li.init({
  availableLanguages: [...Bs],
  language: "en",
  staticData: Is
});
function Fe() {
  const e = Bi(0), t = ve.on("update", () => e.value++);
  return Ii() && Hi(() => t.unsubscribe()), { t: R(() => (e.value, (i, r) => ve.t(i, r))) };
}
const ui = 2e3;
function ci() {
  const e = J({}), t = /* @__PURE__ */ new Map();
  let n = !1;
  function i(a, s) {
    e.value = { ...e.value, [a]: s }, clearTimeout(t.get(a)), t.set(
      a,
      setTimeout(() => {
        e.value = Object.fromEntries(
          Object.entries(e.value).filter(([l]) => l !== a)
        ), t.delete(a);
      }, ui)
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
  return dt(() => {
    n = !0;
    for (const a of t.values()) clearTimeout(a);
  }), { results: e, copy: r };
}
const Rs = ["disabled", "aria-label"], Ds = {
  key: 0,
  class: "gs-copy-button__label"
}, Ms = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, $s = /* @__PURE__ */ ee({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = Fe(), { results: a, copy: s } = ci(), l = R(() => a.value.text ?? "idle"), u = R(() => n.disabled || n.text === ""), o = R(() => !n.label), c = R(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = R(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[l.value]
    );
    async function f() {
      if (u.value) return;
      const g = await s("text", n.text);
      (g == null ? void 0 : g.result) === "copied" ? i("copied") : g && i("error", g.reason);
    }
    return (g, L) => (T(), P("button", {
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
      V($(ye), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: F(() => [
          ge(G(d.value), 1)
        ]),
        _: 1
      }),
      o.value ? q("", !0) : (T(), P("span", Ds, [
        (T(!0), P(he, null, _e(c.value, (m, C) => (T(), P("span", {
          key: C,
          class: ae([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": C === l.value }
          ])
        }, G(m), 3))), 128))
      ])),
      I("span", Ms, G(l.value === "idle" ? "" : c.value[l.value]), 1)
    ], 10, Rs));
  }
}), di = /* @__PURE__ */ se($s, [["__scopeId", "data-v-4becebc8"]]), Us = { class: "gs-code-block__header" }, Fs = {
  key: 0,
  class: "gs-code-block__title"
}, Gs = { class: "gs-code-block__pre" }, Vs = /* @__PURE__ */ ee({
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
      I("div", Us, [
        t.title ? (T(), P("span", Fs, G(t.title), 1)) : q("", !0),
        V(di, {
          class: "gs-code-block__copy",
          text: t.code,
          label: $(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      I("pre", Gs, [
        I("code", null, G(t.code), 1)
      ])
    ], 2));
  }
}), js = /* @__PURE__ */ se(Vs, [["__scopeId", "data-v-e48c0e85"]]), zs = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], qs = {
  key: 0,
  class: "gs-color-picker-label"
}, Ws = /* @__PURE__ */ ee({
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
    const n = e, i = t, { t: r } = Fe(), a = R(() => n.placeholder ?? r.value("select_a_color")), s = R(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = R(
      () => n.modelValue ? r.value("color_picker_open", { color: n.modelValue }) : r.value("color_picker_open_empty")
    ), u = R(
      () => n.label ? r.value("color_picker_for", { label: n.label }) : r.value("color_picker")
    ), o = J(!1);
    function c() {
      n.disabled || (o.value = !0);
    }
    function d(f) {
      var g;
      i("update:modelValue", ""), (g = f.currentTarget.closest(".gs-color-picker")) == null || g.focus();
    }
    return (f, g) => (T(), ne($(Jt), {
      modelValue: o.value,
      "onUpdate:modelValue": g[3] || (g[3] = (L) => o.value = L),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: F(({ props: L }) => [
        I("div", me({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, L, {
          onClick: g[1] || (g[1] = Ce(() => {
          }, ["stop"])),
          onKeydown: [
            Ve(Ce(c, ["prevent"]), ["enter"]),
            Ve(Ce(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (T(), P("label", qs, G(e.label), 1)) : q("", !0),
          V($(Xi), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": g[0] || (g[0] = (m) => i("update:modelValue", m))
          }, ft({
            prepend: F(() => [
              I("div", {
                style: be({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: F(() => [
                V($(ye), {
                  "aria-label": $(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Ce(d, ["stop"]),
                  onKeydown: [
                    Ve(Ce(d, ["prevent", "stop"]), ["enter"]),
                    Ve(Ce(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, zs)
      ]),
      default: F(() => [
        V($(zi), null, {
          default: F(() => [
            V($(qi), { class: "pa-0" }, {
              default: F(() => [
                V($(Wi), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": g[2] || (g[2] = (L) => i("update:modelValue", L))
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
}), Xs = /* @__PURE__ */ se(Ws, [["__scopeId", "data-v-48f8794b"]]), Zs = {
  key: 0,
  class: "gs-amount-picker__header"
}, Ys = {
  key: 0,
  class: "gs-amount-picker__label"
}, Ks = ["aria-label"], Js = ["aria-pressed", "disabled", "onClick"], Qs = ["aria-pressed", "aria-label", "disabled"], eo = {
  key: 1,
  class: "gs-amount-picker__result"
}, to = {
  key: 2,
  class: "gs-amount-picker__empty"
}, no = { class: "gs-amount-picker__field" }, io = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], ro = {
  key: 0,
  class: "gs-amount-picker__unit"
}, ao = {
  key: 1,
  class: "gs-amount-picker__aside"
}, so = /* @__PURE__ */ ee({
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
    const n = e, i = t, { t: r } = Fe(), a = (O) => n.presets.some((j) => j.value === O), s = J(n.modelValue > 0 && !a(n.modelValue)), l = R(() => n.otherLabel ?? r.value("amount_picker_other")), u = R(() => n.emptyText ?? r.value("amount_picker_empty")), o = R(() => !s.value && n.modelValue > 0), c = R(() => !s.value && n.modelValue <= 0);
    function d(O) {
      return !s.value && O.value === n.modelValue;
    }
    function f(O) {
      if (n.disabled) return;
      U = !0;
      const j = d(O);
      s.value = !1, x = !1, v = !1, p.value = !1;
      const Y = j ? 0 : O.value;
      i("update:modelValue", Y), Y > 0 && i("select", { source: "preset", value: Y });
    }
    const g = J(null), L = J(n.modelValue > 0 ? String(n.modelValue) : ""), m = J(null), C = (O) => {
      const j = O === "" ? 0 : Number(O);
      return Number.isNaN(j) ? 0 : j;
    }, p = J(!1);
    function w(O) {
      L.value = O, p.value = !1;
    }
    ke(p, (O, j) => {
      j && !O && Ue(() => {
        var Y;
        return (Y = m.value) == null ? void 0 : Y.validate();
      });
    });
    const h = R(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !p.value || r.value("amount_picker_unreadable"),
        (O) => O >= n.min || r.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (O) => n.max === void 0 || O <= n.max || r.value("rules.max_value", { limit: n.max })
      ]
    ), _ = R(() => C(L.value));
    let x = !1, v = !1, A = !1, D = !1, U = !1;
    ke(
      () => n.modelValue,
      (O) => {
        if (s.value && document.activeElement === g.value) {
          x || (A = !0);
          return;
        }
        Z(O);
      }
    );
    function Z(O) {
      x = !1, v = !1, A = !1, p.value = !1, s.value = O > 0 && !a(O), C(L.value) !== O && w(O > 0 ? String(O) : "");
    }
    ke(
      () => n.presets.map((O) => O.value).join(","),
      () => {
        const O = n.modelValue;
        O <= 0 || v || (s.value = !a(O));
      }
    );
    async function W() {
      var O;
      if (!n.disabled) {
        if (U = !0, x = !1, p.value = !1, s.value) {
          v = !1, s.value = !1, w(""), i("update:modelValue", 0), await Ue(), n.modelValue > 0 && !a(n.modelValue) && (s.value = !0, w(String(n.modelValue)));
          return;
        }
        v = !0, s.value = !0, await Ue(), (O = g.value) == null || O.focus();
      }
    }
    function b(O) {
      if (n.disabled) return;
      const j = O.target, Y = j.value;
      L.value = Y, x = !0, v = !0, A = !1, p.value = j.validity.badInput;
      const de = C(Y);
      i("update:modelValue", S(de) ? de : 0);
    }
    function S(O) {
      return O >= n.min && (n.max === void 0 || O <= n.max);
    }
    async function y() {
      var Y, de;
      if (n.disabled || !x) return;
      x = !1;
      const O = n.modelValue;
      if (O <= 0) return void await ((Y = m.value) == null ? void 0 : Y.validate());
      C(L.value) !== O && (w(String(O)), await Ue());
      const j = await ((de = m.value) == null ? void 0 : de.validate());
      j != null && j.length || x || n.modelValue !== O || i("select", { source: "custom", value: O });
    }
    let N = !1;
    function k() {
      D = document.activeElement === g.value, U = !1, N = !1, D && window.addEventListener("pointerup", () => N = !0, { once: !0 });
    }
    function Q() {
      if (x) return void y();
      if (A) return Z(n.modelValue);
      n.modelValue > 0 && C(L.value) !== n.modelValue && w(String(n.modelValue));
    }
    const oe = J(null);
    let Re = !1;
    function De(O) {
      var de;
      const j = O.relatedTarget;
      if (!D && j instanceof Node && ((de = oe.value) != null && de.contains(j))) {
        Re = !0, U = !1;
        return;
      }
      if (!D) return Q();
      const Y = () => setTimeout(() => {
        D = !1, U || Q();
      });
      if (N) return void Y();
      window.addEventListener("pointerup", Y, { once: !0 });
    }
    function _t(O) {
      var Y;
      if (!Re) return;
      const j = O.relatedTarget;
      j instanceof Node && ((Y = oe.value) != null && Y.contains(j)) || (Re = !1, j !== g.value && (U || Q()));
    }
    function yt() {
      D = !1;
    }
    function Me(O) {
      document.activeElement === g.value && O.preventDefault();
    }
    return (O, j) => (T(), P("div", {
      class: ae(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || O.$slots["label-aside"] ? (T(), P("div", Zs, [
        e.label ? (T(), P("span", Ys, G(e.label), 1)) : q("", !0),
        ie(O.$slots, "label-aside", {}, void 0, !0)
      ])) : q("", !0),
      I("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || $(r)("amount_picker_amount"),
        ref_key: "options",
        ref: oe,
        style: be({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onFocusout: _t,
        onPointerdown: k,
        onPointercancel: yt
      }, [
        (T(!0), P(he, null, _e(e.presets, (Y) => (T(), P("button", {
          key: Y.value,
          type: "button",
          class: ae([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": d(Y) }
          ]),
          "aria-pressed": d(Y),
          disabled: e.disabled,
          onClick: (de) => f(Y)
        }, [
          I("span", null, G(Y.label), 1),
          ie(O.$slots, "option", {
            preset: Y,
            selected: d(Y)
          }, void 0, !0)
        ], 10, Js))), 128)),
        I("button", {
          type: "button",
          class: ae(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: W
        }, [
          V($(ye), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          I("span", null, G(l.value), 1)
        ], 10, Qs)
      ], 44, Ks),
      o.value && O.$slots.result ? (T(), P("div", eo, [
        ie(O.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (T(), P("div", to, [
        ie(O.$slots, "empty", {}, () => [
          ge(G(u.value), 1)
        ], !0)
      ])) : s.value ? (T(), ne($(Zi), {
        key: 3,
        ref_key: "field",
        ref: m,
        class: "gs-amount-picker__validator",
        "model-value": _.value,
        rules: h.value,
        "error-messages": p.value ? $(r)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: F(({ messagesId: Y, isValid: de }) => [
          I("div", no, [
            I("input", {
              ref_key: "input",
              ref: g,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: L.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || $(r)("amount_picker_amount"),
              "aria-invalid": de.value === !1 ? !0 : void 0,
              "aria-describedby": de.value === !1 ? Y.value : void 0,
              onInput: b,
              onKeydown: Ve(Ce(y, ["prevent"]), ["enter"]),
              onBlur: De,
              onWheel: Me
            }, null, 40, io),
            e.unitLabel ? (T(), P("span", ro, G(e.unitLabel), 1)) : q("", !0),
            O.$slots["field-aside"] ? (T(), P("div", ao, [
              ie(O.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : q("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : q("", !0)
    ], 2));
  }
}), oo = /* @__PURE__ */ se(so, [["__scopeId", "data-v-bb4b80e6"]]), lo = ["src", "alt"], uo = { class: "gs-media-card__title-row" }, co = {
  key: 0,
  class: "gs-media-card__title-action"
}, fo = {
  key: 1,
  class: "gs-media-card__media-extra"
}, ho = {
  key: 0,
  class: "gs-media-card__body"
}, go = {
  key: 0,
  class: "gs-media-card__footer"
}, po = /* @__PURE__ */ ee({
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
      I("div", {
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
        }, null, 8, lo)) : q("", !0),
        I("div", uo, [
          (T(), ne(Ye(e.titleTag), { class: "gs-media-card__title" }, {
            default: F(() => [
              ge(G(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (T(), P("div", co, [
            ie(t.$slots, "title-action", {}, void 0, !0)
          ])) : q("", !0)
        ]),
        t.$slots["media-extra"] ? (T(), P("div", fo, [
          ie(t.$slots, "media-extra", {}, void 0, !0)
        ])) : q("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (T(), P("div", ho, [
        ie(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (T(), P("div", go, [
          ie(t.$slots, "footer", {}, void 0, !0)
        ])) : q("", !0)
      ])) : q("", !0)
    ], 2));
  }
}), mo = /* @__PURE__ */ se(po, [["__scopeId", "data-v-a78d424a"]]);
function zt(e) {
  return (e ?? []).some((t) => t.type === Di ? !1 : t.type === Mi ? typeof t.children == "string" && t.children.trim() !== "" : t.type === he ? zt(t.children) : !0);
}
const Oe = (e, { slots: t }) => {
  var i;
  const n = zt(e.nodes) ? e.nodes : (i = t.default) == null ? void 0 : i.call(t);
  return zt(n) ? Ri("div", null, n) : null;
};
Oe.props = ["nodes"];
const vo = { class: "gs-side-sheet__header" }, bo = { class: "gs-side-sheet__heading" }, _o = ["id"], yo = ["aria-label"], wo = { class: "gs-side-sheet__body" }, Eo = 1e3;
let st = null, tn = 0, fi = 0;
function hi(e) {
  const t = e.target instanceof Element ? e.target : null;
  st = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null, tn = Date.now();
}
function gi() {
  tn = Date.now();
}
function xo() {
  fi++ > 0 || (document.addEventListener("pointerdown", hi, !0), document.addEventListener("pointerup", gi, !0));
}
function To() {
  --fi > 0 || (document.removeEventListener("pointerdown", hi, !0), document.removeEventListener("pointerup", gi, !0), st = null);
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
    const n = e, i = t, { t: r } = Fe(), a = $i(), s = Kt(), l = J(null), u = () => ["gs-side-sheet", s.class, s.contentClass, s["content-class"]], o = (h) => h === "role" || h.startsWith("aria-"), c = () => Object.fromEntries(Object.entries(s).filter(([h]) => o(h))), d = () => {
      const h = ["class", "contentClass", "content-class"], _ = Object.entries(s).filter(([x]) => !h.includes(x) && !o(x));
      return me(Object.fromEntries(_), { onKeydown: m });
    };
    let f = null;
    function g() {
      n.modelValue && i("update:modelValue", !1);
    }
    function L(h) {
      h || g();
    }
    function m(h) {
      h.key === "Escape" && (h.isComposing || h.keyCode === 229 || h.defaultPrevented) && h.stopPropagation();
    }
    function C() {
      const h = document.activeElement, _ = Date.now() - tn < Eo ? st : null, x = !!_ && !!h && h !== _ && h.contains(_), v = !h || h === document.body || x ? _ : h;
      if (st = null, !(v instanceof HTMLElement) || !v.isConnected) return null;
      const A = v.closest(".v-overlay"), D = A != null && A.classList.contains("v-menu") ? A.id : "";
      return (D ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (Z) => Z.getAttribute("aria-controls") === D
      ) : void 0) ?? v;
    }
    function p(h) {
      if (typeof h.checkVisibility == "function" && !h.checkVisibility()) return !1;
      for (let _ = h; _; _ = _.parentElement)
        if (getComputedStyle(_).display === "none") return !1;
      return !0;
    }
    function w() {
      var v, A;
      const h = document.activeElement, _ = !!(h != null && h.closest(".v-overlay")) && !h.closest(".v-overlay--active"), x = !h || h === document.body || !!((A = (v = l.value) == null ? void 0 : v.contentEl) != null && A.contains(h)) || _;
      f != null && f.isConnected && f !== document.body && p(f) && x && f.focus(), f = null;
    }
    return ke(
      () => n.modelValue,
      async (h) => {
        if (h) {
          f = C();
          return;
        }
        await Ue(), w();
      },
      { immediate: !0 }
    ), ct(xo), dt(() => {
      To(), Ue(w);
    }), (h, _) => (T(), ne($(Yi), me({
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
      "aria-labelledby": e.title && !e.ariaLabel && !h.$slots.header ? $(a) : void 0,
      "aria-label": e.ariaLabel ?? (h.$slots.header ? e.title : void 0)
    }, c(), {
      "onUpdate:modelValue": L,
      onAfterLeave: _[0] || (_[0] = (x) => i("afterLeave"))
    }), {
      default: F(() => {
        var x, v;
        return [
          I("div", vo, [
            I("div", bo, [
              ie(h.$slots, "header", { close: g }, () => [
                e.title ? (T(), P("h2", {
                  key: 0,
                  id: $(a),
                  class: "gs-side-sheet__title"
                }, G(e.title), 9, _o)) : q("", !0)
              ])
            ]),
            I("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || $(r)("close"),
              onClick: g
            }, [
              V($(ye), { "aria-hidden": "true" }, {
                default: F(() => [..._[1] || (_[1] = [
                  ge("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, yo)
          ]),
          I("div", wo, [
            ie(h.$slots, "default")
          ]),
          V($(Oe), {
            nodes: (v = (x = h.$slots).footer) == null ? void 0 : v.call(x),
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
}, Ao = /* @__PURE__ */ ee({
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
        V($(Oe), {
          nodes: (r = (i = t.$slots).illustration) == null ? void 0 : r.call(i),
          class: "gs-empty-state__illustration"
        }, null, 8, ["nodes"]),
        (T(), ne(Ye(e.titleTag), { class: "gs-empty-state__title" }, {
          default: F(() => [
            ge(G(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (T(), P("p", Co, G(e.text), 1)) : q("", !0),
        V($(Oe), {
          nodes: (s = (a = t.$slots).actions) == null ? void 0 : s.call(a),
          class: "gs-empty-state__actions"
        }, null, 8, ["nodes"])
      ]);
    };
  }
}), So = /* @__PURE__ */ se(Ao, [["__scopeId", "data-v-ad01a9b2"]]), Po = { class: "gs-calendar__header" }, ko = { class: "gs-calendar__body" }, Oo = 10, Bo = 5, Io = /* @__PURE__ */ ee({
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
    function r(b, S) {
      if (!b) return;
      const y = typeof b == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(b) : null, N = y ? new Date(+y[1], +y[2] - 1, +y[3]) : new Date(b);
      if (!Number.isNaN(N.getTime()))
        return S === "start" ? new Date(N.getFullYear(), N.getMonth(), N.getDate()) : new Date(N.getFullYear(), N.getMonth(), N.getDate(), 23, 59, 59, 999);
    }
    const a = R(() => r(n.min, "start")), s = R(() => r(n.max, "end")), l = R(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = R(() => {
      const [b] = l.value, S = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const y = [];
      for (const N = new Date(b); N <= S; N.setDate(N.getDate() + 1))
        y.push(new Date(N.getFullYear(), N.getMonth(), N.getDate()));
      return y;
    });
    function o() {
      const b = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && b < a.value ? a.value : s.value && b > s.value ? s.value : b;
    }
    const c = J(o().getMonth()), d = J(o().getFullYear()), f = J("days"), g = R(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), L = (/* @__PURE__ */ new Date()).getFullYear(), m = R(() => a.value ?? new Date(L - Oo, 0, 1)), C = R(() => s.value ?? new Date(L + Bo, 11, 31)), p = R(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), w = R(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function h(b, S) {
      if (!n.allowedDates) return !0;
      for (const y = new Date(b); y <= S; y.setDate(y.getDate() + 1))
        if (n.allowedDates(new Date(y))) return !0;
      return !1;
    }
    const _ = (b) => h(new Date(d.value, b, 1), new Date(d.value, b + 1, 0)), x = (b) => h(new Date(b, 0, 1), new Date(b, 11, 31));
    function v(b) {
      f.value = f.value === b ? "days" : b;
    }
    function A(b) {
      const S = new Date(d.value, c.value + b, 1);
      c.value = S.getMonth(), d.value = S.getFullYear();
    }
    function D(b) {
      c.value = b, f.value = "days";
    }
    function U(b) {
      d.value = b, f.value = "days";
    }
    function Z(b) {
      b.stopPropagation();
    }
    function W(b) {
      const S = [].concat(b).map((N) => new Date(N));
      if (!n.range) {
        S[0] && i("update:modelValue", S[0]);
        return;
      }
      const [y] = l.value;
      if (!S.length && l.value.length === 1 && y) {
        const N = new Date(y.getFullYear(), y.getMonth(), y.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [y, N]);
      } else i("update:modelValue", S);
    }
    return (b, S) => (T(), ne(ar, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ve(Z, ["enter"])
    }, {
      default: F(() => [
        I("div", Po, [
          V(Je, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: S[0] || (S[0] = (y) => v("months"))
          }, {
            default: F(() => [
              ge(G(g.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          V(Je, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: S[1] || (S[1] = (y) => v("years"))
          }, {
            default: F(() => [
              ge(G(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          V(rr),
          I("div", {
            class: ae(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            V(Je, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !p.value,
              onClick: S[2] || (S[2] = (y) => A(-1))
            }, null, 8, ["disabled"]),
            V(Je, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !w.value,
              onClick: S[3] || (S[3] = (y) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        I("div", ko, [
          f.value === "months" ? (T(), ne(tr, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": _,
            color: "green",
            "onUpdate:modelValue": D
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (T(), ne(nr, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: C.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": U
          }, null, 8, ["model-value", "min", "max"])) : (T(), ne(ir, {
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
            "onUpdate:modelValue": W,
            "onUpdate:month": S[4] || (S[4] = (y) => c.value = y),
            "onUpdate:year": S[5] || (S[5] = (y) => d.value = y)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), pi = /* @__PURE__ */ se(Io, [["__scopeId", "data-v-8259688d"]]), Ho = ["aria-busy"], Ro = { class: "gs-filter__title" }, Do = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Mo = { class: "gs-filter__title" }, Nn = 48, $o = /* @__PURE__ */ ee({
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
    const a = J(null), s = J(), l = J(null), u = R(() => n.categories.some((h) => h.date)), o = R({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, _) {
      s.value = _, l.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    ke(a, (h, _) => {
      var x, v;
      h || !_ || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((v = s.value) == null || v.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const _ = a.value;
      !_ || !h || (l.value = h, !(_.date === "range" && (!Array.isArray(h) || h.length < 2)) && (i("update:date", h), _.value !== n.modelValue && i("update:modelValue", _.value), a.value = null));
    }
    const f = R(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), g = J(null), L = J(!1), m = J(!1);
    function C() {
      const h = g.value;
      h && (L.value = h.scrollLeft > 1, m.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function p(h) {
      var D, U;
      const _ = g.value, x = _ == null ? void 0 : _.querySelector(".gs-filter__option--active");
      if (!_ || !x) return;
      const v = x.offsetLeft, A = v + x.offsetWidth;
      v < _.scrollLeft ? (D = _.scrollTo) == null || D.call(_, { left: v - Nn, behavior: h }) : A > _.scrollLeft + _.clientWidth && ((U = _.scrollTo) == null || U.call(_, { left: A + Nn - _.clientWidth, behavior: h }));
    }
    let w;
    return ct(() => {
      p("auto"), C(), typeof ResizeObserver < "u" && g.value && (w = new ResizeObserver(C), w.observe(g.value));
    }), dt(() => w == null ? void 0 : w.disconnect()), ke(
      () => n.modelValue,
      () => p("smooth"),
      { flush: "post" }
    ), ke(() => n.categories, C, { flush: "post" }), ke(
      () => n.loading,
      () => {
        p("auto"), C();
      },
      { flush: "post" }
    ), (h, _) => (T(), P("div", {
      ref_key: "root",
      ref: g,
      class: ae([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": L.value,
          "gs-filter--fade-end": m.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: C
    }, [
      e.loading ? (T(!0), P(he, { key: 0 }, _e(f.value, (x) => (T(), P("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        ie(h.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        I("span", Ro, G(x.title), 1)
      ]))), 128)) : (T(!0), P(he, { key: 1 }, _e(e.categories, (x) => {
        var v;
        return T(), P("button", {
          key: x.value,
          type: "button",
          class: ae([
            "gs-filter__option",
            { "gs-filter__option--active": x.value === e.modelValue }
          ]),
          style: be(
            x.activeColor ? { "--gs-filter-active-bg": x.activeColor } : void 0
          ),
          disabled: x.disabled,
          "aria-pressed": x.value === e.modelValue,
          "aria-haspopup": x.date ? "dialog" : void 0,
          "aria-expanded": x.date ? ((v = a.value) == null ? void 0 : v.value) === x.value : void 0,
          onClick: (A) => r(x, A)
        }, [
          ie(h.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (T(), ne(Qt, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : q("", !0)
          ], !0),
          I("span", Mo, G(x.title), 1)
        ], 14, Do);
      }), 128)),
      u.value ? (T(), ne(On, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": _[0] || (_[0] = (x) => o.value = x),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: F(() => {
          var x;
          return [
            V(pi, {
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
      }, 8, ["modelValue", "target"])) : q("", !0)
    ], 42, Ho));
  }
}), Uo = /* @__PURE__ */ se($o, [["__scopeId", "data-v-44304118"]]), Fo = ee({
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
}), Go = { class: "gs-tabs" }, Vo = ["disabled", "onClick"];
function jo(e, t, n, i, r, a) {
  return T(), P("div", Go, [
    (T(!0), P(he, null, _e(e.tabs, (s, l) => (T(), P("button", {
      key: l,
      class: ae(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, G(s.label), 11, Vo))), 128))
  ]);
}
const zo = /* @__PURE__ */ se(Fo, [["render", jo], ["__scopeId", "data-v-b020e60d"]]), qo = ["src"], Wo = /* @__PURE__ */ ee({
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
    }, n = e, i = R(
      () => n.status ? t[n.status] : n.backgroundColor
    ), r = R(() => n.pill || !!n.status), a = R(() => n.bold || !!n.status), s = R(() => {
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
    }), l = R(() => {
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
    }), u = R(() => {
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
      e.icon && e.icon.startsWith("mdi") ? (T(), ne(Qt, {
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
      }, null, 8, qo)) : q("", !0),
      I("span", {
        style: be({ color: s.value, fontWeight: a.value ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, G(e.label), 5)
    ], 6));
  }
}), Xo = /* @__PURE__ */ se(Wo, [["__scopeId", "data-v-ac620d89"]]), Zo = /* @__PURE__ */ ee({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (T(), ne(sr, me({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ft({ _: 2 }, [
      _e(t.$slots, (i, r) => ({
        name: r,
        fn: F((a) => [
          ie(t.$slots, r, Ui(Fi(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Yo = /* @__PURE__ */ se(Zo, [["__scopeId", "data-v-8b972813"]]), Ko = /* @__PURE__ */ ee({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = R(() => {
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
}), Jo = /* @__PURE__ */ se(Ko, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var je = 9e15, He = 1e9, qt = "0123456789abcdef", ot = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", lt = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Wt = {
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
}, mi, Ae, M = !0, mt = "[DecimalError] ", Ie = mt + "Invalid argument: ", vi = mt + "Precision limit exceeded", bi = mt + "crypto unavailable", _i = "[object Decimal]", ce = Math.floor, le = Math.pow, Qo = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, el = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, tl = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, yi = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Ee = 1e7, H = 7, nl = 9007199254740991, il = ot.length - 1, Xt = lt.length - 1, E = { toStringTag: _i };
E.absoluteValue = E.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), B(e);
};
E.ceil = function() {
  return B(new this.constructor(this), this.e + 1, 2);
};
E.clampedTo = E.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(Ie + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
E.comparedTo = E.cmp = function(e) {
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
E.cosine = E.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + H, i.rounding = 1, n = rl(i, Li(i, n)), i.precision = e, i.rounding = t, B(Ae == 2 || Ae == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
E.cubeRoot = E.cbrt = function() {
  var e, t, n, i, r, a, s, l, u, o, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (M = !1, a = c.s * le(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ue(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = le(n, 1 / 3), e = ce((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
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
  return M = !0, B(i, e, d.rounding, t);
};
E.decimalPlaces = E.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ce(this.e / H)) * H, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
E.dividedBy = E.div = function(e) {
  return te(this, new this.constructor(e));
};
E.dividedToIntegerBy = E.divToInt = function(e) {
  var t = this, n = t.constructor;
  return B(te(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
E.equals = E.eq = function(e) {
  return this.cmp(e) === 0;
};
E.floor = function() {
  return B(new this.constructor(this), this.e + 1, 3);
};
E.greaterThan = E.gt = function(e) {
  return this.cmp(e) > 0;
};
E.greaterThanOrEqualTo = E.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
E.hyperbolicCosine = E.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, l = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / bt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = We(s, 1, a.times(t), new s(1), !0);
  for (var u, o = e, c = new s(8); o--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return B(a, s.precision = n, s.rounding = i, !0);
};
E.hyperbolicSine = E.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = We(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / bt(5, e)), r = We(a, 2, r, r, !0);
    for (var s, l = new a(5), u = new a(16), o = new a(20); e--; )
      s = r.times(r), r = r.times(l.plus(s.times(u.times(s).plus(o))));
  }
  return a.precision = t, a.rounding = n, B(r, t, n, !0);
};
E.hyperbolicTangent = E.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, te(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
E.inverseCosine = E.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? xe(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? xe(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
E.inverseHyperbolicCosine = E.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, M = !1, n = n.times(n).minus(1).sqrt().plus(n), M = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
E.inverseHyperbolicSine = E.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, M = !1, n = n.times(n).plus(1).sqrt().plus(n), M = !0, i.precision = e, i.rounding = t, n.ln());
};
E.inverseHyperbolicTangent = E.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? B(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = te(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
E.inverseSine = E.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = xe(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
E.inverseTangent = E.atan = function() {
  var e, t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding;
  if (o.isFinite()) {
    if (o.isZero())
      return new c(o);
    if (o.abs().eq(1) && d + 4 <= Xt)
      return s = xe(c, d + 4, f).times(0.25), s.s = o.s, s;
  } else {
    if (!o.s) return new c(NaN);
    if (d + 4 <= Xt)
      return s = xe(c, d + 4, f).times(0.5), s.s = o.s, s;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / H + 2 | 0), e = n; e; --e) o = o.div(o.times(o).plus(1).sqrt().plus(1));
  for (M = !1, t = Math.ceil(l / H), i = 1, u = o.times(o), s = new c(o), r = o; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), M = !0, B(s, c.precision = d, c.rounding = f, !0);
};
E.isFinite = function() {
  return !!this.d;
};
E.isInteger = E.isInt = function() {
  return !!this.d && ce(this.e / H) > this.d.length - 2;
};
E.isNaN = function() {
  return !this.s;
};
E.isNegative = E.isNeg = function() {
  return this.s < 0;
};
E.isPositive = E.isPos = function() {
  return this.s > 0;
};
E.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
E.lessThan = E.lt = function(e) {
  return this.cmp(e) < 0;
};
E.lessThanOrEqualTo = E.lte = function(e) {
  return this.cmp(e) < 1;
};
E.logarithm = E.log = function(e) {
  var t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding, g = 5;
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
  if (M = !1, l = d + g, s = Be(o, l), i = t ? ut(c, l + 10) : Be(e, l), u = te(s, i, l, 1), Ze(u.d, r = d, f))
    do
      if (l += 10, s = Be(o, l), i = t ? ut(c, l + 10) : Be(e, l), u = te(s, i, l, 1), !a) {
        +ue(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = B(u, d + 1, 0));
        break;
      }
    while (Ze(u.d, r += 10, f));
  return M = !0, B(u, d, f);
};
E.minus = E.sub = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, g = this, L = g.constructor;
  if (e = new L(e), !g.d || !e.d)
    return !g.s || !e.s ? e = new L(NaN) : g.d ? e.s = -e.s : e = new L(e.d || g.s !== e.s ? g : NaN), e;
  if (g.s != e.s)
    return e.s = -e.s, g.plus(e);
  if (o = g.d, f = e.d, l = L.precision, u = L.rounding, !o[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (o[0]) e = new L(g);
    else return new L(u === 3 ? -0 : 0);
    return M ? B(e, l, u) : e;
  }
  if (n = ce(e.e / H), c = ce(g.e / H), o = o.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = o, a = -a, s = f.length) : (t = f, n = c, s = o.length), i = Math.max(Math.ceil(l / H), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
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
  return o[0] ? (e.d = o, e.e = vt(o, n), M ? B(e, l, u) : e) : new L(u === 3 ? -0 : 0);
};
E.modulo = E.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? B(new i(n), i.precision, i.rounding) : (M = !1, i.modulo == 9 ? (t = te(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = te(n, e, 0, i.modulo, 1), t = t.times(e), M = !0, n.minus(t));
};
E.naturalExponential = E.exp = function() {
  return Zt(this);
};
E.naturalLogarithm = E.ln = function() {
  return Be(this);
};
E.negated = E.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, B(e);
};
E.plus = E.add = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (o = d.d, c = e.d, l = f.precision, u = f.rounding, !o[0] || !c[0])
    return c[0] || (e = new f(d)), M ? B(e, l, u) : e;
  if (a = ce(d.e / H), i = ce(e.e / H), o = o.slice(), r = a - i, r) {
    for (r < 0 ? (n = o, r = -r, s = c.length) : (n = c, i = a, s = o.length), a = Math.ceil(l / H), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = o.length, r = c.length, s - r < 0 && (r = s, n = c, c = o, o = n), t = 0; r; )
    t = (o[--r] = o[r] + c[r] + t) / Ee | 0, o[r] %= Ee;
  for (t && (o.unshift(t), ++i), s = o.length; o[--s] == 0; ) o.pop();
  return e.d = o, e.e = vt(o, i), M ? B(e, l, u) : e;
};
E.precision = E.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ie + e);
  return n.d ? (t = wi(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
E.round = function() {
  var e = this, t = e.constructor;
  return B(new t(e), e.e + 1, t.rounding);
};
E.sine = E.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + H, i.rounding = 1, n = sl(i, Li(i, n)), i.precision = e, i.rounding = t, B(Ae > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
E.squareRoot = E.sqrt = function() {
  var e, t, n, i, r, a, s = this, l = s.d, u = s.e, o = s.s, c = s.constructor;
  if (o !== 1 || !l || !l[0])
    return new c(!o || o < 0 && (!l || l[0]) ? NaN : l ? s : 1 / 0);
  for (M = !1, o = Math.sqrt(+s), o == 0 || o == 1 / 0 ? (t = ue(l), (t.length + u) % 2 == 0 && (t += "0"), o = Math.sqrt(t), u = ce((u + 1) / 2) - (u < 0 || u % 2), o == 1 / 0 ? t = "5e" + u : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(o.toString()), n = (u = c.precision) + 3; ; )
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
  return M = !0, B(i, u, c.rounding, e);
};
E.tangent = E.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = te(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, B(Ae == 2 || Ae == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
E.times = E.mul = function(e) {
  var t, n, i, r, a, s, l, u, o, c = this, d = c.constructor, f = c.d, g = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !g || !g[0])
    return new d(!e.s || f && !f[0] && !g || g && !g[0] && !f ? NaN : !f || !g ? e.s / 0 : e.s * 0);
  for (n = ce(c.e / H) + ce(e.e / H), u = f.length, o = g.length, u < o && (a = f, f = g, g = a, s = u, u = o, o = s), a = [], s = u + o, i = s; i--; ) a.push(0);
  for (i = o; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      l = a[r] + g[i] * f[r - i - 1] + t, a[r--] = l % Ee | 0, t = l / Ee | 0;
    a[r] = (a[r] + t) % Ee | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = vt(a, n), M ? B(e, d.precision, d.rounding) : e;
};
E.toBinary = function(e, t) {
  return nn(this, 2, e, t);
};
E.toDecimalPlaces = E.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (pe(e, 0, He), t === void 0 ? t = i.rounding : pe(t, 0, 8), B(n, e + n.e + 1, t));
};
E.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Te(i, !0) : (pe(e, 0, He), t === void 0 ? t = r.rounding : pe(t, 0, 8), i = B(new r(i), e + 1, t), n = Te(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
E.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = Te(r) : (pe(e, 0, He), t === void 0 ? t = a.rounding : pe(t, 0, 8), i = B(new a(r), e + r.e + 1, t), n = Te(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
E.toFraction = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, g = this, L = g.d, m = g.constructor;
  if (!L) return new m(g);
  if (o = n = new m(1), i = u = new m(0), t = new m(i), a = t.e = wi(L) - g.e - 1, s = a % H, t.d[0] = le(10, s < 0 ? H + s : s), e == null)
    e = a > 0 ? t : o;
  else {
    if (l = new m(e), !l.isInt() || l.lt(o)) throw Error(Ie + l);
    e = l.gt(t) ? a > 0 ? t : o : l;
  }
  for (M = !1, l = new m(ue(L)), c = m.precision, m.precision = a = L.length * H * 2; d = te(l, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = o, o = u.plus(d.times(r)), u = r, r = t, t = l.minus(d.times(r)), l = r;
  return r = te(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(o)), n = n.plus(r.times(i)), u.s = o.s = g.s, f = te(o, i, a, 1).minus(g).abs().cmp(te(u, n, a, 1).minus(g).abs()) < 1 ? [o, i] : [u, n], m.precision = c, M = !0, f;
};
E.toHexadecimal = E.toHex = function(e, t) {
  return nn(this, 16, e, t);
};
E.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : pe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (M = !1, n = te(n, e, 0, t, 1).times(e), M = !0, B(n)) : (e.s = n.s, n = e), n;
};
E.toNumber = function() {
  return +this;
};
E.toOctal = function(e, t) {
  return nn(this, 8, e, t);
};
E.toPower = E.pow = function(e) {
  var t, n, i, r, a, s, l = this, u = l.constructor, o = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(le(+l, o));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, a = u.rounding, e.eq(1)) return B(l, i, a);
  if (t = ce(e.e / H), t >= e.d.length - 1 && (n = o < 0 ? -o : o) <= nl)
    return r = Ei(u, l, n, i), e.s < 0 ? new u(1).div(r) : B(r, i, a);
  if (s = l.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = s, l;
  }
  return n = le(+l, o), t = n == 0 || !isFinite(n) ? ce(o * (Math.log("0." + ue(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (M = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), r = Zt(e.times(Be(l, i + n)), i), r.d && (r = B(r, i + 5, 1), Ze(r.d, i, a) && (t = i + 10, r = B(Zt(e.times(Be(l, t + n)), t), t + 5, 1), +ue(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = B(r, i + 1, 0)))), r.s = s, M = !0, u.rounding = a, B(r, i, a));
};
E.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Te(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (pe(e, 1, He), t === void 0 ? t = r.rounding : pe(t, 0, 8), i = B(new r(i), e, t), n = Te(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
E.toSignificantDigits = E.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (pe(e, 1, He), t === void 0 ? t = i.rounding : pe(t, 0, 8)), B(new i(n), e, t);
};
E.toString = function() {
  var e = this, t = e.constructor, n = Te(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
E.truncated = E.trunc = function() {
  return B(new this.constructor(this), this.e + 1, 1);
};
E.valueOf = E.toJSON = function() {
  var e = this, t = e.constructor, n = Te(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ue(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = H - i.length, n && (a += Pe(n)), a += i;
    s = e[t], i = s + "", n = H - i.length, n && (a += Pe(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function pe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ie + e);
}
function Ze(e, t, n, i) {
  var r, a, s, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += H, r = 0) : (r = Math.ceil((t + 1) / H), t %= H), a = le(10, H - t), l = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), s = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : s = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == le(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), s = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : s = ((i || n < 4) && l + 1 == a || !i && n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == le(10, t - 3) - 1, s;
}
function it(e, t, n) {
  for (var i, r = [0], a, s = 0, l = e.length; s < l; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += qt.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function rl(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / bt(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = We(e, 1, t.times(r), new e(1));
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
    var o, c, d, f, g, L, m, C, p, w, h, _, x, v, A, D, U, Z, W, b, S = i.constructor, y = i.s == r.s ? 1 : -1, N = i.d, k = r.d;
    if (!N || !N[0] || !k || !k[0])
      return new S(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (N ? k && N[0] == k[0] : !k) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          N && N[0] == 0 || !k ? y * 0 : y / 0
        )
      );
    for (u ? (g = 1, c = i.e - r.e) : (u = Ee, g = H, c = ce(i.e / g) - ce(r.e / g)), W = k.length, U = N.length, p = new S(y), w = p.d = [], d = 0; k[d] == (N[d] || 0); d++) ;
    if (k[d] > (N[d] || 0) && c--, a == null ? (v = a = S.precision, s = S.rounding) : l ? v = a + (i.e - r.e) + 1 : v = a, v < 0)
      w.push(1), L = !0;
    else {
      if (v = v / g + 2 | 0, d = 0, W == 1) {
        for (f = 0, k = k[0], v++; (d < U || f) && v--; d++)
          A = f * u + (N[d] || 0), w[d] = A / k | 0, f = A % k | 0;
        L = f || d < U;
      } else {
        for (f = u / (k[0] + 1) | 0, f > 1 && (k = e(k, f, u), N = e(N, f, u), W = k.length, U = N.length), D = W, h = N.slice(0, W), _ = h.length; _ < W; ) h[_++] = 0;
        b = k.slice(), b.unshift(0), Z = k[0], k[1] >= u / 2 && ++Z;
        do
          f = 0, o = t(k, h, W, _), o < 0 ? (x = h[0], W != _ && (x = x * u + (h[1] || 0)), f = x / Z | 0, f > 1 ? (f >= u && (f = u - 1), m = e(k, f, u), C = m.length, _ = h.length, o = t(m, h, C, _), o == 1 && (f--, n(m, W < C ? b : k, C, u))) : (f == 0 && (o = f = 1), m = k.slice()), C = m.length, C < _ && m.unshift(0), n(h, m, _, u), o == -1 && (_ = h.length, o = t(k, h, W, _), o < 1 && (f++, n(h, W < _ ? b : k, _, u))), _ = h.length) : o === 0 && (f++, h = [0]), w[d++] = f, o && h[0] ? h[_++] = N[D] || 0 : (h = [N[D]], _ = 1);
        while ((D++ < U || h[0] !== void 0) && v--);
        L = h[0] !== void 0;
      }
      w[0] || w.shift();
    }
    if (g == 1)
      p.e = c, mi = L;
    else {
      for (d = 1, f = w[0]; f >= 10; f /= 10) d++;
      p.e = d + c * g - 1, B(p, l ? a + p.e + 1 : a, s, L);
    }
    return p;
  };
}();
function B(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, g = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
    if (a = t - r, a < 0)
      a += H, s = t, c = d[f = 0], u = c / le(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / H), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= H, s = a - H + 1;
      } else
        break e;
    else {
      for (c = l = d[f], r = 1; l >= 10; l /= 10) r++;
      a %= H, s = a - H + r, u = s < 0 ? 0 : c / le(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % le(10, r - s - 1)), o = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / le(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, o ? (t -= e.e + 1, d[0] = le(10, (H - t % H) % H), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = le(10, H - a), d[f] = s > 0 ? (c / le(10, r - s) % le(10, s) | 0) * l : 0), o)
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
  return M && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
}
function Te(e, t, n) {
  if (!e.isFinite()) return Ti(e);
  var i, r = e.e, a = ue(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Pe(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Pe(-r - 1) + a, n && (i = n - s) > 0 && (a += Pe(i))) : r >= s ? (a += Pe(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Pe(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Pe(i))), a;
}
function vt(e, t) {
  var n = e[0];
  for (t *= H; n >= 10; n /= 10) t++;
  return t;
}
function ut(e, t, n) {
  if (t > il)
    throw M = !0, n && (e.precision = n), Error(vi);
  return B(new e(ot), t, 1, !0);
}
function xe(e, t, n) {
  if (t > Xt) throw Error(vi);
  return B(new e(lt), t, n, !0);
}
function wi(e) {
  var t = e.length - 1, n = t * H + 1;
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
function Ei(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / H + 4);
  for (M = !1; ; ) {
    if (n % 2 && (a = a.times(t), An(a.d, s) && (r = !0)), n = ce(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), An(t.d, s);
  }
  return M = !0, a;
}
function Cn(e) {
  return e.d[e.d.length - 1] & 1;
}
function xi(e, t, n) {
  for (var i, r, a = new e(t[0]), s = 0; ++s < t.length; ) {
    if (r = new e(t[s]), !r.s) {
      a = r;
      break;
    }
    i = a.cmp(r), (i === n || i === 0 && a.s === n) && (a = r);
  }
  return a;
}
function Zt(e, t) {
  var n, i, r, a, s, l, u, o = 0, c = 0, d = 0, f = e.constructor, g = f.rounding, L = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (M = !1, u = L) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(le(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = B(a.times(e), u, 1), n = n.times(++c), l = s.plus(te(a, n, u, 1)), ue(l.d).slice(0, u) === ue(s.d).slice(0, u)) {
      for (r = d; r--; ) s = B(s.times(s), u, 1);
      if (t == null)
        if (o < 3 && Ze(s.d, u - i, g, o))
          f.precision = u += 10, n = a = l = new f(1), c = 0, o++;
        else
          return B(s, f.precision = L, g, M = !0);
      else
        return f.precision = L, s;
    }
    s = l;
  }
}
function Be(e, t) {
  var n, i, r, a, s, l, u, o, c, d, f, g = 1, L = 10, m = e, C = m.d, p = m.constructor, w = p.rounding, h = p.precision;
  if (m.s < 0 || !C || !C[0] || !m.e && C[0] == 1 && C.length == 1)
    return new p(C && !C[0] ? -1 / 0 : m.s != 1 ? NaN : C ? 0 : m);
  if (t == null ? (M = !1, c = h) : c = t, p.precision = c += L, n = ue(C), i = n.charAt(0), Math.abs(a = m.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = ue(m.d), i = n.charAt(0), g++;
    a = m.e, i > 1 ? (m = new p("0." + n), a++) : m = new p(i + "." + n.slice(1));
  } else
    return o = ut(p, c + 2, h).times(a + ""), m = Be(new p(i + "." + n.slice(1)), c - L).plus(o), p.precision = h, t == null ? B(m, h, w, M = !0) : m;
  for (d = m, u = s = m = te(m.minus(1), m.plus(1), c, 1), f = B(m.times(m), c, 1), r = 3; ; ) {
    if (s = B(s.times(f), c, 1), o = u.plus(te(s, new p(r), c, 1)), ue(o.d).slice(0, c) === ue(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(ut(p, c + 2, h).times(a + ""))), u = te(u, new p(g), c, 1), t == null)
        if (Ze(u.d, c - L, w, l))
          p.precision = c += L, o = s = m = te(d.minus(1), d.plus(1), c, 1), f = B(m.times(m), c, 1), r = l = 1;
        else
          return B(u, p.precision = h, w, M = !0);
      else
        return p.precision = h, u;
    u = o, r += 2;
  }
}
function Ti(e) {
  return String(e.s * e.s / 0);
}
function rt(e, t) {
  var n, i, r;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (r = t.length; t.charCodeAt(r - 1) === 48; --r) ;
  if (t = t.slice(i, r), t) {
    if (r -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % H, n < 0 && (i += H), i < r) {
      for (i && e.d.push(+t.slice(0, i)), r -= H; i < r; ) e.d.push(+t.slice(i, i += H));
      t = t.slice(i), i = H - t.length;
    } else
      i -= r;
    for (; i--; ) t += "0";
    e.d.push(+t), M && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function al(e, t) {
  var n, i, r, a, s, l, u, o, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), yi.test(t)) return rt(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (el.test(t))
    n = 16, t = t.toLowerCase();
  else if (Qo.test(t))
    n = 2;
  else if (tl.test(t))
    n = 8;
  else
    throw Error(Ie + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), l = t.length, a = l - a, r = Ei(i, new i(n), a, a * 2)), o = it(t, n, Ee), c = o.length - 1, a = c; o[a] === 0; --a) o.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = vt(o, c), e.d = o, M = !1, s && (e = te(e, r, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? le(2, u) : Ke.pow(2, u))), M = !0, e);
}
function sl(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : We(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / bt(5, n)), t = We(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), l = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(l))));
  return t;
}
function We(e, t, n, i, r) {
  var a, s, l, u, o = e.precision, c = Math.ceil(o / H);
  for (M = !1, u = n.times(n), l = new e(i); ; ) {
    if (s = te(l.times(u), new e(t++ * t++), o, 1), l = r ? i.plus(s) : i.minus(s), i = te(s.times(u), new e(t++ * t++), o, 1), s = l.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = i, i = s, s = a;
  }
  return M = !0, s.d.length = c + 1, s;
}
function bt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Li(e, t) {
  var n, i = t.s < 0, r = xe(e, e.precision, 1), a = r.times(0.5);
  if (t = t.abs(), t.lte(a))
    return Ae = i ? 4 : 1, t;
  if (n = t.divToInt(r), n.isZero())
    Ae = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(r)), t.lte(a))
      return Ae = Cn(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    Ae = Cn(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(r).abs();
}
function nn(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, g = e.constructor, L = n !== void 0;
  if (L ? (pe(n, 1, He), i === void 0 ? i = g.rounding : pe(i, 0, 8)) : (n = g.precision, i = g.rounding), !e.isFinite())
    c = Ti(e);
  else {
    for (c = Te(e), s = c.indexOf("."), L ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new g(1), f.e = c.length - s, f.d = it(Te(f), 10, r), f.e = f.d.length), d = it(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = L ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new g(e), e.d = d, e.e = a, e = te(e, f, n, i, 0, r), d = e.d, a = e.e, o = mi), s = d[n], l = r / 2, o = o || d[n + 1] !== void 0, o = i < 4 ? (s !== void 0 || o) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > l || s === l && (i === 4 || o || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, o)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += qt.charAt(d[s]);
      if (L) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = it(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += qt.charAt(d[s]);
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
function An(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function ol(e) {
  return new this(e).abs();
}
function ll(e) {
  return new this(e).acos();
}
function ul(e) {
  return new this(e).acosh();
}
function cl(e, t) {
  return new this(e).plus(t);
}
function dl(e) {
  return new this(e).asin();
}
function fl(e) {
  return new this(e).asinh();
}
function hl(e) {
  return new this(e).atan();
}
function gl(e) {
  return new this(e).atanh();
}
function pl(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, r = this.rounding, a = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = xe(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? xe(this, i, r) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = xe(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(te(e, t, a, 1)), t = xe(this, a, 1), this.precision = i, this.rounding = r, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(te(e, t, a, 1)), n;
}
function ml(e) {
  return new this(e).cbrt();
}
function vl(e) {
  return B(e = new this(e), e.e + 1, 2);
}
function bl(e, t, n) {
  return new this(e).clamp(t, n);
}
function _l(e) {
  if (!e || typeof e != "object") throw Error(mt + "Object expected");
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
    if (n = a[t], r && (this[n] = Wt[n]), (i = e[n]) !== void 0)
      if (ce(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(Ie + n + ": " + i);
  if (n = "crypto", r && (this[n] = Wt[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(bi);
      else
        this[n] = !1;
    else
      throw Error(Ie + n + ": " + i);
  return this;
}
function yl(e) {
  return new this(e).cos();
}
function wl(e) {
  return new this(e).cosh();
}
function Ni(e) {
  var t, n, i;
  function r(a) {
    var s, l, u, o = this;
    if (!(o instanceof r)) return new r(a);
    if (o.constructor = r, Sn(a)) {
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
      return rt(o, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), o.s = -1) : (l === 43 && (a = a.slice(1)), o.s = 1), yi.test(a) ? rt(o, a) : al(o, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, o.s = -1) : o.s = 1, rt(o, a.toString());
    throw Error(Ie + a);
  }
  if (r.prototype = E, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = _l, r.clone = Ni, r.isDecimal = Sn, r.abs = ol, r.acos = ll, r.acosh = ul, r.add = cl, r.asin = dl, r.asinh = fl, r.atan = hl, r.atanh = gl, r.atan2 = pl, r.cbrt = ml, r.ceil = vl, r.clamp = bl, r.cos = yl, r.cosh = wl, r.div = El, r.exp = xl, r.floor = Tl, r.hypot = Ll, r.ln = Nl, r.log = Cl, r.log10 = Sl, r.log2 = Al, r.max = Pl, r.min = kl, r.mod = Ol, r.mul = Bl, r.pow = Il, r.random = Hl, r.round = Rl, r.sign = Dl, r.sin = Ml, r.sinh = $l, r.sqrt = Ul, r.sub = Fl, r.sum = Gl, r.tan = Vl, r.tanh = jl, r.trunc = zl, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return r.config(e), r;
}
function El(e, t) {
  return new this(e).div(t);
}
function xl(e) {
  return new this(e).exp();
}
function Tl(e) {
  return B(e = new this(e), e.e + 1, 3);
}
function Ll() {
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
function Sn(e) {
  return e instanceof Ke || e && e.toStringTag === _i || !1;
}
function Nl(e) {
  return new this(e).ln();
}
function Cl(e, t) {
  return new this(e).log(t);
}
function Al(e) {
  return new this(e).log(2);
}
function Sl(e) {
  return new this(e).log(10);
}
function Pl() {
  return xi(this, arguments, -1);
}
function kl() {
  return xi(this, arguments, 1);
}
function Ol(e, t) {
  return new this(e).mod(t);
}
function Bl(e, t) {
  return new this(e).mul(t);
}
function Il(e, t) {
  return new this(e).pow(t);
}
function Hl(e) {
  var t, n, i, r, a = 0, s = new this(1), l = [];
  if (e === void 0 ? e = this.precision : pe(e, 1, He), i = Math.ceil(e / H), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); a < i; )
        r = t[a], r >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); a < i; )
        r = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(r % 1e7), a += 4);
      a = i / 4;
    } else
      throw Error(bi);
  else for (; a < i; ) l[a++] = Math.random() * 1e7 | 0;
  for (i = l[--a], e %= H, i && e && (r = le(10, H - e), l[a] = (i / r | 0) * r); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= H) l.shift();
    for (i = 1, r = l[0]; r >= 10; r /= 10) i++;
    i < H && (n -= H - i);
  }
  return s.e = n, s.d = l, s;
}
function Rl(e) {
  return B(e = new this(e), e.e + 1, this.rounding);
}
function Dl(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Ml(e) {
  return new this(e).sin();
}
function $l(e) {
  return new this(e).sinh();
}
function Ul(e) {
  return new this(e).sqrt();
}
function Fl(e, t) {
  return new this(e).sub(t);
}
function Gl() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (M = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return M = !0, B(n, this.precision, this.rounding);
}
function Vl(e) {
  return new this(e).tan();
}
function jl(e) {
  return new this(e).tanh();
}
function zl(e) {
  return B(e = new this(e), e.e + 1, 1);
}
E[Symbol.for("nodejs.util.inspect.custom")] = E.toString;
E[Symbol.toStringTag] = "Decimal";
var Ke = E.constructor = Ni(Wt);
ot = new Ke(ot);
lt = new Ke(lt);
const ql = (e) => e == null ? !0 : Number(e) >= 0 && new Ke(Number(e)).modulo(0.01).toNumber() === 0, Wl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : ve.t("rules.positive_integer"), Xl = (e = 240) => (t) => (t || "").length <= e || ve.t("rules.max_length", { limit: e }), Zl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || ve.t("rules.min_length", { limit: e }), Yl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || ve.t("rules.max_value", { limit: e }), Kl = (e = 0, t) => (n) => Number(n) >= e || t || ve.t("rules.min_value", { limit: e }), Jl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || ve.t("rules.url");
  }
  return !e || ve.t("rules.required");
}, Ql = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, eu = (e) => !!e || ve.t("rules.required"), tu = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || ve.t("rules.email"), nu = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, iu = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || ve.t("form_hint_password_complexity"), ru = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, au = (e) => (t) => (t == null ? void 0 : t.length) >= e || ve.t("rules.array_min_length", { limit: e }), Ci = ee({
  data() {
    return {
      rules: {
        arrayMinLength: au,
        domain: Ql,
        email: tu,
        emailName: nu,
        maxlength: Xl,
        maxTwoDecimal: ql,
        maxValue: Yl,
        minlength: Zl,
        minValue: Kl,
        password: iu,
        positiveInteger: Wl,
        required: eu,
        unique: ru,
        url: Jl
      }
    };
  }
}), su = ee({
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
function ou(e, t, n, i, r, a) {
  return T(), ne(Bn, me({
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
      fn: F(() => [
        ie(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Ai = /* @__PURE__ */ se(su, [["render", ou], ["__scopeId", "data-v-7750213e"]]), lu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = J(!1), a = J(null), s = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = R(() => {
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
    return (c, d) => (T(), ne(On, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: F(({ props: f }) => [
        V(Bn, me({ ...c.$attrs, ...f }, {
          "model-value": l.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (g) => g || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: F(() => [
        V(pi, {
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
}), uu = { class: "gs-action-button__label" }, cu = { class: "gs-action-button__item-content" }, du = { class: "gs-action-button__item-text" }, fu = { class: "gs-action-button__item-title" }, hu = { class: "gs-action-button__item-description" }, gu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = (s = Gi()) == null ? void 0 : s.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && r && r.push(l.to), i("select", l, u);
    }
    return (l, u) => (T(), ne($(Jt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: F(({ props: o }) => [
        V($(Qi), me(o, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: F(() => [
            V($(ye), { size: "20" }, {
              default: F(() => [...u[0] || (u[0] = [
                ge("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: F(() => [
            V($(ye), { size: "20" }, {
              default: F(() => [...u[1] || (u[1] = [
                ge("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: F(() => [
            I("span", uu, G(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: F(() => [
        V($(Ki), {
          class: "gs-action-button__menu",
          style: be(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: F(() => [
            (T(!0), P(he, null, _e(n.items, (o, c) => (T(), ne($(Ji), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(o, c)
            }, {
              default: F(() => [
                I("div", cu, [
                  V($(ye), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: F(() => [
                      ge(G(o.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  I("div", du, [
                    I("span", fu, G(o.title), 1),
                    I("span", hu, G(o.text), 1)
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
}), pu = /* @__PURE__ */ se(gu, [["__scopeId", "data-v-b5e0b226"]]), mu = ["aria-disabled", "aria-label", "tabindex"], vu = /* @__PURE__ */ ee({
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
    const n = e, i = t, r = R(() => [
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
      onKeydown: Ce(l, ["self"]),
      onKeyup: Ce(u, ["self"]),
      onBlur: o
    }, [
      ie(c.$slots, "default", {}, void 0, !0)
    ], 46, mu));
  }
}), Yt = /* @__PURE__ */ se(vu, [["__scopeId", "data-v-be8d1693"]]), bu = { class: "gs-tooltip" }, _u = { class: "gs-tooltip__popup" }, yu = 'button, a[href], input, label, [role="button"], [role="radio"], [role="checkbox"], [role="switch"]', wu = /* @__PURE__ */ ee({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = R(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = R(() => t.placement || "top"), r = J(!1);
    let a = "";
    const s = (l) => me(l, {
      onPointerdown: (u) => a = u.pointerType,
      onClick: (u) => {
        const o = a === "touch" || a === "pen";
        a = "";
        const c = u.target instanceof Element ? u.target : u.currentTarget;
        o && !(c != null && c.closest(yu)) && (r.value = !r.value);
      }
    });
    return (l, u) => (T(), P("div", bu, [
      V(or, {
        "model-value": r.value,
        class: ae([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !l.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2",
        "onUpdate:modelValue": u[0] || (u[0] = (o) => r.value = o)
      }, {
        activator: F(({ props: o }) => [
          l.$slots.activator ? ie(l.$slots, "activator", {
            props: s(o)
          }, void 0, !0, 0) : (T(), P("div", me({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            V(Qt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: F(() => [
          I("div", _u, G(t.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), Si = /* @__PURE__ */ se(wu, [["__scopeId", "data-v-f58f688d"]]), Eu = { class: "gs-overflow-menu-root" }, xu = ["aria-label"], Tu = ["aria-label"], Lu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, Nu = ["data-key", "aria-label", "onClick"], Cu = { class: "gs-overflow-menu__text" }, Au = { class: "gs-overflow-menu__label" }, Su = {
  key: 0,
  class: "gs-overflow-menu__description"
}, Pu = {
  key: 0,
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, ku = /* @__PURE__ */ ee({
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
    const n = e, i = t, { t: r } = Fe(), { results: a, copy: s } = ci(), l = Kt(), u = J(!1), o = J(null), c = () => {
      var y, N;
      return (N = (y = o.value) == null ? void 0 : y.activatorEl) == null ? void 0 : N.focus({ preventScroll: !0 });
    }, d = J(null), f = J("");
    let g, L = !1;
    const m = R(
      () => n.items.map((y, N) => {
        var k;
        return {
          item: y,
          divider: !!y.danger && N > 0 && !((k = n.items[N - 1]) != null && k.danger)
        };
      })
    ), C = () => {
      var y;
      return Array.from(((y = d.value) == null ? void 0 : y.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function p() {
      var N;
      const y = document.activeElement;
      return !y || y === document.body || !y.isConnected || !!((N = d.value) != null && N.contains(y));
    }
    let w = !1;
    function h(y) {
      y.key === "Escape" && (w = !0);
    }
    const _ = () => window.addEventListener("keydown", h, !0), x = () => window.removeEventListener("keydown", h, !0);
    function v(y) {
      var Q;
      if (u.value = y, y) {
        _(), setTimeout(
          () => setTimeout(() => {
            var oe;
            u.value && !L && ((oe = C()[0]) == null || oe.focus());
          })
        );
        return;
      }
      x();
      const N = w;
      w = !1;
      const k = document.activeElement;
      (N ? p() : k && ((Q = d.value) != null && Q.contains(k))) && c();
    }
    function A(y) {
      var oe;
      const N = C();
      if (!N.length) return;
      const k = N.indexOf(document.activeElement);
      let Q;
      switch (y.key) {
        case "ArrowDown":
          Q = (k + 1) % N.length;
          break;
        case "ArrowUp":
          Q = (k - 1 + N.length) % N.length;
          break;
        case "Home":
          Q = 0;
          break;
        case "End":
          Q = N.length - 1;
          break;
        default:
          return;
      }
      y.preventDefault(), (oe = N[Q]) == null || oe.focus();
    }
    function D(y) {
      f.value = y, clearTimeout(g), g = setTimeout(() => f.value = "", ui);
    }
    async function U(y) {
      const N = await s(y.key, y.copyText ?? "");
      N && (N.result === "copied" ? (D(r.value("copied")), i("copied", y.key)) : (D(r.value("copy_failed")), i("copy-error", y.key, N.reason)));
    }
    function Z(y, N) {
      if (N.copyText !== void 0) {
        y.stopPropagation(), U(N);
        return;
      }
      u.value = !1, i("select", N.key), Ue(() => {
        p() && c();
      });
    }
    const W = (y) => {
      const N = a.value[y.key];
      return N === "copied" ? r.value("copied") : N === "failed" ? r.value("copy_failed") : y.label;
    }, b = (y) => y.description ? `${y.label} ${y.description}` : y.label, S = (y) => {
      const N = a.value[y.key];
      return N === "copied" ? "mdi-check" : N === "failed" ? "mdi-alert-circle-outline" : y.icon;
    };
    return dt(() => {
      L = !0, x(), clearTimeout(g);
    }), (y, N) => (T(), P("div", Eu, [
      V($(Jt), {
        ref_key: "menu",
        ref: o,
        "model-value": u.value,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": v
      }, {
        activator: F(({ props: k }) => [
          I("button", me({ type: "button" }, me(k, $(l)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": u.value }
            ],
            "aria-label": e.label
          }), [
            V($(ye), {
              icon: "mdi-dots-vertical",
              size: "22",
              "aria-hidden": "true"
            })
          ], 16, xu)
        ]),
        default: F(() => [
          I("div", {
            ref_key: "panel",
            ref: d,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: A
          }, [
            (T(!0), P(he, null, _e(m.value, ({ item: k, divider: Q }) => (T(), P(he, {
              key: k.key
            }, [
              Q ? (T(), P("div", Lu)) : q("", !0),
              I("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": k.key,
                "aria-label": b(k),
                class: ae([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": k.danger,
                    [`gs-overflow-menu__item--${$(a)[k.key]}`]: $(a)[k.key]
                  }
                ]),
                onClick: (oe) => Z(oe, k)
              }, [
                S(k) ? (T(), ne($(ye), {
                  key: 0,
                  icon: S(k),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : q("", !0),
                I("span", Cu, [
                  I("span", Au, G(W(k)), 1),
                  k.description ? (T(), P("span", Su, G(k.description), 1)) : q("", !0)
                ])
              ], 10, Nu)
            ], 64))), 128))
          ], 40, Tu)
        ]),
        _: 1
      }, 8, ["model-value"]),
      u.value || f.value ? (T(), P("span", Pu, G(f.value), 1)) : q("", !0)
    ]));
  }
}), Ou = /* @__PURE__ */ se(ku, [["__scopeId", "data-v-f71baf37"]]), Bu = {
  key: 0,
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Iu = { class: "gs-list-item__content" }, Hu = { class: "gs-list-item__heading" }, Ru = { class: "gs-list-item__title" }, Du = /* @__PURE__ */ ee({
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
        V($(Oe), {
          nodes: (r = (i = t.$slots).leading) == null ? void 0 : r.call(i),
          class: "gs-list-item__leading"
        }, {
          default: F(() => [
            e.icon ? (T(), P("span", Bu, [
              V($(ye), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ])) : q("", !0)
          ]),
          _: 1
        }, 8, ["nodes"]),
        I("div", Iu, [
          I("div", Hu, [
            I("span", Ru, [
              ie(t.$slots, "title", {}, () => [
                ge(G(e.title), 1)
              ], !0)
            ]),
            V($(Oe), {
              nodes: (s = (a = t.$slots).tag) == null ? void 0 : s.call(a),
              class: "gs-list-item__tag"
            }, null, 8, ["nodes"])
          ]),
          V($(Oe), {
            nodes: (u = (l = t.$slots).default) == null ? void 0 : u.call(l),
            class: "gs-list-item__meta"
          }, null, 8, ["nodes"])
        ]),
        V($(Oe), {
          nodes: (c = (o = t.$slots).trailing) == null ? void 0 : c.call(o),
          class: "gs-list-item__trailing"
        }, null, 8, ["nodes"])
      ], 2);
    };
  }
}), Mu = /* @__PURE__ */ se(Du, [["__scopeId", "data-v-2a89e932"]]), $u = { class: "gs-preset-input" }, Uu = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Fu = { class: "gs-preset-input__card-content" }, Gu = { class: "gs-preset-input__card-label" }, Vu = { class: "gs-preset-input__card-value" }, ju = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, zu = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, qu = {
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
    const { t: n } = Fe(), i = e, r = R(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = J(!1);
    ct(() => {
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
    return (c, d) => (T(), P("div", $u, [
      I("div", Uu, [
        (T(!0), P(he, null, _e(i.presets, (f, g) => (T(), ne(Yt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === g && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (L) => u(g)
        }, {
          default: F(() => [
            I("div", Fu, [
              I("div", Gu, [
                ge(G(f.label) + " ", 1),
                f.info ? (T(), ne(Si, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : q("", !0)
              ]),
              I("div", Vu, G(i.prefix || "") + G(f.value) + G(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        V(Yt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: o
        }, {
          default: F(() => [
            I("div", ju, [
              I("div", zu, G($(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (T(), P("div", qu, [
        V(Ai, {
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
            fn: F(() => [
              I("strong", null, G(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : q("", !0)
    ]));
  }
}), Xu = /* @__PURE__ */ se(Wu, [["__scopeId", "data-v-bfe067bb"]]), Zu = {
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
    const n = e, i = t, r = R(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, l) => (T(), P("div", {
      class: ae(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: be(r.value)
    }, [
      e.loading ? (T(), P("div", Zu, [
        (T(!0), P(he, null, _e(e.skeletonRowCount, (u) => (T(), ne(lr, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (T(), P(he, { key: 1 }, [
        I("div", Yu, [
          (T(!0), P(he, null, _e(e.columns, (u) => (T(), P("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, G(u.label), 9, Ku))), 128))
        ]),
        (T(!0), P(he, null, _e(e.items, (u) => (T(), ne(Ye(e.rowsClickable ? "button" : "div"), me({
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
    const t = e, n = Kt(), i = Vi(), r = R(() => [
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
    ]), a = R(() => {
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
          I("div", {
            class: ae([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (T(), ne(Ye(e.titleTag), {
              key: 0,
              class: ae(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: F(() => [
                ge(G(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : q("", !0),
            e.description ? (T(), P("p", ec, G(e.description), 1)) : q("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (T(), P("div", tc, [
          ie(s.$slots, "actions", {}, void 0, !0)
        ])) : q("", !0)
      ], 2)) : q("", !0),
      s.$slots.default ? (T(), P("div", nc, [
        ie(s.$slots, "default", {}, void 0, !0)
      ])) : q("", !0),
      s.$slots.footer ? (T(), P("div", ic, [
        ie(s.$slots, "footer", {}, void 0, !0)
      ])) : q("", !0)
    ], 16));
  }
}), ac = /* @__PURE__ */ se(rc, [["__scopeId", "data-v-184a34e0"]]), sc = {
  GsButton: _r,
  GsAlertBar: mr,
  GsFilter: Uo,
  GsMediaCard: mo,
  GsAmountPicker: oo,
  GsSideSheet: Lo,
  GsEmptyState: So,
  GsCopyButton: di,
  GsCodeBlock: js,
  GsColorPicker: Xs,
  GsTabs: zo,
  GsTag: Xo,
  GsSelect: Yo,
  GsDivider: Jo,
  GsInput: Ai,
  GsDateInput: lu,
  RulesMixin: Ci,
  GsActionButton: pu,
  GsActionCard: Yt,
  GsTooltip: Si,
  GsOverflowMenu: Ou,
  GsListItem: Mu,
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
  pu as GsActionButton,
  Yt as GsActionCard,
  mr as GsAlertBar,
  oo as GsAmountPicker,
  _r as GsButton,
  js as GsCodeBlock,
  Xs as GsColorPicker,
  di as GsCopyButton,
  lu as GsDateInput,
  Jo as GsDivider,
  So as GsEmptyState,
  Uo as GsFilter,
  Ai as GsInput,
  ac as GsLayoutCard,
  Mu as GsListItem,
  mo as GsMediaCard,
  Ou as GsOverflowMenu,
  Xu as GsPresetInput,
  Yo as GsSelect,
  Lo as GsSideSheet,
  Qu as GsSimpleTable,
  zo as GsTabs,
  Xo as GsTag,
  Si as GsTooltip,
  Ci as RulesMixin,
  wc as default
};
