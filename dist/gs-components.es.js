import { defineComponent as K, computed as $, openBlock as y, createElementBlock as S, normalizeClass as re, createElementVNode as I, createVNode as W, unref as D, createCommentVNode as j, withDirectives as Si, createBlock as Q, resolveDynamicComponent as Ke, normalizeStyle as _e, withCtx as F, createTextVNode as he, toDisplayString as V, renderSlot as te, inject as On, onMounted as ft, ref as Y, onBeforeMount as ki, onUnmounted as Bn, watch as Te, onBeforeUnmount as Ze, Fragment as J, renderList as ue, mergeProps as pe, withKeys as Ve, withModifiers as Se, createSlots as ht, nextTick as Ie, Comment as Pi, Text as Oi, useId as Bi, useAttrs as Kt, normalizeProps as Ii, guardReactiveProps as Ri, getCurrentInstance as Hi, useSlots as Di } from "vue";
import { VIcon as ye, VProgressCircular as $i, VMenu as Jt, VCard as Mi, VCardText as Ui, VColorPicker as Fi, VTextField as Gi, VInput as Vi, VDialog as ji, VList as zi, VListItem as qi, VBtn as Wi } from "vuetify/components";
import { Ripple as Xi } from "vuetify/directives";
import { VBtn as et } from "vuetify/components/VBtn";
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
    const t = e, n = $(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, r) => (y(), S("div", {
      class: re(n.value),
      role: "alert"
    }, [
      I("div", ir, [
        I("div", rr, [
          I("div", ar, [
            W(D(ye), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          I("div", sr, [
            e.title ? (y(), S("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, or)) : j("", !0),
            I("span", {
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
    return (s, l) => Si((y(), Q(Ke(n.value), {
      class: re(r.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: _e({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: F(() => [
        t.icon && !t.loading ? (y(), Q(D(ye), {
          key: 0,
          class: "icon"
        }, {
          default: F(() => [
            he(V(t.icon), 1)
          ]),
          _: 1
        })) : j("", !0),
        s.$slots.default ? (y(), S("span", dr, [
          te(s.$slots, "default", {}, void 0, !0)
        ])) : j("", !0),
        t.loading ? (y(), Q(D($i), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : j("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Xi, i.value]
    ]);
  }
}), hr = /* @__PURE__ */ ae(fr, [["__scopeId", "data-v-c9c252f8"]]);
var gr = Object.defineProperty, pr = Object.defineProperties, mr = Object.getOwnPropertyDescriptors, ot = Object.getOwnPropertySymbols, Hn = Object.prototype.hasOwnProperty, Dn = Object.prototype.propertyIsEnumerable, on = (e, t, n) => t in e ? gr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ge = (e, t) => {
  for (var n in t || (t = {}))
    Hn.call(t, n) && on(e, n, t[n]);
  if (ot)
    for (var n of ot(t))
      Dn.call(t, n) && on(e, n, t[n]);
  return e;
}, vr = (e, t) => pr(e, mr(t)), $n = (e, t) => {
  var n = {};
  for (var i in e)
    Hn.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && ot)
    for (var i of ot(e))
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
function gt(e) {
  return !!(e && typeof e.then == "function");
}
function nt(e, t) {
  return gt(e) ? Promise.resolve(e).then(t) : t(e);
}
function wt(e, t, n) {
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
function _r(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Mn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function Ee(e) {
  return Mn(e) || [];
}
function yr(e, t) {
  return _r(t) ? Ee(t == null ? void 0 : t[e]) : Ee(t);
}
function Pt(e) {
  return Array.from(new Set(e));
}
function Un(e) {
  return e && e.replace(/\/+$/, "");
}
function wr(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Er = (e, t) => fetch(e, t);
function xr(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Fn = (e = Er) => (t, n) => {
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
        subscribeNs: (d) => (Ee(d).forEach((f) => o.namespaces.add(f)), d === void 0 && o.namespaces.add(n()), c)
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
    const x = Ae(b);
    u.set(x, {
      data: Gn(A),
      version: m
    }), e.onCacheChange.emit(b);
  }
  async function f(b) {
    function A(p) {
      const T = new cn(b, p);
      throw e.onError.emit(T), console.error(T), T;
    }
    const m = t(b);
    if (gt(m)) {
      const p = await m.catch(A);
      if (p !== void 0)
        return p;
    }
    const x = o[Ae(b)];
    if (typeof x == "function")
      try {
        return await x();
      } catch (p) {
        A(p);
      }
    else
      return x;
  }
  async function v(b, A) {
    let m;
    if (A)
      try {
        m = await n(b);
      } catch (x) {
        const p = new cn(b, x, !0);
        e.onError.emit(p), console.warn(p);
      }
    return m || (m = await f(b)), m;
  }
  const E = Object.freeze({
    addStaticData(b) {
      b && (o = Object.assign(Object.assign({}, o), b), Object.entries(b).forEach(([A, m]) => {
        if (typeof m != "function") {
          const x = Xe(A), p = u.get(A);
          (!p || p.version === 0) && d(x, m, 0);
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
      var x;
      for (const p of b)
        for (const T of A) {
          const N = (x = u.get(Ae({ language: T, namespace: p }))) === null || x === void 0 ? void 0 : x.data.get(m);
          if (N != null)
            return [p];
        }
      return Pt(b);
    },
    getTranslationFallback(b, A, m) {
      var x;
      for (const p of b)
        for (const T of A) {
          const N = (x = u.get(Ae({ language: T, namespace: p }))) === null || x === void 0 ? void 0 : x.data.get(m);
          if (N != null)
            return N;
        }
    },
    changeTranslation(b, A, m) {
      var x;
      const p = (x = u.get(Ae(b))) === null || x === void 0 ? void 0 : x.data;
      p == null || p.set(A, m), e.onCacheChange.emit(Object.assign(Object.assign({}, b), { key: A }));
    },
    isFetching(b) {
      if (r())
        return !0;
      if (b === void 0)
        return l.size > 0;
      const A = Ee(b);
      return !!Array.from(l.keys()).find((m) => A.includes(Xe(m).namespace));
    },
    isLoading(b, A) {
      const m = Ee(A);
      return !!(r() || Array.from(l.keys()).find((x) => {
        const p = Xe(x);
        return (!m.length || m.includes(p.namespace)) && !E.exists({
          namespace: p.namespace,
          language: b
        });
      }));
    },
    async loadRecords(b, A) {
      const m = b.map((p) => {
        const T = i(p), N = Ae(T), g = l.get(N);
        if (g)
          return {
            new: !1,
            promise: g,
            keyObject: T,
            cacheKey: N
          };
        const L = v(T, A) || Promise.resolve(void 0);
        return l.set(N, L), {
          new: !0,
          promise: L,
          keyObject: T,
          cacheKey: N
        };
      });
      a.notify(), s.notify();
      const x = await Promise.all(m.map((p) => p.promise));
      return m.forEach((p, T) => {
        const N = l.get(p.cacheKey) !== p.promise;
        if (p.new && !N) {
          l.delete(p.cacheKey);
          const g = x[T];
          g ? E.addRecord(p.keyObject, g) : E.getRecord(p.keyObject) || E.addRecord(p.keyObject, {});
        }
      }), a.notify(), s.notify(), m.map((p) => E.getRecord(p.keyObject));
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
}, Ot = "invalid", Sr = "https://app.tolgee.io", kr = ({ key: e }) => e, Pr = {
  defaultNs: "",
  observerOptions: Ar,
  observerType: "invisible",
  onFormatError: Ot,
  apiUrl: Sr,
  fetch: Fn(),
  onTranslationMissing: kr
}, Bt = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function fn(e, t) {
  const n = Bt(Pr, t == null ? void 0 : t.initialOptions, e);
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
  }, c = async ({ keysAndDefaults: h, target: _ }) => {
    var C;
    const k = h.map(({ key: M, ns: oe, defaultValue: me }) => ({
      key: M,
      defaultValue: me,
      fallbackNamespaces: i(oe),
      namespace: r({ key: M, ns: oe })[0],
      translation: a({
        key: M,
        ns: oe
      })
    }));
    (C = o.ui) === null || C === void 0 || C.handleElementClick(k, _);
  }, d = (h, _) => {
    var C;
    return ((C = o.observer) === null || C === void 0 ? void 0 : C.findPositions(h, _)) || [];
  };
  function f(h) {
    const _ = a({
      key: h.key,
      ns: h.ns
    });
    return z.formatTranslation(Object.assign(Object.assign({}, h), { translation: _, formatEnabled: !0 }));
  }
  function v() {
    return { fetch: t().fetch };
  }
  function E(h) {
    o.observer = h == null ? void 0 : h();
  }
  function b() {
    return !!o.observer;
  }
  function A(h) {
    h && o.formatters.push(h);
  }
  function m(h) {
    o.finalFormatter = h;
  }
  function x(h) {
    u.ui = h;
  }
  function p() {
    return !!u.ui;
  }
  function T(h) {
    o.languageStorage = h;
  }
  function N(h) {
    o.languageDetector = h;
  }
  function g() {
    return wt(l.onError, (h) => new dn("Tolgee: Failed to load language", h), () => {
      var h;
      return (h = o.languageStorage) === null || h === void 0 ? void 0 : h.getLanguage(v());
    });
  }
  function L() {
    if (!o.languageDetector)
      return;
    const h = n();
    return wt(l.onError, (_) => new Nr("Tolgee: Failed to detect language", _), () => {
      var _;
      return (_ = o.languageDetector) === null || _ === void 0 ? void 0 : _.getLanguage(Object.assign({ availableLanguages: h }, v()));
    });
  }
  function O(h) {
    h && o.backends.push(h);
  }
  function H(h) {
    o.devBackend = h;
  }
  function G(h, _) {
    const C = Object.freeze({
      setFinalFormatter: m,
      addFormatter: A,
      setObserver: E,
      hasObserver: b,
      setUi: x,
      hasUi: p,
      setDevBackend: H,
      addBackend: O,
      setLanguageDetector: N,
      setLanguageStorage: T
    });
    _(h, C);
  }
  const z = Object.freeze({
    addPlugin: G,
    findPositions: d,
    run() {
      var h, _;
      const { apiKey: C, apiUrl: k, projectId: M, observerOptions: oe, tagNewKeys: me, filterTag: Pe } = t();
      o.ui = (h = u.ui) === null || h === void 0 ? void 0 : h.call(u, {
        apiKey: C,
        apiUrl: k,
        projectId: M,
        highlight: z.highlight,
        changeTranslation: s,
        findPositions: d,
        onPermanentChange: (P) => l.onPermanentChange.emit(P),
        tagNewKeys: me,
        filterTag: Pe
      }), (_ = o.observer) === null || _ === void 0 || _.run({
        mouseHighlight: !0,
        options: oe,
        translate: f,
        onClick: c
      });
    },
    stop() {
      var h;
      o.ui = void 0, (h = o.observer) === null || h === void 0 || h.stop();
    },
    getLanguageStorage() {
      return o.languageStorage;
    },
    getInitialLanguage() {
      const h = n(), _ = g();
      return nt(_, (C) => (!h || h.includes(C)) && C ? C : L());
    },
    setStoredLanguage(h) {
      return wt(l.onError, (_) => new dn("Tolgee: Failed to store language", _), () => {
        var _;
        return (_ = o.languageStorage) === null || _ === void 0 ? void 0 : _.setLanguage(h, v());
      });
    },
    getDevBackend() {
      return o.devBackend;
    },
    getBackendRecord: async ({ language: h, namespace: _ }) => {
      for (const C of o.backends) {
        const k = await C.getRecord(Object.assign({
          language: h,
          namespace: _
        }, v()));
        if (k !== void 0)
          return k;
      }
    },
    getBackendDevRecord: async ({ language: h, namespace: _ }) => {
      var C;
      const { apiKey: k, apiUrl: M, projectId: oe, filterTag: me } = t();
      return (C = o.devBackend) === null || C === void 0 ? void 0 : C.getRecord(Object.assign({
        apiKey: k,
        apiUrl: M,
        projectId: oe,
        language: h,
        namespace: _,
        filterTag: me
      }, v()));
    },
    getLanguageDetector() {
      return o.languageDetector;
    },
    retranslate() {
      var h;
      (h = o.observer) === null || h === void 0 || h.retranslate();
    },
    highlight: (h, _) => {
      var C, k;
      return ((k = (C = o.observer) === null || C === void 0 ? void 0 : C.highlight) === null || k === void 0 ? void 0 : k.call(C, h, _)) || { unhighlight() {
      } };
    },
    unwrap(h) {
      var _;
      return o.observer ? (_ = o.observer) === null || _ === void 0 ? void 0 : _.unwrap(h) : { text: h, keys: [] };
    },
    wrap(h) {
      var _;
      return o.observer ? (_ = o.observer) === null || _ === void 0 ? void 0 : _.wrap(h) : h.translation;
    },
    hasDevBackend() {
      return !!z.getDevBackend();
    },
    formatTranslation(h) {
      var _, { formatEnabled: C } = h, k = Vn(h, ["formatEnabled"]);
      const { key: M, translation: oe, defaultValue: me, noWrap: Pe, params: P, ns: le, orEmpty: ne } = k, ve = oe ?? me;
      let nn = "";
      oe == null && (nn = t().onTranslationMissing(k));
      let be = ve ?? (ne ? "" : nn);
      const Qe = e(), rn = C || !(!((_ = o.observer) === null || _ === void 0) && _.outputNotFormattable), an = (Me) => o.observer && !Pe ? o.observer.wrap({
        key: M,
        translation: Me,
        defaultValue: me,
        params: P,
        ns: le
      }) : Me;
      be = an(be);
      try {
        if (ve && Qe && rn)
          for (const Me of o.formatters)
            be = Me.format({
              translation: be,
              language: Qe,
              params: P
            });
        o.finalFormatter && ve && Qe && rn && (be = o.finalFormatter.format({
          translation: be,
          language: Qe,
          params: P
        }));
      } catch (Me) {
        console.error(Me);
        const Ai = wr(Me) || Ot, yt = t().onFormatError, sn = typeof yt;
        sn === "string" ? be = yt : sn === "function" ? be = yt(Ai, k) : be = Ot, be = an(be);
      }
      return be;
    }
  });
  return z;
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
      Ee(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 ? i.activeNamespaces.set(u, o + 1) : i.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(s) {
      Ee(s).forEach((u) => {
        const o = i.activeNamespaces.get(u);
        o !== void 0 && o > 1 ? i.activeNamespaces.set(u, o - 1) : i.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return Pt([
        ...i.initialOptions.ns || [i.initialOptions.defaultNs],
        ...Ee(i.initialOptions.fallbackNs),
        ...i.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(s) {
      const l = s || a.getLanguage();
      return l ? Pt([
        l,
        ...yr(l, i.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return Ee(i.initialOptions.fallbackNs);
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
const lt = (e, ...t) => {
  let n = {}, i;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], i = t[1]) : typeof t[0] == "object" && (i = t[0])), i && (n = Object.assign(Object.assign({}, Ir(i)), n)), n;
};
function Rr({ options: e }) {
  const t = Cr(u, o), n = hn(!1, () => s.isFetching(), t.onFetchingChange.emit), i = hn(!1, () => N.isLoading(), t.onLoadingChange.emit), r = Br(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Or(r.getLanguage, r.getInitialOptions, r.getAvailableLanguages, c, A, m, f, t), s = Lr(t, a.getBackendRecord, a.getBackendDevRecord, r.withDefaultNs, r.isInitialLoading, n, i);
  e && v(e);
  let l;
  t.onUpdate.listen(() => {
    r.isRunning() && a.retranslate();
  });
  function u() {
    return r.getFallbackNs();
  }
  function o(g) {
    return r.getDefaultNs(g);
  }
  function c(g) {
    return [...Ee(o(g)), ...u()];
  }
  function d(g) {
    return [
      ...Ee(g ?? o()),
      ...r.getRequiredNamespaces()
    ];
  }
  function f(g, L, O) {
    const H = r.withDefaultNs(g), G = s.getTranslation(H, L);
    return s.changeTranslation(H, L, O), {
      revert() {
        s.changeTranslation(H, L, G);
      }
    };
  }
  function v(g) {
    r.init(g), s.addStaticData(r.getInitialOptions().staticData);
  }
  function E(g, L) {
    const O = r.getFallbackLangs(g), H = d(L), G = [];
    return O.forEach((z) => {
      H.forEach((h) => {
        s.exists({ language: z, namespace: h }, !0) || G.push({ language: z, namespace: h });
      });
    }), G;
  }
  function b(g, L) {
    const O = E(g, L);
    if (O.length)
      return nt(N.loadRecords(O), () => {
      });
  }
  function A({ key: g, ns: L }) {
    const O = r.getFallbackLangs(), H = c(L ?? void 0);
    return s.getTranslationNs(H, O, g);
  }
  function m({ key: g, ns: L, language: O }) {
    const H = c(L ?? void 0), G = r.getFallbackLangs(O);
    return s.getTranslationFallback(H, G, g);
  }
  function x() {
    const g = nt(p(), () => b());
    if (gt(g))
      return r.setInitialLoading(!0), n.notify(), i.notify(), Promise.resolve(g).then(() => {
        r.setInitialLoading(!1), n.notify(), i.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function p() {
    if (r.getLanguage())
      return;
    const L = a.getInitialLanguage();
    return nt(L, (O) => {
      const H = O || r.getInitialOptions().defaultLanguage;
      H && r.setLanguage(H);
    });
  }
  function T() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !r.getAvailableLanguages())
      throw new Error(un("availableLanguages"));
    if (!r.getLanguage() && !r.getInitialOptions().defaultLanguage)
      throw new Error(un(["defaultLanguage", "language"]));
  }
  const N = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), r), a), s), {
    init: v,
    getTranslation: m,
    changeTranslation: f,
    getTranslationNs: A,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: E,
    async changeLanguage(g) {
      r.getPendingLanguage() === g && r.getLanguage() === g || (r.setPendingLanguage(g), r.isRunning() && await b(g), g === r.getPendingLanguage() && (r.setLanguage(g), await a.setStoredLanguage(g)));
    },
    async addActiveNs(g, L) {
      L || r.addActiveNs(g), r.isRunning() && await b(void 0, g);
    },
    loadRecords(g) {
      return s.loadRecords(g, N.isDev());
    },
    async loadRecord(g) {
      return (await N.loadRecords([g]))[0];
    },
    isLoading(g) {
      return s.isLoading(r.getLanguage(), g);
    },
    isLoaded(g) {
      const L = r.getLanguage();
      if (!L)
        return !1;
      const O = r.getFallbackLangs(L), H = d(g), G = [];
      return O.forEach((z) => {
        H.forEach((h) => {
          s.exists({ language: z, namespace: h }) || G.push({ language: z, namespace: h });
        });
      }), G.length === 0;
    },
    t: (...g) => {
      const L = lt(...g), O = m(L);
      return a.formatTranslation(Object.assign(Object.assign({}, L), { translation: O }));
    },
    isDev() {
      return !!(r.getInitialOptions().apiKey && r.getInitialOptions().apiUrl);
    },
    run() {
      return T(), r.isRunning() || (r.setRunning(!0), a.run(), l = x()), Promise.resolve(l);
    },
    stop() {
      r.isRunning() && (a.stop(), r.setRunning(!1));
    }
  }));
  return N;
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
      return e.options = Bt(e.options, n), t;
    },
    init(n) {
      const i = Hr(Bt(e.options, n));
      return e.plugins.forEach(i.addPlugin), i;
    }
  });
  return t;
}, jn = 0, It = 1, $r = 2;
let Mr = class extends Error {
  constructor(t, n, i) {
    let r, a = "";
    t === jn ? r = "Empty parameter" : t === It ? (r = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : r = "Unexpected end", super(`Tolgee parser: ${r} at ${n} in "${i}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function gn(e) {
  return /\s/.test(e);
}
const Oe = 0, Rt = 1, it = 2, Et = 3, xt = 4, Ur = /* @__PURE__ */ new Set([
  it,
  Rt,
  Oe
]), Ht = "'", Fr = /* @__PURE__ */ new Set(["{", "}", Ht]), Gr = (e) => /[0-9a-zA-Z_]/.test(e);
function Vr(e) {
  let t = Oe, n = "", i = "", r = "";
  const a = [], s = [];
  let l = 0;
  function u(f) {
    throw new Mr(f, l, e);
  }
  const o = () => {
    a.push(n), n = "";
  }, c = () => {
    Gr(r) || u(It), i += r;
  }, d = () => {
    i === "" && u(jn), s.push(i), i = "";
  };
  for (l = 0; l < e.length; l++)
    switch (r = e[l], t) {
      case Oe:
        r === Ht ? (n += r, t = Rt) : r === "{" ? (o(), t = Et) : (n += r, t = Oe);
        break;
      case Rt:
        Fr.has(r) ? (n = n.slice(0, -1) + r, t = it) : (n += r, t = Oe);
        break;
      case it:
        r === Ht ? t = Oe : (n += r, t = it);
        break;
      case Et:
        r === "}" ? (d(), t = Oe) : gn(r) ? i !== "" && (d(), t = xt) : (c(), t = Et);
        break;
      case xt:
        r == "}" ? t = Oe : gn(r) ? t = xt : u(It);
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
var Tt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, pn = {};
(function(e) {
  function t(m, x) {
    var p;
    return m instanceof Buffer ? p = m : p = Buffer.from(m.buffer, m.byteOffset, m.byteLength), p.toString(x);
  }
  var n = function(m) {
    return Buffer.from(m);
  };
  function i(m) {
    for (var x = 0, p = Math.min(256 * 256, m.length + 1), T = new Uint16Array(p), N = [], g = 0; ; ) {
      var L = x < m.length;
      if (!L || g >= p - 1) {
        var O = T.subarray(0, g), H = O;
        if (N.push(String.fromCharCode.apply(null, H)), !L)
          return N.join("");
        m = m.subarray(x), x = 0, g = 0;
      }
      var G = m[x++];
      if ((G & 128) === 0)
        T[g++] = G;
      else if ((G & 224) === 192) {
        var z = m[x++] & 63;
        T[g++] = (G & 31) << 6 | z;
      } else if ((G & 240) === 224) {
        var z = m[x++] & 63, h = m[x++] & 63;
        T[g++] = (G & 31) << 12 | z << 6 | h;
      } else if ((G & 248) === 240) {
        var z = m[x++] & 63, h = m[x++] & 63, _ = m[x++] & 63, C = (G & 7) << 18 | z << 12 | h << 6 | _;
        C > 65535 && (C -= 65536, T[g++] = C >>> 10 & 1023 | 55296, C = 56320 | C & 1023), T[g++] = C;
      }
    }
  }
  function r(m) {
    for (var x = 0, p = m.length, T = 0, N = Math.max(32, p + (p >>> 1) + 7), g = new Uint8Array(N >>> 3 << 3); x < p; ) {
      var L = m.charCodeAt(x++);
      if (L >= 55296 && L <= 56319) {
        if (x < p) {
          var O = m.charCodeAt(x);
          (O & 64512) === 56320 && (++x, L = ((L & 1023) << 10) + (O & 1023) + 65536);
        }
        if (L >= 55296 && L <= 56319)
          continue;
      }
      if (T + 4 > g.length) {
        N += 8, N *= 1 + x / m.length * 2, N = N >>> 3 << 3;
        var H = new Uint8Array(N);
        H.set(g), g = H;
      }
      if ((L & 4294967168) === 0) {
        g[T++] = L;
        continue;
      } else if ((L & 4294965248) === 0)
        g[T++] = L >>> 6 & 31 | 192;
      else if ((L & 4294901760) === 0)
        g[T++] = L >>> 12 & 15 | 224, g[T++] = L >>> 6 & 63 | 128;
      else if ((L & 4292870144) === 0)
        g[T++] = L >>> 18 & 7 | 240, g[T++] = L >>> 12 & 63 | 128, g[T++] = L >>> 6 & 63 | 128;
      else
        continue;
      g[T++] = L & 63 | 128;
    }
    return g.slice ? g.slice(0, T) : g.subarray(0, T);
  }
  var a = "Failed to ", s = function(m, x, p) {
    if (m)
      throw new Error("".concat(a).concat(x, ": the '").concat(p, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : r;
  function o() {
    this.encoding = "utf-8";
  }
  o.prototype.encode = function(m, x) {
    return s(x && x.stream, "encode", "stream"), u(m);
  };
  function c(m) {
    var x;
    try {
      var p = new Blob([m], { type: "text/plain;charset=UTF-8" });
      x = URL.createObjectURL(p);
      var T = new XMLHttpRequest();
      return T.open("GET", x, !1), T.send(), T.responseText;
    } finally {
      x && URL.revokeObjectURL(x);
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
  function A(m, x) {
    s(x && x.fatal, E, "fatal"), m = m || "utf-8";
    var p;
    if (l ? p = Buffer.isEncoding(m) : p = f.indexOf(m.toLowerCase()) !== -1, !p)
      throw new RangeError("".concat(b, " encoding label provided ('").concat(m, "') is invalid."));
    this.encoding = m, this.fatal = !1, this.ignoreBOM = !1;
  }
  A.prototype.decode = function(m, x) {
    s(x && x.stream, "decode", "stream");
    var p;
    return m instanceof Uint8Array ? p = m : m.buffer instanceof ArrayBuffer ? p = new Uint8Array(m.buffer) : p = new Uint8Array(m), v(p, this.encoding);
  }, e.TextEncoder = e.TextEncoder || o, e.TextDecoder = e.TextDecoder || A;
})(typeof window < "u" ? window : Tt);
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
let Ct = null;
function na(e) {
  return Ct || (Ct = ta(
    `${ea}/@tolgee/web@${e}/dist/${Kr}`
  ).then(() => window[Jr][Qr])), Ct;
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
    const c = e(t, Ge({ signal: l.signal }, s));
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
  const t = vr(Ge(Ge({}, bn), e), {
    headers: Ge(Ge({}, bn.headers), e == null ? void 0 : e.headers)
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
        const v = await sa(d, f, s, Ge({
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
    ft(() => {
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
  const t = Mn(e), n = On("tolgeeContext"), i = $(() => n.value.tolgee);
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
const Fe = (e) => {
  const { t, isLoading: n } = Xn(e);
  return { t: $(() => (...r) => {
    const a = lt(...r);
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
        const u = lt(...l);
        return n.t(Object.assign({}, u));
      } }), s = () => Object.assign(Object.assign({}, r.value.tolgee), { t: (...l) => {
        const u = lt(...l);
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
    const n = e, i = t, { t: r } = Fe(), a = Y("idle");
    let s, l = !1;
    const u = $(() => n.disabled || n.text === ""), o = $(() => !n.label), c = $(() => ({
      idle: n.label || r.value("copy"),
      copied: r.value("copied"),
      failed: r.value("copy_failed")
    })), d = $(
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
    return Ze(() => {
      l = !0, clearTimeout(s);
    }), (E, b) => (y(), S("button", {
      type: "button",
      class: re([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": o.value }
      ]),
      disabled: u.value,
      "aria-label": o.value ? D(r)("copy") : void 0,
      onClick: v
    }, [
      W(D(ye), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: F(() => [
          he(V(d.value), 1)
        ]),
        _: 1
      }),
      o.value ? j("", !0) : (y(), S("span", pa, [
        (y(!0), S(J, null, ue(c.value, (A, m) => (y(), S("span", {
          key: m,
          class: re([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": m === a.value }
          ])
        }, V(A), 3))), 128))
      ])),
      I("span", ma, V(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, ga));
  }
}), Zn = /* @__PURE__ */ ae(ba, [["__scopeId", "data-v-cca9e044"]]), _a = { class: "gs-code-block__header" }, ya = {
  key: 0,
  class: "gs-code-block__title"
}, wa = { class: "gs-code-block__pre" }, Ea = /* @__PURE__ */ K({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = Fe();
    return (i, r) => (y(), S("div", {
      class: re(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      I("div", _a, [
        t.title ? (y(), S("span", ya, V(t.title), 1)) : j("", !0),
        W(Zn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: D(n)("copy"),
          size: "small",
          onCopied: r[0] || (r[0] = (a) => i.$emit("copied")),
          onError: r[1] || (r[1] = (a) => i.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      I("pre", wa, [
        I("code", null, V(t.code), 1)
      ])
    ], 2));
  }
}), xa = /* @__PURE__ */ ae(Ea, [["__scopeId", "data-v-0e5a9a88"]]), Ta = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Ca = {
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
    const n = e, i = t, { t: r } = Fe(), a = $(() => n.placeholder ?? r.value("select_a_color")), s = $(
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
      var v;
      i("update:modelValue", ""), (v = f.currentTarget.closest(".gs-color-picker")) == null || v.focus();
    }
    return (f, v) => (y(), Q(D(Jt), {
      modelValue: o.value,
      "onUpdate:modelValue": v[3] || (v[3] = (E) => o.value = E),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: F(({ props: E }) => [
        I("div", pe({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, E, {
          onClick: v[1] || (v[1] = Se(() => {
          }, ["stop"])),
          onKeydown: [
            Ve(Se(c, ["prevent"]), ["enter"]),
            Ve(Se(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (y(), S("label", Ca, V(e.label), 1)) : j("", !0),
          W(D(Gi), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": v[0] || (v[0] = (b) => i("update:modelValue", b))
          }, ht({
            prepend: F(() => [
              I("div", {
                style: _e({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: F(() => [
                W(D(ye), {
                  "aria-label": D(r)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Se(d, ["stop"]),
                  onKeydown: [
                    Ve(Se(d, ["prevent", "stop"]), ["enter"]),
                    Ve(Se(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Ta)
      ]),
      default: F(() => [
        W(D(Mi), null, {
          default: F(() => [
            W(D(Ui), { class: "pa-0" }, {
              default: F(() => [
                W(D(Fi), {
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
    const n = e, i = t, { t: r } = Fe(), a = (P) => n.presets.some((le) => le.value === P), s = Y(n.modelValue > 0 && !a(n.modelValue)), l = $(() => n.otherLabel ?? r.value("amount_picker_other")), u = $(() => n.emptyText ?? r.value("amount_picker_empty")), o = $(() => !s.value && n.modelValue > 0), c = $(() => !s.value && n.modelValue <= 0);
    function d(P) {
      return !s.value && P.value === n.modelValue;
    }
    function f(P) {
      if (n.disabled) return;
      H = !0;
      const le = d(P);
      s.value = !1, N = !1, g = !1, m.value = !1;
      const ne = le ? 0 : P.value;
      i("update:modelValue", ne), ne > 0 && i("select", { source: "preset", value: ne });
    }
    const v = Y(null), E = Y(n.modelValue > 0 ? String(n.modelValue) : ""), b = Y(null), A = (P) => {
      const le = P === "" ? 0 : Number(P);
      return Number.isNaN(le) ? 0 : le;
    }, m = Y(!1);
    function x(P) {
      E.value = P, m.value = !1;
    }
    Te(m, (P, le) => {
      le && !P && Ie(() => {
        var ne;
        return (ne = b.value) == null ? void 0 : ne.validate();
      });
    });
    const p = $(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !m.value || r.value("amount_picker_unreadable"),
        (P) => P >= n.min || r.value("rules.min_value", { limit: n.min }),
        ...n.rules,
        (P) => n.max === void 0 || P <= n.max || r.value("rules.max_value", { limit: n.max })
      ]
    ), T = $(() => A(E.value));
    let N = !1, g = !1, L = !1, O = !1, H = !1;
    Te(
      () => n.modelValue,
      (P) => {
        if (s.value && document.activeElement === v.value) {
          N || (L = !0);
          return;
        }
        G(P);
      }
    );
    function G(P) {
      N = !1, g = !1, L = !1, m.value = !1, s.value = P > 0 && !a(P), A(E.value) !== P && x(P > 0 ? String(P) : "");
    }
    Te(
      () => n.presets.map((P) => P.value).join(","),
      () => {
        const P = n.modelValue;
        P <= 0 || g || (s.value = !a(P));
      }
    );
    async function z() {
      var P;
      if (!n.disabled) {
        if (H = !0, N = !1, m.value = !1, s.value) {
          g = !1, s.value = !1, x(""), i("update:modelValue", 0), await Ie(), n.modelValue > 0 && !a(n.modelValue) && (s.value = !0, x(String(n.modelValue)));
          return;
        }
        g = !0, s.value = !0, await Ie(), (P = v.value) == null || P.focus();
      }
    }
    function h(P) {
      if (n.disabled) return;
      const le = P.target, ne = le.value;
      E.value = ne, N = !0, g = !0, L = !1, m.value = le.validity.badInput, i("update:modelValue", Math.max(A(ne), 0));
    }
    async function _() {
      var ne, ve;
      if (n.disabled || !N) return;
      N = !1;
      const P = n.modelValue;
      if (P <= 0) return void await ((ne = b.value) == null ? void 0 : ne.validate());
      A(E.value) !== P && (x(String(P)), await Ie());
      const le = await ((ve = b.value) == null ? void 0 : ve.validate());
      le != null && le.length || N || n.modelValue !== P || i("select", { source: "custom", value: P });
    }
    let C = !1;
    function k() {
      O = document.activeElement === v.value, H = !1, C = !1, O && window.addEventListener("pointerup", () => C = !0, { once: !0 });
    }
    function M() {
      if (N) return void _();
      if (L) return G(n.modelValue);
      n.modelValue > 0 && A(E.value) !== n.modelValue && x(String(n.modelValue));
    }
    function oe() {
      if (!O) return M();
      const P = () => setTimeout(() => {
        O = !1, H || M();
      });
      if (C) return void P();
      window.addEventListener("pointerup", P, { once: !0 });
    }
    function me() {
      O = !1;
    }
    function Pe(P) {
      document.activeElement === v.value && P.preventDefault();
    }
    return (P, le) => (y(), S("div", {
      class: re(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || P.$slots["label-aside"] ? (y(), S("div", Aa, [
        e.label ? (y(), S("span", Sa, V(e.label), 1)) : j("", !0),
        te(P.$slots, "label-aside", {}, void 0, !0)
      ])) : j("", !0),
      I("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || D(r)("amount_picker_amount"),
        style: _e({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onPointerdown: k,
        onPointercancel: me
      }, [
        (y(!0), S(J, null, ue(e.presets, (ne) => (y(), S("button", {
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
          I("span", null, V(ne.label), 1),
          te(P.$slots, "option", {
            preset: ne,
            selected: d(ne)
          }, void 0, !0)
        ], 10, Pa))), 128)),
        I("button", {
          type: "button",
          class: re(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": l.value,
          disabled: e.disabled,
          onClick: z
        }, [
          W(D(ye), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          I("span", null, V(l.value), 1)
        ], 10, Oa)
      ], 44, ka),
      o.value && P.$slots.result ? (y(), S("div", Ba, [
        te(P.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : c.value ? (y(), S("div", Ia, [
        te(P.$slots, "empty", {}, () => [
          he(V(u.value), 1)
        ], !0)
      ])) : s.value ? (y(), Q(D(Vi), {
        key: 3,
        ref_key: "field",
        ref: b,
        class: "gs-amount-picker__validator",
        "model-value": T.value,
        rules: p.value,
        "error-messages": m.value ? D(r)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: F(({ messagesId: ne, isValid: ve }) => [
          I("div", Ra, [
            I("input", {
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
              "aria-label": e.inputLabel || e.label || D(r)("amount_picker_amount"),
              "aria-invalid": ve.value === !1 ? !0 : void 0,
              "aria-describedby": ve.value === !1 ? ne.value : void 0,
              onInput: h,
              onKeydown: Ve(Se(_, ["prevent"]), ["enter"]),
              onBlur: oe,
              onWheel: Pe
            }, null, 40, Ha),
            e.unitLabel ? (y(), S("span", Da, V(e.unitLabel), 1)) : j("", !0),
            P.$slots["field-aside"] ? (y(), S("div", $a, [
              te(P.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : j("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : j("", !0)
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
    return (t, n) => (y(), S("article", {
      class: re(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      I("div", {
        class: "gs-media-card__band",
        style: _e({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (y(), S("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, Fa)) : j("", !0),
        I("div", Ga, [
          (y(), Q(Ke(e.titleTag), { class: "gs-media-card__title" }, {
            default: F(() => [
              he(V(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (y(), S("div", Va, [
            te(t.$slots, "title-action", {}, void 0, !0)
          ])) : j("", !0)
        ]),
        t.$slots["media-extra"] ? (y(), S("div", ja, [
          te(t.$slots, "media-extra", {}, void 0, !0)
        ])) : j("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (y(), S("div", za, [
        te(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (y(), S("div", qa, [
          te(t.$slots, "footer", {}, void 0, !0)
        ])) : j("", !0)
      ])) : j("", !0)
    ], 2));
  }
}), Xa = /* @__PURE__ */ ae(Wa, [["__scopeId", "data-v-a78d424a"]]);
function Re(e) {
  return (e ?? []).some((t) => t.type === Pi ? !1 : t.type === Oi ? typeof t.children == "string" && t.children.trim() !== "" : t.type === J ? Re(t.children) : !0);
}
const Ue = (e) => e.nodes ?? [];
Ue.props = ["nodes"];
const Za = { class: "gs-side-sheet__header" }, Ya = { class: "gs-side-sheet__heading" }, Ka = ["id"], Ja = ["aria-label"], Qa = { class: "gs-side-sheet__body" }, es = {
  key: 0,
  class: "gs-side-sheet__footer"
}, ts = 1e3;
let Dt = null, $t = 0;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  (e) => {
    const t = e.target instanceof Element ? e.target : null;
    Dt = (t == null ? void 0 : t.closest('button, a[href], [tabindex], [role="button"]')) ?? null, $t = Date.now();
  },
  !0
), document.addEventListener("pointerup", () => $t = Date.now(), !0));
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
      (g) => {
        g && (i.value = !0, r.value = !1);
      }
    );
    const a = t, { t: s } = Fe(), l = Bi(), u = Kt(), o = Y(null), c = () => ["gs-side-sheet", u.class, u.contentClass, u["content-class"]], d = (g) => g === "role" || g.startsWith("aria-"), f = () => Object.fromEntries(Object.entries(u).filter(([g]) => d(g))), v = () => {
      const g = ["class", "contentClass", "content-class"], L = Object.entries(u).filter(([O]) => !g.includes(O) && !d(O));
      return pe(Object.fromEntries(L), { onKeydown: m });
    };
    let E = null;
    function b() {
      n.modelValue && (a("update:modelValue", !1), a("close"));
    }
    function A(g) {
      g || b();
    }
    function m(g) {
      g.key === "Escape" && (g.isComposing || g.keyCode === 229 || g.defaultPrevented) && g.stopPropagation();
    }
    function x() {
      const g = document.activeElement, L = Date.now() - $t < ts ? Dt : null, O = !g || g === document.body ? L : g;
      if (Dt = null, !(O instanceof HTMLElement) || !O.isConnected) return null;
      const H = O.closest(".v-overlay"), G = H != null && H.classList.contains("v-menu") ? H.id : "";
      return (G ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (h) => h.getAttribute("aria-controls") === G
      ) : void 0) ?? O;
    }
    function p(g) {
      if (typeof g.checkVisibility == "function" && !g.checkVisibility()) return !1;
      for (let L = g; L; L = L.parentElement)
        if (getComputedStyle(L).display === "none") return !1;
      return !0;
    }
    function T() {
      var H, G;
      const g = document.activeElement, L = !!(g != null && g.closest(".v-overlay")) && !g.closest(".v-overlay--active"), O = !g || g === document.body || !!((G = (H = o.value) == null ? void 0 : H.contentEl) != null && G.contains(g)) || L;
      E != null && E.isConnected && E !== document.body && p(E) && O && E.focus(), E = null;
    }
    Te(
      () => n.modelValue,
      async (g) => {
        if (g) {
          E = x();
          return;
        }
        await Ie(), T();
      },
      { immediate: !0 }
    ), Ze(() => Ie(T));
    const N = () => {
      r.value = n.keepContent && !n.modelValue, a("afterLeave");
    };
    return (g, L) => (y(), Q(D(ji), pe({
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
      "aria-labelledby": e.title && !e.ariaLabel && !g.$slots.header ? D(l) : void 0,
      "aria-label": e.ariaLabel ?? (g.$slots.header ? e.title : void 0)
    }, f(), {
      "onUpdate:modelValue": A,
      onAfterEnter: L[0] || (L[0] = (O) => a("afterEnter")),
      onAfterLeave: N
    }), {
      default: F(() => {
        var O, H;
        return [
          I("div", Za, [
            I("div", Ya, [
              te(g.$slots, "header", { close: b }, () => [
                e.title ? (y(), S("h2", {
                  key: 0,
                  id: D(l),
                  class: "gs-side-sheet__title"
                }, V(e.title), 9, Ka)) : j("", !0)
              ])
            ]),
            I("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || D(s)("close"),
              onClick: b
            }, [
              W(D(ye), { "aria-hidden": "true" }, {
                default: F(() => [...L[1] || (L[1] = [
                  he("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, Ja)
          ]),
          I("div", Qa, [
            te(g.$slots, "default")
          ]),
          (y(!0), S(J, null, ue([(H = (O = g.$slots).footer) == null ? void 0 : H.call(O)], (G, z) => (y(), S(J, { key: z }, [
            D(Re)(G) ? (y(), S("div", es, [
              W(D(Ue), { nodes: G }, null, 8, ["nodes"])
            ])) : j("", !0)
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
      return y(), S("div", is, [
        (y(!0), S(J, null, ue([(r = (i = t.$slots).illustration) == null ? void 0 : r.call(i)], (l, u) => (y(), S(J, { key: u }, [
          D(Re)(l) ? (y(), S("div", rs, [
            W(D(Ue), { nodes: l }, null, 8, ["nodes"])
          ])) : j("", !0)
        ], 64))), 128)),
        (y(), Q(Ke(e.titleTag), { class: "gs-empty-state__title" }, {
          default: F(() => [
            he(V(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (y(), S("p", as, V(e.text), 1)) : j("", !0),
        (y(!0), S(J, null, ue([(s = (a = t.$slots).actions) == null ? void 0 : s.call(a)], (l, u) => (y(), S(J, { key: u }, [
          D(Re)(l) ? (y(), S("div", ss, [
            W(D(Ue), { nodes: l }, null, 8, ["nodes"])
          ])) : j("", !0)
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
    function r(h, _) {
      if (!h) return;
      const C = typeof h == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(h) : null, k = C ? new Date(+C[1], +C[2] - 1, +C[3]) : new Date(h);
      if (!Number.isNaN(k.getTime()))
        return _ === "start" ? new Date(k.getFullYear(), k.getMonth(), k.getDate()) : new Date(k.getFullYear(), k.getMonth(), k.getDate(), 23, 59, 59, 999);
    }
    const a = $(() => r(n.min, "start")), s = $(() => r(n.max, "end")), l = $(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = $(() => {
      const [h] = l.value, _ = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const C = [];
      for (const k = new Date(h); k <= _; k.setDate(k.getDate() + 1))
        C.push(new Date(k.getFullYear(), k.getMonth(), k.getDate()));
      return C;
    });
    function o() {
      const h = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && h < a.value ? a.value : s.value && h > s.value ? s.value : h;
    }
    const c = Y(o().getMonth()), d = Y(o().getFullYear()), f = Y("days"), v = $(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), E = (/* @__PURE__ */ new Date()).getFullYear(), b = $(() => a.value ?? new Date(E - ds, 0, 1)), A = $(() => s.value ?? new Date(E + fs, 11, 31)), m = $(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), x = $(
      () => !s.value || new Date(d.value, c.value + 1, 1) <= s.value
    );
    function p(h, _) {
      if (!n.allowedDates) return !0;
      for (const C = new Date(h); C <= _; C.setDate(C.getDate() + 1))
        if (n.allowedDates(new Date(C))) return !0;
      return !1;
    }
    const T = (h) => p(new Date(d.value, h, 1), new Date(d.value, h + 1, 0)), N = (h) => p(new Date(h, 0, 1), new Date(h, 11, 31));
    function g(h) {
      f.value = f.value === h ? "days" : h;
    }
    function L(h) {
      const _ = new Date(d.value, c.value + h, 1);
      c.value = _.getMonth(), d.value = _.getFullYear();
    }
    function O(h) {
      c.value = h, f.value = "days";
    }
    function H(h) {
      d.value = h, f.value = "days";
    }
    function G(h) {
      h.stopPropagation();
    }
    function z(h) {
      const _ = [].concat(h).map((k) => new Date(k));
      if (!n.range) {
        _[0] && i("update:modelValue", _[0]);
        return;
      }
      const [C] = l.value;
      if (!_.length && l.value.length === 1 && C) {
        const k = new Date(C.getFullYear(), C.getMonth(), C.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [C, k]);
      } else i("update:modelValue", _);
    }
    return (h, _) => (y(), Q(Qi, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ve(G, ["enter"])
    }, {
      default: F(() => [
        I("div", us, [
          W(et, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: _[0] || (_[0] = (C) => g("months"))
          }, {
            default: F(() => [
              he(V(v.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(et, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: _[1] || (_[1] = (C) => g("years"))
          }, {
            default: F(() => [
              he(V(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Ji),
          I("div", {
            class: re(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            W(et, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !m.value,
              onClick: _[2] || (_[2] = (C) => L(-1))
            }, null, 8, ["disabled"]),
            W(et, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !x.value,
              onClick: _[3] || (_[3] = (C) => L(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        I("div", cs, [
          f.value === "months" ? (y(), Q(Zi, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: s.value,
            "allowed-months": T,
            color: "green",
            "onUpdate:modelValue": O
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (y(), Q(Yi, {
            key: 1,
            "model-value": d.value,
            min: b.value,
            max: A.value,
            "allowed-years": N,
            color: "green",
            "onUpdate:modelValue": H
          }, null, 8, ["model-value", "min", "max"])) : (y(), Q(Ki, {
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
            "onUpdate:month": _[4] || (_[4] = (C) => c.value = C),
            "onUpdate:year": _[5] || (_[5] = (C) => d.value = C)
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
    function r(p, T) {
      if (p.date) return c(p, T.currentTarget);
      p.value !== n.modelValue && i("update:modelValue", p.value);
    }
    const a = Y(null), s = Y(), l = Y(null), u = $(() => n.categories.some((p) => p.date)), o = $({
      get: () => !!a.value,
      set: (p) => {
        p || (a.value = null);
      }
    });
    function c(p, T) {
      s.value = T, l.value = p.value === n.modelValue ? n.date : null, a.value = p;
    }
    Te(a, (p, T) => {
      var N, g;
      p || !T || (N = document.activeElement) != null && N.closest(".gs-filter__calendar") && ((g = s.value) == null || g.focus({ preventScroll: !0 }));
    });
    function d(p) {
      const T = a.value;
      !T || !p || (l.value = p, !(T.date === "range" && (!Array.isArray(p) || p.length < 2)) && (i("update:date", p), T.value !== n.modelValue && i("update:modelValue", T.value), a.value = null));
    }
    const f = $(
      () => n.categories.length ? n.categories : [1, 2, 3].map((p) => ({ title: "", value: `placeholder-${p}` }))
    ), v = Y(null), E = Y(!1), b = Y(!1);
    function A() {
      const p = v.value;
      p && (E.value = p.scrollLeft > 1, b.value = p.scrollLeft + p.clientWidth < p.scrollWidth - 1);
    }
    function m(p) {
      var O, H;
      const T = v.value, N = T == null ? void 0 : T.querySelector(".gs-filter__option--active");
      if (!T || !N) return;
      const g = N.offsetLeft, L = g + N.offsetWidth;
      g < T.scrollLeft ? (O = T.scrollTo) == null || O.call(T, { left: g - _n, behavior: p }) : L > T.scrollLeft + T.clientWidth && ((H = T.scrollTo) == null || H.call(T, { left: L + _n - T.clientWidth, behavior: p }));
    }
    let x;
    return ft(() => {
      m("auto"), A(), typeof ResizeObserver < "u" && v.value && (x = new ResizeObserver(A), x.observe(v.value));
    }), Ze(() => x == null ? void 0 : x.disconnect()), Te(
      () => n.modelValue,
      () => m("smooth"),
      { flush: "post" }
    ), Te(() => n.categories, A, { flush: "post" }), Te(
      () => n.loading,
      () => {
        m("auto"), A();
      },
      { flush: "post" }
    ), (p, T) => (y(), S("div", {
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
      e.loading ? (y(!0), S(J, { key: 0 }, ue(f.value, (N) => (y(), S("span", {
        key: N.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        te(p.$slots, "icon", {
          category: N,
          active: !1
        }, void 0, !0),
        I("span", ps, V(N.title), 1)
      ]))), 128)) : (y(!0), S(J, { key: 1 }, ue(e.categories, (N) => {
        var g;
        return y(), S("button", {
          key: N.value,
          type: "button",
          class: re([
            "gs-filter__option",
            { "gs-filter__option--active": N.value === e.modelValue }
          ]),
          style: _e(
            N.activeColor ? { "--gs-filter-active-bg": N.activeColor } : void 0
          ),
          disabled: N.disabled,
          "aria-pressed": N.value === e.modelValue,
          "aria-haspopup": N.date ? "dialog" : void 0,
          "aria-expanded": N.date ? ((g = a.value) == null ? void 0 : g.value) === N.value : void 0,
          onClick: (L) => r(N, L)
        }, [
          te(p.$slots, "icon", {
            category: N,
            active: N.value === e.modelValue
          }, () => [
            N.date ? (y(), Q(Qt, {
              key: 0,
              icon: N.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : j("", !0)
          ], !0),
          I("span", vs, V(N.title), 1)
        ], 14, ms);
      }), 128)),
      u.value ? (y(), Q(In, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": T[0] || (T[0] = (N) => o.value = N),
        target: s.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: F(() => {
          var N;
          return [
            W(Yn, {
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
      }, 8, ["modelValue", "target"])) : j("", !0)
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
}), ws = { class: "gs-tabs" }, Es = ["disabled", "onClick"];
function xs(e, t, n, i, r, a) {
  return y(), S("div", ws, [
    (y(!0), S(J, null, ue(e.tabs, (s, l) => (y(), S("button", {
      key: l,
      class: re(["gs-tab", { active: e.modelValue === s.value }]),
      disabled: s.disabled,
      onClick: (u) => e.selectTab(s)
    }, V(s.label), 11, Es))), 128))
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
    return (a, s) => (y(), S("div", {
      style: _e({
        backgroundColor: `${r.value}`,
        gap: e.label ? e.pill ? "6px" : "4px" : "0"
      }),
      class: re(["gs-tag", { "gs-tag--pill": e.pill, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (y(), Q(Qt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: _e({ color: i.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (y(), S("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Cs)) : j("", !0),
      I("span", {
        style: _e({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, V(e.label), 5)
    ], 6));
  }
}), Ls = /* @__PURE__ */ ae(Ns, [["__scopeId", "data-v-93a54009"]]), As = /* @__PURE__ */ K({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (y(), Q(er, pe({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ht({ _: 2 }, [
      ue(t.$slots, (i, r) => ({
        name: r,
        fn: F((a) => [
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
    return (i, r) => (y(), S("hr", {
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
var je = 9e15, $e = 1e9, Mt = "0123456789abcdef", ut = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ct = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ut = {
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
}, Kn, ke, U = !0, pt = "[DecimalError] ", De = pt + "Invalid argument: ", Jn = pt + "Precision limit exceeded", Qn = pt + "crypto unavailable", ei = "[object Decimal]", de = Math.floor, se = Math.pow, Os = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Bs = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Is = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, ti = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, xe = 1e7, R = 7, Rs = 9007199254740991, Hs = ut.length - 1, Ft = ct.length - 1, w = { toStringTag: ei };
w.absoluteValue = w.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), B(e);
};
w.ceil = function() {
  return B(new this.constructor(this), this.e + 1, 2);
};
w.clampedTo = w.clamp = function(e, t) {
  var n, i = this, r = i.constructor;
  if (e = new r(e), t = new r(t), !e.s || !t.s) return new r(NaN);
  if (e.gt(t)) throw Error(De + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new r(i);
};
w.comparedTo = w.cmp = function(e) {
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
w.cosine = w.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + R, i.rounding = 1, n = Ds(i, si(i, n)), i.precision = e, i.rounding = t, B(ke == 2 || ke == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
w.cubeRoot = w.cbrt = function() {
  var e, t, n, i, r, a, s, l, u, o, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (U = !1, a = c.s * se(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = ce(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = se(n, 1 / 3), e = de((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(a.toString()), s = (e = d.precision) + 3; ; )
    if (l = i, u = l.times(l).times(l), o = u.plus(c), i = ee(o.plus(c).times(l), o.plus(u), s + 2, 1), ce(l.d).slice(0, s) === (n = ce(i.d)).slice(0, s))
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
w.decimalPlaces = w.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - de(this.e / R)) * R, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
w.dividedBy = w.div = function(e) {
  return ee(this, new this.constructor(e));
};
w.dividedToIntegerBy = w.divToInt = function(e) {
  var t = this, n = t.constructor;
  return B(ee(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
w.equals = w.eq = function(e) {
  return this.cmp(e) === 0;
};
w.floor = function() {
  return B(new this.constructor(this), this.e + 1, 3);
};
w.greaterThan = w.gt = function(e) {
  return this.cmp(e) > 0;
};
w.greaterThanOrEqualTo = w.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
w.hyperbolicCosine = w.cosh = function() {
  var e, t, n, i, r, a = this, s = a.constructor, l = new s(1);
  if (!a.isFinite()) return new s(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = s.precision, i = s.rounding, s.precision = n + Math.max(a.e, a.sd()) + 4, s.rounding = 1, r = a.d.length, r < 32 ? (e = Math.ceil(r / 3), t = (1 / vt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = ze(s, 1, a.times(t), new s(1), !0);
  for (var u, o = e, c = new s(8); o--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return B(a, s.precision = n, s.rounding = i, !0);
};
w.hyperbolicSine = w.sinh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  if (!r.isFinite() || r.isZero()) return new a(r);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(r.e, r.sd()) + 4, a.rounding = 1, i = r.d.length, i < 3)
    r = ze(a, 2, r, r, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, r = r.times(1 / vt(5, e)), r = ze(a, 2, r, r, !0);
    for (var s, l = new a(5), u = new a(16), o = new a(20); e--; )
      s = r.times(r), r = r.times(l.plus(s.times(u.times(s).plus(o))));
  }
  return a.precision = t, a.rounding = n, B(r, t, n, !0);
};
w.hyperbolicTangent = w.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, ee(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
w.inverseCosine = w.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, r = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? Ce(t, i, r) : new t(0) : new t(NaN) : e.isZero() ? Ce(t, i + 4, r).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = r, e.times(2));
};
w.inverseHyperbolicCosine = w.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, U = !1, n = n.times(n).minus(1).sqrt().plus(n), U = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
w.inverseHyperbolicSine = w.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, U = !1, n = n.times(n).plus(1).sqrt().plus(n), U = !0, i.precision = e, i.rounding = t, n.ln());
};
w.inverseHyperbolicTangent = w.atanh = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new a(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = a.precision, t = a.rounding, i = r.sd(), Math.max(i, e) < 2 * -r.e - 1 ? B(new a(r), e, t, !0) : (a.precision = n = i - r.e, r = ee(r.plus(1), new a(1).minus(r), n + e, 1), a.precision = e + 4, a.rounding = 1, r = r.ln(), a.precision = e, a.rounding = t, r.times(0.5))) : new a(NaN);
};
w.inverseSine = w.asin = function() {
  var e, t, n, i, r = this, a = r.constructor;
  return r.isZero() ? new a(r) : (t = r.abs().cmp(1), n = a.precision, i = a.rounding, t !== -1 ? t === 0 ? (e = Ce(a, n + 4, i).times(0.5), e.s = r.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, r = r.div(new a(1).minus(r.times(r)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = i, r.times(2)));
};
w.inverseTangent = w.atan = function() {
  var e, t, n, i, r, a, s, l, u, o = this, c = o.constructor, d = c.precision, f = c.rounding;
  if (o.isFinite()) {
    if (o.isZero())
      return new c(o);
    if (o.abs().eq(1) && d + 4 <= Ft)
      return s = Ce(c, d + 4, f).times(0.25), s.s = o.s, s;
  } else {
    if (!o.s) return new c(NaN);
    if (d + 4 <= Ft)
      return s = Ce(c, d + 4, f).times(0.5), s.s = o.s, s;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / R + 2 | 0), e = n; e; --e) o = o.div(o.times(o).plus(1).sqrt().plus(1));
  for (U = !1, t = Math.ceil(l / R), i = 1, u = o.times(o), s = new c(o), r = o; e !== -1; )
    if (r = r.times(u), a = s.minus(r.div(i += 2)), r = r.times(u), s = a.plus(r.div(i += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === a.d[e] && e--; ) ;
  return n && (s = s.times(2 << n - 1)), U = !0, B(s, c.precision = d, c.rounding = f, !0);
};
w.isFinite = function() {
  return !!this.d;
};
w.isInteger = w.isInt = function() {
  return !!this.d && de(this.e / R) > this.d.length - 2;
};
w.isNaN = function() {
  return !this.s;
};
w.isNegative = w.isNeg = function() {
  return this.s < 0;
};
w.isPositive = w.isPos = function() {
  return this.s > 0;
};
w.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
w.lessThan = w.lt = function(e) {
  return this.cmp(e) < 0;
};
w.lessThanOrEqualTo = w.lte = function(e) {
  return this.cmp(e) < 1;
};
w.logarithm = w.log = function(e) {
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
  if (U = !1, l = d + v, s = He(o, l), i = t ? dt(c, l + 10) : He(e, l), u = ee(s, i, l, 1), Ye(u.d, r = d, f))
    do
      if (l += 10, s = He(o, l), i = t ? dt(c, l + 10) : He(e, l), u = ee(s, i, l, 1), !a) {
        +ce(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = B(u, d + 1, 0));
        break;
      }
    while (Ye(u.d, r += 10, f));
  return U = !0, B(u, d, f);
};
w.minus = w.sub = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, v = this, E = v.constructor;
  if (e = new E(e), !v.d || !e.d)
    return !v.s || !e.s ? e = new E(NaN) : v.d ? e.s = -e.s : e = new E(e.d || v.s !== e.s ? v : NaN), e;
  if (v.s != e.s)
    return e.s = -e.s, v.plus(e);
  if (o = v.d, f = e.d, l = E.precision, u = E.rounding, !o[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (o[0]) e = new E(v);
    else return new E(u === 3 ? -0 : 0);
    return U ? B(e, l, u) : e;
  }
  if (n = de(e.e / R), c = de(v.e / R), o = o.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = o, a = -a, s = f.length) : (t = f, n = c, s = o.length), i = Math.max(Math.ceil(l / R), s) + 2, a > i && (a = i, t.length = 1), t.reverse(), i = a; i--; ) t.push(0);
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
  return o[0] ? (e.d = o, e.e = mt(o, n), U ? B(e, l, u) : e) : new E(u === 3 ? -0 : 0);
};
w.modulo = w.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? B(new i(n), i.precision, i.rounding) : (U = !1, i.modulo == 9 ? (t = ee(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = ee(n, e, 0, i.modulo, 1), t = t.times(e), U = !0, n.minus(t));
};
w.naturalExponential = w.exp = function() {
  return Gt(this);
};
w.naturalLogarithm = w.ln = function() {
  return He(this);
};
w.negated = w.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, B(e);
};
w.plus = w.add = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (o = d.d, c = e.d, l = f.precision, u = f.rounding, !o[0] || !c[0])
    return c[0] || (e = new f(d)), U ? B(e, l, u) : e;
  if (a = de(d.e / R), i = de(e.e / R), o = o.slice(), r = a - i, r) {
    for (r < 0 ? (n = o, r = -r, s = c.length) : (n = c, i = a, s = o.length), a = Math.ceil(l / R), s = a > s ? a + 1 : s + 1, r > s && (r = s, n.length = 1), n.reverse(); r--; ) n.push(0);
    n.reverse();
  }
  for (s = o.length, r = c.length, s - r < 0 && (r = s, n = c, c = o, o = n), t = 0; r; )
    t = (o[--r] = o[r] + c[r] + t) / xe | 0, o[r] %= xe;
  for (t && (o.unshift(t), ++i), s = o.length; o[--s] == 0; ) o.pop();
  return e.d = o, e.e = mt(o, i), U ? B(e, l, u) : e;
};
w.precision = w.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(De + e);
  return n.d ? (t = ni(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
w.round = function() {
  var e = this, t = e.constructor;
  return B(new t(e), e.e + 1, t.rounding);
};
w.sine = w.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + R, i.rounding = 1, n = Ms(i, si(i, n)), i.precision = e, i.rounding = t, B(ke > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
w.squareRoot = w.sqrt = function() {
  var e, t, n, i, r, a, s = this, l = s.d, u = s.e, o = s.s, c = s.constructor;
  if (o !== 1 || !l || !l[0])
    return new c(!o || o < 0 && (!l || l[0]) ? NaN : l ? s : 1 / 0);
  for (U = !1, o = Math.sqrt(+s), o == 0 || o == 1 / 0 ? (t = ce(l), (t.length + u) % 2 == 0 && (t += "0"), o = Math.sqrt(t), u = de((u + 1) / 2) - (u < 0 || u % 2), o == 1 / 0 ? t = "5e" + u : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(o.toString()), n = (u = c.precision) + 3; ; )
    if (a = i, i = a.plus(ee(s, a, n + 2, 1)).times(0.5), ce(a.d).slice(0, n) === (t = ce(i.d)).slice(0, n))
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
w.tangent = w.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = ee(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, B(ke == 2 || ke == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
w.times = w.mul = function(e) {
  var t, n, i, r, a, s, l, u, o, c = this, d = c.constructor, f = c.d, v = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !v || !v[0])
    return new d(!e.s || f && !f[0] && !v || v && !v[0] && !f ? NaN : !f || !v ? e.s / 0 : e.s * 0);
  for (n = de(c.e / R) + de(e.e / R), u = f.length, o = v.length, u < o && (a = f, f = v, v = a, s = u, u = o, o = s), a = [], s = u + o, i = s; i--; ) a.push(0);
  for (i = o; --i >= 0; ) {
    for (t = 0, r = u + i; r > i; )
      l = a[r] + v[i] * f[r - i - 1] + t, a[r--] = l % xe | 0, t = l / xe | 0;
    a[r] = (a[r] + t) % xe | 0;
  }
  for (; !a[--s]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = mt(a, n), U ? B(e, d.precision, d.rounding) : e;
};
w.toBinary = function(e, t) {
  return en(this, 2, e, t);
};
w.toDecimalPlaces = w.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (ge(e, 0, $e), t === void 0 ? t = i.rounding : ge(t, 0, 8), B(n, e + n.e + 1, t));
};
w.toExponential = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, !0) : (ge(e, 0, $e), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = B(new r(i), e + 1, t), n = Ne(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
w.toFixed = function(e, t) {
  var n, i, r = this, a = r.constructor;
  return e === void 0 ? n = Ne(r) : (ge(e, 0, $e), t === void 0 ? t = a.rounding : ge(t, 0, 8), i = B(new a(r), e + r.e + 1, t), n = Ne(i, !1, e + i.e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
w.toFraction = function(e) {
  var t, n, i, r, a, s, l, u, o, c, d, f, v = this, E = v.d, b = v.constructor;
  if (!E) return new b(v);
  if (o = n = new b(1), i = u = new b(0), t = new b(i), a = t.e = ni(E) - v.e - 1, s = a % R, t.d[0] = se(10, s < 0 ? R + s : s), e == null)
    e = a > 0 ? t : o;
  else {
    if (l = new b(e), !l.isInt() || l.lt(o)) throw Error(De + l);
    e = l.gt(t) ? a > 0 ? t : o : l;
  }
  for (U = !1, l = new b(ce(E)), c = b.precision, b.precision = a = E.length * R * 2; d = ee(l, t, 0, 1, 1), r = n.plus(d.times(i)), r.cmp(e) != 1; )
    n = i, i = r, r = o, o = u.plus(d.times(r)), u = r, r = t, t = l.minus(d.times(r)), l = r;
  return r = ee(e.minus(n), i, 0, 1, 1), u = u.plus(r.times(o)), n = n.plus(r.times(i)), u.s = o.s = v.s, f = ee(o, i, a, 1).minus(v).abs().cmp(ee(u, n, a, 1).minus(v).abs()) < 1 ? [o, i] : [u, n], b.precision = c, U = !0, f;
};
w.toHexadecimal = w.toHex = function(e, t) {
  return en(this, 16, e, t);
};
w.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : ge(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (U = !1, n = ee(n, e, 0, t, 1).times(e), U = !0, B(n)) : (e.s = n.s, n = e), n;
};
w.toNumber = function() {
  return +this;
};
w.toOctal = function(e, t) {
  return en(this, 8, e, t);
};
w.toPower = w.pow = function(e) {
  var t, n, i, r, a, s, l = this, u = l.constructor, o = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(se(+l, o));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, a = u.rounding, e.eq(1)) return B(l, i, a);
  if (t = de(e.e / R), t >= e.d.length - 1 && (n = o < 0 ? -o : o) <= Rs)
    return r = ii(u, l, n, i), e.s < 0 ? new u(1).div(r) : B(r, i, a);
  if (s = l.s, s < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = s, l;
  }
  return n = se(+l, o), t = n == 0 || !isFinite(n) ? de(o * (Math.log("0." + ce(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? s / 0 : 0) : (U = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), r = Gt(e.times(He(l, i + n)), i), r.d && (r = B(r, i + 5, 1), Ye(r.d, i, a) && (t = i + 10, r = B(Gt(e.times(He(l, t + n)), t), t + 5, 1), +ce(r.d).slice(i + 1, i + 15) + 1 == 1e14 && (r = B(r, i + 1, 0)))), r.s = s, U = !0, u.rounding = a, B(r, i, a));
};
w.toPrecision = function(e, t) {
  var n, i = this, r = i.constructor;
  return e === void 0 ? n = Ne(i, i.e <= r.toExpNeg || i.e >= r.toExpPos) : (ge(e, 1, $e), t === void 0 ? t = r.rounding : ge(t, 0, 8), i = B(new r(i), e, t), n = Ne(i, e <= i.e || i.e <= r.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
w.toSignificantDigits = w.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (ge(e, 1, $e), t === void 0 ? t = i.rounding : ge(t, 0, 8)), B(new i(n), e, t);
};
w.toString = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
w.truncated = w.trunc = function() {
  return B(new this.constructor(this), this.e + 1, 1);
};
w.valueOf = w.toJSON = function() {
  var e = this, t = e.constructor, n = Ne(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ce(e) {
  var t, n, i, r = e.length - 1, a = "", s = e[0];
  if (r > 0) {
    for (a += s, t = 1; t < r; t++)
      i = e[t] + "", n = R - i.length, n && (a += Be(n)), a += i;
    s = e[t], i = s + "", n = R - i.length, n && (a += Be(n));
  } else if (s === 0)
    return "0";
  for (; s % 10 === 0; ) s /= 10;
  return a + s;
}
function ge(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(De + e);
}
function Ye(e, t, n, i) {
  var r, a, s, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += R, r = 0) : (r = Math.ceil((t + 1) / R), t %= R), a = se(10, R - t), l = e[r] % a | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), s = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : s = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 100 | 0) == se(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[r + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), s = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : s = ((i || n < 4) && l + 1 == a || !i && n > 3 && l + 1 == a / 2) && (e[r + 1] / a / 1e3 | 0) == se(10, t - 3) - 1, s;
}
function rt(e, t, n) {
  for (var i, r = [0], a, s = 0, l = e.length; s < l; ) {
    for (a = r.length; a--; ) r[a] *= t;
    for (r[0] += Mt.indexOf(e.charAt(s++)), i = 0; i < r.length; i++)
      r[i] > n - 1 && (r[i + 1] === void 0 && (r[i + 1] = 0), r[i + 1] += r[i] / n | 0, r[i] %= n);
  }
  return r.reverse();
}
function Ds(e, t) {
  var n, i, r;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), r = (1 / vt(4, n)).toString()) : (n = 16, r = "2.3283064365386962890625e-10"), e.precision += n, t = ze(e, 1, t.times(r), new e(1));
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
    var o, c, d, f, v, E, b, A, m, x, p, T, N, g, L, O, H, G, z, h, _ = i.constructor, C = i.s == r.s ? 1 : -1, k = i.d, M = r.d;
    if (!k || !k[0] || !M || !M[0])
      return new _(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !r.s || (k ? M && k[0] == M[0] : !M) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          k && k[0] == 0 || !M ? C * 0 : C / 0
        )
      );
    for (u ? (v = 1, c = i.e - r.e) : (u = xe, v = R, c = de(i.e / v) - de(r.e / v)), z = M.length, H = k.length, m = new _(C), x = m.d = [], d = 0; M[d] == (k[d] || 0); d++) ;
    if (M[d] > (k[d] || 0) && c--, a == null ? (g = a = _.precision, s = _.rounding) : l ? g = a + (i.e - r.e) + 1 : g = a, g < 0)
      x.push(1), E = !0;
    else {
      if (g = g / v + 2 | 0, d = 0, z == 1) {
        for (f = 0, M = M[0], g++; (d < H || f) && g--; d++)
          L = f * u + (k[d] || 0), x[d] = L / M | 0, f = L % M | 0;
        E = f || d < H;
      } else {
        for (f = u / (M[0] + 1) | 0, f > 1 && (M = e(M, f, u), k = e(k, f, u), z = M.length, H = k.length), O = z, p = k.slice(0, z), T = p.length; T < z; ) p[T++] = 0;
        h = M.slice(), h.unshift(0), G = M[0], M[1] >= u / 2 && ++G;
        do
          f = 0, o = t(M, p, z, T), o < 0 ? (N = p[0], z != T && (N = N * u + (p[1] || 0)), f = N / G | 0, f > 1 ? (f >= u && (f = u - 1), b = e(M, f, u), A = b.length, T = p.length, o = t(b, p, A, T), o == 1 && (f--, n(b, z < A ? h : M, A, u))) : (f == 0 && (o = f = 1), b = M.slice()), A = b.length, A < T && b.unshift(0), n(p, b, T, u), o == -1 && (T = p.length, o = t(M, p, z, T), o < 1 && (f++, n(p, z < T ? h : M, T, u))), T = p.length) : o === 0 && (f++, p = [0]), x[d++] = f, o && p[0] ? p[T++] = k[O] || 0 : (p = [k[O]], T = 1);
        while ((O++ < H || p[0] !== void 0) && g--);
        E = p[0] !== void 0;
      }
      x[0] || x.shift();
    }
    if (v == 1)
      m.e = c, Kn = E;
    else {
      for (d = 1, f = x[0]; f >= 10; f /= 10) d++;
      m.e = d + c * v - 1, B(m, l ? a + m.e + 1 : a, s, E);
    }
    return m;
  };
}();
function B(e, t, n, i) {
  var r, a, s, l, u, o, c, d, f, v = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (r = 1, l = d[0]; l >= 10; l /= 10) r++;
    if (a = t - r, a < 0)
      a += R, s = t, c = d[f = 0], u = c / se(10, r - s - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / R), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, r = 1, a %= R, s = a - R + 1;
      } else
        break e;
    else {
      for (c = l = d[f], r = 1; l >= 10; l /= 10) r++;
      a %= R, s = a - R + r, u = s < 0 ? 0 : c / se(10, r - s - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (s < 0 ? c : c % se(10, r - s - 1)), o = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? s > 0 ? c / se(10, r - s) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, o ? (t -= e.e + 1, d[0] = se(10, (R - t % R) % R), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = se(10, R - a), d[f] = s > 0 ? (c / se(10, r - s) % se(10, s) | 0) * l : 0), o)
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
  return U && (e.e > v.maxE ? (e.d = null, e.e = NaN) : e.e < v.minE && (e.e = 0, e.d = [0])), e;
}
function Ne(e, t, n) {
  if (!e.isFinite()) return ai(e);
  var i, r = e.e, a = ce(e.d), s = a.length;
  return t ? (n && (i = n - s) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Be(i) : s > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (a = "0." + Be(-r - 1) + a, n && (i = n - s) > 0 && (a += Be(i))) : r >= s ? (a += Be(r + 1 - s), n && (i = n - r - 1) > 0 && (a = a + "." + Be(i))) : ((i = r + 1) < s && (a = a.slice(0, i) + "." + a.slice(i)), n && (i = n - s) > 0 && (r + 1 === s && (a += "."), a += Be(i))), a;
}
function mt(e, t) {
  var n = e[0];
  for (t *= R; n >= 10; n /= 10) t++;
  return t;
}
function dt(e, t, n) {
  if (t > Hs)
    throw U = !0, n && (e.precision = n), Error(Jn);
  return B(new e(ut), t, 1, !0);
}
function Ce(e, t, n) {
  if (t > Ft) throw Error(Jn);
  return B(new e(ct), t, n, !0);
}
function ni(e) {
  var t = e.length - 1, n = t * R + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Be(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ii(e, t, n, i) {
  var r, a = new e(1), s = Math.ceil(i / R + 4);
  for (U = !1; ; ) {
    if (n % 2 && (a = a.times(t), wn(a.d, s) && (r = !0)), n = de(n / 2), n === 0) {
      n = a.d.length - 1, r && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), wn(t.d, s);
  }
  return U = !0, a;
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
function Gt(e, t) {
  var n, i, r, a, s, l, u, o = 0, c = 0, d = 0, f = e.constructor, v = f.rounding, E = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (U = !1, u = E) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(se(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = a = s = new f(1), f.precision = u; ; ) {
    if (a = B(a.times(e), u, 1), n = n.times(++c), l = s.plus(ee(a, n, u, 1)), ce(l.d).slice(0, u) === ce(s.d).slice(0, u)) {
      for (r = d; r--; ) s = B(s.times(s), u, 1);
      if (t == null)
        if (o < 3 && Ye(s.d, u - i, v, o))
          f.precision = u += 10, n = a = l = new f(1), c = 0, o++;
        else
          return B(s, f.precision = E, v, U = !0);
      else
        return f.precision = E, s;
    }
    s = l;
  }
}
function He(e, t) {
  var n, i, r, a, s, l, u, o, c, d, f, v = 1, E = 10, b = e, A = b.d, m = b.constructor, x = m.rounding, p = m.precision;
  if (b.s < 0 || !A || !A[0] || !b.e && A[0] == 1 && A.length == 1)
    return new m(A && !A[0] ? -1 / 0 : b.s != 1 ? NaN : A ? 0 : b);
  if (t == null ? (U = !1, c = p) : c = t, m.precision = c += E, n = ce(A), i = n.charAt(0), Math.abs(a = b.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      b = b.times(e), n = ce(b.d), i = n.charAt(0), v++;
    a = b.e, i > 1 ? (b = new m("0." + n), a++) : b = new m(i + "." + n.slice(1));
  } else
    return o = dt(m, c + 2, p).times(a + ""), b = He(new m(i + "." + n.slice(1)), c - E).plus(o), m.precision = p, t == null ? B(b, p, x, U = !0) : b;
  for (d = b, u = s = b = ee(b.minus(1), b.plus(1), c, 1), f = B(b.times(b), c, 1), r = 3; ; ) {
    if (s = B(s.times(f), c, 1), o = u.plus(ee(s, new m(r), c, 1)), ce(o.d).slice(0, c) === ce(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(dt(m, c + 2, p).times(a + ""))), u = ee(u, new m(v), c, 1), t == null)
        if (Ye(u.d, c - E, x, l))
          m.precision = c += E, o = s = b = ee(d.minus(1), d.plus(1), c, 1), f = B(b.times(b), c, 1), r = l = 1;
        else
          return B(u, m.precision = p, x, U = !0);
      else
        return m.precision = p, u;
    u = o, r += 2;
  }
}
function ai(e) {
  return String(e.s * e.s / 0);
}
function at(e, t) {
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
    e.d.push(+t), U && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function $s(e, t) {
  var n, i, r, a, s, l, u, o, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), ti.test(t)) return at(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (Bs.test(t))
    n = 16, t = t.toLowerCase();
  else if (Os.test(t))
    n = 2;
  else if (Is.test(t))
    n = 8;
  else
    throw Error(De + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), s = a >= 0, i = e.constructor, s && (t = t.replace(".", ""), l = t.length, a = l - a, r = ii(i, new i(n), a, a * 2)), o = rt(t, n, xe), c = o.length - 1, a = c; o[a] === 0; --a) o.pop();
  return a < 0 ? new i(e.s * 0) : (e.e = mt(o, c), e.d = o, U = !1, s && (e = ee(e, r, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? se(2, u) : Je.pow(2, u))), U = !0, e);
}
function Ms(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : ze(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / vt(5, n)), t = ze(e, 2, t, t);
  for (var r, a = new e(5), s = new e(16), l = new e(20); n--; )
    r = t.times(t), t = t.times(a.plus(r.times(s.times(r).minus(l))));
  return t;
}
function ze(e, t, n, i, r) {
  var a, s, l, u, o = e.precision, c = Math.ceil(o / R);
  for (U = !1, u = n.times(n), l = new e(i); ; ) {
    if (s = ee(l.times(u), new e(t++ * t++), o, 1), l = r ? i.plus(s) : i.minus(s), i = ee(s.times(u), new e(t++ * t++), o, 1), s = l.plus(i), s.d[c] !== void 0) {
      for (a = c; s.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = i, i = s, s = a;
  }
  return U = !0, s.d.length = c + 1, s;
}
function vt(e, t) {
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
  if (E ? (ge(n, 1, $e), i === void 0 ? i = v.rounding : ge(i, 0, 8)) : (n = v.precision, i = v.rounding), !e.isFinite())
    c = ai(e);
  else {
    for (c = Ne(e), s = c.indexOf("."), E ? (r = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : r = t, s >= 0 && (c = c.replace(".", ""), f = new v(1), f.e = c.length - s, f.d = rt(Ne(f), 10, r), f.e = f.d.length), d = rt(c, 10, r), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = E ? "0p+0" : "0";
    else {
      if (s < 0 ? a-- : (e = new v(e), e.d = d, e.e = a, e = ee(e, f, n, i, 0, r), d = e.d, a = e.e, o = Kn), s = d[n], l = r / 2, o = o || d[n + 1] !== void 0, o = i < 4 ? (s !== void 0 || o) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : s > l || s === l && (i === 4 || o || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, o)
        for (; ++d[--n] > r - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (s = 0, c = ""; s < u; s++) c += Mt.charAt(d[s]);
      if (E) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (s = t == 16 ? 4 : 3, --u; u % s; u++) c += "0";
            for (d = rt(c, r, t), u = d.length; !d[u - 1]; --u) ;
            for (s = 1, c = "1."; s < u; s++) c += Mt.charAt(d[s]);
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
function wn(e, t) {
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
  return B(e = new this(e), e.e + 1, 2);
}
function Ks(e, t, n) {
  return new this(e).clamp(t, n);
}
function Js(e) {
  if (!e || typeof e != "object") throw Error(pt + "Object expected");
  var t, n, i, r = e.defaults === !0, a = [
    "precision",
    1,
    $e,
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
    if (n = a[t], r && (this[n] = Ut[n]), (i = e[n]) !== void 0)
      if (de(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[n] = i;
      else throw Error(De + n + ": " + i);
  if (n = "crypto", r && (this[n] = Ut[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Qn);
      else
        this[n] = !1;
    else
      throw Error(De + n + ": " + i);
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
    if (o.constructor = r, En(a)) {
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
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), o.s = -1) : (l === 43 && (a = a.slice(1)), o.s = 1), ti.test(a) ? at(o, a) : $s(o, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, o.s = -1) : o.s = 1, at(o, a.toString());
    throw Error(De + a);
  }
  if (r.prototype = w, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Js, r.clone = oi, r.isDecimal = En, r.abs = Us, r.acos = Fs, r.acosh = Gs, r.add = Vs, r.asin = js, r.asinh = zs, r.atan = qs, r.atanh = Ws, r.atan2 = Xs, r.cbrt = Zs, r.ceil = Ys, r.clamp = Ks, r.cos = Qs, r.cosh = eo, r.div = to, r.exp = no, r.floor = io, r.hypot = ro, r.ln = ao, r.log = so, r.log10 = lo, r.log2 = oo, r.max = uo, r.min = co, r.mod = fo, r.mul = ho, r.pow = go, r.random = po, r.round = mo, r.sign = vo, r.sin = bo, r.sinh = _o, r.sqrt = yo, r.sub = wo, r.sum = Eo, r.tan = xo, r.tanh = To, r.trunc = Co, e === void 0 && (e = {}), e && e.defaults !== !0)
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
  return B(e = new this(e), e.e + 1, 3);
}
function ro() {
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
function En(e) {
  return e instanceof Je || e && e.toStringTag === ei || !1;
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
  if (e === void 0 ? e = this.precision : ge(e, 1, $e), i = Math.ceil(e / R), this.crypto)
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
  for (i = l[--a], e %= R, i && e && (r = se(10, R - e), l[a] = (i / r | 0) * r); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= R) l.shift();
    for (i = 1, r = l[0]; r >= 10; r /= 10) i++;
    i < R && (n -= R - i);
  }
  return s.e = n, s.d = l, s;
}
function mo(e) {
  return B(e = new this(e), e.e + 1, this.rounding);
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
function wo(e, t) {
  return new this(e).sub(t);
}
function Eo() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (U = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return U = !0, B(n, this.precision, this.rounding);
}
function xo(e) {
  return new this(e).tan();
}
function To(e) {
  return new this(e).tanh();
}
function Co(e) {
  return B(e = new this(e), e.e + 1, 1);
}
w[Symbol.for("nodejs.util.inspect.custom")] = w.toString;
w[Symbol.toStringTag] = "Decimal";
var Je = w.constructor = oi(Ut);
ut = new Je(ut);
ct = new Je(ct);
var Vt = function(e, t) {
  return Vt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, i) {
    n.__proto__ = i;
  } || function(n, i) {
    for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (n[r] = i[r]);
  }, Vt(e, t);
};
function bt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Vt(e, t);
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
function Nt(e, t, n) {
  if (arguments.length === 2) for (var i = 0, r = t.length, a; i < r; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function Lt(e, t) {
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
}, At = {
  variadic: ko
}, q;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(q || (q = {}));
var ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(ie || (ie = {}));
var qe;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(qe || (qe = {}));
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
  return !!(e && typeof e == "object" && e.type === qe.number);
}
function jt(e) {
  return !!(e && typeof e == "object" && e.type === qe.dateTime);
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
var tt = {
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
  var r = tt[i || ""] || tt[n || ""] || tt["".concat(n, "-001")] || tt["001"];
  return r[0];
}
var St, zo = new RegExp("^".concat(vi.source, "*")), qo = new RegExp("".concat(vi.source, "*$"));
function X(e, t) {
  return { start: e, end: t };
}
var Wo = !!String.prototype.startsWith && "_a".startsWith("a", 1), Xo = !!String.fromCodePoint, Zo = !!Object.fromEntries, Yo = !!String.prototype.codePointAt, Ko = !!String.prototype.trimStart, Jo = !!String.prototype.trimEnd, Qo = !!Number.isSafeInteger, el = Qo ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, zt = !0;
try {
  var tl = Ei("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  zt = ((St = tl.exec("a")) === null || St === void 0 ? void 0 : St[0]) === "a";
} catch {
  zt = !1;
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
), qt = Xo ? String.fromCodePoint : (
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
), wi = Yo ? (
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
function Ei(e, t) {
  return new RegExp(e, t);
}
var Wt;
if (zt) {
  var Sn = Ei("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Wt = function(t, n) {
    var i;
    Sn.lastIndex = n;
    var r = Sn.exec(t);
    return (i = r[1]) !== null && i !== void 0 ? i : "";
  };
} else
  Wt = function(t, n) {
    for (var i = []; ; ) {
      var r = wi(t, n);
      if (r === void 0 || xi(r) || ol(r))
        break;
      i.push(r), n += r >= 65536 ? 2 : 1;
    }
    return qt.apply(void 0, i);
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
          } else if (a === 60 && !this.ignoreTag && Xt(this.peek() || 0)) {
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
          if (this.isEOF() || !Xt(this.char()))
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
      return qt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var i = this.char();
      return i === 60 || i === 123 || i === 35 && (n === "plural" || n === "selectordinal") || i === 125 && t > 0 ? null : (this.bump(), qt(i));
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
      var t = this.clonePosition(), n = this.offset(), i = Wt(this.message, n), r = n + i.length;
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
                type: qe.dateTime,
                pattern: m,
                location: o.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Ho(m) : {}
              }, x = l === "date" ? ie.date : ie.time;
              return {
                val: { type: x, value: i, location: b, style: f },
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
          var p = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(q.EXPECT_SELECT_ARGUMENT_OPTIONS, X(p, Z({}, p)));
          this.bumpSpace();
          var T = this.parseIdentifierIfPossible(), N = 0;
          if (l !== "select" && T.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, X(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(q.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, q.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), T = this.parseIdentifierIfPossible(), N = d.val;
          }
          var g = this.tryParsePluralOrSelectOptions(t, l, n, T);
          if (g.err)
            return g;
          var E = this.tryParseArgumentClose(r);
          if (E.err)
            return E;
          var L = X(r, this.clonePosition());
          return l === "select" ? {
            val: {
              type: ie.select,
              value: i,
              options: An(g.val),
              location: L
            },
            err: null
          } : {
            val: {
              type: ie.plural,
              value: i,
              options: An(g.val),
              offset: N,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: L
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
          type: qe.number,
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
      var n = wi(this.message, t);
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
function Xt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function al(e) {
  return Xt(e) || e === 47;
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
function Zt(e) {
  e.forEach(function(t) {
    if (delete t.location, hi(t) || gi(t))
      for (var n in t.options)
        delete t.options[n].location, Zt(t.options[n].value);
    else ci(t) && mi(t.style) || (di(t) || fi(t)) && jt(t.style) ? delete t.style.location : pi(t) && Zt(t.children);
  });
}
function ll(e, t) {
  t === void 0 && (t = {}), t = Z({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new rl(e, t).parse();
  if (n.err) {
    var i = SyntaxError(q[n.err.kind]);
    throw i.location = n.err.location, i.originalMessage = n.err.message, i;
  }
  return t != null && t.captureLocation || Zt(n.val), n.val;
}
var We;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(We || (We = {}));
var _t = (
  /** @class */
  function(e) {
    bt(t, e);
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
    bt(t, e);
    function t(n, i, r, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), We.INVALID_VALUE, a) || this;
    }
    return t;
  }(_t)
), ul = (
  /** @class */
  function(e) {
    bt(t, e);
    function t(n, i, r) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(i), We.INVALID_VALUE, r) || this;
    }
    return t;
  }(_t)
), cl = (
  /** @class */
  function(e) {
    bt(t, e);
    function t(n, i) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(i, '"'), We.MISSING_VALUE, i) || this;
    }
    return t;
  }(_t)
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
function st(e, t, n, i, r, a, s) {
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
      var v = typeof c.style == "string" ? i.date[c.style] : jt(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: fe.literal,
        value: n.getDateTimeFormat(t, v).format(f)
      });
      continue;
    }
    if (fi(c)) {
      var v = typeof c.style == "string" ? i.time[c.style] : jt(c.style) ? c.style.parsedOptions : i.time.medium;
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
      var m = st(E, t, n, i, r, a), x = A(m.map(function(N) {
        return N.value;
      }));
      Array.isArray(x) || (x = [x]), l.push.apply(l, x.map(function(N) {
        return {
          type: typeof N == "string" ? fe.literal : fe.object,
          value: N
        };
      }));
    }
    if (hi(c)) {
      var p = c.options[f] || c.options.other;
      if (!p)
        throw new kn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, st(p.value, t, n, i, r));
      continue;
    }
    if (gi(c)) {
      var p = c.options["=".concat(f)];
      if (!p) {
        if (!Intl.PluralRules)
          throw new _t(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, We.MISSING_INTL_API, s);
        var T = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        p = c.options[T] || c.options.other;
      }
      if (!p)
        throw new kn(c.value, f, Object.keys(c.options), s);
      l.push.apply(l, st(p.value, t, n, i, r, f - (c.offset || 0)));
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
function pl(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: Lt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.NumberFormat).bind.apply(t, Nt([void 0], n, !1)))();
    }, {
      cache: kt(e.number),
      strategy: At.variadic
    }),
    getDateTimeFormat: Lt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Nt([void 0], n, !1)))();
    }, {
      cache: kt(e.dateTime),
      strategy: At.variadic
    }),
    getPluralRules: Lt(function() {
      for (var t, n = [], i = 0; i < arguments.length; i++)
        n[i] = arguments[i];
      return new ((t = Intl.PluralRules).bind.apply(t, Nt([void 0], n, !1)))();
    }, {
      cache: kt(e.pluralRules),
      strategy: At.variadic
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
        return st(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
}, _l = () => (e, t) => (t.setFinalFormatter(bl()), e), yl = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, wl = "Set your own", El = "Other", xl = "Amount", Tl = "Pick an amount", Cl = "Close", Nl = "Enter a number, with a point for decimals", Ll = "Copy", Al = "Copied", Sl = "Copy failed", kl = "Select a color", Pl = "Color picker", Ol = "Color picker for {label}", Bl = "Open color picker. Current color: {color}", Il = "Open color picker. No color selected", Rl = "Clear color selection", Hl = {
  rules: yl,
  set_your_own: wl,
  amount_picker_other: El,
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
const we = Ti.init({
  availableLanguages: [...$l],
  language: "en",
  staticData: Ml
}), Fl = (e) => e == null ? !0 : Number(e) >= 0 && new Je(Number(e)).modulo(0.01).toNumber() === 0, Gl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : we.t("rules.positive_integer"), Vl = (e = 240) => (t) => (t || "").length <= e || we.t("rules.max_length", { limit: e }), jl = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || we.t("rules.min_length", { limit: e }), zl = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || we.t("rules.max_value", { limit: e }), ql = (e = 0, t) => (n) => Number(n) >= e || t || we.t("rules.min_value", { limit: e }), Wl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || we.t("rules.url");
  }
  return !e || we.t("rules.required");
}, Xl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, Zl = (e) => !!e || we.t("rules.required"), Yl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || we.t("rules.email"), Kl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, Jl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || we.t("form_hint_password_complexity"), Ql = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, r) => i === t && r !== n);
}, eu = (e) => (t) => (t == null ? void 0 : t.length) >= e || we.t("rules.array_min_length", { limit: e }), Ci = K({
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
  return y(), Q(Rn, pe({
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
    return (c, d) => (y(), Q(In, {
      "model-value": r.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: F(({ props: f }) => [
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
      default: F(() => [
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
    return (l, u) => (y(), Q(D(Jt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: F(({ props: o }) => [
        W(D(Wi), pe(o, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: F(() => [
            W(D(ye), { size: "20" }, {
              default: F(() => [...u[0] || (u[0] = [
                he("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: F(() => [
            W(D(ye), { size: "20" }, {
              default: F(() => [...u[1] || (u[1] = [
                he("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: F(() => [
            I("span", ru, V(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: F(() => [
        W(D(zi), {
          class: "gs-action-button__menu",
          style: _e(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: F(() => [
            (y(!0), S(J, null, ue(n.items, (o, c) => (y(), Q(D(qi), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(o, c)
            }, {
              default: F(() => [
                I("div", au, [
                  W(D(ye), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: F(() => [
                      he(V(o.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  I("div", su, [
                    I("span", ou, V(o.title), 1),
                    I("span", lu, V(o.text), 1)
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
    return (u, o) => (y(), S("div", {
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
}), Yt = /* @__PURE__ */ ae(fu, [["__scopeId", "data-v-28b70c22"]]), hu = { class: "gs-tooltip" }, gu = { class: "gs-tooltip__popup" }, pu = /* @__PURE__ */ K({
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
    ), i = $(() => t.placement || "top"), r = Y(!1);
    let a = !1;
    function s(o) {
      o && a || (r.value = o);
    }
    let l = "";
    const u = (o) => pe(o, {
      onPointerdown: (c) => l = c.pointerType,
      onClick: () => {
        if (l === "touch") {
          r.value = !r.value;
          return;
        }
        a = !0, r.value = !1;
      },
      onMouseleave: () => a = !1,
      onBlur: () => a = !1
    });
    return (o, c) => (y(), S("div", hu, [
      W(tr, {
        "model-value": r.value,
        class: re([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !o.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2500",
        "onUpdate:modelValue": s
      }, {
        activator: F(({ props: d }) => [
          o.$slots.activator ? te(o.$slots, "activator", {
            props: u(d)
          }, void 0, !0, 0) : (y(), S("div", pe({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, d), [
            W(Qt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: F(() => [
          I("div", gu, V(t.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), Li = /* @__PURE__ */ ae(pu, [["__scopeId", "data-v-93b0725a"]]), mu = ["aria-label", "disabled"], vu = ["aria-label"], bu = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, _u = ["data-key", "aria-label", "onClick"], yu = { class: "gs-overflow-menu__text" }, wu = { class: "gs-overflow-menu__label" }, Eu = {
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
    const n = e, i = t, { t: r } = Fe(), a = Kt(), s = Y(!1), l = Y(null), u = () => {
      var h, _;
      return (_ = (h = l.value) == null ? void 0 : h.activatorEl) == null ? void 0 : _.focus({ preventScroll: !0 });
    }, o = Y(null), c = Y({}), d = Y(""), f = /* @__PURE__ */ new Map();
    let v, E = !1;
    const b = $(
      () => n.items.map((h, _) => {
        var C;
        return {
          item: h,
          divider: !!h.danger && _ > 0 && !((C = n.items[_ - 1]) != null && C.danger)
        };
      })
    ), A = () => {
      var h;
      return Array.from(((h = o.value) == null ? void 0 : h.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function m() {
      var _;
      const h = document.activeElement;
      return !h || h === document.body || !h.isConnected || !!((_ = o.value) != null && _.contains(h));
    }
    function x(h) {
      var k;
      if (s.value = h, h) {
        Ie(() => {
          var M;
          return (M = A()[0]) == null ? void 0 : M.focus();
        });
        return;
      }
      const _ = p;
      p = !1;
      const C = document.activeElement;
      (_ ? m() : C && ((k = o.value) != null && k.contains(C))) && u();
    }
    let p = !1;
    function T(h) {
      h.key === "Escape" && s.value && (p = !0);
    }
    ft(() => window.addEventListener("keydown", T, !0)), Ze(() => window.removeEventListener("keydown", T, !0));
    function N(h) {
      var M, oe;
      if (h.key === "Enter") {
        const me = (M = h.target.closest('[role="menuitem"]')) == null ? void 0 : M.dataset.key, Pe = n.items.find((P) => P.key === me);
        if (!Pe) return;
        h.preventDefault(), h.stopPropagation(), O(Pe);
        return;
      }
      const _ = A();
      if (!_.length) return;
      const C = _.indexOf(document.activeElement);
      let k;
      switch (h.key) {
        case "ArrowDown":
          k = (C + 1) % _.length;
          break;
        case "ArrowUp":
          k = (C - 1 + _.length) % _.length;
          break;
        case "Home":
          k = 0;
          break;
        case "End":
          k = _.length - 1;
          break;
        default:
          return;
      }
      h.preventDefault(), (oe = _[k]) == null || oe.focus();
    }
    function g(h, _) {
      c.value = { ...c.value, [h]: _ }, d.value = r.value(_ === "copied" ? "copied" : "copy_failed"), clearTimeout(v), v = setTimeout(() => d.value = "", Pn), clearTimeout(f.get(h)), f.set(
        h,
        setTimeout(() => {
          c.value = Object.fromEntries(
            Object.entries(c.value).filter(([C]) => C !== h)
          );
        }, Pn)
      );
    }
    async function L(h) {
      var _;
      try {
        if (!((_ = navigator.clipboard) != null && _.writeText)) throw new Error("Clipboard API is not available");
        await navigator.clipboard.writeText(h.copyText ?? "");
      } catch (C) {
        if (E) return;
        g(h.key, "failed"), i("copy-error", h.key, C);
        return;
      }
      E || (g(h.key, "copied"), i("copied", h.key));
    }
    function O(h) {
      if (h.copyText !== void 0) {
        L(h);
        return;
      }
      s.value = !1, i("select", h.key), Ie(() => {
        m() && u();
      });
    }
    const H = (h) => {
      const _ = c.value[h.key];
      return _ === "copied" ? r.value("copied") : _ === "failed" ? r.value("copy_failed") : h.label;
    }, G = (h) => h.description ? `${h.label} ${h.description}` : h.label, z = (h) => {
      const _ = c.value[h.key];
      return _ === "copied" ? "mdi-check" : _ === "failed" ? "mdi-alert-circle-outline" : h.icon;
    };
    return Ze(() => {
      E = !0;
      for (const h of f.values()) clearTimeout(h);
      clearTimeout(v);
    }), (h, _) => (y(), S(J, null, [
      W(D(Jt), {
        ref_key: "menu",
        ref: l,
        "model-value": s.value,
        "close-on-content-click": !1,
        disabled: e.disabled,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": x
      }, {
        activator: F(({ props: C }) => [
          I("button", pe({ type: "button" }, pe(C, D(a)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": s.value }
            ],
            "aria-label": e.label,
            disabled: e.disabled
          }), [
            W(D(ye), {
              icon: e.icon,
              size: "22",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 16, mu)
        ]),
        default: F(() => [
          I("div", {
            ref_key: "panel",
            ref: o,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: N
          }, [
            (y(!0), S(J, null, ue(b.value, ({ item: C, divider: k }) => (y(), S(J, {
              key: C.key
            }, [
              k ? (y(), S("div", bu)) : j("", !0),
              I("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": C.key,
                "aria-label": G(C),
                class: re([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": C.danger,
                    [`gs-overflow-menu__item--${c.value[C.key]}`]: c.value[C.key]
                  }
                ]),
                onClick: (M) => O(C)
              }, [
                z(C) ? (y(), Q(D(ye), {
                  key: 0,
                  icon: z(C),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : j("", !0),
                I("span", yu, [
                  I("span", wu, V(H(C)), 1),
                  C.description ? (y(), S("span", Eu, V(C.description), 1)) : j("", !0)
                ])
              ], 10, _u)
            ], 64))), 128))
          ], 40, vu)
        ]),
        _: 1
      }, 8, ["model-value", "disabled"]),
      I("span", xu, V(d.value), 1)
    ], 64));
  }
}), Cu = /* @__PURE__ */ ae(Tu, [["__scopeId", "data-v-13f7358a"]]), Nu = {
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
      return y(), S("div", {
        class: re(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
      }, [
        (y(!0), S(J, null, ue([(r = (i = t.$slots).leading) == null ? void 0 : r.call(i)], (o, c) => (y(), S(J, { key: c }, [
          D(Re)(o) || e.icon ? (y(), S("div", Nu, [
            D(Re)(o) ? (y(), Q(D(Ue), {
              key: 0,
              nodes: o
            }, null, 8, ["nodes"])) : (y(), S("span", Lu, [
              W(D(ye), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ]))
          ])) : j("", !0)
        ], 64))), 128)),
        I("div", Au, [
          I("div", Su, [
            I("span", ku, [
              te(t.$slots, "title", {}, () => [
                he(V(e.title), 1)
              ], !0)
            ]),
            te(t.$slots, "tag", {}, void 0, !0)
          ]),
          (y(!0), S(J, null, ue([(s = (a = t.$slots).default) == null ? void 0 : s.call(a)], (o, c) => (y(), S(J, { key: c }, [
            D(Re)(o) ? (y(), S("div", Pu, [
              W(D(Ue), { nodes: o }, null, 8, ["nodes"])
            ])) : j("", !0)
          ], 64))), 128))
        ]),
        (y(!0), S(J, null, ue([(u = (l = t.$slots).trailing) == null ? void 0 : u.call(l)], (o, c) => (y(), S(J, { key: c }, [
          D(Re)(o) ? (y(), S("div", Ou, [
            W(D(Ue), { nodes: o }, null, 8, ["nodes"])
          ])) : j("", !0)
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
    const { t: n } = Fe(), i = e, r = $(() => i.presets.findIndex((c) => c.value === i.modelValue)), a = Y(!1);
    ft(() => {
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
    return (c, d) => (y(), S("div", Ru, [
      I("div", Hu, [
        (y(!0), S(J, null, ue(i.presets, (f, v) => (y(), Q(Yt, {
          key: f.value,
          "aria-label": f.label,
          selected: r.value === v && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (E) => u(v)
        }, {
          default: F(() => [
            I("div", Du, [
              I("div", $u, [
                he(V(f.label) + " ", 1),
                f.info ? (y(), Q(Li, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : j("", !0)
              ]),
              I("div", Mu, V(i.prefix || "") + V(f.value) + V(i.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        W(Yt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: o
        }, {
          default: F(() => [
            I("div", Uu, [
              I("div", Fu, V(D(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (y(), S("div", Gu, [
        W(Ni, {
          "hide-details": i.inputHideDetails ?? !1,
          label: i.inputLabel || "",
          "model-value": i.modelValue,
          placeholder: i.inputPlaceholder,
          rules: i.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": l
        }, ht({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: F(() => [
              I("strong", null, V(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : j("", !0)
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
    const n = e, i = t, r = $(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (s) => {
      n.rowsClickable && i("row-click", s);
    };
    return (s, l) => (y(), S("div", {
      class: re(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: _e(r.value)
    }, [
      e.loading ? (y(), S("div", zu, [
        (y(!0), S(J, null, ue(e.skeletonRowCount, (u) => (y(), Q(nr, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (y(), S(J, { key: 1 }, [
        I("div", qu, [
          (y(!0), S(J, null, ue(e.columns, (u) => (y(), S("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, V(u.label), 9, Wu))), 128))
        ]),
        (y(!0), S(J, null, ue(e.items, (u) => (y(), Q(Ke(e.rowsClickable ? "button" : "div"), pe({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (o) => a(u)
        }), {
          default: F(() => [
            te(s.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (y(), S("div", Xu, [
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
    const t = e, n = Kt(), i = Di(), r = $(() => [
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
    return (s, l) => (y(), S("section", pe({ class: r.value }, a.value), [
      e.title || e.description || s.$slots.header || s.$slots.actions ? (y(), S("header", {
        key: 0,
        class: re([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": s.$slots.actions }
        ])
      }, [
        te(s.$slots, "header", {}, () => [
          I("div", {
            class: re([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (y(), Q(Ke(e.titleTag), {
              key: 0,
              class: re(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: F(() => [
                he(V(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : j("", !0),
            e.description ? (y(), S("p", Yu, V(e.description), 1)) : j("", !0)
          ], 2)
        ], !0),
        s.$slots.actions ? (y(), S("div", Ku, [
          te(s.$slots, "actions", {}, void 0, !0)
        ])) : j("", !0)
      ], 2)) : j("", !0),
      s.$slots.default ? (y(), S("div", Ju, [
        te(s.$slots, "default", {}, void 0, !0)
      ])) : j("", !0),
      s.$slots.footer ? (y(), S("div", Qu, [
        te(s.$slots, "footer", {}, void 0, !0)
      ])) : j("", !0)
    ], 16));
  }
}), tc = /* @__PURE__ */ ae(ec, [["__scopeId", "data-v-184a34e0"]]);
function nc(e) {
  e.use(ha, { tolgee: we });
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
  GsActionCard: Yt,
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
  Yt as GsActionCard,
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
